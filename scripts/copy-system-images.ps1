# Script pour copier et mapper les images système

$sourceDir = "C:\wamp64\www\panitech(3)\public_html\uploads\system"
$targetDir = "C:\wamp64\www\panitech(3)\public_html\nextjs-app\public\uploads\system"
$publicDir = "C:\wamp64\www\panitech(3)\public_html\nextjs-app\public"

Write-Host "Recherche des fichiers images..."

# Copier tous les fichiers d'abord
Get-ChildItem $sourceDir -File -Exclude "index.html" | ForEach-Object {
    Copy-Item $_.FullName "$targetDir\$($_.Name)" -Force -ErrorAction SilentlyContinue
}

Write-Host "Fichiers copiés. Recherche des logos et bannières..."

# Identifier les fichiers PNG (probablement des logos)
$pngFiles = Get-ChildItem $targetDir -Filter "*.png" | Where-Object { $_.Length -lt 100000 } | Sort-Object Length

# Identifier les fichiers JPG (probablement des bannières)
$jpgFiles = Get-ChildItem $targetDir -Filter "*.jpg" | Sort-Object Length -Descending

# Créer des copies avec les noms attendus
if ($pngFiles.Count -ge 2) {
    # Premier PNG = dark_logo (généralement le plus petit)
    Copy-Item $pngFiles[0].FullName "$targetDir\dark_logo.png" -Force
    Write-Host "✅ dark_logo.png créé depuis $($pngFiles[0].Name)"
    
    # Deuxième PNG = light_logo
    if ($pngFiles.Count -ge 2) {
        Copy-Item $pngFiles[1].FullName "$targetDir\light_logo.png" -Force
        Write-Host "✅ light_logo.png créé depuis $($pngFiles[1].Name)"
    }
}

# Le plus grand JPG = banner_image
if ($jpgFiles.Count -gt 0) {
    $largestJpg = $jpgFiles | Where-Object { $_.Name -ne "404.jpg" } | Select-Object -First 1
    if ($largestJpg) {
        Copy-Item $largestJpg.FullName "$targetDir\banner_image.jpg" -Force
        Write-Host "✅ banner_image.jpg créé depuis $($largestJpg.Name)"
    }
}

# Chercher un favicon (généralement un petit PNG)
$smallPng = Get-ChildItem $targetDir -Filter "*.png" | Where-Object { $_.Length -lt 20000 } | Select-Object -First 1
if ($smallPng) {
    Copy-Item $smallPng.FullName "$publicDir\favicon.ico" -Force
    Write-Host "✅ favicon.ico créé depuis $($smallPng.Name)"
}

Write-Host "`n✅ Terminé! Vérifiez les fichiers dans $targetDir"

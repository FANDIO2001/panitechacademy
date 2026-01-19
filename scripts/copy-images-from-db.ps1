# Script pour copier les images en utilisant les noms de la base de données

# Configuration
$dbHost = "localhost"
$dbUser = "root"
$dbPass = ""
$dbName = "pani_tech_academy"
$sourceDir = "C:\wamp64\www\panitech(3)\public_html\uploads\system"
$targetDir = "C:\wamp64\www\panitech(3)\public_html\nextjs-app\public\uploads\system"

Write-Host "Recherche des noms de fichiers dans la base de données..."

# Connexion MySQL et récupération des noms
$query = @"
SELECT \`key\`, \`value\` 
FROM frontend_settings 
WHERE \`key\` IN ('dark_logo', 'light_logo', 'banner_image', 'favicon', 'small_logo')
"@

# Exécuter la requête MySQL
$result = & mysql -h $dbHost -u $dbUser -p$dbPass $dbName -e $query 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "Noms de fichiers trouvés dans la BD:"
    Write-Host $result
    
    # Parser les résultats et copier les fichiers
    $lines = $result -split "`n" | Where-Object { $_ -match "^\|" }
    foreach ($line in $lines) {
        $parts = $line -split "\|" | ForEach-Object { $_.Trim() }
        if ($parts.Length -ge 3) {
            $key = $parts[1]
            $filename = $parts[2]
            
            if ($filename -and (Test-Path "$sourceDir\$filename")) {
                $targetFile = switch ($key) {
                    'dark_logo' { "$targetDir\dark_logo.png" }
                    'light_logo' { "$targetDir\light_logo.png" }
                    'banner_image' { "$targetDir\banner_image.jpg" }
                    'favicon' { "C:\wamp64\www\panitech(3)\public_html\nextjs-app\public\favicon.ico" }
                    'small_logo' { "$targetDir\small_logo.png" }
                    default { $null }
                }
                
                if ($targetFile) {
                    Copy-Item "$sourceDir\$filename" $targetFile -Force
                    Write-Host "Copie: $filename -> $targetFile"
                }
            }
        }
    }
} else {
    Write-Host "Erreur lors de la connexion à la base de données"
    Write-Host "Copie de tous les fichiers disponibles..."
    
    # Fallback: copier tous les fichiers
    Get-ChildItem $sourceDir -File | ForEach-Object {
        Copy-Item $_.FullName "$targetDir\$($_.Name)" -Force
        Write-Host "Copie: $($_.Name)"
    }
}

Write-Host "Termine!"

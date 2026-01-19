# Script PowerShell pour mapper les fichiers d'images depuis la base de données
# Utilise MySQL directement pour éviter les problèmes de Prisma

$dbHost = "localhost"
$dbUser = "root"
$dbPass = ""
$dbName = "pani_tech_academy"
$sourceDir = "C:\wamp64\www\panitech(3)\public_html\uploads\system"
$targetDir = "C:\wamp64\www\panitech(3)\public_html\nextjs-app\public\uploads\system"
$publicDir = "C:\wamp64\www\panitech(3)\public_html\nextjs-app\public"

Write-Host "🔍 Récupération des noms de fichiers depuis la base de données...`n"

# Requête SQL
$query = "SELECT `key`, `value` FROM frontend_settings WHERE `key` IN ('dark_logo', 'light_logo', 'banner_image', 'favicon', 'small_logo')"

# Exécuter la requête MySQL
$result = & mysql -h $dbHost -u $dbUser -p$dbPass $dbName -e $query 2>&1

if ($LASTEXITCODE -eq 0 -and $result) {
    Write-Host "📋 Paramètres trouvés dans la BD:"
    
    # Parser les résultats
    $lines = $result -split "`n" | Where-Object { 
        $_ -match "\|" -and 
        $_ -notmatch "key" -and 
        $_ -notmatch "---" -and 
        $_ -notmatch "^$" 
    }
    
    $mappings = @{
        'dark_logo' = 'dark_logo.png'
        'light_logo' = 'light_logo.png'
        'banner_image' = 'banner_image.jpg'
        'favicon' = 'favicon.ico'
        'small_logo' = 'small_logo.png'
    }
    
    foreach ($line in $lines) {
        $parts = $line -split "\|" | ForEach-Object { $_.Trim() }
        if ($parts.Length -ge 3) {
            $key = $parts[1]
            $filename = $parts[2]
            
            Write-Host "  - $key : $filename"
            
            if ($filename -and $filename -ne "NULL" -and $filename -ne "") {
                $sourcePath = Join-Path $sourceDir $filename
                $targetFilename = $mappings[$key]
                
                if ($targetFilename) {
                    if ($key -eq 'favicon') {
                        $targetPath = Join-Path $publicDir $targetFilename
                    } else {
                        $targetPath = Join-Path $targetDir $targetFilename
                    }
                    
                    if (Test-Path $sourcePath) {
                        Copy-Item $sourcePath $targetPath -Force
                        Write-Host "  ✅ $key : $filename -> $targetFilename"
                    } else {
                        Write-Host "  ⚠️  $key : Fichier non trouvé: $filename"
                    }
                }
            }
        }
    }
    
    Write-Host "`n✅ Mapping terminé!"
} else {
    Write-Host "❌ Erreur lors de la connexion à la base de données"
    Write-Host "Résultat: $result"
    Write-Host "`nLes fichiers ont déjà été copiés avec des noms temporaires."
    Write-Host "Vérifiez que dark_logo.png, light_logo.png, banner_image.jpg existent dans:"
    Write-Host "  $targetDir"
}

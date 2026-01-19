# Script de test de connexion à la base de données
# Usage: .\test-db-connection.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Test de Connexion à la Base de Données" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier que .env.local existe
if (-not (Test-Path ".env.local")) {
    Write-Host "❌ ERREUR: Le fichier .env.local n'existe pas!" -ForegroundColor Red
    Write-Host "   Créez le fichier .env.local avec DATABASE_URL" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Fichier .env.local trouvé" -ForegroundColor Green

# Vérifier que DATABASE_URL est défini
$envContent = Get-Content ".env.local" -Raw
if ($envContent -notmatch "DATABASE_URL") {
    Write-Host "❌ ERREUR: DATABASE_URL n'est pas défini dans .env.local" -ForegroundColor Red
    exit 1
}

Write-Host "✅ DATABASE_URL trouvé dans .env.local" -ForegroundColor Green
Write-Host ""

# Vérifier que le client Prisma est généré
if (-not (Test-Path "node_modules/.prisma/client")) {
    Write-Host "⚠️  Le client Prisma n'est pas généré" -ForegroundColor Yellow
    Write-Host "   Génération du client Prisma..." -ForegroundColor Yellow
    npm run db:generate
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Erreur lors de la génération du client Prisma" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Client Prisma généré" -ForegroundColor Green
} else {
    Write-Host "✅ Client Prisma généré" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Test via l'API Next.js" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier si le serveur est en cours d'exécution
Write-Host "Vérification si le serveur Next.js est démarré..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/api/test-db" -Method GET -TimeoutSec 5 -ErrorAction Stop
    $result = $response.Content | ConvertFrom-Json
    
    if ($result.connection.success) {
        Write-Host "✅ Connexion à la base de données: SUCCÈS" -ForegroundColor Green
        Write-Host "   - Utilisateurs: $($result.connection.data.users)" -ForegroundColor Gray
        Write-Host "   - Catégories: $($result.connection.data.categories)" -ForegroundColor Gray
        Write-Host "   - Cours: $($result.connection.data.courses)" -ForegroundColor Gray
        
        if ($result.categories.success) {
            Write-Host "✅ Récupération des catégories: SUCCÈS" -ForegroundColor Green
            Write-Host "   - Nombre de catégories: $($result.categories.data.count)" -ForegroundColor Gray
        } else {
            Write-Host "⚠️  Récupération des catégories: ÉCHEC" -ForegroundColor Yellow
            Write-Host "   Erreur: $($result.categories.error)" -ForegroundColor Red
        }
    } else {
        Write-Host "❌ Connexion à la base de données: ÉCHEC" -ForegroundColor Red
        Write-Host "   Erreur: $($result.connection.error)" -ForegroundColor Red
        Write-Host ""
        Write-Host "Solutions possibles:" -ForegroundColor Yellow
        Write-Host "   1. Vérifier que WAMP/MySQL est démarré" -ForegroundColor Yellow
        Write-Host "   2. Vérifier DATABASE_URL dans .env.local" -ForegroundColor Yellow
        Write-Host "   3. Vérifier que la base de données existe" -ForegroundColor Yellow
    }
} catch {
    Write-Host "⚠️  Le serveur Next.js n'est pas démarré" -ForegroundColor Yellow
    Write-Host "   Démarrez le serveur avec: npm run dev" -ForegroundColor Yellow
    Write-Host "   Puis testez manuellement: http://localhost:3000/api/test-db" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Ou testez directement avec Prisma:" -ForegroundColor Cyan
    Write-Host "   npm run db:studio" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Test Direct avec Prisma Studio" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Pour tester visuellement la connexion:" -ForegroundColor Yellow
Write-Host "   npm run db:studio" -ForegroundColor Cyan
Write-Host ""
Write-Host "Cela ouvrira Prisma Studio dans votre navigateur" -ForegroundColor Gray
Write-Host ""

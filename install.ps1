# Script d'installation pour Windows PowerShell
# PaniTech Academy Next.js

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Installation PaniTech Academy Next.js" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier Node.js
Write-Host "Vérification de Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERREUR: Node.js n'est pas installé!" -ForegroundColor Red
    Write-Host "Veuillez installer Node.js depuis https://nodejs.org/" -ForegroundColor Red
    exit 1
}
Write-Host "Node.js version: $nodeVersion" -ForegroundColor Green
Write-Host ""

# Vérifier npm
Write-Host "Vérification de npm..." -ForegroundColor Yellow
$npmVersion = npm --version
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERREUR: npm n'est pas installé!" -ForegroundColor Red
    exit 1
}
Write-Host "npm version: $npmVersion" -ForegroundColor Green
Write-Host ""

# Créer .env.local si n'existe pas
Write-Host "Configuration de l'environnement..." -ForegroundColor Yellow
if (-not (Test-Path ".env.local")) {
    if (Test-Path "env.example") {
        Copy-Item "env.example" ".env.local"
        Write-Host ".env.local créé depuis env.example" -ForegroundColor Green
        Write-Host "IMPORTANT: Veuillez éditer .env.local et configurer vos variables!" -ForegroundColor Yellow
    } else {
        Write-Host "ATTENTION: env.example n'existe pas!" -ForegroundColor Yellow
    }
} else {
    Write-Host ".env.local existe déjà" -ForegroundColor Green
}
Write-Host ""

# Installer les dépendances
Write-Host "Installation des dépendances npm..." -ForegroundColor Yellow
Write-Host "Cela peut prendre quelques minutes..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERREUR lors de l'installation des dépendances!" -ForegroundColor Red
    exit 1
}
Write-Host "Dépendances installées avec succès!" -ForegroundColor Green
Write-Host ""

# Générer Prisma Client
Write-Host "Génération du client Prisma..." -ForegroundColor Yellow
npm run db:generate
if ($LASTEXITCODE -ne 0) {
    Write-Host "ATTENTION: Erreur lors de la génération du client Prisma" -ForegroundColor Yellow
    Write-Host "Assurez-vous que DATABASE_URL est configuré dans .env.local" -ForegroundColor Yellow
}
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Installation terminée!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Prochaines étapes:" -ForegroundColor Yellow
Write-Host "1. Éditer .env.local et configurer DATABASE_URL et NEXTAUTH_SECRET" -ForegroundColor White
Write-Host "2. Générer NEXTAUTH_SECRET: openssl rand -base64 32" -ForegroundColor White
Write-Host "3. Synchroniser la base de données: npm run db:push" -ForegroundColor White
Write-Host "4. Lancer le projet: npm run dev" -ForegroundColor White
Write-Host ""

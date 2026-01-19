# Script de configuration de la base de données
# PaniTech Academy Next.js

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Configuration Base de Donnees" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier que .env.local existe
if (-not (Test-Path ".env.local")) {
    Write-Host "ERREUR: .env.local n'existe pas!" -ForegroundColor Red
    Write-Host "Veuillez d'abord creer .env.local depuis env.example" -ForegroundColor Yellow
    exit 1
}

Write-Host "1. Generation du client Prisma..." -ForegroundColor Yellow
npm run db:generate
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERREUR lors de la generation du client Prisma" -ForegroundColor Red
    Write-Host "Verifiez que DATABASE_URL est configure dans .env.local" -ForegroundColor Yellow
    exit 1
}
Write-Host "Client Prisma genere avec succes!" -ForegroundColor Green
Write-Host ""

Write-Host "2. Synchronisation du schema avec la base de donnees..." -ForegroundColor Yellow
Write-Host "Cette operation va synchroniser le schema Prisma avec votre base MySQL" -ForegroundColor Yellow
Write-Host ""

npm run db:push
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERREUR lors de la synchronisation" -ForegroundColor Red
    Write-Host "Verifiez:" -ForegroundColor Yellow
    Write-Host "  - MySQL est demarre" -ForegroundColor White
    Write-Host "  - DATABASE_URL est correct dans .env.local" -ForegroundColor White
    Write-Host "  - La base de donnees panitech_academy existe" -ForegroundColor White
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Configuration terminee avec succes!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Vous pouvez maintenant lancer le projet:" -ForegroundColor Yellow
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""

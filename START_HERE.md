# 🎯 DÉMARRAGE RAPIDE - PaniTech Academy Next.js

## 📋 Checklist d'Installation

### ✅ Étape 1 : Prérequis
- [ ] Node.js 18+ installé (`node --version`)
- [ ] npm installé (`npm --version`)
- [ ] MySQL/MariaDB installé et démarré
- [ ] Base de données `panitech_academy` créée

### ✅ Étape 2 : Installation des Dépendances

**Windows (PowerShell) :**
```powershell
cd nextjs-app
.\install.ps1
```

**Linux/Mac :**
```bash
cd nextjs-app
chmod +x install.sh
./install.sh
```

**Ou manuellement :**
```bash
cd nextjs-app
npm install
```

### ✅ Étape 3 : Configuration

1. **Créer `.env.local`** (si pas déjà fait) :
   ```bash
   cp env.example .env.local
   ```

2. **Générer NEXTAUTH_SECRET** :
   - Windows : `[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))`
   - Linux/Mac : `openssl rand -base64 32`

3. **Configurer `.env.local`** avec :
   ```env
   DATABASE_URL="mysql://root:password@localhost:3306/panitech_academy"
   NEXTAUTH_SECRET="votre-secret-genere"
   NEXTAUTH_URL="http://localhost:3000"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

### ✅ Étape 4 : Base de Données

```bash
# Générer le client Prisma
npm run db:generate

# Synchroniser le schéma avec la base de données
npm run db:push
```

### ✅ Étape 5 : Lancer le Projet

```bash
npm run dev
```

L'application sera accessible sur : **http://localhost:3000**

## 🎉 C'est Prêt !

Vous pouvez maintenant :
- Accéder à l'application : http://localhost:3000
- Créer un compte utilisateur
- Tester les fonctionnalités

## 📖 Documentation

- `INSTALLATION.md` - Guide d'installation détaillé
- `QUICK_START.md` - Démarrage rapide
- `PHASES_ROADMAP.md` - État du projet et phases
- `PHASE_*_COMPLETE.md` - Documentation des phases complétées

## 🆘 Besoin d'Aide ?

Consultez `INSTALLATION.md` pour plus de détails et résolution de problèmes.

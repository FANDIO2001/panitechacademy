# Configuration de la Base de Données

## ✅ État Actuel

1. ✅ **Dépendances installées** - Toutes les dépendances npm sont installées
2. ✅ **Client Prisma généré** - Le client Prisma a été généré avec succès
3. ✅ **Schéma Prisma corrigé** - Toutes les erreurs de schéma ont été corrigées

## 🔧 Configuration Requise

### 1. Configurer `.env.local`

Éditer le fichier `.env.local` et configurer :

```env
# Base de données MySQL (OBLIGATOIRE)
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/panitech_academy"

# NextAuth (OBLIGATOIRE)
NEXTAUTH_SECRET="GENERER_UN_SECRET"
NEXTAUTH_URL="http://localhost:3000"

# Application
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"
```

### 2. Générer NEXTAUTH_SECRET

**Windows PowerShell :**
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
```

**Linux/Mac :**
```bash
openssl rand -base64 32
```

### 3. Vérifier la Base de Données

Assurez-vous que :
- ✅ MySQL/MariaDB est démarré (WAMP)
- ✅ La base de données `panitech_academy` existe
- ✅ Les identifiants dans `DATABASE_URL` sont corrects

**Créer la base de données si nécessaire :**
```sql
CREATE DATABASE panitech_academy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## 🚀 Synchroniser la Base de Données

### Option 1 : Script Automatique

```powershell
cd nextjs-app
.\setup-database.ps1
```

### Option 2 : Commandes Manuelles

```powershell
cd nextjs-app

# 1. Générer le client Prisma (déjà fait)
npm run db:generate

# 2. Synchroniser le schéma avec la base de données
npm run db:push
```

## ⚠️ Important

- `db:push` va synchroniser le schéma Prisma avec votre base MySQL
- Si la base contient déjà des données, elles seront préservées
- Les tables existantes seront mises à jour selon le schéma Prisma

## 🐛 Problèmes Courants

### Erreur : "Can't reach database server"
- Vérifier que WAMP/MySQL est démarré
- Vérifier les identifiants dans `DATABASE_URL`
- Format : `mysql://utilisateur:mot_de_passe@localhost:3306/nom_base`

### Erreur : "Database does not exist"
- Créer la base : `CREATE DATABASE panitech_academy;`

### Erreur Prisma
```powershell
npm run db:generate
npm run db:push
```

## 📝 Notes

- Le fichier `.env.local` ne doit **JAMAIS** être commité
- Pour WAMP, le format DATABASE_URL est généralement :
  ```env
  DATABASE_URL="mysql://root:@localhost:3306/panitech_academy"
  ```
  (mot de passe vide par défaut)

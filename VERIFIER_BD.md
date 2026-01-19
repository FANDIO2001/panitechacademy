# 🔍 Vérification de la Communication avec la Base de Données

## ✅ Méthodes de Test

### Méthode 1 : Script Automatique (Recommandé)

```powershell
cd nextjs-app
.\test-db-connection.ps1
```

Ce script va :
- ✅ Vérifier que `.env.local` existe
- ✅ Vérifier que `DATABASE_URL` est configuré
- ✅ Vérifier que le client Prisma est généré
- ✅ Tester la connexion via l'API

### Méthode 2 : API de Test

**1. Démarrer le serveur :**
```powershell
cd nextjs-app
npm run dev
```

**2. Ouvrir dans le navigateur :**
```
http://localhost:3000/api/test-db
```

**Réponse si OK :**
```json
{
  "connection": {
    "success": true,
    "message": "Connexion à la base de données réussie",
    "data": {
      "users": 10,
      "categories": 5,
      "courses": 20
    }
  }
}
```

**Réponse si ERREUR :**
```json
{
  "connection": {
    "success": false,
    "error": "Can't reach database server at 'localhost:3306'"
  }
}
```

### Méthode 3 : Prisma Studio (Interface Graphique)

```powershell
cd nextjs-app
npm run db:studio
```

Cela ouvre une interface web pour visualiser et tester la base de données.

### Méthode 4 : Vérification Visuelle

**Ouvrir la page d'accueil :**
```
http://localhost:3000
```

**Si les catégories s'affichent dans le menu (nav-top) :**
- ✅ La connexion fonctionne

**Si le menu est vide :**
- ❌ Problème de connexion

## 🔧 Diagnostic des Problèmes

### ❌ Erreur : "Can't reach database server"

**Causes :**
- MySQL/WAMP n'est pas démarré
- Port 3306 inaccessible
- Hostname incorrect

**Solutions :**
1. Vérifier que WAMP est démarré (icône verte)
2. Vérifier que MySQL est actif
3. Vérifier `DATABASE_URL` dans `.env.local` :
   ```env
   DATABASE_URL="mysql://root:@localhost:3306/panitech_academy"
   ```

### ❌ Erreur : "Authentication failed"

**Causes :**
- Mot de passe incorrect
- Utilisateur MySQL incorrect

**Solutions :**
1. Pour WAMP (sans mot de passe) :
   ```env
   DATABASE_URL="mysql://root:@localhost:3306/panitech_academy"
   ```
2. Si mot de passe avec caractères spéciaux, encoder l'URL :
   ```env
   DATABASE_URL="mysql://root:mot%40passe@localhost:3306/panitech_academy"
   ```

### ❌ Erreur : "Unknown database"

**Causes :**
- La base de données n'existe pas
- Nom incorrect

**Solutions :**
1. Créer la base via phpMyAdmin :
   ```sql
   CREATE DATABASE panitech_academy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. Ou importer `pani_tech_academy.sql`

## 📋 Checklist

- [ ] WAMP/MySQL est démarré
- [ ] `.env.local` existe dans `nextjs-app/`
- [ ] `DATABASE_URL` est correctement configuré
- [ ] La base `panitech_academy` existe
- [ ] Client Prisma généré (`npm run db:generate`)
- [ ] Schéma synchronisé (`npm run db:push`)
- [ ] Serveur Next.js démarre sans erreur
- [ ] API `/api/test-db` retourne `success: true`

## 🚀 Commandes Rapides

```powershell
# Test automatique
.\test-db-connection.ps1

# Test manuel via API (serveur doit être démarré)
curl http://localhost:3000/api/test-db

# Interface graphique
npm run db:studio

# Générer le client Prisma
npm run db:generate

# Synchroniser le schéma
npm run db:push
```

## 📝 Notes

- Les logs Prisma sont activés en mode développement
- Les erreurs apparaissent dans la console du serveur
- L'API `/api/test-db` est disponible en développement

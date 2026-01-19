# 🧪 Test de Communication avec la Base de Données

## ✅ Vérification de la Connexion

### Méthode 1 : Via l'API de Test

Ouvrir dans votre navigateur ou utiliser curl :

```bash
# Dans le navigateur
http://localhost:3000/api/test-db

# Ou avec curl
curl http://localhost:3000/api/test-db
```

**Réponse attendue si la connexion fonctionne :**
```json
{
  "timestamp": "2024-01-01T12:00:00.000Z",
  "connection": {
    "success": true,
    "message": "Connexion à la base de données réussie",
    "data": {
      "users": 10,
      "categories": 5,
      "courses": 20
    }
  },
  "categories": {
    "success": true,
    "message": "Catégories récupérées avec succès",
    "data": {
      "count": 5,
      "categories": [...]
    }
  }
}
```

**Réponse si erreur :**
```json
{
  "timestamp": "2024-01-01T12:00:00.000Z",
  "connection": {
    "success": false,
    "message": "Erreur de connexion à la base de données",
    "error": "Can't reach database server at 'localhost:3306'"
  }
}
```

### Méthode 2 : Via les Logs du Serveur

Lancer le serveur de développement :
```bash
cd nextjs-app
npm run dev
```

**Si la connexion fonctionne**, vous verrez dans les logs :
- ✅ Pas d'erreur Prisma
- ✅ Les requêtes SQL s'affichent (en mode développement)

**Si la connexion échoue**, vous verrez :
- ❌ Erreur : `Can't reach database server`
- ❌ Erreur : `P1001: Can't reach database server at 'localhost:3306'`
- ❌ Erreur : `P1000: Authentication failed`

### Méthode 3 : Via la Page d'Accueil

Si la page d'accueil charge les catégories dans le navbar, la connexion fonctionne.

**Vérifier :**
1. Ouvrir `http://localhost:3000`
2. Regarder le menu des catégories (nav-top)
3. Si les catégories s'affichent → ✅ Connexion OK
4. Si le menu est vide → ❌ Problème de connexion

## 🔧 Diagnostic des Problèmes

### Problème 1 : "Can't reach database server"

**Causes possibles :**
- ❌ MySQL/WAMP n'est pas démarré
- ❌ Le port 3306 n'est pas accessible
- ❌ Le hostname est incorrect

**Solutions :**
1. Vérifier que WAMP est démarré (icône verte)
2. Vérifier que MySQL est actif dans WAMP
3. Vérifier le `DATABASE_URL` dans `.env.local` :
   ```env
   DATABASE_URL="mysql://root:@localhost:3306/panitech_academy"
   ```

### Problème 2 : "Authentication failed"

**Causes possibles :**
- ❌ Mot de passe incorrect
- ❌ Utilisateur MySQL incorrect

**Solutions :**
1. Vérifier le mot de passe dans `DATABASE_URL`
2. Pour WAMP, généralement pas de mot de passe :
   ```env
   DATABASE_URL="mysql://root:@localhost:3306/panitech_academy"
   ```
3. Si mot de passe avec caractères spéciaux, encoder l'URL :
   ```env
   DATABASE_URL="mysql://root:mot%40passe@localhost:3306/panitech_academy"
   ```

### Problème 3 : "Unknown database"

**Causes possibles :**
- ❌ La base de données n'existe pas
- ❌ Nom de base incorrect

**Solutions :**
1. Créer la base de données :
   ```sql
   CREATE DATABASE panitech_academy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. Ou importer `pani_tech_academy.sql` via phpMyAdmin
3. Vérifier le nom dans `DATABASE_URL`

### Problème 4 : "Prisma Client not generated"

**Causes possibles :**
- ❌ Le client Prisma n'a pas été généré

**Solutions :**
```bash
cd nextjs-app
npm run db:generate
```

## 📋 Checklist de Vérification

- [ ] WAMP/MySQL est démarré
- [ ] Le fichier `.env.local` existe dans `nextjs-app/`
- [ ] `DATABASE_URL` est correctement configuré
- [ ] La base de données `panitech_academy` existe
- [ ] Le client Prisma est généré (`npm run db:generate`)
- [ ] Le schéma Prisma est synchronisé (`npm run db:push`)
- [ ] Le serveur Next.js démarre sans erreur
- [ ] L'API `/api/test-db` retourne `success: true`

## 🚀 Commandes de Test

```bash
# 1. Générer le client Prisma
npm run db:generate

# 2. Synchroniser le schéma
npm run db:push

# 3. Tester la connexion (dans un autre terminal)
curl http://localhost:3000/api/test-db

# 4. Vérifier les logs du serveur
npm run dev
```

## 📝 Notes

- Les logs Prisma sont activés en mode développement
- Les erreurs de connexion apparaissent dans la console du serveur
- L'API de test est disponible uniquement en développement (peut être désactivée en production)

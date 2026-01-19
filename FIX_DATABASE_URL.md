# 🔧 Correction de DATABASE_URL

## ❌ Erreur Actuelle

```
Invalid `prisma.slider.findMany()` invocation:
The provided database string is invalid. Error parsing connection string: invalid port number in database URL.
```

## ✅ Solution

Le format de `DATABASE_URL` dans `.env.local` est incorrect. Voici le format correct :

### Format Correct

```env
DATABASE_URL="mysql://utilisateur:mot_de_passe@localhost:3306/nom_base"
```

### Exemples

**Pour WAMP (sans mot de passe) :**
```env
DATABASE_URL="mysql://root:@localhost:3306/panitech_academy"
```

**Pour WAMP (avec mot de passe) :**
```env
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/panitech_academy"
```

**Si le mot de passe contient des caractères spéciaux :**
Les caractères spéciaux doivent être encodés en URL :
- `@` devient `%40`
- `#` devient `%23`
- `$` devient `%24`
- `%` devient `%25`
- `&` devient `%26`
- `+` devient `%2B`
- `=` devient `%3D`
- `?` devient `%3F`
- `/` devient `%2F`
- `:` devient `%3A`

**Exemple avec mot de passe `P@ssw0rd#123` :**
```env
DATABASE_URL="mysql://root:P%40ssw0rd%23123@localhost:3306/panitech_academy"
```

## 🔍 Vérification

1. Ouvrir `.env.local` dans `nextjs-app/`
2. Vérifier que `DATABASE_URL` suit exactement le format ci-dessus
3. Vérifier qu'il n'y a pas d'espaces avant ou après les guillemets
4. Vérifier que le port est `3306` (port MySQL par défaut)
5. Vérifier que le nom de la base est correct : `panitech_academy`

## 🚀 Après Correction

1. Redémarrer le serveur Next.js :
   ```powershell
   # Arrêter avec Ctrl+C
   npm run dev
   ```

2. Si l'erreur persiste, vérifier :
   - MySQL est démarré dans WAMP
   - La base de données `panitech_academy` existe
   - Les identifiants sont corrects

## 📝 Note

Si vous utilisez un mot de passe vide, utilisez `:` après le nom d'utilisateur :
```env
DATABASE_URL="mysql://root:@localhost:3306/panitech_academy"
```

# 📸 Guide pour Copier les Images depuis le Projet PHP Original

## 🔍 Images Manquantes

Les fichiers suivants sont référencés mais n'existent pas encore :

1. **`/uploads/system/dark_logo.png`** - Logo sombre (utilisé dans le header)
2. **`/uploads/system/light_logo.png`** - Logo clair (utilisé dans le footer)
3. **`/uploads/system/banner_image.jpg`** - Image de bannière (utilisé dans le hero banner)
4. **`/favicon.ico`** - Favicon du site

## 📁 Structure Créée

Les dossiers suivants ont été créés :
```
nextjs-app/
  └── public/
      └── uploads/
          └── system/
```

## ✅ Solution : Copier depuis le Projet PHP Original

### Option 1 : Copier depuis le Projet PHP (Recommandé)

1. **Localiser les fichiers dans le projet PHP original :**
   ```
   panitech(3)/public_html/uploads/system/
   ├── dark_logo.png
   ├── light_logo.png
   ├── banner_image.jpg
   └── favicon.png (ou favicon.ico)
   ```

2. **Copier les fichiers vers Next.js :**
   ```powershell
   # Depuis le dossier racine du projet
   Copy-Item "uploads\system\dark_logo.png" "nextjs-app\public\uploads\system\"
   Copy-Item "uploads\system\light_logo.png" "nextjs-app\public\uploads\system\"
   Copy-Item "uploads\system\banner_image.jpg" "nextjs-app\public\uploads\system\"
   
   # Pour le favicon, copier vers la racine de public
   Copy-Item "uploads\system\favicon.png" "nextjs-app\public\favicon.ico"
   ```

### Option 2 : Récupérer depuis la Base de Données

Les noms des fichiers peuvent être stockés dans la table `settings` ou `frontend_settings`. Vérifiez avec :

```sql
SELECT * FROM settings WHERE `key` LIKE '%logo%' OR `key` LIKE '%banner%' OR `key` LIKE '%favicon%';
```

Puis copiez les fichiers correspondants depuis le projet PHP.

### Option 3 : Créer des Images de Remplacement Temporaires

Si les fichiers n'existent pas dans le projet PHP, vous pouvez créer des images de remplacement simples.

## 🔧 Script Support Board

Le script Support Board a été **désactivé en développement local** pour éviter les erreurs CORS. Il sera automatiquement activé en production.

Si vous souhaitez le réactiver en développement, modifiez `src/components/layout/footer.tsx` :

```typescript
// Changer cette ligne :
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {

// En :
if (typeof window !== 'undefined') {
```

## ✅ Vérification

Après avoir copié les images, vérifiez que les erreurs 404 ont disparu :

1. Redémarrer le serveur Next.js
2. Ouvrir la console du navigateur
3. Vérifier qu'il n'y a plus d'erreurs 404 pour :
   - `/uploads/system/dark_logo.png`
   - `/uploads/system/light_logo.png`
   - `/uploads/system/banner_image.jpg`
   - `/favicon.ico`

## 📝 Notes

- Les images doivent être dans le dossier `public/` car Next.js sert les fichiers statiques depuis ce dossier
- Le chemin `/uploads/system/...` dans le code correspond à `public/uploads/system/...` sur le disque
- Les images peuvent être optimisées avec Next.js Image component si nécessaire

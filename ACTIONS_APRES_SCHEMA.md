# 🚀 Actions à Effectuer Après Correction du Schéma Prisma

## ✅ Schéma Prisma Mis à Jour

Le schéma Prisma a été corrigé pour correspondre **exactement** à la structure de la base de données `pani_tech_academy`.

### Colonnes Ajoutées dans Course :
- ✅ `homeScreenshot`
- ✅ `emailSurveySubject`, `emailSurveyBody`, `emailSurveyEnable`
- ✅ `isUpcomingCourse`
- ✅ `selfPacedEnabled`, `instructorLedEnabled`, `corporateEnabled`
- ✅ `selfPacedPrice`, `instructorLedPrice`
- ✅ `faqs`

### Colonnes Supprimées (n'existent pas dans la BD) :
- ❌ `rating`
- ❌ `numberOfRatings`
- ❌ `instructorRevenue`
- ❌ `courseAccessibility`

## 🔧 Étapes Obligatoires

### 1. Régénérer le Client Prisma

**⚠️ IMPORTANT : Arrêter le serveur Next.js avant de régénérer**

```powershell
# Arrêter le serveur (Ctrl+C)

cd "C:\wamp64\www\panitech(3)\public_html\nextjs-app"
npm run db:generate
```

**Si erreur EPERM :**
- Fermer complètement le serveur Next.js
- Attendre quelques secondes
- Réessayer `npm run db:generate`

### 2. Vérifier le Schéma

```powershell
npm run db:push -- --accept-data-loss
```

**Note :** `--accept-data-loss` est nécessaire si des colonnes ont été supprimées. Cela ne supprimera pas les données existantes, seulement synchronisera le schéma.

### 3. Redémarrer le Serveur

```powershell
npm run dev
```

## 🧪 Tests à Effectuer

### 1. Tester la Page d'Accueil

Ouvrir : `http://localhost:3000`

**Vérifier :**
- ✅ Pas d'erreur P2022 dans la console
- ✅ Les cours s'affichent
- ✅ Les catégories se chargent dans le navbar

### 2. Tester les Requêtes

**Via l'API de test :**
```
http://localhost:3000/api/test-db
```

**Vérifier :**
- ✅ `connection.success: true`
- ✅ Les données sont récupérées

### 3. Réactiver les Relations (Optionnel)

Une fois que tout fonctionne, vous pouvez réactiver les relations dans :
- `src/features/home/actions/get-popular-courses.ts`
- `src/features/courses/actions/get-courses.ts`

**Décommenter :**
```typescript
include: {
  category: true,
  creatorUser: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      image: true,
    },
  },
}
```

## ⚠️ Problèmes Potentiels

### Erreur : "Column does not exist"

**Cause :** Le client Prisma n'a pas été régénéré

**Solution :**
```powershell
npm run db:generate
```

### Erreur : "EPERM: operation not permitted"

**Cause :** Le serveur Next.js utilise encore le client Prisma

**Solution :**
1. Arrêter complètement le serveur (Ctrl+C)
2. Attendre 5 secondes
3. Relancer `npm run db:generate`

### Erreur : "P2022: Column (not available)"

**Cause :** Le schéma ne correspond toujours pas à la BD

**Solution :**
1. Vérifier que toutes les colonnes du schéma existent dans la BD
2. Vérifier que les colonnes supprimées n'existent pas dans la BD
3. Relancer `npm run db:push`

## 📝 Notes Importantes

1. **Les colonnes `rating`, `numberOfRatings`, `instructorRevenue`, `courseAccessibility` n'existent pas** dans la table `course` réelle. Si ces données sont nécessaires, elles doivent être calculées via des jointures.

2. **Le tri par popularité** utilise maintenant `dateAdded` au lieu de `rating` dans `get-courses.ts`.

3. **Les relations `include`** peuvent maintenant être réactivées car le schéma correspond à la BD.

## ✅ Checklist

- [ ] Schéma Prisma corrigé
- [ ] Client Prisma régénéré (`npm run db:generate`)
- [ ] Schéma synchronisé (`npm run db:push`)
- [ ] Serveur redémarré (`npm run dev`)
- [ ] Page d'accueil testée (pas d'erreur P2022)
- [ ] API de test vérifiée (`/api/test-db`)
- [ ] Relations réactivées (optionnel)

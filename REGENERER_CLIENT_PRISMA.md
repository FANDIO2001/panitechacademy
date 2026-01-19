# ⚠️ URGENT : Régénérer le Client Prisma

## 🔴 Problème Identifié

Le schéma Prisma a été corrigé, mais **le client Prisma n'a pas été régénéré**. 

Les requêtes SQL tentent toujours de récupérer les colonnes qui n'existent pas :
- ❌ `rating`
- ❌ `number_of_ratings`
- ❌ `instructor_revenue`
- ❌ `course_accessibility`

## ✅ Solution : Régénérer le Client Prisma

### Étape 1 : Arrêter le Serveur Next.js

**IMPORTANT :** Le serveur doit être complètement arrêté avant de régénérer le client.

```powershell
# Dans le terminal où le serveur tourne, appuyer sur Ctrl+C
# Attendre que le serveur soit complètement arrêté
```

### Étape 2 : Régénérer le Client Prisma

```powershell
cd "C:\wamp64\www\panitech(3)\public_html\nextjs-app"
npm run db:generate
```

**Résultat attendu :**
```
✔ Generated Prisma Client (5.22.0) to .\node_modules\@prisma\client in XXXms
```

### Étape 3 : Redémarrer le Serveur

```powershell
npm run dev
```

## 🔍 Vérification

Après régénération, les requêtes SQL ne devraient plus inclure :
- ❌ `rating`
- ❌ `number_of_ratings`
- ❌ `instructor_revenue`
- ❌ `course_accessibility`

Les requêtes devraient inclure les nouvelles colonnes :
- ✅ `home_screenshot`
- ✅ `email_survey_subject`
- ✅ `email_survey_body`
- ✅ `email_survey_enable`
- ✅ `is_upcoming_course`
- ✅ `self_paced_enabled`
- ✅ `instructor_led_enabled`
- ✅ `corporate_enabled`
- ✅ `self_paced_price`
- ✅ `instructor_led_price`
- ✅ `faqs`

## ⚠️ Si Erreur EPERM

Si vous obtenez une erreur `EPERM: operation not permitted` :

1. **Fermer complètement** tous les terminaux PowerShell
2. **Attendre 10 secondes**
3. **Ouvrir un nouveau terminal**
4. **Relancer** `npm run db:generate`

## 📝 Note

Le schéma Prisma est **correct** et correspond à la base de données. Le problème vient uniquement du client Prisma qui n'a pas été régénéré.

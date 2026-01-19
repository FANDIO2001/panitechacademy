# Guide de Migration de la Base de Données

Ce document explique comment migrer la base de données MySQL existante vers Prisma.

## 📋 État Actuel

Le schéma Prisma a été créé à partir de l'analyse du fichier `pani_tech_academy.sql` qui contient **106 tables**.

## 🗄️ Tables Principales Identifiées

### Tables Core (Créées dans schema.prisma)
- ✅ `users` - Utilisateurs
- ✅ `role` - Rôles
- ✅ `category` - Catégories
- ✅ `course` - Cours
- ✅ `section` - Sections de cours
- ✅ `lesson` - Leçons
- ✅ `question` - Questions de quiz
- ✅ `quiz_results` - Résultats de quiz
- ✅ `enrol` - Inscriptions
- ✅ `payment` - Paiements
- ✅ `assignment` - Devoirs
- ✅ `assignment_submission` - Soumissions de devoirs
- ✅ `certificates` - Certificats
- ✅ `course_bundle` - Bundles de cours
- ✅ `ebook` - Ebooks
- ✅ `blogs` - Articles de blog
- ✅ `blog_category` - Catégories de blog
- ✅ `blog_comments` - Commentaires de blog
- ✅ `course_review` - Avis sur les cours
- ✅ `coupons` - Codes promo
- ✅ `live_class` - Classes en direct
- ✅ `notifications` - Notifications
- ✅ `watch_histories` - Historique de visionnage
- ✅ `settings` - Paramètres système
- ✅ `addons` - Addons
- ✅ `notes` - Notes
- ✅ `site_review` - Avis sur le site
- ✅ `sliders` - Sliders
- ✅ `subscribers` - Abonnés
- ✅ `payment_gateways` - Passerelles de paiement
- ✅ `payout` - Paiements instructeurs
- ✅ `tickets` - Tickets de support
- ✅ `ticket_description` - Descriptions de tickets

### Tables Additionnelles (À ajouter progressivement)
- `applications` - Demandes d'instructeur
- `affiliator_status` - Statut des affiliés
- `bbb_meetings` - Réunions BigBlueButton
- `bootcamp` - Bootcamps
- `bootcamp_category` - Catégories de bootcamp
- `bootcamp_live_class` - Classes en direct bootcamp
- `bootcamp_modules` - Modules bootcamp
- `bootcamp_online_class` - Classes en ligne bootcamp
- `bootcamp_purchase` - Achats bootcamp
- `bootcamp_resources` - Ressources bootcamp
- `bootcamp_sessions` - Sessions bootcamp
- `bundle_payment` - Paiements de bundles
- `bundle_rating` - Notes de bundles
- `ci_sessions` - Sessions CodeIgniter
- `cohorts` - Cohortes
- `comment` - Commentaires
- `contact` - Contacts
- `corporate_training_reqs` - Demandes de formation entreprise
- `course_affiliation` - Affiliation de cours
- `course_affiliation_payment` - Paiements d'affiliation
- `course_faq` - FAQ des cours
- `course_forum` - Forums de cours
- `course_progress` - Progression des cours
- `course_tags` - Tags de cours
- `covereds` - Couvertures
- `currency` - Devises
- `custom_page` - Pages personnalisées
- `ebook_category` - Catégories d'ebooks
- `ebook_payment` - Paiements d'ebooks
- `ebook_reviews` - Avis sur les ebooks
- `extra_sessions` - Sessions supplémentaires
- `features` - Fonctionnalités
- `flashcard_assignment_data` - Données d'assignments de flashcards
- `flashcard_assignments` - Assignments de flashcards
- `flashcard_questions` - Questions de flashcards
- `flashcard_sections` - Sections de flashcards
- `flashcards` - Flashcards
- `frontend_settings` - Paramètres frontend
- `google_reviews` - Avis Google
- `group_trainings` - Formations en groupe
- `instructor_followings` - Suivis d'instructeurs
- `jitsi_live_class` - Classes Jitsi
- `language` - Langues
- `log` - Logs
- `meeting_settings` - Paramètres de réunions
- `meeting_timings` - Horaires de réunions
- `meetings` - Réunions
- `message` - Messages
- `message_thread` - Fils de messages
- `noticeboard` - Tableau d'affichage
- `notification_statuses` - Statuts de notifications
- `notification_templates` - Modèles de notifications
- `offline_payment` - Paiements hors ligne
- `partners` - Partenaires
- `permissions` - Permissions
- `rating` - Notes
- `scorm_curriculum` - Curriculum SCORM
- `session_cleanup_log` - Logs de nettoyage de sessions
- `support_category` - Catégories de support
- `support_macro` - Macros de support
- `tag` - Tags
- `tbl_city` - Villes
- `tutor_booking` - Réservations de tuteurs
- `tutor_category` - Catégories de tuteurs
- `tutor_live_class_settings` - Paramètres de classes en direct tuteurs
- `tutor_payment` - Paiements de tuteurs
- `tutor_reviews` - Avis sur les tuteurs
- `tutor_schedule` - Horaires de tuteurs
- `useful_links` - Liens utiles
- `user_debt` - Dettes utilisateurs
- `user_history_debt` - Historique de dettes
- `watched_duration` - Durée de visionnage
- `zoom_live_class_settings` - Paramètres Zoom

## 🚀 Étapes de Migration

### 1. Configuration Initiale

```bash
cd nextjs-app
npm install
```

### 2. Configuration de la Base de Données

Créer un fichier `.env.local` avec :

```env
DATABASE_URL="mysql://user:password@localhost:3306/pani_tech_academy"
```

### 3. Génération du Client Prisma

```bash
npm run db:generate
```

Cela générera automatiquement les types TypeScript dans `node_modules/.prisma/client`.

### 4. Synchronisation du Schéma (Option 1 - Développement)

Pour synchroniser le schéma avec la base de données existante :

```bash
npm run db:push
```

⚠️ **Attention** : Cette commande modifie la structure de la base de données. Utilisez-la uniquement en développement.

### 5. Création de Migrations (Option 2 - Production Recommandée)

Pour créer des migrations versionnées :

```bash
npm run db:migrate
```

Cela créera un dossier `prisma/migrations/` avec l'historique des changements.

### 6. Visualisation de la Base de Données

```bash
npm run db:studio
```

Ouvre Prisma Studio pour visualiser et éditer les données.

## 📝 Notes Importantes

### Types de Données MySQL → Prisma

- `int` → `Int`
- `int unsigned` → `Int @db.UnsignedInt`
- `bigint` → `BigInt`
- `varchar(n)` → `String @db.VarChar(n)`
- `text` → `String @db.Text`
- `longtext` → `String @db.LongText`
- `enum(...)` → `String @db.Enum(...)`
- `timestamp` → `DateTime @db.Timestamp(0)`
- `double` → `Float`
- `decimal(10,2)` → `Float` (ou `Decimal` si nécessaire)

### Champs JSON

Certains champs sont stockés comme `longtext` mais contiennent du JSON :
- `watch_history` - JSON array
- `social_links` - JSON object
- `payment_keys` - JSON object
- `notifier_settings` - JSON object

Ces champs seront typés comme `String` dans Prisma. Vous devrez parser le JSON dans votre code.

### Relations

Les relations ont été définies pour les tables principales. Certaines relations peuvent nécessiter des ajustements selon vos besoins.

### Index

Les index principaux ont été préservés. Vérifiez que tous les index nécessaires sont présents.

## 🔄 Prochaines Étapes

1. **Tester la connexion** : Vérifier que Prisma peut se connecter à la base de données
2. **Générer les types** : Exécuter `npm run db:generate`
3. **Mettre à jour les imports** : Remplacer les imports de `@/types/database` par `@prisma/client`
4. **Ajouter les tables manquantes** : Progressivement ajouter les autres tables selon les besoins
5. **Tester les requêtes** : Vérifier que les requêtes fonctionnent correctement

## ⚠️ Avertissements

- **Ne pas utiliser `db:push` en production** - Utilisez les migrations
- **Sauvegarder la base de données** avant toute migration
- **Tester en environnement de développement** d'abord
- **Vérifier les contraintes de clés étrangères** - Certaines peuvent nécessiter des ajustements

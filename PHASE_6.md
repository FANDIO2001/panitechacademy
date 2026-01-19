# Phase 6 : Pages Publiques (Frontend)

## 📋 Objectif

Créer toutes les pages publiques du site avec le design original, incluant la page d'accueil, la liste des cours, les détails de cours, et les pages statiques.

## 🎯 Composants de la Phase 6

### 1. Page d'Accueil (`/`)
- ✅ Sliders promotionnels
- ✅ Cours populaires
- ✅ Catégories de cours
- ✅ Témoignages
- ✅ FAQ
- ✅ Formulaire newsletter

### 2. Liste des Cours (`/courses`)
- ✅ Filtres (catégorie, prix, niveau, langue, note)
- ✅ Recherche
- ✅ Tri (nouveautés, popularité, prix)
- ✅ Affichage liste/grille
- ✅ Pagination

### 3. Détails d'un Cours (`/course/[slug]/[id]`)
- ✅ Informations du cours
- ✅ Programme détaillé (sections et leçons)
- ✅ Avis et notes
- ✅ Instructeur(s)
- ✅ Prix et options d'achat
- ✅ Bouton d'inscription/achat

### 4. Pages Statiques
- ✅ À propos (`/about`)
- ✅ Contact (`/contact`)
- ✅ FAQ (`/faq`)
- ✅ CGU (`/terms`)
- ✅ Politique de confidentialité (`/privacy`)
- ✅ Politique de remboursement (`/refund-policy`)

## 📝 Structure des Fichiers

```
nextjs-app/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Page d'accueil
│   │   ├── courses/
│   │   │   └── page.tsx                # Liste des cours
│   │   ├── course/
│   │   │   └── [slug]/
│   │   │       └── [id]/
│   │   │           └── page.tsx       # Détails d'un cours
│   │   ├── about/
│   │   │   └── page.tsx                # À propos
│   │   ├── contact/
│   │   │   └── page.tsx                # Contact
│   │   ├── faq/
│   │   │   └── page.tsx                # FAQ
│   │   ├── terms/
│   │   │   └── page.tsx                # CGU
│   │   ├── privacy/
│   │   │   └── page.tsx                # Privacy
│   │   └── refund-policy/
│   │       └── page.tsx                # Refund
│   │
│   ├── features/
│   │   ├── courses/
│   │   │   ├── components/
│   │   │   │   ├── course-card.tsx     # Carte de cours
│   │   │   │   ├── course-list.tsx     # Liste de cours
│   │   │   │   ├── course-filters.tsx  # Filtres
│   │   │   │   └── course-details.tsx  # Détails
│   │   │   └── actions/
│   │   │       └── get-courses.ts      # Déjà créé
│   │   │
│   │   └── home/
│   │       ├── components/
│   │       │   ├── hero-slider.tsx     # Slider principal
│   │       │   ├── popular-courses.tsx # Cours populaires
│   │       │   ├── categories.tsx      # Catégories
│   │       │   ├── testimonials.tsx    # Témoignages
│   │       │   └── newsletter.tsx       # Newsletter
│   │       └── actions/
│   │           ├── get-sliders.ts
│   │           ├── get-popular-courses.ts
│   │           └── get-categories.ts
```

## 🔄 Flux Utilisateur

```
1. Utilisateur arrive sur la page d'accueil
   ↓
2. Voit les cours populaires et catégories
   ↓
3. Clique sur "Voir tous les cours" ou une catégorie
   ↓
4. Filtre et recherche des cours
   ↓
5. Clique sur un cours pour voir les détails
   ↓
6. S'inscrit ou achète le cours
```

## ✅ Résultat Attendu

Après cette phase :
- ✅ Page d'accueil fonctionnelle avec contenu dynamique
- ✅ Liste des cours avec filtres et recherche
- ✅ Page de détails de cours complète
- ✅ Pages statiques créées
- ✅ Design original respecté
- ✅ Responsive mobile

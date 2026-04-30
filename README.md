# Bijoux Chic - Site de Vente d'Accessoires de Bijoux

Un site web moderne et élégant pour la vente d'accessoires de bijoux créé avec HTML, CSS et JavaScript.

## 📋 Description

Bijoux Chic est une boutique en ligne complète présentant une collection de bijoux élégants包括 colliers, bracelets, boucles d'oreilles et anneaux. Le site offre une expérience utilisateur moderne avec un design responsive et des fonctionnalités interactives.

## 🌟 Fonctionnalités

### ✨ Fonctionnalités Principales
- **Design Responsive** : Adapté à tous les écrans (mobile, tablette, desktop)
- **Navigation Intuitive** : Menu hamburger pour mobile, navigation fluide
- **Filtrage de Produits** : Filtres par catégories (colliers, bracelets, boucles d'oreilles, anneaux)
- **Panier d'Achat** : Système de panier fonctionnel avec notifications
- **Vue Rapide** : Modal pour aperçu rapide des produits
- **Recherche** : Barre de recherche intégrée
- **Formulaire de Contact** : Formulaire fonctionnel avec validation
- **Newsletter** : Inscription à la newsletter
- **Animations** : Animations fluides au scroll et interactions

### 🎨 Sections du Site
1. **Header** : Navigation avec logo et icônes
2. **Hero Section** : Présentation attractive avec call-to-action
3. **Features** : Avantages et services
4. **Produits** : Grille de produits avec filtres
5. **Collections** : Présentation des collections thématiques
6. **À Propos** : Histoire et statistiques de l'entreprise
7. **Contact** : Informations de contact et formulaire
8. **Newsletter** : Inscription newsletter
9. **Footer** : Liens utiles et informations

## 🛠️ Technologies Utilisées

- **HTML5** : Structure sémantique moderne
- **CSS3** : Design avec animations et transitions
- **JavaScript ES6+** : Interactivité et fonctionnalités dynamiques
- **Font Awesome** : Icônes professionnelles
- **Google Fonts** : Typographie Poppins
- **Unsplash Images** : Images de haute qualité

## 📁 Structure des Fichiers

```
MyShop en WDF/
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── script.js           # JavaScript interactif
├── README.md           # Documentation
└── assets/             # Images et ressources (si ajoutées)
```

## 🚀 Comment Utiliser

1. **Télécharger** les fichiers du projet
2. **Ouvrir** `index.html` dans votre navigateur web
3. **Naviguer** sur le site et explorer les fonctionnalités

### Pour le développement local :
```bash
# Ouvrir avec un serveur local (recommandé)
python -m http.server 8000
# Ou utiliser Live Server dans VS Code
```

## 🎯 Personnalisation

### Modifier les couleurs
Dans `styles.css`, modifier les variables de couleur :
```css
:root {
    --primary-color: #d4af37;  /* Or */
    --text-color: #333;       /* Texte principal */
    --background: #fff;       /* Fond */
}
```

### Ajouter des produits
Dans `index.html`, dupliquer les cards de produits :
```html
<div class="product-card" data-category="categorie">
    <!-- Contenu du produit -->
</div>
```

### Personnaliser le contenu
- Modifier les textes dans `index.html`
- Ajouter vos propres images dans le dossier `assets/`
- Adapter les prix et descriptions

## 📱 Compatibilité

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile iOS 12+
- ✅ Mobile Android 8+

## 🔧 Fonctionnalités Techniques

### Performance
- Code optimisé pour un chargement rapide
- Images compressées et optimisées
- CSS et JavaScript minifiés (en production)

### Accessibilité
- Structure HTML sémantique
- Alternatives textuelles pour les images
- Navigation au clavier fonctionnelle

### SEO
- Balises meta optimisées
- Structure des titres hiérarchique
- URLs descriptives

## 📈 Améliorations Possibles

- [ ] Intégration avec un système de paiement réel
- [ ] Base de données pour les produits
- [ ] Système de comptes utilisateurs
- [ ] Panier persistant avec localStorage
- [ ] Page de paiement complète
- [ ] Système d'évaluations clients
- [ ] Gestion des stocks en temps réel

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche de fonctionnalité
3. Commit les changements
4. Push vers la branche
5. Créer une Pull Request

## 📄 Licence

Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails.

## 📞 Contact

Pour toute question ou suggestion, n'hésitez pas à contacter :
- Email : contact@bijouxchic.fr
- Téléphone : +33 1 23 45 67 89

---

**Bijoux Chic** - Votre partenaire pour une élégance intemporelle ✨

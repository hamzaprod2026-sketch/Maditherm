# MADITHERM — Site vitrine bilingue FR / EN

Projet multipage réalisé en HTML5, CSS3 et JavaScript Vanilla, sans framework frontend.

## Pages incluses
- Accueil, À propos, Services
- Chauffage, Climatisation, Piscines, Pompage, Énergie solaire
- Réalisations (galerie filtrable avec Lightbox)
- Actualités et 5 pages d'articles
- FAQ interactive
- Contact avec validation du formulaire

## Lancer le site localement
1. Extraire le ZIP.
2. Ouvrir le dossier `MADITHERM`.
3. Ouvrir `index.html` dans un navigateur.

Pour un environnement local plus proche d'un hébergement web, lancer un serveur statique depuis ce dossier, par exemple avec l'extension Live Server de Visual Studio Code. Aucun `npm install` n'est nécessaire.

## Bilingue
Le sélecteur FR / EN est disponible dans l'en-tête. Le choix est mémorisé dans LocalStorage. Les contenus principaux, menus, formulaires, FAQ et articles sont traduits.

## Formulaire de contact — à configurer
Le formulaire valide les champs puis prépare un e-mail `mailto:`. Dans `js/contact.js`, remplacer `EMAIL_A_COMPLETER` par l'adresse officielle confirmée de MADITHERM. Sans cette modification, l'application de messagerie ne pourra pas adresser correctement la demande.

## Informations à compléter avant publication
- Logo officiel (le monogramme temporaire M est une proposition graphique).
- Téléphone, WhatsApp, e-mail et adresse exacte.
- Horaires et lien Google Maps.
- Réalisations réelles et autorisées.
- Marques, équipements, certifications, partenaires et prestations détaillées confirmés par l'entreprise.
- Domaine public dans `sitemap.xml` et `robots.txt` (remplacer `www.example.com`).

Les textes de présentation restent volontairement prudents et n'inventent pas d'ancienneté, de chiffres, de clients ou de certifications. Les visuels distants sont des images illustratives chargées depuis Unsplash et nécessitent une connexion Internet.

## Préparation GitHub et Vercel
1. Créer un dépôt GitHub.
2. Ajouter tous les fichiers du dossier.
3. Pousser la branche principale.
4. Importer le dépôt dans Vercel.
5. Framework Preset : Other.
6. Build Command : laisser vide.
7. Output Directory : `.` (ou laisser la détection par défaut si Vercel sert la racine).
8. Déployer.

## Personnalisation
- Couleurs : variables CSS dans `css/style.css`.
- Traductions : `js/translations.js`.
- Rendu des pages et navigation : `js/main.js`.
- FAQ, galerie et formulaire : fichiers dédiés dans `js/`.

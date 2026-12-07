# Ta3n Kira2 Sayarat — Location de Voitures au Maroc

Site web vitrine et outil de demande de réservation pour agence de location de voitures au Maroc, développé exclusivement en **HTML5**, **CSS3**, **JavaScript Vanilla ES6+** et **SVG**, entièrement bilingue (**Arabe RTL** / **Français LTR**).

## Structure du projet

```
car-rental/
  index.html            # Structure HTML5 complète (11 sections + modales)
  css/
    style.css           # Charte graphique, variables CSS, RTL/LTR, composants
    responsive.css      # Adaptation 320px → 1920px et parcours mobile vertical
  js/
    config.js           # Coordonnées agence, horaires, villes, devise MAD
    cars.js             # Catalogue des 8 véhicules (prix, options, images)
    translations.js     # Traductions complètes Arabe (RTL) et Français (LTR)
    booking.js          # Validation dates, calcul durée/tarif, liens WhatsApp
    main.js             # Interactions DOM, filtres, sliders, modales, route animée
  assets/
    cars/               # Illustrations studio SVG des modèles secondaires
    icons/              # Voiture animée SVG de la route de réservation
    logo/               # Logos SVG (clair/sombre) et favicon SVG
    images/             # Avatars et ressources visuelles locales
```

## Personnalisation rapide

1. Ouvrir `js/config.js` et remplacer :
   - `brandName` (nom commercial de l'agence)
   - `whatsappNumber` et `whatsappDisplay` (format international sans `+`, ex: `2126XXXXXXXX`)
   - `phoneNumber`, `phoneDisplay`, `email`, `address`, `hours`
   - `locations` (aéroports et agences disponibles)
2. Ouvrir `js/cars.js` pour ajuster les véhicules, tarifs journaliers en MAD, équipements ou photos.
3. Ouvrir `js/translations.js` pour adapter les questions FAQ, les conditions de location ou remplacer les témoignages de démonstration par de vrais avis clients.

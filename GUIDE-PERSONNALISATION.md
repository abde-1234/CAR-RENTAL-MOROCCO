# Guide de personnalisation — Site vitrine de location de voitures

Ce guide vous permet d’adapter facilement toutes les informations commerciales, les véhicules, les services, les couleurs et les coordonnées de votre agence **sans modifier le code HTML**.

> **Fichiers principaux à modifier :**
> - `js/config.js` : nom de l’agence, logo, WhatsApp, téléphone, adresse, horaires, Google Maps, réseaux sociaux, couleurs, tarifs additionnels et conditions.
> - `js/cars.js` : liste des véhicules, prix, caractéristiques et visibilité.
> - `js/services.js` : activation, textes et messages WhatsApp des services.

---

## 1. Modifier le nom de l’agence et le slogan

Ouvrez le fichier `js/config.js` et modifiez les lignes suivantes :

```js
brandName: 'Nom de Votre Agence',
isDemoData: false, // Passez à false une fois vos vraies coordonnées saisies
defaultLanguage: 'ar', // 'ar' pour arabe par défaut, 'fr' pour français par défaut
```

Puis adaptez le slogan et la description du pied de page dans `branding` :

```js
slogan: {
  ar: 'شعار وكالتكم بالعربية',
  fr: 'Votre slogan commercial en français'
},
footerDescription: {
  ar: 'وصف قصير لوكالتكم بالعربية...',
  fr: 'Description courte de votre agence en français...'
}
```

Le titre de l’onglet du navigateur, les balises de partage et les mentions de copyright se mettent à jour automatiquement.

---

## 2. Remplacer le logo et le favicon

1. Placez vos fichiers images (SVG ou PNG transparent) dans le dossier `assets/logo/` :
   - Logo principal (en-tête sur fond clair) : ex. `assets/logo/mon-logo.svg`
   - Logo blanc (pied de page sur fond bleu foncé) : ex. `assets/logo/mon-logo-blanc.svg`
   - Favicon (icône de l’onglet) : ex. `assets/logo/mon-favicon.svg`
2. Indiquez leurs chemins dans `js/config.js` :

```js
branding: {
  logo: '/assets/logo/mon-logo.svg',
  logoWhite: '/assets/logo/mon-logo-blanc.svg',
  favicon: '/assets/logo/mon-favicon.svg',
  ...
}
```

---

## 3. Modifier le numéro WhatsApp et le téléphone

Dans `js/config.js`, remplacez les valeurs de démonstration :

```js
whatsappNumber: '212612345678', // Sans "+" ni espaces (indicatif 212 + numéro)
whatsappDisplay: '06 12 34 56 78',
phoneNumber: '+212612345678',
phoneDisplay: '06 12 34 56 78',
email: 'contact@votre-agence.ma',
```

**Important :**
- Si `whatsappNumber` est vide ou invalide, les boutons WhatsApp sont automatiquement désactivés avec un message d’information clair pour éviter toute erreur d’envoi.
- Toutes les demandes de réservation (en-tête, cartes véhicules, fiche détaillée, bannière finale, section localisation et bouton flottant) utilisent ce numéro unique.

---

## 4. Ajouter, modifier ou masquer un véhicule

Ouvrez le fichier `js/cars.js`. Chaque véhicule est un bloc dans la liste `FLEET_CARS` :

- **Masquer temporairement un véhicule du catalogue :** passez `visible: true` à `visible: false`.
  > *Remarque : `visible` gère uniquement l’affichage dans le catalogue vitrine. Il ne vérifie pas la disponibilité réelle du véhicule aux dates choisies par un client (qui reste confirmée par votre équipe sur WhatsApp).*
- **Ajouter un véhicule :** copiez un bloc existant, donnez-lui un `id` unique (ex. `'dacia-jogger'`), placez sa photo `.webp` ou `.jpg` dans `src/assets/images/` et mettez à jour les champs :
  - `brand`, `model`, `name`, `year`
  - `category` (`'economic'`, `'suv'`, `'automatic'`, ou `'luxury'`)
  - `fuel` (`'diesel'` ou `'petrol'`), `transmission` (`'manual'` ou `'automatic'`)
  - `seats`, `doors`, `ac` (`true` ou `false`)
  - `description` et `features` en arabe (`ar`) et en français (`fr`).

---

## 5. Modifier les prix, cautions et suppléments

### Prix par véhicule (`js/cars.js`)
Pour chaque voiture, ajustez :
- `pricePerDay` : tarif journalier en MAD (obligatoire).
- `weeklyPrice` : tarif forfaitaire pour 7 jours (optionnel, laissez `null` si vous appliquez simplement le tarif journalier × 7).
- `monthlyPrice` : tarif forfaitaire pour 30 jours (optionnel, laissez `null` pour le calcul journalier).
- `deposit` : montant indicatif de la caution en MAD (ex. `5000`), ou `null` pour afficher « À confirmer ».

### Frais de livraison et suppléments (`js/config.js`)
Dans la section `pricing` :
- `deliveryFee` : passez `enabled: true` et indiquez `amountMAD` si vous souhaitez ajouter des frais de livraison fixes à l’estimation.
- `extras` : passez `enabled: true` et indiquez `pricePerDay` pour proposer des options cochables (siège bébé, conducteur additionnel, GPS) dans le calculateur détaillé.

---

## 6. Ajouter, modifier ou désactiver un service

Ouvrez le fichier `js/services.js`. Chaque service contient :
- `active` : mettez `false` pour masquer le service sans le supprimer.
- `title` et `description` (`ar` / `fr`) : textes affichés sur la carte.
- `details` et `highlights` (`ar` / `fr`) : contenu affiché quand le visiteur clique sur **Voir les détails**.
- `image` : laissez `null` pour garder l’icône vectorielle, ou indiquez un chemin d’image pour l’afficher dans la fenêtre de détails.
- `whatsappMessage` (`ar` / `fr`) : message pré-rempli envoyé sur WhatsApp (`{brand}` et `{service}` sont remplacés automatiquement).

---

## 7. Configurer Google Maps

Par défaut (`configured: false`), aucune carte fictive n’est affichée. Pour activer votre carte officielle :

1. Recherchez votre agence sur Google Maps, cliquez sur **Partager** → **Intégrer une carte**, puis copiez uniquement l’adresse `https://www.google.com/maps/embed?pb=...` contenue dans `src="..."`.
2. Copiez également le lien de partage normal pour le bouton **Itinéraire**.
3. Renseignez ces deux liens dans `js/config.js` :

```js
googleMaps: {
  configured: true,
  embedUrl: 'https://www.google.com/maps/embed?pb=VOTRE_CODE_ICI',
  directionsUrl: 'https://maps.app.goo.gl/VOTRE_LIEN_ICI'
}
```

La carte interactive et le bouton **Itinéraire** apparaîtront immédiatement dans la section Localisation.

---

## 8. Modifier les horaires, l’adresse et la ville

Dans `js/config.js`, mettez à jour `city`, `address` et `hours` en arabe et en français, ainsi que la liste `locations` (aéroports et centres-villes proposés dans le formulaire de réservation).  
N’oubliez pas de passer `isDemoData: false` afin de masquer le bandeau d’avertissement « données de démonstration ».

---

## 9. Changer les couleurs et typographies

Dans `js/config.js`, modifiez la section `theme` :

```js
theme: {
  primaryColor: '#0b2a5b',      // Couleur principale (titres, en-têtes)
  primaryDarkColor: '#041634',  // Fond du pied de page
  secondaryColor: '#0d5ec9',    // Bleu d'action secondaire et icônes
  accentColor: '#1ba1f2',       // Traits décoratifs et accents
  buttonColor: '#19c35b',       // Couleur des boutons WhatsApp
  fontArabic: '"Cairo", "Inter", system-ui, -apple-system, sans-serif',
  fontLatin: '"Inter", "Cairo", system-ui, -apple-system, sans-serif'
}
```

Ces valeurs mettent automatiquement à jour les variables CSS du site (`--brand-primary`, `--brand-secondary`, `--brand-accent`, `--brand-button`, `--font-ar`, `--font-latin`).

---

## 10. Configurer les réseaux sociaux, conditions de location et mentions légales

- **Réseaux sociaux (`socials` dans `js/config.js`) :** renseignez l’URL complète (`https://...`) pour `facebook`, `instagram` et `tiktok`. Tout champ laissé vide `''` est automatiquement masqué dans le pied de page.
- **Conditions de location (`rentalConditions` dans `js/config.js`) :** complétez les 9 rubriques (documents, âge minimum, permis, caution, assurance, kilométrage, carburant, annulation, prolongation) puis passez `isTemplate: false`.
- **Mentions légales (`legal` dans `js/config.js`) :** renseignez `companyName`, `rc`, `ice`, `ifCode` ainsi que vos textes légaux officiels avant mise en ligne.

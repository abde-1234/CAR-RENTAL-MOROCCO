# TASK 09 — Rapport de Validation Mobile Pixel Perfect (`CAR-RENTAL-MOROCCO`)

## 1. Objectif et périmètre
Reproduction stricte sur mobile (référence `390 px`, vérifications de `320 px` à `1440 px`) de la composition horizontale, des proportions, des couleurs et des illustrations de la maquette de référence (`/public/assets/aistudio/__________________________________dd09d7f3.png`), exclusivement en **HTML5, CSS3, JavaScript Vanilla ES6+ et SVG** (avec build Vite inchangé).

## 2. Modifications réalisées
- **`index.html`** :
  - Suppression du `<source media="(max-width: 767px)">` portrait dans le Hero afin de conserver le visuel paysage avec le SUV complet et la Koutoubia à droite dès `390 px`.
  - Suppression complète du markup vertical `#steps-timeline-mobile` au profit de l'unique route sinueuse horizontale `#road-showcase`.
  - Ajout de `hidden` par défaut sur `#cars-filters` et ajout de `#cars-filters-toggle` (`تصفية الفئة` / `Filtrer`) à côté de `#toggle-all-cars-btn`.
  - Passage de `.faq-illustration-img` à `loading="eager"` pour garantir l'affichage immédiat de l'illustration 3D dans la grille FAQ horizontale.
- **`js/translations.js`** :
  - Ajout de `cars.filterBtn` en arabe (`تصفية الفئة`) et en français (`Filtrer`).
- **`css/style.css`** :
  - Masquage du bouton WhatsApp dans les 4 cartes principales `.services-grid:not(.services-extra-grid) .service-actions-row` (le clic/Entrée sur la carte ouvre `#service-modal`).
  - Transformation de `.step-badge-num` en marqueur goutte vert orienté (`border-radius: 50% 50% 50% 4px; transform: rotate(-45deg);` avec `> span` redressé à `45deg`).
  - Masquage de `.car-actions` sur les cartes compactes du carrousel (`.fleet-stage:not(.is-expanded) .car-actions { display: none; }`) et ajout de `.cars-toggle-actions` / `.btn-filters-toggle`.
  - Masquage des paragraphes `.why-desc` pour reproduire les 4 cartes compactes de la maquette.
- **`css/responsive.css`** (`<= 767px` et repli `<= 359px`) :
  - **Hero mobile (`390 px`..`767 px`)** : disposition côte à côte (`flex-direction: row`), texte sur la moitié gauche avec dégradé bleu marine (`max-width: 50%`), SUV complet et architecture marocaine visibles à droite (`object-position: 92% 62%`).
  - **Formulaire de réservation** : 3 champs pilules sur **1 seule ligne** en arabe RTL **et** en français LTR dès `360 px` (`grid-template-columns: 1.16fr 1fr 1fr`), bouton de recherche pleine largeur et déclencheur discret `+ خيارات إضافية` dessous (repli 1 colonne sous `360 px`).
  - **Services** : 4 cartes alignées sur **1 seule rangée** dès `360 px` (repli 2×2 sous `360 px`), avec icône SVG, titre court et extrait 2 lignes.
  - **Route sinueuse** : conservation de la route sinueuse horizontale `.road-showcase` sur **toutes** les largeurs (y compris `320 px`), avec pins gouttes verts et voiture animée.
  - **Flotte** : 3 cartes compactes côte à côte avec flèches latérales dès `360 px` (photo détourée, nom, spécifications lisibles sans troncature, tarif en MAD), dépliage complet sur 2 colonnes via `#toggle-all-cars-btn` (repli scroll-snap 1 carte sous `360 px`).
  - **Pourquoi nous choisir** : 4 cartes horizontales dès `360 px` (repli 2×2 sous `360 px`).
  - **Témoignages** : bannière bleu royal avec **3 cartes blanches côte à côte** et flèches latérales dès `360 px` (`getReviewsPerPage()` synchronisé à `3`, repli 1 carte sous `360 px`).
  - **FAQ** : disposition horizontale 2 colonnes dès `360 px` (voiture 3D + `?` à gauche, 6 accordéons fermés par défaut à droite ; repli 1 colonne sous `360 px`).
- **`js/main.js`** :
  - Ajout de `state.showFleetFilters`, synchronisation d'affichage de `#cars-filters`, accessibilité clavier (`role="button"`, `tabindex="0"`, `Enter`/`Space`) sur `.car-card`, mise à jour de `getReviewsPerPage()`, ajout du `<span>` interne dans `.step-badge-num`, et suppression des références mortes à `#steps-timeline-mobile`.
- **`tests/smoke.test.mjs`** :
  - Vérification de `TRANSLATIONS.ar.cars.filterBtn` / `TRANSLATIONS.fr.cars.filterBtn`, de l'absence de `steps-timeline-mobile` et de la présence de `id="cars-filters-toggle"`.

## 3. Contrôles techniques et navigateur réel (Chromium Headless)

### Commandes exécutées (exit code `0`)
- `npm ci` : `101` paquets installés, `0` vulnérabilité.
- `npm run lint` (`tsc --noEmit && eslint js/*.js tests/*.mjs eslint.config.mjs`) : aucune erreur.
- `npm test` (`node --test tests/smoke.test.mjs`) : `6/6` tests réussis.
- `npm run build` (`vite build`) : build réussi en `212 ms`.

### Mesures Chromium multi-résolutions (`http://127.0.0.1:3000/`)
| Résolution | Débordement horizontal | Lignes formulaire | Lignes services | Cartes flotte / lignes | Cartes مزايا / lignes | Avis / lignes | FAQ côte à côte | FAQ ouverts au chargement | Images visibles cassées |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `320 × 568` | `0 px` | `3` (repli lisible) | `2` | `8` (carrousel horizontal) / `1` | `2` | `1` / `1` | Non (repli 1 col.) | `0` | `0` |
| `375 × 812` | `0 px` | `1` | `1` | `3` / `1` | `1` | `3` / `1` | Oui | `0` | `0` |
| `390 × 844` | `0 px` | `1` | `1` | `3` / `1` | `1` | `3` / `1` | Oui | `0` | `0` |
| `430 × 932` | `0 px` | `1` | `1` | `3` / `1` | `1` | `3` / `1` | Oui | `0` | `0` |
| `449 × 844` | `0 px` | `1` | `1` | `3` / `1` | `1` | `3` / `1` | Oui | `0` | `0` |
| `768 × 1024` | `0 px` | `1` | `2` | `2` / `1` | `2` | `2` / `1` | Non (`<=960px` tablette) | `0` | `0` |
| `1024 × 768` | `0 px` | `1` | `1` | `3` / `1` | `1` | `3` / `1` | Oui | `0` | `0` |
| `1440 × 900` | `0 px` | `1` | `1` | `3` / `1` | `1` | `3` / `1` | Oui | `0` | `0` |

### Interactions vérifiées dans Chromium à `390 × 844`
- `CONSOLE_ERRORS`: `[]`
- `NETWORK_ERRORS`: `[]`
- Filtre dépliable `#cars-filters-toggle` : masqué par défaut (`hidden: true`), affiché au clic (`hidden: false`), refermé au second clic (`hidden: true`).
- Clic sur carte véhicule `.car-card` : ouverture de `#car-modal` confirmée et fermeture fonctionnelle.
- Clic sur carte service `.service-card` : ouverture de `#service-modal` confirmée.
- Accordéon FAQ : tous fermés par défaut (`aria-expanded="false"`), ouverture/fermeture au clic confirmée.
- Bascule vers le français (`FR` / `dir="ltr"`) : `0 px` de débordement horizontal, `1` ligne pour les 3 champs du formulaire, `1` rangée de 4 cartes pour Services.

## 4. Captures produites et vérifiées visuellement
- `verification/mobile-320.png`
- `verification/mobile-390.png`
- `verification/mobile-449.png`
- `verification/desktop-1440.png`
- `verification/mobile-fullpage.png`

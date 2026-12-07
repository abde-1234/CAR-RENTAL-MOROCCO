# TASK 08 — Rapport de correction complète des erreurs et préparation au déploiement Vercel

## 1. Cause exacte de l'erreur `npm ERESOLVE`
Lors de l'exécution de `npm install` sur Vercel (et reproduit localement via `npm install --package-lock-only --dry-run`), `npm` résolvait `"vite": "^8.3.0"` vers `vite@8.4.1`, qui déclare :
- `peerOptional esbuild@"^0.27.0 || ^0.28.0"`

Or `package.json` contenait `"esbuild": "^0.25.0"` dans `devDependencies` (vestige du template initial), ce qui provoquait l'erreur bloquante :
```
npm error code ERESOLVE
npm error ERESOLVE could not resolve
npm error While resolving: vite@8.4.1
npm error Found: esbuild@0.25.12
npm error Could not resolve dependency:
npm error peerOptional esbuild@"^0.27.0 || ^0.28.0" from vite@8.4.1
```
De plus, le dépôt utilisait `bun.lock` sans `package-lock.json`, empêchant Vercel d'exécuter un arbre verrouillé avec `npm ci`.

## 2. Packages incompatibles ou inutilisés identifiés
Le site applicatif (`index.html`, `css/*.css`, `js/*.js`) est 100 % **HTML5 + CSS3 + JavaScript Vanilla ES6+ + SVG**. Les dépendances suivantes provenaient du modèle initial et n'étaient utilisées nulle part dans l'application :
- **Supprimées de `dependencies`** : `@google/genai`, `@tailwindcss/vite`, `@vitejs/plugin-react`, `lucide-react`, `react`, `react-dom`, `express`, `dotenv`, `motion`.
- **Supprimées de `devDependencies`** : `@types/react`, `@types/react-dom`, `@types/express`, `autoprefixer`, `tailwindcss`, `tsx`, `esbuild` (`^0.25.0`, source directe du conflit `ERESOLVE`).
- **Conservées / ajoutées dans `devDependencies`** :
  - `vite`: `^8.4.1`
  - `typescript`: `^7.0.2`
  - `@types/node`: `^22.14.0` (requis par `vite.config.ts`)
  - `eslint`: `^10.16.0`, `@eslint/js`: `^10.0.1`, `globals`: `^16.5.0` (validation qualité ES6+ sans avertissement de dépréciation)

## 3. Origine du warning `npm warn Unknown env config "cache-dir"`
- Aucun fichier `.npmrc` ni variable `cache-dir` n'existe dans le code source du projet.
- Ce warning provient de l'environnement d'exécution Vercel (`Vercel CLI 68.6.0` ou variable d'environnement `NPM_CONFIG_CACHE_DIR` / `npm_config_cache_dir` ; npm 10+ utilise `cache` / `npm_config_cache` et avertit sur `cache-dir`).
- **Action côté Vercel** : dans *Project Settings → Environment Variables*, vérifier si une variable `NPM_CONFIG_CACHE_DIR` (ou `npm_config_cache_dir`) a été ajoutée manuellement et la supprimer si présente. Si elle provient uniquement du runner Vercel CLI, il s'agit d'un simple `warn` non bloquant qui n'empêche pas le build.

## 4. Fichiers modifiés, ajoutés et supprimés
- **Modifiés** :
  - `package.json` : nom `car-rental-morocco`, `engines` (`"node": "22.x"`, `"npm": ">=10.0.0"`), scripts `lint` et `test`, nettoyage complet des dépendances.
  - `vite.config.ts` : suppression des plugins inutilisés `@vitejs/plugin-react` et `@tailwindcss/vite`, remplacement de `__dirname` par `import.meta.dirname` (zéro warning Vite 8), conservation du plugin de copie `src/assets` et `assets` vers `dist/`.
  - `tsconfig.json` : configuration adaptée à Vite sans JSX React (`"types": ["node"]`, `"include": ["vite.config.ts"]`).
  - `.gitignore` : ajout de `.vercel/`, `.cache/`, `.npm/`, `*.tsbuildinfo` (en conservant `.env*` et `!.env.example`).
- **Ajoutés** :
  - `package-lock.json` : généré proprement pour `npm ci`.
  - `vercel.json` : configuration Vite officielle (`installCommand: "npm ci"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`).
  - `eslint.config.mjs` : configuration ESLint v10 pour `js/*.js` et `tests/*.mjs`.
  - `tests/smoke.test.mjs` : tests unitaires Node (`node:test`) et vérification sensible à la casse de tous les assets sous Linux.
- **Supprimés** :
  - `bun.lock` (remplacé par `package-lock.json`).
  - `src/App.tsx`, `src/main.tsx`, `src/index.css` (fichiers d'amorçage React/Tailwind inutilisés ; le dossier `src/assets/images/` est intégralement conservé).

## 5. Version Node.js recommandée
- **Node.js `22.x` LTS** (`>=20.19.0 || >=22.12.0` requis par Vite 8.4.1 et ESLint 10.16.0 ; testé sur `Node v22.23.5` et `npm 10.9.9`).
- À vérifier dans Vercel : *Project Settings → Build and Deployment → Node.js Version* sur **22.x** (détecté automatiquement via `engines.node`).

## 6. Résultats des commandes obligatoires et vérifications
- **`npm ci`** : Succès complet (`added 101 packages in 3s`, `0 vulnerabilities`, aucun `ERESOLVE`, aucun warning de dépréciation).
- **`npm run lint`** (`tsc --noEmit && eslint js/*.js tests/*.mjs eslint.config.mjs`) : Succès (0 erreur, 0 warning).
- **`npm test`** (`node --test tests/smoke.test.mjs`) : **6 / 6 tests réussis** (calcul de durée avec heures de grâce, calcul de tarifs, garde-fous WhatsApp/téléphone/email, parité AR/FR, existence et casse exacte de tous les assets locaux HTML/JS).
- **`npm run build`** (`vite build`) : Succès en `204ms` (0 warning ; `dist/index.html`, bundle CSS, bundle JS, WebP, JPG, logos et avatars SVG tous copiés dans `dist/`).
- **Contrôle HTTP et navigateur Chromium sur `npm run preview`** :
  - **28 / 28 requêtes HTTP** retournent `200 OK` (HTML, CSS, JS, images WebP/JPG, SVG logos et avatars).
  - **Tests fonctionnels validés** : recherche de réservation (4 jours), filtre SUV (`2` cartes), modale véhicule + calcul total (`1000 درهم`), modale service, accordéon FAQ, tracé SVG de route animée (`1276`), garde-fou WhatsApp non configuré, bascule AR (RTL) / FR (LTR), `0` débordement horizontal en `1440px` et `390px`, `0` erreur console/réseau.

## 7. Sécurité
- Scan complet effectué : aucune clé API Gemini, aucun token GitHub, aucun secret Vercel ni fichier `.env` privé présent dans le dépôt (seul `.env.example` est suivi).

## 8. Configuration Vercel définitive (`vercel.json`)
- Framework Preset : `Vite`
- Install Command : `npm ci`
- Build Command : `npm run build`
- Output Directory : `dist`

## 9. État de la synchronisation GitHub et du déploiement Vercel
- L'environnement local du conteneur ne dispose ni d'un dépôt `.git` initialisé/authentifié, ni des CLI `gh` ou `vercel`.
- **Aucune modification n'a donc été poussée automatiquement vers `abde-1234/CAR-RENTAL-MOROCCO` et aucun déploiement Vercel distant n'a encore été déclenché depuis ce conteneur.**
- Tous les fichiers sont prêts à être commités et poussés avec :
  ```bash
  git add -A
  git commit -m "fix: resolve npm dependency conflicts and vercel deployment errors"
  git push
  ```
- Le déploiement ne doit être considéré comme confirmé qu'après exécution et validation du build sur le tableau de bord Vercel suite au `git push`.

# Point portfolio — SAÉ 1.05 (Les Semelles du Lomont)

## Auto-positionnement sur les apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
| :--- | :--- | :--- |
| **AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif** | Fait avec aide | Organisation du dépôt (`css/`, `medias/`, `src/js/lightbox.js`, 8 pages HTML et `404.html`) sous VS Code + suivi Git et pose du tag de rendu |
| **AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace** | Fait avec aide | Structure sémantique (`header`, `main`, `nav`, `section`, `article`, `footer`) sur l'ensemble du site + feuille `css/style.css` (variables, charte rétro, optimisation des médias `.avif`/`.webm`) |
| **AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples** | Fait avec aide | Intégration de la visionneuse photo (`src/js/lightbox.js` + `<dialog id="photo-lightbox">`) sur `sortie-cretes-du-lomont.html` et `sortie-raquettes-ballon-alsace.html` + formulaire de recherche sur `404.html` |
| **AC14.04 · Mettre en ligne une application Web en utilisant une solution d’hébergement standard** | Fait seul | Déploiement continu sur Netlify (`sae105-sae105-2026-tan-mathis.netlify.app`) depuis GitHub et vérification en ligne de la page `404.html` |

---

## Trace développée : intégration et débogage de la visionneuse photo (lightbox)

**Situation :**
En fin de semaine, lors de la finalisation des fiches de randonnées (`sortie-cretes-du-lomont.html` et `sortie-raquettes-ballon-alsace.html`), j'ai mis en place une visionneuse plein écran (lightbox) permettant d'agrandir les photos des sorties et de naviguer entre elles.

**Argumentation :**
J'avais d'abord cherché à limiter au maximum le JavaScript en privilégiant du HTML/CSS natif, mais pour cette galerie interactive (ouverture au clic ou au clavier, boutons précédent/suivant et fermeture), j'ai appliqué la méthode vue en TP5 avec une balise `<dialog>` et un script dédié. Au premier test dans le navigateur, l'interaction ne se déclenchait pas : le fichier dans `src/js/` s'appelait encore `script.js` alors que le HTML appelait `src/js/lightbox.js`. J'ai vérifié l'arborescence dans VS Code, renommé le fichier pour aligner les chemins et contrôlé le rendu dans le navigateur. Ce que je ferais autrement : vérifier systématiquement les chemins et noms de fichiers dès la création du script et tester immédiatement dans l'inspecteur du navigateur avant d'enchaîner sur le style.

**Composante essentielle illustrée :**
Produire des pages Web dynamiques / interactives de qualité en respectant les bonnes pratiques d'intégration, d'accessibilité et de structuration du code.
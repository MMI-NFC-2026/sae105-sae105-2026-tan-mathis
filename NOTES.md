# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
la maquette a pris un certain temps, mais j'ai trouver une commande pour copier les attributs de certains objets pour pouvoir aller plus rapidement "ctrl + alt + c" et "ctrl + alt + v", plus de difficulté à faire les variables. 
## Le HTML
J'ai structuré les 8 pages avec des balises sémantiques (`header`, `main`, `nav`, `section`, `article`, `footer`) et réutilisé la même grille (`.sorties-grid` et `.panel-card`) pour la section « Nos niveaux » sur `sorties.html`. J'ai aussi intégré une balise `<video>` avec sous-titres (`.vtt`) sur `le-club.html` et ajouté l'option « Sportif » dans le filtre de niveau.
## Le CSS
J'ai posé les variables de couleur et d'espacement en haut de `style.css` pour garder l'identité rétro (bordures 2px et ombres décalées `4px 4px 0`). J'ai eu un petit bug au début avec `- { box-sizing: border-box; }` au lieu de `*`, et j'ai dû ajouter des règles sur `.niveau-card` pour annuler la marge basse par défaut de `.panel-card` et aligner les trois colonnes.
## Le défi de ma charte
Pour respecter la charte rétro (`#FBF1DC`, `#183D3D`, `#B8391F`, `#F1B434`, police Rubik) tout en ajoutant de nouveaux blocs comme « Nos niveaux », j'ai gardé les pastilles `.niveau-badge` et les ombres franches plutôt que de créer un style à part. Ce que j'ai retenu : réutiliser les composants existants garde le site cohérent et évite d'alourdir le CSS.
## L’accessibilité
Le site est facile d'accès, facile à naviguer dessus et simple à prendre en main. J'ai ajouté des `aria-label` et `aria-controls` sur le menu `<details>`, masqué les icônes décoratives aux lecteurs d'écran avec `aria-hidden="true"`, gardé des zones cliquables d'au moins `44px` et prévu un fichier `.vtt` pour la vidéo.
## Le poids des pages
J'ai utilisé le format `.avif` pour les visuels et les icônes afin d'alléger le chargement. En revanche, la vidéo téléchargée lagguait au départ car elle était trop lourde : j'ai dû la convertir et la réduire (en `.webm` / 720p) pour qu'elle reste fluide sans faire exploser le poids de la page.
## Le JavaScript
J'ai tout fait pour éviter le JavaScript, en privilégiant du HTML/CSS natif (par exemple `<details>`/`<summary>` pour le menu et les formulaires classiques), et j'ai demandé à l'IA de m'aider pour les parties où je voulais garder la solution la plus simple sans script complexe.
Pour la partie Issus 3, j'ai préféré utiliser JavaScript pour appliquer ce que l'on a appris lors du TP5 en développement web
## L’IA
J'ai utilisé l'IA pour générer des prompts Figma (notamment pour les partenaires et la section « Nos niveaux »), corriger des détails de CSS et comprendre comment intégrer la vidéo. Ce que j'ai retenu : il faut toujours vérifier le code généré dans le navigateur et l'adapter à ses propres fichiers et classes.
# Portfolio couture – Harryum Ljutvi

Site statique, sans outil de build : il suffit d'ouvrir `index.html`.

```
portfolio-couture/
├── index.html      contenu de la page et photos du carrousel
├── css/style.css   styles (couleurs en variables au début du fichier)
├── js/main.js      carrousel et affichage plein écran
└── images/         photos (photo-01.webp … photo-28.webp)
```

## Modifier
- **Légende d'une photo** : dans `index.html`, attributs `data-cap` (texte affiché) et `alt` (texte accessible) de chaque `<figure class="slide">`.
- **Ajouter une photo** : copier l'image (webp ou jpg, 1400 px maximum) dans `images/`, puis dupliquer un bloc `<figure class="slide">` dans `#track` en renseignant `src`, `width` et `height`.
- **Changer l'ordre** : déplacer les blocs `<figure>`.
- **Couleurs** : variables `--bg`, `--tx`, `--ac`… au début de `css/style.css`.

## Mettre en ligne (GitHub Pages)
1. Dépôt public nommé `ljutvi31.github.io`.
2. Y déposer le contenu du dossier (`index.html`, `css`, `js`, `images`).
3. Settings, Pages : branche `main`, dossier `/ (root)`.
4. Adresse : https://ljutvi31.github.io/

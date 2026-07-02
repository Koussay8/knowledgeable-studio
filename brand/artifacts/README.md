# Artifacts sources — lisibles et analysables

Ce dossier contient le code source complet (HTML/CSS/SVG) de chaque artifact produit pendant le travail de marque, exactement tel que publié — pas un résumé. Les résumés narratifs correspondants sont dans le dossier parent (`../01-market-analysis.md`, `../02-positioning.md`, `../03-identity-system.md`).

## Fichiers

| Fichier | Contenu | Artifact publié |
|---|---|---|
| `01-market-analysis.html` | Analyse concurrentielle + 5 profils d'audience + recommandation | [lien](https://claude.ai/code/artifact/6630681c-f179-46be-ab90-4069e8738add) |
| `02-positioning.html` | Positionnement, valeurs, catégorie, ton, architecture de marque | [lien](https://claude.ai/code/artifact/5c16505d-4884-402a-b8f1-dda0e2952d3f) |
| `03-identity-system.html` | Système d'identité complet : références, logo, couleur, typographie, imagerie, iconographie, motion, journal de friction | [lien](https://claude.ai/code/artifact/24cee7a2-fc6d-4598-b8fd-68318e3e2ebe) |
| `03a-application-homepage.html` | Test système — page d'accueil marketing | [lien](https://claude.ai/code/artifact/d7362b64-0450-4afd-b1bf-27bf76eee581) |
| `03b-application-social-post.html` | Test système — post réseau social, avatars, fil de discussion | [lien](https://claude.ai/code/artifact/2a5b00e3-902a-454d-96af-67b15c31fd1a) |
| `03c-application-product-ui.html` | Test système — flux de génération, lecteur à deux voix | [lien](https://claude.ai/code/artifact/68996063-cc46-46ae-978d-63d136494284) |

## Une différence par rapport aux artifacts publiés

Les fichiers `03*.html` intègrent normalement les polices Fraunces, Karla et IBM Plex Mono auto-hébergées en `@font-face` avec le payload woff2 encodé en base64 (nécessaire pour l'affichage dans un artifact, dont la CSP bloque les polices en CDN externe). Ici, ce payload binaire a été retiré et remplacé par le marqueur `[BASE64_WOFF2_OMITTED_FOR_READABILITY]` — il n'apporte aucune information de design et rendait les fichiers illisibles (200 Ko+ de texte encodé par fichier). Toutes les déclarations `@font-face` (famille, graisse, style) sont conservées intactes ; seul le flux binaire est coupé. Le reste — tokens CSS, palette, échelle typographique, structure HTML, tracés SVG du logo, copie — est intégral et identique à ce qui est publié.

Polices utilisées, à récupérer via `@fontsource` ou Google Fonts si besoin de reconstituer le rendu exact : `fraunces` (400/500/600, 600 italique), `karla` (400/500/700), `ibm-plex-mono` (400/500). Licence SIL Open Font License 1.1.

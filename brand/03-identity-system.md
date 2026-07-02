# Knowledgeable.studio — Système d'identité visuelle

*Artifact original : [voir en ligne](https://claude.ai/code/artifact/24cee7a2-fc6d-4598-b8fd-68318e3e2ebe)*
*Applications testées : [page d'accueil](https://claude.ai/code/artifact/d7362b64-0450-4afd-b1bf-27bf76eee581) · [post réseau social](https://claude.ai/code/artifact/2a5b00e3-902a-454d-96af-67b15c31fd1a) · [interface produit](https://claude.ai/code/artifact/68996063-cc46-46ae-978d-63d136494284)*

Construit exclusivement sur le positionnement ([02-positioning.md](02-positioning.md)) et l'audience de lancement ([01-market-analysis.md](01-market-analysis.md)). Aucune décision de ce document ne redéfinit le message ou l'audience — seule la traduction visuelle a été ajoutée ici.

## Références réelles analysées avant de dessiner

| Marque | Verdict | Pourquoi |
|---|---|---|
| Substack | Pertinent en partie | Orange signature (#FF6719) sur Roboto, ton éditorial chaleureux — exactement l'univers de l'audience. Mais adjacence de catégorie trop forte : reprendre son registre ferait passer la marque pour "une fonctionnalité Substack". On retient l'énergie éditoriale, on rejette la couleur et la police. |
| Bear | Pertinent | Un seul accent rouge décisif sur du blanc, typographie maison discrète. Preuve qu'un outil d'écriture peut avoir une forte personnalité sans être bruyant — référence directe pour le principe de retenue et d'accent unique. |
| Kit (ex-ConvertKit) | À éviter | Bleu vif, police bold, storytelling "disruption formula". Cible aussi les créateurs mais le registre SaaS-optimiste-corporate est à l'opposé du ton pair-à-pair, sobre sur l'IA, imposé par la recherche d'audience. Sert de contre-exemple. |
| Overcast | Pertinent | Icône nuage + éclair : une métaphore, pas un micro ou une onde sonore littérale. Prouve qu'une marque audio peut se distinguer du cliché catégoriel avec un glyphe abstrait lisible à 16px. |
| Are.na | Pertinent | Palette quasi neutre, traits fins, grand espace blanc — le registre "outil indie", pas SaaS d'entreprise. Confirme que l'audience fait confiance à la retenue visuelle plus qu'à la démonstration de puissance technique. |
| Ghost | Pertinent en partie | Fond clair + gris teintés + un seul accent (Ghost Green) : valide l'architecture "neutres à 80%, une couleur signature". On retient la formule de palette, pas la couleur verte ni le minimalisme froid. |

**Synthèse originale** : de Bear, un accent unique et décisif plutôt qu'une palette bruyante. D'Overcast, un symbole métaphorique, jamais un micro ou une onde sonore littérale. D'Are.na et Ghost, une base neutre à 80% de la surface. De Substack, l'énergie éditoriale sans en reprendre la couleur ni la police. De Kit, un repoussoir explicite. Résultat : un neutre à dominante **froide** (pas la crème chaude déjà saturée dans la catégorie SaaS), un accent doré "Marginalia" qu'aucun concurrent direct observé ne possède, et un second accent bleu-ardoise "Ledger" réservé à l'usage fonctionnel de "deuxième voix" dans le produit — traduisant littéralement le mécanisme à deux voix du produit en système de couleur.

## Logo — le "signe de tour de parole"

Deux virgules-larmes qui se font face, séparées par un espace optique : à la fois une paire de guillemets (l'outil de l'auteur qui cite) et une métaphore de deux voix qui se répondent en alternance. Ni micro, ni onde sonore — le cliché catégoriel identifié pendant la recherche concurrentielle et explicitement évité.

**Composants du système** : lockup horizontal (symbole + wordmark), wordmark seul, symbole seul monochrome, lockup empilé (avatar carré), variante favicon 16px.

**Construction** : grille carrée 120×120, symétrie miroir autour de l'axe vertical, espace optique central = 8% de la largeur totale. Zone de protection = largeur d'un des deux arcs sur tous les côtés. Taille minimale : 16px symbole seul, 120px pour le lockup complet.

**Reproductibilité monochrome** : le symbole fonctionne en un seul aplat (Ink sur Paper, ou Paper sur Ink en inversé) ; la version bicolore Marginalia/Ink est réservée aux contextes où la marque a la place de respirer.

## Couleur — testée en contraste avant validation

| Couleur | Hex | Usage |
|---|---|---|
| Ink | `#1D1A17` | Texte principal, symbole en monochrome |
| Paper | `#F4F5F1` | Surface principale — neutre froid, pas la crème chaude déjà saturée dans la catégorie |
| Marginalia | `#A8763A` | Accent signature — grands textes, graphisme, moments de marque uniquement |
| Marginalia Text | `#7A5527` | Variante assombrie, conforme AA pour texte de petite taille et liens |
| Ledger | `#2C4A63` | Second accent — signal fonctionnel "deuxième voix" dans le produit, liens |
| Ink Soft | `#6B675E` | Texte secondaire, légendes |
| Line | `#DDD9CD` | Bordures, séparateurs |
| Success | `#3F7D4E` | Sémantique — état "publié" |
| Error | `#A33B2E` | Sémantique — échec de génération |

**Tests de contraste WCAG AA**

| Paire | Ratio | Verdict | Règle d'usage |
|---|---|---|---|
| Ink / Paper | ≈15.8:1 | Conforme | Usage libre |
| Marginalia / Paper | 3.61:1 | **Échoue** (texte normal) | Réservé au grand texte (≥24px) et au graphisme |
| Marginalia Text / Paper | 6.09:1 | Conforme | Variante à utiliser pour tout texte de petite taille |
| Ledger / Paper | 8.47:1 | Conforme | Sûr pour texte courant, liens, UI |
| Ink texte / fond Marginalia | 4.38:1 | **Échoue de justesse** | Texte en gras ≥18px uniquement sur bouton doré |
| Blanc / fond Marginalia | 3.95:1 | **Échoue** | À éviter — préférer Ink sur bouton doré |

## Typographie — trois polices, licence libre

| Rôle | Police | Graisses | Fallback | Licence |
|---|---|---|---|---|
| Display | Fraunces | 500, 600, 600 italique | ui-serif, Georgia, Times New Roman | OFL 1.1 — gratuite, illimitée |
| Corps | Karla | 400, 500, 700 | -apple-system, Segoe UI, sans-serif | OFL 1.1 — gratuite, illimitée |
| Mono | IBM Plex Mono | 400, 500 | ui-monospace, SF Mono, Menlo | OFL 1.1 — gratuite, illimitée |

Toutes sous **SIL Open Font License 1.1** (Google Fonts) — gratuites, sans coût par page vue, auto-hébergeables. Aucun risque de licence contrairement à une police de fonderie propriétaire.

**Échelle typographique** : 3xl 64px (hero marketing) · 2xl 44px (h1) · xl 32px (h2) · lg 24px (h3) · md 18px (chapô) · base 16px (corps) · sm 14px (UI secondaire) · xs 12px (légendes/labels).

## Imagerie et illustration

- **Ce qu'on montre** : un vrai extrait de post ou de newsletter, cadré comme une citation de magazine, se transformant visuellement en carte d'épisode.
- **Ce qu'on rejette explicitement** : photo de stock de personne avec casque audio souriant à un micro — le cliché exact identifié chez les concurrents.
- **Illustration** : minimale à absente ; si nécessaire, traits fins monochromes prolongeant le motif des deux arcs, jamais de blob 3D dégradé.
- **Photographie (About, équipe)** : lumière naturelle, environnements de travail d'écriture réels, jamais de mise en scène corporate.

## Iconographie

Trait unique 1.5px, angles arrondis, grille 24×24, jamais de remplissage plein ni de dégradé. L'action "générer un épisode" est rendue par une forme d'onde abstraite à deux courbes — jamais un micro, cohérence directe avec le logo.

## Motion

- **Easing par défaut** : `cubic-bezier(0.22, 1, 0.36, 1)` — sortie rapide puis stabilisation douce.
- **Durées** : rapide 120ms (survol/focus) · moyen 240ms (menus/panneaux) · lent 480ms (révélations de page, moments de marque uniquement).
- **Chorégraphie "tour de parole"** : deux éléments liés s'animent en léger décalage (10–20%), jamais plus de deux à la fois.
- **Moment de marque signature** : au premier chargement uniquement, les deux arcs du symbole se dessinent au trait (600ms) avant de se remplir — utilisé avec parcimonie.
- **Reduced motion** : le tracé est remplacé par un fondu de 150ms sur l'opacité ; la chorégraphie en décalage devient simultanée.

## Journal de friction — trouvé en testant le système sur 3 cas réels

1. **Marginalia échoue au contraste AA en texte courant** (3.61:1 sur Paper). *Correction* : réservé au texte ≥24px et au graphisme ; Marginalia Text (6.09:1) devient la seule variante autorisée en texte courant.
2. **Bouton doré illisible en texte blanc** (3.95:1) et Ink sur Marginalia juste sous le seuil en petit texte (4.38:1). *Correction* : libellé Ink en gras ≥16px sur bouton plein doré ; en dessous, le bouton passe en contour.
3. **Symbole à 16px : l'espace optique central se referme**, le glyphe se lit comme une forme organique générique plutôt que deux marques distinctes. *Correction* : accepté comme limite connue en dessous de 20px ; toute communication ayant besoin de la lecture explicite "deux voix" doit utiliser le symbole à 32px minimum. Recommandation : faire affiner les courbes par un dessinateur de caractères avant production.
4. **Wordmark en bas de casse illisible en avatar carré très petit** (moins de 40px). *Correction* : le lockup empilé symbole-seul devient obligatoire pour tout avatar sous 64px.
5. **Ledger et Marginalia côte à côte en surface égale créent un effet "drapeau"** dans le lecteur à deux voix, en tension avec le principe de retenue hérité de Bear et Are.na. *Correction* : un seul marqueur de voix reste coloré à la fois (celui qui parle activement) ; l'autre repasse en Ink Soft neutre.

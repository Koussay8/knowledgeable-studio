# Ressources de design du projet

Ce fichier recense tout ce qui a été installé pour l'assistance design/UI dans ce projet, et comment Claude Code doit interagir avec chaque ressource.

## 1. Skill — `ui-ux-pro-max`

- **Où** : `.agents/skills/ui-ux-pro-max/`
- **Quoi** : intelligence UI/UX (50+ styles, 161 palettes de couleurs, 57 pairings de polices, 99 guidelines UX, 25 types de charts) pour React, Next.js, Vue, Svelte, SwiftUI, React Native, Flutter, Tailwind, shadcn/ui, HTML/CSS.
- **Comment l'utiliser** : se déclenche automatiquement via le mot-clé `Skill` quand on demande de planifier/créer/designer/reviewer/fixer un composant ou une UI (bouton, modal, navbar, carte, dashboard, etc.).
- ⚠️ **Note sécurité** : évalué "High Risk" par le scanner Gen à l'installation (Socket: 0 alerte, Snyk: Low Risk). À revoir avant un usage intensif.

## 2. MCP — 21st.dev Magic (`magic`)

- **Scope** : local à ce projet uniquement (`claude mcp list` pour vérifier)
- **Config** : `npx -y @21st-dev/magic@latest`, clé API déjà configurée
- **Quoi** : recherche sémantique dans des milliers de composants UI + génération de variantes par IA, inspirés de vrais design patterns.
- **Comment l'utiliser** : demander directement à Claude "trouve/génère un composant [X]" — le MCP est appelé automatiquement quand pertinent. Recherche sémantique gratuite ; génération de variantes IA soumise à un quota gratuit (au-delà : Pro ~20$/mois).
- **Gérer la clé** :
  ```bash
  claude mcp remove magic -s local
  claude mcp add magic -s local -e API_KEY=<clé> -- npx -y @21st-dev/magic@latest
  ```

## 3. Skiper UI (skiper-ui.com)

- **Pas de MCP réel** — malgré la description initiale, aucun serveur MCP n'existe pour Skiper UI (vérifié : docs officielles ne mentionnent que leur registre CLI shadcn).
- **Comment l'utiliser** : c'est un registre shadcn/ui. Ajouter un composant avec :
  ```bash
  npx shadcn add @skiper-ui/skiper40
  ```
  ⚠️ **Prérequis** : nécessite un vrai projet frontend initialisé (Next.js/Vite + Tailwind + `components.json` shadcn). Ce projet n'a pas encore de framework — à faire une fois le stack choisi.
- 24+ composants gratuits (animations, micro-interactions), 54+ premium (paiement unique).

## 4. Refero.design — non installé

- MCP officiel existant mais **strictement payant** (abonnement Refero Pro, 8000 appels/mois, pas de tier gratuit pour le MCP).
- Alternative gratuite : parcourir manuellement leur bibliothèque de 135 000+ écrans / 10 000+ flux réels (Apple, Airbnb, Linear...) via leur site web, en mode consultation limitée gratuite — sans passer par le MCP.
- Pas configuré dans ce projet. Si besoin, demander l'ajout une fois l'abonnement pris :
  ```bash
  claude mcp add --transport http refero https://api.refero.design/mcp --header "Authorization: Bearer <token>"
  ```

## 5. Uiverse.io — référence locale (pas de MCP officiel)

- **Où** : `.agents/resources/uiverse-galaxy/` (clone shallow du repo public `uiverse-io/galaxy`, ~23 Mo, exclu de git via `.gitignore`)
- **Quoi** : 3000+ composants UI open source (CSS/Tailwind), licence MIT, 100% gratuit, sans restriction.
- **Structure** : dossiers par type de composant — `Buttons/`, `Cards/`, `Checkboxes/`, `Forms/`, `Inputs/`, `loaders/`, `Notifications/`, `Patterns/`, `Radio-buttons/`, `Toggle-switches/`, `Tooltips/`.
- **Comment l'utiliser** : pas de MCP, donc Claude parcourt le repo directement avec ses outils fichiers (Grep/Read/ls) quand on demande un composant. Exemple : "trouve-moi un bouton animé façon Uiverse" → Claude grep dans `.agents/resources/uiverse-galaxy/Buttons/`.
- **Mise à jour** : le clone est figé au moment du clone. Pour rafraîchir :
  ```bash
  cd .agents/resources/uiverse-galaxy && git pull
  ```

## 6. Librairies npm installées

- **`@phosphor-icons/react`** — 6000+ icônes open source, licence MIT. Import direct : `import { IconName } from "@phosphor-icons/react"`.
- **`animejs`** — librairie JS légère pour animations/micro-interactions. `import anime from "animejs"`.

## 7. Outils web à consulter manuellement (pas d'installation possible)

- **Animista** (animista.net) — générateur d'animations CSS gratuit, sans inscription, export CSS direct.
- **Unsection.com** — 4000+ sections de sites (hero, pricing, testimonials...) classées par type, accès de base gratuit à vie.

Ces deux outils n'ont ni package npm ni MCP — ce sont des sites à ouvrir dans un navigateur pour copier/adapter du code manuellement.

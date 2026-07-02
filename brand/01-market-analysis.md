# Knowledgeable.studio — Analyse de marché

*Artifact original : [voir en ligne](https://claude.ai/code/artifact/6630681c-f179-46be-ab90-4069e8738add)*

## Résumé exécutif

- NotebookLM domine le volume (10M d'utilisateurs, 2M générant des podcasts) mais reste perçu comme un outil de productivité, pas un produit grand public agréable à écouter : voix figées, zéro contrôle éditorial, un seul format.
- Le champ concurrentiel se scinde en trois strates : NotebookLM (généraliste géant), une vague de studios pro B2B (Wondercraft, Jellypod, ElevenLabs GenFM), et le statu quo massif du TTS classique (Speechify, ChatGPT Read Aloud).
- Cinq segments d'audience émergent des communautés réelles : étudiants, professionnels en veille, créateurs/newsletter writers, développeurs curieux, et public en situation d'accessibilité.
- Le segment le plus fort en volume (étudiants) est aussi le plus saturé par un concurrent gratuit et déjà installé — ce n'est pas la meilleure porte d'entrée.
- Le segment recommandé pour le lancement : les **créateurs de contenu et auteurs de newsletter** qui republient leur écrit en audio — douleur précise, marché déjà validé par un concurrent dédié, forte disposition à payer.

## Paysage concurrentiel

**Chiffres clés**

| Indicateur | Valeur |
|---|---|
| Utilisateurs NotebookLM (nov. 2024) | 10M |
| Utilisateurs générant des podcasts | 2M+ |
| Utilisateurs Speechify (statu quo TTS) | 50–55M |
| Membres r/notebooklm | 50k |

**Concurrents directs et indirects**

| Acteur | Cible | Prix | Faiblesse exploitable | Menace |
|---|---|---|---|---|
| Google NotebookLM | Étudiants, chercheurs, entreprises | Gratuit | 2 voix fixes, aucune édition post-génération, un seul format | Élevée |
| ElevenLabs GenFM | Grand public, lecteurs mobiles | Gratuit (app ElevenReader) | Marque associée à la synthèse vocale, pas au podcast | Élevée |
| Podcastfy (open source) | Développeurs | Gratuit, nécessite clés API | Aucune interface no-code, pas grand public | Faible |
| Wondercraft | Marketing / L&D B2B | 25–60 $/mois | Positionné studio pro, prix élevé, pas simple | Moyenne |
| Jellypod | Créateurs de podcast pro | 25–47 $/mois | Orienté publication, pas consommation rapide | Moyenne |
| vibecasting.fm | Auteurs Substack | Freemium (niche) | Petit acteur, faible notoriété — mais valide la demande | Faible |
| Speechify / ChatGPT Read Aloud | Grand public (statu quo) | Gratuit à 139 $/an | Lecture mono-voix, aucun format conversationnel | Moyenne |

Sources : notebooklm.google/audio, worldmetrics.org, murf.ai, howtogeek.com, jellypod.com, wondercraft.ai, elevenlabs.io, speechify.com, github.com/souzatharsis/podcastfy, vibecasting.fm.

## Profils d'audience

### 1. L'étudiant en sprint de révision
Lycée, licence, master, doctorat — pic d'usage en période d'examens.
- **Motivations** : transformer 20 à 50 sources en un format écoutable en marchant ; réviser en "apprentissage passif".
- **Frustrations** : voix toujours identiques ("irritant au bout d'une semaine"), durée fixe 6–15 min, plafond de sources.
- **Vocabulaire** : study guide, exam hacks, cram, deep dive.
- **Plateforme** : TikTok (#studytok), Reddit r/GetStudying.
- **Awareness** : Product-Aware.
- **Signal** : le plus fort en volume (r/notebooklm ≈ 50k membres) mais déjà capté par un NotebookLM gratuit et institutionnellement ancré (800k étudiants).

### 2. Le pro en veille continue
Consultant, juriste, product manager, chercheur en entreprise.
- **Motivations** : digérer rapports/contrats/papers denses, transformer sa pile de lecture en trajet utile.
- **Frustrations** : imprécisions factuelles, pas de recherche web complémentaire.
- **Vocabulaire** : source-grounded, workflow, briefing.
- **Plateforme** : LinkedIn, Hacker News, Substack.
- **Awareness** : Solution-Aware.
- **Signal** : TAM large (28% des Fortune 500 utilisent déjà NotebookLM) mais audience diffuse et coûteuse à cibler.

### 3. L'auteur qui republie sa plume en audio — *segment retenu*
Écrivain de newsletter, blogueur, créateur solo.
- **Motivations** : ouvrir un nouveau canal de distribution sans réenregistrer sa voix ; faire vivre son archive écrite en audio.
- **Frustrations** : NotebookLM n'accepte que du PDF (conversion manuelle de chaque article), pas d'outil no-code dédié.
- **Vocabulaire** : newsletter to podcast, repurpose, distribution.
- **Plateforme** : Substack, Twitter/X.
- **Awareness** : Problem-Aware.
- **Signal** : niche qualifiée, douleur documentée (Simon Willison, maximumeffort.substack.com), déjà un concurrent dédié (vibecasting.fm) qui prouve et monétise la demande.

### 4. Le développeur curieux
Ingénieur, hobbyiste IA, lecteur de Hacker News.
- **Motivations** : contrôle total du script, du multilingue, du choix de modèle.
- **Frustrations** : juge le format "infotainment de faible qualité" sans contrôle.
- **Vocabulaire** : programmatic, self-hosted.
- **Plateforme** : Hacker News, GitHub.
- **Awareness** : Most-Aware.
- **Signal** : déjà servi gratuitement par Podcastfy en open source — faible volonté de payer.

### 5. L'apprenant en situation d'accessibilité
Dyslexie, troubles visuels, apprenants auditifs, non-natifs.
- **Motivations** : accéder à un contenu écrit dense via un format adapté à son mode d'apprentissage.
- **Vocabulaire** : accessibilité, apprenant auditif.
- **Plateforme** : Instagram EdTech, blogs enseignants.
- **Awareness** : Unaware.
- **Signal** : légitimité forte (littérature EdTech, Dr. Catlin Tucker) mais communauté organique quasi invisible.

## Recommandation : segment de lancement

**Les auteurs qui republient leur plume en audio.**

Ce segment combine trois conditions d'un lancement réussi :
1. Une douleur précise et documentée (friction PDF-only, pas d'outil no-code dédié).
2. Une demande déjà validée par le marché (vibecasting.fm existe et facture ce besoin).
3. Une disposition à payer réelle (un créateur qui monétise déjà sa newsletter investit naturellement dans un nouveau canal de distribution).

**Pourquoi les autres restent secondaires**

- **Étudiants** — volume le plus fort, mais NotebookLM y est gratuit et institutionnellement ancré ; très faible volonté de payer. Bon canal de notoriété virale (TikTok), mauvais moteur de revenu au lancement.
- **Pros en veille** — TAM large mais audience diffuse et coûteuse à cibler ; segment d'expansion, pas un point d'entrée.
- **Développeurs** — déjà servis gratuitement par Podcastfy en open source ; volume trop faible pour justifier l'effort de conquête.
- **Accessibilité** — légitimité forte mais communauté organique quasi invisible ; à traiter comme argument de positionnement transversal, pas comme segment de lancement à part entière.

---
Sources principales : notebooklm.google/audio · worldmetrics.org · jeffsu.org · howtogeek.com · murf.ai · jellypod.com · wondercraft.ai · elevenlabs.io · speechify.com · github.com/souzatharsis/podcastfy · aitooldiscovery.com/guides/notebooklm-reddit · news.ycombinator.com (id 41693087, 41871262, 43848325) · maximumeffort.substack.com · simonw.substack.com · vibecasting.fm · catlintucker.com · g2.com. Compilé via recherche web en direct, juillet 2026.

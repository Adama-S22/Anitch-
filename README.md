# Anitché 🎙️

Entraîneur d'expression orale : **Shadowing** (extraits phrase par phrase), **Débat**, **Interview** et **Zero Filler**, en français et en anglais.

## Installer sur iPhone
1. Ouvrir l'adresse GitHub Pages du dépôt dans **Safari**.
2. Bouton **Partager** → **Sur l'écran d'accueil** → **Ajouter**.
3. Lancer Anitché depuis l'icône : l'app s'ouvre en plein écran et fonctionne hors ligne.

## Bon à savoir
- Les données (historique, réglages, sujets perso) restent **sur l'appareil**. Sauvegarde : *Paramètres → Exporter en JSON*.
- Le micro, la voix et la transcription demandent l'autorisation la première fois.

## Fichiers
- `index.html` — l'application
- `tailwind.css` — styles compilés (pas de dépendance externe)
- `manifest.webmanifest`, `sw.js`, `icons/` — installation et mode hors ligne

## Voix prêtes (v1.9)

Les voix des extraits sont rangées dans `voices/` et lues sans requête :

- **Open source** (Kokoro en anglais, Piper en français) : générées pour tout le catalogue par l'action « Voix Anitché » à chaque changement de `voices/manifest.json`.
- **Gemini** : chaque jour à 9 h 17 UTC, l'action ajoute environ 9 extraits avec le quota gratuit. Il faut le secret `GEMINI_API_KEY` (Settings → Secrets and variables → Actions).

L'appli lit d'abord la voix Gemini, sinon l'open source, sinon Gemini en direct, sinon la voix de l'iPhone.

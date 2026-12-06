# MOLE MAYHEM 🐹

**Ready, set, WHACK!** A cheerful, garden-themed Whack-a-Mole arcade browser game built with React, Vite, CSS animations, and Web Audio sound effects.

## Features

- **Home Screen**: Game logo, best score loaded from `localStorage`, sound on/off toggle, How-to-Play guide, and animated **Play Now** button.
- **3×3 Garden Game Board**: Smooth CSS-animated moles popping up from dirt mounds, clickable/tappable holes, and keyboard support (`1`–`9` to whack, `P` or `Esc` to pause/resume).
- **Three Expressive Mole Types** (CSS-drawn):
  - **Garden Mole** (`+10 pts`): Classic speedy garden visitor.
  - **Golden Mole** (`+30 pts`): Rare crowned mole that awards bonus points.
  - **Sleepy Mole** (`0 pts`): Snoozing in a nightcap — skip it to protect your accuracy!
- **30-Second Arcade Rounds**: Live countdown timer, progress bar, hit/miss feedback badges, pause/resume/restart controls, and duplicate-hit protection (each mole appearance can award points at most once).
- **Results Screen**: Final score, highest score (updated only on a new record), successful hits, accuracy percentage, playful rank message, **Play Again**, and **Home** buttons.
- **Audio & Accessibility**: Browser-generated Web Audio API sound effects (never autoplayed before user interaction), persistent sound toggle, visible focus rings, screen-reader announcements, and `prefers-reduced-motion` support.

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── GameBoard.jsx
│   │   ├── GardenBackground.jsx
│   │   ├── HomeScreen.jsx
│   │   ├── MoleCharacter.jsx
│   │   ├── MoleHole.jsx
│   │   ├── ResultsScreen.jsx
│   │   └── SoundToggle.jsx
│   ├── constants/
│   │   └── gameConfig.js
│   ├── hooks/
│   │   └── useMoleGame.js
│   ├── styles/
│   │   └── game.css
│   ├── utils/
│   │   ├── sound.js
│   │   └── storage.js
│   ├── App.jsx
│   └── main.jsx
├── firebase.json
├── index.html
├── package.json
└── vite.config.js
```

## Setup & Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer recommended) and `npm`

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

### 3. Build for Production
```bash
npm run build
```
The production-ready static bundle is output to `dist/`.

### 4. Preview the Production Build Locally
```bash
npm run preview
```

## Public Deployment (Firebase Hosting)

This repository includes a pre-configured `firebase.json` targeting `dist/` with SPA fallback rewrites and long-term asset caching.

1. Install the Firebase CLI globally (once):
   ```bash
   npm install -g firebase-tools
   ```
2. Sign in to your Google account:
   ```bash
   firebase login
   ```
3. Initialize or link a Firebase project (select **Hosting**, keep `dist` as the public directory, and choose **No** to overwriting `index.html` or `firebase.json`):
   ```bash
   firebase init hosting
   ```
   Or select an existing project with:
   ```bash
   firebase use --add
   ```
4. Build and deploy:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```
   Firebase will print your live `https://<your-project-id>.web.app` URL once deployment completes.

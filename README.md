# Margherita

An interactive, scroll-driven editorial web experience tracing the history of Pizza Margherita—from ancient wood-fired flatbreads to Naples 1889 and around the world.

## Features

- **Scroll-Driven Canvas Sequence** — Smooth 120-frame visual narrative scrubbed via GSAP ScrollTrigger and Lenis smooth scrolling.
- **WebGL Ambient Particles** — Real-time Three.js particle overlay reacting to pointer movement and scroll velocity.
- **Bilingual Subtitles (EN / ID)** — Instant language switching synced to each chapter.
- **Interactive Royal Formula** — Inspect the four core elements of an authentic 1889 Neapolitan Margherita.
- **Zero Build Step** — Pure static ES modules ready for instant deployment on Vercel.

## Tech Stack

- HTML5 Canvas & CSS3
- [GSAP 3](https://gsap.com/) + ScrollTrigger
- [Lenis](https://lenis.darkroom.engineering/) Smooth Scroll
- [Three.js](https://threejs.org/) WebGL

## Project Structure

```text
margherita/
├── index.html      # Main document
├── styles.css      # Editorial layout & typography
├── app.js          # ScrollTrigger choreography, Lenis & Three.js
├── scenes.js       # Bundled visual sequence data
├── favicon.svg     # Tricolor brand mark & favicon
├── server.mjs      # Lightweight local static server
├── package.json    # Local scripts
└── vercel.json     # Vercel routing & edge cache headers
```

## Run Locally

Requires Node.js 18+.

```bash
npm start
```

Open `http://127.0.0.1:3001` in your browser.

## Deploy to Vercel

Option 1 — **Vercel CLI**:

```bash
npx vercel --prod
```

Option 2 — **GitHub Integration**:

1. Push this folder to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Set **Framework Preset** to `Other` and leave **Build Command** empty, then click **Deploy**.

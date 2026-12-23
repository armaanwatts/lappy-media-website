# Lappy Media

**Live site: https://lappy-media.vercel.app/**

Lappy Media is an end-to-end digital growth studio - strategy, websites, apps, ads, copy and content working as one system.

## Stack

- Static HTML, CSS and JavaScript (no build step)
- Fonts: Bricolage Grotesque, Manrope, Instrument Serif (self-hosted woff2)
- Design system: Electric Sky (ink/cloud surfaces, blue accent, lime highlight)

## Run locally

Serve the folder with any static server, for example:

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Then open http://localhost:4173/

## Deploy

Deployed on Vercel as a static site: https://lappy-media.vercel.app/

## Structure

- `index.html` - page markup and content
- `styles.css` - design tokens and styles
- `script.js` - interactions (filters, dialog, drawer, reveals)
- `assets/` - logos, imagery and fonts

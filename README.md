# ThunderStudy Captions

**Your video. Every Indian language.** A free, in-browser caption studio for Indian creators.

- Transcribes Hindi, Hinglish, English and other Indian languages with Whisper large-v3 turbo and a dedicated Hindi to Hinglish model, running locally in the browser with Transformers.js (WebGPU). No uploads, no accounts, no API keys.
- Animated Reels-style captions: 13 styles, 12 word animations, 23 font pairings, and a 130-font Google Fonts library with Hindi font support.
- Timeline editor, translation (NLLB-200), and MP4 / SRT / VTT export.
- Light and dark theme, floating dock navigation.

It is a static site with no build step, so any static host works.

## Deploy

### Vercel
1. Push this folder to a GitHub repo (or run `vercel` in this folder).
2. Import the repo in Vercel. Framework preset: **Other**. Build command: *(empty)*. Output directory: *(empty / root)*.
3. `vercel.json` already turns on clean URLs, so `/faq` works.

### Cloudflare Pages
1. Push this folder to a GitHub repo (or use **Upload assets** in the Pages dashboard).
2. Create a Pages project from the repo. Framework preset: **None**. Build command: *(empty)*. Build output directory: `/`.
3. `_headers` is picked up automatically. Pages serves `faq.html` at `/faq` on its own.

## After you deploy: set your domain

`index.html`, `faq.html`, `sitemap.xml`, `robots.txt` and `llms.txt` contain the placeholder `YOUR-DOMAIN.com`. Replace it with your real domain, either with find and replace in your editor or by running:

```
node set-domain.mjs captions.yourdomain.com
```

Then submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

## Speed features

- The speech model starts downloading in the background shortly after the page opens (skipped on mobile data, Data Saver and slow connections), so it is usually ready by the time a video is chosen.
- Download progress shows percentage, MB, speed and time left.
- Browsers without WebGPU get a warning and an automatic switch to the smaller Whisper small model.
- The screen is kept awake while the AI works, and the user is told to keep the tab in front.
- Installable as an app (PWA). `sw.js` caches the app files; bump `VERSION` in it after big updates.
- Cache headers are set in `_headers` (Cloudflare) and `vercel.json` (Vercel).

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page and the caption editor (one page, two views) |
| `faq.html` | FAQ page |
| `shell.css` | Header, dock, footer, FAQ and theme tokens (from the ThunderStudy UI kit) |
| `styles.css` | App styles (editor, timeline, galleries) |
| `js/shell.js` | Theme toggle, header menu, dock, back-to-top |
| `js/app.js` and friends | The caption app |
| `assets/` | Logo, PWA icons, social preview image (`og-image.jpg`) |
| `sw.js`, `manifest.webmanifest` | Offline-ready app files and install support |
| `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` | Search engines and AI assistants |
| `404.html` | Not found page |
| `set-domain.mjs` | One-command domain setup |

## Changing the brand later

The name "ThunderStudy Captions" appears in `index.html`, `faq.html` (title, header, footer) and this README. Header and footer markup is duplicated in both pages, so edit both.

## Model licences

Whisper (MIT), Whisper-Hindi2Hinglish-Apex (Apache-2.0), NLLB-200 (CC BY-NC 4.0, non-commercial), Transformers.js (Apache-2.0). Translation uses NLLB-200, so check its non-commercial licence before using translated captions in paid work.

<div align="center">

<img src="assets/og-image.png" alt="Wonder Captions logo" width="96" height="96" />

# 🎬 Wonder Captions

### Your video. Every Indian language.

**A free, in-browser caption studio for Indian creators. Hindi, Hinglish, English and more.**

**Live site:** [caption.wondermayank.in](https://caption.wondermayank.in/)

<br />

[![Live Demo](https://img.shields.io/badge/🚀_LIVE_DEMO-caption.wondermayank.in-573AFC?style=for-the-badge)](https://caption.wondermayank.in/)
[![No Uploads](https://img.shields.io/badge/NO_UPLOADS-RUNS_IN_BROWSER-2ea44f?style=for-the-badge)](#-privacy)
[![No Accounts](https://img.shields.io/badge/NO_ACCOUNTS-NO_API_KEYS-0A84FF?style=for-the-badge)](#-privacy)

[![Website](https://img.shields.io/badge/🌐_WONDERMAYANK.IN-1f2937?style=for-the-badge)](https://wondermayank.in/)
[![Contact](https://img.shields.io/badge/✉️_CONTACT-1f2937?style=for-the-badge)](https://wondermayank.in/contact)
[![GitHub](https://img.shields.io/badge/GITHUB-wondermayank-181717?style=for-the-badge&logo=github)](https://github.com/wondermayank)

<br />

[![Tech](https://skillicons.dev/icons?i=html,css,js,vercel,cloudflare)](#-deploy)

<br />

⭐ **If this helps you, please star the repo!** ⭐

</div>

---

## ✨ Features

| | Feature | Details |
| :-: | --- | --- |
| 🎙️ | **Local transcription** | Whisper large-v3 turbo plus a dedicated Hindi to Hinglish model, running in your browser with Transformers.js (WebGPU) |
| 🎞️ | **Reels-style captions** | 13 caption styles and 12 word animations |
| 🔤 | **Fonts** | 23 font pairings and a 130-font Google Fonts library with Hindi font support |
| ✂️ | **Timeline editor** | Fix words and timing easily |
| 🌍 | **Translation** | NLLB-200 translation between languages |
| 📤 | **Export** | MP4, SRT and VTT |
| 🌗 | **Themes** | Light and dark mode with floating dock navigation |
| 📱 | **Installable** | Works as an app (PWA) |

## 🔒 Privacy

- 🚫 **No uploads**: your video stays on your device
- 🔑 **No accounts and no API keys**
- 🧠 All AI models run locally in your browser

## ⚡ Speed features

- The speech model starts downloading in the background shortly after the page opens (skipped on mobile data, Data Saver and slow connections)
- Download progress shows percentage, MB, speed and time left
- Browsers without WebGPU get a warning and switch to the smaller Whisper small model
- The screen stays awake while the AI works
- Cache headers are set in `_headers` (Cloudflare) and `vercel.json` (Vercel)

## 🖥️ Run it locally

It is a static site with no build step.

```bash
git clone https://github.com/wondermayank/wondercaptions.git
cd wondercaptions
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser with WebGPU (recent Chrome or Edge works best).

## 🚀 Deploy

<details>
<summary><b>▲ Vercel</b></summary>

1. Push this folder to a GitHub repo (or run `vercel` in this folder).
2. Import the repo in Vercel. Framework preset: **Other**. Build command: *(empty)*. Output directory: *(empty / root)*.
3. `vercel.json` already turns on clean URLs, so `/faq` works.

</details>

<details>
<summary><b>☁️ Cloudflare Pages</b></summary>

1. Push this folder to a GitHub repo (or use **Upload assets** in the Pages dashboard).
2. Create a Pages project from the repo. Framework preset: **None**. Build command: *(empty)*. Build output directory: `/`.
3. `_headers` is picked up automatically. Pages serves `faq.html` at `/faq` on its own.

</details>

### 🌐 After you deploy: set your domain

`index.html`, `faq.html`, `sitemap.xml`, `robots.txt` and `llms.txt` contain the placeholder `YOUR-DOMAIN.com`. Replace it with your real domain, either with find and replace or by running:

```bash
node set-domain.mjs captions.yourdomain.com
```

Then submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

## 🗂️ Files

| File | What it is |
| --- | --- |
| `index.html` | Home page and the caption editor (one page, two views) |
| `faq.html` | FAQ page |
| `shell.css` | Header, dock, footer, FAQ and theme styles |
| `styles.css` | App styles (editor, timeline, galleries) |
| `js/` | The caption app and shell scripts |
| `assets/` | Logo, PWA icons and social preview image |
| `sw.js`, `manifest.webmanifest` | Offline-ready app files and install support (bump `VERSION` in `sw.js` after big updates) |
| `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` | Search engines and AI assistants |
| `404.html` | Not found page |
| `set-domain.mjs` | One-command domain setup |
| `LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE` | License files |

## 🤖 Models and their licenses

| Model / library | License |
| --- | --- |
| Whisper | MIT |
| Whisper-Hindi2Hinglish-Apex | Apache-2.0 |
| Transformers.js | Apache-2.0 |
| NLLB-200 (translation) | CC BY-NC 4.0 (**non-commercial**) |

> ⚠️ Translation uses NLLB-200, so check its non-commercial license before using translated captions in paid work.

## 📜 License

The code is dual-licensed under either of:

- [MIT License](LICENSE-MIT)
- [Apache License 2.0](LICENSE-APACHE)

at your option. You must **keep the copyright notice and license** in every copy, and the [NOTICE](NOTICE) file if you use Apache-2.0. The models above keep their own licenses.

If you use or fork this project, please give credit:

> Based on [Wonder Captions](https://github.com/wondermayank/wondercaptions) by [Wondermayank](https://wondermayank.in/)

## 📬 Contact

[![Website](https://img.shields.io/badge/WEBSITE-wondermayank.in-573AFC?style=for-the-badge)](https://wondermayank.in/)
[![Contact](https://img.shields.io/badge/CONTACT-wondermayank.in/contact-1f2937?style=for-the-badge)](https://wondermayank.in/contact)

<div align="center">

Made with ❤️ in India by **[Wondermayank](https://wondermayank.in/)**

</div>

# Milind Raj Vardhan (MRV) — Portfolio Website

[![Run Live Website — 1-Click Launch](https://img.shields.io/badge/%E2%96%B6%20Run%20Live%20Website-1--Click%20Launch-2dd4bf?style=for-the-badge)](https://milindraj123mrv-cyber.github.io/1st_project/)

> **Single-click to run on any computer or phone in any browser (no setup or downloads required):**
> **[https://milindraj123mrv-cyber.github.io/1st_project/](https://milindraj123mrv-cyber.github.io/1st_project/)**

* **Main Portfolio:** [Open Portfolio](https://milindraj123mrv-cyber.github.io/1st_project/)
* **Printable Summary Sheet:** [Open Summary](https://milindraj123mrv-cyber.github.io/1st_project/summary.html)
* **Marriage Bureau Online Simulator:** [Run Online Demo](https://milindraj123mrv-cyber.github.io/1st_project/marriage-bureau.html)

A responsive personal portfolio built with pure **HTML, CSS, and JavaScript** for **Milind Raj Vardhan**, a 1st-year **5-Year Dual Degree (2026–2031)** student in **Chemical Science & Technology** at **NIT Patna**, member of **Team Native (App Development)** at the **Web & Coding Club**, and member of **Sankalp (Ghar Ghar Shiksha Ka — NSS NIT Patna)**.

No frameworks or build step required — run it online in one click above, or open `index.html` directly in any browser.

## Pages & Features

- **`index.html` — Main Portfolio**
  - **Rotatable 3D Profile Card** — Drag to rotate 360° or click **`↻ Flip Card`** (with a storm/lightning transition) to view the back side with scores, club logos, skills, and email.
  - **Profile Photo Lightbox** — Click your photo to enlarge it with a natural eye-blink animation and **`↻ Replay`** button.
  - **Arrow Launch Summary Transition** — Click your name or **`Open Full Summary →`** to morph a template card into a glowing arrow that hits the screen and opens `summary.html`.
  - **Dark / Light Mode with Chemical Reaction Transition** — Persistent theme toggle (`localStorage`) with an exothermic/endothermic wave, bubbles, and hexagonal rings.
  - **Global `FX ON / FX OFF` Toggle** — Top-bar pill saved in `localStorage` to enable or disable all animations and transitions anytime.
  - **Smooth Section Color Fades + Weather Transitions** — Distinct color palettes for each section (`Teal → Blue → Amber → Violet → Emerald → Rose`), color-matched rain showers between sections, a left-to-right receding **flood** at the footer, and a **realistic rising sun** when returning to the top.
  - **Skills & Academics** — Filterable overview (`Web`, `Programming`, `Tools`, `Core CST`) with a live detail inspector.
  - **Projects Showcase** — Includes the **Marriage Bureau Management System** (Python & MySQL schema + online simulator link) and this **Personal Developer Portfolio**.
  - **Journey Timeline** — High School (`94.4%` · Kendriya Vidyalaya, Aligarh), Intermediate (`89.4%` · DSBM Sr. Sec. School, Aligarh), NIT Patna (`Sem 1: 7.95 CGPA` + Ashok Rajpath & Bihta campus photos and tour video links), **Mehfil-e-Bollywood 1st Prize (Team Avengers)** photo gallery, **Web & Coding Club (Team Native)**, and **Sankalp (NSS NIT Patna)**.
  - **Certificates Galleries** — **21 optimized certificates** (`19` KV Aligarh, `2` DSBM Aligarh) organized class-wise with filter tabs and zoomable lightbox previews.
  - **Live Contact Form** — Client-side validation + spam honeypot wired to **FormSubmit** (`milindraj123mrv@gmail.com`) with one-click email copy and automatic `mailto:` fallback on `file://`.
- **`marriage-bureau.html` — Interactive Online Demo**
  - Browser simulation of the Intermediate CS **Python & MySQL** `Marriage_Bureau.py` CLI app with 4 simulated `mrv2` tables (`info1`, `info2`, `info3`, `pass`), 20 starter CSV records, Admin login (`10001 / admin / demo123`), User login, Sign Up, Help, Reset DB, and a **Live MySQL Tables** view persisted in `localStorage`.
- **`summary.html` — Printable Portfolio Summary Template**
  - Visual overview with profile photo, campus/school images, club logos, scores, Mehfil-e-Bollywood photos, certificates summary, projects, links, and a **`Print / Save PDF`** button.

## Project Structure

```text
nit-patna-portfolio/
├── index.html             # Main portfolio website
├── summary.html           # Printable portfolio summary template
├── marriage-bureau.html   # Interactive Marriage Bureau web simulator
├── css/
│   └── style.css          # Themes, responsive layout, modals & transitions
├── js/
│   ├── data.js            # Editable profile, skills, projects, timeline & certificates
│   └── script.js          # All interactivity, animations, modals & FormSubmit logic
├── assets/                # Profile, school, campus, club logos & galleries (~5.6 MB)
│   ├── certificates/      # 21 web-optimized school certificates (cert-01..21.jpg)
│   └── mehfil-e-bollywood/# 3 event & winning photos (mehfil-01..03.jpg)
└── README.md
```

## Activating the Contact Form (First Time Only)

1. Host the site on **GitHub Pages**, **Netlify**, **Vercel**, or VS Code **Live Server**.
2. Submit one test message through the contact form.
3. Open `milindraj123mrv@gmail.com`, find the **FormSubmit** email, and click **Activate Form** once.

## Live Hosting (GitHub Pages)

This repository is published with **GitHub Pages** from the `my-new-branch` branch (`/ (root)`). Any push to `my-new-branch` updates the live website automatically at:

- **Live Portfolio:** `https://milindraj123mrv-cyber.github.io/1st_project/`
- **Summary Sheet:** `https://milindraj123mrv-cyber.github.io/1st_project/summary.html`
- **Marriage Bureau Demo:** `https://milindraj123mrv-cyber.github.io/1st_project/marriage-bureau.html`

You can also run it offline on any computer by downloading the repository and opening `index.html` in any browser.

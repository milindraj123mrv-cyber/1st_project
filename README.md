# Milind Raj Vardhan (MRV) — Portfolio Website

A responsive personal portfolio built with pure **HTML, CSS, and JavaScript** for **Milind Raj Vardhan**, a 1st-year **5-Year Dual Degree (2026–2031)** student in **Chemical Science & Technology** at **NIT Patna**, member of **Team Native (App Development)** at the **Web & Coding Club**, and member of **Sankalp (Ghar Ghar Shiksha Ka — NSS NIT Patna)**.

No frameworks or build step required — open `index.html` directly in any browser or deploy straight to GitHub Pages.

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

## Deploying on GitHub Pages

1. Push the contents of `nit-patna-portfolio/` to a GitHub repository (e.g., `portfolio`).
2. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch** → select `main` and `/ (root)`.
3. Share your live link at `https://milindraj123mrv-cyber.github.io/<repo-name>/`.

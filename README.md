# Milind Raj Vardhan (MRV) — Portfolio Website

A portable, responsive personal portfolio built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** for **Milind Raj Vardhan**, a 1st-year **5-Year Dual Degree (2026–2031)** student in **Chemical Science & Technology** at **NIT Patna**, member of **Team Native (App Development)** at the **Web & Coding Club**, and member of **Sankalp (Ghar Ghar Shiksha Ka — NSS NIT Patna)**.

Includes a **one-click launcher** (`run.bat` for Windows, `run.sh` for macOS/Linux) powered by a zero-dependency Python local server (`server.py --open --auto-port`), plus direct offline `index.html` support so anyone can run it on any computer and any browser.

---

## Table of Contents

1. [Pages & Features](#pages--features)
2. [Tech Stack & Architecture](#tech-stack--architecture)
3. [Prerequisites](#prerequisites)
4. [Quickest Way to Run on Your Computer (One-Click)](#quickest-way-to-run-on-your-computer-one-click)
5. [Manual Setup & Run Commands](#manual-setup--run-commands)
6. [Activating the Contact Form (First Time Only)](#activating-the-contact-form-first-time-only)
7. [Project Structure](#project-structure)
8. [Sharing With Others](#sharing-with-others)
9. [Troubleshooting](#troubleshooting)

---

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

---

## Tech Stack & Architecture

| Layer | Technology | Files |
| :--- | :--- | :--- |
| **Frontend UI** | HTML5, Vanilla CSS3, Vanilla JavaScript (ES6+) | `index.html`, `summary.html`, `marriage-bureau.html`, `css/style.css`, `js/data.js`, `js/script.js` |
| **One-Click Local Server** | Python 3 Standard Library (`http.server`, `webbrowser`) — zero external packages | `server.py`, `run.bat`, `run.sh` |
| **Media & Galleries** | Optimized local images (`~5.6 MB`) | `assets/` |

---

## Prerequisites

- **Supported Browsers**: Any modern desktop or mobile browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Apple Safari, Brave, etc.).
- **Optional (Recommended)**: **Python 3.8 or newer** — download from [python.org/downloads](https://www.python.org/downloads/) (on Windows, check **"Add python.exe to PATH"**).
  - No `pip install` or virtual environment setup is required (`server.py` uses Python's built-in standard library only).
  - If Python is not installed on a computer, `run.bat` and `run.sh` automatically fall back to opening `index.html` directly in your default browser!

---

## Quickest Way to Run on Your Computer (One-Click)

### Windows

1. Download or clone this repository (if downloading a ZIP from GitHub via **Code → Download ZIP**, **extract** the ZIP to a normal folder like Desktop or `Documents\1st_project`).
   - Make sure you extract the ZIP first — do not run inside the compressed ZIP preview window.
2. Open the extracted `1st_project` folder and double-click **`run.bat`**.
3. `run.bat` automatically:
   - Starts the local web server via `server.py --open --auto-port` (picking the first free port starting at `8080`) and opens your default browser automatically to `http://localhost:8080`.
   - If Python is not installed on that PC, it automatically opens `index.html` directly in your default browser so it still runs in one click!
4. **To stop the server**: Return to the Command Prompt window opened by `run.bat` and press **`Ctrl + C`** (or close the window).

### macOS / Linux

1. Download or clone the repository and open Terminal in the `1st_project` folder:
   ```bash
   git clone https://github.com/milindraj123mrv-cyber/1st_project.git
   cd 1st_project
   ```
2. Make `run.sh` executable (once) and start the project:
   ```bash
   chmod +x run.sh
   ./run.sh
   ```
3. `run.sh` automatically starts `server.py --open --auto-port` and opens your default browser (or falls back to opening `index.html` directly if Python is not installed).
4. **To stop the server**: Press **`Ctrl + C`** in the Terminal window.

> **Important**: When running via the local server, keep the Terminal / Command Prompt window open while browsing `http://localhost:8080`.

---

## Manual Setup & Run Commands

If you prefer starting the local server manually from a terminal:

```bash
cd path/to/1st_project
python server.py --open --auto-port
```

Or on macOS / Linux with `python3`:

```bash
python3 server.py --open --auto-port
```

Optional environment variable to choose a custom starting port:

```bash
PORT=3000 python server.py --open --auto-port
```

---

## Activating the Contact Form (First Time Only)

1. Run the site over HTTP (via **`run.bat`**, **`./run.sh`**, or VS Code **Live Server**) or deploy it on any static host.
2. Submit one test message through the contact form.
3. Open `milindraj123mrv@gmail.com`, find the **FormSubmit** email, and click **Activate Form** once.

*(Note: Opening `index.html` directly as a `file://` URL automatically falls back to opening the visitor's mail app with `mailto:`.)*

---

## Project Structure

```text
1st_project/
├── index.html               # Main portfolio website
├── summary.html             # Printable portfolio summary template
├── marriage-bureau.html     # Interactive Marriage Bureau web simulator
├── server.py                # Zero-dependency local HTTP server (--open --auto-port)
├── run.bat                  # One-click Windows launcher (opens browser automatically)
├── run.sh                   # One-click macOS / Linux launcher
├── .gitignore               # Excludes Python caches, venvs, OS files, zip archives
├── .gcloudignore            # Excludes local files/caches for cloud deployment
├── css/
│   └── style.css            # Themes, responsive layout, modals & transitions
├── js/
│   ├── data.js              # Editable profile, skills, projects, timeline & certificates
│   └── script.js            # All interactivity, animations, modals & FormSubmit logic
├── assets/                  # Profile, school, campus, club logos & galleries (~5.6 MB)
│   ├── certificates/        # 21 web-optimized school certificates (cert-01..21.jpg)
│   └── mehfil-e-bollywood/  # 3 event & winning photos (mehfil-01..03.jpg)
└── README.md                # Project documentation & one-click running guide
```

---

## Sharing With Others

To share this project so anyone can run it on any computer and any browser:

1. **Share via GitHub**: Send the repository link (`https://github.com/milindraj123mrv-cyber/1st_project`) and tell them to click **Code → Download ZIP**, extract the folder, and double-click **`run.bat`** (Windows) or run **`./run.sh`** (macOS / Linux).
2. **Share as a ZIP**: Compress the `1st_project/` folder (excluding `.git/`, `__pycache__/`, and `.venv/`). Recipients do not need to install any packages or databases — double-clicking `run.bat` (or `index.html`) launches it immediately in their browser.

---

## Troubleshooting

- **Windows says `'python' is not recognized` when running `run.bat`**
  - `run.bat` automatically falls back to opening `index.html` directly in your default browser. If you also want `http://localhost` serving (for direct FormSubmit submissions), install Python 3 from [python.org/downloads](https://www.python.org/downloads/) with **"Add python.exe to PATH"** checked.
- **Port `8080` is already in use**
  - `run.bat` and `run.sh` pass `--auto-port`, which automatically picks the next free port (`8080`–`8099`). You can also set a custom port with `PORT=3000 python server.py --open --auto-port`.
- **The page stops loading after closing the terminal window**
  - Closing the terminal stops `server.py`. Double-click `run.bat` / run `./run.sh` again to restart it.
- **Changes to CSS or JS didn't appear right away**
  - Do a hard refresh in your browser (`Ctrl + Shift + R` on Windows/Linux or `Cmd + Shift + R` on Mac).

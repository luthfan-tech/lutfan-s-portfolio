# Lutfan Mohammed Asif — Developer Portfolio

A static personal developer portfolio built with HTML5, Tailwind CSS, custom CSS glassmorphism, and Vanilla JavaScript.

---

## Features

- **Modern Dark Theme:** Obsidian slate canvas (`#07080d`) with animated ambient aurora glows, subtle architectural grid, cursor-reactive glass card lighting, and scroll progress indicator
- **Identity & Technical Arsenal:** Bento grid covering About Me, Experience, Education, and technical skill tags
- **Selected Works:** Dynamically rendered project cards from `assets/js/main.js` linking to GitHub
- **Writing & Thoughts:** Dynamically rendered blog post cards with an interactive modal reader (`Escape` key and backdrop click support)
- **Responsive Navigation:** Fixed frosted-glass navbar with desktop links and a mobile drawer menu

---

## Tech Stack

- **Markup:** HTML5
- **Styling:** Tailwind CSS (CDN), Custom CSS (`assets/css/style.css`)
- **Interactivity:** Vanilla JavaScript (`assets/js/main.js`, Intersection Observer & Pointer Spotlight)
- **Icons & Fonts:** Phosphor Icons (CDN), Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`)

---

## Setup & Run

No build tools or package installation are required. Internet access is needed to load Tailwind CSS, Phosphor Icons, and Google Fonts from CDNs.

1. **Clone the repository:**

   ```bash
   git clone https://github.com/luthfan-tech/lutfan-s-portfolio.git
   cd lutfan-s-portfolio
   ```

2. **Open locally:**
   - Open `index.html` directly in your browser, **or**
   - Start a local static server from the repository root:

     ```bash
     python -m http.server 8000
     ```

     Then open `http://localhost:8000`.

---

## Deployment

Because this is a static frontend site, you can deploy it directly on:

- GitHub Pages
- Vercel
- Netlify

Point the deployment root to the repository root (no build command needed).

---

## Project Structure

```text
lutfan-s-portfolio/
├── .gitignore
├── README.md
├── index.html
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

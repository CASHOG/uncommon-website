# UNCOMMON — Brand, Print & Activations Website

Static-ready React + Vite + Tailwind CSS website for **UNCOMMON** (Eswatini & SADC).
Configured with relative asset paths (`base: './'` in `vite.config.ts`) so it deploys cleanly to **GitHub Pages** (under `/<repo-name>/` or a custom domain) and **Spaceship** shared/static hosting.

---

## Option 1: Host on GitHub Pages via GitHub Actions (Recommended)

This repository includes `.github/workflows/deploy.yml`, which automatically builds and deploys the site whenever you push to `main`.

1. Create a new repository on GitHub (e.g., `uncommon-website`).
2. Push this project folder to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial UNCOMMON website"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Wait ~1 minute for the **Deploy UNCOMMON Site to GitHub Pages** workflow to finish—your live URL will appear under **Settings → Pages**.

---

## Option 2: Direct Static Upload (No Git CLI Required)

If you already built the static bundle (`dist/`), you can upload **only the contents inside `dist/`** (`index.html`, `assets/`, `images/`, `.nojekyll`) directly to a new GitHub repository via **Add file → Upload files**, then set **Settings → Pages → Source: Deploy from a branch (`main` / `/ (root)`)**.

---

## Local Development & Manual Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Outputs production static files into dist/
```

To deploy to **Spaceship** later, upload the contents of `dist/` into your Spaceship hosting `public_html` directory.

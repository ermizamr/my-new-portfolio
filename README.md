# Portfolio Website

Next.js portfolio, designed in Figma, deployed on Vercel from GitHub with automatic CI/CD.

## Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Hosting:** Vercel (from GitHub)
- **Design:** Figma → implement here

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel from GitHub (CI/CD)

### 1. Put this repo on GitHub

- Create a **new repository** on GitHub (e.g. `portfolio-website`).
- In this folder, init git and push (use your repo URL):

```bash
git init
git add .
git commit -m "Initial portfolio setup"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 2. Connect GitHub to Vercel

- Go to [vercel.com](https://vercel.com) and sign in with **GitHub**.
- **Add New Project** → **Import** your `portfolio-website` repo.
- Vercel will detect Next.js. Keep default settings and click **Deploy**.

After this, every push to `main` (or your default branch) will trigger a new build and deploy. No extra credentials in the repo are needed for this; Vercel uses its own GitHub integration.

### 3. Optional: GitHub Actions CI

The `.github/workflows/ci.yml` workflow runs `npm run lint` and `npm run build` on push/PR. It does **not** need any secrets. To add it later, just push the workflow file.

### 4. Credentials and secrets (safe practice)

- **Do not** put API keys, tokens, or passwords in the code or in chat.
- For environment variables (e.g. analytics, contact form API):
  - In Vercel: **Project → Settings → Environment Variables**.
  - In GitHub Actions (if you add jobs that need them): **Repo → Settings → Secrets and variables → Actions**.
- Use **Vercel’s GitHub integration** for deployment; you only need to be logged in and to authorize the repo.

## Figma → code (seamless integration)

1. **Design** in Figma (sections: Hero, About, Projects, Contact, Header, Footer).
2. **Share with the AI:** paste a Figma link, attach a screenshot, or say e.g. “Implement the Hero from Figma”.
3. **Design tokens:** colors, fonts, and spacing live in `src/app/globals.css` and `tailwind.config.ts`; you can paste values from Figma into `docs/FIGMA.md` and we’ll keep code in sync.
4. **Assets:** export from Figma into `public/` and reference as `/filename.ext`.

Full workflow and section→component map: **[docs/FIGMA.md](docs/FIGMA.md)**.

## Project structure

```
src/
  app/
    layout.tsx   # Root layout
    page.tsx     # Home page (replace with your sections)
    globals.css  # Global + Tailwind
  components/    # Add reusable components here
```

---

Build: `npm run build`  
Lint: `npm run lint`

# Shaima — AWS DevOps Engineer Portfolio (React + Vite)

Black-themed React portfolio website built with Vite and configured for automatic **GitHub Pages** deployment via GitHub Actions.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Hosting on GitHub Pages

1. Create a new repository on GitHub under `https://github.com/shaikshaima2923-cell` (for example, `shaikshaima2923-cell.github.io` or `portfolio`).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial React portfolio"
   git branch -M main
   git remote add origin https://github.com/shaikshaima2923-cell/<your-repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will build `dist/` and publish your site automatically.

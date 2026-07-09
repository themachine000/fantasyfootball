# Dynasty GM

A React + Vite web app for dynasty fantasy football roster, pickup, and trade analysis.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000/

## Build for production

```bash
npm run build
```

The production build will be created in the `dist/` folder.

## Deploy to the web

### Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Vercel will detect Vite and publish it automatically.

### Netlify

1. Push this folder to GitHub.
2. Create a new site from Git in Netlify.
3. Set the build command to `npm run build` and the publish directory to `dist`.

### Automated deploy (GitHub Actions)

You can automate deployments from GitHub by adding the included GitHub Action. Steps:

1. Push this repository to GitHub on the `main` branch.
2. In the repository Settings → Secrets → Actions, add two secrets:
	- `NETLIFY_AUTH_TOKEN` — a personal access token from Netlify (User settings → Applications → New access token).
	- `NETLIFY_SITE_ID` — the Site ID for your Netlify site (found on Site settings → Site details).
3. The workflow `.github/workflows/netlify-deploy.yml` triggers on pushes to `main` and will build and deploy to Netlify using those secrets.

If you prefer manual setup in the Netlify UI, the `netlify.toml` file already sets `npm run build` as the build command and `dist` as the publish directory.

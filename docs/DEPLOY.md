# Deploy the library

The website is plain files in `site/`, already built and committed (the daily update rebuilds it and pushes it with the Markdown).
So the host has nothing to install or build: it only serves `site/`. Every push to `main` goes live by itself.
No keys, secrets or environment variables are needed.

## Recommended: Vercel

Vercel is the simpler choice for this repository: [vercel.json](../vercel.json) already holds every setting, so importing
the repository is all it takes. It also gives each pull request its own preview address, serves clean addresses
(`/floors/1972` as well as `/floors/1972.html`) and its free Hobby plan covers a site like this.

1. Sign in at vercel.com with your GitHub account and choose **Add New → Project**.
2. Pick the `binary-to-llms` repository and press **Import**. If it is not listed, choose **Adjust GitHub App Permissions** and allow Vercel to see it.
3. Vercel may say "Multiple applications detected" and offer **Services**, because the `code/` folder holds small example apps (FastAPI, Flask). Ignore that: set **Application Preset** to **Other** and leave **Root Directory** as `./`. Do not press any "Import single project" button under `code/`.
4. Leave Build and Output settings and Environment Variables untouched; vercel.json says to serve `site/` with no build.
5. Press **Deploy**. The address appears in under a minute.
5. Optional: add your own domain under **Settings → Domains**.

## Alternative: AWS Amplify Hosting

Settings come from [amplify.yml](../amplify.yml).

1. In the AWS console open **AWS Amplify** and choose **Create new app**.
2. Choose **GitHub**, allow Amplify to read the repository, then pick `binary-to-llms` and the `main` branch.
3. Amplify finds amplify.yml by itself (no build step, output folder `site`). If it asks about a monorepo or app root, leave the root as the repository root. Press **Save and deploy**.
4. For the "page not found" page: open **Hosting → Rewrites and redirects → Manage redirects** and add
   source `/<*>`, target `/404.html`, type **404 (Rewrite)**.

## The site address

Pages use relative links, so they work at any address. Only `sitemap.xml` and the canonical links need the full address.
Vercel and Amplify builds fill it in by themselves. To set it for the committed `site/` too, put it in `package.json`
under `"library": { "siteUrl": "https://your-address" }`, or set the `SITE_URL` variable when building.

## Check before you push

```bash
npm ci
npm run build
npm run check      # must say "site check passed"
npm run serve      # look at http://localhost:8000
```

The GitHub workflow in [.github/workflows/build.yml](../.github/workflows/build.yml) runs the same checks on every push and pull request,
and fails if the committed `site/` does not match the Markdown.

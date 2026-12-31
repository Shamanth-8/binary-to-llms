# Deploy the library

The website is plain files in `site/`, already built and committed (the daily update rebuilds it and pushes it with the Markdown).
So the host has nothing to install or build: it only serves `site/`. Every push to `main` goes live by itself.
No keys, secrets or environment variables are needed.

## Vercel

The library is hosted on Vercel. It serves the `site/` folder as plain files, gives each pull request
its own preview address, and its free Hobby plan covers a site like this. Its settings live in
[site/vercel.json](../site/vercel.json), so they apply once the Root Directory is `site`.

1. Sign in at vercel.com with your GitHub account and choose **Add New → Project**.
2. Pick the `binary-to-llms` repository and press **Import**. If it is not listed, choose **Adjust GitHub App Permissions** and allow Vercel to see it.
3. Next to **Root Directory**, press **Edit** and choose the `site` folder. This matters: the `code/` folder holds small example apps (FastAPI, Flask), and with the repository root Vercel offers to deploy those as "Services". With `site` as the root it sees only the finished HTML.
4. Set **Application Preset** to **Other** and leave every other setting untouched. Do not press any "Import single project" button.
5. Press **Deploy**. The address appears in under a minute.
6. Optional: add your own domain under **Settings → Domains**.

## The site address

Pages use relative links, so they work at any address. Only `sitemap.xml` and the canonical links need the full address.
A Vercel build fills it in by itself. To set it for the committed `site/` too, put it in `package.json`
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

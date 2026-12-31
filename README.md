# Shaun Labs Website

Official website for **Shaun Labs** (`https://shaun-labs.github.io/shaunlabs.github.io/`), built with Astro for GitHub Pages and Google Play Console developer verification.

## Pages

- `/` — Home
- `/apps/` — Apps catalog
- `/apps/<slug>/` — Individual app detail page
- `/apps/<slug>/privacy/` — App-specific privacy policy
- `/about/` — About Shaun Labs
- `/support/` — Support Center
- `/contact/` — Contact
- `/privacy/` — General Website Privacy Policy
- `/terms/` — Terms of Use

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Configuration

Update studio metadata, contact email, and app listings in `src/data/site.ts`.

## Deploy to GitHub Pages

1. Create a public repository named `shaunlabs.github.io` under the `shaun-labs` GitHub account.
2. Push this project to the `main` branch.
3. In the repository **Settings -> Pages**, set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes `dist/` to `https://shaun-labs.github.io/shaunlabs.github.io/`.

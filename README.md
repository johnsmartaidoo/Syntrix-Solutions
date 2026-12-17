# Syntrix Solutions

Company website and deployment source for Syntrix Solutions — a digital solutions company focused on strategy, web experiences, AI/workflow automation, and brand/digital marketing.

## Website
- Home: `/`
- Terms of Service: `/terms.html`
- Privacy Policy: `/privacy.html`

## Deploy with GitHub Pages
The workflow in `.github/workflows/pages.yml` deploys the repository root to GitHub Pages after each push to `main`.

1. In GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Confirm the workflow has Pages write and ID-token permissions.
4. Open **Actions** and confirm “Deploy Syntrix Solutions website” succeeds.

Expected project URL: `https://johnsmartaidoo.github.io/Syntrix-Solutions/`. GitHub Pages must be enabled and the workflow must complete successfully before this URL is live.

## Optional contact form backend (Vercel)
The public website is static and deploys to GitHub Pages. The optional endpoint in `api/contact.js` is a Vercel serverless function and requires deployment to Vercel to operate. Configure these Vercel environment variables:

- `RESEND_API_KEY`: API key from Resend.
- `CONTACT_TO`: destination inbox.
- `CONTACT_FROM`: sender identity verified in Resend.
- `ALLOWED_ORIGIN`: deployed website origin.

A GitHub Pages-only deployment does not run the serverless API. The enquiry form provides an email fallback until its endpoint is configured. Never commit real credentials.

## Legal pages
The Terms and Privacy pages are standalone HTML pages. They are general website notices, not a substitute for legal advice. Verify contact details, actual processing vendors and business-specific practices before relying on them as final legal documents.

## Local preview
Run `python -m http.server 8000` in this folder and open `http://localhost:8000`.

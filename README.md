# Syntrix Solutions

**Live website:** https://syntrix-solutions.higgsfield.app  
**Terms of Service:** https://syntrix-solutions.higgsfield.app/terms  
**Privacy Policy:** https://syntrix-solutions.higgsfield.app/privacy  
**Public showcase:** https://higgsfield.ai/supercomputer/apps/2d7c100e-a214-4df7-a683-992c64271421/view

Syntrix Solutions is a remote digital services partner for US businesses, with operations based in Ghana. The brand tagline is **Connecting Technology. Empowering Business.**

## Production website

The live website is a full-stack, server-rendered React 19 and TanStack Start application with a Cloudflare Worker backend and D1 database integration. It is hosted at the platform-provided `higgsfield.app` subdomain, so no custom domain purchase is needed.

The GitHub Pages workflow in this repository is not the production deployment route for the full-stack website. GitHub Pages cannot run the server-side application or its database-backed features.

## Source code mirror

The custom production source is mirrored in [`full-stack-site/`](full-stack-site/README.md). That directory contains:

- Public homepage and responsive site chrome.
- Full Terms of Service and Privacy Policy routes.
- Owner-only enquiry dashboard route.
- Server-side contact form validation, D1 persistence and optional email notification logic.
- SQL migration and environment-variable example.
- Brand styling, scroll-scrub video controller, hero scenes and media documentation.
- SEO routes, metadata, sitemap, robots and canonical URLs.
- Reusable `website-development` skill at `full-stack-site/skills/website-development/SKILL.md`.

Large generated hero video files are served from the production site and are documented in [`full-stack-site/MEDIA.md`](full-stack-site/MEDIA.md). They are intentionally not added to Git history. Download the four documented media files into `public/assets/world/` when reconstructing the full local visual experience.

## Services represented

1. Discord and online community management.
2. Social media and digital marketing support.
3. AI-enabled workflows and business automation.
4. Virtual and administrative assistance.
5. Customer support and customer experience.

## Contact and compliance configuration

The website enquiry form is disabled by default. Do not enable it or begin collecting personal information until Syntrix has completed applicable Ghana Data Protection Commission registration and operational readiness requirements. Once compliant, configure the server-side `CONTACT_FORM_ENABLED=true` setting in the website host.

The private `/admin` enquiry dashboard requires a high-entropy `ADMIN_ACCESS_TOKEN` secret (at least 32 characters). Optional email alerts require a `RESEND_API_KEY` and a verified sender domain. Never commit actual secrets.

## Legal notices

The Terms and Privacy pages are comprehensive business-specific drafts based on the described services, Ghana operations and the current site data flow. They should be reviewed by a qualified Ghanaian lawyer and reconciled with the actual business registration, providers, client contracts and operational data practices before being treated as final legal advice.

## Repository structure

- Existing root HTML/CSS/JS files: an earlier brochure implementation, not the production full-stack app.
- `full-stack-site/`: the custom source mirror for the current production website.
- `.github/workflows/pages.yml`: legacy GitHub Pages workflow; not used for the current full-stack production deployment.

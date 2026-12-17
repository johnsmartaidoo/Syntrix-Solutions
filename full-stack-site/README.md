# Syntrix Solutions website

A full-stack, server-rendered React and TanStack Start website for Syntrix Solutions. The experience follows the supplied brand kit and includes an animated scroll-driven introduction, detailed service information, enquiry storage and private owner enquiry access.

## Brand

- Tagline: Connecting Technology. Empowering Business.
- Midnight Navy: #101D35
- Electric Blue: #2674E8
- Digital Teal: #24C6C8
- Cloud White: #F3F6FA
- Remote delivery for US businesses, with operations based in Ghana.

## Features

- Responsive, accessible marketing website with scroll-controlled cinematic introduction.
- Five service pillars: community management, digital marketing support, AI and business automation, virtual and administrative assistance, and customer support and experience.
- Separate Terms of Service and Privacy Policy pages.
- Server-validated enquiry form that stores submissions in Cloudflare D1.
- Private owner dashboard at /admin, protected by the server-side ADMIN_ACCESS_TOKEN secret.
- Optional email notifications through Resend when RESEND_API_KEY is configured and the sending domain is verified.
- SEO metadata, social preview artwork, favicons, web manifest, robots.txt and sitemap.xml.
- skills/website-development/SKILL.md, a reusable website development skill.

## Hosting and configuration

The production site is hosted on the free platform-provided subdomain created for this project. No custom domain purchase is required. Free-plan quotas and service limits are controlled by the hosting provider.

The D1 database is provisioned through app.manifest.json and the schema is in migrations/0001_contact_inquiries.sql.

Configure these server-side secrets in the website's hosting settings before using the owner dashboard or email notifications:

- CONTACT_FORM_ENABLED: set to the exact value true only after Syntrix has completed the required Data Protection Commission registration and internal readiness checks. Without this setting, the enquiry form remains disabled and displays the business email address.
- ADMIN_ACCESS_TOKEN: required to open /admin. Use a high-entropy random secret of at least 32 characters. Do not put it in source code or expose it to website visitors.
- RESEND_API_KEY: optional. Enables enquiry email notifications after the sending domain is verified with Resend. Enquiry records are stored in D1 even when this is not configured.

The admin token is entered only in the /admin page while it is in use. The dashboard verifies it server-side and does not store it in local storage.

## Local development

Requires Bun and the dependencies in app/bun.lock.

1. Create app/.dev.vars from .dev.vars.example and configure local secrets.
2. From app/, run bun install.
3. Run bun run dev for local development.
4. Run bun run typecheck and bun run build before publishing.
5. Apply the SQL migration to a local D1 database if testing contact submissions locally.

Do not commit .dev.vars, access tokens or API keys.

## Source layout

- app/src/routes/: homepage, legal pages, admin dashboard and crawler routes.
- app/src/components/: navigation, legal layout, contact form and scroll-scrub component.
- app/src/lib/contact.server.ts: server-side enquiry validation, storage and private dashboard access.
- app/migrations/: D1 schema.
- app/public/: brand assets, favicon set, social preview and manifest.
- app/skills/website-development/: reusable website development skill.
- app/design-brief.md: approved visual concept and content plan.

## Legal review

The Terms of Service and Privacy Policy are tailored drafts based on the described services, Ghana operations and the current website data flow. They should be reviewed by a qualified Ghanaian lawyer and updated to match the actual business registration, provider contracts, data retention practices, international client terms and any additional tools enabled for client projects before being relied on as final legal advice.

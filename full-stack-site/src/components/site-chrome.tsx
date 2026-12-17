import type { ReactNode } from "react";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand-lockup" href="/" aria-label="Syntrix Solutions home">
        <img src="/brand/mark.svg" alt="" width="42" height="42" />
        <span className="brand-wordmark">
          <strong>SYNTRIX</strong>
          <small>SOLUTIONS</small>
        </span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="/#services">Services</a>
        <a href="/#approach">How we work</a>
        <a href="/#about">About</a>
      </nav>
      <a className="header-cta" href="/#contact">Discuss a project <span aria-hidden="true">↗</span></a>
      <details className="mobile-nav">
        <summary aria-label="Open navigation"><span></span><span></span></summary>
        <nav aria-label="Mobile navigation">
          <a href="/#services">Services</a>
          <a href="/#approach">How we work</a>
          <a href="/#about">About</a>
          <a href="/#contact">Discuss a project</a>
        </nav>
      </details>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand-lockup" href="/" aria-label="Syntrix Solutions home">
            <img src="/brand/mark.svg" alt="" width="40" height="40" />
            <span className="brand-wordmark">
              <strong>SYNTRIX</strong>
              <small>SOLUTIONS</small>
            </span>
          </a>
          <p>Connecting Technology. Empowering Business.</p>
        </div>
        <div className="footer-links">
          <div>
            <span className="footer-heading">Explore</span>
            <a href="/#services">Services</a>
            <a href="/#approach">How we work</a>
            <a href="/#contact">Contact</a>
          </div>
          <div>
            <span className="footer-heading">Information</span>
            <a href="/terms">Terms of Service</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="mailto:hello@syntrixsolutions.com">Email Syntrix</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Syntrix Solutions. All rights reserved.</span>
        <span>Remote services for US businesses. Operations based in Ghana.</span>
      </div>
    </footer>
  );
}

export function LegalLayout({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <div className="legal-heading">
          <p className="section-kicker">Syntrix Solutions / Legal</p>
          <h1>{title}</h1>
          <p className="legal-intro">{intro}</p>
          <p className="legal-updated">Effective date: {updated}</p>
        </div>
        <article className="legal-content">{children}</article>
      </main>
      <SiteFooter />
    </>
  );
}

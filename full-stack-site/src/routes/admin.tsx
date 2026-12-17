import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getContactInquiries } from "@/lib/contact.functions";

type Inquiry = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  service: string;
  message: string;
  created_at: string;
};

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Enquiry dashboard | Syntrix Solutions" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [token, setToken] = useState("");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const result = await getContactInquiries({ data: { token } });
      setInquiries(result.inquiries);
      setAuthenticated(true);
    } catch (caught) {
      setAuthenticated(false);
      setInquiries([]);
      setError(caught instanceof Error ? caught.message : "The dashboard could not be opened.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="admin-page">
      <SiteHeader />
      <section className="admin-shell">
        <p className="section-kicker">Syntrix Solutions / Private</p>
        <h1>Website enquiries</h1>
        <p className="admin-lead">Private view of the latest enquiries submitted through the Syntrix Solutions website.</p>

        <form className="admin-login" onSubmit={handleSubmit}>
          <label htmlFor="admin-token">Owner access token</label>
          <input
            id="admin-token"
            type="password"
            value={token}
            onChange={(event) => setToken(event.target.value)}
            autoComplete="current-password"
            minLength={32}
            maxLength={512}
            required
          />
          <button type="submit" disabled={pending}>{pending ? "Checking access…" : "Open enquiries"}</button>
        </form>
        {error ? <p className="form-message form-message--error" role="alert">{error}</p> : null}

        {authenticated ? (
          <section className="admin-results" aria-live="polite">
            <div className="admin-results-heading">
              <h2>Latest submissions</h2>
              <span>{inquiries.length} shown, maximum 100</span>
            </div>
            {inquiries.length === 0 ? (
              <p className="admin-empty">No enquiries have been submitted yet.</p>
            ) : inquiries.map((item) => (
              <article className="admin-inquiry" key={item.id}>
                <div className="admin-inquiry-meta">
                  <strong>{item.name}</strong>
                  <time dateTime={item.created_at}>{new Date(item.created_at).toLocaleString()}</time>
                </div>
                <a href={"mailto:" + item.email}>{item.email}</a>
                {item.company ? <p className="admin-company">{item.company}</p> : null}
                <p className="admin-service">{item.service}</p>
                <p className="admin-message">{item.message}</p>
              </article>
            ))}
          </section>
        ) : (
          <p className="admin-hint">This page requires the ADMIN_ACCESS_TOKEN secret configured by the site owner. The token is checked on the server and is not saved in the browser.</p>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}

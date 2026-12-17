import { useEffect, useState, type FormEvent } from "react";

import { getContactFormAvailability, submitContactInquiry, type ContactInput } from "@/lib/contact.functions";

const services = [
  "Community management",
  "Digital marketing support",
  "AI and business automation",
  "Virtual and administrative assistance",
  "Customer support and experience",
  "Combined or custom support",
] as const;

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [checking, setChecking] = useState(true);
  const [formEnabled, setFormEnabled] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void getContactFormAvailability()
      .then((result) => {
        if (active) setFormEnabled(result.enabled);
      })
      .catch(() => {
        if (active) setFormEnabled(false);
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (checking) {
    return <p className="form-note" role="status">Checking enquiry availability…</p>;
  }

  if (!formEnabled) {
    return (
      <div className="contact-disabled">
        <p>The secure enquiry form is not active yet. For now, contact Syntrix directly by email.</p>
        <a href="mailto:hello@syntrixsolutions.com">hello@syntrixsolutions.com <span aria-hidden="true">↗</span></a>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setError("");
    setSent(false);
    setPending(true);

    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      service: String(form.get("service") ?? ""),
      message: String(form.get("message") ?? ""),
      consent: form.get("consent") === "on",
      website: String(form.get("website") ?? ""),
    };

    try {
      await submitContactInquiry({ data: payload as ContactInput });
      formElement.reset();
      setSent(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Your enquiry could not be sent. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Your name</span>
          <input autoComplete="name" name="name" required minLength={2} maxLength={100} />
        </label>
        <label>
          <span>Work email</span>
          <input autoComplete="email" name="email" type="email" required maxLength={254} />
        </label>
      </div>

      <div className="form-grid">
        <label>
          <span>Company or organisation <small>(optional)</small></span>
          <input autoComplete="organization" name="company" maxLength={120} />
        </label>
        <label>
          <span>What do you need help with?</span>
          <select name="service" defaultValue={services[0]} required>
            {services.map((service) => <option key={service}>{service}</option>)}
          </select>
        </label>
      </div>

      <label>
        <span>Tell us about the work</span>
        <textarea name="message" rows={5} minLength={20} maxLength={4000} required />
      </label>

      <label className="honeypot" aria-hidden="true">
        <span>Leave this field empty</span>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="consent-row">
        <input type="checkbox" name="consent" required />
        <span>I agree that Syntrix Solutions may use the details above to respond to this enquiry. See the <a href="/privacy">Privacy Policy</a>.</span>
      </label>

      {error ? <p className="form-message form-message--error" role="alert">{error}</p> : null}
      {sent ? <p className="form-message form-message--success" role="status">Your enquiry has been received. The Syntrix team will follow up using the email address you provided.</p> : null}

      <button className="submit-button" type="submit" disabled={pending}>
        {pending ? "Sending enquiry…" : "Send enquiry"}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">Submitting this form does not create a service agreement or authorise work to begin.</p>
    </form>
  );
}

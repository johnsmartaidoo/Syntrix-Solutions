import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "./bindings.server";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  company: z.string().trim().max(120).optional().default(""),
  service: z.enum([
    "Community management",
    "Digital marketing support",
    "AI and business automation",
    "Virtual and administrative assistance",
    "Customer support and experience",
    "Combined or custom support",
  ]),
  message: z.string().trim().min(20, "Please share a little more detail.").max(4000),
  consent: z.literal(true),
  website: z.string().max(200).optional().default(""),
});

export type ContactInput = z.infer<typeof inquirySchema>;

export const getContactFormAvailability = createServerFn({ method: "GET" })
  .handler(async () => ({
    enabled: bindings().CONTACT_FORM_ENABLED === "true",
  }));

export const submitContactInquiry = createServerFn({ method: "POST" })
  .validator(inquirySchema)
  .handler(async ({ data }) => {
    // A filled honeypot is treated as a successful silent discard.
    if (data.website) return { success: true };

    const { DB, CONTACT_FORM_ENABLED } = bindings();
    if (CONTACT_FORM_ENABLED !== "true") {
      throw new Error("The enquiry form is not enabled yet. Please use the email address shown on this page.");
    }
    if (!DB) {
      throw new Error("The enquiry service is temporarily unavailable. Please email hello@syntrixsolutions.com.");
    }

    const cutoff = new Date(Date.now() - 730 * 24 * 60 * 60 * 1000).toISOString();
    await DB.prepare("DELETE FROM contact_inquiries WHERE created_at < ?").bind(cutoff).run();

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    await DB.prepare(
      "INSERT INTO contact_inquiries (id, name, email, company, service, message, consent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    )
      .bind(
        id,
        data.name,
        data.email.toLowerCase(),
        data.company || null,
        data.service,
        data.message,
        1,
        createdAt,
      )
      .run();

    const { RESEND_API_KEY } = bindings();
    if (RESEND_API_KEY) {
      try {
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: "Bearer " + RESEND_API_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Syntrix Website <hello@syntrixsolutions.com>",
            to: ["hello@syntrixsolutions.com"],
            subject: "New Syntrix Solutions website enquiry",
            text: [
              "A new website enquiry has been saved.",
              "Name: " + data.name,
              "Email: " + data.email,
              "Company: " + (data.company || "Not supplied"),
              "Service: " + data.service,
              "",
              data.message,
            ].join("\n"),
          }),
        });
        if (!response.ok) {
          console.error("Syntrix enquiry email notification failed with status", response.status);
        }
      } catch (error) {
        console.error("Syntrix enquiry email notification failed", error);
      }
    }

    return { success: true };
  });

const adminSchema = z.object({
  token: z.string().min(32).max(512),
});

type InquiryRow = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  service: string;
  message: string;
  created_at: string;
};

async function secureEqual(expected: string, actual: string) {
  const encoder = new TextEncoder();
  const a = new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(expected)));
  const b = new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(actual)));
  let difference = 0;
  for (let i = 0; i < a.length; i += 1) difference |= a[i] ^ b[i];
  return difference === 0;
}

export const getContactInquiries = createServerFn({ method: "POST" })
  .validator(adminSchema)
  .handler(async ({ data }) => {
    const { DB, ADMIN_ACCESS_TOKEN } = bindings();
    if (!ADMIN_ACCESS_TOKEN) {
      throw new Error("The enquiry dashboard is not configured yet. Add the ADMIN_ACCESS_TOKEN secret in website settings.");
    }
    if (!(await secureEqual(ADMIN_ACCESS_TOKEN, data.token))) {
      throw new Error("The access token is not correct.");
    }
    if (!DB) {
      throw new Error("The enquiry database is unavailable.");
    }

    const cutoff = new Date(Date.now() - 730 * 24 * 60 * 60 * 1000).toISOString();
    await DB.prepare("DELETE FROM contact_inquiries WHERE created_at < ?").bind(cutoff).run();
    const result = await DB.prepare(
      "SELECT id, name, email, company, service, message, created_at FROM contact_inquiries ORDER BY created_at DESC LIMIT 100",
    ).all<InquiryRow>();

    return { inquiries: result.results ?? [] };
  });

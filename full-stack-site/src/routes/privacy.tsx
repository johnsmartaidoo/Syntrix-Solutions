import { createFileRoute } from "@tanstack/react-router";

import { LegalLayout } from "@/components/site-chrome";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Syntrix Solutions" },
      { name: "description", content: "How Syntrix Solutions collects, uses, stores and protects personal information through its website, enquiries and digital services." },
      { property: "og:url", content: "https://syntrix-solutions.higgsfield.app/privacy" },
    ],
    links: [
      { rel: "canonical", href: "https://syntrix-solutions.higgsfield.app/privacy" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      intro="This Policy explains how Syntrix Solutions handles personal information when you visit this website, contact us or engage our digital services."
      updated="17 December 2026"
    >
      <p>This Privacy Policy describes how Syntrix Solutions (Syntrix, we, us or our) collects, uses, stores and shares personal information. Syntrix Solutions refers to the remote digital services provider operating under that business name from Ghana and serving clients remotely, including clients throughout the United States.</p>
      <p>We aim to collect only information that is reasonably needed to respond to enquiries, deliver agreed services, protect our systems and meet legal obligations. This Policy should be read together with our Terms of Service and any separate privacy or data-processing terms agreed for a client project.</p>

      <h2>1. Who is responsible for your information?</h2>
      <p>Syntrix Solutions is responsible for personal information handled for its own website, enquiries and business administration. For client projects, the parties' roles depend on the work. A client may determine the purposes and means of processing its customer or employee information, while Syntrix may process that information only on the client's instructions as a service provider. The parties should document those roles and instructions where required.</p>
      <p>For privacy questions or requests, contact <a href="mailto:hello@syntrixsolutions.com">hello@syntrixsolutions.com</a>.</p>

      <h2>2. Information we collect</h2>
      <p>Depending on how you interact with us, we may collect:</p>
      <ul>
        <li><strong>Enquiry details:</strong> your name, work email address, company or organisation, selected service and the message you submit through the contact form.</li>
        <li><strong>Business communications:</strong> information you include in emails, proposals, discovery discussions, feedback and project correspondence.</li>
        <li><strong>Engagement information:</strong> contact details, project instructions, service scope, approvals, billing records and information needed to deliver an agreed service.</li>
        <li><strong>Technical information:</strong> basic request and device information that may be recorded by our hosting or security infrastructure, such as timestamps, browser type, requested pages and network information used for security and troubleshooting.</li>
        <li><strong>Client-provided information:</strong> materials, account information or personal data that a client authorises us to access for a defined service. We should receive only the information necessary for that service.</li>
      </ul>
      <p>The website enquiry form asks for your name, email, an optional company name, the service you are interested in and a message. It also records your consent to use those details to respond to the enquiry. Please do not put passwords, payment card details, government identifiers or sensitive personal information into the form.</p>

      <h2>3. How we use information</h2>
      <p>We may use personal information to:</p>
      <ul>
        <li>Respond to questions, assess a potential project and prepare proposals.</li>
        <li>Provide, administer and improve services that you or your organisation have requested.</li>
        <li>Coordinate project communications, approvals, scheduling, deliverables and customer support.</li>
        <li>Maintain business, accounting, tax, legal and contractual records.</li>
        <li>Protect our website, prevent spam and misuse, investigate security incidents and maintain service reliability.</li>
        <li>Comply with applicable laws, respond to lawful requests and establish or defend legal claims.</li>
      </ul>
      <p>We do not use contact-form information for unrelated advertising campaigns. We do not sell personal information.</p>

      <h2>4. Legal grounds for processing</h2>
      <p>Depending on the circumstances and applicable law, we rely on one or more of the following grounds: your consent; steps taken at your request before entering a contract; performance of a contract; compliance with a legal obligation; and our legitimate interests in operating, securing and improving our services, provided those interests do not override your rights.</p>
      <p>Where we rely on consent, you may withdraw it. Withdrawal does not affect processing that took place before consent was withdrawn or processing that has another lawful basis.</p>

      <h2>5. Contact enquiries and storage</h2>
      <p>When the website enquiry form is enabled, the information you submit is sent to our server-side application and saved in a hosted database so that the enquiry can be reviewed and answered. The application validates submitted fields and includes a basic anti-spam honeypot. The form does not send your message to an AI model. The form may remain disabled until required data-protection registration and operational configuration are complete.</p>
      <p>Where enabled, we use the contact details to follow up about the enquiry. If email notifications are configured, the submitted enquiry may also be sent to our transactional email provider, Resend, so the business can respond. Submitting the form does not create a contract, subscribe you to marketing messages or authorise us to begin work.</p>

      <h2>6. AI tools and third-party processing</h2>
      <p>AI and automation may form part of a client service only when included in the agreed scope. For example, a project may involve AI-assisted drafting, summarisation, classification, chatbot configuration, knowledge retrieval or an automated workflow.</p>
      <p>Where project information must be sent to an external AI model or platform, Syntrix will use it for the agreed service and should identify the relevant provider and data handling requirements in the project scope or client instructions. Do not provide sensitive or confidential information for AI processing unless the project expressly permits it and the client has the rights and notices needed to do so.</p>
      <p>AI providers may process data under their own terms and privacy settings. Their retention, security, location and model-training practices can differ. Syntrix does not promise that AI outputs are accurate or that an external model provider will never retain data. Important outputs should be reviewed by a human before use.</p>

      <h2>7. When we share information</h2>
      <p>We may share information only where reasonably required for the purposes described in this Policy, including with:</p>
      <ul>
        <li><strong>Hosting and infrastructure providers</strong> that operate the website, server application, database, backups and security systems.</li>
        <li><strong>Business and communications providers</strong> that help us manage email, scheduling, document handling, customer support, accounting or project delivery.</li>
        <li><strong>AI and automation providers</strong> where an agreed client service requires the use of that provider and the relevant data may lawfully be processed there.</li>
        <li><strong>Professional advisers</strong> such as legal, accounting or security advisers who need information for their professional work.</li>
        <li><strong>Authorities or other parties</strong> where disclosure is required by law, necessary to protect rights or safety, or required to establish, exercise or defend legal claims.</li>
        <li><strong>Business successors</strong> in connection with a genuine business reorganisation, merger or transfer, subject to appropriate confidentiality and legal safeguards.</li>
      </ul>
      <p>We do not authorise our service providers to use personal information for their own unrelated purposes where they are acting as our processors. Some providers may act as independent controllers under their own terms.</p>

      <h2>8. International transfers</h2>
      <p>Syntrix operates from Ghana and supports clients in other countries. Our hosting, communications, project and AI providers may process information in Ghana, the United States or other countries where they or their infrastructure operate. Those locations may have privacy laws different from the laws where you live.</p>
      <p>Where applicable law requires a transfer mechanism or safeguard, we will take reasonable steps to use an appropriate mechanism, contractual protection or other lawful basis. You can contact us for more information about the safeguards relevant to a particular engagement.</p>

      <h2>9. Retention</h2>
      <p>We keep personal information only for as long as it is reasonably required for the purposes in this Policy, unless a longer period is required or permitted by law.</p>
      <ul>
        <li><strong>Website enquiries:</strong> for up to 24 months after the last meaningful communication. Expired enquiry records are removed when the contact system or owner dashboard next runs its retention check. Longer retention may apply where the enquiry becomes a client relationship or must be kept for a legal or business reason.</li>
        <li><strong>Client and project records:</strong> for the duration of the engagement and for a reasonable period afterwards to manage the relationship, resolve disputes, maintain records and meet legal obligations.</li>
        <li><strong>Financial and tax records:</strong> for the period required by applicable accounting and tax laws.</li>
        <li><strong>Security records:</strong> for the period reasonably needed to investigate misuse, maintain security and troubleshoot the service.</li>
      </ul>
      <p>When information is no longer required, we will take reasonable steps to delete it or remove identifying details, subject to backup cycles, legal holds and technical limitations.</p>

      <h2>10. Security</h2>
      <p>We use reasonable technical and organisational measures designed to protect information against unauthorised access, disclosure, alteration, loss and misuse. Measures may include access controls, limited permissions, secure transmission, server-side validation and service-provider safeguards. No website, database, email system or internet transmission can be guaranteed completely secure.</p>
      <p>You should avoid sending passwords or highly sensitive information through ordinary email or the website form. If you believe information you provided to Syntrix has been compromised, contact us promptly.</p>

      <h2>11. Cookies and analytics</h2>
      <p>This website is designed to operate without advertising or cross-site tracking cookies. The hosting and security infrastructure may use essential technical storage or request logs to provide the service, prevent abuse and keep the website reliable. If we add analytics, marketing tags or other non-essential tracking technologies in the future, we will update this Policy and provide any choices or notices required by law before using them.</p>

      <h2>12. Your privacy rights</h2>
      <p>Depending on your location and the applicable law, you may have rights to request access to personal information, correction of inaccurate information, deletion, restriction or objection to certain processing, portability, or withdrawal of consent. You may also have the right to complain to a relevant data protection authority.</p>
      <p>Ghana's Data Protection Act, 2012 (Act 843) applies to relevant personal-data processing carried out in Ghana. The Data Protection Commission's current guidance requires data controllers and processors to register before processing, renew registration every two years, and appoint and train a data protection supervisor. Syntrix will complete the requirements applicable to its operations before enabling the website enquiry form. Where other privacy laws apply to a client relationship, additional rights may be available. To make a request, email <a href="mailto:hello@syntrixsolutions.com">hello@syntrixsolutions.com</a> with enough information for us to understand and verify the request. We may need to ask for additional information to protect against unauthorised disclosure. We will respond within the time required by applicable law.</p>

      <h2>13. Children's information</h2>
      <p>This website and our business services are intended for organisations and adults. We do not knowingly seek to collect personal information directly from children. If you believe a child has provided personal information to us through this website, contact us so that we can review and take appropriate steps.</p>

      <h2>14. Third-party websites and platforms</h2>
      <p>Our website or services may link to third-party websites and tools. We do not control their content, security or privacy practices. When you use a third-party platform, review its own privacy information and account settings. Information handled within a client's own Discord, social media, ecommerce or other account may also be governed by that platform's policies.</p>

      <h2>15. Changes to this Policy</h2>
      <p>We may update this Policy when our services, systems, providers or legal obligations change. The revised version will be posted on this page with an updated effective date. Material changes will be highlighted where appropriate.</p>

      <h2>16. Contact us</h2>
      <p>For privacy questions, requests or concerns, contact Syntrix Solutions at <a href="mailto:hello@syntrixsolutions.com">hello@syntrixsolutions.com</a>. Please describe the nature of your request and the context in which you interacted with us.</p>
    </LegalLayout>
  );
}

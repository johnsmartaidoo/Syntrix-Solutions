import { createFileRoute } from "@tanstack/react-router";

import { LegalLayout } from "@/components/site-chrome";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Syntrix Solutions" },
      { name: "description", content: "Terms governing Syntrix Solutions digital services, community management, digital marketing support, AI workflows, virtual assistance and customer experience services." },
      { property: "og:url", content: "https://syntrix-solutions.higgsfield.app/terms" },
    ],
    links: [
      { rel: "canonical", href: "https://syntrix-solutions.higgsfield.app/terms" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      intro="These Terms explain how Syntrix Solutions provides digital services, how projects are agreed and what each party is responsible for."
      updated="17 December 2026"
    >
      <p>These Terms of Service (the <strong>Terms</strong>) govern your access to the Syntrix Solutions website and any services supplied by Syntrix Solutions (Syntrix, we, us or our). Syntrix Solutions refers to the remote digital services provider operating under that business name from Ghana and serving clients remotely, including clients throughout the United States.</p>
      <p>By using this website, submitting an enquiry, accepting a proposal or engaging Syntrix, you agree to the parts of these Terms that apply to your interaction. A written proposal, statement of work, service agreement or order accepted by both parties (a <strong>Service Agreement</strong>) may set additional details. If a Service Agreement conflicts with these Terms, the Service Agreement controls for that specific engagement.</p>

      <h2>1. Services covered</h2>
      <p>Syntrix may provide one or more of the following services, depending on the agreed scope:</p>
      <ul>
        <li><strong>Community solutions:</strong> Discord or other community platform setup, channel and role organisation, onboarding flows, moderation assistance, engagement planning, community guidelines and operational support.</li>
        <li><strong>Digital marketing support:</strong> social media planning, content calendars, caption and copy drafting, Canva design assistance, publishing coordination, audience engagement support and campaign administration.</li>
        <li><strong>AI and workflow support:</strong> workflow assessment, AI-assisted research and drafting, prompt and knowledge-base setup, chatbot configuration, automation planning, integration configuration and process documentation.</li>
        <li><strong>Virtual and administrative assistance:</strong> research, document preparation, inbox and calendar assistance, data organisation, spreadsheet support and administrative coordination.</li>
        <li><strong>Customer support and experience:</strong> customer inquiry handling, ticket workflow support, onboarding materials, FAQ development, response templates, escalation processes and service documentation.</li>
        <li><strong>Custom or combined services:</strong> related digital operations work that is expressly described in a Service Agreement.</li>
      </ul>
      <p>Not every service is available in every engagement. The proposal or Service Agreement determines which tasks, platforms, deliverables, service hours, response windows, revision rounds and exclusions apply. Syntrix does not promise 24-hour monitoring or immediate responses unless this is expressly agreed in writing.</p>

      <h2>2. Enquiries, proposals and commencement</h2>
      <p>Submitting a website enquiry, sending an email or attending a discovery meeting does not create a service contract and does not authorise Syntrix to begin work. Before work starts, both parties must agree in writing to the relevant scope, fees, schedule, payment terms, access requirements and other material conditions.</p>
      <p>Any estimate or proposal is based on the information available when it is prepared. If the requirements, workload, access or dependencies change, Syntrix may provide a revised scope, price or delivery schedule for approval before performing the additional work.</p>

      <h2>3. Client responsibilities</h2>
      <p>You agree to provide accurate instructions, timely feedback, required content and lawful access to the accounts, systems and materials needed for the engagement. You must ensure that you have the rights and permissions needed to provide content, personal data, brand assets, customer records and platform access to Syntrix.</p>
      <p>You remain responsible for decisions about your business, products, customers, advertising claims, community rules, published content and the final use of deliverables. You must review and approve content before publication where approval is required by the agreed scope. Delays in instructions, access, feedback or approvals may affect delivery dates.</p>
      <p>You must maintain appropriate administrator ownership and recovery access for your third-party accounts. Unless expressly agreed, Syntrix does not become the owner of your social media, Discord, advertising, ecommerce, email, analytics or AI platform accounts.</p>

      <h2 id="ai-services">4. AI, automation and automated outputs</h2>
      <p>Some services may involve generative AI tools, machine-learning systems, chatbots, automation platforms or third-party APIs. These tools may be used for research, summarisation, drafting, classification, workflow assistance, customer response support, knowledge retrieval or other tasks that are included in the Service Agreement.</p>
      <ul>
        <li><strong>Output limitations:</strong> AI-generated or AI-assisted output may be inaccurate, incomplete, outdated, biased, misleading or similar to output provided to other users. It is not guaranteed to be unique, error-free or suitable for a particular purpose.</li>
        <li><strong>Human review:</strong> AI output must be checked by an appropriately qualified person before it is published, sent to a customer, relied on for an operational decision or used in a consequential context. Automation should include human escalation where the agreed risk requires it.</li>
        <li><strong>Client approval:</strong> You are responsible for approving final business content, customer communications, policies, product claims, offers, pricing and decisions made with the assistance of AI.</li>
        <li><strong>Provider terms:</strong> Third-party AI services are subject to their own terms, privacy notices, technical limits, model behaviour and availability. Syntrix cannot control changes, outages, retention settings or model updates made by those providers.</li>
        <li><strong>Data handling:</strong> Where a service requires content to be processed by a third-party AI provider, the permitted data, provider, purpose and any relevant restrictions should be agreed before the data is submitted. Do not send sensitive, confidential or personal information to an AI tool unless the engagement expressly permits it and you have the necessary rights and notices.</li>
        <li><strong>Excluded uses:</strong> Unless a separate written agreement and suitable controls expressly provide otherwise, Syntrix services are not intended for autonomous decisions about employment, credit, insurance, medical treatment, legal rights, eligibility for essential services, biometric identification or other high-impact decisions.</li>
      </ul>
      <p>Syntrix does not provide legal, medical, financial, tax, investment, employment or other regulated professional advice through AI tools or general business support. You must obtain qualified advice where it is required.</p>

      <h2>5. Fees, invoices and payment</h2>
      <p>Fees, currency, taxes, deposit requirements, invoice dates and payment deadlines are set out in the applicable proposal or Service Agreement. Unless otherwise stated, fees are payable in the currency and by the method shown on the invoice. You are responsible for applicable taxes, duties, bank charges and payment-provider charges that are lawfully payable by you.</p>
      <p>Syntrix may pause work after giving notice if an invoice is overdue, required access is withdrawn or a material client dependency remains unmet. Any resulting schedule changes will be discussed with you. Late-payment charges, where applicable, will not exceed the amount permitted by applicable law and will be disclosed in the relevant Service Agreement or invoice.</p>

      <h2>6. Changes, reviews and cancellation</h2>
      <p>The agreed scope includes only the deliverables and revision rounds stated in the Service Agreement. Requests outside that scope, additional channels, new integrations, extra rounds of revisions or material changes may require a written change order and additional fees.</p>
      <p>Either party may request cancellation or termination in accordance with the notice period in the Service Agreement. If no notice period is stated, either party may terminate an ongoing engagement by giving reasonable written notice. You remain responsible for fees for work performed and approved non-cancellable costs incurred up to the effective termination date. Any prepaid amount for work not performed will be treated as stated in the Service Agreement and applicable law.</p>
      <p>Syntrix may suspend or terminate services where continuing would breach law, create a material security risk, involve misuse of a platform or violate these Terms. Where practical, Syntrix will explain the issue and allow a reasonable opportunity to resolve it.</p>

      <h2>7. Intellectual property and permitted use</h2>
      <p>You retain ownership of materials you provide, including your brand assets, text, images, data, account content and business information. You grant Syntrix a limited, non-exclusive right to use those materials only as needed to perform the agreed services.</p>
      <p>Subject to full payment of all amounts due, any custom deliverable specifically created for you and expressly identified as transferable in the Service Agreement will be assigned or licensed to you as described in that agreement. Syntrix retains ownership of its pre-existing tools, working methods, templates, reusable processes, know-how, generic materials and improvements that are not uniquely created for you. Where such materials are embedded in a deliverable, Syntrix grants you a non-exclusive licence to use them as part of that deliverable for your business purposes.</p>
      <p>Third-party materials, platform assets, fonts, stock items, open-source software and AI-generated outputs may be subject to separate licence terms or restrictions. Syntrix does not promise exclusive rights in AI-generated material unless that exclusivity is separately confirmed in writing and is legally available. You are responsible for checking rights and suitability before commercial publication or registration.</p>

      <h2>8. Confidentiality and access security</h2>
      <p>Each party must use reasonable care to protect the other party's non-public business, technical, personal and commercial information and use it only for the agreed engagement. Confidentiality does not apply to information that is public without breach, already lawfully known, independently developed or lawfully received from another source.</p>
      <p>You should provide only the access necessary for the agreed tasks, use role-based permissions where available, enable multi-factor authentication and revoke access when it is no longer needed. Do not send passwords in an ordinary enquiry form. If credentials or access tokens must be exchanged, the parties should agree a safer method.</p>

      <h2>9. Third-party platforms and integrations</h2>
      <p>Services may depend on Discord, social networks, advertising platforms, cloud applications, ecommerce systems, AI providers, email providers or other third-party services. Those providers may change their features, pricing, access rules, APIs or availability. Their terms and privacy practices apply separately to your use of their services.</p>
      <p>Syntrix is not responsible for a third-party outage, suspension, policy change, account restriction, data loss or service decision outside Syntrix's reasonable control. Syntrix will use reasonable care when configuring agreed integrations but cannot guarantee the ongoing operation of third-party platforms.</p>

      <h2>10. Acceptable use</h2>
      <p>You must not use the website or services to violate law or third-party rights, distribute harmful code, send unlawful spam, impersonate another person, deceive customers, manipulate platform systems, harass community members, infringe intellectual property, unlawfully process personal data or create discriminatory or harmful automated decisions.</p>
      <p>You must not ask Syntrix to create false reviews, fabricate testimonials, make deceptive claims, bypass platform safeguards, scrape data unlawfully, generate non-consensual intimate imagery or produce content intended to facilitate fraud, abuse or security compromise. Syntrix may decline or stop work that raises these concerns.</p>

      <h2>11. Disclaimers and no guaranteed outcomes</h2>
      <p>Syntrix will perform agreed services with reasonable care and skill. Except as expressly stated in a Service Agreement, the website and general service descriptions are provided for information and do not constitute a guarantee of business growth, sales, engagement, customer satisfaction, advertising performance, community size, search ranking, cost savings, AI accuracy or a particular commercial result.</p>
      <p>Business outcomes depend on factors outside Syntrix's control, including client decisions, market conditions, platform algorithms, budgets, customer behaviour and third-party services. You should assess deliverables against your own requirements before using them.</p>

      <h2>12. Limitation of liability</h2>
      <p>Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited, including liability for fraud, wilful misconduct, death or personal injury caused by negligence where applicable, or other non-excludable statutory rights.</p>
      <p>To the maximum extent permitted by applicable law, neither party is liable to the other for indirect, incidental, special, exemplary or consequential loss, loss of anticipated profits, revenue, goodwill, opportunity or data, or business interruption arising out of the engagement.</p>
      <p>To the maximum extent permitted by law, Syntrix's total aggregate liability arising from a particular Service Agreement will not exceed the fees paid or payable to Syntrix under that Service Agreement during the three months immediately before the event giving rise to the claim. This limit does not apply to liability that applicable law does not permit to be limited.</p>

      <h2>13. Indemnity</h2>
      <p>You are responsible for materials, instructions, data and account access supplied by you. To the extent permitted by law, you agree to indemnify Syntrix against third-party claims and reasonable costs arising from your unlawful materials, your breach of third-party rights, your unlawful processing of personal data or your material breach of these Terms, except to the extent the claim was caused by Syntrix's own breach, negligence or misconduct.</p>

      <h2>14. Privacy and data protection</h2>
      <p>Syntrix handles personal information in accordance with the Privacy Policy available on this website. That policy explains the information collected through enquiries, how it is used, the circumstances in which it may be shared, retention and how privacy requests can be made. A Service Agreement may include additional data-processing instructions or safeguards for project work.</p>

      <h2>15. Website content and external links</h2>
      <p>Website content is provided for general information and may be updated or changed without notice. External links are provided for convenience; Syntrix does not control or endorse all third-party content, services or privacy practices. You access third-party websites at your own discretion.</p>

      <h2>16. Governing law and disputes</h2>
      <p>These Terms and any non-contractual obligations arising from them are governed by the laws of Ghana, subject to any mandatory consumer or other protections that apply to you and cannot lawfully be excluded. The parties will first try in good faith to resolve a dispute through written discussion. If it cannot be resolved, the courts of Ghana will have jurisdiction, subject to mandatory rights to bring proceedings elsewhere.</p>

      <h2>17. Changes to these Terms</h2>
      <p>Syntrix may update these Terms to reflect changes in services, technology, business practices or legal requirements. The updated version will be published on this page with a revised effective date. Changes to an existing Service Agreement will be handled under that agreement or by written agreement between the parties.</p>

      <h2>18. General provisions</h2>
      <p>If a provision is found unenforceable, the remaining provisions continue to apply to the extent permitted by law. A failure to enforce a provision is not a waiver of the right to enforce it later. Neither party is responsible for a delay caused by events beyond its reasonable control, provided it takes reasonable steps to reduce the effect of the delay. You may not transfer your rights or obligations under a Service Agreement without Syntrix's written consent, except where applicable law allows otherwise.</p>

      <h2>19. Contact</h2>
      <p>Questions about these Terms or a proposed engagement can be sent to <a href="mailto:hello@syntrixsolutions.com">hello@syntrixsolutions.com</a>.</p>
    </LegalLayout>
  );
}

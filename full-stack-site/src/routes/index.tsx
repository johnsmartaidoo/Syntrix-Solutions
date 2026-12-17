import { createFileRoute } from "@tanstack/react-router";

import { ContactForm } from "@/components/contact-form";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { StructuredData } from "@/components/StructuredData";
import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { scrollScrubScenes, scrollScrubTheme } from "@/scroll-scrub-scenes";

const homeStructuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://syntrix-solutions.higgsfield.app/#organization",
      name: "Syntrix Solutions",
      description: "A remote digital solutions provider supporting businesses with community management, digital marketing support, AI-enabled workflows, virtual assistance and customer experience operations.",
      url: "https://syntrix-solutions.higgsfield.app/",
      logo: "https://syntrix-solutions.higgsfield.app/brand/mark.svg",
      email: "hello@syntrixsolutions.com",
      areaServed: "United States"
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://syntrix-solutions.higgsfield.app/#service",
      name: "Syntrix Solutions",
      description: "Remote community management, digital marketing assistance, AI workflow support, virtual assistance and customer experience services for businesses.",
      url: "https://syntrix-solutions.higgsfield.app/",
      areaServed: "United States",
      provider: { "@id": "https://syntrix-solutions.higgsfield.app/#organization" },
      serviceType: [
        "Community management",
        "Digital marketing support",
        "AI and business automation",
        "Virtual assistance",
        "Customer support and experience"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://syntrix-solutions.higgsfield.app/#website",
      name: "Syntrix Solutions",
      description: "Connecting Technology. Empowering Business.",
      url: "https://syntrix-solutions.higgsfield.app/",
      publisher: { "@id": "https://syntrix-solutions.higgsfield.app/#organization" }
    }
  ]
});

const faqs = [
  {
    question: "What services does Syntrix Solutions provide?",
    answer: "Syntrix supports online communities, social media and digital marketing activities, AI-enabled workflows and business automation, virtual administration, and customer support operations. Services can be engaged individually or combined in a written scope."
  },
  {
    question: "Who does Syntrix Solutions work with?",
    answer: "The service model is designed for small and mid-sized businesses, startups, SaaS teams, e-commerce brands, consultants, creators, online educators and digital communities."
  },
  {
    question: "Where is Syntrix Solutions based?",
    answer: "Syntrix Solutions operates remotely from Ghana and supports clients across the United States. Working hours, time-zone overlap and response windows are agreed for each engagement."
  },
  {
    question: "Does Syntrix use AI to deliver services?",
    answer: "AI tools may support research, drafting, workflow analysis, chatbots and automation when included in the agreed scope. AI outputs are reviewed where appropriate and should be checked by the client before important decisions or publication."
  },
  {
    question: "How are projects priced?",
    answer: "Pricing depends on the work, service hours, access, complexity and delivery schedule. Syntrix provides a written proposal that states the scope, deliverables, fees and payment terms before work begins."
  },
  {
    question: "Does submitting an enquiry start a contract?",
    answer: "No. The enquiry form starts a conversation only. Work begins after both parties agree to a written proposal, service agreement or other written scope."
  }
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Syntrix Solutions | Digital Services, AI & Business Support" },
      { name: "description", content: "Syntrix Solutions helps US businesses strengthen online communities, support digital marketing, organise AI-enabled workflows and improve customer experience through reliable remote services." },
      { property: "og:url", content: "https://syntrix-solutions.higgsfield.app/" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://syntrix-solutions.higgsfield.app/" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="site-home">
      <StructuredData json={homeStructuredData} />
      <SiteHeader />
      <section className="hero-journey" aria-label="Syntrix Solutions introduction">
        <ScrollScrub scenes={scrollScrubScenes} theme={scrollScrubTheme} />
      </section>

      <section className="intro-section">
        <div className="intro-mark"><img src="/brand/mark.svg" alt="Syntrix connected network mark" width="84" height="84" /></div>
        <div className="intro-copy">
          <h2>Good business needs good systems.</h2>
          <p>Syntrix Solutions is a remote digital services partner for businesses that need dependable support across the work happening behind the scenes and the experiences customers see every day.</p>
        </div>
        <div className="intro-aside">
          <span className="blue-rule"></span>
          <p>One partner for community, content, AI-enabled processes and customer operations.</p>
          <a href="#services" className="text-link">Explore services <span aria-hidden="true">↘</span></a>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <p className="section-kicker">What we do</p>
          <h2>Support for the work that keeps business moving.</h2>
          <p>Choose a focused service or combine capabilities into a practical support arrangement shaped around your workload.</p>
        </div>
        <div className="service-list">
          <article className="service-feature">
            <span className="service-index">01 / COMMUNITY</span>
            <div className="service-symbol symbol-community" aria-hidden="true"><span></span><span></span><span></span></div>
            <h3>Community management</h3>
            <p>Build a more organised and welcoming place for members to connect. Support can include Discord setup, channel and role structure, onboarding flows, moderation guidance, engagement routines and community operations.</p>
            <span className="service-meta">Discord setup / Moderation / Member experience</span>
          </article>
          <div className="service-stack">
            <article className="service-row">
              <span className="service-index">02 / VISIBILITY</span>
              <div>
                <h3>Digital marketing support</h3>
                <p>Plan and organise your social presence with content calendars, Canva design support, caption drafting, publishing coordination and audience engagement.</p>
              </div>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </article>
            <article className="service-row">
              <span className="service-index">03 / INTELLIGENCE</span>
              <div>
                <h3>AI and business automation</h3>
                <p>Identify repetitive tasks and configure practical AI-assisted workflows, chatbot experiences, prompt systems and process automations with human oversight.</p>
              </div>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </article>
            <article className="service-row">
              <span className="service-index">04 / OPERATIONS</span>
              <div>
                <h3>Virtual and administrative assistance</h3>
                <p>Keep everyday work organised through research, document preparation, inbox and calendar support, data organisation and administrative coordination.</p>
              </div>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </article>
            <article className="service-row">
              <span className="service-index">05 / EXPERIENCE</span>
              <div>
                <h3>Customer support and experience</h3>
                <p>Improve the way customers receive help through inquiry handling, support workflows, ticket processes, onboarding materials, FAQs and service documentation.</p>
              </div>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </article>
          </div>
        </div>
      </section>

      <section className="audience-section" id="about">
        <div className="audience-copy">
          <h2>Built around real business needs.</h2>
          <p>Different organisations need different kinds of support. Syntrix works remotely with teams that want to organise their digital work, strengthen customer communication and make better use of modern tools.</p>
          <p>Every engagement starts with the current process, the desired outcome and the delivery capacity available. The work is then scoped so responsibilities, timelines and communication are clear.</p>
        </div>
        <div className="audience-list">
          <div><span>01</span><strong>Small and mid-sized businesses</strong></div>
          <div><span>02</span><strong>Startups and SaaS teams</strong></div>
          <div><span>03</span><strong>E-commerce and service brands</strong></div>
          <div><span>04</span><strong>Creators, consultants and educators</strong></div>
          <div><span>05</span><strong>Gaming and online communities</strong></div>
        </div>
      </section>

      <section className="process-section" id="approach">
        <div className="section-heading process-heading">
          <h2>Clear expectations. Thoughtful delivery.</h2>
          <p>A straightforward engagement model keeps priorities aligned from the first conversation through delivery and review.</p>
        </div>
        <div className="process-line">
          <article><span>01</span><h3>Discover</h3><p>Understand your goals, tools, current process and pain points.</p></article>
          <article><span>02</span><h3>Define</h3><p>Agree scope, deliverables, working hours, access and communication.</p></article>
          <article><span>03</span><h3>Deliver</h3><p>Complete the agreed work, share progress and document changes.</p></article>
          <article><span>04</span><h3>Review</h3><p>Gather feedback, assess what is working and agree next priorities.</p></article>
        </div>
      </section>

      <section className="ai-section">
        <div className="ai-orbit" aria-hidden="true"><span></span><span></span><span></span><b>AI</b></div>
        <div className="ai-copy">
          <h2>Technology should make work clearer, not harder.</h2>
          <p>AI and automation are tools within a broader service approach. Syntrix focuses on practical use cases, clear permissions and human review. Outputs are checked against the task, and important decisions remain with the people responsible for the business.</p>
          <a href="/terms#ai-services" className="text-link">Read how AI services work <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="faq-section" id="faq">
        <div className="faq-intro">
          <h2>Before we begin.</h2>
          <p>Some useful details about our remote working model and service engagements.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <p className="section-kicker">Start a conversation</p>
          <h2>Tell us what needs to work better.</h2>
          <p>Share a little about your business and the support you are looking for. We will review your enquiry and follow up using the details you provide.</p>
          <div className="contact-direct">
            <span>Email</span>
            <a href="mailto:hello@syntrixsolutions.com">hello@syntrixsolutions.com</a>
          </div>
          <div className="contact-direct">
            <span>Delivery model</span>
            <strong>Remote support for US clients</strong>
          </div>
        </div>
        <div className="contact-panel">
          <ContactForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

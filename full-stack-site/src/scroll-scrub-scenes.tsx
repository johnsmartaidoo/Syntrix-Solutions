import type { ScrollScrubScene, ScrollScrubTheme } from "@/components/scroll-scrub/scroll-scrub";

export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#2674E8",
  background: "#101D35",
  ink: "#F3F6FA",
  muted: "#CBD5E1",
};

export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    id: "connected-work",
    label: "Connected work",
    poster: "/assets/world/syntrix-hero-poster.jpg",
    mobilePoster: "/assets/world/syntrix-hero-mobile-poster.jpg",
    clip: "/assets/world/syntrix-hero.mp4",
    mobileClip: "/assets/world/syntrix-hero-mobile.mp4",
    title: "Business runs better connected.",
    kicker: "Syntrix Solutions | Digital solutions",
    body: "We connect community, marketing, AI-enabled workflows and business support into practical, dependable digital operations.",
    scroll: 3.4,
    objectPosition: "50% 50%",
    mobileObjectPosition: "50% 50%",
    actions: (
      <div className="hero-actions">
        <a className="hero-primary" href="/#contact">Discuss a project <span aria-hidden="true">↗</span></a>
        <a className="hero-secondary" href="/#services">Explore services <span aria-hidden="true">↓</span></a>
      </div>
    ),
  },
];

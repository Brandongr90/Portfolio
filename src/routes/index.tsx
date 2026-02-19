import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

import { TechArsenal } from "~/components/sections/TechArsenal";
import { WorksGallery } from "~/components/sections/WorksGallery";
import { ServicesSuite } from "~/components/sections/ServicesSuite";
import { StatsCard } from "~/components/sections/StatsCard";
import { HeroCard } from "~/components/sections/HeroCard";
import { ClientsCard } from "~/components/sections/ClientsCard";
import { TestimonialsCard } from "~/components/sections/TestimonialsCard";
import { OnlinePresence } from "~/components/sections/OnlinePresence";
import { WorkflowCard } from "~/components/sections/WorkflowCard";
import { CTACard } from "~/components/sections/CTACard";

// Stat icons
const IconFlag = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
    <line x1="4" y1="22" x2="4" y2="15"/>
  </svg>
);

const IconHeart = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
  </svg>
);

const IconTrophy = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </svg>
);

export default component$(() => {
  return (
    <main class="bento-wrapper">
      <div class="bento-grid">
        {/* Column 1 — Left sidebar */}
        <TechArsenal />
        <WorksGallery />
        <ServicesSuite />

        {/* Stats row */}
        <StatsCard area="stat1" value="12+" label="Projects"      icon={<IconFlag />} />
        <StatsCard area="stat2" value="08+" label="Happy Clients" icon={<IconHeart />} />
        <StatsCard area="stat3" value="03+" label="Year Expertise" icon={<IconTrophy />} />

        {/* Hero (center, large) */}
        <HeroCard />

        {/* Clients (below hero) */}
        <ClientsCard />

        {/* Column 5 — Testimonials + Social */}
        <TestimonialsCard />
        <OnlinePresence />

        {/* Column 6 — Workflow + CTA */}
        <WorkflowCard />
        <CTACard />
      </div>
    </main>
  );
});

export const head: DocumentHead = {
  title: "Portfolio — Full Stack Developer",
  meta: [
    {
      name: "description",
      content: "Personal portfolio showcasing web development projects and expertise.",
    },
  ],
};

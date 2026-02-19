import { component$ } from "@builder.io/qwik";
import { BentoCard } from "../ui/BentoCard";

const IconCrown = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/>
    <path d="M5 20h14"/>
  </svg>
);

const IconMail = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const IconCalendar = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

export const CTACard = component$(() => {
  return (
    <BentoCard area="cta">
      <div class="cta-card">
        <div class="cta-icon-wrapper">
          <IconCrown />
        </div>
        <h2 class="cta-title">Let's Work Together</h2>
        <p class="cta-subtitle">Let's Make Magic Happen Together!</p>
        <div class="cta-actions">
          <a href="mailto:you@email.com" class="cta-btn">
            <IconMail />
            Email Me
          </a>
          <a href="#" class="cta-btn">
            <IconCalendar />
            Schedule a Call
          </a>
        </div>
      </div>
    </BentoCard>
  );
});

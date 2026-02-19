import { component$ } from "@builder.io/qwik";
import { BentoCard } from "../ui/BentoCard";

// SVG icons as inline components
const IconLocation = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const IconGlobe = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

const IconBriefcase = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
  </svg>
);

const IconGraduate = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="m22 10-10-5L2 10l10 5 10-5z"/>
    <path d="M6 12v5c0 2 3 4 6 4s6-2 6-4v-5"/>
  </svg>
);

const IconClock = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const IconDownload = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const IconInstagram = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const IconWhatsapp = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

export const HeroCard = component$(() => {
  return (
    <BentoCard area="hero">
      <div class="hero-card">
        {/* Status bar */}
        <div class="hero-topbar">
          <div class="status-badge">
            <span class="status-dot" />
            Available To Work
          </div>
          <a href="#" class="resume-btn">
            Resume
            <IconDownload />
          </a>
        </div>

        {/* Profile */}
        <div class="hero-profile">
          <div class="hero-avatar">
            👤
          </div>
          <div>
            <h1 class="hero-name">Your Name</h1>
            <p class="hero-role">
              I'm a{" "}
              <span class="hero-role-accent">Full Stack Developer</span>
            </p>
          </div>
        </div>

        <div class="hero-divider" />

        {/* Info tags */}
        <div class="hero-tags">
          <span class="hero-tag">
            <span class="hero-tag-icon"><IconLocation /></span>
            Your City
          </span>
          <span class="hero-tag">
            <span class="hero-tag-icon"><IconGlobe /></span>
            English & Spanish
          </span>
          <span class="hero-tag">
            <span class="hero-tag-icon"><IconBriefcase /></span>
            Web Developer
          </span>
          <span class="hero-tag">
            <span class="hero-tag-icon"><IconGraduate /></span>
            Your University
          </span>
          <span class="hero-tag">
            <span class="hero-tag-icon"><IconClock /></span>
            UTC-6
          </span>
        </div>

        {/* Actions */}
        <div class="hero-actions">
          <a href="#" class="hero-action-btn">
            <IconInstagram />
            DM me (Instagram)
          </a>
          <a href="#" class="hero-action-btn">
            <IconWhatsapp />
            WhatsApp Me
          </a>
        </div>
      </div>
    </BentoCard>
  );
});

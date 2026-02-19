import { component$ } from "@builder.io/qwik";
import { BentoCard } from "../ui/BentoCard";
import { CardHeader } from "../ui/CardHeader";

const IconSmile = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
    <line x1="9" y1="9" x2="9.01" y2="9"/>
    <line x1="15" y1="9" x2="15.01" y2="9"/>
  </svg>
);

const testimonials = [
  {
    name: "Alex Johnson",
    location: "San Francisco, USA",
    date: "12 Jan 2025",
    text: "An exceptional developer who delivered outstanding results. Highly professional and detail-oriented with a great eye for design and UX.",
    initial: "A",
  },
  {
    name: "Maria Garcia",
    location: "Madrid, Spain",
    date: "03 Mar 2025",
    text: "Working with them was a fantastic experience. Delivered ahead of schedule and exceeded every expectation. Would 100% recommend.",
    initial: "M",
  },
  {
    name: "James Lee",
    location: "Tokyo, Japan",
    date: "15 Apr 2025",
    text: "Top-tier technical skills combined with excellent communication. The final product was exactly what we envisioned, and more.",
    initial: "J",
  },
];

export const TestimonialsCard = component$(() => {
  return (
    <BentoCard area="reviews">
      <CardHeader
        label="Testimonials"
        title="Reviews Showcase"
        icon={<IconSmile />}
      />
      <div class="testimonials-list">
        {testimonials.map((t) => (
          <div key={t.name} class="testimonial-card">
            <div class="testimonial-author">
              <div class="testimonial-avatar">{t.initial}</div>
              <div class="testimonial-info">
                <p class="testimonial-name">{t.name}</p>
                <p class="testimonial-location">{t.location}</p>
              </div>
              <span class="testimonial-date">{t.date}</span>
            </div>
            <p class="testimonial-text">{t.text}</p>
          </div>
        ))}
      </div>
    </BentoCard>
  );
});

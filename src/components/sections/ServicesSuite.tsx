import { component$ } from "@builder.io/qwik";
import { BentoCard } from "../ui/BentoCard";
import { CardHeader } from "../ui/CardHeader";

const IconGrid = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="7" height="7" x="3" y="3" rx="1"/>
    <rect width="7" height="7" x="14" y="3" rx="1"/>
    <rect width="7" height="7" x="14" y="14" rx="1"/>
    <rect width="7" height="7" x="3" y="14" rx="1"/>
  </svg>
);

const services = [
  "Web App Development",
  "Mobile App Design",
  "UI / UX Design",
  "API Development",
  "Performance Audit",
  "Tech Consulting",
];

export const ServicesSuite = component$(() => {
  return (
    <BentoCard area="service">
      <CardHeader
        label="Services"
        title="Solutions Suite"
        icon={<IconGrid />}
      />
      <div class="tech-grid" style="margin-top: 12px;">
        {services.map((s) => (
          <div key={s} class="tech-tag" style="font-size: 11.5px;">
            <span>{s}</span>
          </div>
        ))}
      </div>
      <a href="#" class="accent-btn">
        View All Services
      </a>
    </BentoCard>
  );
});

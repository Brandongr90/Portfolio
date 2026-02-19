import { component$ } from "@builder.io/qwik";
import { BentoCard } from "../ui/BentoCard";
import { CardHeader } from "../ui/CardHeader";

const IconLayers = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/>
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/>
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>
  </svg>
);

const techs = [
  { label: "React",      icon: "⚛️" },
  { label: "Angular",    icon: "🅰️" },
  { label: "TypeScript", icon: "📘" },
  { label: "Node.js",    icon: "🟢" },
  { label: "Qwik",       icon: "⚡" },
  { label: "Docker",     icon: "🐳" },
  { label: "Figma",      icon: "🎨" },
  { label: "Next.js",    icon: "▲" },
];

export const TechArsenal = component$(() => {
  return (
    <BentoCard area="tech">
      <CardHeader
        label="My Stacks"
        title="Tech Arsenal"
        icon={<IconLayers />}
      />
      <div class="tech-grid">
        {techs.map((tech) => (
          <div key={tech.label} class="tech-tag">
            <span class="tech-tag-icon">{tech.icon}</span>
            <span>{tech.label}</span>
          </div>
        ))}
      </div>
    </BentoCard>
  );
});

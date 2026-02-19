import { component$ } from "@builder.io/qwik";
import { BentoCard } from "../ui/BentoCard";
import { CardHeader } from "../ui/CardHeader";

const IconFolder = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
  </svg>
);

// Gradient pairs for placeholder project thumbs
const projects = [
  { from: "#4f46e5", to: "#7c3aed" },
  { from: "#0ea5e9", to: "#6366f1" },
  { from: "#ec4899", to: "#8b5cf6" },
];

export const WorksGallery = component$(() => {
  return (
    <BentoCard area="works">
      <CardHeader
        label="Projects"
        title="Works Gallery"
        icon={<IconFolder />}
      />
      <div class="works-grid">
        {projects.map((p, i) => (
          <div
            key={i}
            class="works-thumb"
            style={`background: linear-gradient(135deg, ${p.from}, ${p.to});`}
          />
        ))}
      </div>
      <a href="#" class="accent-btn">
        View Works
      </a>
    </BentoCard>
  );
});

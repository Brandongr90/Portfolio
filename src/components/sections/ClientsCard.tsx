import { component$ } from "@builder.io/qwik";
import { BentoCard } from "../ui/BentoCard";
import { CardHeader } from "../ui/CardHeader";

const IconRocket = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
  </svg>
);

const clients = [
  "TikTok",
  "Spotify",
  "Facebook",
  "YouTube",
  "Instagram",
  "Snapchat",
  "Dribbble",
  "Discord",
];

export const ClientsCard = component$(() => {
  return (
    <BentoCard area="clients">
      <CardHeader
        label="My Clients"
        title="Satisfied Partners"
        icon={<IconRocket />}
      />
      <div class="clients-grid">
        {clients.map((c) => (
          <div key={c} class="client-logo">
            {c}
          </div>
        ))}
      </div>
    </BentoCard>
  );
});

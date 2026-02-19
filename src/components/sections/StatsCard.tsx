import { component$, type JSXOutput } from "@builder.io/qwik";
import { BentoCard } from "../ui/BentoCard";

interface StatsCardProps {
  area: string;
  value: string;
  label: string;
  icon: JSXOutput;
}

export const StatsCard = component$<StatsCardProps>(
  ({ area, value, label, icon }) => {
    return (
      <BentoCard area={area}>
        <div class="stat-card">
          <p class="stat-number">{value}</p>
          <div class="stat-sublabel">
            <span class="stat-sublabel-icon">{icon}</span>
            <span>{label}</span>
          </div>
        </div>
      </BentoCard>
    );
  },
);

import { component$, type JSXOutput } from "@builder.io/qwik";

interface CardHeaderProps {
  label: string;
  title: string;
  icon: JSXOutput;
}

export const CardHeader = component$<CardHeaderProps>(
  ({ label, title, icon }) => {
    return (
      <div>
        <div class="card-label">
          <span class="card-label-icon">{icon}</span>
          <span>{label}</span>
        </div>
        <h2 class="card-title">{title}</h2>
      </div>
    );
  },
);

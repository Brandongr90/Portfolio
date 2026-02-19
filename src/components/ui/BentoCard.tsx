import { component$, Slot } from "@builder.io/qwik";

interface BentoCardProps {
  area: string;
  class?: string;
}

export const BentoCard = component$<BentoCardProps>(
  ({ area, class: extraClass }) => {
    const classes = ["card", `area-${area}`, extraClass]
      .filter(Boolean)
      .join(" ");

    return (
      <div class={classes}>
        <Slot />
      </div>
    );
  },
);

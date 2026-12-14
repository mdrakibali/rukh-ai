import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

const badgeVariants = cva(
  "gap-1.5 px-2.5 py-0.5 leading-snug font-semibold inline-flex w-fit shrink-0 items-center justify-center overflow-hidden rounded-full border text-ui-xs whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-border bg-card text-foreground",
        destructive:
          "border-destructive-border bg-destructive-soft text-destructive",
        neutral: "border-border bg-muted text-muted-foreground",
        success: "border-success-border bg-success-soft text-success",
        warning: "border-warning-border bg-warning-soft text-warning",
        info: "border-info-border bg-info-soft text-info",
        ghost: "border-transparent bg-transparent text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

type BadgeTone = "neutral" | "success" | "warning" | "danger" | "info";

function Badge({
  className,
  variant,
  tone,
  render,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { tone?: BadgeTone }) {
  const resolved =
    tone === "danger" ? "destructive" : (tone ?? variant ?? "neutral");
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          "rukh-badge",
          tone ? `rukh-badge--${tone}` : "",
          badgeVariants({ variant: resolved }),
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "badge", variant: resolved },
  });
}

export { Badge, badgeVariants };
export type { BadgeTone };

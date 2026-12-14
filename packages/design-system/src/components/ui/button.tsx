import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef } from "react";
import { cn } from "../../utils/cn";

const buttonVariants = cva(
  "gap-2 font-semibold [&_svg:not([class*='size-'])]:size-4 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control border border-transparent whitespace-nowrap transition-colors duration-150 outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-55 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover",
        primary:
          "border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover",
        secondary:
          "border-border bg-card text-foreground hover:border-border-strong hover:bg-muted",
        outline:
          "border-border bg-card text-foreground hover:border-border-strong hover:bg-muted",
        ghost:
          "border-transparent bg-transparent text-primary hover:bg-primary-soft",
        destructive:
          "border-destructive-border bg-card text-destructive hover:bg-destructive-soft",
        danger:
          "border-destructive-border bg-card text-destructive hover:bg-destructive-soft",
        link: "border-transparent bg-transparent text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-4 py-2 text-ui-sm",
        sm: "font-bold min-h-[42px] px-[15px] text-ui-xs",
        compact: "min-h-10 px-3.5 py-2 text-[12px]",
        lg: "min-h-11 gap-3 px-4 py-3 w-full justify-between text-ui-sm",
        icon: "size-11 p-0 rounded-full",
        "icon-sm": "size-8 p-0 rounded-control",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonVariant = NonNullable<
  VariantProps<typeof buttonVariants>["variant"]
>;

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & { loading?: boolean };

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant = "default",
    size = "default",
    type = "button",
    loading = false,
    disabled,
    ...props
  },
  ref,
) {
  return (
    <ButtonPrimitive
      ref={ref}
      data-slot="button"
      type={type}
      disabled={Boolean(disabled || loading)}
      aria-busy={loading || undefined}
      className={(state) =>
        cn(
          buttonVariants({ variant, size }),
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});

export { Button, buttonVariants };
export type { ButtonVariant };

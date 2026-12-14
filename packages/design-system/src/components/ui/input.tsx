import { Input as InputPrimitive } from "@base-ui/react/input";
import { forwardRef } from "react";
import { cn } from "../../utils/cn";

const fieldControlClassName =
  "w-full min-w-0 rounded-control border border-input bg-card px-3.5 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive";

const inputClassName = `${fieldControlClassName} h-11 py-2.5 max-[900px]:text-[16px]`;

const Input = forwardRef<HTMLInputElement, InputPrimitive.Props>(function Input(
  { className, type, ...props },
  ref,
) {
  return (
    <InputPrimitive
      ref={ref}
      type={type}
      data-slot="input"
      className={(state) =>
        cn(
          inputClassName,
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
});

export { Input, fieldControlClassName, inputClassName };

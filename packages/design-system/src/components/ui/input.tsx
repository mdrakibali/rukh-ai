import { Input as InputPrimitive } from "@base-ui/react/input";
import { forwardRef } from "react";
import { cn } from "../../utils/cn";

const inputClassName =
  "w-full min-w-0 min-h-[42px] rounded-sm border border-input bg-surface-raised px-3 py-2 text-ui-sm leading-relaxed font-normal text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-55 max-[900px]:text-[16px]";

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

export { Input, inputClassName };

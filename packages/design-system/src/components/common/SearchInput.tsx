import { useId, type ComponentProps } from "react";
import { Search } from "lucide-react";
import { cn } from "../../utils/cn";
import { Input } from "../ui/input";

export function SearchInput({
  id,
  className,
  containerClassName,
  ...props
}: ComponentProps<typeof Input> & { containerClassName?: string }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <label
      htmlFor={inputId}
      className={cn(
        "rukh-documents-search min-h-11 gap-2.5 px-3 flex w-full items-center rounded-control border border-border-strong bg-card text-muted-foreground focus-within:border-primary focus-within:shadow-[0_0_0_3px_var(--rukh-accent-soft)]",
        containerClassName,
      )}
    >
      <Search className="size-4 shrink-0" aria-hidden="true" />
      <Input
        id={inputId}
        className={cn(
          "min-h-10 px-0 border-0 bg-transparent text-[12px] shadow-none focus-visible:ring-0",
          className,
        )}
        {...props}
      />
    </label>
  );
}

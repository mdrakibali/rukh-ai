import { withClassName } from "../../utils/cn";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={withClassName(className, "animate-pulse rounded-md bg-muted")}
      {...props}
    />
  );
}

export { Skeleton };

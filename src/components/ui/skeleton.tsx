import * as React from "react";
import { cn } from "@/components/ui/cn";

export function Skeleton({ className, ...props }: Readonly<React.HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-black/[.06]",
        className
      )}
      {...props}
    />
  );
}



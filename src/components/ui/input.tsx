import * as React from "react";
import { cn } from "@/components/ui/cn";

export const Input = React.forwardRef<HTMLInputElement, Readonly<React.InputHTMLAttributes<HTMLInputElement>>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "flex h-9 w-full rounded-md border border-black/[.08] bg-white px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b8cfe]"
          , className)}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";



import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-9 w-full rounded-lg border border-white/[0.08] bg-[#0b0d14] px-3 py-1 text-xs text-[#eef0f5] transition-colors file:border-0 file:bg-transparent file:text-xs file:font-medium placeholder:text-[#7a8296] focus-visible:outline-none focus-visible:border-white/30 disabled:cursor-not-allowed disabled:opacity-40 font-mono",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };

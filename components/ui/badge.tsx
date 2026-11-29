import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors focus:outline-none",
  {
    variants: {
      variant: {
        default:
          "border-white/[0.08] bg-[#1a1e28] text-[#eef0f5]",
        secondary:
          "border-white/[0.06] bg-[#11141c] text-[#a3a9b8]",
        destructive:
          "border-[#e5484d]/30 bg-[#e5484d]/10 text-[#e5484d]",
        outline:
          "border-white/[0.08] text-[#eef0f5]",
        teal:
          "border-[#00D6B4]/25 bg-[#00D6B4]/10 text-[#00D6B4] font-mono",
        success:
          "border-[#4cc38a]/30 bg-[#4cc38a]/10 text-[#4cc38a]",
        warning:
          "border-[#e5a93c]/30 bg-[#e5a93c]/10 text-[#e5a93c]",
      },
      size: {
        default: "text-xs px-2.5 py-0.5",
        sm: "text-[10px] px-2 py-0.5",
        xs: "text-[9px] px-1.5 py-0.5",
        lg: "text-sm px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

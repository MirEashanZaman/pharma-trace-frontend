"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20 disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        default:
          "bg-[#eef0f5] text-[#07080d] hover:bg-white shadow-none",
        destructive:
          "bg-[#e5484d] text-white hover:bg-[#e5484d]/90 shadow-none",
        outline:
          "border border-white/[0.08] bg-transparent text-[#eef0f5] hover:bg-[#1a1e28]",
        secondary:
          "bg-[#1a1e28] text-[#eef0f5] border border-white/[0.08] hover:bg-[#232734]",
        ghost:
          "text-[#a3a9b8] hover:bg-[#1a1e28] hover:text-[#eef0f5]",
        link:
          "text-[#00D6B4] underline-offset-4 hover:underline",
        accent:
          "bg-[#00D6B4] text-[#07080d] hover:bg-[#00D6B4]/90 font-medium",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-10 rounded-lg px-6 text-sm",
        icon: "h-8 w-8 rounded-lg",
        xs: "h-7 rounded-md px-2 text-[10px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

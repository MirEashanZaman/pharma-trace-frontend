import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border p-3 text-xs [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-3 [&>svg]:top-3",
  {
    variants: {
      variant: {
        default: "bg-[#11141c] border-white/[0.08] text-[#eef0f5] [&>svg]:text-[#00D6B4]",
        destructive:
          "border-[#e5484d]/30 bg-[#e5484d]/10 text-[#eef0f5] font-medium [&>svg]:text-[#e5484d]",
        success:
          "border-[#4cc38a]/30 bg-[#4cc38a]/10 text-[#eef0f5] [&>svg]:text-[#4cc38a]",
        warning:
          "border-[#e5a93c]/30 bg-[#e5a93c]/10 text-[#eef0f5] [&>svg]:text-[#e5a93c]",
        teal:
          "border-[#00D6B4]/30 bg-[#00D6B4]/10 text-[#00D6B4] [&>svg]:text-[#00D6B4]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
));
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("mb-1 font-medium leading-none tracking-tight text-[#eef0f5]", className)}
    {...props}
  />
));
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-xs text-[#a3a9b8] [&_p]:leading-relaxed", className)}
    {...props}
  />
));
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transform hover:scale-105",
  {
    variants: {
      variant: {
        default: "border-transparent bg-gradient-primary text-primary-foreground hover:shadow-glow",
        secondary: "border-transparent bg-gradient-secondary text-secondary-foreground hover:shadow-colored",
        destructive: "border-transparent bg-gradient-to-r from-error to-error-light text-destructive-foreground hover:shadow-colored",
        outline: "text-foreground border-border hover:bg-gradient-primary hover:text-primary-foreground hover:border-transparent",
        success: "border-transparent bg-gradient-success text-white hover:shadow-glow",
        warning: "border-transparent bg-gradient-to-r from-warning to-warning-light text-warning-foreground hover:shadow-colored",
        info: "border-transparent bg-gradient-to-r from-info to-info-light text-info-foreground hover:shadow-colored",
        veg: "border-transparent bg-gradient-to-r from-veg to-veg-light text-white hover:shadow-glow",
        nonveg: "border-transparent bg-gradient-to-r from-non-veg to-non-veg-light text-white hover:shadow-colored",
        spicy: "border-transparent bg-gradient-to-r from-spicy to-spicy-light text-white hover:shadow-colored",
        healthy: "border-transparent bg-gradient-to-r from-healthy to-healthy-light text-white hover:shadow-glow",
        purple: "border-transparent bg-gradient-to-r from-purple to-pink text-white hover:shadow-glow",
        orange: "border-transparent bg-gradient-accent text-white hover:shadow-colored",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

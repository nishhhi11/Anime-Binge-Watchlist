import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-0.5 text-[10px] font-semibold tracking-wide transition-all focus:outline-none",
  {
    variants: {
      variant: {
        default: "border-pink-200/50 bg-pink-100/30 text-pink-700 shadow-sm",
        secondary: "border-purple-200/50 bg-purple-100/30 text-purple-700 shadow-sm",
        destructive: "border-red-200/50 bg-red-100/30 text-red-700 shadow-sm",
        outline: "border-pink-100/60 bg-white/30 text-pink-600 hover:bg-white/50",
        glow: "border-pink-300 bg-pink-100 text-pink-850 shadow-[0_0_10px_rgba(224,90,136,0.1)]",
        sakura: "border-pink-200 bg-pink-100/40 text-pink-700 shadow-sm"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

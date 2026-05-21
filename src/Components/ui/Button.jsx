import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full text-xs font-bold tracking-wide transition-all duration-300 focus:outline-none disabled:pointer-events-none disabled:opacity-40 cursor-pointer active:scale-[0.96] select-none",
  {
    variants: {
      variant: {
        default: "bg-accent text-white hover:bg-accent-hover shadow-[0_4px_14px_rgba(224,90,136,0.2)] hover:shadow-[0_6px_20px_rgba(224,90,136,0.35)] border border-transparent",
        secondary: "bg-pink-50 text-pink-700 hover:bg-pink-100 border border-pink-100 shadow-sm",
        destructive: "bg-red-50 text-red-655 hover:bg-red-100 border border-red-200/60 shadow-sm",
        outline: "border border-pink-200 bg-white/50 text-pink-700 hover:bg-[#fff9fa] shadow-sm",
        cyber: "border border-pink-200 bg-[#fffbfc] text-pink-600 hover:bg-pink-50 shadow-sm",
        ghost: "text-neutral-500 hover:text-pink-700 hover:bg-pink-50/50",
        link: "text-accent hover:underline underline-offset-4"
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-8 px-4 text-[10px]",
        lg: "h-11 px-9",
        icon: "h-8 w-8"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button, buttonVariants };

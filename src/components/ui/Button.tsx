import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, children, disabled, asChild, ...props }, ref) => {
    const base = "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
    const variants = {
      primary:   "bg-brand-primary text-white hover:bg-brand-hover active:scale-[0.98]",
      secondary: "bg-brand-light text-brand-primary hover:bg-purple-100 active:scale-[0.98]",
      outline:   "border border-brand-primary text-brand-primary hover:bg-brand-light active:scale-[0.98]",
      ghost:     "text-brand-primary hover:bg-brand-light active:scale-[0.98]",
      accent:    "bg-brand-accent text-brand-dark hover:bg-amber-400 active:scale-[0.98]",
    };
    const sizes = {
      sm:  "text-sm px-3 py-1.5 gap-1.5",
      md:  "text-sm px-4 py-2.5 gap-2",
      lg:  "text-base px-6 py-3 gap-2",
    };
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
export default Button;

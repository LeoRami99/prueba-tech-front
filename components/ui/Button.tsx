import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ButtonVariant =
  "primary" | "secondary" | "accent" | "ghost" | "on-primary";
export type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  text?: string;
  children?: ReactNode;
  icon?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover border border-primary/80 dark:border-accent/25",
  accent:
    "bg-accent text-accent-foreground hover:bg-accent-hover border border-transparent",
  secondary:
    "bg-surface text-foreground border border-border hover:border-accent hover:bg-surface-muted",
  ghost:
    "bg-transparent text-foreground border border-transparent hover:bg-surface-muted",
  "on-primary":
    "bg-transparent text-primary-foreground border border-primary-foreground/30 hover:border-accent hover:bg-white/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm ",
  md: "h-11 px-5 text-sm ",
  lg: "h-12 px-6 text-base ",
};

export function getButtonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return [
    "inline-flex cursor-pointer items-center justify-center gap-2 font-semibold transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

const Button = ({
  text,
  children,
  icon,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...rest
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={getButtonClasses({ variant, size, className })}
      {...rest}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      {text ?? children}
    </button>
  );
};

export default Button;

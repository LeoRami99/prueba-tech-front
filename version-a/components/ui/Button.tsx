import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "soft"
  | "selected"
  | "accent"
  | "ghost"
  | "link"
  | "icon-outline"
  | "on-primary";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "icon" | "icon-sm" | "inline";

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  text?: string;
  children?: ReactNode;
  icon?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover dark:border dark:border-accent/25",
  secondary:
    "border border-border bg-surface text-foreground hover:border-accent hover:bg-surface-muted",
  soft:
    "border border-primary/25 bg-background text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground dark:border-accent/35 dark:bg-surface-muted dark:text-accent dark:hover:border-accent dark:hover:bg-accent dark:hover:text-accent-foreground",
  selected:
    "border border-accent bg-accent/15 text-primary dark:bg-accent/25 dark:text-foreground",
  accent:
    "bg-accent text-accent-foreground hover:bg-accent-hover",
  ghost:
    "bg-transparent text-foreground/85 hover:bg-background hover:text-primary dark:hover:bg-surface-muted dark:hover:text-accent",
  link:
    "bg-transparent text-primary underline decoration-accent/70 underline-offset-4 hover:text-primary-hover dark:text-accent dark:hover:text-accent-hover",
  "icon-outline":
    "border border-border bg-background text-foreground hover:border-accent hover:text-primary dark:hover:text-accent",
  "on-primary":
    "bg-transparent text-primary-foreground border border-primary-foreground/30 hover:border-accent hover:bg-white/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: "h-9 px-3 text-xs",
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
  icon: "h-9 w-9 p-0",
  "icon-sm": "h-6 w-6 p-0",
  inline: "h-auto p-0 text-sm",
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
  const hasBaseHidden = /(?:^|\s)hidden(?:\s|$)/.test(className);

  return [
    hasBaseHidden
      ? "cursor-pointer items-center justify-center gap-2 font-semibold transition-colors"
      : "inline-flex cursor-pointer items-center justify-center gap-2 font-semibold transition-colors",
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

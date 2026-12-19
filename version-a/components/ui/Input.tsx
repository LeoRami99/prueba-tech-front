import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { PiWarningCircleBold } from "react-icons/pi";

export const FIELD_BASE_CLASSES =
  "w-full rounded-2xl border bg-background/60 text-sm text-foreground transition-all duration-150 placeholder:text-muted/70 focus:bg-surface focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-background/70 dark:focus:bg-surface";

export const FIELD_NORMAL_CLASSES =
  "border-border hover:border-accent/60 focus:border-accent focus:ring-accent/15";

export const FIELD_ERROR_CLASSES =
  "border-red-500/80 bg-red-50/40 focus:border-red-500 focus:ring-red-500/15 dark:border-red-400/70 dark:bg-red-950/20";

export interface InputProps extends ComponentPropsWithoutRef<"input"> {
  label: ReactNode;
  error?: string;
  icon?: ReactNode;
}

const Input = ({
  label,
  id,
  error,
  icon,
  className = "",
  required,
  ...props
}: InputProps) => {
  const errorId = id && error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="flex items-center gap-1 text-sm font-semibold text-foreground"
      >
        <span>{label}</span>
        {required && (
          <span aria-hidden="true" className="text-accent">
            *
          </span>
        )}
      </label>

      <div className="relative">
        {icon && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
              error ? "text-red-500 dark:text-red-400" : "text-muted"
            }`}
          >
            {icon}
          </span>
        )}
        <input
          id={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          {...props}
          className={[
            FIELD_BASE_CLASSES,
            "h-12 px-4",
            icon ? "pl-11" : "",
            error ? FIELD_ERROR_CLASSES : FIELD_NORMAL_CLASSES,
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        />
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
        >
          <PiWarningCircleBold
            className="h-3.5 w-3.5 shrink-0"
            aria-hidden="true"
          />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

export default Input;

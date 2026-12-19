import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { PiWarningCircleBold } from "react-icons/pi";
import {
  FIELD_BASE_CLASSES,
  FIELD_ERROR_CLASSES,
  FIELD_NORMAL_CLASSES,
} from "@/components/ui/Input";

export interface TextareaProps extends ComponentPropsWithoutRef<"textarea"> {
  label: ReactNode;
  error?: string;
  hint?: ReactNode;
}

const Textarea = ({
  label,
  id,
  error,
  hint,
  className = "",
  required,
  rows = 4,
  ...props
}: TextareaProps) => {
  const errorId = id && error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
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
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </div>

      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        {...props}
        className={[
          FIELD_BASE_CLASSES,
          "min-h-32 resize-y px-4 py-3 leading-relaxed",
          error ? FIELD_ERROR_CLASSES : FIELD_NORMAL_CLASSES,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      />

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

export default Textarea;

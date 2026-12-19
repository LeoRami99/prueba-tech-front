"use client";

import { useState } from "react";
import {
  PiCheckCircleBold,
  PiEnvelopeSimpleBold,
  PiPaperPlaneTiltBold,
  PiUserBold,
} from "react-icons/pi";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import {
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/features/contact/validation";

const INITIAL_VALUES: ContactValues = {
  name: "",
  email: "",
  message: "",
};

const Form = () => {
  const [formData, setFormData] = useState<ContactValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleFieldChange = (field: keyof ContactValues, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (submitSuccess) {
      setSubmitSuccess(false);
    }

    if (hasSubmittedOnce || errors[field]) {
      const nextErrors = validateContact(updated);
      setErrors((prev) => ({
        ...prev,
        [field]: nextErrors[field],
      }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmittedOnce(true);

    const validationErrors = validateContact(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitSuccess(false);
      return;
    }

    setSubmitSuccess(true);
    setFormData(INITIAL_VALUES);
    setHasSubmittedOnce(false);
  };

  const trimmedMessageLen = formData.message.trim().length;

  return (
    <div className="mt-8">
      {submitSuccess ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl bg-background/80 p-6 sm:p-7 dark:bg-surface-muted/60"
        >
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <PiCheckCircleBold className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-foreground">
                Messaggio inviato con successo
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Grazie per averci scritto. Il nostro team di supporto
                scientifico e commerciale ti risponderà al più presto
                all&apos;indirizzo indicato.
              </p>
              <button
                type="button"
                onClick={() => setSubmitSuccess(false)}
                className="mt-5 inline-flex cursor-pointer items-center text-sm font-semibold text-primary underline decoration-accent underline-offset-4 transition-colors hover:text-primary-hover dark:text-accent dark:hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Invia un altro messaggio
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              label="Nome e cognome"
              placeholder="Es. Dott.ssa Giulia Moretti"
              icon={<PiUserBold className="h-4.5 w-4.5" />}
              value={formData.name}
              error={errors.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
            />

            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              label="Email professionale"
              placeholder="nome@studio.it"
              icon={<PiEnvelopeSimpleBold className="h-4.5 w-4.5" />}
              value={formData.email}
              error={errors.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
            />
          </div>

          <Textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            label="Messaggio"
            placeholder="Indica il test psicologico, il corso di formazione o il supporto di cui hai bisogno..."
            hint={
              <span
                className={`tabular-nums font-medium ${
                  trimmedMessageLen >= 10
                    ? "text-primary dark:text-accent"
                    : "text-muted"
                }`}
              >
                {trimmedMessageLen} / 10 min.
              </span>
            }
            value={formData.message}
            error={errors.message}
            onChange={(e) => handleFieldChange("message", e.target.value)}
          />

          <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-muted">
              I campi contrassegnati con <span className="text-accent">*</span>{" "}
              sono obbligatori.
            </p>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              icon={<PiPaperPlaneTiltBold className="h-4.5 w-4.5" aria-hidden="true" />}
              className="w-full rounded-full sm:w-auto sm:px-8"
            >
              Invia messaggio
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Form;

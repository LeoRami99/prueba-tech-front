export type ContactValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Il nome deve contenere almeno 2 caratteri.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Inserisci un indirizzo email valido.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Il messaggio deve contenere almeno 10 caratteri.';
  }

  return errors;
}

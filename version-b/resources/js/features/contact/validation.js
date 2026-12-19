/**
 * Validación del formulario de contacto idéntica a Versione A (features/contact/validation.ts).
 */
GiuntiApp.validateContact = function validateContact(values) {
  const errors = {};
  const name = $.trim(values.name || "");
  const email = $.trim(values.email || "");
  const message = $.trim(values.message || "");

  if (name.length < 2) {
    errors.name = "Il nome deve contenere almeno 2 caratteri.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Inserisci un indirizzo email valido.";
  }

  if (message.length < 10) {
    errors.message = "Il messaggio deve contenere almeno 10 caratteri.";
  }

  return errors;
};

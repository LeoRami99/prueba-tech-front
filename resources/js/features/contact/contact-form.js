GiuntiApp.initContactForm = function initContactForm() {
  const $form = $("[data-contact-form]");
  const $success = $("[data-contact-success]");
  if (!$form.length) return;

  const $counter = $form.find("[data-message-counter]");
  const fieldNames = ["name", "email", "message"];

  let hasSubmittedOnce = false;
  let currentErrors = {};

  function getFormValues() {
    return {
      name: String($form.find('[name="name"]').val() || ""),
      email: String($form.find('[name="email"]').val() || ""),
      message: String($form.find('[name="message"]').val() || ""),
    };
  }

  function updateMessageCounter(messageVal) {
    const trimmedLen = $.trim(messageVal || "").length;
    $counter
      .text(trimmedLen + " / 10 min.")
      .toggleClass("contact-form__counter--ready", trimmedLen >= 10);
  }

  function renderFieldError(fieldName, errorMessage) {
    const $field = $form.find('[data-field="' + fieldName + '"]');
    const $input = $field.find("[data-field-input]");
    const $icon = $field.find("[data-field-icon]");
    const $error = $field.find("[data-field-error]");
    const $errorText = $field.find("[data-field-error-text]");
    const errorId = $input.attr("data-error-id");

    if (errorMessage) {
      $input
        .addClass("field__input--error")
        .attr("aria-invalid", "true")
        .attr("aria-describedby", errorId);
      $icon.addClass("field__icon--error");
      $errorText.text(errorMessage);
      $error.prop("hidden", false);
    } else {
      $input
        .removeClass("field__input--error")
        .removeAttr("aria-invalid")
        .removeAttr("aria-describedby");
      $icon.removeClass("field__icon--error");
      $errorText.text("");
      $error.prop("hidden", true);
    }
  }

  function renderAllErrors(errors) {
    fieldNames.forEach(function (field) {
      renderFieldError(field, errors[field] || "");
    });
  }

  $form.on("input", "[data-field-input]", function () {
    const $input = $(this);
    const fieldName = String($input.attr("name") || "");
    const values = getFormValues();

    if (fieldName === "message") {
      updateMessageCounter(values.message);
    }

    if (hasSubmittedOnce || currentErrors[fieldName]) {
      const nextErrors = GiuntiApp.validateContact(values);
      currentErrors[fieldName] = nextErrors[fieldName] || "";
      renderFieldError(fieldName, currentErrors[fieldName]);
    }
  });

  $form.on("submit", function (event) {
    event.preventDefault();
    hasSubmittedOnce = true;

    const values = getFormValues();
    const validationErrors = GiuntiApp.validateContact(values);
    currentErrors = validationErrors;
    renderAllErrors(validationErrors);

    const invalidField = fieldNames.find(function (field) {
      return Boolean(validationErrors[field]);
    });

    if (invalidField) {
      $form.find('[name="' + invalidField + '"]').trigger("focus");
      return;
    }

    // Envío exitoso (client-side simulado según especificación)
    $form.get(0).reset();
    hasSubmittedOnce = false;
    currentErrors = {};
    renderAllErrors({});
    updateMessageCounter("");

    $form.prop("hidden", true);
    $success.prop("hidden", false);
  });

  $success.on("click", "[data-contact-reset]", function () {
    $success.prop("hidden", true);
    $form.prop("hidden", false);
    $form.find('[name="name"]').trigger("focus");
  });
};

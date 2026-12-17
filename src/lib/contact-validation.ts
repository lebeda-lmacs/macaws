// Shared browser validation only; neither contact form sends or stores details.
export function validateContactForm(form: HTMLFormElement): boolean {
  for (const name of ["name", "subject", "message"]) {
    const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
    field.setCustomValidity(field.value.trim() ? "" : "Please complete this field.");
  }

  const phone = form.elements.namedItem("phone") as HTMLInputElement;
  const digits = phone.value.replace(/\D/g, "");
  const validPhone = /^[+\d\s().-]+$/.test(phone.value) && digits.length >= 7 && digits.length <= 15;
  phone.setCustomValidity(validPhone ? "" : "Please enter a valid phone number with 7 to 15 digits.");

  return form.reportValidity();
}

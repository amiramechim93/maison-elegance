export function initForm() {
  const form = document.querySelector("#formulaire");
  const status = document.querySelector("#form-status");
  if (!form || !status) return;

  const fields = [...form.querySelectorAll("input, textarea")];
  const labels = new Map(fields.map((field) => [field.id, form.querySelector(`label[for="${field.id}"]`)?.textContent.trim() || "Ce champ"]));

  fields.forEach((field) => {
    const error = form.querySelector(`#${field.id}-error`);
    if (!error) return;
    field.setAttribute("aria-describedby", error.id);
    field.addEventListener("input", () => {
      field.setCustomValidity("");
      error.hidden = true;
      field.removeAttribute("aria-invalid");
    });
  });

  form.noValidate = true;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    let firstInvalid = null;
    fields.forEach((field) => {
      const error = form.querySelector(`#${field.id}-error`);
      field.setCustomValidity("");
      if (field.required && !field.value.trim()) field.setCustomValidity("Veuillez renseigner ce champ.");
      let message = "";
      if (field.validity.valueMissing || (field.required && !field.value.trim())) {
        message = `Erreur : ${labels.get(field.id)} est obligatoire.`;
      } else if (field.validity.typeMismatch && field.type === "email") {
        message = "Erreur : saisissez une adresse email au format nom@exemple.fr.";
      } else if (!field.validity.valid) {
        message = `Erreur : vérifiez le format de ${labels.get(field.id).toLocaleLowerCase("fr")}.`;
      }
      if (message) {
        field.setAttribute("aria-invalid", "true");
        if (error) {
          error.textContent = message;
          error.hidden = false;
        }
        if (!firstInvalid) firstInvalid = field;
      } else {
        field.removeAttribute("aria-invalid");
        if (error) error.hidden = true;
      }
    });
    const formIsValid = form.checkValidity();
    if (firstInvalid || !formIsValid) {
      firstInvalid.focus();
      status.textContent = "Le formulaire contient des erreurs. Corrigez le premier champ indiqué.";
      return;
    }
    status.textContent = "Simulation réussie : les champs sont valides. Aucun message n’a été envoyé ni enregistré.";
    form.reset();
  });
}

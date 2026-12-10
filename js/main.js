import { initMenu } from "./menu.js";
import { initTheme } from "./theme.js";
import { initCatalogue } from "./catalogue.js";
import { initForm } from "./form.js";

document.documentElement.classList.add("has-js");

initMenu();
initTheme();
initCatalogue();
initForm();

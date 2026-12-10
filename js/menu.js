export function initMenu() {
  const button = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".site-nav");
  if (!button || !menu) return;

  const desktop = window.matchMedia("(min-width: 48rem)");
  button.hidden = false;

  function closeMenu(returnFocus = false) {
    button.setAttribute("aria-expanded", "false");
    menu.hidden = !desktop.matches;
    if (returnFocus) button.focus();
  }

  function syncLayout() {
    button.setAttribute("aria-expanded", "false");
    button.hidden = desktop.matches;
    menu.hidden = !desktop.matches;
  }

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    menu.hidden = isOpen;
    if (!isOpen) menu.querySelector("a")?.focus();
    else button.focus();
  });

  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !desktop.matches) {
      closeMenu(true);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !desktop.matches && button.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });

  if (desktop.addEventListener) desktop.addEventListener("change", syncLayout);
  else desktop.addListener(syncLayout);
  syncLayout();
}

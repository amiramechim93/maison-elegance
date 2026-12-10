export function initTheme() {
  const button = document.querySelector(".theme-toggle");
  if (!button) return;

  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("maison-elegance-theme");
  } catch {
    // Le thème automatique reste disponible si le stockage est bloqué.
  }

  function applyTheme(theme) {
    if (theme) root.dataset.theme = theme;
    else delete root.dataset.theme;
    const darkIsActive = (theme || (systemTheme.matches ? "dark" : "light")) === "dark";
    button.textContent = darkIsActive ? "Activer le thème clair" : "Activer le thème sombre";
    button.setAttribute("aria-pressed", String(darkIsActive));
  }

  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : null);
  button.hidden = false;
  button.addEventListener("click", () => {
    const isDark = root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;
    const nextTheme = isDark ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem("maison-elegance-theme", nextTheme);
    } catch {
      // Le choix agit jusqu'au prochain chargement si le stockage est bloqué.
    }
  });
  const updateFromSystem = (event) => {
    if (!root.dataset.theme) applyTheme(event.matches ? "dark" : "light");
  };
  if (systemTheme.addEventListener) systemTheme.addEventListener("change", updateFromSystem);
  else systemTheme.addListener(updateFromSystem);
}

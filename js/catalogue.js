export function initCatalogue() {
  const controls = document.querySelector(".catalogue-controls");
  const search = document.querySelector("#catalogue-search");
  const category = document.querySelector("#catalogue-category");
  const reset = document.querySelector("#catalogue-reset");
  const resultCount = document.querySelector("#catalogue-count");
  const emptyMessage = document.querySelector(".catalogue-empty");
  const products = [...document.querySelectorAll(".catalogue-products .product-card")];
  if (!controls || !search || !category || !reset || !resultCount || !emptyMessage || !products.length) return;

  function updateProducts() {
    const term = search.value.trim().toLocaleLowerCase("fr");
    const selectedCategory = category.value;
    let visibleCount = 0;
    products.forEach((product) => {
      const name = product.querySelector(".product-card__title")?.textContent.toLocaleLowerCase("fr") || "";
      const matchesName = name.includes(term);
      const matchesCategory = selectedCategory === "all" || product.dataset.category === selectedCategory;
      product.hidden = !(matchesName && matchesCategory);
      if (!product.hidden) visibleCount += 1;
    });
    document.querySelectorAll(".catalogue-products").forEach((group) => {
      group.hidden = !group.querySelector(".product-card:not([hidden])");
    });
    resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "produit affiché" : "produits affichés"}`;
    emptyMessage.hidden = visibleCount > 0;
  }

  controls.hidden = false;
  controls.addEventListener("submit", (event) => event.preventDefault());
  search.addEventListener("input", updateProducts);
  category.addEventListener("change", updateProducts);
  reset.addEventListener("click", () => {
    search.value = "";
    category.value = "all";
    updateProducts();
    search.focus();
  });
  updateProducts();
}

document.addEventListener("DOMContentLoaded", () => {
  document.title = BRAND.name + " | منوی دیجیتال";
  document.querySelectorAll("[data-brand]").forEach(el => { el.textContent = BRAND[el.dataset.brand]; });
  initMenu();
  initSearch();
  initTheme();
});

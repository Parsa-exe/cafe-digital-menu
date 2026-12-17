/* هدر مشترک: منوی همبرگری، حالت اسکرول و شمارنده‌های علاقه‌مندی/سبد */
function updateHeaderCounts() {
  const f = typeof favs !== "undefined" ? favs.size : 0;
  const c = typeof cartCount === "function" ? cartCount() : 0;
  document.querySelectorAll("[data-fav-count]").forEach(el => { el.textContent = fmtN(f); });
  document.querySelectorAll(".fav-badge").forEach(el => { el.hidden = f === 0; });
  document.querySelectorAll("[data-cart-count]").forEach(el => { el.textContent = fmtN(c); });
  document.querySelectorAll(".cart-badge").forEach(el => { el.hidden = c === 0; });
}
function initHeader() {
  const top = $(".top"), btn = $("#nav-toggle"), nav = $("#site-nav");
  const setNav = open => {
    nav.classList.toggle("open", open);
    top.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "بستن منو" : "باز کردن منو");
  };
  const onScroll = () => top.classList.toggle("scrolled", window.scrollY > 12);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  btn.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setNav(false); btn.focus(); }
  });
  document.addEventListener("click", e => {
    if (nav.classList.contains("open") && !e.target.closest(".top")) setNav(false);
  });
  matchMedia("(min-width:900px)").addEventListener("change", () => setNav(false));
  window.addEventListener("storage", e => {
    if (e.key === FAV_KEY) { loadFavs(); }
    if (e.key === CART_KEY) { loadCart(); }
    updateHeaderCounts();
  });
  updateHeaderCounts();
}

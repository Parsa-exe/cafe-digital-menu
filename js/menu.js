const state = { cat: "all", q: "", flags: new Set(), sort: "default" };
const hasDiscount = p => ownDiscount(p) || offerProductIds().has(p.id);

/* ---------- اجزای مشترک کارت‌ها ---------- */
function badgeList(p) {
  const b = [];
  if (p.bestseller) b.push("پرفروش");
  if (p.popular) b.push("محبوب");
  if (p.isNew) b.push("جدید");
  if (p.badge && !b.includes(p.badge)) b.push(p.badge);
  if (ownDiscount(p)) b.push("تخفیف");
  return b;
}
const badgeHTML = (p, max = 9) => badgeList(p).slice(0, max).map(t => `<span class="badge">${t}</span>`).join("");

const priceHTML = p => ownDiscount(p)
  ? `<span class="price-wrap"><s class="price-old">${fmt(p.price)}</s><span class="price">${fmt(finalPrice(p))}</span></span>`
  : `<span class="price">${fmt(p.price)}</span>`;

const HEART = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.5s-8-4.9-8-11A4.6 4.6 0 0 1 12 6.8 4.6 4.6 0 0 1 20 9.5c0 6.1-8 11-8 11z"/></svg>';
const favLabel = on => on ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها";
/* دکمه قلب: نسخه آیکونی (aria-pressed) یا نسخه متنی در مودال */
function favBtn(p, withLabel) {
  const on = isFav(p.id);
  return withLabel
    ? `<button class="btn ghost fav fav-wide" type="button" data-fav="${p.id}" data-fav-text="1" aria-pressed="${on}">${HEART}<span>${favLabel(on)}</span></button>`
    : `<button class="fav" type="button" data-fav="${p.id}" aria-pressed="${on}" aria-label="علاقه‌مندی: ${p.name}">${HEART}</button>`;
}
const stockHTML = p => isAvail(p)
  ? '<span class="stock in">موجود</span>' : '<span class="stock out">ناموجود</span>';

/* ---------- کارت‌ها ---------- */
function card(p) {
  return `<article class="card${isAvail(p) ? "" : " is-off"}" data-open="${p.id}">
    <div class="card-media">${img(p, 240, true)}<span class="badges">${badgeHTML(p, 2)}</span>${favBtn(p)}${isAvail(p) ? "" : '<span class="off-tag">ناموجود</span>'}</div>
    <div class="card-body">
      <h3 class="card-title">${p.name}</h3>
      <p class="card-en" dir="ltr" lang="en">${p.en}</p>
      <p class="card-desc">${p.description}</p>
      <div class="card-foot">${priceHTML(p)}<button class="btn-sm" type="button" data-open="${p.id}">مشاهده جزئیات</button></div>
    </div></article>`;
}
function fcard(p) {
  return `<article class="fcard${isAvail(p) ? "" : " is-off"}" data-open="${p.id}">
    <div class="fmedia">${img(p, 320, true)}<span class="badges">${badgeHTML(p, 1)}</span>${favBtn(p)}
    <div class="finfo"><button class="flink" type="button" data-open="${p.id}">${p.name}</button>
    <span class="card-en" dir="ltr" lang="en">${p.en}</span>${priceHTML(p)}</div></div></article>`;
}

/* ---------- رندر بخش‌ها ---------- */
function renderTabs() {
  $("#tabs").innerHTML = [{ id: "all", name: "همه" }, ...CATEGORIES].map(c =>
    `<button class="tab" role="tab" type="button" data-cat="${c.id}" aria-selected="${c.id === state.cat}">${c.name}</button>`).join("");
}
const filtersActive = () => state.cat !== "all" || state.q.trim() !== "" || state.flags.size > 0 || state.sort !== "default";

function renderGrid() {
  const grid = $("#grid");
  const list = sortProducts(filterProducts(state), state.sort);
  grid.innerHTML = list.map(card).join("");
  grid.classList.remove("swap"); void grid.offsetWidth; grid.classList.add("swap");
  $("#empty").hidden = list.length > 0;
  const onlyFavs = state.flags.has("favorites") && favs.size === 0;
  $("#empty-title").textContent = onlyFavs ? "هنوز محصولی را به علاقه‌مندی‌ها اضافه نکرده‌اید" : "نتیجه‌ای پیدا نشد";
  $("#empty-text").textContent = onlyFavs ? "با لمس قلب روی هر محصول، آن را اینجا ذخیره کنید." : "عبارت دیگری را امتحان کنید یا فیلترها را پاک کنید.";
  const q = state.q.trim();
  $("#status").textContent = `${fmtN(list.length)} محصول` + (q ? ` برای «${q}»` : "");
  document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t.dataset.cat === state.cat));
  document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", state.flags.has(c.dataset.flag)));
  $("#clear-filters").disabled = !filtersActive();
}
function renderFeatured() {
  $("#featured").innerHTML = PRODUCTS.filter(p => p.bestseller || p.popular).map(fcard).join("");
}
function renderFavs() {
  const list = PRODUCTS.filter(p => isFav(p.id));
  $("#fav-grid").innerHTML = list.map(card).join("");
  $("#fav-empty").hidden = list.length > 0;
}
/* همگام‌سازی همه قلب‌ها و شمارنده‌ها بدون رندر دوباره کل صفحه */
function syncFavUI() {
  document.querySelectorAll("[data-fav]").forEach(b => {
    const on = isFav(b.dataset.fav);
    b.setAttribute("aria-pressed", on);
    if (b.dataset.favText) b.querySelector("span").textContent = favLabel(on);
  });
  updateHeaderCounts();
  renderFavs();
  if (state.flags.has("favorites")) renderGrid();
}

/* ---------- مودال جزئیات ---------- */
function openModal(id) {
  const p = byId(id), m = $("#modal");
  m.innerHTML = `<div class="m-wrap"><button class="icon-btn m-close" type="button" aria-label="بستن" data-close>✕</button>
    ${img(p, 600, false)}
    <div class="m-body"><p class="m-cat">${catName(p.category)}</p>
    <h3 id="md-title">${p.name}</h3><p class="card-en" dir="ltr" lang="en">${p.en}</p>
    <div class="badges inline">${badgeHTML(p)}</div>
    <p>${p.description}</p><h4>ترکیبات</h4>
    <ul class="chips">${p.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
    <div class="m-foot">${priceHTML(p).replace('class="price"', 'class="price big"')}${stockHTML(p)}</div>
    <div class="m-actions">${isAvail(p)
      ? `<button class="btn gold" type="button" data-cart-add="${p.id}" aria-live="polite">افزودن به سبد</button>`
      : '<button class="btn" type="button" disabled>ناموجود</button>'}${favBtn(p, true)}</div></div></div>`;
  document.body.style.overflow = "hidden";
  m.showModal();
}

/* ---------- راه‌اندازی ---------- */
function resetFilters() {
  state.cat = "all"; state.q = ""; state.sort = "default"; state.flags.clear();
  $("#q").value = ""; $("#sort").value = "default";
  renderGrid();
}
function initMenu() {
  /* دیپ‌لینک: menu.html?cat=hot&open=cold-3#menu */
  const qs = new URLSearchParams(location.search);
  if (qs.has("cat") && (qs.get("cat") === "all" || CATEGORIES.some(c => c.id === qs.get("cat")))) state.cat = qs.get("cat");
  renderTabs(); renderGrid(); renderFeatured(); renderOffers(); syncFavUI();

  $("#tabs").addEventListener("click", e => {
    const t = e.target.closest(".tab"); if (!t) return;
    state.cat = t.dataset.cat; renderGrid();
    t.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  });
  $("#chips").addEventListener("click", e => {
    const c = e.target.closest(".chip"); if (!c) return;
    const f = c.dataset.flag;
    state.flags.has(f) ? state.flags.delete(f) : state.flags.add(f);
    renderGrid();
  });
  $("#sort").addEventListener("change", e => { state.sort = e.target.value; renderGrid(); });
  $("#clear-filters").addEventListener("click", resetFilters);
  $("#clear").addEventListener("click", () => { resetFilters(); $("#q").focus(); });

  /* یک شنونده برای همه کارت‌ها: اول قلب، بعد باز کردن جزئیات */
  document.addEventListener("click", e => {
    const f = e.target.closest("[data-fav]");
    if (f) { toggleFav(f.dataset.fav); syncFavUI(); return; }
    if (e.target.closest("dialog")) return;
    const o = e.target.closest("[data-open]");
    if (o) openModal(o.dataset.open);
  });
  window.addEventListener("storage", e => { if (e.key === FAV_KEY) { loadFavs(); syncFavUI(); } });

  const m = $("#modal");
  m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-close]")) m.close(); });
  m.addEventListener("close", () => { document.body.style.overflow = ""; });

  const openId = qs.get("open");
  if (location.hash || qs.has("cat") || openId) {
    const target = document.getElementById(location.hash.slice(1) || "menu");
    if (target) target.scrollIntoView({ behavior: "auto" });
  }
  if (openId && byId(openId)) openModal(openId);
}

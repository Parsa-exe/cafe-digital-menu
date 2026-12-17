/* سبد انتخاب‌ها (سمت کاربر، localStorage). ثبت آنلاین سفارش و پرداخت وجود ندارد. */
const CART_KEY = "luno-cart";
const CART_MAX = 20;
let cart = {};

function loadCart() {
  cart = {};
  try {
    const o = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    if (o && typeof o === "object") Object.entries(o).forEach(([id, q]) => {
      const p = byId(id), n = Math.floor(Number(q));
      if (p && isAvail(p) && n > 0) cart[id] = Math.min(n, CART_MAX);
    });
  } catch (e) { /* داده خراب: سبد خالی */ }
}
function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* فقط در همین نشست */ } }
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartTotal = () => Object.entries(cart).reduce((s, [id, q]) => s + finalPrice(byId(id)) * q, 0);

function cartSet(id, q) {
  q = Math.max(0, Math.min(CART_MAX, q));
  if (q === 0) delete cart[id]; else cart[id] = q;
  saveCart(); updateHeaderCounts();
  if ($("#cart-dialog") && $("#cart-dialog").open) renderCart();
}
function cartAdd(id) {
  const p = byId(id);
  if (!p || !isAvail(p)) return false;
  cartSet(id, (cart[id] || 0) + 1);
  return true;
}

function cartRow(id) {
  const p = byId(id), q = cart[id];
  return `<li class="c-row"><img src="${p.image || art(p)}" data-id="${p.id}" alt="" width="64" height="64">
    <div><p class="c-name">${p.name}</p><p class="c-unit">${fmt(finalPrice(p))}</p>
    <div class="c-qty" role="group" aria-label="تعداد ${p.name}"><button type="button" data-cart-act="inc" data-id="${id}" aria-label="افزایش تعداد">+</button><output aria-live="polite">${fmtN(q)}</output><button type="button" data-cart-act="dec" data-id="${id}" aria-label="کاهش تعداد">−</button></div></div>
    <div class="c-side"><strong class="price">${fmt(finalPrice(p) * q)}</strong><button class="c-del" type="button" data-cart-act="del" data-id="${id}">حذف</button></div></li>`;
}
function renderCart() {
  const d = $("#cart-dialog"), ids = Object.keys(cart);
  d.innerHTML = `<div class="c-wrap"><div class="c-head"><h2 id="cart-title">سبد انتخاب‌ها</h2>
    <button class="icon-btn" type="button" data-cart-close aria-label="بستن">✕</button></div>` + (ids.length
    ? `<ul class="c-list">${ids.map(cartRow).join("")}</ul>
       <div class="c-foot"><div class="c-total"><span>جمع کل</span><strong class="price big">${fmt(cartTotal())}</strong></div>
       <p class="c-note">ثبت آنلاین سفارش فعال نیست؛ از این فهرست برای جمع‌بندی انتخاب‌هایتان استفاده کنید.</p>
       <button class="btn ghost small" type="button" data-cart-act="clear">خالی کردن سبد</button></div>`
    : `<div class="empty"><p><strong>سبد انتخاب‌ها خالی است</strong></p><p>از صفحه جزئیات هر محصول، آن را به سبد اضافه کنید.</p>
       <a class="btn" href="menu.html#menu">مشاهده منو</a></div>`) + "</div>";
}
function openCart() {
  let d = $("#cart-dialog");
  if (!d) {
    d = document.createElement("dialog");
    d.id = "cart-dialog"; d.setAttribute("aria-labelledby", "cart-title");
    document.body.appendChild(d);
    d.addEventListener("close", () => { document.body.style.overflow = ""; });
    d.addEventListener("click", e => {
      if (e.target === d || e.target.closest("[data-cart-close]")) { d.close(); return; }
      const b = e.target.closest("[data-cart-act]"); if (!b) return;
      const id = b.dataset.id, act = b.dataset.cartAct;
      if (act === "inc") cartSet(id, (cart[id] || 0) + 1);
      else if (act === "dec") cartSet(id, (cart[id] || 0) - 1);
      else if (act === "del") cartSet(id, 0);
      else if (act === "clear") { cart = {}; saveCart(); updateHeaderCounts(); renderCart(); }
      const again = id && d.querySelector(`[data-cart-act="${act}"][data-id="${id}"]`);
      if (again) again.focus();
    });
  }
  renderCart();
  document.body.style.overflow = "hidden";
  d.showModal();
}
function initCart() {
  loadCart();
  document.addEventListener("click", e => {
    if (e.target.closest("[data-cart-open]")) { openCart(); return; }
    const a = e.target.closest("[data-cart-add]");
    if (a && cartAdd(a.dataset.cartAdd)) {
      const old = a.textContent;
      a.textContent = "به سبد اضافه شد ✓"; a.classList.add("done");
      setTimeout(() => { a.textContent = old; a.classList.remove("done"); }, 1400);
    }
  });
}

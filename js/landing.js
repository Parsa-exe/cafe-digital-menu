/* صفحه اصلی: شمارنده دسته‌ها، پیشنهاد ویژه، تماس و انیمیشن ورود */
function renderCounts() {
  document.querySelectorAll("[data-count-cat]").forEach(el => {
    const n = PRODUCTS.filter(p => p.category === el.dataset.countCat).length;
    el.textContent = n ? `${fmtN(n)} محصول` : "";
  });
}

/* پیشنهاد ویژه امروز: اطلاعات مستقیم از محصول واقعی در products.js */
function renderSpecial() {
  const p = byId(TODAY_SPECIAL_ID), sec = $("#special-section");
  if (!p || !isAvail(p)) { sec.hidden = true; return; }
  const price = ownDiscount(p)
    ? `<s class="price-old">${fmt(p.price)}</s> <strong class="sp-price">${fmt(finalPrice(p))}</strong>`
    : `<strong class="sp-price">${fmt(p.price)}</strong>`;
  $("#special").innerHTML = `
    <div class="sp-media reveal"><img src="${p.image || art(p)}" data-id="${p.id}" width="640" height="800" alt="${p.name}" loading="lazy"></div>
    <div class="sp-body reveal" style="--d:.12s">
      <p class="eyebrow" dir="ltr" lang="en">Today's Pick</p>
      <h2 id="sp-title">پیشنهاد ویژه امروز</h2>
      <span class="orn" aria-hidden="true"></span>
      <h3 class="sp-name">${p.name}</h3>
      <p class="sp-en" dir="ltr" lang="en">${p.en}</p>
      <p class="sp-desc">${p.description}</p>
      <ul class="chips">${p.ingredients.slice(0, 4).map(i => `<li>${i}</li>`).join("")}</ul>
      <p class="sp-row">${price}</p>
      <a class="btn gold" href="menu.html?open=${encodeURIComponent(p.id)}#menu">مشاهده در منو <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></a>
    </div>`;
  sec.hidden = false;
}

/* تماس: فقط اطلاعات واقعی پرشده در config.js */
function renderContact() {
  const rows = [];
  if (CONTACT.phone) rows.push(["تلفن", `<a href="tel:${CONTACT.phone.replace(/[^\d+]/g, "")}" dir="ltr">${CONTACT.phone}</a>`]);
  if (CONTACT.address) rows.push(["آدرس", CONTACT.map ? `<a href="${CONTACT.map}" rel="noopener">${CONTACT.address}</a>` : CONTACT.address]);
  if (CONTACT.hours) rows.push(["ساعت کاری", CONTACT.hours]);
  if (CONTACT.instagram) rows.push(["اینستاگرام", `<a href="${CONTACT.instagram}" rel="noopener" dir="ltr">${CONTACT.instagram.replace(/^https?:\/\/(www\.)?/, "")}</a>`]);
  $("#contact-list").innerHTML = rows.length
    ? rows.map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join("")
    : `<li class="contact-empty"><strong>اطلاعات تماس به‌زودی اضافه می‌شود.</strong><span>تا آن زمان می‌توانید منوی کامل را ببینید.</span><a class="btn ghost" href="menu.html#menu">مشاهده منو</a></li>`;
}

/* ظاهر شدن تدریجی بخش‌ها هنگام اسکرول */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: .12 });
  els.forEach(e => io.observe(e));
}

document.addEventListener("DOMContentLoaded", () => {
  initCart();
  initHeader();
  initTheme();
  renderCounts();
  renderSpecial();
  renderContact();
  initReveal();
});

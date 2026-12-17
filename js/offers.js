/* پیشنهادهای ترکیبی کافه.
   items: شناسه محصولات از products.js | price: قیمت نهایی پیشنهاد (تومان).
   قیمت‌های این فایل نمونه‌اند و باید توسط کافه تأیید شوند؛ مجموع قیمت عادی و میزان صرفه‌جویی خودکار از قیمت محصولات محاسبه می‌شود.
   اگر price بیشتر یا مساوی مجموع قیمت محصولات باشد، تخفیف و صرفه‌جویی نمایش داده نمی‌شود. */
const OFFERS = [
  { id: "offer-1", name: "ست لاته و کیک شکلاتی", description: "لاته گرم کنار یک تکه کیک شکلاتی نرم؛ مناسب یک وقفه شیرین.", items: ["hot-4", "cake-1"], price: 205000 },
  { id: "offer-2", name: "ست آیس لاته و تیرامیسو", description: "آیس لاته خنک همراه با تیرامیسو با طعم قهوه و کاکائو.", items: ["cold-2", "cake-2"], price: 235000 },
  { id: "offer-3", name: "ست شیک شکلات و کیک شکلاتی", description: "برای دوستداران شکلات: شیک غلیظ و کیک شکلاتی.", items: ["shake-2", "cake-1"], price: 235000 }
];

/* محاسبه خودکار قیمت‌ها: خروجی null یعنی پیشنهاد معتبر نیست (محصولی پیدا نشد) */
function offerInfo(o) {
  const products = o.items.map(id => PRODUCTS.find(p => p.id === id));
  if (products.some(p => !p)) { console.warn("پیشنهاد نامعتبر:", o.id); return null; }
  const total = products.reduce((s, p) => s + p.price, 0);
  const save = total - o.price;
  return {
    products, total, save,
    hasDiscount: save > 0,
    percent: save > 0 ? Math.round(save / total * 100) : 0,
    available: products.every(p => p.available !== false)
  };
}

/* محصولاتی که در یک پیشنهاد تخفیف‌دار حضور دارند (برای فیلتر «تخفیف‌دار») */
function offerProductIds() {
  const ids = new Set();
  OFFERS.forEach(o => { const i = offerInfo(o); if (i && i.hasDiscount) o.items.forEach(id => ids.add(id)); });
  return ids;
}

function renderOffers() {
  const html = OFFERS.map(o => {
    const i = offerInfo(o); if (!i) return "";
    const imgs = i.products.map(p => img(p, 160, true)).join('<span class="plus" aria-hidden="true">+</span>');
    const items = i.products.map(p =>
      `<li><button type="button" class="link-btn" data-open="${p.id}">${p.name}</button><span class="muted">${fmt(p.price)}</span></li>`).join("");
    const prices = i.hasDiscount
      ? `<div class="o-row"><span>مجموع قیمت عادی</span><s class="price-old">${fmt(i.total)}</s></div>
         <div class="o-row final"><span>قیمت پیشنهاد</span><strong class="price">${fmt(o.price)}</strong></div>
         <p class="save">صرفه‌جویی شما: ${fmt(i.save)}</p>`
      : `<div class="o-row final"><span>قیمت پیشنهاد</span><strong class="price">${fmt(o.price)}</strong></div>`;
    return `<article class="offer${i.available ? "" : " is-off"}">
      <div class="offer-media">${imgs}${i.hasDiscount ? `<span class="badge sale">${fmtN(i.percent)}٪ تخفیف</span>` : ""}</div>
      <div class="offer-body"><h3>${o.name}</h3><p class="card-desc">${o.description}</p>
      <ul class="offer-items">${items}</ul>
      <div class="offer-prices">${prices}</div>
      ${i.available ? "" : '<p class="stock out">این پیشنهاد موقتاً ناموجود است</p>'}</div></article>`;
  }).join("");
  $("#offers").innerHTML = html;
  $("#offers-section").hidden = !html;
}

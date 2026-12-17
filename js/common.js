/* توابع و داده‌های مشترک همه صفحه‌ها */
const $ = s => document.querySelector(s);
const fmtN = n => n.toLocaleString("fa-IR");
const fmt = n => fmtN(n) + " تومان";
const catName = id => CATEGORIES.find(c => c.id === id).name;
const byId = id => PRODUCTS.find(p => p.id === id);
const HUE = { hot: 22, cold: 30, shake: 26, juice: 38, smoothie: 14, cake: 18 };

/* وضعیت و قیمت محصول */
const isAvail = p => p.available !== false;
const finalPrice = p => (p.discountPrice && p.discountPrice < p.price) ? p.discountPrice : p.price;
const ownDiscount = p => finalPrice(p) < p.price;

/* تصویر: اگر مسیر خالی یا خراب باشد، تصویر گرافیکی پیش‌فرض */
function art(p) {
  const h = HUE[p.category];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${h},45%,72%)'/><stop offset='1' stop-color='hsl(${h},40%,36%)'/></linearGradient></defs><rect width='120' height='120' fill='url(#g)'/><path d='M36 52h40v18a20 20 0 0 1-40 0z' fill='#fff8ee' opacity='.92'/><path d='M76 56h6a8 8 0 0 1 0 16h-6' fill='none' stroke='#fff8ee' stroke-width='5' opacity='.92'/><path d='M50 42c-4-6 4-8 0-14M62 42c-4-6 4-8 0-14' fill='none' stroke='#fff8ee' stroke-width='3' stroke-linecap='round' opacity='.8'/></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
function img(p, size, lazy) {
  return `<img src="${p.image || art(p)}" data-id="${p.id}" alt="${p.name}" width="${size}" height="${size}"${lazy ? ' loading="lazy"' : ""}>`;
}
document.addEventListener("error", e => {
  const t = e.target;
  if (t.tagName === "IMG" && t.dataset.id && !t.dataset.fb) { t.dataset.fb = 1; t.src = art(byId(t.dataset.id)); }
}, true);

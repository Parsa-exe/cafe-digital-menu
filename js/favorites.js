/* علاقه‌مندی‌ها: ذخیره‌سازی در localStorage (فقط شناسه محصولات) */
const FAV_KEY = "cafe-favorites";
const favs = new Set();

function loadFavs() {
  favs.clear();
  try {
    const arr = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
    if (Array.isArray(arr)) arr.forEach(id => { if (PRODUCTS.some(p => p.id === id)) favs.add(id); });
  } catch (e) { /* حالت خصوصی یا داده خراب: با لیست خالی ادامه می‌دهیم */ }
}
function saveFavs() {
  try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch (e) { /* ذخیره نشد؛ فقط در همین نشست می‌ماند */ }
}
const isFav = id => favs.has(id);
function toggleFav(id) {
  if (favs.has(id)) favs.delete(id); else favs.add(id);
  saveFavs();
  return favs.has(id);
}
loadFavs();

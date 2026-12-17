/* نرمال‌سازی متن فارسی، تطبیق جست‌وجو، فیلتر و مرتب‌سازی */
function normalize(s) {
  return String(s || "").toLowerCase()
    .replace(/[يى]/g, "ی").replace(/[كک]/g, "ک").replace(/ۀ|ة/g, "ه")
    .replace(/[ً-ٟـ]/g, "")
    .replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776)
    .replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632)
    .replace(/‌/g, " ").replace(/\s+/g, " ").trim();
}
/* جست‌وجو در نام فارسی و انگلیسی، توضیحات، ترکیبات، نام دسته و قیمت */
function matches(p, q) {
  const hay = normalize([p.name, p.en, p.description, p.ingredients.join(" "), catName(p.category), p.price].join(" "));
  return q.split(" ").every(w => hay.includes(w));
}

/* فیلترهای فعال با هم ترکیب می‌شوند (AND) */
const FLAG_TESTS = {
  bestseller: p => !!p.bestseller,
  popular: p => !!p.popular,
  discount: p => hasDiscount(p),
  available: p => isAvail(p),
  favorites: p => isFav(p.id)
};
function filterProducts(st) {
  const q = normalize(st.q), flags = [...st.flags];
  return PRODUCTS.filter(p =>
    (st.cat === "all" || p.category === st.cat) &&
    (!q || matches(p, q)) &&
    flags.every(f => FLAG_TESTS[f](p)));
}
const SORTS = {
  default: null,
  cheap: (a, b) => finalPrice(a) - finalPrice(b),
  pricey: (a, b) => finalPrice(b) - finalPrice(a),
  name: (a, b) => a.name.localeCompare(b.name, "fa")
};
function sortProducts(list, mode) {
  return SORTS[mode] ? [...list].sort(SORTS[mode]) : list;
}

function initSearch() {
  const input = document.getElementById("q"); let t;
  input.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { state.q = input.value; renderGrid(); }, 120);
  });
}

/* نرمال‌سازی متن فارسی و تطبیق جست‌وجو */
function normalize(s) {
  return String(s || "").toLowerCase()
    .replace(/[يى]/g, "ی").replace(/[كک]/g, "ک").replace(/ۀ|ة/g, "ه")
    .replace(/[\u064B-\u065F\u0640]/g, "")
    .replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776)
    .replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632)
    .replace(/\u200c/g, " ").replace(/\s+/g, " ").trim();
}
function matches(p, q) {
  const hay = normalize([p.name, p.en, p.description, p.ingredients.join(" ")].join(" "));
  return q.split(" ").every(w => hay.includes(w));
}

function initSearch() {
  const input = document.getElementById("q"); let t;
  input.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { state.q = input.value; renderGrid(); }, 120);
  });
  document.getElementById("clear").addEventListener("click", () => {
    input.value = ""; state.q = ""; renderGrid(); input.focus();
  });
}

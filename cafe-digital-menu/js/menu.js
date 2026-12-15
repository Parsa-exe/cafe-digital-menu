const state = { cat: CATEGORIES[0].id, q: "" };
const $ = s => document.querySelector(s);
const fmt = n => n.toLocaleString("fa-IR") + " تومان";
const catName = id => CATEGORIES.find(c => c.id === id).name;
const byId = id => PRODUCTS.find(p => p.id === id);
const HUE = { hot: 22, cold: 30, shake: 26, juice: 38, smoothie: 14, cake: 18 };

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

const badge = p => p.badge ? `<span class="badge">${p.badge}</span>` : "";
function card(p) {
  return `<button class="card" type="button" data-id="${p.id}" aria-haspopup="dialog">
    ${img(p, 104, true)}
    <span class="card-body"><span class="card-title">${p.name}${badge(p)}</span>
    <span class="card-en" dir="ltr" lang="en">${p.en}</span><span class="card-desc">${p.description}</span><span class="price">${fmt(p.price)}</span></span></button>`;
}

function renderTabs() {
  $("#tabs").innerHTML = CATEGORIES.map(c =>
    `<button class="tab" role="tab" type="button" data-cat="${c.id}" aria-selected="${c.id === state.cat && !state.q}">${c.name}</button>`).join("");
}
function renderGrid() {
  const grid = $("#grid"), q = normalize(state.q);
  const list = q ? PRODUCTS.filter(p => matches(p, q)) : PRODUCTS.filter(p => p.category === state.cat);
  grid.innerHTML = list.map(card).join("");
  grid.classList.remove("swap"); void grid.offsetWidth; grid.classList.add("swap");
  $("#empty").hidden = list.length > 0;
  $("#status").textContent = q ? `${list.length.toLocaleString("fa-IR")} نتیجه برای «${state.q.trim()}»` : "";
  document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t.dataset.cat === state.cat && !q));
}
function renderFeatured() {
  $("#featured").innerHTML = PRODUCTS.filter(p => p.bestseller).map(p =>
    `<button class="fcard" type="button" data-id="${p.id}" aria-haspopup="dialog">${img(p, 160, true)}
     <span class="card-title">${p.name}${badge(p)}</span><span class="card-en" dir="ltr" lang="en">${p.en}</span><span class="price">${fmt(p.price)}</span></button>`).join("");
}

function openModal(id) {
  const p = byId(id), m = $("#modal");
  m.innerHTML = `<div class="m-wrap"><button class="icon-btn m-close" type="button" aria-label="بستن" data-close>✕</button>
    ${img(p, 600, false)}
    <div class="m-body"><p class="m-cat">${catName(p.category)}</p><h3 id="md-title">${p.name}${badge(p)}</h3><p class="card-en" dir="ltr" lang="en">${p.en}</p>
    <p>${p.description}</p><h4>ترکیبات</h4>
    <ul class="chips">${p.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
    <p class="price big">${fmt(p.price)}</p></div></div>`;
  document.body.style.overflow = "hidden";
  m.showModal();
}

function initMenu() {
  renderTabs(); renderGrid(); renderFeatured();
  $("#tabs").addEventListener("click", e => {
    const t = e.target.closest(".tab"); if (!t) return;
    state.cat = t.dataset.cat; state.q = ""; $("#q").value = "";
    renderGrid();
    t.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  });
  ["#grid", "#featured"].forEach(s => $(s).addEventListener("click", e => {
    const c = e.target.closest("[data-id]"); if (c) openModal(c.dataset.id);
  }));
  const m = $("#modal");
  m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-close]")) m.close(); });
  m.addEventListener("close", () => { document.body.style.overflow = ""; });
}

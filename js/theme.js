const ICONS = { dark: "M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z", light: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" };
function initTheme() {
  const root = document.documentElement, btn = document.getElementById("theme-btn"), icon = document.getElementById("theme-icon");
  const paint = () => {
    const dark = root.dataset.theme === "dark";
    icon.setAttribute("d", dark ? ICONS.light : ICONS.dark);
    btn.setAttribute("aria-label", dark ? "تغییر به تم روشن" : "تغییر به تم تاریک");
    document.querySelector('meta[name="theme-color"]').content = dark ? "#17110d" : "#f6efe4";
  };
  btn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    paint();
  });
  paint();
}

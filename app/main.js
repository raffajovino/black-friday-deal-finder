import { deals, discountOf, money } from "./data.js";
import { renderHome, renderDeals, renderDeal, renderChecker, renderCategories, renderAbout, verdictFor, esc } from "./views.js";

const app = document.getElementById("app");

function ticker() {
  const top = [...deals].sort((a, b) => discountOf(b) - discountOf(a)).slice(0, 5);
  document.getElementById("ticker").textContent =
    "🔥 " + top.map((d) => `${d.title} — ${money(d.price)} (${discountOf(d)}% off at ${d.store})`).join("   •   ");
}

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query || "");
  return { path: path || "", params };
}

function setActiveNav(path) {
  const map = { "": "home", deals: "deals", checker: "checker", categories: "categories", about: "about" };
  const key = path.startsWith("deal/") ? "deals" : map[path] || "home";
  document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === key));
}

function route() {
  const { path, params } = parseHash();
  setActiveNav(path);
  if (path === "" ) { app.innerHTML = renderHome(); }
  else if (path === "deals") {
    const state = {
      q: params.get("q") || "",
      cat: params.get("cat") || "All",
      store: params.get("store") || "All",
      minPct: params.get("minPct") || "0",
      sort: params.get("sort") || "pct",
    };
    app.innerHTML = renderDeals(state);
    wireDeals(state);
  }
  else if (path.startsWith("deal/")) { app.innerHTML = renderDeal(path.slice(5)); }
  else if (path === "checker") { app.innerHTML = renderChecker(); wireChecker(); runChecker(); }
  else if (path === "categories") { app.innerHTML = renderCategories(); }
  else if (path === "about") { app.innerHTML = renderAbout(); }
  else { app.innerHTML = renderHome(); }
  window.scrollTo(0, 0);
}

function pushDeals(state) {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.cat && state.cat !== "All") p.set("cat", state.cat);
  if (state.store && state.store !== "All") p.set("store", state.store);
  if (state.minPct && state.minPct !== "0") p.set("minPct", state.minPct);
  if (state.sort && state.sort !== "pct") p.set("sort", state.sort);
  const qs = p.toString();
  location.hash = "#/deals" + (qs ? "?" + qs : "");
}

function wireDeals(state) {
  const q = document.getElementById("q");
  const store = document.getElementById("store");
  const minPct = document.getElementById("minPct");
  const sort = document.getElementById("sort");
  let t = null;
  q.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => { state.q = q.value; pushDeals(state); }, 350);
  });
  store.addEventListener("change", () => { state.store = store.value; pushDeals(state); });
  minPct.addEventListener("change", () => { state.minPct = minPct.value; pushDeals(state); });
  sort.addEventListener("change", () => { state.sort = sort.value; pushDeals(state); });
  document.querySelectorAll("[data-cat]").forEach((chip) => {
    chip.addEventListener("click", () => { state.cat = chip.dataset.cat; pushDeals(state); });
  });
}

function runChecker() {
  const sale = parseFloat(document.getElementById("salePrice").value);
  const was = parseFloat(document.getElementById("wasPrice").value);
  const out = document.getElementById("checkerOut");
  if (!out) return;
  if (!(was > 0) || isNaN(sale) || isNaN(was)) {
    out.innerHTML = `<h2 style="font-size:18px">Verdict</h2><p class="verdict-note">Enter two valid prices — sale price and usual price.</p>`;
    return;
  }
  if (sale >= was) {
    out.innerHTML = `<h2 style="font-size:18px">Verdict</h2>
      <div class="verdict-big bad">NOT A DEAL</div>
      <p>The "sale" price (${money(sale)}) is not below the usual price (${money(was)}). That is full price with a red tag.</p>`;
    return;
  }
  const v = verdictFor(sale, was);
  out.innerHTML = `<h2 style="font-size:18px">Verdict</h2>
    <div class="verdict-big ${esc(v.cls)}">${esc(v.label)}</div>
    <p><span class="big-num">${v.pct}% off</span> <span style="font-size:18px">— you save ${money(v.save)}</span></p>
    <p>${esc(v.text)}</p>
    <p class="verdict-note">Sale ${money(sale)} vs usual ${money(was)}, checked by you just now.</p>`;
}

function wireChecker() {
  document.getElementById("checkBtn").addEventListener("click", runChecker);
  ["salePrice", "wasPrice"].forEach((id) => {
    document.getElementById(id).addEventListener("keydown", (e) => { if (e.key === "Enter") runChecker(); });
  });
}

ticker();
window.addEventListener("hashchange", route);
route();

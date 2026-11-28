import { deals, CATEGORIES, CHECKED_LABEL, discountOf, savingsOf, money } from "./data.js";

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function verdictBadge(d) {
  const cls = d.verdict === "TRUE DEAL" ? "true" : d.verdict === "GOOD" ? "good" : "weak";
  return `<span class="badge ${cls}">${esc(d.verdict)}</span>`;
}

export function dealCard(d) {
  const pct = discountOf(d);
  return `<article class="card">
    <div>${verdictBadge(d)} <span class="meta">· ${pct}% off</span></div>
    <h3><a href="#/deal/${esc(d.id)}">${esc(d.title)}</a></h3>
    <div class="meta">${esc(d.store)} · ${esc(d.category)}</div>
    <div class="price-row"><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="save">save ${money(savingsOf(d))}</span></div>
    <p class="verdict-note">${esc(d.source)}</p>
    <a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
  </article>`;
}

function stats() {
  const trueDeals = deals.filter((d) => d.verdict === "TRUE DEAL").length;
  const totalSave = deals.reduce((a, d) => a + savingsOf(d), 0);
  const avgPct = Math.round(deals.reduce((a, d) => a + discountOf(d), 0) / deals.length);
  const best = [...deals].sort((a, b) => discountOf(b) - discountOf(a))[0];
  return { trueDeals, totalSave, avgPct, best };
}

export function renderHome() {
  const s = stats();
  const top = [...deals].filter((d) => d.verdict === "TRUE DEAL").sort((a, b) => savingsOf(b) - savingsOf(a)).slice(0, 6);
  const cats = CATEGORIES.map((c) => {
    const list = deals.filter((d) => d.category === c);
    const best = [...list].sort((a, b) => discountOf(b) - discountOf(a))[0];
    return `<a class="cat-card" href="#/deals?cat=${encodeURIComponent(c)}"><b>${esc(c)}</b><span>${list.length} deals · best ${discountOf(best)}% off — ${esc(best.title)}</span></a>`;
  }).join("");
  return `<section class="hero">
    <h1>Real Black Friday deals. <em>Checked, not hyped.</em></h1>
    <p class="lede">Every deal below was read from a live retailer listing on ${esc(CHECKED_LABEL)}. Each one carries a verdict — TRUE DEAL, GOOD or WEAK — so you can tell a real price cut from a fake "was" price.</p>
  </section>
  <section class="stats" aria-label="Deal statistics">
    <div class="stat"><b>${deals.length}</b><span>verified deals</span></div>
    <div class="stat"><b>${s.trueDeals}</b><span>TRUE DEALs</span></div>
    <div class="stat"><b>${s.avgPct}%</b><span>average discount</span></div>
    <div class="stat"><b>${money(s.totalSave)}</b><span>total savings if you bought one of each</span></div>
  </section>
  <div class="section-head"><h2>Biggest savings — TRUE DEALs</h2><a href="#/deals">Browse all ${deals.length} deals →</a></div>
  <div class="grid">${top.map(dealCard).join("")}</div>
  <div class="section-head"><h2>Shop by category</h2><a href="#/categories">All categories →</a></div>
  <div class="cat-grid">${cats}</div>
  <section class="method">
    <h2>Is it really a deal?</h2>
    <p><strong>TRUE DEAL</strong> — at least 40% off, or the lowest price the listing has ever shown. <strong>GOOD</strong> — a solid 20–39% cut off a verified usual price. <strong>WEAK</strong> — under 20% off, or a "was" price we could not trust. Use the <a href="#/checker">Deal Checker</a> to test any price you find elsewhere.</p>
    <p>Deepest cut on the board: <strong>${esc(s.best.title)}</strong> — ${discountOf(s.best)}% off at ${esc(s.best.store)} (${money(s.best.price)}, was ${money(s.best.was)}).</p>
  </section>`;
}

export function renderDeals(state) {
  const q = (state.q || "").toLowerCase();
  const cat = state.cat || "All";
  const store = state.store || "All";
  const minPct = Number(state.minPct || 0);
  const sort = state.sort || "pct";
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  let list = deals.filter((d) => {
    if (cat !== "All" && d.category !== cat) return false;
    if (store !== "All" && d.store !== store) return false;
    if (discountOf(d) < minPct) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (sort === "pct") list.sort((a, b) => discountOf(b) - discountOf(a));
  else if (sort === "save") list.sort((a, b) => savingsOf(b) - savingsOf(a));
  else if (sort === "low") list.sort((a, b) => a.price - b.price);
  else if (sort === "high") list.sort((a, b) => b.price - a.price);
  const chips = ["All", ...CATEGORIES].map((c) =>
    `<button class="chip" data-cat="${esc(c)}" aria-pressed="${cat === c}">${esc(c)}</button>`).join("");
  const storeOpts = ["All", ...stores].map((s) =>
    `<option value="${esc(s)}" ${store === s ? "selected" : ""}>${esc(s)}</option>`).join("");
  const pctOpts = [0, 20, 30, 40, 50].map((p) =>
    `<option value="${p}" ${minPct === p ? "selected" : ""}>${p === 0 ? "Any discount" : p + "% off or more"}</option>`).join("");
  const sortOpts = [["pct", "Biggest % off"], ["save", "Biggest $ saving"], ["low", "Lowest price"], ["high", "Highest price"]]
    .map(([v, l]) => `<option value="${v}" ${sort === v ? "selected" : ""}>${l}</option>`).join("");
  return `<section class="hero"><h1>Browse all ${deals.length} deals</h1>
    <p class="lede">Prices checked ${esc(CHECKED_LABEL)}. Use search, category, store and discount filters — or sort by what matters to you.</p></section>
  <section class="controls" aria-label="Deal filters">
    <div class="controls-row">
      <input type="search" id="q" placeholder="Search deals — try “lego”, “sony”, “mixer”…" value="${esc(state.q || "")}" aria-label="Search deals">
      <select id="store" aria-label="Filter by store">${storeOpts}</select>
      <select id="minPct" aria-label="Minimum discount">${pctOpts}</select>
      <select id="sort" aria-label="Sort deals">${sortOpts}</select>
    </div>
    <div class="controls-row">${chips}</div>
    <div class="controls-row"><span class="result-count" id="count">${list.length} deal${list.length === 1 ? "" : "s"} found</span></div>
  </section>
  <div class="grid" id="dealGrid">${list.length ? list.map(dealCard).join("") : `<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>`}</div>`;
}

export function renderDeal(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) return `<section class="hero"><h1>Deal not found</h1><p class="lede">That deal is not on the board. <a href="#/deals">Browse all deals →</a></p></section>`;
  const pct = discountOf(d);
  const others = deals.filter((x) => x.category === d.category && x.id !== d.id)
    .sort((a, b) => discountOf(b) - discountOf(a)).slice(0, 3);
  return `<section class="hero"><h1>${esc(d.title)}</h1>
    <p class="lede">${esc(d.store)} · ${esc(d.category)} · price checked ${esc(CHECKED_LABEL)}</p></section>
  <div class="detail">
    <div class="panel">
      <div>${verdictBadge(d)} <span class="meta">· ${pct}% off</span></div>
      <p><span class="big-num">${money(d.price)}</span> <span class="was" style="font-size:20px">${money(d.was)}</span></p>
      <p>You save <strong>${money(savingsOf(d))}</strong> (${pct}%).</p>
      <p class="verdict-note">Why this verdict: ${esc(d.source)}.</p>
      <a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
      <p style="margin-top:14px"><a href="#/checker">Check another price with the Deal Checker →</a></p>
    </div>
    <div class="panel">
      <h2 style="font-size:18px">Deal facts</h2>
      <dl class="kv">
        <dt>Store</dt><dd>${esc(d.store)}</dd>
        <dt>Category</dt><dd>${esc(d.category)}</dd>
        <dt>Sale price</dt><dd>${money(d.price)}</dd>
        <dt>Usual price</dt><dd>${money(d.was)}</dd>
        <dt>Discount</dt><dd>${pct}% (${money(savingsOf(d))} off)</dd>
        <dt>Checked</dt><dd>${esc(CHECKED_LABEL)}</dd>
        <dt>Source</dt><dd>${esc(d.source)}</dd>
      </dl>
      <p class="verdict-note">Prices move during Black Friday — confirm the price at the store before you pay.</p>
    </div>
  </div>
  <div class="section-head"><h2>More in ${esc(d.category)}</h2><a href="#/deals?cat=${encodeURIComponent(d.category)}">All ${esc(d.category)} deals →</a></div>
  <div class="grid">${others.map(dealCard).join("")}</div>`;
}

export function verdictFor(sale, was) {
  if (!(was > 0) || !(sale >= 0) || sale >= was) return null;
  const pct = Math.round((1 - sale / was) * 100);
  const save = +(was - sale).toFixed(2);
  if (pct >= 40) return { pct, save, label: "TRUE DEAL", cls: "true", text: `A ${pct}% cut — this is the kind of drop Black Friday is for. If the "was" price is the real usual price, buy it.` };
  if (pct >= 20) return { pct, save, label: "GOOD", cls: "good", text: `A solid ${pct}% off. Worth it if you wanted the item anyway — not a once-a-year price.` };
  if (pct >= 10) return { pct, save, label: "WEAK", cls: "weak", text: `Only ${pct}% off. Check the price history first — many "deals" this small are just the normal price with a red tag.` };
  return { pct, save, label: "NOT A DEAL", cls: "bad", text: `Only ${pct}% off — that is barely a discount. Walk away unless you need it today.` };
}

export function renderChecker() {
  return `<section class="hero"><h1>Deal Checker</h1>
    <p class="lede">Paste any sale price and the usual price — the checker tells you the discount, the saving, and whether it is really a deal.</p></section>
  <div class="checker">
    <div class="panel">
      <h2 style="font-size:18px">Check a price</h2>
      <label for="salePrice">Sale price ($)</label>
      <input type="number" id="salePrice" min="0" step="0.01" placeholder="e.g. 149" value="149">
      <label for="wasPrice">Usual / list price ($)</label>
      <input type="number" id="wasPrice" min="0" step="0.01" placeholder="e.g. 249" value="249">
      <p><button class="btn" id="checkBtn" style="margin-top:14px">Check this deal</button></p>
      <p class="verdict-note">Try the board's best cut: sale $800, usual $2,500 — or a trap: sale $178, usual $199.</p>
    </div>
    <div class="panel" id="checkerOut" aria-live="polite">
      <h2 style="font-size:18px">Verdict</h2>
      <p class="verdict-note">Enter two prices and press "Check this deal".</p>
    </div>
  </div>
  <section class="method">
    <h2>How the verdict works</h2>
    <ul>
      <li><strong>TRUE DEAL (40%+ off)</strong> — the drop is big enough that even a slightly inflated "was" price still leaves a real saving.</li>
      <li><strong>GOOD (20–39% off)</strong> — a genuine cut, worth taking if you already wanted the item.</li>
      <li><strong>WEAK (10–19% off)</strong> — small enough that the "was" price may have been raised first. Check price history.</li>
      <li><strong>NOT A DEAL (under 10%)</strong> — not a Black Friday price. Skip it.</li>
    </ul>
    <p>On this board, ${deals.filter((d) => d.verdict === "TRUE DEAL").length} of ${deals.length} deals earn TRUE DEAL — the rest are GOOD. Nothing WEAK made the cut.</p>
  </section>`;
}

export function renderCategories() {
  const cards = CATEGORIES.map((c) => {
    const list = deals.filter((d) => d.category === c);
    const best = [...list].sort((a, b) => discountOf(b) - discountOf(a))[0];
    const avg = Math.round(list.reduce((a, d) => a + discountOf(d), 0) / list.length);
    const trueN = list.filter((d) => d.verdict === "TRUE DEAL").length;
    return `<a class="cat-card" href="#/deals?cat=${encodeURIComponent(c)}">
      <b>${esc(c)}</b>
      <span>${list.length} deals · ${trueN} TRUE DEALs · avg ${avg}% off</span>
      <span>Best: ${esc(best.title)} — ${discountOf(best)}% off, ${money(best.price)} at ${esc(best.store)}</span>
    </a>`;
  }).join("");
  return `<section class="hero"><h1>Categories</h1>
    <p class="lede">Six categories, ${deals.length} verified deals. Tap a card to see every deal in that category.</p></section>
  <div class="cat-grid">${cards}</div>`;
}

export function renderAbout() {
  return `<section class="hero"><h1>How we check</h1>
    <p class="lede">A deal finder is only as good as its prices. Here is exactly how every price on this site was verified.</p></section>
  <section class="method">
    <h2>Method</h2>
    <ol>
      <li><strong>Read live listings.</strong> Every deal's sale price and usual price come from a live retailer listing (Amazon, Best Buy, Walmart, Lenovo, Dell) or a deal roundup quoting that listing, read on <strong>28 November 2026</strong>.</li>
      <li><strong>Cross-check the "was" price.</strong> A deal only earns TRUE DEAL when the discount is at least 40% or the source confirms an all-time-low price. A "was" price that looked inflated was treated as suspect, not as a discount.</li>
      <li><strong>Drop what cannot be verified.</strong> If a price could not be traced to a listing, the deal was left off the board entirely — no invented prices.</li>
      <li><strong>Stamp the check time.</strong> Every deal shows when its price was checked. Prices move during Black Friday, so the board is a snapshot of 28 Nov 2026, not a live feed.</li>
    </ol>
    <h2>Sources</h2>
    <p>CNN Underscored, dealnews, TechResearchOnline, PCWorld, Distratech, Product Bible, Android Authority, Inksight, PopSci, SmartHomeCompared and BuyVia — all read 28 Nov 2026.</p>
    <h2>What this site does not do</h2>
    <ul>
      <li>No live prices — the site loads no network requests at all. It is a checked snapshot.</li>
      <li>No affiliate cut — links go to the store's own search page for the product.</li>
      <li>No "deals" under 20% off — they did not make the board.</li>
    </ul>
    <p><a href="#/deals">Browse the ${deals.length} verified deals →</a></p>
  </section>`;
}

/* MAGDARAME — interactions. Reads window.MAG from data.js. */
{
const M = window.MAG;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const BASIS = { published: "Published", oral: "Oral history", ethnographic: "Ethnographic", interpretive: "Interpretive", placeholder: "To confirm" };
const tag = b => `<span class="tag ${b}">${BASIS[b] || b}</span>`;
const srcLink = id => {
  const s = M.sources[id]; if (!s) return "";
  return `<a href="${esc(s.url || "#credits")}" title="${esc(s.title)}">[${esc(s.short)}]</a>`;
};

/* nav menu */
const menu = $(".menu"), links = $("#navlinks");
menu.addEventListener("click", () => { const o = links.classList.toggle("open"); menu.setAttribute("aria-expanded", o); });
links.addEventListener("click", e => { if (e.target.tagName === "A") { links.classList.remove("open"); menu.setAttribute("aria-expanded", false); } });

/* inline citations */
$$(".cite").forEach(c => { c.innerHTML = srcLink(c.dataset.src); });

/* figures */
const figHTML = (k, cls = "") => {
  const p = M.photos[k]; if (!p) return "";
  return `<img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" decoding="async" data-photo="${k}">
    <figcaption>${esc(p.caption)} ${esc(p.location)}, ${esc(p.year)}. Photo: ${esc(p.credit.replace(/\.$/, ""))}. ${tag(p.basis)}${p.note ? `<br>${esc(p.note)}` : ""}</figcaption>`;
};
$$("figure.ph").forEach(f => { f.innerHTML = figHTML(f.dataset.photo); });

/* glossary */
$("#glossary").innerHTML = M.glossary.map(g =>
  `<div><dt>${esc(g.term)}</dt><dd>${esc(g.def)} ${tag(g.basis)} ${g.src ? srcLink(g.src) : ""}</dd></div>`).join("");

/* stories */
$("#storylist").innerHTML = M.stories.map(s => `
  <article class="story">
    ${s.photo ? `<figure class="shero"><img src="${esc(M.photos[s.photo].src)}" alt="${esc(M.photos[s.photo].alt)}" loading="lazy" data-photo="${s.photo}"><figcaption>${esc(M.photos[s.photo].caption)} Photo: ${esc(M.photos[s.photo].credit.replace(/\.$/, ""))}.</figcaption></figure>` : ""}
    <h3>${esc(s.title)}</h3>
    <p class="who">${esc(s.person)}</p>
    <p>${esc(s.narrative)}</p>
    <div class="chips">${s.themes.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    <p class="meta">${esc(s.location)} · ${esc(s.year)} · ${tag(s.basis)}<br>Source: ${srcLink(s.src)} ${s.src2 ? srcLink(s.src2) : ""} ${esc(M.sources[s.src]?.author || "")}</p>
  </article>`).join("");

/* archive */
const A = M.archive.map(a => ({ ...a, s: M.sources[a.src] }));
const uniq = arr => [...new Set(arr)].filter(Boolean).sort();
const fill = (id, vals) => { $(id).insertAdjacentHTML("beforeend", vals.map(v => `<option>${esc(v)}</option>`).join("")); };
fill("#fy", uniq(A.map(a => a.year)).reverse());
fill("#fl", uniq(A.map(a => a.location)));
fill("#ft", uniq(A.flatMap(a => a.themes)));
fill("#fk", uniq(A.map(a => a.type)));
function drawArchive() {
  const q = $("#q").value.toLowerCase().trim(), y = $("#fy").value, l = $("#fl").value, t = $("#ft").value, k = $("#fk").value;
  const rows = A.filter(a =>
    (!y || String(a.year) === y) && (!l || a.location === l) && (!t || a.themes.includes(t)) && (!k || a.type === k) &&
    (!q || [a.s.title, a.summary, a.location, a.type, a.themes.join(" "), a.s.author].join(" ").toLowerCase().includes(q)))
    .sort((a, b) => (a.year || 9999) - (b.year || 9999));
  $("#acount").textContent = `${rows.length} of ${A.length} items`;
  $("#alist").innerHTML = rows.map(a => `
    <article class="arow">
      <div class="yr">${a.year || "—"}</div>
      <div>
        <h3>${a.s.url ? `<a href="${esc(a.s.url)}">${esc(a.s.title)}</a>` : esc(a.s.title)}</h3>
        <p class="by">${esc(a.s.author)} · ${esc(a.s.outlet)} · ${esc(a.s.date)}</p>
        <p>${esc(a.summary)}</p>
        <p class="rel"><b>Research relevance:</b> ${esc(a.relevance)}</p>
      </div>
      <div class="side">${esc(a.type)}<br>${esc(a.location)}<br>${a.themes.map(esc).join(", ")}</div>
    </article>`).join("") || `<p class="empty">No items match. Clear a filter.</p>`;
}
["#q", "#fy", "#fl", "#ft", "#fk"].forEach(id => $(id).addEventListener("input", drawArchive));
drawArchive();

/* locations */
function showLoc(id) {
  const L = M.locations.find(x => x.id === id);
  $$("#loctabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.loc === id));
  if (window.focusLoc) focusLoc(id);
  const ch = M.churches.filter(c => c.town.includes(L.name.replace("City of ", "")));
  $("#locpanel").innerHTML = `
    <h3>${esc(L.name)}</h3>
    ${L.photoKey ? `<figure class="ph">${figHTML(L.photoKey)}</figure>` : ""}
    <p class="big">${esc(L.intro)}</p>
    <dl>
      <div><dt>Cultural context</dt><dd>${esc(L.context)}</dd></div>
      <div><dt>Documented ritual locations</dt><dd>${esc(L.ritual)}</dd></div>
      <div><dt>Photographic opportunities</dt><dd>${esc(L.photo)}</dd></div>
      <div><dt>Churches</dt><dd>${ch.map(c => `<a href="#churches">${esc(c.name)}</a>`).join("<br>") || "—"}</dd></div>
      <div><dt>News features and research</dt><dd>${L.sources.map(srcLink).join(" ")}</dd></div>
      <div><dt>Location</dt><dd><a href="${esc(L.maps)}">Open in Google Maps</a></dd></div>
    </dl>
    <p class="note">Itinerary modules for ${esc(L.name)}: see the planner below. Schedule to be confirmed with local organizers and community contacts.</p>`;
}
$("#loctabs").innerHTML = M.locations.map(l => `<button role="tab" data-loc="${l.id}" aria-selected="false">${esc(l.name)}</button>`).join("");
$("#loctabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) showLoc(b.dataset.loc); });
/* route map (Leaflet) */
{
  const R = M.route, el = $("#map");
  $("#maplegend").innerHTML = `${esc(R.summary)}. ${R.stops.map(p => `<b>${p.n}</b> ${esc(p.name)}`).join(" → ")}. Route line traced from the presenter’s Google Maps directions; positions marked approximate are within a few hundred metres. Source: ${srcLink("route")}`;
  if (window.L) {
    const map = L.map(el, { scrollWheelZoom: false });
    const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap contributors" }).addTo(map);
    const sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 18, attribution: "Imagery © Esri" });
    let onSat = false;
    $("#lyr").addEventListener("click", () => { onSat = !onSat; map.removeLayer(onSat ? osm : sat); (onSat ? sat : osm).addTo(map); $("#lyr").textContent = onSat ? "Street map" : "Satellite"; });
    R.line.forEach((seg, i) => L.polyline(seg, { color: i ? "#ad4e1a" : "#7a1c18", weight: 5, opacity: .85, dashArray: i ? "8 8" : null }).addTo(map));
    const marks = {};
    R.stops.forEach(p => {
      const m = L.marker(p.ll, { icon: L.divIcon({ className: "", html: `<div class="pin">${p.n}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] }), keyboard: true, title: p.name })
        .addTo(map).bindPopup(`<b>${esc(p.n)}. ${esc(p.name)}</b><br>${esc(p.note)}`);
      m.on("click", () => showLoc(p.loc)); marks[p.loc] = m;
    });
    R.context.forEach(p => L.circleMarker(p.ll, { radius: 7, color: "#1d1916", weight: 2, fillColor: "#f3ede2", fillOpacity: 1 })
      .addTo(map).bindPopup(esc(p.name)).on("click", () => showLoc(p.loc)));
    const all = R.line.flat();
    map.fitBounds(all, { padding: [24, 24] });
    window.focusLoc = id => { const m = marks[id] || null; if (m) map.panTo(m.getLatLng()); };
    new ResizeObserver(() => map.invalidateSize()).observe(el);
  } else {
    el.innerHTML = `<p class="empty">The map library did not load. <a href="${esc(R.gmaps)}">Open the route in Google Maps</a>.</p>`;
  }
}
showLoc("bac");

/* churches */
$("#chlist").innerHTML = M.churches.map(c => `
  <article class="church">
    <div class="noimg">Documentary photograph to be supplied</div>
    <p class="town">${esc(c.town)}<span class="lk ${c.link}">${c.link === "direct" ? "Direct" : "Context"}</span></p>
    <h3>${esc(c.name)}</h3>
    <p><b>History and architecture.</b> ${esc(c.history)}</p>
    <p><b>Holy Week.</b> ${esc(c.holyWeek)}</p>
    <p><b>Photographic considerations.</b> ${esc(c.photo)}</p>
    <p class="note">Source: ${srcLink(c.src)}</p>
  </article>`).join("");

/* field-guide themes */
$("#themes").innerHTML = M.themes.map(t => `<li>${esc(t)}</li>`).join("");

/* sources list */
$("#srclist").innerHTML = Object.values(M.sources).map(s =>
  `<li>${s.url ? `<a href="${esc(s.url)}">${esc(s.title)}</a>` : esc(s.title)}<span class="o">${esc(s.author)} · ${esc(s.outlet)} · ${esc(s.date)}</span></li>`).join("");

/* abbey strip */
$$("[data-strip]").forEach(b => b.addEventListener("click", () => { const st = $("#abbeystrip"); st.scrollBy({ left: +b.dataset.strip * st.clientWidth * .8, behavior: "smooth" }); }));
$$(".strip").forEach(st => st.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); st.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * 400, behavior: "smooth" }); } }));
if (0) $("#abbeystrip").addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); e.currentTarget.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * 400, behavior: "smooth" }); } });

/* lightbox */
const lb = $("#lightbox");
document.addEventListener("click", e => {
  const img = e.target.closest("img[data-photo]"); if (!img) return;
  const p = M.photos[img.dataset.photo];
  $("img", lb).src = p.src; $("img", lb).alt = p.alt;
  $(".lb-cap", lb).textContent = `${p.caption} ${p.location}, ${p.year}. Photo: ${p.credit}.`;
  try { lb.showModal(); } catch { lb.setAttribute("open", ""); }
});
$(".close", lb).addEventListener("click", () => lb.close());
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });

/* ================= ITINERARY PLANNER ================= */
const KEY = "magdarame-itinerary-v2";
const ST = { confirmed: "Confirmed", tentative: "Tentative", suggested: "Suggested", permission: "Needs permission" };
let plan = { 1: [], 2: [], 3: [] }, locs = [...M.locations.map(l => l.id), "food"], churchSel = [];
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.plan) { plan = s.plan; locs = s.locs || locs; churchSel = s.churchSel || []; } } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ plan, locs, churchSel })); } catch {} };
const act = id => M.activities.find(a => a.id === id);
const locName = id => id === "food" ? "Food stop" : (M.locations.find(l => l.id === id)?.name || id);
const where = a => a.food ? a.town : locName(a.loc);
const placed = () => new Set(Object.values(plan).flat());

$("#plocs").innerHTML = [...M.locations, { id: "food", name: "Food stops (LIMBUN)" }].map(l => `<label><input type="checkbox" value="${l.id}" ${locs.includes(l.id) ? "checked" : ""}> ${esc(l.name)}</label>`).join("");
$("#pchurch").innerHTML = M.churches.filter(c => c.id !== "c-tbc").map(c => `<label><input type="checkbox" value="${c.id}" ${churchSel.includes(c.id) ? "checked" : ""}> ${esc(c.name.replace(" Parish Church", "").replace(/\s\(.*\)/, ""))}</label>`).join("");
$("#plocs").addEventListener("change", () => { locs = $$("#plocs input:checked").map(i => i.value); save(); drawPlan(); });
$("#pchurch").addEventListener("change", e => {
  churchSel = $$("#pchurch input:checked").map(i => i.value);
  const a = M.activities.find(x => x.church === e.target.value);
  if (a) {
    const inPlan = placed().has(a.id);
    if (e.target.checked && !inPlan) plan[1].push(a.id);
    if (!e.target.checked && inPlan) for (const d in plan) plan[d] = plan[d].filter(x => x !== a.id);
  }
  save(); drawPlan();
});

const card = (a, day, i, len) => `
  <div class="act ${a.status}${a.food ? " food" : ""}">
    <h4>${esc(a.name)}</h4>
    <p class="m">${esc(where(a))} · ${esc(a.cat)} · <span class="st ${a.status}">${ST[a.status]}</span></p>
    ${a.food ? `<p class="m">${esc(a.desc)} <a href="${esc(a.maps)}">Map</a></p>` : ""}
    <details><summary>Details</summary>
      <p><b>When:</b> ${esc(a.when)}<br><b>Duration:</b> ${esc(a.dur)}</p>
      <p>${esc(a.desc)}</p>
      <p><b>Photographic relevance:</b> ${esc(a.rel)}<br><b>Travel:</b> ${esc(a.travel)}<br><b>Equipment:</b> ${esc(a.gear)}<br><b>Access:</b> ${esc(a.access)}${a.notes ? `<br><b>Notes:</b> ${esc(a.notes)}` : ""}</p>
    </details>
    <div class="btns">
      ${day ? `
        <button data-do="up" data-id="${a.id}" data-day="${day}" ${i === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
        <button data-do="down" data-id="${a.id}" data-day="${day}" ${i === len - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
        ${[1, 2, 3].filter(d => d != day).map(d => `<button class="ghost" data-do="move" data-to="${d}" data-id="${a.id}" data-day="${day}">→ Day ${d}</button>`).join("")}
        <button class="ghost" data-do="remove" data-id="${a.id}" data-day="${day}">Remove</button>`
      : [1, 2, 3].map(d => `<button data-do="add" data-to="${d}" data-id="${a.id}">+ Day ${d}</button>`).join("")}
    </div>
  </div>`;

function foodPick(d, at) {
  const left = M.food.filter(f => !placed().has(f.id));
  if (!left.length || !locs.includes("food")) return "";
  return `<label class="foodpick"><span>+ Food stop here</span><select data-day="${d}" data-at="${at}" aria-label="Insert a food stop at position ${at + 1} of day ${d}"><option value="">Choose…</option>${left.map(f => `<option value="${f.id}">${esc(f.name)} · ${esc(f.meal)}</option>`).join("")}</select></label>`;
}
document.addEventListener("change", e => {
  const sel = e.target.closest(".foodpick select"); if (!sel || !sel.value) return;
  plan[sel.dataset.day].splice(+sel.dataset.at, 0, sel.value); save(); drawPlan();
});
function drawPlan() {
  const used = placed();
  const pool = M.activities.filter(a => !used.has(a.id) && locs.includes(a.loc));
  $("#pool").innerHTML = pool.map(a => card(a)).join("") || `<p class="empty">All activities for the chosen locations are placed.</p>`;
  $("#days").innerHTML = [1, 2, 3].map(d => `
    <div class="day"><h3>Day ${d} <small>${plan[d].length} item${plan[d].length === 1 ? "" : "s"}</small></h3>
      ${foodPick(d, 0)}${plan[d].map((id, i) => card(act(id), d, i, plan[d].length) + foodPick(d, i + 1)).join("") || `<p class="empty">Add activities from the list.</p>`}
      ${new Set(plan[d].map(id => act(id).loc).filter(l => l !== "food")).size > 1 ? `<p class="note">More than one town on this day: allow for Holy Week traffic.</p>` : ""}
    </div>`).join("");
  if (!$("#reviewbox").hidden) review();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-do]"); if (!b) return;
  const { do: op, id, day, to } = b.dataset;
  if (op === "add") plan[to].push(id);
  if (op === "remove") plan[day] = plan[day].filter(x => x !== id);
  if (op === "move") { plan[day] = plan[day].filter(x => x !== id); plan[to].push(id); }
  if (op === "up" || op === "down") {
    const arr = plan[day], i = arr.indexOf(id), j = op === "up" ? i - 1 : i + 1;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const c = act(id).church;
  if (c) { churchSel = [...new Set(placed().has(id) ? [...churchSel, c] : churchSel.filter(x => x !== c))]; $$("#pchurch input").forEach(i => i.checked = churchSel.includes(i.value)); }
  save(); drawPlan();
});

const asText = () => ["MAGDARAME — Field itinerary", "Prepared for JPaul Manzanilla — Presented by Ruston Ocampo Banal Jr.", "",
  ...[1, 2, 3].flatMap(d => [`DAY ${d}`, ...(plan[d].length ? plan[d].map((id, i) => { const a = act(id); return `${i + 1}. ${a.name} — ${locName(a.loc)} [${ST[a.status]}]\n   When: ${a.when}\n   Access: ${a.access}`; }) : ["(nothing planned)"]), ""]),
  "Schedules are not confirmed. Schedule to be confirmed with local organizers and community contacts."].join("\n");

function review() {
  const box = $("#reviewbox");
  box.innerHTML = `<h3>Your itinerary</h3>` + [1, 2, 3].map(d => `<h4>Day ${d}</h4><ol>${plan[d].map(id => { const a = act(id); return `<li>${esc(a.name)} — ${esc(where(a))} <span class="st ${a.status}">${ST[a.status]}</span><br><span class="note">${esc(a.when)}</span></li>`; }).join("") || "<li>Nothing planned</li>"}</ol>`).join("") +
    `<p class="note">Churches selected: ${churchSel.map(id => esc(M.churches.find(c => c.id === id)?.name)).join(", ") || "none"}.</p>`;
  box.hidden = false;
}
$("#review").addEventListener("click", () => { review(); $("#reviewbox").scrollIntoView({ block: "nearest" }); });
$("#print").addEventListener("click", () => {
  $("#printout").innerHTML = `<h1>MAGDARAME — Field itinerary</h1><p>Prepared for JPaul Manzanilla — Presented by Ruston Ocampo Banal Jr.</p>` +
    [1, 2, 3].map(d => `<h2>Day ${d}</h2><ol>${plan[d].map(id => { const a = act(id); return `<li><b>${esc(a.name)}</b> — ${esc(where(a))} (${ST[a.status]})<br>When: ${esc(a.when)}<br>Travel: ${esc(a.travel)}<br>Equipment: ${esc(a.gear)}<br>Access: ${esc(a.access)}</li>`; }).join("") || "<li>Nothing planned</li>"}</ol>`).join("") +
    `<p>Schedule to be confirmed with local organizers and community contacts.</p>`;
  try { window.print(); } catch { flash("#print", "Printing is blocked here"); }
});
const flash = (sel, msg) => { const b = $(sel), t = b.textContent; b.textContent = msg; setTimeout(() => b.textContent = t, 1800); };
$("#json").addEventListener("click", () => {
  const data = { title: "MAGDARAME field itinerary", preparedFor: "JPaul Manzanilla", presentedBy: "Ruston Ocampo Banal Jr.", churches: churchSel,
    days: Object.fromEntries([1, 2, 3].map(d => [`day${d}`, plan[d].map(act)])) };
  try {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    a.download = "magdarame-itinerary.json"; document.body.append(a); a.click(); a.remove();
  } catch { flash("#json", "Download blocked"); }
});
$("#copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(asText()); flash("#copy", "Copied"); } catch { flash("#copy", "Copy blocked"); }
});
$("#clear").addEventListener("click", () => { plan = { 1: [], 2: [], 3: [] }; churchSel = []; $$("#pchurch input").forEach(i => i.checked = false); $("#reviewbox").hidden = true; save(); drawPlan(); });
drawPlan();
}

// How it works, the index and the kitchen agent. Reads the same state as the diner app.
(function () {
  const S = window.SmaTaste, App = window.SmaTasteApp, $ = (id) => document.getElementById(id);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const still = matchMedia("(prefers-reduced-motion:reduce)"), narrow = matchMedia("(max-width:1000px)");

  /* 1. System map */
  const LINKS = { sell: ["sup", "emp"], feed: ["emp", "din"], tell: ["din", "core"], pick: ["core", "din"], sum: ["core", "emp"], plan: ["core", "sup"] };
  const STEPS = [
    { on: ["din", "core"], link: ["tell"], mod: ["C1"], say: "A diner says how they like to eat. AI Memory keeps it, and they can read or delete every line." },
    { on: ["core", "din"], link: ["pick"], mod: ["C2"], say: "The Smart Taste Index ranks today's plates. AI Recommend offers one and gives its reasons." },
    { on: ["din", "core"], link: ["tell"], mod: ["C3"], say: "After lunch the diner says how it was. AI Feedback corrects the memory for next time." },
    { on: ["core", "emp"], link: ["sum"], mod: ["T"], say: "Everyone's meals are added up without names. That total is the Workplace Dietary Trend." },
    { on: ["core", "sup"], link: ["plan"], mod: ["B1"], say: "AI Forecast turns the trend into ingredients: how much to buy, and what is already in stock." },
    { on: ["sup", "emp", "din"], link: ["sell", "feed"], mod: ["B2"], say: "AI Generation drafts new recipes. A chef approves them, and they reach the canteen as next week's menu." },
  ];
  const map = $("map"), svg = $("wires");
  let mode = "after", step = 0, timer = 0, run = 0;
  function wires() {
    const o = map.getBoundingClientRect(), b = {};
    ["sup", "emp", "din", "core"].forEach((k) => { const r = $("n-" + k).getBoundingClientRect(); b[k] = { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height / 2 }; });
    const g = 7, v = (x, y1, y2) => `M${x} ${y1}V${y2}`;
    const side = (y1, y2, out) => `M${b.din.r} ${y1}h${out - 16}q16 0 16 -16V${y2 + 16}q0 -16 -16 -16h${16 + g - out}`;
    const d = narrow.matches ? {
      sell: v(b.sup.x, b.sup.b, b.emp.t - g), feed: v(b.emp.x, b.emp.b, b.din.t - g), tell: v(b.din.x - 40, b.din.b, b.core.t - g), pick: v(b.din.x + 40, b.core.t, b.din.b + g),
      sum: side(b.core.y - 12, b.emp.y, 20), plan: side(b.core.y + 12, b.sup.y, 33),
    } : {
      sell: `M${b.sup.r} ${b.sup.y}H${b.emp.l - g}`, feed: `M${b.emp.r} ${b.emp.y}H${b.din.l - g}`,
      tell: `M${b.din.x + 30} ${b.din.b}V${b.core.y - 6}q0 24 -24 24H${b.core.r + g}`, pick: `M${b.core.r} ${b.core.y - 18}H${b.din.x - 54}q24 0 24 -24V${b.din.b + g}`,
      sum: `M${b.core.x} ${b.core.t}V${b.emp.b + g}`, plan: `M${b.core.l} ${b.core.y}H${b.sup.x + 24}q-24 0 -24 -24V${b.sup.b + g}`,
    };
    svg.innerHTML = `<defs><marker id="tip" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:#4F3422;stroke:none;opacity:1"/></marker></defs>` + Object.keys(LINKS).map((k) => `<path id="w-${k}" d="${d[k]}" marker-end="url(#tip)"/>`).join("") + `<circle class="dot" r="9" cx="-40" cy="-40"/>`;
    light();
  }
  function light() {
    const st = STEPS[step], after = mode === "after";
    $("system").classList.toggle("before", !after);
    $("core-h").textContent = after ? "Smart Taste Index" : "Nothing comes back";
    $("core-p").textContent = after ? "Matches plates to people, then adds the results up" : "No one in the chain knows what people like";
    Object.keys(LINKS).forEach((k) => { const base = k === "sell" || k === "feed"; $("w-" + k).setAttribute("class", !after && !base ? "off" : after ? (st.link.includes(k) ? "on" : "") : "on"); });
    ["sup", "emp", "din", "core"].forEach((k) => $("n-" + k).classList.toggle("on", after && st.on.includes(k)));
    map.querySelectorAll("[data-mod]").forEach((m) => m.classList.toggle("on", after && st.mod.includes(m.dataset.mod)));
    $("walk").innerHTML = STEPS.map((_, i) => `<li><button data-i="${i}" aria-label="Step ${i + 1}" ${i === step ? 'aria-current="step"' : ""}>${i + 1}</button></li>`).join("");
    $("sys-say").textContent = after ? st.say : "Food goes one way. The contract is with the employer, so nothing about taste comes back, and the kitchen has to guess.";
    $("play").textContent = timer ? "Pause" : "Follow one lunch";
    travel();
  }
  function travel() {
    const id = ++run, dot = svg.querySelector(".dot"); if (!dot) return;
    dot.style.display = "none"; if (still.matches || mode !== "after") return;
    const paths = STEPS[step].link.map((k) => $("w-" + k)), T = 1300; let t0 = 0;
    const tick = (t) => { if (id !== run) return; t0 = t0 || t; const n = (t - t0) / T, i = Math.floor(n); if (i >= paths.length) { dot.style.display = "none"; return; } const e = n - i, p = paths[i].getPointAtLength(paths[i].getTotalLength() * (e * e * (3 - 2 * e))); dot.setAttribute("cx", p.x); dot.setAttribute("cy", p.y); dot.style.display = ""; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  const stop = () => { clearInterval(timer); timer = 0; };
  $("play").addEventListener("click", () => {
    if (timer) stop(); else { step = 0; timer = setInterval(() => { if (step === STEPS.length - 1) stop(); else step++; light(); }, 4200); }
    light();
  });
  $("walk").addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (!b) return; stop(); step = +b.dataset.i; light(); $("walk").querySelector(`[data-i="${step}"]`).focus({ preventScroll: true }); });
  document.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { stop(); mode = b.dataset.m; document.querySelectorAll("[data-m]").forEach((x) => x.setAttribute("aria-pressed", x === b)); light(); }));
  new ResizeObserver(wires).observe(map);

  /* 2. Smart Taste Index */
  let open = null;
  const heatWord = (s) => S.SPICE[S.heat(s)];
  $("scales").innerHTML = [["heat", "Heat"], ...S.SCALES].map(([k, l]) => `<label>${l}<input type="range" min="0" max="4" step="1" data-f="${k}"><output></output></label>`).join("");
  $("scales").addEventListener("input", (e) => {
    const k = e.target.dataset.f, v = +e.target.value, s = App.state();
    if (k === "heat") App.set({ spice: v, learned: s.learned.filter((l) => !l.heat), skipped: [] }); else App.set({ feel: { ...s.feel, [k]: v }, skipped: [] });
  });
  function drawIndex() {
    const s = App.state(), list = S.recommend({ ...s, skipped: [] });
    $("scales").querySelectorAll("input").forEach((i) => { const k = i.dataset.f, v = k === "heat" ? S.heat(s) : s.feel[k], un = v === undefined, w = k === "heat" ? heatWord(s) : un ? "Not set" : S.FEEL_WORD[v]; i.value = un ? 2 : v; i.classList.toggle("unset", un); i.setAttribute("aria-valuetext", w); i.nextElementSibling.textContent = w[0].toUpperCase() + w.slice(1); });
    const pick = list.find((d) => d.id === open) || list[0], rank = $("rank"), was = {}, f = rank.contains(document.activeElement) && document.activeElement.dataset.r;
    rank.querySelectorAll("[data-r]").forEach((r) => { was[r.dataset.r] = [r.offsetTop, r.querySelector("i").style.width]; });
    const sum = (d, g) => d.reasons.filter((r) => r.g === g).reduce((a, r) => a + r.w, 0), sg = (n) => (n < 0 ? "−" : "+") + Math.abs(n);
    const out = S.DISHES.filter((d) => !list.some((x) => x.id === d.id));
    rank.innerHTML = list.map((d) => `<button class="rk" data-r="${d.id}" aria-pressed="${d.id === pick.id}"><b>${d.sti}</b><span><span class="nm">${d.name}</span><span class="tr"><i style="width:${d.sti}%"></i></span></span></button>` +
      (d.id === pick.id ? `<div class="split"><div><b>${sg(sum(d, "taste"))}</b>Taste</div><div><b>${sg(sum(d, "health"))}</b>Health goal</div><div><b>${sg(sum(d, "day"))}</b>Your day</div></div>` : "")).join("") +
      (out.length ? `<p class="outs">Left out before scoring: ${out.map((d) => d.name.toLowerCase()).join("; ")}.</p>` : "");
    if (!still.matches) rank.querySelectorAll("[data-r]").forEach((r) => { const w = was[r.dataset.r]; if (!w) return; const dy = w[0] - r.offsetTop, i = r.querySelector("i"); if (dy) r.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,0,0,1)" }); i.animate([{ width: w[1] }, { width: i.style.width }], { duration: 420, easing: "cubic-bezier(.2,0,0,1)" }); });
    if (f) { const b = rank.querySelector(`[data-r="${f}"]`); if (b) b.focus({ preventScroll: true }); }
    const side = S.SIDES.find((x) => x.id === S.extras(s).side), dr = S.DRINKS.find((x) => x.id === S.extras(s).drink), top = S.recommend(s)[0];
    $("eq").innerHTML = [["1", "Main", top.name], ["1", "Side", side.name], ["N", "Extras: toppings, drinks, dips", dr.name + ", lemon dressing, toasted seeds"]].map(([n, l, t]) => `<div><b>${n}</b><span><span>${l}</span>${t}</span></div>`).join("");
  }
  $("rank").addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (b) { open = b.dataset.r; drawIndex(); } });

  /* 3. Dietary Trend */
  let who = "all", shown = null, fanRun = 0;
  const wedge = (a, b) => { const p = (x) => `${(200 - 196 * Math.cos((x / 100) * Math.PI)).toFixed(1)} ${(200 - 196 * Math.sin((x / 100) * Math.PI)).toFixed(1)}`; return `M200 200L${p(a)}A196 196 0 0 1 ${p(b)}Z`; };
  function fan() {
    const s = App.state(), d = S.dietary(who, s, s.k.covers), to = d.parts.map((p) => p.pct), from = shown || to.map(() => 20), id = ++fanRun;
    if (!$("fan").firstChild) $("fan").innerHTML = `<svg viewBox="0 0 400 204" role="img" aria-label="Share of meals by label">${d.parts.map((p) => `<path fill="${p.colour}"/>`).join("")}<circle cx="200" cy="200" r="46" fill="#fff"/></svg><ul class="leg"></ul>`;
    $("fan").querySelector(".leg").innerHTML = d.parts.map((p) => `<li><i style="background:${p.colour}"></i>${p.label}<b>${Math.round(p.pct)}%</b></li>`).join("");
    $("fan-say").textContent = who === "me" ? `${d.total} meals: ten samples${s.log.length ? ", plus the ones you rated in the app" : ". Rate a lunch in the app and it joins them"}. Only the diner sees this.` : `${d.total} lunches tomorrow. This is all the kitchen sees, and it feeds the forecast and next week's recipes.`;
    const paint = (v) => { let a = 0; $("fan").querySelectorAll("path").forEach((p, i) => { p.setAttribute("d", wedge(a, a + v[i])); a += v[i]; }); shown = v; };
    if (still.matches) return paint(to);
    let t0 = 0; const tick = (t) => { if (id !== fanRun) return; t0 = t0 || t; const n = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - n, 3); paint(to.map((x, i) => from[i] + (x - from[i]) * e)); if (n < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  document.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => { who = b.dataset.w; document.querySelectorAll("[data-w]").forEach((x) => x.setAttribute("aria-pressed", x === b)); fan(); }));

  /* 4. Taste expert */
  const plain = (p) => p.map((x) => x[0]).join("");
  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#D6E789"/><path d="M7 12.5l3.4 3.4L17 9" fill="none" stroke="#4F3422" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SPIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#E6E0DA" stroke-width="4"/><path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="#4F3422" stroke-width="4" stroke-linecap="round"/></svg>';
  const WAIT = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#BACC76" stroke-width="4"/></svg>';
  let fresh = false, q = null, ans = null, at = 0, agTimer = 0;
  $("asks").innerHTML = Object.entries(S.PROMPTS).map(([k, p]) => `<button data-p="${k}">${plain(p)}</button>`).join("");
  const chart = (c) => {
    const max = Math.max(...c.points.map((p) => p[1])), min = Math.min(...c.points.map((p) => p[1])) * 0.8, X = (i) => 26 + i * 67, Y = (v) => 118 - ((v - min) / (max - min)) * 78, pts = c.points.map((p, i) => [X(i), Y(p[1])]);
    const line = pts.map((p, i) => (i ? `C${p[0] - 33} ${pts[i - 1][1]} ${p[0] - 33} ${p[1]} ${p[0]} ${p[1]}` : `M${p[0]} ${p[1]}`)).join("");
    return `<div class="chart${fresh ? " in" : ""}"><b>${c.title}</b><svg viewBox="0 0 320 152" role="img" aria-label="${c.points.map((p) => `${p[0]} ${p[1].toFixed(1)}`).join(", ")}"><path d="${line}V128H26Z" fill="#E8F0BC"/><path d="${line}" fill="none" stroke="#4F3422" stroke-width="3" stroke-linecap="round"/>${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#4F3422"/><text x="${p[0]}" y="${p[1] - 12}" text-anchor="middle">${c.points[i][1].toFixed(1)}</text><text x="${p[0]}" y="146" text-anchor="middle">${c.points[i][0]}</text>`).join("")}</svg></div>`;
  };
  function drawAgent() {
    const anim = fresh ? " in" : "", k = App.state().k, po = k.po || {}, done = ans && at >= ans.steps.length, box = $("ag-run"), f = box.contains(document.activeElement);
    box.innerHTML = (!q ? `<p class="a">Pick a question to see how the agent works it out.</p>` : `<div class="q ${typeof q === "string" ? "plain" : ""}">${typeof q === "string" ? esc(q) : q.map(([t, l]) => (l ? `<mark data-l="${l}">${t}</mark>` : t)).join("")}</div>
      ${ans.steps.length ? `<ul class="st">${ans.steps.map((x, i) => `<li class="${i > at ? "wait" : i === at ? "now" : ""}">${i < at ? TICK : i === at ? SPIN : WAIT}<div><b>${x.k}</b>${i < at ? `<span>${x.v}</span>` : ""}</div></li>`).join("")}</ul>` : ""}
      <div aria-live="polite">${done ? `<p class="a${anim}">${ans.say}</p>` : ""}</div>
      ${done && ans.chart ? chart(ans.chart) : ""}
      ${done && ans.buy ? `<div><button class="btn sm" data-g="buy" ${po[ans.buy.name] === ans.buy.kg ? "disabled" : ""}>${po[ans.buy.name] === ans.buy.kg ? "On the order" : `Add ${ans.buy.kg} kg to the order`}</button></div>` : ""}
      ${done && ans.recipes ? `<div class="recs${anim}">${ans.recipes.map((r) => `<div><span><b>${r.name}</b><p>${r.why[0] || r.note} About ${r.portions} portions.</p></span><button class="btn quiet sm" data-g="plan" data-v="${r.id}" ${k.plan.includes(r.id) ? "disabled" : ""}>${k.plan.includes(r.id) ? "On the menu" : "Approve"}</button></div>`).join("")}</div>` : ""}`) +
      (Object.keys(po).length ? `<div class="po"><b>Next week's sample order</b>${Object.entries(po).map(([n, kg]) => `<div class="line"><span style="color:inherit">${n}, ${kg} kg</span><button data-g="drop" data-v="${n}" aria-label="Remove ${n}">Remove</button></div>`).join("")}</div>` : "");
    if (f) { box.tabIndex = -1; box.focus({ preventScroll: true }); }
  }
  function askAgent(text, marked) {
    const s = App.state(); clearInterval(agTimer); q = marked || text; ans = S.agent(text, s.k.covers, s.k.buffer, s.order, s.log); at = still.matches ? ans.steps.length : 0; drawAgent();
    if (at < ans.steps.length) agTimer = setInterval(() => { at++; fresh = at >= ans.steps.length; drawAgent(); fresh = false; if (at >= ans.steps.length) clearInterval(agTimer); }, 850);
  }
  $("asks").addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (!b) return; const p = S.PROMPTS[b.dataset.p]; askAgent(plain(p), p); if (matchMedia("(max-width:1000px)").matches) $("ag-run").scrollIntoView({ block: "start" }); });
  $("ag-form").addEventListener("submit", (e) => { e.preventDefault(); const t = $("ag-in").value.trim(); if (t) { askAgent(t); $("ag-in").value = ""; } });
  $("ag-run").addEventListener("click", (e) => {
    const b = e.target.closest("[data-g]"); if (!b) return; const k = App.state().k, v = b.dataset.v;
    if (b.dataset.g === "buy") k.po = { ...k.po, [ans.buy.name]: ans.buy.kg };
    if (b.dataset.g === "drop") { k.po = { ...k.po }; delete k.po[v]; }
    if (b.dataset.g === "plan") k.plan = [...k.plan, v];
    App.save(); App.redraw(); drawAgent();
  });

  window.addEventListener("smataste", () => { drawIndex(); fan(); if (!q || (ans && at >= ans.steps.length)) drawAgent(); });
  wires(); drawIndex(); fan(); drawAgent();
  // Run the kitchen question once when it first comes into view, so the agent is seen working.
  if ("IntersectionObserver" in window) { const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); if (!q) askAgent(plain(S.PROMPTS.stock), S.PROMPTS.stock); } }, { threshold: 0.4 }); io.observe($("agent")); }
})();

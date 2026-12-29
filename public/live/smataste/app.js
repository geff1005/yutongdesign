// SmaTaste demo interface. State lives in this browser only.
(function () {
  const S = window.SmaTaste, KEY = "smataste-site-1";
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "£" + n.toFixed(2);
  const day = (o = 0) => { const d = new Date(); d.setDate(d.getDate() + o); return d.toDateString(); };
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  let s = Object.assign({}, S.INIT, { k: { tab: "need", covers: 240, buffer: 5, idea: 0, plan: [] } }, read());
  const dish = (id) => S.DISHES.find((d) => d.id === id);
  const phone = document.getElementById("phone"), tablet = document.getElementById("tablet");

  // Dish pictures: tiles cut like the logo, coloured by what is on the plate.
  const art = (d, h = 2) => {
    const R = 20, w = h === 2 ? 5 : 2, cells = [];
    for (let i = 0; i < w * 2; i++) {
      const x = (i % w) * 40, y = Math.floor(i / w) * 40, c = d.art[(i + Math.floor(i / w)) % 6], q = (i * 7 + d.id.length) % 4;
      cells.push(`<path fill="${c}" transform="rotate(${q * 90} ${x + 20} ${y + 20})" d="M${x} ${y}h${40 - R}a${R} ${R} 0 0 1 ${R} ${R}v${40 - R}h-${40 - R}a${R} ${R} 0 0 1 -${R} -${R}z"/>`);
    }
    return `<svg class="art" viewBox="0 0 ${w * 40} 80" aria-hidden="true" style="background:${d.art[4]}55">${cells.join("")}</svg>`;
  };
  const FACE = { low: ["#C9C0E6", "M14 28q6-6 12 0"], flat: ["#FFC9B5", "M14 27q6-3 12 0"], fine: ["#DBD5C9", "M14 26h12"], good: ["#FFE16A", "M14 25q6 5 12 0"], great: ["#A9CB54", "M13 23q7 10 14 0z"] };
  const face = (m) => `<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="${FACE[m][0]}"/><circle cx="14" cy="17" r="2" fill="#4F3422"/><circle cx="26" cy="17" r="2" fill="#4F3422"/><path d="${FACE[m][1]}" fill="${m === "great" ? "#4F3422" : "none"}" stroke="#4F3422" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const chips = (act, list, on) => `<div class="chips">${list.map(([k, l]) => `<button class="chip" data-a="${act}" data-v="${k}" aria-pressed="${on(k)}">${l}</button>`).join("")}</div>`;
  const steps = (n) => `<div class="steps" role="img" aria-label="Step ${n} of 3">${[1, 2, 3].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</div>`;
  const back = (v, t = "Back") => `<button class="back" data-a="go" data-v="${v}">${t}</button>`;
  const signed = (w) => (w > 0 ? "+" : "−") + Math.abs(w);

  const VIEWS = {
    spice: () => `${steps(1)}<h3>How much heat do you like?</h3>
      <div class="heat"><div class="petals" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => `<i data-p="${i}" style="height:${28 + i * 16}px"></i>`).join("")}</div>
      <output id="heat-o" for="heat"></output><p id="heat-n"></p></div>
      <input type="range" id="heat" min="0" max="4" step="1" value="${s.spice}" aria-label="Heat">
      <div class="ends"><span>None</span><span>Very hot</span></div>
      <div class="push"><button class="btn wide" data-a="go" data-v="cuisine">Continue</button></div>`,
    cuisine: () => `${steps(2)}<h3>What do you like to eat?</h3><p style="margin-top:8px">Pick as many as you want.</p>
      ${chips("cuisine", S.CUISINES, (k) => s.cuisines.includes(k))}
      <div class="push">${back("spice")}<button class="btn wide" data-a="go" data-v="diet">Continue</button></div>`,
    diet: () => `${steps(3)}<h3>Anything to leave out?</h3>
      <div class="lab">I eat</div>${chips("diet", S.DIETS, (k) => s.diet === k)}
      <div class="lab">Keep away from</div>${chips("avoid", S.AVOID, (k) => s.avoid.includes(k))}
      <p style="margin-top:20px">${S.recommend({ ...s, skipped: [] }).length} of ${S.DISHES.length} dishes on today's menu fit.</p>
      <div class="push">${back("cuisine")}<button class="btn wide" data-a="done">Find my lunch</button></div>`,
    today: () => {
      const p = S.recommend(s)[0];
      return `<h3>What fits you today?</h3>
      <div class="moods" role="group" aria-label="How do you feel today?" style="margin-top:16px">${S.MOODS.map(([k, l]) => `<button data-a="mood" data-v="${k}" aria-pressed="${s.mood === k}">${face(k)}${l}</button>`).join("")}</div>
      <div class="pick" aria-live="polite">${art(p)}<div class="in"><h4>${p.name}</h4><p>${p.reasons[0] ? p.reasons[0].why : "The closest match left on the menu."}</p>
      <button class="btn wide" data-a="go" data-v="dish">See why</button></div></div>
      <div class="lab">Today I want</div>${chips("goal", [["fibre", "More fibre"], ["protein", "More protein"], ["light", "Something light"]], (k) => s.goal === k)}
      <div class="lab">This afternoon</div>${chips("after", [["meetings", "Meetings"], ["desk", "Desk work"], ["feet", "On my feet"]], (k) => s.after === k)}`;
    },
    dish: () => {
      const p = S.recommend(s)[0];
      return `${back("today")}<div style="border-radius:26px;overflow:hidden;flex:none">${art(p)}</div>
      <h3 style="margin-top:18px">${p.name}</h3><p style="margin-top:6px">${p.desc}</p>
      <div class="lab">Why this one</div><p class="sti-in"><b>${p.sti}</b> on the Smart Taste Index</p><ul class="why">${p.reasons.length ? p.reasons.map((r) => `<li class="${r.w < 0 ? "neg" : ""}"><b>${signed(r.w)}</b><span>${r.why}</span></li>`).join("") : "<li><b>0</b><span>Nothing matched strongly. It is what is left that fits your diet.</span></li>"}</ul>
      <div class="facts"><div><b>${p.protein} g</b>protein</div><div><b>${p.fibre} g</b>fibre</div><div><b>${p.kcal}</b>kcal</div></div>
      <div class="push"><button class="btn wide" data-a="tray" data-v="${p.id}">Add for ${money(p.price)}</button><button class="btn plain wide sm" style="margin-top:8px" data-a="skip" data-v="${p.id}">Not today, show another</button></div>`;
    },
    chat: () => `<h3>What do you feel like?</h3><div class="msgs" aria-live="polite">
      ${s.chat.length ? "" : `<p>Say it your way. A few to try:</p><div class="chips" style="margin-top:0">${["Something light, not spicy", "I trained this morning, more protein", "Rough day. Comfort food, no dairy"].map((t) => `<button class="chip" data-a="ask" data-v="${esc(t)}" style="padding-block:9px;text-align:left">${t}</button>`).join("")}</div>`}
      ${s.chat.map((m) => m.me ? `<div class="me">${esc(m.me)}</div>` : `<div class="it">${esc(m.it)}${(m.opts || []).map((id) => `<button class="opt" data-a="tray" data-v="${id}">${art(dish(id), 1)}<span><b>${dish(id).name}</b>${money(dish(id).price)}</span></button>`).join("")}</div>`).join("")}</div>`,
    tray: () => {
      if (!s.tray) return `<h3>Your tray is empty</h3><p style="margin-top:10px">Pick a main and it lands here with a side and a drink.</p><button class="btn wide" style="margin-top:20px" data-a="go" data-v="today">Find my lunch</button>`;
      const d = dish(s.tray.dish), si = S.SIDES.find((x) => x.id === s.tray.side), dr = S.DRINKS.find((x) => x.id === s.tray.drink);
      const sel = (k, list, cur) => `<select data-s="${k}" aria-label="${k === "side" ? "Side" : "Drink"}">${k === "side" ? `<option value="">No side</option>` : `<option value="">No drink</option>`}${list.map((x) => `<option value="${x.id}" ${x.id === cur ? "selected" : ""}>${x.name}</option>`).join("")}</select>`;
      return `${back("dish")}<h3>Your lunch</h3><div style="margin-top:14px"><div class="line"><b>${d.name}</b><span>${money(d.price)}</span></div>
      <div class="line">${sel("side", S.SIDES.filter((x) => !(x.has || []).some((h) => s.avoid.includes(h))), s.tray.side)}<span>${money(si ? si.price : 0)}</span></div>
      <div class="line">${sel("drink", S.DRINKS, s.tray.drink)}<span>${money(dr ? dr.price : 0)}</span></div></div>
      <div class="total"><span>Total</span><span>${money(d.price + (si ? si.price : 0) + (dr ? dr.price : 0))}</span></div>
      <div class="lab">Collect at</div>${chips("slot", ["12:00", "12:15", "12:45", "13:15"].map((t) => [t, t]), (k) => s.slot === k)}
      <div class="push"><button class="btn wide" data-a="order">Place sample order</button></div>`;
    },
    ticket: () => `<h3>See you at the counter</h3><div class="ticket"><p>Collect at</p><div class="big">${s.order.slot}</div><p><b>${dish(s.order.dish).name}</b></p><p>Order 042, counter 2</p></div>
      <p style="margin-top:18px">The kitchen just counted one more. Scroll down to see it, or skip ahead to after lunch.</p>
      <div class="push"><button class="btn wide" data-a="go" data-v="rate">Skip to after lunch</button><a class="btn plain wide sm" style="margin-top:8px" href="#kitchen">See the kitchen</a></div>`,
    rate: () => `<h3>How was the ${dish(s.order.dish).name.toLowerCase()}?</h3><div class="rate">${[["loved", "Loved it"], ["fine", "It was fine"], ["hot", "Too spicy"], ["mild", "Not spicy enough"], ["heavy", "Too heavy"], ["no", "Not for me"]].map(([k, l]) => `<button class="chip" data-a="rate" data-v="${k}">${l}</button>`).join("")}</div>`,
    memory: () => {
      const m = [["heat", `Heat: ${S.SPICE[s.spice].toLowerCase()}`, "spice", "Change"], ["c", s.cuisines.length ? "Likes " + s.cuisines.map((c) => S.LABEL[c]).join(", ") : "No favourite cuisine yet", "cuisine", "Change"], ["d", (s.diet === "all" ? "Eats everything" : s.diet === "vegan" ? "Vegan" : "Vegetarian") + (s.avoid.length ? `, no ${s.avoid.join(" or ")}` : ""), "diet", "Change"]];
      const wk = [-6, -5, -4, -3, -2, -1, 0].map((o) => { const d = new Date(); d.setDate(d.getDate() + o); return { l: d.toLocaleDateString("en-GB", { weekday: "short" }), m: s.moods[day(o)], now: !o }; });
      return `<h3>What it remembers</h3><p style="margin-top:8px">All of it, in plain words. Change or remove anything.</p>
      <ul class="mem">${m.map(([, t, v, b]) => `<li><span>${t}</span><button data-a="go" data-v="${v}" aria-label="${b} ${t}">${b}</button></li>`).join("")}
      ${S.SCALES.filter(([k]) => s.feel[k] !== undefined).map(([k, l]) => `<li><span>${l}: ${S.FEEL_WORD[s.feel[k]]}</span><button data-a="unfeel" data-v="${k}" aria-label="Forget: ${l}">Forget</button></li>`).join("")}
      ${s.learned.map((l, i) => `<li><span>${l.text}</span><button data-a="forget" data-v="${i}" aria-label="Forget: ${l.text}">Forget</button></li>`).join("")}</ul>
      ${s.learned.length ? "" : `<p style="margin-top:12px">Nothing learned from meals yet. Order a lunch and rate it.</p>`}
      <div class="lab">Your week</div><div class="week">${wk.map((d) => `<div class="${d.now ? "now" : ""}">${d.l}<span ${d.m ? `role="img" aria-label="${d.m}"` : ""}>${d.m ? face(d.m) : ""}</span></div>`).join("")}</div>
      ${s.log.slice(-3).reverse().map((l) => `<div class="line"><b>${dish(l.dish).name}</b><span>${l.day === day() ? "Today" : new Date(l.day).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span></div>`).join("")}
      <div class="push"><button class="btn plain wide sm" data-a="reset">Forget everything and start again</button></div>`;
    },
  };

  const SETUP = ["spice", "cuisine", "diet"];
  const tabOf = (v) => (v === "dish" ? "today" : ["ticket", "rate"].includes(v) ? "tray" : v);
  const groupOf = (v) => (SETUP.includes(v) ? "spice" : v === "memory" ? "memory" : v === "chat" ? "chat" : "");
  function drawPhone(top) {
    if (["ticket", "rate"].includes(s.view) && !s.order) s.view = "today";
    if (!VIEWS[s.view]) s.view = "spice";
    const old = phone.querySelector(".scr"), y = old && !top ? old.scrollTop : 0, f = document.activeElement, inside = phone.contains(f);
    const key = inside && f.dataset ? `[data-a="${f.dataset.a}"][data-v="${CSS.escape(f.dataset.v || "")}"]` : null, sKey = inside && f.dataset.s;
    phone.innerHTML = `<div class="scr" tabindex="-1">${VIEWS[s.view]()}</div>` +
      (s.view === "chat" ? `<form class="say"><input id="say" type="text" autocomplete="off" maxlength="160" aria-label="Tell SmaTaste what you feel like" placeholder="Something warm" value="${esc(s.draft)}"><button class="btn">Send</button></form>` : "") +
      (s.onboarded ? `<nav class="tabs" aria-label="App">${[["today", "Today"], ["chat", "Ask"], ["tray", "Tray"], ["memory", "Memory"]].map(([k, l]) => `<button data-a="go" data-v="${k}" ${tabOf(s.view) === k ? 'aria-current="page"' : ""}>${l}</button>`).join("")}</nav>` : "");
    const scr = phone.querySelector(".scr"); scr.scrollTop = s.view === "chat" ? scr.scrollHeight : y;
    if (inside) { const t = (!top && key && phone.querySelector(key)) || (sKey && phone.querySelector(`[data-s="${sKey}"]`)) || (s.view === "chat" && phone.querySelector("#say")) || scr; t.focus({ preventScroll: true }); }
    if (s.view === "spice") showHeat();
    document.querySelectorAll("[data-jump]").forEach((b) => b.setAttribute("aria-pressed", groupOf(s.view) === b.dataset.jump));
  }
  function showHeat() {
    document.getElementById("heat-o").textContent = S.SPICE[s.spice]; document.getElementById("heat-n").textContent = S.SPICE_NOTE[s.spice];
    document.getElementById("heat").setAttribute("aria-valuetext", S.SPICE[s.spice]);
    const c = ["#BACC76", "#D6E789", "#FBD87B", "#F2A65A", "#D9583B"];
    phone.querySelectorAll("[data-p]").forEach((p) => { p.style.background = +p.dataset.p <= s.spice ? c[p.dataset.p] : ""; });
  }

  function kitchenBody() {
    const k = s.k, fc = S.forecast(k.covers, k.buffer, s.order), kg = (n) => n.toFixed(1) + " kg";
    if (k.tab === "need") {
      const buy = fc.filter((f) => f.buy > 0.05), spare = fc.slice().sort((a, b) => b.spare - a.spare)[0];
      return `<p class="sum">${buy.length ? `Order ${buy.length} ingredients for tomorrow, starting with ${kg(buy[0].buy)} of ${buy[0].name.toLowerCase()}.` : "Stock covers tomorrow. Nothing to order."}${spare.spare > 1 ? ` There is ${kg(spare.spare)} of ${spare.name.toLowerCase()} to use up.` : ""}</p>
      <table><thead><tr><th scope="col">Ingredient</th><th scope="col">Needed</th><th scope="col">In stock</th><th scope="col">To order</th></tr></thead><tbody>
      ${(k.all ? fc : fc.filter((f) => f.buy > 0.05 || f.yours)).map((f) => `<tr><td>${f.name}${f.yours ? '<span class="you">In your order</span>' : ""}</td><td>${kg(f.need)}</td><td>${kg(f.stock)}</td><td>${f.buy > 0.05 ? `<span class="buy">${kg(f.buy)}</span>` : '<span class="ok">Enough</span>'}</td></tr>`).join("")}</tbody></table><button class="chip more" data-k="all" style="background:var(--paper)">${k.all ? "Show fewer" : `Show all ${fc.length} ingredients`}</button>`;
    }
    const tr = S.trend(s.order, s.log), list = S.ideas(fc, tr).filter((i) => !k.plan.includes(i.id)), i = list.length ? list[k.idea % list.length] : null;
    return `<div class="trend"><div><h3>What diners are asking for</h3><div class="key"><span>This week</span><span class="was">Last week</span></div>
      ${tr.map((t) => `<div class="bar"><div class="t"><div>${t.label}${t.yours ? '<span class="you">Includes you</span>' : ""}</div><span>${t.now}, was ${t.was}</span></div><i style="width:${t.now}%"></i><i class="was" style="width:${t.was}%"></i></div>`).join("")}
      <p class="note" style="margin-top:20px">Requests per 100 diners. One person can ask for more than one thing.</p></div>
      <div><div class="idea" aria-live="polite">${i ? `<p>Recipe idea for next week</p><h4>${i.name}</h4><ul>${i.why.map((w) => `<li>${w}</li>`).join("") || "<li>Nothing strong behind this one. It is here for variety.</li>"}</ul><p>${i.note}</p>
      <div class="actions" style="margin-top:20px"><button class="btn sm" data-k="add" data-v="${i.id}">Add to draft menu</button>${list.length > 1 ? `<button class="btn plain sm" data-k="next">Show another</button>` : ""}</div>` : "<h4>All ideas are on the draft menu</h4>"}</div>
      ${k.plan.length ? `<div class="plan"><h3>Draft menu</h3>${k.plan.map((id) => { const n = S.ideas(fc, tr).find((x) => x.id === id); return `<div class="line"><span style="color:inherit">${n.name}</span><button data-k="drop" data-v="${id}" style="font-weight:700;min-height:44px" aria-label="Remove ${n.name}">Remove</button></div>`; }).join("")}</div>` : ""}</div></div>`;
  }
  function drawKitchen() {
    const k = s.k, f = document.activeElement, key = tablet.contains(f) && f.dataset.k ? `[data-k="${f.dataset.k}"]${f.dataset.v ? `[data-v="${f.dataset.v}"]` : ""}` : null;
    tablet.innerHTML = `<div class="seg" role="group" aria-label="Kitchen view">${[["need", "Forecast ingredients"], ["taste", "Flavour trend and recipes"]].map(([v, l]) => `<button class="chip" data-k="tab" data-v="${v}" aria-pressed="${k.tab === v}">${l}</button>`).join("")}</div>
      ${k.tab === "need" ? `<div class="ctl"><div><label for="covers">Lunches expected tomorrow</label><br><output id="cov-o">${k.covers}</output><input type="range" id="covers" min="120" max="420" step="10" value="${k.covers}"></div>
      <div role="group" aria-label="Safety margin"><b>Safety margin</b><div class="seg" style="margin-top:8px">${[0, 5, 10].map((b) => `<button class="chip" data-k="buffer" data-v="${b}" aria-pressed="${k.buffer === b}">${b}%</button>`).join("")}</div></div></div>` : ""}
      <div id="kbody">${kitchenBody()}</div>`;
    if (key) (tablet.querySelector(key) || tablet.querySelector('[aria-pressed="true"]')).focus({ preventScroll: true });
  }
  const save = () => { window.dispatchEvent(new Event("smataste")); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private mode: keep going without saving */ } };
  function set(p, top) { Object.assign(s, p); save(); drawPhone(top); drawKitchen(); }
  const toggle = (a, v) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]);

  function ask(text) {
    text = text.trim(); if (!text) return;
    const { patch, got } = S.understand(s, text), next = { ...s, ...patch }, opts = S.recommend(next).slice(0, 3).map((d) => d.id);
    const reply = got.length ? { it: `Got it: ${got.join(", ")}. These fit best today.`, opts } : { it: "I did not catch a taste, diet or mood in that. Try words like light, spicy, protein, vegan, no fish or rough day." };
    set({ ...patch, onboarded: true, draft: "", chat: [...s.chat, { me: text }, reply].slice(-12) });
  }
  const ACT = {
    go: (v) => set({ view: v }, true),
    done: () => set({ onboarded: true, skipped: [], view: "today" }, true),
    cuisine: (v) => set({ cuisines: toggle(s.cuisines, v), skipped: [] }), diet: (v) => set({ diet: v, skipped: [] }), avoid: (v) => set({ avoid: toggle(s.avoid, v), skipped: [] }),
    mood: (v) => set({ mood: v, moods: { ...s.moods, [day()]: v }, skipped: [] }), goal: (v) => set({ goal: v, skipped: [] }), after: (v) => set({ after: v, skipped: [] }), slot: (v) => set({ slot: v }),
    skip: (v) => { const left = S.recommend(s).length; set({ skipped: left <= 1 ? [] : [...s.skipped, v] }, true); },
    tray: (v) => set({ tray: { dish: v, ...S.extras(s) }, view: "tray", onboarded: true }, true), ask,
    order: () => set({ order: { dish: s.tray.dish, slot: s.slot, goal: s.goal }, tray: null, view: "ticket" }, true),
    rate: (v) => {
      const d = dish(s.order.dish), L = { loved: { dish: d.id, w: 2, text: `Loved the ${d.name.toLowerCase()}` }, no: { dish: d.id, w: -6, text: `Did not enjoy the ${d.name.toLowerCase()}` }, hot: { heat: -1, text: `${d.name} was too spicy, so one step milder` }, mild: { heat: 1, text: `${d.name} was too mild, so one step hotter` }, heavy: { tag: "light", w: 1.5, text: `${d.name} was too heavy, so lighter plates first` } }[v];
      set({ learned: L ? [...s.learned.filter((x) => x.text !== L.text), L] : s.learned, log: [...s.log, { dish: d.id, day: day(), rate: v }].slice(-20), moods: { ...s.moods, [day()]: s.mood }, skipped: [], view: "memory" }, true);
    },
    unfeel: (v) => { const feel = { ...s.feel }; delete feel[v]; set({ feel, skipped: [] }); },
    forget: (v) => set({ learned: s.learned.filter((_, i) => i !== +v) }),
    reset: () => { const k = s.k; s = Object.assign({}, S.INIT, { k }); set({}, true); },
  };
  phone.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) ACT[b.dataset.a](b.dataset.v); });
  phone.addEventListener("submit", (e) => { e.preventDefault(); ask(document.getElementById("say").value); });
  phone.addEventListener("input", (e) => {
    if (e.target.id === "heat") { s.spice = +e.target.value; s.learned = s.learned.filter((l) => !l.heat); s.skipped = []; save(); showHeat(); }
    if (e.target.id === "say") { s.draft = e.target.value; save(); }
  });
  phone.addEventListener("change", (e) => { if (e.target.dataset.s) set({ tray: { ...s.tray, [e.target.dataset.s]: e.target.value } }); });
  document.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => {
    set({ view: b.dataset.jump }, true);
    if (matchMedia("(max-width:1000px)").matches) phone.scrollIntoView({ block: "start" });
  }));
  tablet.addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]"); if (!b) return; const k = s.k, v = b.dataset.v;
    ({ tab: () => { k.tab = v; }, buffer: () => { k.buffer = +v; }, all: () => { k.all = !k.all; }, next: () => { k.idea++; }, add: () => { k.plan = [...k.plan, v]; k.idea = 0; }, drop: () => { k.plan = k.plan.filter((x) => x !== v); } })[b.dataset.k](); save(); drawKitchen();
  });
  tablet.addEventListener("input", (e) => { if (e.target.id === "covers") { s.k.covers = +e.target.value; document.getElementById("cov-o").textContent = s.k.covers; document.getElementById("kbody").innerHTML = kitchenBody(); save(); } });
  window.SmaTasteApp = { state: () => s, set, redraw: drawKitchen, save, art };
  drawPhone(true); drawKitchen();
})();

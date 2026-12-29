/* Cocereb prototype: ask, plan, listen, answer back, conclude. */
{
  const T = window.Talk, $ = (id) => document.getElementById(id), KEY = "cocereb.1";
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const svg = (d, f) => `<svg viewBox="0 0 24 24" fill="${f ? "currentColor" : "none"}" stroke="${f ? "none" : "currentColor"}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    heart: svg('<path fill="#e5263c" d="M12 20.5C5 15.6 2.5 12.300 2.500 8.800A5 5 0 0 1 12 6.700a5 5 0 0 1 9.500 2.100c0 3.500-2.500 6.800-9.500 11.700z"/>', 1),
    spark: svg('<path fill="#8fae00" d="M12 1.500l2.600 7.900 7.900 2.600-7.900 2.600L12 22.500l-2.600-7.900L1.500 12l7.900-2.600z"/>', 1),
    ask: svg('<path d="M8 8.500a4 4 0 1 1 5.600 3.700c-1.100.5-1.600 1.300-1.600 2.600M12 19.500v.01"/>'),
    ear: svg('<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>'),
    dots: svg('<circle cx="5" cy="12" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="19" cy="12" r="2.300"/>', 1),
    drop: svg('<path fill="#4b8fd6" d="M12 2.500s7 7.300 7 12a7 7 0 0 1-14 0c0-4.700 7-12 7-12z"/>', 1),
    rain: svg('<path d="M7 15a4.500 4.500 0 0 1 .5-9 5.500 5.500 0 0 1 10.300 1.700A3.700 3.700 0 0 1 17.500 15M8 19l-.7 2M12.500 18l-.9 3M17 19l-.7 2"/>'),
    bang: svg('<path stroke="#e5321c" stroke-width="3.400" d="M12 4v10M12 19.500v.01"/>'),
    up: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'), down: svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),
    minus: svg('<path d="M6 12h12"/>'), plus: svg('<path d="M12 6v12M6 12h12"/>'),
    mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'),
  };
  const FEEL = { calm: "", listen: "is listening", think: "is thinking", speak: "", happy: "is happy", excited: "is excited", curious: "is curious", worried: "is worried", sad: "is a little hurt", annoyed: "is annoyed", surprised: "did not expect that" };

  const fresh = () => ({ view: "home", role: "innovate", draft: "", sid: null, q: "", order: [], people: ["Ana", "Ben", "Chidi"], turns: [], at: 0, by: "Ana", conclusion: "" });
  let S = fresh();
  try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (e) { /* start again */ }
  if (!T.ROLES[S.role] || !["home", "plan", "session", "end", "meet"].includes(S.view)) S = fresh();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } };
  const talk = () => T.SAMPLES.find((s) => s.id === S.sid) || T.guide(S.q);

  const main = new Orb($("orb"), S.role);
  $("dock").innerHTML = Object.entries(T.ROLES).map(([k, r]) => `<button data-dock="${k}"><canvas></canvas>${r.name}</button>`).join("");
  const minis = Object.fromEntries([...document.querySelectorAll("[data-dock]")].map((b) => [b.dataset.dock, new Orb(b.firstChild, b.dataset.dock)]));

  let timers = [], sound = false, rec = null, pokes = 0;
  const wait = (ms, f) => timers.push(setTimeout(f, still.matches ? Math.min(ms, 60) : ms));
  const clear = () => { timers.forEach(clearTimeout); timers = []; if (window.speechSynthesis) speechSynthesis.cancel(); if (rec) rec.abort(); };

  function feel(mood, role = S.role) {
    S.role = role; main.set(role, mood); document.body.dataset.role = role; document.body.dataset.mood = mood;
    const icon = ICON[MOODS[mood].icon]; $("bubble").classList.toggle("off", !icon); if (icon) $("bubble").innerHTML = icon;
    $("feel").textContent = FEEL[mood] ? `${T.ROLES[role].name} ${FEEL[mood]}` : "";
    document.querySelector("meta[name=theme-color]").content = getComputedStyle(document.body).getPropertyValue("--field").trim();
    $("poke").setAttribute("aria-label", `Say hello to ${T.ROLES[role].name}`);
  }
  function speak(text, role) {
    if (!sound || !window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text), r = T.ROLES[role]; u.lang = "en-GB"; u.pitch = r.pitch; u.rate = r.rate; speechSynthesis.speak(u);
  }
  function dock() {
    for (const b of document.querySelectorAll("[data-dock]")) {
      const k = b.dataset.dock, on = S.view === "session", heard = S.turns.some((t) => t.role === k && t.done);
      b.setAttribute("aria-current", String((on || S.view === "meet" || S.view === "home") && k === S.role));
      b.classList.toggle("done", (on || S.view === "end") && heard);
      b.classList.toggle("out", on && k !== "conduct" && !S.order.includes(k));
      b.setAttribute("aria-label", T.ROLES[k].name + (heard && on ? ", heard" : ""));
    }
  }
  const panel = (html, focus = true) => { $("panel").innerHTML = html; if (focus) $("panel").focus({ preventScroll: true }); };
  function go(view, extra = {}) { clear(); Object.assign(S, { view }, extra); save(); draw(); scrollTo(0, 0); }

  /* ---------- views ---------- */
  function draw(focus = true) {
    document.body.dataset.view = S.view; $("panel").className = "panel turn" + (S.view === "end" ? " end" : "");
    $("meet").setAttribute("aria-pressed", String(S.view === "meet"));
    for (const k in minis) minis[k].set(k, "calm");
    ({ home, plan, session, end, meet })[S.view](focus); dock();
  }

  function home(focus) {
    feel("calm");
    panel(`<h1>Can AI make us think better, or not think at all?</h1>
      <p class="lead">Bring one question. Six voices take turns to stretch it. None of them will answer it for you.</p>
      <form id="ask"><label class="label" for="q" style="display:block;margin-bottom:8px">What is your group stuck on?</label>
      <textarea id="q" rows="2" maxlength="160" placeholder="Write a real question">${esc(S.draft)}</textarea>
      <div class="row"><button class="btn">Bring in the voices</button></div></form>
      <p class="label">Or try a sample session</p>
      <ul class="asks">${T.SAMPLES.map((s) => `<li><button data-sample="${s.id}">${s.q}</button></li>`).join("")}</ul>`, focus);
    if (still.matches) return;
    const ks = Object.keys(T.ROLES), tick = () => wait(4200, () => { if (document.activeElement !== $("q")) { feel("calm", ks[(ks.indexOf(S.role) + 1) % 6]); dock(); } tick(); });
    tick();
  }

  function plan(focus) {
    feel("listen", "conduct"); const out = T.ORDER.filter((r) => !S.order.includes(r));
    const line = (r, i) => `<li class="${i < 0 ? "out" : ""}"><b>${T.ROLES[r].name}<span>${T.ROLES[r].job}</span></b>${i < 0 ? "" : `<button class="ico" data-move="${r}" data-by="-1" aria-label="Move ${T.ROLES[r].name} earlier" ${i ? "" : "disabled"}>${ICON.up}</button><button class="ico" data-move="${r}" data-by="1" aria-label="Move ${T.ROLES[r].name} later" ${i < S.order.length - 1 ? "" : "disabled"}>${ICON.down}</button>`}<button class="ico" data-flip="${r}" aria-label="${i < 0 ? "Bring in" : "Leave out"} ${T.ROLES[r].name}" ${i >= 0 && S.order.length < 3 ? "disabled" : ""}>${i < 0 ? ICON.plus : ICON.minus}</button></li>`;
    panel(`<h2>${esc(S.q)}</h2><p class="lead">${T.opening(talk(), S.order)}</p>
      <ol class="plan">${S.order.map(line).join("")}${out.map((r) => line(r, -1)).join("")}</ol>
      <p class="label">Who is in the room?</p>
      <div class="people">${S.people.map((p) => `<button data-drop="${esc(p)}" aria-label="Remove ${esc(p)}">${esc(p)}</button>`).join("")}${S.people.length < 5 ? `<form id="add" style="margin:0;padding:0;background:none"><input type="text" id="person" maxlength="16" placeholder="Add a name" aria-label="Add a name"></form>` : ""}</div>
      <p class="hint">Tap a name to remove it. Conduct keeps track of who has not been heard.</p>
      <div class="row"><button class="btn" id="begin">Start with ${T.ROLES[S.order[0]].name}</button></div>`, focus);
  }

  function session(focus) {
    const role = S.role, t = T.turn(talk(), role), past = S.turns.find((x) => x.role === role);
    const heard = !!past, left = S.order.filter((r) => !S.turns.some((x) => x.role === r) && r !== role), next = left[0];
    const words = t.say.split(" ").map((w) => `<i class="${heard ? "on" : ""}">${w}</i>`).join(" ");
    panel(`<p class="name">${T.ROLES[role].name}</p><p class="job">${esc(S.q)}</p>
      <p class="say" id="say">${words}</p><div id="after" ${heard ? "" : "hidden"}><p class="ask">${t.ask}</p>
      <div class="row" role="group" aria-label="Your reaction">${Object.entries(T.STANCES).map(([k, v]) => `<button class="btn line" data-stance="${k}" aria-pressed="${past?.stance === k}">${v}</button>`).join("")}</div>
      <p class="reply" id="reply" aria-live="polite" ${past?.stance ? "" : "hidden"}>${past?.stance ? t.replies[past.stance] : ""}</p>
      <div class="compose"><textarea id="note" rows="2" maxlength="280" aria-label="Your group's note" placeholder="Write your group's note before the next voice">${esc(past?.note || "")}</textarea>${window.SpeechRecognition || window.webkitSpeechRecognition ? `<button class="ico" id="mic" aria-pressed="false" aria-label="Dictate the note">${ICON.mic}</button>` : ""}</div>
      ${S.people.length > 1 ? `<div class="people" role="group" aria-label="Who said it">${S.people.map((p) => `<button data-by-name="${esc(p)}" aria-pressed="${(past?.by || S.by) === p}">${esc(p)}</button>`).join("")}</div>` : ""}
      <div class="row"><button class="btn" id="next">${next ? `Hear ${T.ROLES[next].name}` : "Let Conduct close"}</button></div></div>`, focus);
    $("panel").dataset.next = next || "";
    const show = () => { $("after").hidden = false; $("after").classList.add("turn"); };
    const settle = () => { feel(past?.stance ? T.mood(role, past.stance) : "listen", role); crowd(role); };
    if (heard) return settle();
    S.turns.push({ role, stance: "", note: "", by: S.by, done: true }); save();
    feel("think", role); crowd(role);
    wait(1100, () => {
      feel("speak", role); speak(t.say + " " + t.ask, role);
      const w = [...document.querySelectorAll("#say i")]; w.forEach((x, i) => wait(i * 85, () => x.classList.add("on")));
      wait(w.length * 85 + 250, () => { show(); feel("listen", role); });
    });
  }
  // The other five react to whoever is speaking.
  const CROWD = { critic: { optimise: "worried", empathy: "worried", facts: "curious", innovate: "annoyed", conduct: "listen" }, optimise: { critic: "annoyed", innovate: "excited", empathy: "happy", facts: "curious" }, innovate: { optimise: "excited", critic: "worried", facts: "surprised", empathy: "curious" }, empathy: { optimise: "happy", critic: "calm", facts: "listen", innovate: "listen" }, facts: { critic: "happy", innovate: "think", optimise: "listen" }, conduct: {} };
  const crowd = (role) => { for (const k in minis) minis[k].set(k, k === role ? "calm" : CROWD[role][k] || "listen"); };
  const mine = () => S.turns.find((t) => t.role === S.role);

  function end(focus) {
    const s = talk(), c = T.closing(S.turns, S.people, S.order); feel(c.open.length ? "curious" : "happy", "conduct");
    panel(`<h2>${esc(S.q)}</h2><p class="lead">${esc(c.text)}</p>
      <ul class="ledger">${S.turns.map((t) => `<li><b>${T.ROLES[t.role].name}</b><div><p>${s[t.role][1]}</p>${t.note ? `<p>${t.by && S.people.length > 1 ? esc(t.by) + ": " : ""}${esc(t.note)}</p>` : `<p class="open">Still open, no note yet</p>`}${t.stance ? `<p class="open">You said: ${T.STANCES[t.stance].toLowerCase()}</p>` : ""}</div></li>`).join("")}</ul>
      <p class="ask">${c.ask}</p>
      <div class="compose"><textarea id="mine" rows="3" maxlength="500" style="padding-right:18px" aria-label="Your conclusion" placeholder="Write it in your own words">${esc(S.conclusion)}</textarea></div>
      <div class="row"><button class="btn" id="copy">Copy the session</button>${c.open.length ? `<button class="btn line" data-dock-go="${c.open[0]}">Go back to ${T.ROLES[c.open[0]].name}</button>` : ""}<button class="btn line" id="again">New question</button></div>`, focus);
    speak(c.text + " " + c.ask, "conduct");
  }

  function meet(focus) {
    const r = T.ROLES[S.role]; feel("calm");
    const show = ["calm", "curious", "happy", "excited", "worried", "sad", "annoyed", "surprised"];
    panel(`<h1>${r.name}</h1><p class="job">${r.hat}, from Edward de Bono's Six Thinking Hats</p><p class="lead">${r.job}.</p>
      <p class="label">How does it feel?</p><div class="row" style="margin-top:8px">${show.map((m) => `<button class="btn line" data-mood="${m}" aria-pressed="${m === "calm"}">${m[0].toUpperCase() + m.slice(1)}</button>`).join("")}</div>
      <p class="label">In a session</p><p>${S.role === "conduct" ? "It suggests the order, notices who has not spoken, and closes without giving an answer." : `Agree and it is happy. Push back and it is ${FEEL[r.push].replace("is ", "") || "calm"}. Say you are not sure and it is ${FEEL[r.unsure].replace("is ", "")}.`}</p>
      <div class="row"><button class="btn" id="to-home">Bring a question</button></div>`, focus);
  }

  /* ---------- events ---------- */
  const start = (sid, q) => { const s = T.SAMPLES.find((x) => x.id === sid) || T.guide(q); go("plan", { sid, q: s.q, order: [...s.order], turns: [], conclusion: "", by: S.people[0] || "" }); };
  const call = (role) => { if (!S.order.includes(role) && role !== "conduct") S.order.push(role); role === "conduct" ? go("end") : go("session", { role }); };

  document.addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.id === "ask") { const v = $("q").value.trim(); if (!v) { $("q").focus(); feel("curious"); return; } S.draft = ""; start(null, v); }
    if (e.target.id === "add") { const v = $("person").value.trim(); if (v && !S.people.includes(v)) { S.people.push(v); S.by = S.by || v; save(); plan(false); $("person")?.focus(); } }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "q") S.draft = e.target.value;
    if (e.target.id === "note") { const m = mine(); m.note = e.target.value.trim(); m.by = m.by || S.by; if (!m.stance) feel("listen"); }
    if (e.target.id === "mine") S.conclusion = e.target.value;
    save();
  });
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if (d.sample) return start(d.sample);
    if (d.move) { const i = S.order.indexOf(d.move), j = i + +d.by;[S.order[i], S.order[j]] = [S.order[j], S.order[i]]; save(); plan(false); document.querySelector(`[data-move="${d.move}"]:not(:disabled)${d.by > 0 ? "[data-by='1']" : ""}`)?.focus(); return; }
    if (d.flip) { S.order = S.order.includes(d.flip) ? S.order.filter((r) => r !== d.flip) : [...S.order, d.flip]; save(); plan(false); document.querySelector(`[data-flip="${d.flip}"]`)?.focus(); return; }
    if (d.drop) { S.people = S.people.filter((p) => p !== d.drop); if (S.by === d.drop) S.by = S.people[0] || ""; save(); return plan(false); }
    if (d.dock) {
      if (S.view === "session") return d.dock === S.role ? hello() : call(d.dock);
      if (S.view === "end") return d.dock === "conduct" ? hello() : call(d.dock);
      if (S.view === "plan") return go("meet", { role: d.dock });
      if (S.view === "home") return go("meet", { role: d.dock });
      S.role = d.dock; save(); return draw(false);
    }
    if (d.dockGo) return call(d.dockGo);
    if (d.mood) { document.querySelectorAll("[data-mood]").forEach((x) => x.tagName === "BUTTON" && x.setAttribute("aria-pressed", String(x === b))); return feel(d.mood); }
    if (d.stance) {
      const m = mine(), t = T.turn(talk(), S.role); m.stance = d.stance; save(); clear();
      document.querySelectorAll("[data-stance]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      feel(T.mood(S.role, d.stance)); $("reply").hidden = false; $("reply").textContent = t.replies[d.stance]; speak(t.replies[d.stance], S.role); return;
    }
    if (d.byName) { S.by = d.byName; mine().by = d.byName; save(); document.querySelectorAll("[data-by-name]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); return; }
    switch (b.id) {
      case "home": case "to-home": case "again": return go("home", b.id === "again" ? { turns: [], conclusion: "", role: "innovate" } : {});
      case "meet": return go(S.view === "meet" ? "home" : "meet");
      case "begin": return go("session", { role: S.order[0], turns: [] });
      case "next": { const n = $("panel").dataset.next; return n ? call(n) : go("end"); }
      case "poke": return hello();
      case "info": return $("about").showModal();
      case "about-x": return $("about").close();
      case "sound": sound = !sound; b.setAttribute("aria-pressed", String(sound)); b.textContent = sound ? "Voice on" : "Voice off"; if (!sound && window.speechSynthesis) speechSynthesis.cancel(); else speak(S.view === "session" ? T.turn(talk(), S.role).say : "Hello. What is your group stuck on?", S.role); return;
      case "mic": return dictate(b);
      case "copy": try { await navigator.clipboard.writeText(T.asText(talk(), S.turns, S.people, S.conclusion)); b.textContent = "Copied"; } catch (x) { b.textContent = "Copying is blocked here"; } return;
    }
  });
  let calm; function hello() {
    pokes++; clearTimeout(calm); const back = document.body.dataset.mood;
    feel(pokes > 4 ? "annoyed" : pokes > 1 ? "happy" : "surprised");
    calm = setTimeout(() => { pokes = 0; feel(S.view === "session" ? (mine()?.stance ? T.mood(S.role, mine().stance) : "listen") : "calm"); }, 1900);
  }
  function dictate(b) {
    if (rec) return rec.stop();
    const R = window.SpeechRecognition || window.webkitSpeechRecognition; rec = new R(); rec.lang = "en-GB"; rec.interimResults = false;
    const n = $("note"); b.setAttribute("aria-pressed", "true"); feel("listen");
    rec.onresult = (e) => { n.value = (n.value + " " + e.results[0][0].transcript).trim().slice(0, 280); n.dispatchEvent(new Event("input", { bubbles: true })); };
    rec.onerror = (e) => { if (e.error !== "aborted") n.placeholder = "The microphone is not available. Please type."; };
    rec.onend = () => { rec = null; b.setAttribute("aria-pressed", "false"); };
    rec.start();
  }
  if (S.view === "session" && !mine()) S.view = "plan";
  draw(false);
}

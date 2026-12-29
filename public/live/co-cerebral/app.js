/* Cocereb prototype: ask, plan, think first, listen or call, answer back, conclude. */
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
    play: svg('<path d="M8 5.500v13l11-6.500z"/>', 1), pause: svg('<path d="M8.500 6v12M15.500 6v12"/>'), x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    phone: svg('<path d="M6 3.500h3l1.500 4.500-2 1.500a12 12 0 0 0 6 6l1.500-2 4.500 1.500v3a2.500 2.500 0 0 1-2.700 2.500A16 16 0 0 1 3.500 6.200 2.500 2.500 0 0 1 6 3.500z"/>'),
    keys: svg('<rect x="2.500" y="6" width="19" height="12" rx="3"/><path d="M6.500 10v.01M10 10v.01M14 10v.01M17.500 10v.01M8 14h8"/>'),
    mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'),
  };
  // One sign per way of thinking, so nobody has to learn the colours.
  const SIGN = {
    facts: svg('<path d="M9 6h11M9 12h11M9 18h11M4 6v.01M4 12v.01M4 18v.01"/>'),
    empathy: svg('<path d="M12 20C5.500 15.500 3 12.400 3 9a4.600 4.600 0 0 1 9-1.500A4.600 4.600 0 0 1 21 9c0 3.400-2.500 6.500-9 11z"/>'),
    optimise: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>'),
    critic: svg('<path d="M12 3.500l9.500 16.500h-19zM12 10v4.500M12 17.300v.01"/>'),
    innovate: svg('<path d="M9 17.500a6.500 6.500 0 1 1 6 0V19H9zM10 22h4"/>'),
    conduct: svg('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>'),
  };
  const FEEL = { calm: "", listen: "is listening", think: "is thinking", speak: "", happy: "is happy", excited: "is excited", curious: "is curious", worried: "is worried", sad: "is a little hurt", annoyed: "is annoyed", surprised: "did not expect that" };

  const fresh = () => ({ view: "home", role: "innovate", draft: "", sid: null, q: "", order: [], people: ["Ana", "Ben", "Chidi"], turns: [], by: "Ana", first: "", firstBy: "", sure0: 0, sure1: 0, conclusion: "" });
  let S = fresh();
  try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (e) { /* start again */ }
  if (!T.ROLES[S.role] || !["home", "plan", "first", "session", "call", "end", "meet"].includes(S.view)) S = fresh();
  let demo = null; // while the guided demo runs, nothing is saved
  const save = () => { if (demo) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } };
  const talk = () => T.SAMPLES.find((s) => s.id === S.sid) || T.guide(S.q);

  const main = new Orb($("orb"), S.role);
  $("dock").innerHTML = Object.entries(T.ROLES).map(([k, r]) => `<button data-dock="${k}"><span class="face"><canvas></canvas>${SIGN[k]}</span>${r.name}</button>`).join("");
  const minis = Object.fromEntries([...document.querySelectorAll("[data-dock]")].map((b) => [b.dataset.dock, new Orb(b.querySelector("canvas"), b.dataset.dock)]));

  let timers = [], sound = false, rec = null, pokes = 0, talkId = 0;
  const wait = (ms, f) => timers.push(setTimeout(f, still.matches ? Math.min(ms, 60) : ms));
  const later = (ms, f) => timers.push(setTimeout(f, ms)); // reading time, also with reduced motion
  const clear = () => { talkId++; timers.forEach(clearTimeout); timers = []; if (window.speechSynthesis) speechSynthesis.cancel(); if (rec) { rec.abort(); rec = null; } };

  function feel(mood, role = S.role) {
    S.role = role; main.set(role, mood); document.body.dataset.role = role; document.body.dataset.mood = mood;
    const icon = ICON[MOODS[mood].icon]; $("bubble").classList.toggle("off", !icon); if (icon) $("bubble").innerHTML = icon;
    $("feel").textContent = FEEL[mood] ? `${T.ROLES[role].name} ${FEEL[mood]}` : "";
    document.querySelector("meta[name=theme-color]").content = getComputedStyle(document.body).getPropertyValue("--field").trim();
    $("poke").setAttribute("aria-label", `Say hello to ${T.ROLES[role].name}`);
  }
  const voices = () => (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter((v) => /^en/.test(v.lang)); voices();
  function utter(text, role) {
    const u = new SpeechSynthesisUtterance(text), r = T.ROLES[role]; u.lang = "en-GB"; u.pitch = r.pitch; u.rate = r.rate;
    const good = voices().filter((v) => /Daniel|Serena|Kate|Karen|Moira|Tessa|Samantha|Google UK/.test(v.name)); if (good.length) u.voice = good[Object.keys(T.ROLES).indexOf(role) % good.length];
    speechSynthesis.speak(u); return u;
  }
  const speak = (text, role) => { if (sound && window.speechSynthesis) utter(text, role); };
  function dock() {
    for (const b of document.querySelectorAll("[data-dock]")) {
      const k = b.dataset.dock, on = S.view === "session" || S.view === "call", heard = S.turns.some((t) => t.role === k && t.done);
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
    ({ home, plan, first, session, call: phone, end, meet, before })[S.view](focus); dock();
  }

  function home(focus) {
    feel("calm");
    panel(`<h1>Can AI make us think better, or not think at all?</h1>
      <p class="lead">Bring one question. Six voices take turns to stretch it. None of them will answer it for you.</p>
      <div class="row"><button class="btn line" id="watch">${ICON.play}Watch the 90 second demo</button></div>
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
    const line = (r, i) => `<li class="${i < 0 ? "out" : ""}">${SIGN[r]}<b>${T.ROLES[r].name}<span>${T.ROLES[r].job}</span></b>${i < 0 ? "" : `<button class="ico" data-move="${r}" data-by="-1" aria-label="Move ${T.ROLES[r].name} earlier" ${i ? "" : "disabled"}>${ICON.up}</button><button class="ico" data-move="${r}" data-by="1" aria-label="Move ${T.ROLES[r].name} later" ${i < S.order.length - 1 ? "" : "disabled"}>${ICON.down}</button>`}<button class="ico" data-flip="${r}" aria-label="${i < 0 ? "Bring in" : "Leave out"} ${T.ROLES[r].name}" ${i >= 0 && S.order.length < 3 ? "disabled" : ""}>${i < 0 ? ICON.plus : ICON.minus}</button></li>`;
    panel(`<h2>${esc(S.q)}</h2><p class="lead">${T.opening(talk(), S.order)}</p>
      <ol class="plan">${S.order.map(line).join("")}${out.map((r) => line(r, -1)).join("")}</ol>
      <p class="label">Who is in the room?</p>
      <div class="people">${S.people.map((p) => `<button data-drop="${esc(p)}" aria-label="Remove ${esc(p)}">${esc(p)}</button>`).join("")}${S.people.length < 5 ? `<form id="add" style="margin:0;padding:0;background:none"><input type="text" id="person" maxlength="16" placeholder="Add a name" aria-label="Add a name"></form>` : ""}</div>
      <p class="hint">Tap a name to remove it. Conduct keeps track of who has not been heard.</p>
      <div class="row"><button class="btn" id="begin">Think first</button></div>`, focus);
  }

  const who = (now) => S.people.length > 1 ? `<div class="people" role="group" aria-label="Who said it">${S.people.map((p) => `<button data-by-name="${esc(p)}" aria-pressed="${now === p}">${esc(p)}</button>`).join("")}</div>` : "";
  const sure = (key) => `<div class="sure" role="group" aria-label="How sure are you?">${T.SURE.map((n, i) => `<button data-sure="${key}" data-n="${i + 1}" aria-pressed="${S[key] === i + 1}">${n}</button>`).join("")}</div>`;

  function first(focus) {
    feel("listen", "conduct"); const n = T.ROLES[S.order[0]].name;
    panel(`<h2>You go first</h2><p class="lead">${esc(S.q)}</p>
      <p>Write what you think now, before any voice speaks. We will come back to it at the end.</p>
      <div class="compose"><textarea id="first" rows="2" maxlength="280" style="padding-right:18px" aria-label="Your first thought" placeholder="Our first thought is">${esc(S.first)}</textarea></div>
      ${who(S.firstBy)}<p class="label">How sure are you?</p>${sure("sure0")}
      <p class="hint" id="nudge" aria-live="polite"></p>
      <div class="row"><button class="btn" id="hear">Hear ${n}</button><button class="btn line" id="dial">${ICON.phone}Call them</button><button class="btn line" id="blank">We do not know yet</button></div>`, focus);
  }
  const ready = () => { if (S.first && S.sure0) return true; feel("curious", "conduct"); $("nudge").textContent = S.first ? "Now say how sure you are." : "One line is enough. A wrong guess is fine."; if (!S.first) $("first").focus(); return false; };

  const nextUp = () => S.order.find((r) => r !== S.role && !S.turns.some((x) => x.role === r)) || "";
  const whyHtml = (t, past) => `<dl class="why"><dt>What I go on</dt><dd>${t.why[0]}</dd><dt>What I assume</dt><dd>${past?.struck ? `<s>${t.why[1]}</s>` : t.why[1]} <button id="strike" class="btn line" aria-pressed="${!!past?.struck}">${past?.struck ? "Put it back" : "Strike it out"}</button></dd><dt>What would change my mind</dt><dd>${t.why[2]}</dd></dl>`;

  function session(focus) {
    const role = S.role, t = T.turn(talk(), role), past = S.turns.find((x) => x.role === role);
    const heard = !!past, next = nextUp();
    const words = t.say.split(" ").map((w) => `<i class="${heard ? "on" : ""}">${w}</i>`).join(" ");
    panel(`<div class="top"><p class="name">${SIGN[role]}${T.ROLES[role].name}</p><button class="btn line" id="dial">${ICON.phone}Call</button></div><p class="job">${esc(S.q)}</p>
      <p class="say" id="say">${words}</p><div id="after" ${heard ? "" : "hidden"}><p class="ask">${t.ask}</p>
      <div class="row" role="group" aria-label="Your reaction">${Object.entries(T.STANCES).map(([k, v]) => `<button class="btn line" data-stance="${k}" aria-pressed="${past?.stance === k}">${v}</button>`).join("")}<button class="btn line" id="why" aria-expanded="false">Why do you say that?</button></div>
      <div id="trace" hidden>${whyHtml(t, past)}</div>
      <p class="reply" id="reply" aria-live="polite" ${past?.stance ? "" : "hidden"}>${past?.stance ? t.replies[past.stance] : ""}</p>
      <div class="compose"><textarea id="note" rows="2" maxlength="280" aria-label="Your group's note" placeholder="Write your group's note before the next voice">${esc(past?.note || "")}</textarea>${window.SpeechRecognition || window.webkitSpeechRecognition ? `<button class="ico" id="mic" aria-pressed="false" aria-label="Dictate the note">${ICON.mic}</button>` : ""}</div>
      ${who(past?.by || S.by)}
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
    const said = T.share(s, S), top = Math.max(1, ...said.map((x) => x.words)), ours = said.filter((x) => !x.voice).reduce((n, x) => n + x.words, 0), theirs = said.at(-1).words;
    panel(`<h2>${esc(S.q)}</h2><p class="lead">${esc(c.text)}</p>
      ${S.first ? `<p class="label">Where you started${S.sure0 ? ", " + T.SURE[S.sure0 - 1].toLowerCase() : ""}</p><p>${esc(S.first)}</p>` : ""}
      <p class="ask">${c.ask}</p>
      <div class="compose"><textarea id="mine" rows="3" maxlength="500" style="padding-right:18px" aria-label="Your conclusion" placeholder="Write it in your own words">${esc(S.conclusion)}</textarea></div>
      ${sure("sure1")}<p class="hint" id="shift" aria-live="polite">${T.shift(S.sure0, S.sure1)}</p>
      <p class="label">Who wrote what, in words</p>
      <ul class="bars">${said.map((x) => `<li class="${x.voice ? "voice" : ""}"><span>${esc(x.name)}</span><i style="--w:${x.words / top}"></i><b>${x.words}</b></li>`).join("")}</ul>
      <p class="hint">${theirs > ours ? "The voices still said more than you did. Next time, interrupt us." : "You said more than the voices did. That is the point."}</p>
      <ul class="ledger">${S.turns.map((t) => `<li><b>${SIGN[t.role]}${T.ROLES[t.role].name}</b><div><p>${s[t.role][1]}</p>${t.note ? `<p>${t.by && S.people.length > 1 ? esc(t.by) + ": " : ""}${esc(t.note)}</p>` : `<p class="open">Still open, no note yet</p>`}${t.stance ? `<p class="open">You said: ${T.STANCES[t.stance].toLowerCase()}</p>` : ""}${t.struck ? `<p class="open">You struck out: ${T.turn(s, t.role).why[1]}</p>` : ""}</div></li>`).join("")}</ul>
      <div class="row"><button class="btn" id="copy">Copy the session</button>${c.open.length ? `<button class="btn line" data-dock-go="${c.open[0]}">Go back to ${T.ROLES[c.open[0]].name}</button>` : ""}<button class="btn line" id="again">New question</button></div>`, focus);
    speak(c.text + " " + c.ask, "conduct");
  }

  /* ---------- the call ---------- */
  let since = 0, talking = false, micOn = false;
  const cap = (t, you) => { const c = $("cap"); if (c) { c.textContent = t; c.classList.toggle("you", !!you); } };
  // Says one sentence at a time with a caption. Runs on reading time when there is no sound.
  function sayAll(text, role, done) {
    const parts = text.match(/[^.?!]+[.?!]+/g) || [text], my = ++talkId; let i = 0; talking = true;
    const step = () => {
      if (my !== talkId) return; if (i >= parts.length) { talking = false; return done(); }
      const line = parts[i++].trim(), n = line.split(" ").length; cap(line);
      if (!sound || !voices().length) return later(900 + n * 240, step);
      let over = false; const on = () => { if (!over) { over = true; step(); } }, u = utter(line, role); u.onend = u.onerror = on; later(3000 + n * 700, on);
    }; step();
  }
  function phone(focus) {
    const role = S.role, t = T.turn(talk(), role); let m = mine(); if (!m) { m = { role, stance: "", note: "", by: S.by, done: true }; S.turns.push(m); save(); }
    if (!since) since = Date.now(); const next = nextUp();
    panel(`<div class="top"><p class="name">${SIGN[role]}${T.ROLES[role].name}</p><p id="clock"></p></div>
      <p class="say cap" id="cap" aria-live="polite"></p>
      <div class="row chips quick" role="group" aria-label="Quick answers">${Object.entries(T.STANCES).map(([k, v]) => `<button class="btn line" data-say="${k}">${v}</button>`).join("")}<button class="btn line" data-say="why">Why?</button></div>
      <form id="typed" hidden><input type="text" id="line" maxlength="280" autocomplete="off" aria-label="Type your answer" placeholder="Type your answer"><button class="btn">Send</button></form>
      <div class="keys"><button class="ico" id="keys" aria-expanded="false" aria-label="Type instead">${ICON.keys}</button><button class="ico big" id="talk" aria-pressed="false" aria-label="Talk">${ICON.mic}</button><button class="ico off" id="hang" aria-label="End the call">${ICON.phone}</button></div>
      <div class="row chips"><button class="btn" id="next">${next ? `Hear ${T.ROLES[next].name}` : "Let Conduct close"}</button></div>`, focus);
    $("panel").dataset.next = next; clock(); crowd(role); feel("think", role); cap("");
    later(700, () => { feel("speak"); sayAll(t.say + " " + t.ask, role, () => listen()); });
  }
  const clock = () => { const c = $("clock"); if (c) { const s = Math.floor((Date.now() - since) / 1000); c.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); } };
  setInterval(() => { if (S.view === "call") clock(); else if (!demo) since = 0; }, 500);
  function listen() { talking = false; feel("listen"); if (micOn) hearYou(); }
  function answer(text, by) {
    const m = mine(), t = T.turn(talk(), S.role), h = T.hear(text); clear(); talking = false;
    if (h.next) return $("next").click();
    if (h.end) return go("end");
    if (h.why) { feel("curious"); return sayAll(`Here is what I go on. ${t.why[0]} Here is what I assume. ${t.why[1]} What would change my mind? ${t.why[2]}`, S.role, listen); }
    if (h.stance) m.stance = h.stance;
    if (h.note) { m.note = (m.note ? m.note + " " : "") + h.note; m.by = by || S.by; }
    save(); cap(text, true); feel("think");
    later(900, () => { feel(h.stance ? T.mood(S.role, h.stance) : "curious"); sayAll(h.stance ? t.replies[h.stance] : T.ACK[S.role], S.role, () => { if (micOn) listen(); }); });
  }
  function hearYou() {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition, no = (why) => { micOn = false; cap(why); typeOpen(true); };
    if (!R) return no("This browser cannot listen. Type your answer instead.");
    if (talking) clear(); talking = false; feel("listen"); cap("Listening. Say yes, no, why, or anything you think.");
    const my = rec = new R(), b = $("talk"); my.lang = "en-GB"; my.interimResults = true; let text = "", bad = "";
    my.onresult = (e) => { text = [...e.results].map((x) => x[0].transcript).join(" ").trim(); cap(text, true); };
    my.onerror = (e) => { bad = e.error; };
    my.onend = () => { if (rec !== my) return; rec = null; b.setAttribute("aria-pressed", "false"); if (text) return answer(text); if (bad && bad !== "no-speech" && bad !== "aborted") return no("The microphone is not available. Type your answer instead."); cap("I did not catch that. Tap the microphone and try again."); };
    b.setAttribute("aria-pressed", "true"); try { my.start(); } catch (e) { rec = null; no("The microphone is not available. Type your answer instead."); }
  }
  function typeOpen(on) { $("typed").hidden = !on; document.querySelector(".quick").hidden = on; $("keys").setAttribute("aria-expanded", String(on)); if (on && !demo) $("line").focus(); }
  // iPhone only allows sound that starts inside a tap, so the first word is spoken in one.
  function dial() {
    if (!demo) { sound = true; const b = $("sound"); b.setAttribute("aria-pressed", "true"); b.textContent = "Voice on"; }
    since = Date.now(); micOn = false; go("call", { role: S.view === "first" ? S.order[0] : S.role }); speak(T.ROLES[S.role].name + ".", S.role);
  }

  function meet(focus) {
    const r = T.ROLES[S.role]; feel("calm");
    const show = ["calm", "curious", "happy", "excited", "worried", "sad", "annoyed", "surprised"];
    panel(`<h1 class="name">${SIGN[S.role]}${r.name}</h1><p class="job">${r.hat}, from Edward de Bono's Six Thinking Hats</p><p class="lead">${r.job}.</p>
      <p class="label">How does it feel?</p><div class="row" style="margin-top:8px">${show.map((m) => `<button class="btn line" data-mood="${m}" aria-pressed="${m === "calm"}">${m[0].toUpperCase() + m.slice(1)}</button>`).join("")}</div>
      <p class="label">In a session</p><p>${S.role === "conduct" ? "It suggests the order, notices who has not spoken, and closes without giving an answer." : `Agree and it is happy. Push back and it is ${FEEL[r.push].replace("is ", "") || "calm"}. Say you are not sure and it is ${FEEL[r.unsure].replace("is ", "")}.`}</p>
      <div class="row"><button class="btn" id="to-home">Bring a question</button></div>`, focus);
  }

  /* ---------- guided demo ---------- */
  function before() {
    feel("calm", "facts");
    panel(`<h2>A usual AI chat</h2><p class="lead">${esc(S.q)}</p>
      <div class="usual"><p>Yes, with clear conditions. Here is a complete essay policy for your group, with an introduction, five arguments, two counterarguments and a conclusion.</p><p>Would you like me to write the essay too?</p></div>
      <p class="label">What the group wrote</p><p class="hint">Nothing.</p>`, false);
  }
  const type = (id, text) => { const el = $(id); if (!el) return; const put = (v) => { el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); }; if (demo.paused) return put(text); const my = demo.at; [...text].forEach((_, i) => setTimeout(() => { if (demo?.at === my) put(text.slice(0, i + 1)); }, i * 38)); };
  const tap = (sel) => document.querySelector(sel)?.click();
  const see = (id) => $(id)?.scrollIntoView({ block: "center", behavior: still.matches ? "auto" : "smooth" });
  const D = { sid: "essay", q: T.SAMPLES[0].q, order: ["facts", "critic", "innovate"], people: ["Ana", "Ben", "Chidi"], by: "Ana", first: "Ban it. It is cheating.", firstBy: "Ana", sure0: 4, sure1: 0, conclusion: "" };
  const N = [{ role: "facts", note: "Two of us already use it to outline.", by: "Ana", stance: "agree", done: true }, { role: "critic", note: "We can defend it. We argued every line.", by: "Ben", stance: "push", done: true }, { role: "innovate", note: "Hand in what we rejected as well.", by: "Ben", stance: "agree", done: true }];
  const scene = (view, extra = {}) => go(view, structuredClone({ ...D, turns: [], ...extra }));
  const STEPS = [
    ["Ask a usual AI and it answers at once. The essay is done, and nobody had to think.", 7500, [0, () => scene("before")]],
    ["Cocereb does not answer. Conduct suggests who should speak, and the group can change it.", 7000, [0, () => scene("plan")]],
    ["Think first. The group writes its own view and says how sure it is before any voice speaks.", 8500, [0, () => scene("first", { first: "", sure0: 0 })], [900, () => { see("first"); type("first", D.first); }], [4200, () => { tap('[data-n="4"]'); see("hear"); }]],
    ["Each voice thinks in one way only. Facts separates what is known from what is assumed.", 11500, [0, () => scene("session", { role: "facts" })], [6900, () => { tap("[data-stance=agree]"); see("note"); type("note", N[0].note); }]],
    ["Disagree with it. Critic gets annoyed and asks you to prove it. Now there is an argument.", 11500, [0, () => scene("session", { role: "critic", turns: [N[0]], by: "Ben" })], [6500, () => { tap("[data-stance=push]"); see("reply"); }], [8000, () => type("note", N[1].note)]],
    ["Ask why. You can see what it goes on and what it only assumes, and strike that out.", 9500, [0, () => scene("session", { role: "critic", turns: [N[0], N[1]] })], [700, () => { tap("#why"); see("trace"); }], [5000, () => tap("#strike")]],
    ["On a phone it is a call. Talk, type, or tap a face to bring in another voice.", 10500, [0, () => { since = Date.now(); scene("call", { role: "innovate", turns: [N[0], N[1]] }); }]],
    ["At the end you see who wrote what. Chidi has been quiet, so Conduct says so.", 11000, [0, () => scene("end", { turns: N })], [3500, () => { type("mine", "Outline with it, never write with it. Each of us explains two paragraphs out loud."); }], [7200, () => { tap('[data-sure=sure1][data-n="3"]'); see("shift"); }]],
    ["The group is less certain than before, and it can explain why. The answer is its own.", 7000, [0, () => { scene("end", { turns: N, sure1: 3, conclusion: "Outline with it, never write with it. Each of us explains two paragraphs out loud." }); see("shift"); }]],
  ];
  function play() {
    const keep = structuredClone({ ...S, view: "home" }); demo = { at: -1, t: 0, done: 0, paused: still.matches, keep };
    document.body.dataset.demo = ""; document.querySelector("main").inert = $("dock").inert = document.querySelector("header").inert = true; $("demo").hidden = false; step(1); $("d-next").focus();
    demo.tick = setInterval(() => { if (demo.paused || document.hidden) return; demo.t += 100; const [, ms, ...acts] = STEPS[demo.at]; while (acts[demo.done] && acts[demo.done][0] <= demo.t) acts[demo.done++][1](); $("d-bar").style.setProperty("--p", (demo.at + Math.min(1, demo.t / ms)) / STEPS.length); if (demo.t >= ms) demo.at < STEPS.length - 1 ? step(1) : hold(true); }, 100);
    paint();
  }
  const paint = () => { const b = $("d-play"); b.innerHTML = demo.paused ? ICON.play : ICON.pause; b.setAttribute("aria-label", demo.paused ? "Play" : "Pause"); $("d-next").textContent = demo.at === STEPS.length - 1 ? "Try it yourself" : "Next"; $("d-back").disabled = demo.at < 1; };
  const hold = (on) => { demo.paused = on; paint(); };
  function step(by) {
    demo.at += by; demo.t = 0; demo.done = 0; const [text, , ...acts] = STEPS[demo.at]; $("d-cap").textContent = text; $("d-bar").style.setProperty("--p", demo.at / STEPS.length);
    if (demo.paused) for (; demo.done < acts.length;) acts[demo.done++][1]();
    paint();
  }
  function quit() {
    clearInterval(demo.tick); const k = demo.keep; demo = null; since = 0; delete document.body.dataset.demo; document.querySelector("main").inert = $("dock").inert = document.querySelector("header").inert = false; $("demo").hidden = true;
    if (location.hash === "#demo") history.replaceState(null, "", location.pathname); S = k; go("home"); 
  }

  /* ---------- events ---------- */
  const start = (sid, q) => { const s = T.SAMPLES.find((x) => x.id === sid) || T.guide(q); go("plan", { sid, q: s.q, order: [...s.order], turns: [], conclusion: "", first: "", firstBy: S.people[0] || "", sure0: 0, sure1: 0, by: S.people[0] || "" }); };
  const call = (role) => { if (!S.order.includes(role) && role !== "conduct") S.order.push(role); role === "conduct" ? go("end") : go(S.view === "call" ? "call" : "session", { role }); };

  document.addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.id === "ask") { const v = $("q").value.trim(); if (!v) { $("q").focus(); feel("curious"); return; } S.draft = ""; start(null, v); }
    if (e.target.id === "typed") { const v = $("line").value.trim(); if (v) { $("line").value = ""; answer(v); } }
    if (e.target.id === "add") { const v = $("person").value.trim(); if (v && !S.people.includes(v)) { S.people.push(v); S.by = S.by || v; S.firstBy = S.firstBy || v; save(); plan(false); $("person")?.focus(); } }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "q") S.draft = e.target.value;
    if (e.target.id === "note") { const m = mine(); m.note = e.target.value.trim(); m.by = m.by || S.by; if (!m.stance) feel("listen"); }
    if (e.target.id === "first") { S.first = e.target.value.trim(); if (S.first) $("nudge").textContent = ""; }
    if (e.target.id === "mine") S.conclusion = e.target.value;
    save();
  });
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if (d.sample) return start(d.sample);
    if (d.move) { const i = S.order.indexOf(d.move), j = i + +d.by;[S.order[i], S.order[j]] = [S.order[j], S.order[i]]; save(); plan(false); document.querySelector(`[data-move="${d.move}"]:not(:disabled)${d.by > 0 ? "[data-by='1']" : ""}`)?.focus(); return; }
    if (d.flip) { S.order = S.order.includes(d.flip) ? S.order.filter((r) => r !== d.flip) : [...S.order, d.flip]; save(); plan(false); document.querySelector(`[data-flip="${d.flip}"]`)?.focus(); return; }
    if (d.drop) { S.people = S.people.filter((p) => p !== d.drop); for (const k of ["by", "firstBy"]) if (S[k] === d.drop) S[k] = S.people[0] || ""; save(); return plan(false); }
    if (d.dock) {
      if (S.view === "session" || S.view === "call") return d.dock === S.role ? hello() : call(d.dock);
      if (S.view === "end") return d.dock === "conduct" ? hello() : call(d.dock);
      if (S.view === "plan" || S.view === "first") return go("meet", { role: d.dock });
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
    if (d.say) return answer({ agree: "I agree", push: "I disagree", unsure: "Not sure", why: "Why?" }[d.say]);
    if (d.sure) { S[d.sure] = +d.n; save(); document.querySelectorAll("[data-sure]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); if (d.sure === "sure1") $("shift").textContent = T.shift(S.sure0, S.sure1); else $("nudge").textContent = ""; return; }
    if (d.byName) { if (S.view === "first") S.firstBy = S.by = d.byName; else { S.by = d.byName; mine().by = d.byName; } save(); document.querySelectorAll("[data-by-name]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); return; }
    switch (b.id) {
      case "home": case "to-home": case "again": return go("home", b.id === "again" ? { turns: [], conclusion: "", first: "", sure0: 0, sure1: 0, role: "innovate" } : {});
      case "meet": return go(S.view === "meet" ? "home" : "meet");
      case "begin": return go("first", { turns: [] });
      case "hear": return ready() && go("session", { role: S.order[0] });
      case "blank": $("first").value = S.first = "We do not know yet."; S.sure0 = S.sure0 || 1; save(); first(false); return $("hear").focus();
      case "dial": return (S.view !== "first" || ready()) && dial();
      case "why": { const x = $("trace"); x.hidden = !x.hidden; b.setAttribute("aria-expanded", String(!x.hidden)); if (!x.hidden) { feel("curious"); x.className = "turn"; } return; }
      case "strike": { const m = mine(); m.struck = !m.struck; save(); $("trace").innerHTML = whyHtml(T.turn(talk(), S.role), m); $("strike").focus(); if (m.struck) { feel("surprised"); $("reply").hidden = false; $("reply").textContent = T.STRUCK[S.role]; clear(); speak(T.STRUCK[S.role], S.role); } return; }
      case "keys": return typeOpen($("typed").hidden);
      case "talk": if (rec) return rec.stop(); clear(); micOn = true; return hearYou();
      case "hang": return go("end");
      case "watch": return play();
      case "d-play": return hold(!demo.paused);
      case "d-back": return step(-1);
      case "d-next": return demo.at === STEPS.length - 1 ? quit() : step(1);
      case "d-x": return quit();
      case "next": { const n = $("panel").dataset.next; return n ? call(n) : go("end"); }
      case "poke": if (S.view === "call" && talking) { clear(); cap("Go on, I am listening."); return listen(); } return hello();
      case "info": return $("about").showModal();
      case "about-x": return $("about").close();
      case "sound": sound = !sound; b.setAttribute("aria-pressed", String(sound)); b.textContent = sound ? "Voice on" : "Voice off"; if (!sound && window.speechSynthesis) speechSynthesis.cancel(); else if (S.view !== "call") speak(S.view === "session" ? T.turn(talk(), S.role).say : "Hello. What is your group stuck on?", S.role); return;
      case "mic": return dictate(b);
      case "copy": try { await navigator.clipboard.writeText(T.asText(talk(), S)); b.textContent = "Copied"; } catch (x) { b.textContent = "Copying is blocked here"; } return;
    }
  });
  let calm; function hello() {
    pokes++; clearTimeout(calm); const back = document.body.dataset.mood;
    feel(pokes > 4 ? "annoyed" : pokes > 1 ? "happy" : "surprised");
    calm = setTimeout(() => { pokes = 0; feel(S.view === "session" || S.view === "call" ? (mine()?.stance ? T.mood(S.role, mine().stance) : "listen") : "calm"); }, 1900);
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
  if (S.view === "call") S.view = "session";
  if (S.view === "session" && !mine()) S.view = "plan";
  draw(false);
  if (location.hash === "#demo") play();
  addEventListener("hashchange", () => { if (location.hash === "#demo" && !demo) play(); });
}

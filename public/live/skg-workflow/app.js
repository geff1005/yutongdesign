// One work, six stops. The map, the text and the live example all read STEPS.
(function () {
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion:reduce)"), narrow = matchMedia("(max-width:860px)");
  const TAKEN = ["aia-hefei-hangar", "stellar-flicker", "kazan-composition", "sofia-pink-punk", "dalian-coastal-defense", "red-coast-signal-pelena-2026", "element-couture", "three-body-signal-zsolnay-2026", "green-punk", "suzhou-ruiguang-tower"];

  // x, y, width, height on the 1920 wide captures
  const PAGE = {
    en: { h: 2500, video: [192, 688, 1536, 864] },
    zh: { h: 2460, video: [192, 650, 1536, 864] },
  };
  const FIELDS = [
    ["Title", "en", [1135, 190, 594, 84]], ["CN-Title", "zh", [318, 190, 1410, 84]], ["Title Number", "en", [190, 190, 60, 84]],
    ["Category", "en", [700, 338, 290, 44]], ["Year", "en", [700, 398, 80, 44]], ["About", "en", [700, 450, 1030, 152]], ["CN-About", "zh", [700, 450, 1030, 114]],
    ["Hero Video", "en", [192, 688, 1536, 864]], ["Images 01 to 07", "en", [4, 1614, 1912, 330]], ["Next works", "en", [10, 2068, 1900, 400]],
  ];

  const STEPS = [
    { node: "work", on: ["w-g", "w-b"], h: "Every work gets one number",
      p: "VM198 names the film, the picture folder and the row in the sheet.",
      w: "Whoever picks the work up next can find every part of it from the number alone.", draw: work },
    { node: "gumlet", on: ["g-s", "stream"], h: "Films live in a film library",
      p: "SKG+ sells moving light, so every work page opens with a film. Gumlet stores and streams the films, and the sheet keeps only the embed code.",
      w: "Large files stay out of the page builder, and a film can be replaced without touching the layout.", draw: gumlet },
    { node: "bunny", on: ["b-s"], h: "Pictures live on an image host",
      p: "Each work has one cover at 16 by 9 and up to seven stills. Bunny hosts them, and the sheet keeps one link per picture.",
      w: "A fixed set of picture slots gives a festival in Berlin and a tower in Suzhou the same page rhythm.", draw: bunny },
    { node: "sheet", on: ["s-c"], h: "The sheet is the only place to edit",
      p: "Each column says how to fill it in. The page address is the strict one, because both languages share it.",
      w: "Try to break it. Type in a cell, or load a bad entry.", draw: sheet },
    { node: "cms", on: ["c-p"], h: "Same names on both sides",
      p: "The fields in Framer carry the same names as the columns in the sheet, so a row lands in the right place without retyping.",
      w: "Pick a field to see where it appears on the page.", draw: cms },
    { node: "site", on: ["c-p", "stream"], h: "Two languages from one row",
      p: "English and Chinese sit side by side in the row. The numbers, the film and the pictures are shared.",
      w: "Switch the language and scroll the page. Only the words change.", draw: site },
  ];

  /* Map */
  const WIRES = { "w-g": ["work", "gumlet"], "w-b": ["work", "bunny"], "g-s": ["gumlet", "sheet"], "b-s": ["bunny", "sheet"], "s-c": ["sheet", "cms"], "c-p": ["cms", "site"] };
  const map = $("map"), svg = $("wires");
  let step = 0, playing = 0;
  function wires() {
    const o = map.getBoundingClientRect();
    const box = (k) => { const r = $("n-" + k).getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height / 2 }; };
    const d = {};
    for (const [k, [f, t]] of Object.entries(WIRES)) {
      const a = box(f), b = box(t);
      if (narrow.matches) { const m = (a.b + b.t) / 2, x1 = k[0] === "w" ? b.x : a.x, x2 = f === "gumlet" || f === "bunny" ? a.x : b.x; d[k] = `M${x1} ${a.b}C${x1} ${m} ${x2} ${m} ${x2} ${b.t}`; }
      else { const m = (a.r + b.l) / 2; d[k] = `M${a.r} ${a.y}C${m} ${a.y} ${m} ${b.y} ${b.l} ${b.y}`; }
    }
    if (!narrow.matches) { const a = box("gumlet"), b = box("site"), y = a.t + 26; d.stream = `M${a.r} ${y}H${b.x - 26}Q${b.x} ${y} ${b.x} ${y + 26}V${b.t}`; }
    svg.innerHTML = Object.entries(d).map(([k, v]) => `<path id="${k}" class="${k === "stream" ? "stream" : ""}" d="${v}"/>`).join("") + `<circle r="6" cx="-9999" cy="0"/><circle r="6" cx="-9999" cy="0"/>`;
    const a = box("sheet"), b = box("cms"), s = $("sync");
    s.style.left = (narrow.matches ? a.x + 62 : (a.r + b.l) / 2) + "px";
    s.style.top = (narrow.matches ? (a.b + b.t) / 2 - 10 : Math.max(a.b, b.b) + 10) + "px";
    light();
  }
  function light() {
    document.querySelectorAll(".node").forEach((n) => n.setAttribute("aria-current", +n.dataset.step === step));
    svg.querySelectorAll("path").forEach((p) => p.classList.toggle("on", STEPS[step].on.includes(p.id)));
  }
  let t0 = 0;
  function tick(now) {
    const t = ((now - t0) % 1800) / 1800, dots = svg.querySelectorAll("circle");
    STEPS[step].on.slice(0, 2).forEach((id, i) => { const p = $(id); if (!p || !dots[i]) return; const q = p.getPointAtLength(p.getTotalLength() * t); dots[i].setAttribute("cx", q.x); dots[i].setAttribute("cy", q.y); });
    if (dots[1] && (STEPS[step].on.length < 2 || !$(STEPS[step].on[1]))) dots[1].setAttribute("cx", -9999);
    requestAnimationFrame(tick);
  }

  /* Live examples */
  const show = $("show");
  const film = `<video src="film.mp4" poster="film.jpg" muted loop playsinline ${calm.matches ? "controls" : "autoplay"} aria-label="The light show on the Brandenburg Gate"></video>`;
  const cell = (k, v) => `<div class="cell"><b>${k}</b><span>${v}</span></div>`;
  function work() {
    show.innerHTML = `<div class="folder">${[1, 2, 3, 4, 5, 6, 7].map((i) => `<figure><img src="image-0${i}.jpg" alt="Still ${i} of the light show"><figcaption>Image 0${i}</figcaption></figure>`).join("")}<figure><img src="film.jpg" alt="Frame of the film"><figcaption>Film</figcaption></figure></div>` + cell("Video Number", "VM198") + cell("Title", "Donkey, Dog, Cat, Rooster");
  }
  function gumlet() { show.innerHTML = film + cell("Hero Video Embed Code", "&lt;iframe src=&quot;https://play.gumlet.io/embed/6af1361c…&quot;&gt;"); }
  function bunny() {
    show.innerHTML = `<img id="big" src="image-01.jpg" alt="Still of the light show" width="1200" height="675"><div class="stills">${[1, 2, 3, 4, 5, 6, 7].map((i) => `<button type="button" data-i="${i}" aria-label="Image 0${i}" aria-pressed="${i === 1}"><img src="image-0${i}.jpg" alt=""></button>`).join("")}</div>` + cell(`<span id="slot" style="padding:0">Image 01</span>`, "VM198 - IMAGES, still 1");
    show.querySelectorAll(".stills button").forEach((b) => b.onclick = () => {
      show.querySelectorAll(".stills button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      $("big").src = `image-0${b.dataset.i}.jpg`; $("slot").textContent = "Image 0" + b.dataset.i;
      show.querySelector(".cell>span").textContent = "VM198 - IMAGES, still " + b.dataset.i;
    });
  }
  const RULES = {
    slug: (v) => !v ? "A page needs an address." : /[A-Z]/.test(v) ? "Use lower case only." : /\s/.test(v) ? "No spaces. Use a hyphen." : /[^a-z0-9-]/.test(v) ? "No dots, slashes or special characters." : TAKEN.includes(v) ? "Another work already uses this address." : "",
    title: (v) => !v ? "A page needs a title." : /-/.test(v) ? "Use spaces, not hyphens." : v.split(/\s+/).some((w) => /^[a-z]/.test(w) && !/^(a|an|and|at|for|in|of|on|the|to|with)$/.test(w)) ? "Start each word with a capital letter." : "",
    cn: (v) => !v ? "The Chinese page needs a title too." : v.length > 40 ? "Keep it short." : "",
  };
  const GOOD = { slug: "donkey-dog-cat-rooster", title: "Donkey, Dog, Cat, Rooster", cn: "2026年柏林灯光节银奖·勃兰登堡门光影《驴·狗·猫·鸡》" };
  const BAD = [["Capitals and spaces", { slug: "Donkey Dog Cat Rooster" }], ["Special characters", { slug: "donkey.dog&cat" }], ["An address in use", { slug: "green-punk" }], ["Lower case title", { title: "donkey, dog, cat, rooster" }]];
  function sheet() {
    const row = (k, name, rule) => `<div class="row"><label for="in-${k}">${name}<small>${rule}</small></label><div class="in"><input id="in-${k}" autocomplete="off" spellcheck="false"><div class="msg" id="m-${k}"></div></div></div>`;
    show.innerHTML = `<div class="editor">${row("slug", "Slug", "Lower case, no spaces, no special characters, never used twice")}${row("title", "Title", "Title Case, with spaces")}${row("cn", "CN-Title", "Keep it short")}</div>
      <p class="address" id="address"></p>
      <div class="try">${BAD.map((b, i) => `<button type="button" data-b="${i}">${b[0]}</button>`).join("")}<button type="button" data-b="good">The real row</button></div>
      <p class="note">The live check belongs to this demo. In the real sheet the rule is written above the column, as in the capture further down.</p>`;
    const check = () => {
      Object.keys(RULES).forEach((k) => { const e = RULES[k]($("in-" + k).value.trim()), m = $("m-" + k); m.textContent = e || "Follows the rule"; m.classList.toggle("ok", !e); });
      const s = $("in-slug").value.trim(), bad = RULES.slug(s);
      $("address").classList.toggle("bad", !!bad);
      $("address").innerHTML = bad ? "This row would not get a working page." : `<span>skgplus.cn/project/</span>${s}<br><span>skgplus.cn/zh-cn/project/</span>${s}`;
    };
    const load = (v) => { Object.keys(GOOD).forEach((k) => $("in-" + k).value = (v[k] ?? GOOD[k])); check(); };
    show.querySelectorAll("input").forEach((i) => i.oninput = check);
    show.querySelectorAll("[data-b]").forEach((b) => b.onclick = () => load(b.dataset.b === "good" ? GOOD : BAD[b.dataset.b][1]));
    load(GOOD);
  }
  const pct = (r, h) => `left:${r[0] / 19.2}%;top:${r[1] / h * 100}%;width:${r[2] / 19.2}%;height:${r[3] / h * 100}%`;
  const page = (l, mark) => { const p = PAGE[l]; return `<div class="page"><img src="page-${l}.jpg" width="1920" height="${p.h}" alt="${l === "en" ? "English" : "Chinese"} project page on skgplus.cn">${film.replace("<video", `<video style="${pct(p.video, p.h)}"`)}${mark ? `<i style="${pct(mark, p.h)}"></i>` : ""}</div>`; };
  function cms() {
    show.innerHTML = `<div class="fields" role="group" aria-label="CMS fields">${FIELDS.map((f, i) => `<button type="button" class="f" data-f="${i}">${f[0]}</button>`).join("")}</div><div class="view" tabindex="0" aria-label="Project page"></div>`;
    const view = show.querySelector(".view");
    let lang = "";
    const pick = (i) => {
      const [, l, r] = FIELDS[i], h = PAGE[l].h;
      if (l !== lang) { view.innerHTML = page(l, r); lang = l; } else view.querySelector("i").style.cssText = pct(r, h);
      show.querySelectorAll(".f").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
      const s = view.clientWidth / 1920;
      view.scrollTo({ top: Math.max(0, (r[1] + r[3] / 2) * s - view.clientHeight / 2), behavior: calm.matches ? "auto" : "smooth" });
    };
    show.querySelectorAll(".f").forEach((b) => b.onclick = () => pick(+b.dataset.f));
    pick(0);
  }
  function site() {
    show.innerHTML = `<div class="lang" role="group" aria-label="Language"><button type="button" data-l="en">English</button><button type="button" data-l="zh" lang="zh">中文</button></div><div class="view" tabindex="0" aria-label="Project page"></div>`;
    const view = show.querySelector(".view");
    const pick = (l) => { const y = view.scrollTop; view.innerHTML = page(l); view.scrollTop = y; show.querySelectorAll("[data-l]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === l)); };
    show.querySelectorAll("[data-l]").forEach((b) => b.onclick = () => pick(b.dataset.l));
    pick("en");
  }

  /* Moving through */
  function go(n) {
    step = n; t0 = performance.now(); const s = STEPS[n];
    $("say-h").textContent = s.h; $("say-p").textContent = s.p; $("say-w").textContent = s.w;
    $("prev").disabled = n === 0; $("next").textContent = n === STEPS.length - 1 ? "Start again" : "Next step";
    light(); s.draw();
  }
  function stop() { clearInterval(playing); playing = 0; $("play").textContent = "Play the whole run"; }
  $("play").onclick = () => {
    if (playing) return stop();
    go(0); $("play").textContent = "Stop";
    map.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "start" });
    playing = setInterval(() => { if (step === STEPS.length - 1) stop(); else go(step + 1); }, 4000);
  };
  document.querySelectorAll(".node").forEach((n) => n.onclick = () => { stop(); go(+n.dataset.step); if (narrow.matches) $("panel").scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" }); });
  $("prev").onclick = () => { stop(); go(step - 1); };
  $("next").onclick = () => { stop(); go((step + 1) % STEPS.length); };
  $("panel").addEventListener("pointerdown", stop);
  addEventListener("resize", wires);
  new ResizeObserver(wires).observe(map);
  go(0); wires();
  if (!calm.matches) requestAnimationFrame(tick);
})();

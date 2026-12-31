import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { buildCity } from "./city.js";
import { buildDevice, INNER, COVER, W, H } from "./device.js";

const $ = (s) => document.querySelector(s);
const { lerp, clamp, damp, smoothstep, degToRad: rad } = T.MathUtils;
const canvas = $("#stage"), cap = $("#cap"), range = $("#fold"), calm = matchMedia("(prefers-reduced-motion: reduce)");

start().catch((e) => { console.error(e); document.body.classList.add("nogl"); });

async function start() {
  await Promise.all([document.fonts.load("200 80px 'Inter Tight'"), document.fonts.load("800 80px 'Inter Tight'")]).catch(() => {});
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  gl.toneMapping = T.NoToneMapping;
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true;
  const pm = new T.PMREMGenerator(gl), env = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  const city = buildCity(gl, env);

  const small = Math.min(innerWidth, innerHeight) < 600;
  const q = small ? 0.8 : 1;
  const rt = (h, a) => new T.WebGLRenderTarget(Math.round(h * a * q), Math.round(h * q), { samples: 4, type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 8 });
  const rtI = rt(1180, INNER), rtC = rt(1180, COVER);
  const ui = (h, a) => { const c = document.createElement("canvas"); c.height = Math.round(h); c.width = Math.round(h * a); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.premultiplyAlpha = true; t.anisotropy = 8; return { c, t }; };
  const uiI = ui(1400, INNER), uiC = ui(1400, COVER);
  const dev = buildDevice(rtI.texture, rtC.texture, uiI.t, uiC.t);

  const scene = new T.Scene(); scene.environment = env; scene.add(dev.root);
  const cam = new T.PerspectiveCamera(26, 1, 1, 200);
  const camI = new T.PerspectiveCamera(30, INNER, 1, 200), camC = new T.PerspectiveCamera(30, COVER, 1, 200);
  const shadow = groundShadow(); scene.add(shadow);

  /* ---------- state ---------- */
  const s = { fold: 0, foldTo: 0, night: 0, nightTo: 0, roll: 0, rollTo: 0, yaw: 0, yawTo: 0, pitch: 0, pitchTo: 0, spin: 0, vel: 0, hold: 0, holding: false, ui: 1, still: 9, t: 0 };
  const film = { on: false, i: 0, t: 0 };
  window.__s = s; // handy when testing

  /* ---------- lock screen type ---------- */
  const drawUI = () => {
    const d = new Date(), hh = String(d.getHours()).padStart(2, "0"), mm = String(d.getMinutes()).padStart(2, "0");
    const date = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    const face = (x, w, h, k, o) => {
      x.fillStyle = "#fff"; x.shadowColor = "rgba(40,10,120,.35)"; x.shadowBlur = 26 * k;
      x.textAlign = o.align; x.textBaseline = "alphabetic";
      x.font = `200 ${o.size}px 'Inter Tight',sans-serif`; x.letterSpacing = `${-o.size * 0.02}px`; x.fillText(`${hh}:${mm}`, o.x, o.y);
      x.letterSpacing = "0px"; x.font = `500 ${o.size * 0.19}px 'Inter Tight',sans-serif`; x.fillText(date, o.x + (o.align === "left" ? o.size * 0.05 : 0), o.y + o.size * 0.32);
      x.shadowBlur = 0;
    };
    const batt = (x, px, py, k) => { x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 3 * k; x.beginPath(); x.roundRect(px, py, 46 * k, 22 * k, 7 * k); x.stroke(); x.fillStyle = "#fff"; x.beginPath(); x.roundRect(px + 5 * k, py + 5 * k, 28 * k, 12 * k, 3 * k); x.fill(); };
    const knob = (x, cx, cy, r, kind) => {
      x.fillStyle = "rgba(38,16,110,.42)"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
      x.strokeStyle = x.fillStyle = "#fff"; x.lineWidth = r * 0.09; x.lineJoin = "round"; const u = r * 0.44; x.beginPath();
      if (kind) { x.roundRect(cx - u, cy - u * 0.62, u * 2, u * 1.4, u * 0.3); x.stroke(); x.beginPath(); x.arc(cx, cy + u * 0.08, u * 0.38, 0, 7); x.stroke(); }
      else { x.roundRect(cx - u * 0.42, cy - u, u * 0.84, u * 0.5, u * 0.1); x.moveTo(cx - u * 0.42, cy - u * 0.4); x.lineTo(cx - u * 0.24, cy); x.lineTo(cx - u * 0.24, cy + u); x.lineTo(cx + u * 0.24, cy + u); x.lineTo(cx + u * 0.24, cy); x.lineTo(cx + u * 0.42, cy - u * 0.4); x.stroke(); }
    };
    { // cover
      const { c, t } = uiC, x = c.getContext("2d"), w = c.width, h = c.height; x.clearRect(0, 0, w, h);
      face(x, w, h, 1, { size: 236, x: 70, y: 316, align: "left" });
      x.textAlign = "left"; batt(x, 76, 78, 1.05);
      knob(x, w - 100, h - 270, 54, 0); knob(x, w - 100, h - 130, 54, 1);
      t.needsUpdate = true;
    }
    { // inner, two layouts: wide, or turned on its side
      const { c, t } = uiI, x = c.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
      const tall = s.roll > 0.5; let w = c.width, h = c.height;
      if (tall) { x.translate(0, h); x.rotate(-Math.PI / 2); x.translate(h, 0); x.scale(1, 1); x.setTransform(0, 1, -1, 0, c.width, 0); [w, h] = [h, w]; }
      if (tall) { face(x, w, h, 1, { size: 330, x: w / 2, y: 470, align: "center" }); batt(x, w - 150, 80, 1.1); knob(x, 140, h - 140, 58, 0); knob(x, w - 140, h - 140, 58, 1); }
      else { face(x, w, h, 1, { size: 262, x: 100, y: 330, align: "left" }); batt(x, w - 140, 90, 1.1); knob(x, w - 116, h - 280, 58, 0); knob(x, w - 116, h - 130, 58, 1); }
      t.needsUpdate = true; uiI.tall = tall;
    }
  };
  drawUI(); setInterval(drawUI, 15000);

  /* ---------- page controls ---------- */
  const press = (id, on) => $(id).setAttribute("aria-pressed", on);
  const stopFilm = () => { if (film.on) { film.on = false; s.holding = false; press("#play", false); $("#play").textContent = "Play the demo"; } };
  const setNight = (n) => { s.nightTo = n; document.body.classList.toggle("night", !!n); press("#mode", !!n); $("#mode").textContent = n ? "Light mode" : "Dark mode"; };
  const setRoll = (r) => { s.rollTo = r; press("#turn", !!r); $("#turn").textContent = r ? "Turn back" : "Turn sideways"; if (r) { s.foldTo = 1; } };
  const level = () => { s.yawTo = Math.round(s.yawTo / (Math.PI * 2)) * Math.PI * 2; s.pitchTo = 0; };
  let said = "";
  const say = (t) => { if (t !== said) { said = t; cap.classList.add("swap"); setTimeout(() => { cap.textContent = t; cap.classList.remove("swap"); }, said ? 180 : 0); } };

  range.addEventListener("input", () => { stopFilm(); if (s.rollTo) setRoll(0); level(); s.foldTo = range.value / 100; });
  $("#open").onclick = () => { stopFilm(); level(); const o = s.foldTo > 0.5; if (o) setRoll(0); s.foldTo = o ? 0 : 1; };
  $("#turn").onclick = () => { stopFilm(); level(); setRoll(s.rollTo ? 0 : 1); };
  $("#mode").onclick = () => { stopFilm(); setNight(s.nightTo ? 0 : 1); };
  $("#play").onclick = () => { if (film.on) stopFilm(); else playFilm(); };

  // Guided demo
  const steps = [
    [1.6, () => { setNight(0); setRoll(0); level(); s.foldTo = 0; }],
    [4.2, () => { s.foldTo = 1; }],
    [2.6, () => { s.holding = true; }],
    [3.2, () => { s.holding = false; }],
    [2.4, () => { setNight(1); }],
    [2.4, () => { setRoll(1); }],
    [2.4, () => { s.holding = true; }],
    [2.8, () => { s.holding = false; }],
    [2.0, () => { setRoll(0); }],
    [3.6, () => { s.foldTo = 0; }],
  ];
  const playFilm = () => { film.on = true; film.i = -1; film.t = 0; press("#play", true); $("#play").textContent = "Pause the demo"; };

  /* ---------- pointer: hold the glass, or drag beside it to turn the phone ---------- */
  const ray = new T.Raycaster(), p2 = new T.Vector2(); let drag = null;
  const hits = (e) => { const b = canvas.getBoundingClientRect(); p2.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2); ray.setFromCamera(p2, cam); const l = s.fold < 0.45 ? [dev.screens.cover] : dev.screens.inner; return ray.intersectObjects(l, false).length > 0; };
  canvas.addEventListener("pointerdown", (e) => { stopFilm(); const glass = hits(e); drag = { x: e.clientX, y: e.clientY, glass, id: e.pointerId }; if (glass) { s.holding = true; finger.classList.add("on"); move(e); } canvas.setPointerCapture(e.pointerId); });
  const finger = $("#finger");
  const move = (e) => { finger.style.translate = `${e.clientX}px ${e.clientY - canvas.getBoundingClientRect().top}px`; };
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) { if (e.pointerType === "mouse") canvas.style.cursor = hits(e) ? "pointer" : "grab"; return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
    if (drag.glass) { s.spin -= dx * 0.006; s.still = 0; move(e); } else { s.yawTo += dx * 0.008; s.pitchTo = clamp(s.pitchTo + dy * 0.005, -0.7, 0.7); }
  });
  const up = () => { if (!drag) return; drag = null; s.holding = false; finger.classList.remove("on"); };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up); canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  addEventListener("keydown", (e) => { if (e.code === "Space" && (e.target === document.body || e.target === canvas) && !e.repeat) { e.preventDefault(); stopFilm(); s.holding = true; } });
  addEventListener("keyup", (e) => { if (e.code === "Space") s.holding = false; });
  addEventListener("blur", up);

  /* ---------- layout ---------- */
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  };
  new ResizeObserver(size).observe(canvas); size();
  let seen = true; new IntersectionObserver(([e]) => (seen = e.isIntersecting)).observe(canvas);

  const cityCam = (c, dist, fov, y, lift, roll) => {
    const a = 0.22 + smoothstep(s.fold, 0, 1) * rad(98) + s.spin;
    c.fov = fov; c.position.set(Math.sin(a) * dist, lift, Math.cos(a) * dist); c.up.set(0, 1, 0); c.lookAt(0, y, 0); if (roll) c.rotateZ(roll); c.updateProjectionMatrix();
  };

  /* ---------- loop ---------- */
  let last = performance.now();
  const frame = (now) => {
    const dt = T.MathUtils.clamp((now - last) / 1000, 0, 0.05); last = now;
    if (seen && !document.hidden) { step(dt); draw(); }
    requestAnimationFrame(frame);
  };
  let was = { fold: 0, roll: 0 };
  function step(dt) {
    s.t += dt;
    if (film.on) { film.t -= dt; if (film.t <= 0) { film.i = (film.i + 1) % steps.length; film.t = steps[film.i][0]; steps[film.i][1](); } }
    // The hinge has weight: ease toward the target with a speed limit.
    const k = calm.matches ? 60 : 3.4; let nf = damp(s.fold, s.foldTo, k, dt); const lim = calm.matches ? 9 : dt * 0.62; nf = s.fold + clamp(nf - s.fold, -lim, lim); if (Math.abs(nf - s.foldTo) < 0.0006) nf = s.foldTo; s.fold = nf;
    s.night = damp(s.night, s.nightTo, 3.2, dt); if (Math.abs(s.night - s.nightTo) < 0.002) s.night = s.nightTo;
    s.roll = damp(s.roll, s.fold > 0.93 || !s.rollTo ? s.rollTo : 0, 4, dt); if (Math.abs(s.roll - s.rollTo) < 0.0008) s.roll = s.rollTo;
    s.yaw = damp(s.yaw, s.yawTo, 7, dt); s.pitch = damp(s.pitch, s.pitchTo, 7, dt);
    s.vel = damp(s.vel, s.holding ? 0.95 : 0, s.holding ? 2.6 : 1.9, dt); s.spin += s.vel * dt; s.hold = damp(s.hold, s.holding ? 1 : 0, 9, dt);
    const moving = s.holding || s.vel > 0.07 || Math.abs(s.fold - was.fold) > dt * 0.05 || Math.abs(s.roll - was.roll) > dt * 0.05;
    was = { fold: s.fold, roll: s.roll }; s.still = moving ? 0 : s.still + dt;
    s.ui = damp(s.ui, s.still > 0.12 ? 1 : 0, s.still > 0.12 ? 4 : 11, dt);
    if (s.roll > 0.5 !== !!uiI.tall) drawUI();
    if (document.activeElement !== range || film.on) range.value = Math.round(s.fold * 100);
    $("#open").textContent = s.foldTo > 0.5 ? "Close" : "Open";
    say(s.holding ? "The city turns while you hold." : Math.abs(s.fold - s.foldTo) > 0.02 ? "The hinge turns the city." : s.rollTo && s.roll < 0.9 ? "The phone turns. The city stays level." : s.ui > 0.5 ? (s.foldTo > 0.5 ? "It stops. The time appears." : "Open the phone, or press and hold the glass.") : said);
  }
  function draw() {
    city.setMode(s.night); dev.setMode(s.night); city.tick(calm.matches ? 0 : s.t);
    const vis = dev.setFold(s.fold), a = Math.PI * (1 - s.fold), u = s.ui;
    for (const m of [dev.mats.matL, dev.mats.matR, dev.mats.matC]) m.uniforms.uiA.value = u;
    const roll = s.roll * Math.PI / 2, near = 1 - s.hold * 0.05;
    if (vis.cover) { cityCam(camC, 38 * near, 36, 9.7, 18.6, 0); gl.setRenderTarget(rtC); gl.render(city.scene, camC); }
    if (vis.inner) { cityCam(camI, lerp(39, 40, s.roll) * near, lerp(32, 38, s.roll), lerp(6.8, 8.8, s.roll), 19, roll); gl.setRenderTarget(rtI); gl.render(city.scene, camI); }
    gl.setRenderTarget(null);

    const idle = calm.matches ? 0 : 1;
    dev.root.rotation.set(s.pitch + 0.05 * Math.sin(s.t * 0.6) * idle * 0.5, s.yaw - 0.62 * Math.sin(a) - 0.2 * smoothstep(1 - s.fold, 0.6, 1) + 0.045 * Math.sin(s.t * 0.45) * idle, 0, "YXZ");
    dev.root.rotateZ(roll);
    dev.root.position.y = 0.12 * Math.sin(s.t * 0.8) * idle;
    // Keep the phone filling the stage in every pose.
    const w = lerp(lerp(W + 1.4, W * 2, smoothstep(s.fold, 0.1, 1)), H, s.roll) + 1.2, h = lerp(H, W * 2, s.roll) + 1.7;
    const v = Math.tan(rad(cam.fov / 2)); const need = Math.max(h / 2 / v, w / 2 / v / cam.aspect * (1 + 0.15 * Math.sin(a))) + 2;
    cam.position.set(0, 0, need); cam.lookAt(0, 0, 0);
    shadow.position.y = -h / 2 + 0.75; shadow.scale.set(w * 1.25, 1, 5); shadow.material.opacity = lerp(0.34, 0.5, s.night);
    gl.render(scene, cam);
    document.body.classList.add("ready");
  }
  window.__draw = (o = {}) => { Object.assign(s, o); draw(); };
  setNight(0);
  if (!calm.matches && !location.hash.includes("still")) playFilm(); else say("Open the phone, or press and hold the glass.");
  requestAnimationFrame(frame);
}

function groundShadow() {
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(38,14,110,1)"); g.addColorStop(0.5, "rgba(38,14,110,.32)"); g.addColorStop(1, "rgba(38,14,110,0)"); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false })); m.geometry.rotateX(-Math.PI / 2); return m;
}

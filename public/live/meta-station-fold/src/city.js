// The Meta Station city, rebuilt in code from the 2021 to 2022 renders.
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const C = (h) => new T.Color(h);
const TAU = Math.PI * 2;

export function buildCity(renderer, env) {
  const scene = new T.Scene();
  const mats = []; // everything whose light changes between day and night
  const floaters = [];

  const plastic = (color, o = {}) => {
    const m = new T.MeshStandardMaterial({ color, roughness: o.rough ?? 0.55, metalness: 0, emissive: o.glow ?? 0x000000 });
    m.userData = { ei: [o.day ?? 0, o.night ?? 0] };
    mats.push(m);
    return m;
  };
  // Glow: unlit, colour from vertices, brighter than the rest at night.
  const glow = (o = {}) => {
    const m = new T.MeshBasicMaterial({ vertexColors: o.vertex ?? true, color: o.color ?? 0xffffff, toneMapped: false, side: o.side ?? T.FrontSide });
    m.userData = { base: m.color.clone(), k: [o.day ?? 0.95, o.night ?? 1] };
    mats.push(m);
    return m;
  };
  const glass = (color, a = 0.45, o = {}) => {
    const m = new T.MeshStandardMaterial({ color, roughness: 0.25, transparent: true, opacity: a, side: T.DoubleSide, depthWrite: false, emissive: o.glow ?? 0x000000 });
    m.userData = { ei: [o.day ?? 0, o.night ?? 0] };
    mats.push(m);
    return m;
  };

  const add = (geo, mat, x = 0, y = 0, z = 0, p = scene, shadow = true) => {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = shadow && !mat.transparent;
    m.receiveShadow = !mat.isMeshBasicMaterial && !mat.transparent;
    p.add(m);
    return m;
  };
  const grp = (x, y, z, ry = 0, p = scene) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    p.add(g);
    return g;
  };
  const cyl = (r1, r2, h, seg = 96, open = false, a0 = 0, a = TAU) => new T.CylinderGeometry(r1, r2, h, seg, 1, open, a0, a);
  const box = (w, h, d, r = 0.12) => new RoundedBoxGeometry(w, h, d, 4, r);

  // Paint a geometry with a gradient. f(position) returns 0 to 1.
  const paint = (geo, stops, f) => {
    const cs = stops.map(C), p = geo.attributes.position, out = new Float32Array(p.count * 3), v = new T.Vector3(), c = new T.Color();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const t = T.MathUtils.clamp(f(v), 0, 0.9999) * (cs.length - 1), k = Math.floor(t);
      c.copy(cs[k]).lerp(cs[k + 1], t - k);
      out.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute("color", new T.BufferAttribute(out, 3));
    return geo;
  };
  const byAngle = (v) => (Math.atan2(v.z, v.x) + Math.PI) / TAU;

  // Flat ring with a real thickness.
  const ringGeo = (ri, ro, h, a0 = 0, a = TAU, seg = 128) => {
    const pts = [[ri, 0], [ro, 0], [ro, 0], [ro, h], [ro, h], [ri, h], [ri, h], [ri, 0]];
    const pos = [], idx = [], nor = [];
    const N = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    for (let s = 0; s < 4; s++) {
      const base = pos.length / 3;
      for (let i = 0; i <= seg; i++) {
        const t = a0 + (a * i) / seg, c = Math.cos(t), n = Math.sin(t);
        for (const q of [pts[s * 2], pts[s * 2 + 1]]) {
          pos.push(q[0] * c, q[1], q[0] * n);
          nor.push(N[s][0] * c, N[s][1], N[s][0] * n);
        }
      }
      for (let i = 0; i < seg; i++) {
        const k = base + i * 2;
        idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
    g.setIndex(idx);
    return g;
  };

  // Tube arch standing on the ground.
  const arch = (r, tube, stops, x, z, ry, o = {}) => {
    const g = new T.TorusGeometry(r, tube, 20, 48, o.arc ?? Math.PI);
    paint(g, stops, (v) => Math.atan2(v.y, v.x) / (o.arc ?? Math.PI));
    const m = add(g, o.mat ?? glow({ day: o.day ?? 0.92, night: o.night ?? 0.95 }), x, o.y ?? 0, z, o.p ?? scene);
    m.rotation.y = ry;
    return m;
  };

  /* ---------- ground ---------- */
  const lavender = plastic(0x9a78ee, { rough: 0.8 });
  const paper = plastic(0xd9d0fb, { rough: 0.7 });
  const violet = plastic(0x6a42e0, { rough: 0.6 });
  const indigo = plastic(0x2c22b4, { rough: 0.45 });
  const blue = plastic(0x3f86f2, { rough: 0.38 });
  const sky = plastic(0x7dbcff, { rough: 0.4, glow: 0x6db4ff, night: 0.55 });
  const pearl = plastic(0xe2d6f6, { rough: 0.6 });
  const orange = plastic(0xffa02e, { rough: 0.5 });
  const coral = plastic(0xff5f7c, { rough: 0.5, glow: 0xff4a5c, night: 0.12 });

  const floor = add(new T.CircleGeometry(120, 96), lavender);
  floor.rotation.x = -Math.PI / 2;

  /* ---------- centre platform ---------- */
  [[13.4, 0.35], [12.9, 0.62], [12.4, 0.89], [11.9, 1.16]].forEach(([r, h], i) =>
    add(cyl(r, r, h, 128), plastic([0x7a4df0, 0x8a5cf5, 0x7a4df0, 0x6d47dd][i], { rough: 0.6, glow: 0x4a1cff, day: 0.12, night: 0.42 }), 0, h / 2));
  add(cyl(8.4, 8.8, 0.45, 128), plastic(0x9dbcfa, { rough: 0.45 }), 0, 1.38);
  const RAIN = ["#38d5ff", "#4f9bff", "#a24bff", "#ff5fb0", "#ff4e4e", "#ff7a2e", "#ffc400", "#ffe22e", "#9beaff", "#38d5ff"];
  add(paint(ringGeo(13.9, 14.7, 0.5), ["#cfc2ff", "#ffffff", "#cfc2ff"], byAngle), glow({ day: 0.92, night: 0.5 }), 0, 0.02);
  add(paint(ringGeo(15.0, 16.1, 0.34), RAIN, byAngle), glow({ day: 0.95, night: 0.95 }), 0, 0.02);

  // Pixel lights in the floor.
  {
    const n = [], rnd = mulberry(7);
    for (let a = 0; a < 150; a++) for (let r = 0; r < 15; r++) {
      const ang = (a / 150) * TAU, rad = 9.0 + r * 0.19;
      const k = Math.sin(ang * 5) + Math.sin(ang * 11 + r * 0.6);
      if (k + rnd() * 0.9 > 0.75) n.push([Math.cos(ang) * rad, 1.17, Math.sin(ang) * rad]);
    }
    for (let a = 0; a < 90; a++) for (let r = 0; r < 9; r++) {
      const ang = (a / 90) * TAU, rad = 5.9 + r * 0.27;
      if (Math.sin(ang * 4 + 1) + rnd() > 0.8) n.push([Math.cos(ang) * rad, 1.61, Math.sin(ang) * rad]);
    }
    const im = new T.InstancedMesh(new T.BoxGeometry(0.075, 0.05, 0.075), glow({ vertex: false, color: 0xffffff, day: 1, night: 0.9 }), n.length);
    const m = new T.Matrix4();
    n.forEach((p, i) => im.setMatrixAt(i, m.makeTranslation(...p)));
    scene.add(im);
  }

  /* ---------- the station ---------- */
  const st = grp(0, 1.6, 0, 0.25);
  add(box(5.6, 1.5, 5.2, 0.1), indigo, 0, 0.75, 0, st);
  add(box(7.6, 3.5, 4.3, 0.32), blue, -0.35, 2.95, 1.35, st);
  add(box(6.2, 4.6, 6.2, 0.1), indigo, 0.5, 3.0, -0.7, st);
  add(box(8.6, 0.55, 8.2, 0.1), pearl, 0.35, 5.6, -0.25, st);
  add(box(5.4, 0.5, 4.2, 0.1), plastic(0xc9bdf5), -0.6, 6.1, -0.2, st);
  // Columns, right side
  for (const [x, z] of [[4.1, 3.1], [4.1, 0.9], [4.1, -1.4], [4.1, -3.6], [1.7, -3.9], [-0.8, -3.9], [-3.2, -3.9]]) add(cyl(0.34, 0.34, 5.4, 32), pearl, x, 2.7, z, st);
  add(box(9.2, 0.7, 0.9, 0.08), pearl, 0.2, 0.35, -4.0, st);
  add(box(0.9, 0.7, 8.0, 0.08), pearl, 4.3, 0.35, -0.2, st);
  // Lamps and light bars
  const white = glow({ vertex: false, color: 0xffffff, day: 1, night: 0.96 });
  for (const y of [2.6, 3.3]) { const l = add(new T.CapsuleGeometry(0.2, 1.1, 8, 20), white, 1.6, y, 3.5, st); l.rotation.z = Math.PI / 2; }
  add(box(3.6, 0.26, 0.26, 0.05), white, -1.2, 0.35, 3.7, st);
  const bar = add(paint(new T.BoxGeometry(0.22, 0.3, 4.2), ["#ff7ad0", "#9ad8ff", "#ffe34e"], (v) => v.z / 4.2 + 0.5), glow(), 3.66, 3.1, -0.9, st);
  bar.castShadow = false;
  add(paint(new T.BoxGeometry(4.4, 0.3, 0.22), ["#ffe34e", "#9ad8ff", "#ff7ad0"], (v) => v.x / 4.4 + 0.5), glow(), 0.3, 3.1, -3.86, st);
  // Curved cyan glass on the front
  add(new T.CylinderGeometry(3.2, 3.2, 2.6, 48, 1, true, -0.62, 1.24), glass(0x17c8ff, 0.72, { glow: 0x08b8ff, day: 0.35, night: 0.5 }), -2.0, 3.0, 0.75, st);
  add(new T.CylinderGeometry(2.6, 2.6, 1.5, 48, 1, true, 1.1, 0.9), glass(0xe8c8ff, 0.7, { glow: 0xb48cff, day: 0.1, night: 0.18 }), 2.5, 3.6, 0.6, st);
  // Bent pipe
  arch(1.9, 0.38, ["#8fb8ff", "#c9d6ff", "#8fb8ff"], 0, 0, Math.PI / 2, { p: st, y: 1.5, arc: Math.PI, mat: Object.assign(plastic(0xa9c4ff, { rough: 0.35 })) }).position.set(0.9, 0.0, 4.6);
  // Small ribs around the base
  for (let i = 0; i < 6; i++) arch(0.72, 0.21, ["#8cc6ff", "#5ea9ff"], 0, 0, Math.PI / 2, { p: st, arc: 1.75, mat: sky }).position.set(5.0 - 0.0, 0.0, 3.4 - i * 0.85).applyAxisAngle(new T.Vector3(0, 1, 0), 0);
  const pk = glow({ day: 0.95, night: 1 });
  for (let i = 0; i < 6; i++) arch(0.72, 0.21, ["#ff4a4f", "#ff66c9", "#a879ff"], 0, 0, 0, { p: st, arc: 1.75, mat: pk }).position.set(-3.2 + i * 1.1, 0, -5.0);

  // Dome
  const dome = grp(0.1, 8.05, -0.2, 0, st);
  const domeM = plastic(0x4b97f7, { rough: 0.3 });
  add(cyl(1.75, 2.75, 0.85), domeM, 0, 1.72, 0, dome);
  add(cyl(2.75, 2.75, 0.5), domeM, 0, 1.05, 0, dome);
  add(cyl(2.75, 1.7, 0.8), domeM, 0, -0.62, 0, dome);
  add(cyl(2.85, 2.75, 0.2), domeM, 0, -0.14, 0, dome);
  const BAND = ["#ffb400", "#ff6a2e", "#ff4f7d", "#d66bff", "#ff4f7d", "#ff6a2e", "#ffb400"];
  add(paint(cyl(2.8, 3.25, 0.42), BAND, byAngle), glow({ day: 0.97 }), 0, 0.6, 0, dome);
  add(paint(cyl(3.25, 2.8, 0.42), BAND, byAngle), glow({ day: 0.86, night: 0.92 }), 0, 0.18, 0, dome);

  /* ---------- floating signs ---------- */
  const text = textTexture("ONLINE ENERGY ", 6);
  const sign = (r, h, y, n, o = {}) => {
    const g = grp(o.x ?? 0, y, o.z ?? 0);
    const gap = o.gap ?? 0.35;
    for (let i = 0; i < n; i++) {
      const len = TAU / n - gap, a0 = (TAU / n) * i;
      const s = add(ringGeo(r, r + 0.12, h, a0, len, 40), glass(0xc6b6f6, o.a ?? 0.5, { glow: 0x7f7cff, day: 0.1, night: 0.2 }), 0, -h / 2, 0, g);
      s.renderOrder = 2;
    }
    const tm = new T.MeshBasicMaterial({ map: text, transparent: true, side: T.DoubleSide, depthWrite: false, toneMapped: false, blending: T.NormalBlending });
    tm.map = text.clone();
    tm.map.wrapS = T.RepeatWrapping;
    tm.map.repeat.x = o.rep ?? 1; tm.opacity = 0.9;
    const t = add(cyl(r - 0.06, r - 0.06, h * 0.6, 128, true), tm, 0, 0, 0, g, false);
    t.renderOrder = 3;
    floaters.push((time) => (g.rotation.y = time * (o.speed ?? 0.05)));
    return g;
  };
  sign(9.6, 1.75, 8.6, 4, { gap: 0.5, speed: 0.05 });
  sign(3.2, 0.9, 14.6, 3, { gap: 0.45, speed: -0.12, rep: 0.6 });
  const ico = add(new T.IcosahedronGeometry(0.62), new T.MeshStandardMaterial({ color: 0xffb27a, flatShading: true, emissive: 0xff6a4a, emissiveIntensity: 0.35 }), 0, 14.6, 0);
  floaters.push((t) => { ico.rotation.y = t * 0.5; ico.position.y = 14.6 + Math.sin(t * 1.1) * 0.22; });

  // META STATION cube
  const cube = grp(-3.6, 1.6, 9.6, -0.15);
  add(new T.BoxGeometry(3.0, 1.9, 1.6), glass(0x23dbe8, 0.6, { glow: 0x10c8ea, day: 0.4, night: 0.6 }), 0, 1.0, 0, cube);
  const mt = textTexture("META\nSTATION", 1, true);
  const mp = add(new T.PlaneGeometry(2.7, 1.55), new T.MeshBasicMaterial({ map: mt, transparent: true, depthWrite: false, toneMapped: false }), 0, 1.0, 0.83, cube, false);
  mp.renderOrder = 4;
  // Pots
  for (let i = 0; i < 4; i++) add(cyl(0.42, 0.34, 0.75, 32), pearl, 3.6 + i * 1.15, 1.55, 9.6 - i * 0.7);

  /* ---------- the neighbourhood ---------- */
  // Pagoda with ribbed discs
  {
    const g = grp(9.5, 0, 17.5);
    add(cyl(6.2, 6.6, 1.0), paper, 0, 0.5, 0, g);
    const ribbed = plastic(0xb79cf7, { rough: 0.5, glow: 0x5a22ff, day: 0.05, night: 0.2 });
    ribbed.flatShading = true;
    const rib = (r1, r2, h, y) => {
      const geo = cyl(r1, r2, h, 180), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
        if (r > 0.1) { const k = 1 + (Math.round(byAngle({ x, z }) * 180) % 2 ? 0.0 : 0.02); p.setX(i, x * k); p.setZ(i, z * k); p.setY(i, p.getY(i) + (k > 1 ? 0.05 : 0)); }
      }
      geo.computeVertexNormals();
      add(geo, ribbed, 0, y, 0, g);
    };
    const halo = (r, y, day = 0.95) => add(paint(cyl(r, r, 0.22), ["#8a4dff", "#d59bff", "#8a4dff"], byAngle), glow({ day }), 0, y, 0, g);
    rib(4.0, 5.2, 0.8, 1.6); halo(3.7, 2.15); rib(2.5, 3.6, 0.7, 2.6); halo(1.9, 3.05); rib(1.3, 1.9, 0.5, 3.4);
    add(cyl(0.02, 0.55, 3.0, 40), paper, 0, 5.1, 0, g);
    hover(g, 7.3, "#ff52b8");
    for (const a of [0.5, 2.6]) add(new T.CylinderGeometry(5.6, 5.6, 2.8, 32, 1, true, a, 0.65), glass(0xcfc2fb, 0.55, { glow: 0x8a7cff, day: 0.06, night: 0.12 }), 0, 2.6, 0, g);
  }
  // Red disc tower
  {
    const g = grp(24, 0, 2);
    add(cyl(7, 7.4, 1.1), paper, 0, 0.55, 0, g);
    const disc = (r, y, mat) => { const geo = new T.SphereGeometry(r, 64, 16, 0, TAU, 0, Math.PI / 2); geo.scale(1, 0.22, 1); add(geo, mat, 0, y, 0, g); add(cyl(r, r * 0.92, 0.2), mat, 0, y - 0.1, 0, g); };
    disc(5.4, 1.5, coral); disc(4.2, 3.1, plastic(0xffc1a8, { glow: 0xff5a3c, night: 0.35 })); disc(4.9, 4.5, plastic(0x8d9be0)); disc(2.7, 6.2, coral); disc(1.6, 7.4, coral);
    add(cyl(0.7, 0.7, 7.2, 32), coral, 0, 3.6, 0, g);
    hover(g, 9.4, "#ffd2a0");
  }
  // Orange spiral
  {
    const g = grp(15, 0, -21);
    for (let i = 0; i < 5; i++) add(ringGeo(5.2 - i * 0.25, 7.6 - i * 0.35, 0.95, i * 0.9, TAU * 0.86, 96), orange, 0, 0.8 + i * 2.0, 0, g);
    add(cyl(2.4, 2.8, 9, 64), plastic(0xe08a2a), 0, 4.5, 0, g);
    for (let i = 0; i < 8; i++) add(cyl(0.28, 0.28, 9, 16), orange, Math.cos((i / 8) * TAU) * 6.1, 4.5, Math.sin((i / 8) * TAU) * 6.1, g);
  }
  // Lattice drum
  {
    const g = grp(-24, 0, -11);
    add(cyl(9, 9.4, 0.6), plastic(0xf0a45e), 0, 0.3, 0, g);
    add(cyl(5.2, 5.6, 1.0), orange, 0, 1.0, 0, g);
    add(cyl(5.2, 5.0, 0.7), orange, 0, 6.6, 0, g);
    const n = 15;
    for (let i = 0; i < n; i++) for (const d of [-1, 1]) {
      const pts = [];
      for (let k = 0; k <= 8; k++) { const a = ((i + (d * k * 2.2) / 8) / n) * TAU + Math.sin(k * 1.7 + i) * 0.05; pts.push(new T.Vector3(Math.cos(a) * 4.8, 1.4 + (k / 8) * 5.0, Math.sin(a) * 4.8)); }
      add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, 0.17, 8), orange, 0, 0, 0, g);
    }
  }
  // Ribbed indigo drum
  {
    const g = grp(-13, 0, -24);
    add(cyl(8.4, 8.8, 0.8), blue, 0, 0.4, 0, g);
    add(cyl(6.2, 6.4, 7.6), indigo, 0, 4.2, 0, g);
    add(cyl(6.9, 6.5, 0.9), indigo, 0, 8.2, 0, g);
    add(cyl(5.4, 5.8, 0.6), plastic(0x1b1590), 0, 8.8, 0, g);
    const N = 56, im = new T.InstancedMesh(new T.CapsuleGeometry(0.2, 6.6, 4, 10), indigo, N), m = new T.Matrix4();
    for (let i = 0; i < N; i++) im.setMatrixAt(i, m.makeTranslation(Math.cos((i / N) * TAU) * 6.4, 4.2, Math.sin((i / N) * TAU) * 6.4));
    im.castShadow = true; g.add(im);
    add(paint(ringGeo(5.0, 5.2, 0.12), ["#49c8ff", "#49c8ff"], byAngle), glow(), 0, 9.3, 0, g);
  }
  // Lotus hall
  {
    const g = grp(-16.5, 0, 16.5);
    add(cyl(7.6, 7.9, 0.7), blue, 0, 0.35, 0, g);
    add(cyl(5.6, 5.9, 3.0, 96), plastic(0x3c7eea), 0, 1.9, 0, g);
    for (let i = 0; i < 24; i++) add(cyl(0.24, 0.24, 2.9, 12), sky, Math.cos((i / 24) * TAU) * 6.2, 1.9, Math.sin((i / 24) * TAU) * 6.2, g);
    add(cyl(4.6, 7.1, 1.7), plastic(0x5aa6f6, { rough: 0.4 }), 0, 4.2, 0, g);
    const star = new T.Shape();
    for (let i = 0; i <= 36; i++) { const a = (i / 36) * TAU, r = i % 4 < 2 ? 4.1 : 3.4; star[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
    const sg = new T.ExtrudeGeometry(star, { depth: 0.5, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 });
    sg.rotateX(-Math.PI / 2);
    add(sg, violet, 0, 5.0, 0, g);
    add(cyl(1.9, 2.3, 0.7), paper, 0, 5.9, 0, g);
    const petal = new T.SphereGeometry(0.95, 28, 20);
    petal.scale(0.75, 1.55, 0.3);
    paint(petal, ["#ff4bb0", "#ff6a3c", "#ffc21e"], (v) => v.y / 2.9 + 0.5);
    const pm = glow({ day: 0.98 });
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, p = add(petal, pm, Math.cos(a) * 1.15, 7.2, Math.sin(a) * 1.15, g); p.rotation.order = "YXZ"; p.rotation.y = -a + Math.PI / 2; p.rotation.x = 0.2; }
    const sm = new T.MeshBasicMaterial({ map: text.clone(), transparent: true, side: T.DoubleSide, depthWrite: false, toneMapped: false });
    const s = add(cyl(6.6, 7.6, 1.0, 96, true), sm, 0, 4.1, 0, g, false);
    s.renderOrder = 3;
  }
  // Umbrella carousel
  {
    const g = grp(-1.5, 0, 25);
    add(cyl(6.0, 6.3, 0.7), blue, 0, 0.35, 0, g);
    add(cyl(0.6, 4.6, 1.0, 12), plastic(0x7d55ea, { rough: 0.5 }), 0, 3.9, 0, g);
    add(cyl(4.6, 4.6, 0.25, 12), pearl, 0, 3.3, 0, g);
    const pole = plastic(0x8fd0cf);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      add(cyl(0.12, 0.12, 3.3, 10), violet, Math.cos(a) * 4.6, 1.75, Math.sin(a) * 4.6, g);
      const s = add(cyl(0.11, 0.11, 4.2, 10), pole, Math.cos(a) * 2.6, 3.98, Math.sin(a) * 2.6, g);
      s.rotation.order = "YXZ"; s.rotation.y = -a + Math.PI / 2; s.rotation.x = Math.PI / 2 + 0.245;
      add(new T.SphereGeometry(0.26, 14, 12), violet, Math.cos(a) * 4.65, 3.45, Math.sin(a) * 4.65, g);
    }
    hover(g, 5.9, "#ff9a5e", 1.7);
  }
  // Arches
  arch(3.4, 0.62, ["#4b30e6", "#6a4df5", "#8b6cff"], 17.5, 12.5, -0.7, { mat: glow({ day: 0.85, night: 0.5 }) });
  arch(3.0, 0.5, ["#ffcf3a", "#ff5e4a", "#b45cff", "#4bb8ff"], -14.5, -6.5, 0.9);
  arch(3.2, 0.55, ["#ff5f6e", "#c04a9c", "#8c5cff"], 7.5, 24.0, 0.4, { day: 0.85, night: 0.8 });
  arch(2.8, 0.5, ["#6a43d8", "#7a55e8"], -8.5, 14.5, 1.2, { mat: violet });
  // Yellow bridge
  {
    const s = new T.Shape(); s.moveTo(-4.4, 0); s.quadraticCurveTo(0, 6.2, 4.4, 0); s.lineTo(2.5, 0); s.quadraticCurveTo(0, 3.6, -2.5, 0);
    const g = new T.ExtrudeGeometry(s, { depth: 2.2, curveSegments: 40, bevelSize: 0.12, bevelThickness: 0.12 });
    const m = add(g, orange, -19.5, 0, 3.0); m.rotation.y = 0.6;
  }
  // Trees
  {
    const spots = [], rnd = mulberry(3);
    for (let i = 0; i < 96; i++) { const a = (i / 96) * TAU; if (Math.sin(a * 3 + 0.6) > -0.55) for (const r of [18.2, 19.5]) spots.push([Math.cos(a + (r > 19 ? 0.03 : 0)) * r, Math.sin(a + (r > 19 ? 0.03 : 0)) * r, i]); }
    const keep = spots.filter(([x, z]) => ![[9.5, 17.5, 7.2], [24, 2, 8.2], [-16.5, 16.5, 8.4], [-1.5, 25, 7], [15, -21, 8.4], [-24, -11, 10], [-13, -24, 9.4], [-19.5, 3, 5]].some(([a, b, r]) => Math.hypot(x - a, z - b) < r));
    const geo = new T.CapsuleGeometry(0.42, 0.75, 8, 18), m = new T.Matrix4();
    [plastic(0xf4e04a, { rough: 0.6 }), plastic(0x9fd6ea, { rough: 0.6 })].forEach((mat, k) => {
      const l = keep.filter((p, i) => (p[2] + (p[0] > 0 ? 0 : 1)) % 2 === k), im = new T.InstancedMesh(geo, mat, l.length);
      l.forEach(([x, z], i) => { const s = 0.9 + rnd() * 0.35; im.setMatrixAt(i, m.makeScale(s, s, s).setPosition(x, 1.0 * s, z)); });
      im.castShadow = im.receiveShadow = true; scene.add(im);
    });
  }
  // Fences
  for (const [cx, cz, r, a0, n] of [[0, 0, 33, -0.35, 16], [0, 0, 34, 2.55, 18], [0, 0, 31, 4.35, 12]])
    for (let i = 0; i < n; i++) { const a = a0 + i * 0.05, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; const p = add(new T.CylinderGeometry(0.02, 0.5, 0.5, 4), pearl, x, 1.6, z); p.rotation.y = -a + Math.PI / 4; const q = add(new T.BoxGeometry(0.6, 1.3, 0.6), pearl, x, 0.7, z); q.rotation.y = -a; }
  // Hexagons on the horizon
  {
    const geo = new T.CylinderGeometry(1, 1, 0.12, 6), l = [], m = new T.Matrix4(), rnd = mulberry(11);
    for (let i = 0; i < 260; i++) { const a = rnd() * TAU, r = 38 + rnd() * 42; l.push([Math.cos(a) * r, Math.sin(a) * r, 0.7 + rnd() * 1.6]); }
    const im = new T.InstancedMesh(geo, paper, l.length);
    l.forEach(([x, z, s], i) => im.setMatrixAt(i, m.makeScale(s, 1, s).setPosition(x, 0.06, z)));
    scene.add(im);
  }

  // Thing that hovers above a tower, with a rainbow ring
  function hover(g, y, color, s = 1) {
    const h = grp(0, y, 0, 0, g);
    const o = add(new T.OctahedronGeometry(0.42 * s), new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.5, flatShading: true }), 0, 0, 0, h);
    o.scale.y = 1.7;
    const r = new T.TorusGeometry(1.15 * s, 0.07, 10, 64); r.rotateX(Math.PI / 2);
    add(paint(r, RAIN, byAngle), glow(), 0, 0, 0, h, false);
    floaters.push((t) => { h.position.y = y + Math.sin(t * 1.3 + y) * 0.16; o.rotation.y = t * 0.9; });
  }

  /* ---------- soft halos, stronger at night ---------- */
  const haloTex = radial();
  const halos = [];
  const halo = (color, x, y, z, s, day, night) => {
    const m = new T.SpriteMaterial({ map: haloTex, color, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false });
    const sp = new T.Sprite(m); sp.position.set(x, y, z); sp.scale.setScalar(s); scene.add(sp); halos.push([m, day, night]);
  };
  halo(0xff5a7a, 0, 10, 0, 12, 0.05, 0.42); halo(0xff7a3c, -16.5, 7.6, 16.5, 10, 0.08, 0.5); halo(0xffb060, 24, 5.2, 2, 11, 0.12, 0.45);
  halo(0x4b8cff, 0, 8.8, 9.6, 12, 0.03, 0.18); halo(0x8a4dff, 9.5, 2.6, 17.5, 15, 0.06, 0.35); halo(0x23c8ff, -3.6, 2.6, 10.4, 6, 0.08, 0.32); halo(0xff66c9, 5, 2.4, -3, 7, 0.04, 0.3);

  /* ---------- light ---------- */
  scene.environment = env;
  const hemi = new T.HemisphereLight(0xe9dcff, 0x7b4cff, 1);
  const sun = new T.DirectionalLight(0xfff1e2, 1);
  sun.position.set(-22, 38, 26);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: 5, far: 110 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06; sun.shadow.radius = 5;
  scene.add(hemi, sun);
  const pts = [[0x5a22ff, 0, 3.2, 11, 20], [0xff4a78, 0, 9.5, 5.5, 16], [0xff7a3c, -16.5, 10, 16.5, 20], [0x2fb8ff, -6, 4, 7, 16], [0xff5a4a, 22, 8, 8, 20]].map(([c, x, y, z, d]) => {
    const l = new T.PointLight(c, 1, d, 1.6); l.position.set(x, y, z); scene.add(l); return l;
  });

  const dayBg = C(0xb79cf6), nightBg = C(0x17132b);
  scene.background = new T.Color();
  scene.fog = new T.Fog(0xffffff, 42, 92);
  const mix = T.MathUtils.lerp;
  const setMode = (n) => {
    scene.background.copy(dayBg).lerp(nightBg, n);
    scene.fog.color.copy(scene.background);
    hemi.intensity = mix(1.75, 0.42, n);
    hemi.color.set(0xf2eaff).lerp(C(0x5a4fc0), n);
    hemi.groundColor.set(0x8a5cff).lerp(C(0x2a10a0), n);
    sun.intensity = mix(2.5, 0.22, n);
    scene.environmentIntensity = mix(0.3, 0.05, n);
    sun.color.set(0xfff1e2).lerp(C(0x8f86ff), n);
    pts.forEach((l, i) => (l.intensity = mix(i ? 4 : 30, i ? 60 : 90, n)));
    for (const m of mats) {
      const u = m.userData;
      if (u.k) m.color.copy(u.base).multiplyScalar(mix(u.k[0], u.k[1], n));
      else { m.emissiveIntensity = mix(u.ei[0], u.ei[1], n); }
    }
    for (const [m, d, k] of halos) m.opacity = mix(d, k, n);
  };
  setMode(0);
  return { scene, setMode, tick: (t) => floaters.forEach((f) => f(t)) };
}

function mulberry(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function textTexture(s, repeat, stacked) {
  const c = document.createElement("canvas"), x = c.getContext("2d");
  if (stacked) { c.width = 1024; c.height = 588; } else { c.width = 4096; c.height = 160; }
  x.textBaseline = "middle"; x.fillStyle = "#8ef1ff"; x.shadowColor = "#19c4ff";
  if (stacked) {
    x.textAlign = "center"; x.shadowBlur = 40; x.font = "800 210px 'Inter Tight',Arial,sans-serif";
    s.split("\n").forEach((l, i) => { for (let k = 0; k < 2; k++) x.fillText(l, 512, 185 + i * 215); });
  } else {
    x.shadowBlur = 22; x.font = "800 118px 'Inter Tight',Arial,sans-serif";
    const w = x.measureText(s).width, n = Math.round(4096 / w); x.save(); x.scale(4096 / (n * w), 1);
    for (let i = -1; i <= n; i++) for (let k = 0; k < 2; k++) x.fillText(s, i * w, 84);
    x.restore();
  }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.wrapS = T.RepeatWrapping; return t;
}
function radial() {
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,.35)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new T.CanvasTexture(c);
}

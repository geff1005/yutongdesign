// The foldable. Units are centimetres, taken from Apple's published size:
// open 164.6 x 117.8 x 5.2 mm, closed 84.1 x 117.8 x 11.3 mm.
import * as T from "three";

export const W = 8.23, H = 11.78, D = 0.52;
const R = 1.25, BZ = 0.2;
export const INNER = 2670 / 1878, COVER = 1398 / 2034;

// A half: square corners at the hinge (x = 0), round ones at x = w.
function half(w, h, r, x0 = 0) {
  const s = new T.Shape(), t = h / 2;
  s.moveTo(x0, -t); s.lineTo(w - r, -t); s.absarc(w - r, -t + r, r, -Math.PI / 2, 0); s.lineTo(w, t - r); s.absarc(w - r, t - r, r, 0, Math.PI / 2); s.lineTo(x0, t); s.closePath();
  return s;
}
const flat = (shape, uv) => {
  const g = new T.ShapeGeometry(shape, 24), p = g.attributes.position, a = g.attributes.uv;
  for (let i = 0; i < p.count; i++) a.setXY(i, ...uv(p.getX(i), p.getY(i)));
  return g;
};

function screenMat(map, ui) {
  return new T.ShaderMaterial({
    uniforms: { map: { value: map }, ui: { value: ui }, uiA: { value: 0 }, on: { value: 1 }, shade: { value: 0 } },
    vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 v;uniform sampler2D map,ui;uniform float uiA,on,shade;
      void main(){vec3 c=texture2D(map,v).rgb;vec4 u=texture2D(ui,v);
      c=c*(1.-u.a*uiA)+u.rgb*uiA; // premultiplied
      c*=on*(1.-shade);
      vec3 o=max(c-.55,0.);c=min(c,.55)+.45*(1.-exp(-o/.45)); // soft shoulder
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`,
  });
}

export function buildDevice(innerTex, coverTex, innerUI, coverUI) {
  const root = new T.Group(), slide = new T.Group(), left = new T.Group(), right = new T.Group();
  root.add(slide); slide.add(left, right);
  const PIV = 0.045;
  left.position.z = PIV;
  const metal = new T.MeshStandardMaterial({ color: 0xe9e6e2, metalness: 1, roughness: 0.16, envMapIntensity: 1.1 });
  const back = new T.MeshPhysicalMaterial({ color: 0xdedbd6, roughness: 0.42, metalness: 0, clearcoat: 0.4, clearcoatRoughness: 0.35 });
  const spine = new T.MeshStandardMaterial({ color: 0xd5d1cb, metalness: 1, roughness: 0.32 });
  const black = new T.MeshBasicMaterial({ color: 0x050507 });
  const lens = new T.MeshPhysicalMaterial({ color: 0x07080c, roughness: 0.08, metalness: 0.2, clearcoat: 1 });

  const bev = 0.07;
  const bodyGeo = new T.ExtrudeGeometry(half(W - bev, H - bev * 2, R - bev, 0.0), { depth: D - bev * 2, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 5, curveSegments: 24 });
  bodyGeo.translate(0, 0, -D + bev);
  const body = () => new T.Mesh(bodyGeo, metal);
  const plate = (mat, inset, r, x0 = inset * 0.4) => new T.Mesh(new T.ShapeGeometry(half(W - inset, H - inset * 2, r, x0), 24), mat);

  const innerW = (W - BZ) * 2, innerH = H - BZ * 2;
  const innerUV = (sgn) => (x, y) => [(sgn * x) / innerW + 0.5, y / innerH + 0.5];
  const matL = screenMat(innerTex, innerUI), matR = screenMat(innerTex, innerUI), matC = screenMat(coverTex, coverUI);
  const inShape = () => half(W - BZ, innerH, R - BZ, 0);

  // Right half: inner screen, camera back.
  right.add(body());
  const bzR = plate(black, 0.09, R - 0.09, 0); bzR.position.z = 0.004;
  const scR = new T.Mesh(flat(inShape(), innerUV(1)), matR); scR.position.z = 0.012;
  const bkR = plate(back, 0.1, R - 0.1); bkR.rotation.y = Math.PI; bkR.scale.x = -1; bkR.position.z = -D - 0.004;
  right.add(bzR, scR, bkR);
  // Camera plateau and two lenses
  const plat = new T.Mesh(new T.ExtrudeGeometry(roundRect(W - 0.9, 2.9, 1.3), { depth: 0.12, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 5, curveSegments: 24 }), back);
  plat.position.set(W / 2, H / 2 - 1.95, -D - 0.13); right.add(plat);
  for (const x of [W - 1.9, W - 4.35]) {
    const ringM = new T.Mesh(new T.CylinderGeometry(1.12, 1.16, 0.28, 64), metal), gl = new T.Mesh(new T.CylinderGeometry(0.98, 0.98, 0.3, 64), lens), dot = new T.Mesh(new T.CylinderGeometry(0.4, 0.4, 0.31, 48), new T.MeshPhysicalMaterial({ color: 0x1a2346, roughness: 0.05, clearcoat: 1 }));
    for (const m of [ringM, gl, dot]) { m.rotation.x = Math.PI / 2; m.position.set(x, H / 2 - 1.95, -D - 0.3); right.add(m); }
  }
  // Side buttons
  for (const [y, h] of [[1.6, 1.7], [-3, 1.2]]) { const b = new T.Mesh(new T.CapsuleGeometry(0.1, h, 6, 12), metal); b.position.set(W + 0.0, y, -D / 2); right.add(b); }

  // Left half: inner screen, cover screen on its outside. Mirrored in x.
  const mirror = new T.Group(); mirror.scale.x = -1; left.add(mirror);
  const lb = body(); mirror.add(lb); mirror.position.z = -PIV;
  const bzL = plate(black.clone(), 0.09, R - 0.09, 0); bzL.material.side = T.DoubleSide; bzL.position.z = 0.004; mirror.add(bzL);
  const scL = new T.Mesh(flat(inShape(), innerUV(-1)), matL); matL.side = T.DoubleSide; scL.position.z = 0.012; mirror.add(scL);
  const out = new T.Group(); out.rotation.y = Math.PI; out.position.z = -D - PIV; left.add(out);
  const bzC = plate(black, 0.07, R - 0.07); bzC.position.z = 0.004; out.add(bzC);
  const cx0 = 0.2, cw = W - BZ - cx0;
  const scC = new T.Mesh(flat(half(W - BZ, innerH, R - BZ, cx0), (x, y) => [(x - cx0) / cw, y / innerH + 0.5]), matC); scC.position.z = 0.012; out.add(scC);
  const hole = new T.Mesh(new T.CircleGeometry(0.3, 40), black); hole.position.set(W - 1.05, H / 2 - 1.05, 0.02); out.add(hole);
  const eye = new T.Mesh(new T.CircleGeometry(0.11, 32), new T.MeshBasicMaterial({ color: 0x141b33 })); eye.position.set(W - 1.05, H / 2 - 1.05, 0.024); out.add(eye);

  // Hinge spine
  const sp = new T.Mesh(new T.CylinderGeometry(1, 1, H - 0.12, 48, 1, false, Math.PI / 2, Math.PI), spine);
  slide.add(sp);

  const crease = new T.Mesh(new T.PlaneGeometry(0.5, innerH), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: 0 } }, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;uniform float k;void main(){float d=abs(v.x-.5)*2.;gl_FragColor=vec4(vec3(v.x<.5?0.:1.),k*(1.-d)*(v.x<.5?.10:.06));}" }));
  crease.position.z = 0.02; slide.add(crease);

  const night = { metal: new T.Color(0x3a4257), back: new T.Color(0x1d2433), spine: new T.Color(0x39415a) }, day = { metal: new T.Color(0xe9e6e2), back: new T.Color(0xdedbd6), spine: new T.Color(0xd5d1cb) };
  return {
    root, screens: { inner: [scL, scR], cover: scC }, mats: { matL, matR, matC },
    setMode(n) {
      metal.color.copy(day.metal).lerp(night.metal, n); spine.color.copy(day.spine).lerp(night.spine, n);
      back.color.copy(day.back).lerp(night.back, n);
    },
    // f: 0 closed, 1 open flat
    setFold(f) {
      const a = Math.PI * (1 - f);
      left.rotation.y = a;
      slide.position.x = -(W / 2) * (1 - Math.cos(a)) / 2;
      // The spine sinks into the body when the phone lies flat.
      const s = Math.sin(a / 2);
      // Half cylinder on the outer side of the fold, flattened once the phone is shut.
      sp.position.set(0, 0, PIV); sp.visible = f < 0.985; sp.rotation.y = a / 2;
      sp.scale.set(0.565 * s, 1, T.MathUtils.lerp(0.5, 0.17, s ** 6));
      const inner = T.MathUtils.smoothstep(f, 0.12, 0.42), cover = 1 - T.MathUtils.smoothstep(f, 0.42, 0.62);
      matL.uniforms.on.value = matR.uniforms.on.value = inner; matC.uniforms.on.value = cover;
      matL.uniforms.shade.value = 0.28 * Math.sin(a) ; matR.uniforms.shade.value = 0.08 * Math.sin(a);
      crease.visible = f > 0.985; crease.material.uniforms.k.value = 1;
      return { inner: inner > 0.001, cover: cover > 0.001 };
    },
  };
}
function roundRect(w, h, r) { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; }

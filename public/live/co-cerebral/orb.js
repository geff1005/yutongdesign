/* The Cocereb character: a glass sphere with soft light eyes, redrawn in code
   from the Spline original so mood and colour can be driven by the session. */
(function (root) {
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  // core, body, edge
  const SKIN = {
    facts: ["#b9bcc0", "#dfe1e3", "#f7f8f9"],
    empathy: ["#c9628f", "#ff8f8c", "#ffe9a0"],
    optimise: ["#ffc64a", "#ffea62", "#ffe3cf"],
    critic: ["#3c3d42", "#74767c", "#c9cbd0"],
    innovate: ["#a9c96a", "#e6fb3c", "#74f3e2"],
    conduct: ["#3fb3c0", "#5cf0ee", "#c9fb7e"],
  };
  for (const k in SKIN) SKIN[k] = SKIN[k].map(hex);
  // w and h: eye size. arch: smile. tilt: brow. ty: gaze up or down. tint: colour the mood washes in.
  const MOODS = {
    calm:      { w: .088, h: .165, arch: 0, tilt: 0, ty: 0, wob: .012, bob: 1, tint: ["#ffffff", 0], icon: "" },
    listen:    { w: .1, h: .185, arch: 0, tilt: 0, ty: .1, wob: .016, bob: 1.2, tint: ["#ffffff", .12], icon: "ear" },
    think:     { w: .082, h: .085, arch: 0, tilt: 0, ty: .3, wob: .04, bob: .7, tint: ["#b7a6ff", .28], icon: "dots" },
    speak:     { w: .092, h: .16, arch: 0, tilt: 0, ty: 0, wob: .026, bob: 2, tint: ["#ffffff", .06], icon: "" },
    happy:     { w: .125, h: .06, arch: 5, tilt: 0, ty: .04, wob: .018, bob: 2.2, tint: ["#ff9fc4", .34], icon: "heart" },
    excited:   { w: .115, h: .2, arch: 0, tilt: 0, ty: .06, wob: .03, bob: 3.6, tint: ["#ffe600", .4], icon: "spark" },
    curious:   { w: .105, h: .185, arch: 0, tilt: 0, ty: .14, wob: .02, bob: 1.4, tint: ["#8be9ff", .28], icon: "ask" },
    worried:   { w: .115, h: .08, arch: 0, tilt: .42, ty: -.05, wob: .03, bob: .8, tint: ["#9db4d8", .45], icon: "drop" },
    sad:       { w: .125, h: .055, arch: 0, tilt: .5, ty: -.3, wob: .008, bob: .45, tint: ["#4f78d6", .55], icon: "rain" },
    annoyed:   { w: .135, h: .058, arch: 0, tilt: -.45, ty: 0, wob: .03, bob: 2.8, tint: ["#ff3b1f", .6], icon: "bang" },
    surprised: { w: .12, h: .2, arch: 0, tilt: 0, ty: .1, wob: .03, bob: 1, tint: ["#ffffff", .3], icon: "bang" },
  };
  for (const k in MOODS) MOODS[k].tintRgb = hex(MOODS[k].tint[0]);

  const FS = `precision highp float;varying vec2 v;uniform vec3 c0,c1,c2,ct;uniform float t,wob,am,arch,tilt,px;uniform vec2 look,eye;
  float n(vec2 p){return sin(p.x*2.1+t*.7)*.5+sin(p.y*2.7-t*.9)*.3+sin((p.x+p.y)*1.7+t*.5)*.4;}
  float lid(vec2 q,float s){
    vec2 e=vec2(look.x*.42+s*.2,look.y*.42+.03);float k=sqrt(max(.15,1.-dot(e,e)));
    vec2 l=q-e;l.x/=mix(1.,k,.7);float a=tilt*s;l=mat2(cos(a),sin(a),-sin(a),cos(a))*l;
    float ax=min(abs(l.x),eye.x*1.25);l.y+=arch*ax*ax-arch*.004;float r=min(eye.x,eye.y)*.95;
    return (length(max(abs(l)-eye+r,0.))-r)/sqrt(1.+4.*arch*arch*ax*ax*.5);}
  void main(){
    float a=atan(v.y,v.x);float R=1.+wob*(sin(a*2.+t*1.3)+.6*sin(a*3.-t*1.7));vec2 q=v/R;float d=length(q);
    float mask=smoothstep(1.,1.-px*2.,d);if(mask<=0.){gl_FragColor=vec4(0.);return;}
    float g=smoothstep(-.75,.95,dot(q,vec2(.55,.62))+.22*n(q*1.4));
    vec3 c=mix(c1,c2,g*.85);
    c=mix(c,c0,.8*exp(-3.2*dot(q-look*.18,q-look*.18)));
    float lum=dot(c,vec3(.3,.59,.11));c=mix(c,ct*mix(.75,1.1,lum),am*(1.-.35*g));
    c+=.16*exp(-9.*dot(q-vec2(-.35,.5),q-vec2(-.35,.5)));
    c=mix(c,vec3(1.),.72*smoothstep(.8,1.,d)*smoothstep(-1.2,.6,q.y+q.x*.3)+.18*smoothstep(.6,1.,d));
    c=mix(c,vec3(1.),.9*smoothstep(.965,.985,d));
    float ed=min(lid(q,-1.),lid(q,1.));
    c=mix(c,vec3(1.),smoothstep(.045,-.03,ed));c+=.1*smoothstep(.16,0.,ed);
    float al=mask*mix(.97,.86,smoothstep(.7,1.,d));gl_FragColor=vec4(min(c,1.)*al,al);}`;
  const VS = "attribute vec2 p;varying vec2 v;void main(){v=p*1.17;gl_Position=vec4(p,0.,1.);}";

  const still = matchMedia("(prefers-reduced-motion:reduce)");
  let gl, U = {}, board, orbs = [], mouse = null;
  function init() {
    board = document.createElement("canvas"); board.width = board.height = 640;
    gl = board.getContext("webgl", { premultipliedAlpha: true, alpha: true });
    if (!gl) return;
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s); }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl = null; return; }
    gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
    for (const u of ["c0", "c1", "c2", "ct", "t", "wob", "am", "arch", "tilt", "px", "look", "eye"]) U[u] = gl.getUniformLocation(prog, u);
  }
  const mixv = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);

  class Orb {
    constructor(canvas, role, mood = "calm") {
      this.c = canvas; this.x = canvas.getContext("2d"); this.look = [0, 0]; this.seed = Math.random() * 40; this.blinkAt = 2 + Math.random() * 4;
      this.role = role; this.mood = mood; const m = MOODS[mood];
      this.now = { skin: SKIN[role], tint: m.tintRgb, am: m.tint[1], w: m.w, h: m.h, arch: m.arch, tilt: m.tilt, ty: m.ty, wob: m.wob, bob: m.bob };
      this.phase = 0; orbs.push(this);
    }
    set(role, mood) { if (role) this.role = role; if (mood) this.mood = mood; this.c.dataset.mood = this.mood; if (still.matches || !gl) this.draw(0, 1); return this; }
    draw(t, k) {
      const box = this.c.clientWidth; if (!box) return;
      const dpr = Math.min(devicePixelRatio || 1, 2), S = Math.min(640, Math.round(box * dpr));
      if (this.c.width !== S) this.c.width = this.c.height = S;
      const m = MOODS[this.mood], n = this.now;
      n.skin = n.skin.map((c, i) => mixv(c, SKIN[this.role][i], k)); n.tint = mixv(n.tint, m.tintRgb, k);
      n.am += (m.tint[1] - n.am) * k; for (const f of ["w", "h", "arch", "tilt", "ty", "wob", "bob"]) n[f] += (m[f] - n[f]) * k;
      let tx = Math.sin(t * .4 + this.seed) * .22, ty = Math.cos(t * .33 + this.seed) * .1;
      if (mouse && !still.matches) { const r = this.c.getBoundingClientRect(), dx = mouse[0] - r.left - r.width / 2, dy = r.top + r.height / 2 - mouse[1], L = Math.hypot(dx, dy) + r.width * .6; tx = dx / L * .95; ty = dy / L * .8; }
      if (still.matches) { tx = 0; ty = 0; }
      this.look = mixv(this.look, [tx, Math.max(-.7, Math.min(.7, ty + n.ty))], still.matches ? 1 : k * .8);
      this.phase += .016 * n.bob * 2; const bob = still.matches ? 0 : Math.sin(this.phase) * .022 * Math.min(n.bob, 2.4);
      let lid = 1; if (t > this.blinkAt) { const b = (t - this.blinkAt) / .17; lid = b < 1 ? Math.abs(1 - 2 * b) : 1; if (b >= 1) this.blinkAt = t + 2 + Math.random() * 4; }
      const x = this.x; x.clearRect(0, 0, S, S);
      if (!gl) { // no WebGL: a flat gradient with the same eyes
        const css = (c) => `rgb(${c.map((v) => v * 255 | 0)})`, g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S * .44);
        g.addColorStop(0, css(mixv(n.skin[0], n.tint, n.am))); g.addColorStop(.7, css(mixv(n.skin[1], n.tint, n.am))); g.addColorStop(1, "#fff");
        x.fillStyle = g; x.beginPath(); x.arc(S / 2, S / 2, S * .44, 0, 7); x.fill(); x.fillStyle = "#fff";
        for (const s of [-1, 1]) { x.beginPath(); x.ellipse(S / 2 + s * S * .09, S / 2 - n.ty * S * .15, n.w * S * .42, n.h * S * .42, -n.tilt * s, 0, 7); x.fill(); } return;
      }
      gl.viewport(0, 0, S, S); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform3fv(U.c0, n.skin[0]); gl.uniform3fv(U.c1, n.skin[1]); gl.uniform3fv(U.c2, n.skin[2]); gl.uniform3fv(U.ct, n.tint);
      gl.uniform1f(U.t, t + this.seed); gl.uniform1f(U.wob, still.matches ? 0 : n.wob); gl.uniform1f(U.am, n.am); gl.uniform1f(U.arch, n.arch); gl.uniform1f(U.tilt, n.tilt); gl.uniform1f(U.px, 1.2 / S * 2);
      gl.uniform2f(U.look, this.look[0], this.look[1]); gl.uniform2f(U.eye, n.w, Math.max(.012, n.h * lid));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      x.drawImage(board, 0, 640 - S, S, S, 0, bob * S, S, S);
    }
  }
  function loop(ms) { const t = ms / 1000; if (!document.hidden) for (const o of orbs) if (o.c.isConnected && o.c.offsetParent) o.draw(t, .09); if (!still.matches) requestAnimationFrame(loop); }
  init();
  addEventListener("pointermove", (e) => { mouse = e.pointerType === "touch" ? null : [e.clientX, e.clientY]; }, { passive: true });
  document.addEventListener("pointerleave", () => { mouse = null; });
  requestAnimationFrame(loop);
  addEventListener("resize", () => { if (still.matches) orbs.forEach((o) => o.draw(0, 1)); });
  root.Orb = Orb; root.MOODS = MOODS;
})(this);

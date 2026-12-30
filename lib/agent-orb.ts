// The Co Cerebral agent as a button: a clear glass bubble that keeps changing
// colour. It turns vivid when touched or open and wriggles under the pointer. Opening it closes the eyes and grows a cross in their place.
// Colours and eyes follow public/live/co-cerebral/orb.js.
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
// core, body, edge
const SKINS = [
  ["#3fb3c0", "#5cf0ee", "#c9fb7e"],
  ["#a9c96a", "#e6fb3c", "#74f3e2"],
  ["#ffc64a", "#ffea62", "#ffe3cf"],
  ["#c9628f", "#ff8f8c", "#ffe9a0"],
  ["#7a6fe0", "#b7a6ff", "#8be9ff"],
].map((skin) => skin.map(rgb));
// At rest the bubble is as quiet as the Facts agent, with a hint of the colour.
const REST = ["#b9bcc0", "#dfe1e3", "#f7f8f9"].map(rgb);
const REST_COLOUR = 0.6;
const SECONDS_PER_SKIN = 5;

const VERTEX = "attribute vec2 p;varying vec2 v;void main(){v=p*1.6;gl_Position=vec4(p,0.,1.);}";
const FRAGMENT = `precision highp float;varying vec2 v;uniform vec3 c0,c1,c2;uniform float t,px,lid,cross_,wob;uniform vec2 look;
float wave(vec2 p){return sin(p.x*2.1+t*.7)*.5+sin(p.y*2.7-t*.9)*.3+sin((p.x+p.y)*1.7+t*.5)*.4;}
float edge(float a){return 1.+wob*(.022*sin(a*2.+t*2.1)+.012*sin(a*3.-t*2.7));}
float bar(vec2 p,vec2 d,float h){return length(p-d*clamp(dot(p,d),-h,h));}
void main(){
  float a=atan(v.y,v.x);vec2 q=v/edge(a);float d=length(q);
  float mask=smoothstep(1.,1.-px*2.,d);
  float g=smoothstep(-.75,.95,dot(q,vec2(.55,.62))+.3*wave(q*1.4));
  vec3 body=mix(c1,c2,g*.85);
  // The shadow takes the colour of the drop, so no dark ring forms around it.
  float glow=.22*smoothstep(1.55,.75,length(v+vec2(0.,.14)));
  vec3 c=mix(body,c0,.7*exp(-3.2*dot(q-look*.4,q-look*.4)));
  c+=.18*exp(-9.*dot(q-vec2(-.35,.5),q-vec2(-.35,.5)));
  c=mix(c,vec3(1.),.72*smoothstep(.76,1.,d)*smoothstep(-1.2,.6,q.y+q.x*.3)+.2*smoothstep(.55,1.,d));
  c=mix(c,vec3(1.),.9*smoothstep(.95,.975,d));
  vec2 m=q-look;
  vec2 e=abs(vec2(abs(m.x)-.2,m.y))-vec2(.095,.185*lid);
  float mark=min(length(max(e+.09,0.))-.09,1.);
  if(lid<.03)mark=1.;
  float h=.27*cross_;
  if(h>.01)mark=min(mark,min(bar(q,vec2(.7071),h),bar(q,vec2(.7071,-.7071),h))-.065);
  float lit=smoothstep(px*2.,-px,mark);
  c+=.1*smoothstep(.16,0.,mark);
  c=mix(c,vec3(1.),lit);
  float al=max(mix(.62,.34,smoothstep(.35,1.,d)),max(lit,.9*smoothstep(.95,.975,d)));
  vec3 under=mix(body,c0,.35)*glow;
  gl_FragColor=vec4(mix(under,min(c,1.)*al,mask),mix(glow,al,mask));}`;

/** Draws the agent on a canvas. Returns null when WebGL is not available. */
export function mountAgentOrb(canvas: HTMLCanvasElement, startOpen: boolean) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = { c0: at("c0"), c1: at("c1"), c2: at("c2"), t: at("t"), px: at("px"), lid: at("lid"), cross: at("cross_"), look: at("look"), wob: at("wob") };

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let open = startOpen;
  let shut = open ? 1 : 0; // 0: eyes, 1: cross
  let look = [0, 0];
  let hover = false;
  let wobble = 0;
  let vivid = open ? 1 : REST_COLOUR;
  let pointer: [number, number] | null = null;
  let blinkAt = 2;
  let last = 0;
  let raf = 0;

  const draw = (ms: number) => {
    const t = still.matches ? 0 : ms / 1000;
    const step = still.matches ? 1 : Math.min(1, ((ms - last) / 1000) * 9);
    last = ms;
    const size = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
    if (!size) return;
    if (canvas.width !== size) canvas.width = canvas.height = size;
    shut += ((open ? 1 : 0) - shut) * step;
    wobble += ((hover && !still.matches ? 1 : 0) - wobble) * step * 0.4;
    vivid += ((hover || open ? 1 : REST_COLOUR) - vivid) * step * 0.6;

    let target = [Math.sin(t * 0.5) * 0.12, Math.cos(t * 0.4) * 0.07];
    if (pointer && !still.matches) {
      const box = canvas.getBoundingClientRect();
      const dx = pointer[0] - box.left - box.width / 2;
      const dy = box.top + box.height / 2 - pointer[1];
      const far = Math.hypot(dx, dy) + box.width * 0.6;
      target = [(dx / far) * 0.28, (dy / far) * 0.24];
    }
    look = look.map((value, i) => value + (target[i] - value) * step * 0.7);
    let blink = 1;
    if (t > blinkAt) {
      const k = (t - blinkAt) / 0.18;
      blink = k < 1 ? Math.abs(1 - 2 * k) : 1;
      if (k >= 1) blinkAt = t + 2 + Math.random() * 4;
    }

    const turn = t / SECONDS_PER_SKIN;
    const from = SKINS[Math.floor(turn) % SKINS.length];
    const to = SKINS[(Math.floor(turn) + 1) % SKINS.length];
    const k = turn % 1;
    const mix = from.map((colour, i) => colour.map((value, j) => REST[i][j] + (value + (to[i][j] - value) * k - REST[i][j]) * vivid));

    gl.viewport(0, 0, size, size);
    gl.uniform3fv(uniforms.c0, mix[0]);
    gl.uniform3fv(uniforms.c1, mix[1]);
    gl.uniform3fv(uniforms.c2, mix[2]);
    gl.uniform1f(uniforms.t, t);
    gl.uniform1f(uniforms.px, 3.2 / size);
    gl.uniform1f(uniforms.lid, Math.max(0, 1 - shut * 2) * Math.max(0.12, blink));
    gl.uniform1f(uniforms.cross, Math.max(0, shut * 2 - 1));
    gl.uniform1f(uniforms.wob, wobble);
    gl.uniform2f(uniforms.look, look[0], look[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = (ms: number) => {
    draw(ms);
    if (!still.matches) raf = requestAnimationFrame(tick);
  };
  const move = (event: PointerEvent) => {
    pointer = event.pointerType === "touch" ? null : [event.clientX, event.clientY];
  };
  const button = canvas.parentElement!;
  const enter = () => {
    hover = true;
  };
  const leave = () => {
    hover = false;
  };
  const restart = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  };
  window.addEventListener("pointermove", move, { passive: true });
  button.addEventListener("pointerenter", enter);
  button.addEventListener("pointerleave", leave);
  still.addEventListener("change", restart);
  restart();

  return {
    setOpen(next: boolean) {
      open = next;
      if (still.matches) restart();
    },
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      button.removeEventListener("pointerenter", enter);
      button.removeEventListener("pointerleave", leave);
      still.removeEventListener("change", restart);
    },
  };
}

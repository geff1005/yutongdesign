// 平仄成形：一個字是一節，聲調決定這一節的長短、收放和斷續。
import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {TONES} from './tones.js';
export const NAME=['平','上','去','入','平仄皆可'];
export const MODES={bone:['骨','Bone','平仄做骨架，一個字是一節',['長而圓','向外揚起','向內收落','忽然切斷']],node:['節','Joint','平仄做節拍，像竹節一段一段',['寬而厚','上口張開','下口張開','薄薄一片']],skin:['面','Skin','外形不變，平仄刻在表面',['光滑','寬切面','窄切面','一道深口']]};
export const toneOf=c=>{const i=TONES.findIndex(s=>s.includes(c));return i<0?0:i};
const LEN=[1.5,1,1,.72,1.2],GAP=.55;
// 詞句轉成節：[{c,t,a,b,line}]，a、b 是從頭到尾的比例
export function parse(lines,tones){let y=0,k=0;const s=[];lines.forEach((l,n)=>{[...l].forEach((c,i)=>{const t=tones?+tones[k++]:toneOf(c),d=LEN[t]*(n===lines.length-1&&i===[...l].length-1&&t%4===0?1.35:1);s.push({c,t,a:y,b:y+=d,line:n,end:i===[...l].length-1})});if(n<lines.length-1)y+=GAP});s.forEach(q=>{q.a/=y;q.b/=y});return s}
const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},bump=(u,p)=>Math.sin(Math.PI*Math.pow(u,Math.log(.5)/Math.log(p))),
PK=[.5,.22,.78,.4,.5];
const poly=(a,n)=>{const w=2*Math.PI/n,m=((a%w)+w)%w;return Math.cos(w/2)/Math.cos(m-w/2)};
// 骨：沿中軸把收放揉順，只有入聲的斷口和換行處保持銳利
function flow(g,S){const keys=['r','x','z','tw','el'],src=g.map(o=>({...o})),L=g.length;
 for(let k=0;k<L;k++){const w=S[g[k].i].t===3?1.2:9*sm(0,14,dist(g,S,k)),sg=Math.max(.6,w);const o=Object.fromEntries(keys.map(q=>[q,0]));let sum=0;const span=Math.ceil(sg*2.5);for(let j=-span;j<=span;j++){const a=src[Math.max(0,Math.min(L-1,k+j))],e=Math.exp(-j*j/2/sg/sg);sum+=e;for(const q of keys)o[q]+=a[q]*e}for(const q of keys)g[k][q]=o[q]/sum}}
function dist(g,S,k){for(let d=0;d<20;d++)for(const j of [k-d,k+d])if(j<=0||j>=g.length-1||S[g[j].i].t===3||(g[j+1]&&S[g[j+1].i].line!==S[g[j].i].line))return d;return 20}
function build(S,mode){const A=96,rings=[],last=S.length-1;
 const push=(y,r,x,z,tw,el,f,n,i)=>rings.push({y,r,x,z,tw,el,f,n,i});
 let tw=0;const cx=S.map((q,i)=>q.t===1?.52:q.t===2?-.52:q.t===3?0:.16*(i%2?1:-1));
 S.forEach((q,i)=>{const p=S[i-1],nx=S[i+1],gapA=p&&p.line!==q.line,gapB=nx&&nx.line!==q.line,N=q.t===3?26:34,
  join=(a,b)=>!a||!b?.2:a.t%4===0&&b.t%4===0?.6:a.t===3||b.t===3?.13:.3,na=gapA?.1:i?join(p,q):.05,nb=gapB?.1:i<last?join(q,nx):.2;
  const xa=gapA?0:i?(cx[i-1]+cx[i])/2:cx[i]*.6,xb=gapB?0:i<last?(cx[i]+cx[i+1])/2:0,dt=[.62,.8,-.8,.1,.62][q.t];
  for(let k=i?1:0;k<=N;k++){const u=k/N,b=bump(u||1e-6,PK[q.t]),e=sm(0,1,u);let r=na+(nb-na)*e,x=xa+(xb-xa)*e+(cx[i]-(xa+xb)/2)*Math.sin(Math.PI*u)*.9,z=.14*Math.sin((i+u)*.9),f=0,n=6,el=.5,t=tw+dt*e;
   if(mode==='bone'){r+=[.42,.95,.9,.34,.42][q.t]*Math.pow(b,q.t%4===0?1:1.35);
    if(q.t===3){r=u<.62?na+(.5-na)*sm(0,.5,u):u<.67?.5+(.13-.5)*(u-.62)/.05:.13+(nb-.13)*sm(.67,1,u);el=.8}
    if(i===last){if(q.t===3){r=na+(.56-na)*sm(0,.75,u);x=xa}else{r=na+.12*b+.78*Math.pow(u,1.7)*(1-.06*sm(.93,1,u));el=.5+.3*u;x=xa*(1-e)}}}
   else if(mode==='node'){x=0;z=0;t=0;el=1;const q1=[()=>.17+.62*Math.pow(Math.max(0,1-Math.pow(Math.abs(u*2-1),3.2)),.5),()=>.17+.5*Math.pow(1-u,1.6)*sm(0,.05,u),()=>.17+.5*Math.pow(u,1.6)*sm(0,.05,1-u),()=>.17+.66*Math.exp(-Math.pow((u-.5)/.1,4)),()=>.17+.5*Math.pow(Math.max(0,1-Math.pow(Math.abs(u*2-1),2)),.5)];r=q1[q.t]();}
   else{const v=q.a+(q.b-q.a)*u;r=.3+.42*Math.pow(Math.sin(Math.PI*Math.min(1,.09+v*.86)),.8)+.08*Math.sin(v*9);x=.16*Math.sin(v*6.3);z=.1*Math.sin(v*5);t=v*1.6;el=.84;const w=sm(0,.12,u)*sm(0,.12,1-u);if(q.t===1){f=w;n=5}if(q.t===2){f=w;n=9}if(q.t===3)r*=1-.52*Math.exp(-Math.pow((u-.5)/.2,4));if(q.t%4)r*=1-.05*w}
   push(q.a+(q.b-q.a)*u,r,x,z,t,el,f,n,i)}tw+=dt});
 if(mode==='bone')flow(rings,S);
 const V=[],I=[],C=[];rings.forEach(g=>{for(let j=0;j<=A;j++){const a=j/A*2*Math.PI,ff=g.f?1+(poly(a,g.n)*1.03-1)*g.f:1,X=Math.cos(a)*g.r*ff,Z=Math.sin(a)*g.r*g.el*ff,c=Math.cos(g.tw),s=Math.sin(g.tw);V.push(g.x+X*c-Z*s,-g.y,g.z+X*s+Z*c);C.push(g.i)}});
 const M=A+1;for(let k=0;k<rings.length-1;k++)for(let j=0;j<A;j++){const a=k*M+j;I.push(a,a+1,a+M,a+1,a+M+1,a+M)}
 // 兩頭封口
 for(const [k,d] of [[0,1],[rings.length-1,-1]]){const g=rings[k],o=V.length/3;V.push(g.x,-g.y,g.z);C.push(g.i);for(let j=0;j<=A;j++){V.push(...V.slice((k*M+j)*3,(k*M+j)*3+3));C.push(g.i)}for(let j=0;j<A;j++)d>0?I.push(o,o+2+j,o+1+j):I.push(o,o+1+j,o+2+j)}
 const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(V,3));G.setAttribute('sec',new T.Float32BufferAttribute(C,1));G.setIndex(I);return G}
let R,scene,cam,mat,hi={value:-1};
function init(){R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;scene=new T.Scene;scene.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment,.04).texture;scene.environmentIntensity=.3;cam=new T.OrthographicCamera(-1,1,1,-1,-10,20);
 const k=new T.DirectionalLight(0xfff1dc,3.1);k.position.set(3,3.4,3.2);k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-4,right:4,top:5,bottom:-5,near:-8,far:16});k.shadow.normalBias=.03;k.shadow.radius=5;const b=new T.DirectionalLight(0x8ea2ff,1.1);b.position.set(-4,1.5,-3);scene.add(k,b);
 mat=new T.MeshPhysicalMaterial({color:0xe9e4da,roughness:.48,clearcoat:.4,clearcoatRoughness:.35,side:T.DoubleSide});mat.onBeforeCompile=s=>{s.uniforms.hi=hi;s.vertexShader='attribute float sec;varying float vs;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvs=sec;');s.fragmentShader='uniform float hi;varying float vs;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(hi>=0.&&abs(vs-hi)<.5)diffuseColor.rgb=vec3(.62,.05,.03);')}}
// box：放圖的元素；頁面裡字的位置用同一組 a、b，所以字和形對齊
export class Form{constructor(box){if(!R)init();this.cv=document.createElement('canvas');box.append(this.cv);this.box=box;this.rot=.5;this.hi=-1;this.mesh=new T.Mesh(new T.BufferGeometry,mat);this.mesh.castShadow=this.mesh.receiveShadow=true}
 set(S,mode){const g=build(S,mode);this.mesh.geometry.dispose();this.sz=Math.max(6.2,S.length*.48);g.scale(1,this.sz,1);const p=g.attributes.position,k=Math.min(1,this.sz/6.2);g.computeVertexNormals();
  // 接縫處法線合一
  const n=g.attributes.normal,M=97;for(let r=0;r<(p.count-196)/M;r++){const a=r*M,b=a+96,v=new T.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}
  this.mesh.geometry=g}
 draw(top,bot){const w=this.box.clientWidth,h=this.box.clientHeight,d=Math.min(devicePixelRatio,2);if(!w)return;const W=w*d|0,H=h*d|0;if(this.cv.width!==W||this.cv.height!==H){this.cv.width=W;this.cv.height=H}R.setPixelRatio(1);R.setSize(W,H,false);
  const u=this.sz/(h*(bot-top));cam.left=-w*u/2;cam.right=w*u/2;cam.top=top*h*u;cam.bottom=cam.top-h*u;cam.updateProjectionMatrix();this.mesh.rotation.y=this.rot;hi.value=this.hi;scene.add(this.mesh);R.render(scene,cam);scene.remove(this.mesh);const x=this.cv.getContext('2d');x.clearRect(0,0,W,H);x.drawImage(R.domElement,0,0)}
 // 交給模型的形狀圖：白底方圖，整件雕塑居中；ink 時只畫等高線
 guide(rot=this.rot,low=.66,ink=false){const n=1024,c=document.createElement('canvas');c.width=c.height=n;R.setPixelRatio(1);R.setSize(n,n,false);const v=this.sz*low/.84;cam.left=-v/2;cam.right=v/2;cam.top=v*.08;cam.bottom=cam.top-v;cam.updateProjectionMatrix();
  const m=this.mesh;m.scale.y=low;m.rotation.y=rot;hi.value=-1;if(ink){INK.uniforms.k.value=70/this.sz;m.material=INK}scene.add(m);R.render(scene,cam);scene.remove(m);m.material=mat;m.scale.y=1;const x=c.getContext('2d');if(!ink){x.fillStyle='#f1f0ec';x.fillRect(0,0,n,n)}x.drawImage(R.domElement,0,0);return c.toDataURL('image/png')}}
const INK=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{k:{value:10}},vertexShader:'varying float y;varying vec3 n;void main(){y=position.y+.12*position.x;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float k;varying float y;varying vec3 n;void main(){float l=y*k,w=max(fwidth(l),.0001),d=abs(fract(l)-.5)/w;float a=1.-smoothstep(.5,1.3,d);a*=1.-smoothstep(.35,.8,w);a=max(a*.85,1.-smoothstep(.1,.22,abs(normalize(n).z)));gl_FragColor=vec4(mix(vec3(.957,.957,.949),vec3(.04,.07,.65),a),1.);}'});

const SPH={"bm_entrance": "w_bm", "bm_front": "p_rav3", "library": "p_library2", "classroom": "p_lesson2", "corridor": "w_corr", "dorm": "w_room", "office": "w_office", "lobby": "w_office", "dining": "p_food2", "dining_b": "p_food2", "kitchen": "w_kitchen", "mikveh": "w_mikveh", "guest": "w_guest", "front": "p_e1", "gate": "p_e2", "dining_front": "p_e3", "courtyard": "w_court", "parking": "w_parking", "mikveh_front": "w_mfront", "guest_garden": "w_gpath"};
// ===== opening view from the air: a slowly hovering picture with entrances =====
function aerial(host,src,pts,pick,title){const IW=2000,IH=1126,still=matchMedia('(prefers-reduced-motion:reduce)').matches,a=document.createElement('div');a.className='air';a.innerHTML='<div class="airin"><img alt="הדמיה: מבט מלמעלה על כל הקריה" draggable="false"></div><div class="airc"><b></b><span>לחצו על אזור כדי להיכנס אליו</span></div>';const n=a.firstChild,im=n.firstChild;im.src=src;a.querySelector('b').textContent=title;host.append(a);
 let w=0,h=0,k=1,on=true,ux=null,uy=0,t0=performance.now(),px=0,py=0,sc=1,dr=null,zoom=null,moved=0;
 const bs=pts.map(([id,x,y,t])=>{const b=document.createElement('button');b.className='airp';b.innerHTML='<span></span><i></i>';b.firstChild.textContent=t;b.style.left=x/IW*100+'%';b.style.top=y/IH*100+'%';b.onclick=()=>{if(moved>8||zoom)return;zoom={t:performance.now(),x,y,px,py,sc};a.classList.add('go');setTimeout(()=>pick(id),still?0:650);setTimeout(()=>api.hide(),still?50:1250)};b.onfocus=()=>{if(b.matches(':focus-visible')){ux=(IW/2-x)*k;uy=(IH/2-y)*k}};n.append(b);return b});
 const size=()=>{w=a.clientWidth;h=a.clientHeight;if(!w)return;k=Math.max(w/IW,h/IH);n.style.width=IW*k+'px';n.style.height=IH*k+'px';a.classList.toggle('sm',k<.62)};new ResizeObserver(size).observe(a);
 const cl=(v,m)=>Math.max(-m,Math.min(m,v));
 const f=t=>{if(!on)return;requestAnimationFrame(f);if(!w)return;const q=still?0:(t-t0)/1000;if(!zoom){const rise=still?1:1-Math.pow(1-Math.min(1,q/5),3);const s=1.35-.27*rise+.045*(1-Math.cos(q*.16));sc=s;const mx=(IW*k*s-w)/2,my=(IH*k*s-h)/2;let gx,gy;if(ux===null){gx=Math.sin(q*.13)*mx*.85;gy=Math.sin(q*.09+1)*my*.6}else{ux=cl(ux,mx);uy=cl(uy,my);gx=ux;gy=uy}px+=(gx-px)*(ux===null?1:.2);py+=(gy-py)*(ux===null?1:.2);px=cl(px,mx);py=cl(py,my);n.style.transform=`translate(-50%,-50%) translate(${px}px,${py}px) scale(${s})`}
  else{const e=Math.min(1,(t-zoom.t)/1200),g=e*e*(3-2*e),s=zoom.sc*(1+3.2*g*g+.3*g),X=-(zoom.x-IW/2)*k*s,Y=-(zoom.y-IH/2)*k*s;n.style.transform=`translate(-50%,-50%) translate(${zoom.px*(1-g)+X*g}px,${zoom.py*(1-g)+Y*g}px) scale(${s})`;a.style.opacity=1-Math.max(0,(e-.55)/.45)}};
 a.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY,px,py];moved=0});addEventListener('pointermove',e=>{if(!dr||!on)return;const x=e.clientX-dr[0],y=e.clientY-dr[1];moved=Math.max(moved,Math.hypot(x,y));if(moved>8){ux=dr[2]+x;uy=dr[3]+y}});for(const v of['pointerup','pointercancel'])addEventListener(v,()=>{dr=null});
 const api={el:a,get on(){return on},hide(){on=false;a.hidden=true},show(){a.hidden=false;a.style.opacity=1;a.classList.remove('go');zoom=null;ux=null;moved=0;t0=performance.now();if(!on){on=true;requestAnimationFrame(f)}}};size();requestAnimationFrame(f);return api}
{
const $=i=>document.getElementById(i),R=Math.PI/180,ST=Object.fromEntries(STATIONS.map(s=>[s.id,s])),v=$('v'),cv=$('cv'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- campus plan
const PLOT=[[62.6, 60], [-50.3, 76.8], [-46.9, -7.3], [-48.2, -29], [-55.6, -35.8], [-54.9, -60], [62.6, -60]],LAWN=[],PATH=[[-17.45, -9.6, 29.5, 26.8], [12.0, -1.2, 5, 13.2], [-30.95, -1.6, 13.5, 5.8], [12.0, -1.35, 12, 5.5], [-54.0, -47.2, 65.2, 3], [-3.0, -44.0, 4.8, 36], [-20.6, -27.0, 3, 17.4], [-15.2, 17.2, 3.6, 28.8], [10.4, 17.2, 3.6, 28.8], [-15.2, 43.4, 29.2, 3], [-2.0, 46.2, 3, 11.6]],ASP=[[11.35, -60.1, 5.7, 47.4], [11.35, -14.7, 30.7, 13.4], [18.0, -17.6, 18, 4], [-1.6, -60.0, 13.2, 12.8]],L52=[[52.7, 61.1], [53.1, 41.3], [11.2, 40.7], [11.8, -2], [-12.1, -2.7], [-13.4, 40], [-45.5, 39.3], [-44.5, 74.9]],L53=[[11.9, -8], [12.9, -48], [-56, -50], [-56.1, -34.5], [-49, -29.4], [-47.5, -9.9]];
const WING=[];
const r=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${-y-h}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const TREES=[[-0.6, -25.0, 3.2], [-29.9, 19.0, 1.8], [29.2, 18.9, 1.8], [-45, -31, 3.4], [-38, -29, 3.1], [-31, -31, 3.2], [-43, -38, 3.4], [-35, -37, 3.4], [-27, -37, 3.2], [-21, -32, 2.8], [-20, -40.6, 3.0], [-29, -42.2, 2.8], [-40, -42.6, 3.0], [-50, -40, 3.2], [-46, -22, 3.0], [-44, -14, 2.5], [54, 34, 3.4], [59, 27, 3.7], [55, 14, 3.4], [59.5, 17, 3.2], [52, -7, 3.4], [33, 0.6, 2.6], [57, -2, 2.8], [-10.4, -15.4, 2.6], [9.0, -15.6, 2.5], [-13.2, -38.6, 2.6], [10.2, -39.8, 2.4], [-24.5, -15, 2.8], [-30, -22, 2.9], [-24.4, -24, 2.3], [-14.6, -3.6, 2.1], [9.6, -3.6, 2.1], [-34, -8, 2.5], [-39, -20, 2.5], [-6, -42.4, 1.8], [5.8, -42.4, 1.8], [9.4, 13.6, 1.2], [14.6, 40, 1.2], [-47.6, 72.6, 2.6], [-38.6, 71.2, 2.6], [-29.7, 69.8, 2.6], [-20.8, 68.4, 2.6], [-11.8, 67.0, 2.6], [-2.9, 65.6, 2.6], [6.0, 64.2, 2.6], [15.0, 62.8, 2.6], [23.9, 61.4, 2.6], [32.9, 60.0, 2.6], [41.8, 58.6, 2.6], [50.7, 57.2, 2.6], [59.7, 55.8, 2.6], [-46.6, -4, 2.3], [-46.6, 5, 2.3], [-46.6, 14, 2.3], [-46.6, 23, 2.3], [-46.6, 32, 2.3], [-46.6, 41, 2.3], [-46.8, 50, 2.3], [-46.8, 59, 2.3], [-33, 52, 3.0], [-20, 60, 2.8], [-10, 53, 2.5], [12, 56, 2.8], [26, 50, 3.0], [40, 48, 2.8], [-28, 45.6, 2.3], [48, 45, 2.5], [58.0, -56, 1.2], [58.0, -49, 1.2], [58.0, -42, 1.2], [58.0, -35, 1.2], [58.0, -28, 1.2], [58.0, -21, 1.2], [-12.0, 5.6, 2.0], [8.4, 5.6, 2.0]];
const pg=(P,x=0,y=0)=>'M'+P.map(q=>(q[0]+x).toFixed(2)+' '+(-q[1]-y).toFixed(2)).join('L')+'Z',NEW=new Set(['bm','mk','gs']);
const shp=(b,f,e='',x=0,y=0)=>b[10]?`<path fill-rule="evenodd" d="${pg(b[10],x,y)}${b[11]?pg(b[11],x,y):''}" fill="${f}" ${e}/>`:r(b[2]-b[4]/2+x,b[3]-b[5]/2+y,b[4],b[5],f,e);
const lots=(c,w)=>[L52,L53].map(P=>`<path d="${pg(P)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="2.4 1.5" pointer-events="none"/>`).join('');
const base=()=>`<path d="${pg(PLOT)}" fill="#c9d3a0" stroke="#8a6a30" stroke-width=".9"/>`+ASP.map(p=>r(...p,'#c4bfb5')).join('')+PATH.map(p=>r(...p,'#efe6d3')).join('')+'<ellipse cx="-.6" cy="25" rx="12.15" ry="13.15" fill="#a9bd7c" stroke="#efe6d3" stroke-width="2.9"/>'+r(-8.6,12,16,5.2,'#eed9cf')+TREES.map(t=>`<circle cx="${t[0]}" cy="${-t[1]}" r="${t[2]}" fill="#6f8a4c" opacity=".8"/>`).join('');
$('pm').innerHTML=`<svg viewBox="-60 -80 127 146" role="group" aria-label="תוכנית המתחם">${base()}${B.map(b=>`<g class="pb" id="b-${b[0]}" tabindex="0" role="button" aria-label="${b[6]}">${shp(b,'#00000022','',1,-1)}${shp(b,b[0]==='pk'?'#a7a299':NEW.has(b[0])?'#e8c6bb':'#d9c290')}<text x="${b[2]}" y="${-b[3]+1.1}">${b[1]}</text></g>`).join('')}${lots('#2f5d80','.55')}<g style="font:600 2.7px AS;fill:#2f5d80"><text x="-36" y="-66">מגרש 52</text><text x="-38" y="13.4">מגרש 53</text><text x="50" y="-4">מגרש 16</text></g><text x="14.2" y="64.6" style="font:600 3.2px AS;text-anchor:middle">שער</text><path transform="translate(57 -72) rotate(75.6)" d="M0 4v-9m-2 3 2-3 2 3" stroke="#221d1a" fill="none" stroke-width=".7"/><text x="50" y="-71" style="font:600 3.2px AS;text-anchor:middle">צפון</text><path d="M-56 61h20m-20 -1.2v2.4m10 -2.4v2.4m10 -2.4v2.4" stroke="#221d1a" fill="none" stroke-width=".6"/><text x="-46" y="65" style="font:600 2.8px AS;text-anchor:middle">20 מטר</text></svg>`;
const pick=id=>{const b=B.find(b=>b[0]===id);document.querySelectorAll('.pb').forEach(g=>g.classList.toggle('on',g.id==='b-'+id));$('pi').innerHTML=`<h3>${b[6]}</h3><strong>${b[7]}</strong><p>${b[8]}</p>`+(b[9]?`<button class="btn">כניסה לסיור במקום</button>`:'');const k=$('pi').querySelector('button');if(k)k.onclick=()=>{$('tour').scrollIntoView();go(b[9])}};
B.forEach(b=>{const g=$('b-'+b[0]);g.onclick=()=>pick(b[0]);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(b[0])}}});pick('bm');
$('mm').innerHTML=`<svg viewBox="-60 -80 127 146"><rect x="-60" y="-80" width="127" height="146" fill="#dfe4c6"/>${base()}${B.map(b=>shp(b,b[0]==='pk'?'#a7a299':NEW.has(b[0])?'#c98d80':'#b79c66')).join('')}<g id="me"><path d="M0 0L-15 -30A34 34 0 0 1 15 -30Z" fill="#6d142455"/><circle r="4.6" fill="#6d1424" stroke="#fff" stroke-width="1.6"/></g></svg>`;
// ---------- aerial overlay (approximate fit: 0.32 m per picture pixel, 15 degree rotation)
const lab=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`;
$('as').innerHTML=`<g id="ov" transform="translate(508 372.3) rotate(14.4) scale(3.128) rotate(-90)"><path d="${pg(PLOT)}" fill="#fff" fill-opacity=".1" stroke="#ffd36b" stroke-width="1" stroke-dasharray="3.4 2.2"/>${PATH.map(p=>r(...p,'#efe0bd','fill-opacity=".62"')).join('')}<ellipse cx="-.6" cy="25" rx="12.15" ry="13.15" fill="#8fae5a" fill-opacity=".7" stroke="#efe0bd" stroke-width="2.9" stroke-opacity=".7"/>${B.map(b=>shp(b,NEW.has(b[0])?'#f3d3c8':'#fff',NEW.has(b[0])?'fill-opacity=".92" stroke="#6d1424" stroke-width=".9"':'fill-opacity=".16" stroke="#fff" stroke-width=".9"')).join('')}${lots('#7fd0ff','.7')}</g>${lab(760,170,'כביש מצפון')}${lab(170,150,'שטחים חקלאיים')}${lab(812,600,'רחוב מזרחי')}${lab(400,560,'חניה ודרך מדרום')}`;
const ov=n=>{$('ov').style.display=n?'':'none';$('s0').ariaPressed=!n;$('s1').ariaPressed=!!n};$('s0').onclick=()=>ov(0);$('s1').onclick=()=>ov(1);
// ---------- program
const f=n=>n.toLocaleString('en-US');
$('rows').innerHTML='<div class="hd"><span>אגף</span><span></span><span>נטו, מ״ר</span><span>ברוטו</span></div>'+PROG.map(p=>`<details><summary><span>${p[0]}</span><div class="b" style="background:none"><i style="width:${p[1]/20.26}%"></i></div><span class="num">${f(p[1])}</span><span class="num" style="color:#655b50">${f(p[2])}</span></summary><ul>${p[3].map(q=>{const[a,n,m]=q.split('|');return`<li><span>${a}</span><span>${n>1?`${n} × ${m} = ${f(n*m)}`:m} מ״ר</span></li>`}).join('')}</ul></details>`).join('');
$('lr').innerHTML=LAND.map(l=>`<div class="lb"><span>${l[0]}</span><div class="b" style="background:none"><i style="width:${l[1]/81.1}%"></i></div><span>${f(l[1])}</span><span>${l[2]}</span></div>`).join('');
// ---------- gallery
$('gg').innerHTML=GAL.map((g,i)=>`<button data-i="${i}"><img loading="lazy" decoding="async" width="560" height="315" src="k_${g[0]}.jpg" alt="הדמיה: ${g[1]}">${g[1]}</button>`).join('');
let gi=0;const dl=$('dlg'),show=i=>{gi=(i+GAL.length)%GAL.length;const m=dl.querySelector('img');m.src=`${GAL[gi][0]}.jpg`;m.alt=GAL[gi][1];dl.querySelector('p').textContent=GAL[gi][1]};
$('gg').onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);dl.showModal()}};$('dx').onclick=()=>dl.close();$('dn').onclick=()=>show(gi+1);$('dp').onclick=()=>show(gi-1);dl.onkeydown=e=>{if(e.key==='ArrowLeft')show(gi+1);if(e.key==='ArrowRight')show(gi-1)};
// ---------- panorama viewer
$('st').innerHTML=STATIONS.map(s=>`<button id="t-${s.id}"><img loading="lazy" src="t_${s.id}.jpg" alt="">${s.t}</button>`).join('');
STATIONS.forEach(s=>$('t-'+s.id).onclick=()=>{go(s.id)});
let yaw=0,pitch=0,fov=78,tf=78,vy=0,vp=0,cur=null,next=null,fade=1,dirty=true,auto=false,busy=0,seen=false,t0=0,timer=0,push=0;
// ===== without WebGL the same panorama is drawn by plain JavaScript: coarse while turning, sharp when still =====
const QP=new URLSearchParams(location.search),CN=navigator.connection||{},LITE0=CN.saveData||/2g|3g/.test(CN.effectiveType||'')||(navigator.deviceMemory||8)<=2;
const gl0=QP.has('compat')?null:cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:false})||cv.getContext('experimental-webgl');
const SW=gl0?null:cv.getContext('2d'),LITE=!!SW||LITE0,gl=gl0||(SW?new Proxy({},{get:()=>()=>0}):null);let SPD=1,ready=null;
if(gl0)cv.addEventListener('webglcontextlost',e=>{e.preventDefault();const u=new URL(location);u.searchParams.set('compat','1');u.hash='tour';location.replace(u)});
if(SW)$('sw').hidden=false;
const swTex=img=>{const c=document.createElement('canvas'),w=c.width=Math.min(2048,img.width),h=c.height=w/2,x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,h);return{w,h,d:new Uint32Array(x.getImageData(0,0,w,h).data.buffer)}};
const swC=document.createElement('canvas');let swTm=0,swHi=false;
function swDraw(tx,ty){if(!cur.tex)return;const hi=swHi;swHi=false;clearTimeout(swTm);if(!hi)swTm=setTimeout(()=>{swHi=true;dirty=true},160);
 const T=cur.tex,W=T.w,H=T.h,D=T.d,w=Math.min(hi?1100:420,cv.width),h=Math.max(2,Math.round(w*cv.height/cv.width)),x=swC.getContext('2d');if(swC.width!==w||swC.height!==h){swC.width=w;swC.height=h}
 const I=x.createImageData(w,h),O=new Uint32Array(I.data.buffer),cp=Math.cos(pitch*R),sp=Math.sin(pitch*R),yo=(.5+(cur.s.look-yaw)/360)*W+4*W,ku=W/6.283185307,kv=H/3.14159265;let o=0;
 for(let j=0;j<h;j++){const Z=(1-2*(j+.5)/h)*ty,dy=cp-Z*sp,dz=sp+Z*cp;for(let i=0;i<w;i++){const X=(2*(i+.5)/w-1)*tx,u=(yo+Math.atan2(X,dy)*ku)%W|0;let v=(1.5707963-Math.atan2(dz,Math.sqrt(X*X+dy*dy)))*kv|0;if(v<0)v=0;else if(v>=H)v=H-1;O[o++]=D[v*W+u]}}
 x.putImageData(I,0,0);SW.imageSmoothingEnabled=true;SW.drawImage(swC,0,0,cv.width,cv.height)}

const say=(t,b,fn)=>{const m=$('msg');m.hidden=!t;m.textContent=t||'';if(b){const k=document.createElement('button');k.textContent=b;k.onclick=fn;m.append(k)}};
let U={};
if(!gl)say('הסיור אינו נפתח בדפדפן הזה. כל המקומות מוצגים גם בתמונות.','לתמונות המקומות',()=>{show(0);dl.showModal()});
else if(!SW){
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 q;void main(){q=a;gl_Position=vec4(a,0,1);}'));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 q;uniform sampler2D A,B;uniform float m;uniform vec4 s;uniform vec2 l;
 vec3 g(sampler2D T,float look,vec3 d){float th=atan(-d.x,d.y);float u=.5-(th-look)/6.2831853;return texture2D(T,vec2(fract(u),.5-asin(clamp(d.z,-1.,1.))/3.14159265)).rgb;}
 void main(){vec3 d=normalize(vec3(q.x*s.x,1.,q.y*s.y));float c=cos(s.w),k=sin(s.w);d=vec3(d.x,d.y*c-d.z*k,d.y*k+d.z*c);c=cos(s.z);k=sin(s.z);d=vec3(d.x*c-d.y*k,d.x*k+d.y*c,d.z);vec3 o=g(A,l.x,d);if(m<1.)o=mix(g(B,l.y,d),o,m);gl_FragColor=vec4(o,1);}`));
 gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
 for(const n of['A','B','m','s','l'])U[n]=gl.getUniformLocation(p,n);gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);
}
const MAX=SW?2048:gl?gl.getParameter(gl.MAX_TEXTURE_SIZE):0;
const tex=img=>{if(SW)return swTex(img);let s=img;if(img.width>MAX){s=document.createElement('canvas');s.width=MAX;s.height=MAX/2;s.getContext('2d').drawImage(img,0,0,s.width,s.height)}const t=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s);for(const[k,w]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,w);return t};
async function load(url,on){const q=await fetch(url);if(!q.ok)throw Error(q.status);const n=+q.headers.get('content-length')||0;let bl;if(on&&n&&q.body){const rd=q.body.getReader(),a=[];let g=0;for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);g+=value.length;on(Math.min(1,g/n))}bl=new Blob(a,{type:'image/jpeg'})}else bl=await q.blob();const i=new Image(),u=URL.createObjectURL(bl);i.src=u;await i.decode();setTimeout(()=>URL.revokeObjectURL(u),2000);return i}
// a picture held for review by a content filter arrives as large flat blocks: compare its detail with the stored figure
const detail=i=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,256,128);const d=x.getImageData(0,0,256,128).data;let s=0;for(let y=0;y<128;y++)for(let k=1;k<256;k++)s+=Math.abs(d[(y*256+k)*4+1]-d[(y*256+k-1)*4+1]);return s/32640};
const held=(id,i)=>typeof DETAIL!=='undefined'&&DETAIL[id]&&detail(i)<DETAIL[id]*.35;
const prev={};const pre=id=>prev[id]||(prev[id]=load(`${id}_s.jpg`).catch(e=>{delete prev[id];throw e}));
async function go(id,opt={}){
 if(AIR.on&&!AIR.el.classList.contains('go'))AIR.hide();if(!gl||busy===id||(cur&&cur.id===id&&!opt.force))return;busy=id;clearTimeout(timer);say('');const s=ST[id],my=t0=performance.now();
 $('hs').replaceChildren();$('bar').style.opacity=1;$('bar').style.width='6%';
 let small;try{small=await pre(id)}catch{}
 if(t0!==my)return;
 if(!small){busy=0;say(location.protocol==='file:'?'הסיור נטען רק מאתר אינטרנט ולא מקובץ במחשב. העלו את התיקייה לאתר ופתחו משם.':'התמונה לא נטענה. בדקו את החיבור ונסו שוב.','ניסיון נוסף',()=>go(id,{force:1}));return}
 if(cur&&!opt.force&&!still&&opt.h!==undefined){const f0=yaw,df=((opt.h-yaw+540)%360)-180,p0=pitch,a=performance.now();await new Promise(z=>{const st=()=>{const k=Math.min(1,(performance.now()-a)/420),e=k*k*(3-2*k);yaw=f0+df*e;pitch=p0*(1-e*.7);push=e;dirty=true;k<1?requestAnimationFrame(st):z()};st()})}
 if(t0!==my)return;
 const old=cur;cur={id,s,tex:tex(small),old};fade=old?0:1;push=0;if(opt.h===undefined&&!opt.force){yaw=s.look;pitch=s.p||0}else if(opt.h!==undefined){yaw=opt.h;pitch=0}
 // arriving inside a room: face its best view
 if(opt.h!==undefined&&(s.y===undefined||INDOOR.has(id)))yaw=s.look;if(opt.h!==undefined&&s.p)pitch=s.p;fov=tf=s.lim?(innerWidth<700?56:58):innerWidth<700?95:94;vy=vp=0;dirty=true;busy=0;
 $('cap').children[0].textContent=s.t;$('cap').children[1].textContent=s.d;const pi=GAL.findIndex(g=>g[0]===SPH[s.id]);$('sph').hidden=pi<0;$('sph').onclick=()=>{show(pi);dl.showModal()};
 STATIONS.forEach(q=>$('t-'+q.id).setAttribute('aria-current',q.id===id));const tb=$('t-'+id),bx=$('st');bx.scrollTo({left:tb.offsetLeft-bx.offsetLeft-bx.clientWidth/2+tb.offsetWidth/2,behavior:still?'auto':'smooth'});
 spots(s);s.links.forEach(l=>pre(l[0]).catch(()=>{}));
 let big;try{big=await load(`${id}${LITE?'_m':''}.jpg`+(opt.force?'?r='+Date.now():''),p=>{if(t0===my)$('bar').style.width=6+94*p+'%'})}catch{if(t0===my)say('הגרסה החדה לא נטענה, מוצגת תצוגה מוקטנת.','ניסיון נוסף',()=>go(id,{force:1}));return}
 if(t0!==my)return;$('bar').style.width='100%';$('bar').style.opacity=0;
 const o=cur.tex;cur.tex=tex(big);cur.up=o;gl.deleteTexture(o);dirty=true;
 ready=id;if(held(id,big)){say('התמונה הזו עדיין בבדיקה בסינון האינטרנט ולכן מוצגת מטושטשת. היא תיטען מחדש אוטומטית.','רענון עכשיו',()=>{delete prev[id];go(id,{force:1})});timer=setTimeout(()=>{delete prev[id];go(id,{force:1})},25000)}
}
const INDOOR=new Set(['bm_entrance','bm_front','corridor','dorm','lobby','dining_b','classroom','library','dining','kitchen','office','guest','mikveh']);
let SP=[];
function spots(s){const b=$('hs');b.replaceChildren();SP=s.links.map(([id,h,p])=>{const e=document.createElement('button');e.className='hs';e.innerHTML='<i><svg viewBox="0 0 24 24"><path d="M12 20V5M5.5 11.5 12 5l6.5 6.5"/></svg></i><span></span>';e.lastChild.textContent=ST[id].t;e.onclick=()=>go(id,{h});b.append(e);return{e,h,p}})}
function size(){const d=Math.min(devicePixelRatio||1,2),w=v.clientWidth,h=v.clientHeight;cv.width=w*d;cv.height=h*d;dirty=true}
let last=0;
function frame(t){requestAnimationFrame(frame);if(!cur||!gl)return;const dt=Math.min(50,t-last);last=t;
 if(auto&&!drag){yaw-=dt*.006*SPD;dirty=true}
 if(Math.abs(vy)+Math.abs(vp)>.002&&!drag){yaw+=vy*dt;pitch+=vp*dt;const k=Math.pow(.994,dt);vy*=k;vp*=k;dirty=true}
 if(Math.abs(tf-fov)>.05){fov+=(tf-fov)*Math.min(1,dt*.012);dirty=true}
 if(fade<1){fade=still?1:Math.min(1,fade+dt/650);dirty=true;if(fade===1&&cur.old){gl.deleteTexture(cur.old.tex);cur.old=null}}
 if(!dirty)return;dirty=false;pitch=Math.max(-82,Math.min(82,pitch));
 const w=v.clientWidth,h=v.clientHeight,ex=fov*(1-push*.28),ty=Math.tan(ex*R/2)*Math.min(1,h/w*1.35),tx=ty*w/h;if(cur.s.lim){const a=Math.max(0,cur.s.lim[0]-Math.atan(tx)/R),b=Math.max(0,cur.s.lim[1]-Math.atan(ty)/R-3),q=((yaw-cur.s.look+540)%360+360)%360-180;yaw=cur.s.look+Math.max(-a,Math.min(a,q));pitch=Math.max(-b,Math.min(b,pitch))}
 gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,cur.tex);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,(cur.old||cur).tex);
 if(SW)swDraw(tx,ty);else gl.uniform1f(U.m,fade);gl.uniform4f(U.s,tx,ty,yaw*R,pitch*R);gl.uniform2f(U.l,cur.s.look*R,(cur.old||cur).s.look*R);gl.drawArrays(gl.TRIANGLES,0,3);
 for(const o of SP){const a=(o.h-yaw)*R,p=o.p*R,x=-Math.sin(a)*Math.cos(p),y=Math.cos(a)*Math.cos(p),z=Math.sin(p),c=Math.cos(pitch*R),k=Math.sin(pitch*R),Y=y*c+z*k,Z=-y*k+z*c;const on=Y>.05&&Math.abs(x/Y/tx)<1.15&&Math.abs(Z/Y/ty)<1.15&&!push;o.e.style.visibility=on?'':'hidden';if(on)o.e.style.transform=`translate(${(x/Y/tx+1)*w/2}px,${(1-Z/Y/ty)*h/2}px) translate(-50%,-40px)`}
 $('me').setAttribute('transform',`translate(${cur.s.x} ${-cur.s.y}) rotate(${-yaw})`);
}
let drag=null;const pts=new Map();
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);drag={t:performance.now()};vy=vp=0;auto&&setAuto(false);$('hint').style.opacity=0;v.focus({preventScroll:true})};
cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const x=e.clientX,y=e.clientY;if(pts.size===2){const o=[...pts.entries()].find(q=>q[0]!==e.pointerId)[1],a=Math.hypot(p[0]-o[0],p[1]-o[1]),b=Math.hypot(x-o[0],y-o[1]);zoom(-(b-a)*.12);pts.set(e.pointerId,[x,y]);return}
 const k=fov/v.clientHeight*Math.min(1,v.clientHeight/v.clientWidth*1.35),dx=(x-p[0])*k,dy=(y-p[1])*k,n=performance.now(),dt=Math.max(6,n-drag.t);yaw+=dx;pitch+=dy;vy=vy*.5+dx/dt*.5;vp=vp*.5+dy/dt*.5;drag.t=n;pts.set(e.pointerId,[x,y]);dirty=true};
cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);if(!pts.size){if(drag&&performance.now()-drag.t>70)vy=vp=0;if(still)vy=vp=0;drag=null}};
const zoom=d=>{tf=Math.max(32,Math.min(cur&&cur.s.lim?62:100,tf+d));dirty=true};
v.addEventListener('wheel',e=>{if(document.activeElement!==v&&!v.contains(document.activeElement)&&!v.classList.contains('full'))return;e.preventDefault();zoom(e.deltaY*.04)},{passive:false});
v.onkeydown=e=>{const k={ArrowLeft:[7*SPD,0],ArrowRight:[-7*SPD,0],ArrowUp:[0,6],ArrowDown:[0,-6]}[e.key];if(k){e.preventDefault();yaw+=k[0];pitch+=k[1];dirty=true}else if(e.key==='+'||e.key==='=')zoom(-8);else if(e.key==='-')zoom(8);else if(e.key==='Escape')full(false)};
const setAuto=n=>{auto=n;$('ar').setAttribute('aria-pressed',n)};
const near=()=>{let b=null,m=70;for(const l of cur?cur.s.links:[]){const e=Math.abs(((l[1]-yaw+540)%360+360)%360-180);if(e<m){m=e;b=l}}return b};
const hop=n=>{const i=STATIONS.findIndex(q=>q.id===(cur?cur.id:'gate'));go(STATIONS[(i+n+STATIONS.length)%STATIONS.length].id)};
$('wf').onclick=()=>{const l=near();if(l)go(l[0],{h:l[1]});else if(cur){let b=cur.s.links[0],m=999;for(const q of cur.s.links){const e=Math.abs(((q[1]-yaw+540)%360+360)%360-180);if(e<m){m=e;b=q}}vy=0;yaw=b[1];dirty=true}};$('wn').onclick=()=>hop(1);$('wb').onclick=()=>hop(-1);
for(const[k,s]of[['wl',1],['wr',-1]]){let on=0;const b=$(k),st=()=>{if(!on)return;yaw+=s*1.5*SPD;dirty=true;requestAnimationFrame(st)};b.onpointerdown=e=>{on=1;auto&&setAuto(false);b.setPointerCapture(e.pointerId);st()};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{on=0};b.onclick=e=>{if(!e.detail){yaw+=s*20;dirty=true}}}
$('zi').onclick=()=>zoom(-10);$('zo').onclick=()=>zoom(10);$('ar').onclick=()=>setAuto(!auto);
function full(n){v.classList.toggle('full',n);if(n)document.documentElement.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen();setTimeout(size,60)}
$('fs').onclick=()=>full(!v.classList.contains('full'));document.onfullscreenchange=()=>{if(!document.fullscreenElement){v.classList.remove('full')}size()};
const ro=new ResizeObserver(size);ro.observe(v);requestAnimationFrame(frame);
const AIR=aerial(v,'p_aerial.jpg',[["bm_entrance", 1018, 354, "בית המדרש"], ["front", 1013, 536, "רחבת בית המדרש"], ["courtyard", 1001, 637, "החצר ועץ הזית"], ["corridor", 685, 345, "פנימייה א׳"], ["dorm", 1382, 352, "חדר בפנימייה"], ["library", 1346, 511, "אוצר הספרים"], ["lobby", 775, 514, "ההנהלה"], ["classroom", 557, 470, "חדר שיעורים"], ["dining_front", 1276, 622, "חדר האוכל"], ["kitchen", 1761, 680, "המטבח"], ["mikveh_front", 799, 836, "המקווה"], ["guest_garden", 339, 844, "יחידות אירוח"], ["gate", 1255, 935, "שער הכניסה"], ["parking", 1494, 577, "חניה"]],id=>go(id),'מבט מלמעלה על הקריה');$('up').onclick=()=>AIR.show();{const b=document.createElement('button');b.innerHTML='<img src="t_air.jpg" alt="">מבט מלמעלה';b.onclick=()=>AIR.show();$('st').prepend(b)}
const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();AIR.show();pre('gate').catch(()=>{});setTimeout(()=>$('hint').style.opacity=0,5000)}},{rootMargin:'400px'});io.observe(v);
// ---------- reset, speed and the automatic tour
const SPN=[[.5,'מהירות איטית'],[1,'מהירות רגילה'],[2,'מהירות גבוהה']];let spi=1,apOn=false,apN=0;
$('sp').onclick=()=>{spi=(spi+1)%3;SPD=SPN[spi][0];$('sp').textContent=SPN[spi][1]};
$('rs').onclick=()=>{if(!cur)return;setAuto(false);vy=vp=0;yaw=cur.s.look;pitch=cur.s.p||0;tf=cur.s.lim?58:innerWidth<700?95:94;dirty=true};
async function apRun(){const my=++apN,W=ms=>new Promise(z=>setTimeout(z,ms));let i=cur?STATIONS.findIndex(s=>s.id===cur.id):-1;while(apOn&&my===apN){i=(i+1)%STATIONS.length;const id=STATIONS[i].id;go(id);for(let k=0;k<80&&apOn&&my===apN&&!(cur&&cur.id===id&&ready===id);k++)await W(250);if(!apOn||my!==apN)return;setAuto(true);await W(10000/SPD);if(my===apN&&apOn)setAuto(false)}}
const setAp=n=>{apOn=n;$('ap').setAttribute('aria-pressed',n);$('ap').textContent=n?'עצירת הסיור':'סיור אוטומטי';if(n)apRun();else{apN++;setAuto(false)}};$('ap').onclick=()=>setAp(!apOn);cv.addEventListener('pointerdown',()=>apOn&&setAp(false));
// every station is a dot on the small map
{const s=$('mm').querySelector('svg'),me=$('me');me.style.pointerEvents='none';for(const q of STATIONS){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',q.x);c.setAttribute('cy',-q.y);c.setAttribute('r',2.3);c.setAttribute('class','sd');c.setAttribute('fill','#fff');c.setAttribute('stroke','#6d1424');c.setAttribute('stroke-width','.9');const t=document.createElementNS('http://www.w3.org/2000/svg','title');t.textContent=q.t;c.append(t);c.onclick=()=>go(q.id);s.insertBefore(c,me)}}
window.campus={base,shp,pg,r,B,PLOT,L52,L53,NEW,HK:B.find(b=>b[0]==='kt'),show,dl,go,GAL,ST};window.tour={go,set:(y,p,f)=>{yaw=y;pitch=p;tf=fov=f||fov;dirty=true},get:()=>({id:cur?.id,yaw,pitch})};
}

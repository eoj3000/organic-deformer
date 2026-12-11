
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {STLLoader} from 'three/addons/loaders/STLLoader.js';
import {OBJLoader} from 'three/addons/loaders/OBJLoader.js';
import {ThreeMFLoader} from 'three/addons/loaders/3MFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {zipSync, unzipSync, strToU8, strFromU8} from 'three/addons/libs/fflate.module.js';
import {edgeCheck, voxelize, thinMask, remesh, surfaceStats} from './printcheck.js';
import {MeshoptSimplifier} from 'meshoptimizer/meshopt_simplifier.module.js';
import {computeBoundsTree, disposeBoundsTree, acceleratedRaycast} from 'three-mesh-bvh';
THREE.BufferGeometry.prototype.computeBoundsTree=computeBoundsTree;THREE.BufferGeometry.prototype.disposeBoundsTree=disposeBoundsTree;THREE.Mesh.prototype.raycast=acceleratedRaycast;
window.__od = true;
{
const $ = s => document.querySelector(s);
let LANG=(()=>{try{const v=localStorage.getItem('orgdef.lang');if(v)return v}catch(e){}return (navigator.language||'de').toLowerCase().startsWith('de')?'de':'en'})();
let UNIT=(()=>{try{const v=localStorage.getItem('orgdef.unit');if(v)return v}catch(e){}return 'mm'})();
const L=(de,en)=>LANG==='de'?de:en;
const LOC=()=>LANG==='de'?'de-DE':'en-US';
const DICT={'Textur':'Texture','Graustufenbild (JPEG/PNG) als Relief um das Objekt legen.':'Wrap a grayscale image (JPEG/PNG) around the object as relief.','Abbildung':'Mapping','Rundum':'Wrap around','Projiziert':'Projected','Proportion':'Proportion','Unverzerrt':'Undistorted','Gestreckt':'Stretched','Relief':'Relief','Hell erhaben':'Light raised','Dunkel erhaben':'Dark raised','Versatz':'Offset','Weichzeichnen':'Soften','Höhe':'Height','Größe':'Size','Drehung':'Rotation','Verdrehen':'Twist','Windet das Objekt um die eigene Achse.':'Twists the object around its own axis.','Winkel':'Angle',
'Biegen':'Bend','Krümmt das Objekt wie einen Ast.':'Bends the object like a branch.','Stärke':'Strength','Richtung':'Direction',
'Schief':'Lean','Kippt das Objekt nach oben hin weg.':'Tilts the object as it rises.','Neigung':'Tilt',
'Form':'Shape','Oben schmaler oder breiter, dazu ein Bauch.':'Narrower or wider at the top, plus a belly.','Oben schmal ↔ breit':'Top narrow ↔ wide','Bauch':'Belly','Bauch-Höhe':'Belly height',
'Verzerren':'Stretch','Oval breitziehen. Gegenläufig: oben anders als unten.':'Stretch into an oval. Counter: top differs from bottom.','Breitziehen':'Stretch','Gegenläufig':'Counter',
'Organisch':'Organic','Beulen und Dellen. Mit „Spitz“ Grate wie bei Fels.':'Bumps and dents. "Sharp" turns them into rock-like ridges.','Beulen\u00adgröße':'Bump size','Rund ↔ Spitz':'Round ↔ Sharp','Detail':'Detail',
'Stacheln':'Spikes','Spitzen aus der Oberfläche – von Kaktus bis Horn.':'Spikes growing from the surface – from cactus to horn.','Anzahl':'Count','Länge':'Length','Dicke':'Thickness','Spitze rund':'Round tip','Unregel\u00admäßig':'Irregular','Krümmung':'Curve','Oben':'Up','Unten':'Down','Zufällig':'Random',
'Welle':'Wave','Schwingt über die Höhe hin und her.':'Swings back and forth along the height.','Ausschlag':'Amplitude','Wellen':'Waves',
'Schmelzen':'Melt','Sackt nach unten und läuft unten breit.':'Sags down and spreads at the base.',
'Glätten':'Smooth','Rundet Kanten ab (rechnet beim Loslassen).':'Rounds off edges (computed on release).',
'Leicht gewachsen':'Slightly grown','Treibholz':'Driftwood','Geschmolzen':'Melted','Kaktus':'Cactus','Hörner':'Horns','Fels':'Rock','Cartoon-wackelig':'Cartoon wobble',
'Weiß':'White','Schwarz':'Black','Rot':'Red','Messing':'Brass','Grau':'Gray',
'Toleranz':'Tolerance','Übergang':'Transition','Ø Bohrung':'Bore Ø','Tiefe':'Depth','Eigene Maße':'Custom size'};
const tr=x=>LANG==='de'?x:(DICT[x]||x);
const fmtN=(v,d=1)=>(+v).toLocaleString(LOC(),{maximumFractionDigits:d});
const fmtL=mm=>UNIT==='in'?fmtN(mm/25.4,Math.abs(mm)<25.4?3:2)+' in':fmtN(mm,1)+' mm';
const fmtA=a=>UNIT==='in'?fmtN(a/645.16,2)+' in²':fmtN(a,0)+' mm²';
const fmtV3=v=>UNIT==='in'?fmtN(v/16387.064,3)+' in³':fmtN(v,1)+' mm³';
const PRINTERS=[{id:'x2d',n:'Bambu Lab X2D',x:256,y:256,z:260},{id:'h2d',n:'Bambu Lab H2D',x:325,y:320,z:325},{id:'x1',n:'Bambu Lab X1 / P1 / P2S / A1',x:256,y:256,z:256},{id:'a1m',n:'Bambu Lab A1 mini',x:180,y:180,z:180},
 {id:'core1',n:'Prusa CORE One',x:250,y:220,z:270},{id:'mk4',n:'Prusa MK4 / MK4S',x:250,y:210,z:220},{id:'xl',n:'Prusa XL',x:360,y:360,z:360},
 {id:'e3v3',n:'Creality Ender-3 V3 / V3 SE',x:220,y:220,z:250},{id:'e3v3p',n:'Creality Ender-3 V3 Plus',x:300,y:300,z:330},{id:'k2',n:'Creality K2',x:260,y:260,z:260},{id:'k2pro',n:'Creality K2 Pro',x:300,y:300,z:300},{id:'k2p',n:'Creality K2 Plus',x:350,y:350,z:350},
 {id:'custom',n:'Eigene Maße',x:256,y:256,z:256}];
let PR=(()=>{try{const v=JSON.parse(localStorage.getItem('orgdef.printer'));if(v&&v.id)return v}catch(e){}return {id:'x2d',x:256,y:256,z:256}})();
function bed(){const p=PRINTERS.find(q=>q.id===PR.id)||PRINTERS[0];return p.id==='custom'?{n:tr(p.n),x:+PR.x||256,y:+PR.y||256,z:+PR.z||256}:{n:p.n,x:p.x,y:p.y,z:p.z}}
let M=null, base=null, sm={key:'',pos:null}, dirty=false;
const tick = () => new Promise(r => setTimeout(r, 40));

/* ---------- Effekte & Zustand ---------- */
const FX = [
 {id:'twist',n:'Verdrehen',h:'Windet das Objekt um die eigene Achse.',p:[{k:'angle',l:'Winkel',min:-360,max:360,v:0,u:'°'}]},
 {id:'bend',n:'Biegen',h:'Krümmt das Objekt wie einen Ast.',p:[{k:'amount',l:'Stärke',min:-180,max:180,v:0,u:'°'},{k:'dir',l:'Richtung',min:0,max:360,v:0,u:'°'}]},
 {id:'lean',n:'Schief',h:'Kippt das Objekt nach oben hin weg.',p:[{k:'angle',l:'Neigung',min:-45,max:45,v:0,u:'°'},{k:'dir',l:'Richtung',min:0,max:360,v:0,u:'°'}]},
 {id:'taper',n:'Form',h:'Oben schmaler oder breiter, dazu ein Bauch.',p:[{k:'taper',l:'Oben schmal ↔ breit',min:-90,max:100,v:0,u:'%'},{k:'bulge',l:'Bauch',min:-60,max:100,v:0,u:'%'},{k:'pos',l:'Bauch-Höhe',min:5,max:95,v:50,u:'%'}]},
 {id:'stretch',n:'Verzerren',h:'Oval breitziehen. Gegenläufig: oben anders als unten.',p:[{k:'amount',l:'Breitziehen',min:-60,max:150,v:0,u:'%'},{k:'counter',l:'Gegenläufig',min:0,max:100,v:0,u:'%'},{k:'dir',l:'Richtung',min:0,max:180,v:0,u:'°'}]},
 {id:'noise',n:'Organisch',h:'Beulen und Dellen. Mit „Spitz“ Grate wie bei Fels.',p:[{k:'amp',l:'Stärke',min:0,max:250,v:0,u:'%'},{k:'size',l:'Beulen­größe',min:5,max:200,v:40,u:'%'},{k:'sharp',l:'Rund ↔ Spitz',min:0,max:100,v:0,u:'%'},{k:'detail',l:'Detail',min:1,max:5,v:2,u:''}]},
 {id:'spikes',n:'Stacheln',h:'Spitzen aus der Oberfläche – von Kaktus bis Horn.',p:[{k:'count',l:'Anzahl',min:1,max:600,v:12,u:'',lazy:1,full:1},{k:'len',l:'Länge',min:0,max:100,v:0,u:'%'},{k:'width',l:'Dicke',min:2,max:40,v:12,u:'%',lazy:1},{k:'round',l:'Spitze rund',min:0,max:100,v:20,u:'%'},{k:'vary',l:'Unregel­mäßig',min:0,max:100,v:40,u:'%'},{k:'curve',l:'Krümmung',min:0,max:100,v:0,u:'%'},{k:'cmode',l:'Richtung',seg:['Oben','Unten','Zufällig'],v:0}]},
 {id:'wave',n:'Welle',h:'Schwingt über die Höhe hin und her.',p:[{k:'amp',l:'Ausschlag',min:0,max:100,v:0,u:'%'},{k:'freq',l:'Wellen',min:0.5,max:8,s:0.5,v:2,u:''}]},
 {id:'melt',n:'Schmelzen',h:'Sackt nach unten und läuft unten breit.',p:[{k:'amount',l:'Stärke',min:0,max:100,v:0,u:'%'}]},
 {id:'tex',n:'Textur',h:'Graustufenbild (JPEG/PNG) als Relief um das Objekt legen.',p:[{k:'amp',l:'Höhe',min:0,max:10,s:.05,v:1,u:' mm'},{k:'map',l:'Abbildung',seg:['Rundum','Projiziert'],v:0},{k:'fit',l:'Proportion',seg:['Unverzerrt','Gestreckt'],v:0},{k:'inv',l:'Relief',seg:['Hell erhaben','Dunkel erhaben'],v:0},{k:'scale',l:'Größe',min:20,max:200,v:100,u:'%',lazy:1},{k:'rot',l:'Drehung',min:0,max:360,v:0,u:'°',lazy:1},{k:'off',l:'Versatz',min:0,max:100,v:0,u:'%',lazy:1},{k:'soft',l:'Weichzeichnen',min:0,max:10,v:2,u:'',lazy:1}]},
 {id:'smooth',n:'Glätten',h:'Rundet Kanten ab (rechnet beim Loslassen).',p:[{k:'amount',l:'Stärke',min:0,max:20,v:0,u:'',lazy:1}]}
];
const ICON = {
 tex:'<svg viewBox="0 0 32 32"><path d="M5 5h22v22H5z"/><path d="M5 14c4-3 6 3 10 0s6 3 12 0M5 21c4-3 6 3 10 0s6 3 12 0M11 8l1 1M20 9l1-1"/></svg>',
 twist:'<svg viewBox="0 0 32 32"><path d="M10 4c9 4 9 8 0 12s-9 8 0 12M22 4c-9 4-9 8 0 12s9 8 0 12"/></svg>',
 bend:'<svg viewBox="0 0 32 32"><path d="M9 29C9 15 15 7 27 5M15 29c0-10 5-15 13-17"/></svg>',
 lean:'<svg viewBox="0 0 32 32"><path d="M7 28h12l7-24H14z"/></svg>',
 taper:'<svg viewBox="0 0 32 32"><path d="M12 4h8c0 6 7 9 7 15s-4 9-11 9-11-3-11-9 7-9 7-15z"/></svg>',
 noise:'<svg viewBox="0 0 32 32"><path d="M16 4c6 0 7 5 10 8s2 9-3 12-6 5-11 3-8-6-7-11 5-12 11-12z"/></svg>',
 wave:'<svg viewBox="0 0 32 32"><path d="M4 16c3-8 5-8 8 0s5 8 8 0 5-8 8 0"/></svg>',
 melt:'<svg viewBox="0 0 32 32"><path d="M6 5h20v9c0 4-3 3-3 8 0 2-3 2-3 0 0-4-3-4-3 1 0 4-4 4-4 0v-5c0-2-3-2-3 1 0 2-3 2-3 0V14z"/></svg>',
 stretch:'<svg viewBox="0 0 32 32"><ellipse cx="16" cy="16" rx="12" ry="7"/><path d="M2 16h4M26 16h4"/></svg>',
 spikes:'<svg viewBox="0 0 32 32"><path d="M4 27h24M7 27l3-11 3 11M13 27l3-20 3 20M19 27l3-13 3 13"/></svg>',
 lockC:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.3"/></svg>',
 lockO:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',
 stamp:'<svg viewBox="0 0 32 32"><path d="M12 4h8v7l3 3v4H9v-4l3-3z"/><path d="M6 22h20v5H6z"/></svg>',
 protect:'<svg viewBox="0 0 32 32"><path d="M16 4l10 4v7c0 7-5 11-10 13-5-2-10-6-10-13V8z"/><path d="M11 16l4 4 6-7"/></svg>',
 smooth:'<svg viewBox="0 0 32 32"><rect x="5" y="5" width="22" height="22" rx="9"/></svg>'
};
const PRESETS = [
 {n:'Leicht gewachsen',fx:{noise:{amp:22,size:45,detail:2},twist:{angle:14},lean:{angle:4}}},
 {n:'Treibholz',fx:{twist:{angle:70},bend:{amount:28},noise:{amp:28,size:18,detail:4},smooth:{amount:3}}},
 {n:'Geschmolzen',fx:{melt:{amount:60},noise:{amp:14,size:55,detail:2},taper:{bulge:12}}},
 {n:'Kaktus',fx:{spikes:{count:600,len:18,width:7,round:25,vary:35},noise:{amp:10,size:60}}},
 {n:'Hörner',fx:{spikes:{count:5,len:70,width:26,round:15,vary:40,curve:55},noise:{amp:20,size:60}}},
 {n:'Fels',fx:{noise:{amp:120,size:100,sharp:55,detail:2},taper:{taper:-15}}},
 {n:'Cartoon-wackelig',fx:{wave:{amp:40,freq:1.5},taper:{bulge:30,pos:45},lean:{angle:8},smooth:{amount:4}}}
];
const COLORS = [
 {id:'weiss',n:'Weiß',c:'#efebe4'},{id:'schwarz',n:'Schwarz',c:'#232325'},{id:'rot',n:'Rot',c:'#c3302a'},
 {id:'messing',n:'Messing',c:'#c9a24a',metal:1},{id:'grau',n:'Grau',c:'#8b8f93'}
];
const RES = [45, 90, 150, 230];

function fxUsed(id){const st=S.fx[id],d=defaults()[id];if(!st||!d)return false;return Object.keys(d).some(k=>st[k]!==d[k])}
function defaults(){const fx={};FX.forEach(f=>{fx[f.id]={on:false};f.p.forEach(p=>fx[f.id][p.k]=p.v)});return fx}
let S = {fx:defaults(), seed:4711, color:'weiss', gloss:0, zb:3, zt:0, res:1, flip:0, prot:{tol:20,trans:3,cyl:false,dia:40,depth:30,from:0,locked:false},stamps:[],sc:null};
let sel = 'noise';

/* ---------- Rauschen (Simplex 3D) ---------- */
const G3 = [1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1];
const perm = new Uint8Array(512), pm12 = new Uint8Array(512);
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let SR = {};
function seedAll(){
 const r = rng(S.seed); const p = [...Array(256).keys()];
 for(let i=255;i>0;i--){const j=Math.floor(r()*(i+1));[p[i],p[j]]=[p[j],p[i]]}
 for(let i=0;i<512;i++){perm[i]=p[i&255];pm12[i]=perm[i]%12}
 SR = {ph1:r()*6.283, ph2:r()*6.283, wd:r()*6.283, ox:r()*100, oy:r()*100, oz:r()*100};
}
function noise3(x,y,z){
 const F=1/3,G=1/6; const s=(x+y+z)*F; const i=Math.floor(x+s),j=Math.floor(y+s),k=Math.floor(z+s);
 const t=(i+j+k)*G; const x0=x-i+t,y0=y-j+t,z0=z-k+t; let i1,j1,k1,i2,j2,k2;
 if(x0>=y0){if(y0>=z0){i1=1;j1=0;k1=0;i2=1;j2=1;k2=0}else if(x0>=z0){i1=1;j1=0;k1=0;i2=1;j2=0;k2=1}else{i1=0;j1=0;k1=1;i2=1;j2=0;k2=1}}
 else{if(y0<z0){i1=0;j1=0;k1=1;i2=0;j2=1;k2=1}else if(x0<z0){i1=0;j1=1;k1=0;i2=0;j2=1;k2=1}else{i1=0;j1=1;k1=0;i2=1;j2=1;k2=0}}
 const x1=x0-i1+G,y1=y0-j1+G,z1=z0-k1+G,x2=x0-i2+2*G,y2=y0-j2+2*G,z2=z0-k2+2*G,x3=x0-1+.5,y3=y0-1+.5,z3=z0-1+.5;
 const ii=i&255,jj=j&255,kk=k&255; let n=0,tt,g;
 tt=.6-x0*x0-y0*y0-z0*z0;if(tt>0){g=3*pm12[ii+perm[jj+perm[kk]]];tt*=tt;n+=tt*tt*(G3[g]*x0+G3[g+1]*y0+G3[g+2]*z0)}
 tt=.6-x1*x1-y1*y1-z1*z1;if(tt>0){g=3*pm12[ii+i1+perm[jj+j1+perm[kk+k1]]];tt*=tt;n+=tt*tt*(G3[g]*x1+G3[g+1]*y1+G3[g+2]*z1)}
 tt=.6-x2*x2-y2*y2-z2*z2;if(tt>0){g=3*pm12[ii+i2+perm[jj+j2+perm[kk+k2]]];tt*=tt;n+=tt*tt*(G3[g]*x2+G3[g+1]*y2+G3[g+2]*z2)}
 tt=.6-x3*x3-y3*y3-z3*z3;if(tt>0){g=3*pm12[ii+1+perm[jj+1+perm[kk+1]]];tt*=tt;n+=tt*tt*(G3[g]*x3+G3[g+1]*y3+G3[g+2]*z3)}
 return 32*n;
}
function fbm(x,y,z,o){let s=0,a=1,f=1,m=0;for(let i=0;i<o;i++){s+=a*noise3(x*f,y*f,z*f);m+=a;a*=.5;f*=2.03}return s/m}

/* ---------- Netz-Werkzeuge ---------- */
function weld(soup){
 const n=soup.length/3; let mn=[1e30,1e30,1e30],mx=[-1e30,-1e30,-1e30];
 for(let i=0;i<n;i++)for(let c=0;c<3;c++){const v=soup[3*i+c];if(v<mn[c])mn[c]=v;if(v>mx[c])mx[c]=v}
 const d=Math.hypot(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2])||1, e=d*1e-6;
 const map=new Map(), pos=[], ix=new Uint32Array(n); let c=0;
 for(let i=0;i<n;i++){const k=Math.round(soup[3*i]/e)+'_'+Math.round(soup[3*i+1]/e)+'_'+Math.round(soup[3*i+2]/e);
  let v=map.get(k);if(v===undefined){v=c++;map.set(k,v);pos.push(soup[3*i],soup[3*i+1],soup[3*i+2])}ix[i]=v}
 const out=[];for(let t=0;t<n;t+=3){const a=ix[t],b=ix[t+1],cc=ix[t+2];if(a!==b&&b!==cc&&a!==cc)out.push(a,b,cc)}
 return {pos:new Float32Array(pos), idx:new Uint32Array(out)};
}
function orient(raw, turns){
 const P=new Float32Array(raw); turns=((turns%4)+4)%4;
 for(let t=0;t<turns;t++)for(let i=0;i<P.length;i+=3){const y=P[i+1],z=P[i+2];P[i+1]=z;P[i+2]=-y}
 let mn=[1e30,1e30,1e30],mx=[-1e30,-1e30,-1e30];
 for(let i=0;i<P.length;i+=3)for(let c=0;c<3;c++){const v=P[i+c];if(v<mn[c])mn[c]=v;if(v>mx[c])mx[c]=v}
 const cx=(mn[0]+mx[0])/2, cz=(mn[2]+mx[2])/2; let R=0;
 for(let i=0;i<P.length;i+=3){P[i]-=cx;P[i+1]-=mn[1];P[i+2]-=cz;const r=Math.hypot(P[i],P[i+2]);if(r>R)R=r}
 return {pos:P, H:mx[1]-mn[1], D:Math.hypot(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]), R};
}
function subdivide(pos0, idx0, L, maxT){
 const P=Array.from(pos0); let I=idx0, PA=new Uint32Array(idx0.length/3).map((_,i)=>i); const L2=L*L;
 for(let pass=0;pass<12;pass++){
  if(I.length/3>maxT/4) break;
  const mids=new Map(); let split=false; const out=[],op=[];
  const mid=(a,b)=>{const dx=P[3*a]-P[3*b],dy=P[3*a+1]-P[3*b+1],dz=P[3*a+2]-P[3*b+2];
   if(dx*dx+dy*dy+dz*dz<=L2) return -1; const k=a<b?a*4194304+b:b*4194304+a; let m=mids.get(k);
   if(m===undefined){m=P.length/3;P.push((P[3*a]+P[3*b])/2,(P[3*a+1]+P[3*b+1])/2,(P[3*a+2]+P[3*b+2])/2);mids.set(k,m)} return m};
  for(let t=0;t<I.length;t+=3){
   const v=[I[t],I[t+1],I[t+2]], m=[mid(v[0],v[1]),mid(v[1],v[2]),mid(v[2],v[0])];
   const cnt=(m[0]>=0)+(m[1]>=0)+(m[2]>=0),pp=PA[t/3];
   if(!cnt){out.push(v[0],v[1],v[2]);op.push(pp);continue}
   split=true;
   if(cnt===3){out.push(v[0],m[0],m[2], m[0],v[1],m[1], m[2],m[1],v[2], m[0],m[1],m[2]);op.push(pp,pp,pp,pp);continue}
   if(cnt===1){const k=m[0]>=0?0:m[1]>=0?1:2;const a=v[k],b=v[(k+1)%3],c=v[(k+2)%3];out.push(a,m[k],c, m[k],b,c);op.push(pp,pp);continue}
   const k=m[0]<0?0:m[1]<0?1:2;const a=v[(k+1)%3],b=v[(k+2)%3],c=v[k],m1=m[(k+1)%3],m2=m[(k+2)%3];
   out.push(m1,b,m2, a,m1,m2, a,m2,c);op.push(pp,pp,pp);
  }
  I=new Uint32Array(out);PA=Uint32Array.from(op); if(!split) break;
 }
 return {pos:new Float32Array(P), idx:I, par:PA};
}
function normals(P,I){
 const N=new Float32Array(P.length);
 for(let t=0;t<I.length;t+=3){const a=3*I[t],b=3*I[t+1],c=3*I[t+2];
  const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];
  const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
  for(const q of [a,b,c]){N[q]+=nx;N[q+1]+=ny;N[q+2]+=nz}}
 for(let i=0;i<N.length;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l}
 return N;
}
function buildAdj(n,I){
 const deg=new Uint32Array(n+1);for(let t=0;t<I.length;t++)deg[I[t]]+=2;
 const off=new Uint32Array(n+1);for(let i=0;i<n;i++)off[i+1]=off[i]+deg[i];
 const cur=off.slice(0,n), nb=new Uint32Array(off[n]);
 for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2];nb[cur[a]++]=b;nb[cur[a]++]=c;nb[cur[b]++]=a;nb[cur[b]++]=c;nb[cur[c]++]=a;nb[cur[c]++]=b}
 return {off,nb};
}
const sm01 = t => t<=0?0:t>=1?1:t*t*(3-2*t);
function zoneW(y,H,zb,zt,fade){return (zb>0?sm01((y-zb)/fade):1)*(zt>0?sm01((H-zt-y)/fade):1)}

/* ---------- Szene ---------- */
const stage=$('#stage');
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true})}catch(e){$('#toast').textContent=L('3D-Darstellung (WebGL) ist in diesem Browser ausgeschaltet. Bitte in Safari oder Chrome mit aktivierter Hardware-Beschleunigung öffnen.','3D rendering (WebGL) is turned off in this browser. Please open the app in Safari or Chrome with hardware acceleration enabled.');$('#toast').classList.add('show');throw e}
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;
stage.appendChild(renderer.domElement);
const scene=new THREE.Scene();
const HOR=new THREE.Color('#b4b4ad');
scene.fog=new THREE.Fog(HOR,300,4000);
const pm=new THREE.PMREMGenerator(renderer);
scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;
scene.environmentIntensity=0.55;
const camera=new THREE.PerspectiveCamera(38,1,0.5,20000);
camera.position.set(160,140,220);
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.target.set(0,50,0);controls.maxPolarAngle=Math.PI*0.495;
const sky=new THREE.Mesh(new THREE.SphereGeometry(1,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 uniforms:{top:{value:new THREE.Color('#c6c6c0')},mid:{value:new THREE.Color('#bdbdb7')},hor:{value:HOR}},
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top,mid,hor;varying vec3 vP;void main(){float h=vP.y;vec3 c=h>0.?mix(mix(hor,mid,smoothstep(0.,.22,h)),top,smoothstep(.22,.95,h)):hor*.9;gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'}));
sky.scale.setScalar(6000);scene.add(sky);
const ground=new THREE.Mesh(new THREE.CircleGeometry(1,96),new THREE.MeshStandardMaterial({color:'#a9a9a2',roughness:.95}));
ground.rotation.x=-Math.PI/2;ground.scale.setScalar(8000);ground.receiveShadow=true;scene.add(ground);
scene.add(new THREE.HemisphereLight('#f2f2ee','#7d7d77',0.55));
const sun=new THREE.DirectionalLight('#fffaf2',2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0004;sun.shadow.normalBias=0.02;
scene.add(sun,sun.target);
const mat=new THREE.MeshPhysicalMaterial({color:'#efebe4',roughness:.8,vertexColors:true});
mat.onBeforeCompile=sh=>{sh.vertexShader='attribute float cut;\nvarying float vCut;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCut=cut;');
 sh.fragmentShader='varying float vCut;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(vCut>.5)discard;').replace('#include <color_fragment>','#include <color_fragment>\nif(vCut>.2)diffuseColor.rgb*=.28;')};
const ghostMat=new THREE.MeshBasicMaterial({color:'#ff4f00',transparent:true,opacity:.22,depthWrite:false,depthTest:false});
const ghostLine=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#0f6f67',transparent:true,opacity:.9,depthTest:false}));ghostLine.renderOrder=11;
let geoD=new THREE.BufferGeometry(), geoO=new THREE.BufferGeometry();
let geoV=new THREE.BufferGeometry();const meshD=new THREE.Mesh(geoV,mat), meshO=new THREE.Mesh(geoO,mat), meshG=new THREE.Mesh(geoO,ghostMat);
meshD.castShadow=meshO.castShadow=true;meshO.visible=meshG.visible=false;
meshG.renderOrder=10;meshG.add(ghostLine);scene.add(meshD,meshO,meshG);
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
const ro=new ResizeObserver(resize);ro.observe(stage);resize();
function fitScene(H,D){
 controls.target.set(0,H*.5,0);camera.position.set(D*1.15,H*.5+D*.6,D*1.55);
 camera.near=D/300;camera.far=D*200;camera.updateProjectionMatrix();
 sky.scale.setScalar(D*80);ground.scale.setScalar(D*100);scene.fog.near=D*3;scene.fog.far=D*45;
 sun.position.set(D*1.1,D*2,D*.8);sun.target.position.set(0,H*.4,0);
 const c=sun.shadow.camera;c.left=c.bottom=-D*1.1;c.right=c.top=D*1.1;c.near=D*.1;c.far=D*6;c.updateProjectionMatrix();
}
fitScene(100,170);
let showOrig=false, showGhost=false;
function updateMat(){
 const c=COLORS.find(x=>x.id===S.color)||COLORS[0];
 mat.color.set(c.c);mat.metalness=c.metal?1:0;
 mat.roughness=S.gloss?(c.metal?.22:.28):(c.metal?.5:.82);mat.clearcoat=S.gloss&&!c.metal?.7:0;mat.clearcoatRoughness=.15;
 mat.needsUpdate=true;
}
/* Maßleisten (Bildschirm) */
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.id='rulers';stage.appendChild(svg);
let showRuler=true,LB=null,rKey='',defN=0;
function niceStep(e){for(const s of UNIT==='in'?[.05,.1,.25,.5,1,2,5,10,20]:[1,2,5,10,20,50,100,200,500])if(e/s<=30)return s;return UNIT==='in'?50:1000}
function updateRuler(mn,mx){LB={mn:mn.slice(),mx:mx.slice()};defN++}
const _p=new THREE.Vector3(),_d=new THREE.Vector3();
function toS(x,y,z,W,H){_p.set(x,y,z).project(camera);return[(_p.x*.5+.5)*W,(-_p.y*.5+.5)*H,_p.z]}
const fmm=fmtL;
function drawRulers(){
 const W=stage.clientWidth,Hs=stage.clientHeight;
 const key=[camera.position.x,camera.position.y,camera.position.z,controls.target.y,W,Hs,defN,showRuler,showOrig,LANG,UNIT].map(v=>typeof v==='number'?v.toFixed(2):v).join('|');
 if(key===rKey)return;rKey=key;
 if(!showRuler||showOrig||!base||!LB){svg.innerHTML='';return}
 const sr=stage.getBoundingClientRect(),vr=$('#view').getBoundingClientRect(),br=$('#bar').getBoundingClientRect();
 const fixed=getComputedStyle($('#view')).position==='fixed';
 const Vx=fixed?vr.left-sr.left-40:W-44, Hy=fixed?(br.top>sr.top+Hs/2?br.top-sr.top-40:Hs-48):Hs-36;
 camera.getWorldDirection(_d);let rx=-_d.z,rz=_d.x;const rl=Math.hypot(rx,rz)||1;rx/=rl;rz/=rl;
 const A=geoD.attributes.position.array,st=3*Math.max(1,Math.floor(A.length/3/80000));let lo=1e30,hi=-1e30;
 for(let i=0;i<A.length;i+=st){const t=A[i]*rx+A[i+2]*rz;if(t<lo)lo=t;if(t>hi)hi=t}
 const {mn,mx}=LB,cx=(mn[0]+mx[0])/2,cy=(mn[1]+mx[1])/2,cz=(mn[2]+mx[2])/2,cr=cx*rx+cz*rz;
 const pB=toS(cx,mn[1],cz,W,Hs),pT=toS(cx,mx[1],cz,W,Hs),pL=toS(cx+rx*(lo-cr),cy,cz+rz*(lo-cr),W,Hs),pR=toS(cx+rx*(hi-cr),cy,cz+rz*(hi-cr),W,Hs);
 let o='';const ink='#2b241d';
 const hE=mx[1]-mn[1],wE=hi-lo;
 if(pB[2]<1&&pT[2]<1&&hE>0){
  const U=UNIT==='in'?25.4:1,eU=hE/U,ppm=(pB[1]-pT[1])/eU,s=niceStep(eU);
  o+=`<line x1="${pT[0]}" y1="${pT[1]}" x2="${Vx}" y2="${pT[1]}" class="ext"/><line x1="${pB[0]}" y1="${pB[1]}" x2="${Vx}" y2="${pB[1]}" class="ext"/>`;
  o+=`<line x1="${Vx}" y1="${pT[1]}" x2="${Vx}" y2="${pB[1]}" class="ax"/>`;
  if(s*ppm>=4)for(let k=0;k*s<=eU+1e-6;k++){const y=pB[1]-k*s*ppm,mj=k%5===0;o+=`<line x1="${Vx}" y1="${y}" x2="${Vx-(mj?12:6)}" y2="${y}" class="tk"/>`;
   if(mj&&k&&s*ppm*5>=26)o+=`<text x="${Vx-15}" y="${y+4}" text-anchor="end" class="nm">${fmtN(k*s,2)}</text>`}
  o+=`<line x1="${Vx-14}" y1="${pT[1]}" x2="${Vx+6}" y2="${pT[1]}" class="ax"/><line x1="${Vx-14}" y1="${pB[1]}" x2="${Vx+6}" y2="${pB[1]}" class="ax"/>`;
  const my=(pT[1]+pB[1])/2;o+=`<text x="${Vx+19}" y="${my}" transform="rotate(-90 ${Vx+19} ${my})" text-anchor="middle" class="tt">${L('Höhe','Height')} ${fmm(hE)}</text>`;
 }
 if(pL[2]<1&&pR[2]<1&&wE>0){
  const x0=Math.min(pL[0],pR[0]),x1=Math.max(pL[0],pR[0]),U=UNIT==='in'?25.4:1,eU=wE/U,ppm=(x1-x0)/eU,s=niceStep(eU);
  o+=`<line x1="${x0}" y1="${Math.min(pB[1],Hy)}" x2="${x0}" y2="${Hy}" class="ext"/><line x1="${x1}" y1="${Math.min(pB[1],Hy)}" x2="${x1}" y2="${Hy}" class="ext"/>`;
  o+=`<line x1="${x0}" y1="${Hy}" x2="${x1}" y2="${Hy}" class="ax"/>`;
  if(s*ppm>=4)for(let k=0;k*s<=eU+1e-6;k++){const x=x0+k*s*ppm,mj=k%5===0;o+=`<line x1="${x}" y1="${Hy}" x2="${x}" y2="${Hy-(mj?12:6)}" class="tk"/>`;
   if(mj&&k&&s*ppm*5>=30)o+=`<text x="${x}" y="${Hy-16}" text-anchor="middle" class="nm">${fmtN(k*s,2)}</text>`}
  o+=`<line x1="${x0}" y1="${Hy-14}" x2="${x0}" y2="${Hy+6}" class="ax"/><line x1="${x1}" y1="${Hy-14}" x2="${x1}" y2="${Hy+6}" class="ax"/>`;
  o+=`<text x="${(x0+x1)/2}" y="${Hy+22}" text-anchor="middle" class="tt">${L('Breite','Width')} ${fmm(wE)}</text>`;
 }
 svg.setAttribute('viewBox',`0 0 ${W} ${Hs}`);svg.innerHTML=o;
}
const zMat=new THREE.MeshBasicMaterial({color:'#ff4f00',transparent:true,opacity:.32,side:THREE.DoubleSide,depthWrite:false});
const zB=new THREE.Mesh(new THREE.CircleGeometry(1,64),zMat),zT=new THREE.Mesh(new THREE.CircleGeometry(1,64),zMat);
for(const z of [zB,zT]){z.rotation.x=-Math.PI/2;z.visible=false;z.renderOrder=2;scene.add(z)}
let zTm;function showZones(){if(!base)return;const r=Math.max(base.R*1.35,5);zB.scale.setScalar(r);zT.scale.setScalar(r);
 zB.position.y=Math.min(S.zb,base.H*.45);zT.position.y=base.H-Math.min(S.zt,base.H*.45);zB.visible=S.zb>0;zT.visible=S.zt>0;
 clearTimeout(zTm);zTm=setTimeout(()=>{zB.visible=zT.visible=false},1800)}
(function loop(){controls.update();renderer.render(scene,camera);drawRulers();
 requestAnimationFrame(loop)})();

/* ---------- Modell ---------- */
let base0=null,meshKey='',origAdj=null;
let PF=null,protVer=0; // geschützte Originalflächen (Bitmaske)
const wpC={k:'',w:null};
function cylOn(){return S.prot.cyl&&base0}
function cylRange(){const H=base0.H,d=S.prot.depth;return S.prot.from===0?[H-d,H+5]:[-5,d]}
function protWeights(){
 if(!base)return null;const hasF=PF&&PF.some(x=>x),hasC=cylOn();if(!hasF&&!hasC)return null;
 const k=[protVer,base.id,S.prot.trans,S.prot.cyl,S.prot.dia,S.prot.depth,S.prot.from].join('|');if(wpC.k===k)return wpC.w;
 const P=base.pos,I=base.idx,n=P.length/3,pv=new Uint8Array(n);
 if(hasF)for(let t=0;t<I.length;t+=3)if(PF[base.par[t/3]]){pv[I[t]]=pv[I[t+1]]=pv[I[t+2]]=1}
 if(hasC){const R2=(S.prot.dia/2+.05)**2,[y0,y1]=cylRange();for(let i=0;i<n;i++){const y=P[3*i+1];if(y>=y0&&y<=y1&&P[3*i]**2+P[3*i+2]**2<=R2)pv[i]=1}}
 const tr=Math.max(.3,S.prot.trans),cs=tr,grid=new Map(),ck=(a,b,c)=>a+','+b+','+c,w=new Float32Array(n);
 for(let i=0;i<n;i++)if(pv[i]){const kk=ck(Math.floor(P[3*i]/cs),Math.floor(P[3*i+1]/cs),Math.floor(P[3*i+2]/cs));(grid.get(kk)||grid.set(kk,[]).get(kk)).push(i)}
 for(let i=0;i<n;i++){if(pv[i]){w[i]=0;continue}
  const gx=Math.floor(P[3*i]/cs),gy=Math.floor(P[3*i+1]/cs),gz=Math.floor(P[3*i+2]/cs);let d2=tr*tr;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){const g=grid.get(ck(gx+a,gy+b,gz+c));if(g)for(const j of g){const e=(P[3*i]-P[3*j])**2+(P[3*i+1]-P[3*j+1])**2+(P[3*i+2]-P[3*j+2])**2;if(e<d2)d2=e}}
  w[i]=sm01(Math.sqrt(d2)/tr)}
 wpC.k=k;wpC.w=w;wpC.pv=pv;return w;
}
function setBase(b){
 lastHit=null;pinHit=null;restHit=null;base={pos:b.pos,idx:b.idx,par:b.par,nrm:b.nrm||normals(b.pos,b.idx),adj:null,H:b.H,D:b.D,R:b.R,id:Math.random()};wpC.k='';
 sm.key='';spC.k1='';spC.k2='';
 geoD.dispose();geoD=new THREE.BufferGeometry();geoD.setAttribute('position',new THREE.BufferAttribute(new Float32Array(b.pos),3));geoD.setIndex(new THREE.BufferAttribute(b.idx,1));
 base.cr=buildCrease(b.pos,b.idx,Math.cos(35*Math.PI/180));
 if(geoV.boundsTree)geoV.disposeBoundsTree();geoV.dispose();geoV=new THREE.BufferGeometry();bvhStale=true;const nv=base.cr.src.length;
 geoV.setAttribute('position',new THREE.BufferAttribute(new Float32Array(nv*3),3));geoV.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(nv*3),3));
 geoV.setAttribute('color',new THREE.BufferAttribute(new Float32Array(nv*3).fill(1),3));geoV.setAttribute('cut',new THREE.BufferAttribute(new Float32Array(nv),1));CUTB=null;cutOn=false;
 geoV.setIndex(new THREE.BufferAttribute(base.cr.corner,1));meshD.geometry=geoV;
}
function subdivideLocal(pos0,idx0,par0,sites,rad,L0,maxT){
 const P=Array.from(pos0);let I=idx0,PA=par0;const cs=rad,grid=new Map(),ck=(a,b,c)=>a+','+b+','+c;
 sites.forEach(p=>{const k=ck(Math.floor(p.x/cs),Math.floor(p.y/cs),Math.floor(p.z/cs));(grid.get(k)||grid.set(k,[]).get(k)).push(p)});
 const near=(x,y,z,ext)=>{const gx=Math.floor(x/cs),gy=Math.floor(y/cs),gz=Math.floor(z/cs),rr=Math.ceil(ext/cs)+1;let m=Infinity;
  for(let a=-rr;a<=rr;a++)for(let b=-rr;b<=rr;b++)for(let c=-rr;c<=rr;c++){const g=grid.get(ck(gx+a,gy+b,gz+c));if(g)for(const p of g){const r=(p.r||rad)+ext,l=p.L||L0;if(l<m&&(p.x-x)**2+(p.y-y)**2+(p.z-z)**2<r*r)m=l}}return m};
 let bx0=1e30,by0=1e30,bz0=1e30,bx1=-1e30,by1=-1e30,bz1=-1e30;for(const p of sites){const r=p.r||rad;bx0=Math.min(bx0,p.x-r);by0=Math.min(by0,p.y-r);bz0=Math.min(bz0,p.z-r);bx1=Math.max(bx1,p.x+r);by1=Math.max(by1,p.y+r);bz1=Math.max(bz1,p.z+r)}
 for(let pass=0;pass<14;pass++){
  if(I.length/3-idx0.length/3>maxT)break;
  const nt=I.length/3,mids=new Map();let split=false;
  // Phase A: nur Dreiecke in der Nähe eines Stempels entscheiden, welche Kanten geteilt werden
  for(let t=0;t<nt;t++){const a=I[3*t],b=I[3*t+1],c=I[3*t+2];
   const ax=P[3*a],ay=P[3*a+1],az=P[3*a+2],bx=P[3*b],by=P[3*b+1],bz=P[3*b+2],cx=P[3*c],cy=P[3*c+1],cz=P[3*c+2];
   const mx=(ax+bx+cx)/3,my=(ay+by+cy)/3,mz=(az+bz+cz)/3,e=Math.sqrt(Math.max((ax-mx)**2+(ay-my)**2+(az-mz)**2,(bx-mx)**2+(by-my)**2+(bz-mz)**2,(cx-mx)**2+(cy-my)**2+(cz-mz)**2));
   if(mx<bx0-e||mx>bx1+e||my<by0-e||my>by1+e||mz<bz0-e||mz>bz1+e)continue;
   const Lm=near(mx,my,mz,e);if(Lm===Infinity)continue;const L2=Lm*Lm;
   for(const [p,q] of [[a,b],[b,c],[c,a]]){const k=p<q?p*4194304+q:q*4194304+p;if(mids.has(k)&&mids.get(k)>=0)continue;
    const l2=(P[3*p]-P[3*q])**2+(P[3*p+1]-P[3*q+1])**2+(P[3*p+2]-P[3*q+2])**2;if(l2<=L2){if(!mids.has(k))mids.set(k,-1);continue}
    const m=P.length/3;P.push((P[3*p]+P[3*q])/2,(P[3*p+1]+P[3*q+1])/2,(P[3*p+2]+P[3*q+2])/2);mids.set(k,m);split=true}}
  if(!split)break;
  // Phase B: alle Dreiecke konsistent aufteilen
  const out=[],op=[],gm=(p,q)=>{const v=mids.get(p<q?p*4194304+q:q*4194304+p);return v===undefined?-1:v};
  for(let t=0;t<I.length;t+=3){
   const v=[I[t],I[t+1],I[t+2]],m=[gm(v[0],v[1]),gm(v[1],v[2]),gm(v[2],v[0])],cnt=(m[0]>=0)+(m[1]>=0)+(m[2]>=0),pp=PA[t/3];
   if(!cnt){out.push(v[0],v[1],v[2]);op.push(pp);continue}
   if(cnt===3){out.push(v[0],m[0],m[2],m[0],v[1],m[1],m[2],m[1],v[2],m[0],m[1],m[2]);op.push(pp,pp,pp,pp);continue}
   if(cnt===1){const k=m[0]>=0?0:m[1]>=0?1:2;const a=v[k],b=v[(k+1)%3],c=v[(k+2)%3];out.push(a,m[k],c,m[k],b,c);op.push(pp,pp);continue}
   const k=m[0]<0?0:m[1]<0?1:2;const a=v[(k+1)%3],b=v[(k+2)%3],c=v[k],m1=m[(k+1)%3],m2=m[(k+2)%3];out.push(m1,b,m2,a,m1,m2,a,m2,c);op.push(pp,pp,pp)}
  I=new Uint32Array(out);PA=Uint32Array.from(op)}
 return {pos:new Float32Array(P),idx:I,par:PA};
}
function stampSites(){
 return (S.stamps||[]).map(st=>{const R=st.size/2,ex=st.t==='scratch'?st.width:0;
  const L=['dent','bump','crush','press','fold','kink'].includes(st.t)?R/(18+(st.wild||0)/4):st.t==='knurl'?st.pitch/4:st.t==='scratch'?Math.max(.25,st.width/3):st.t==='emboss'?R/22:st.t==='rust'?R/26:st.t==='press'?R/16:R/12;
  const org=['dent','bump','crush','press','fold','kink'].includes(st.t);
  if(st.t==='drip'){const rn=st.run??25;return {x:st.p[0],y:st.p[1]-rn*.4,z:st.p[2],r:R*1.9+rn*.65,L:Math.max(R/16,base0.D/1200,.25)}}
  return {x:st.p[0],y:st.p[1],z:st.p[2],r:R*(org?2.25:1.25)+ex,L:Math.max(L,base0.D/1200,.2)}});
}
let meshSites=[],meshSp='',fineOn=false;
function fineL(P,I){let A=0;for(let t=0;t<I.length;t+=3){const a=3*I[t],b=3*I[t+1],c=3*I[t+2];const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];A+=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)/2}return Math.max(.45,Math.sqrt(4*A/(1.732*650000)))}
function ensureMesh(){
 if(!base0)return;const f=S.fx.spikes,on=f.on&&f.len>0,ss=detailSites(),spk=on?'sp|'+siteKey():'';
 const keys=ss.map(q=>[q.x,q.y,q.z,q.r,q.L].map(v=>v.toFixed(2)).join(',')),want=spk+'|'+keys.join(';');if(want===meshKey)return;
 if(!on&&!ss.length){setBase(base0);meshKey=want;meshSites=[];meshSp='';return}
 // nur neue Stempel dazugekommen → bestehendes Netz lokal weiter verfeinern
 if(spk===meshSp&&meshSites.length&&keys.length>meshSites.length&&meshSites.every((k,i)=>k===keys[i])&&base!==base0){
  const add=ss.slice(meshSites.length);let rad=1;add.forEach(q=>rad=Math.max(rad,q.r));
  const r=subdivideLocal(base.pos,base.idx,base.par,add,rad,1,1200000);setBase({pos:r.pos,idx:r.idx,par:r.par,H:base0.H,D:base0.D,R:base0.R});
  meshKey=want;meshSites=keys;return}
 let sites=[],rad=1;
 if(on){const sp=spikeSites(),rb=f.width/100*base0.D*.25,L=Math.max(rb/(sp.length>150?6:8),base0.D/700);sp.forEach(p=>sites.push({x:p.x,y:p.y,z:p.z,r:rb*1.15,L}));rad=Math.max(rad,rb*1.15)}
 ss.forEach(q=>{sites.push(q);rad=Math.max(rad,q.r)});
 const r=subdivideLocal(base0.pos,base0.idx,base0.par,sites,rad,1,1500000);
 setBase({pos:r.pos,idx:r.idx,par:r.par,H:base0.H,D:base0.D,R:base0.R});
 meshKey=want;meshSites=keys;meshSp=spk;
}
async function rebuild(fit){
 busy(L('Netz wird verfeinert …','Refining mesh …'));await tick();
 try{
  const o=orient(M.raw,(M.zUp?1:0)+S.flip);
  geoO.dispose();geoO=new THREE.BufferGeometry();geoO.setAttribute('position',new THREE.BufferAttribute(o.pos,3));geoO.setIndex(new THREE.BufferAttribute(M.idx,1));geoO.computeVertexNormals();
  meshO.geometry=meshG.geometry=geoO;ghostLine.geometry.dispose();ghostLine.geometry=new THREE.EdgesGeometry(geoO,25);
  const sd=subdivide(o.pos,M.idx,fineOn?Math.min(o.D/RES[S.res],fineL(o.pos,M.idx)):o.D/RES[S.res],fineOn?2400000:1500000);
  base0={pos:sd.pos,idx:sd.idx,par:sd.par,nrm:normals(sd.pos,sd.idx),H:o.H,D:o.D,R:o.R,id:Math.random()};origAdj=null;
  meshKey='';meshSites=[];meshSp='';siteC.k='';setBase(base0);
  const zmax=Math.max(1,Math.round(o.H/2));
  S.zb=Math.min(S.zb,zmax);S.zt=Math.min(S.zt,zmax);
  if(fit)fitScene(o.H,o.D);
  $('#drop').style.display='none';
  deform();syncView();
 }catch(e){console.error(e);toast(L('Das Netz konnte nicht aufbereitet werden.','The mesh could not be prepared.'))}
 unbusy();
}
let spC={k1:'',k2:'',lists:null,D:null},siteC={k:'',sites:null};
function siteKey(){const f=S.fx.spikes;return [f.count,f.width,S.seed,S.zb,S.zt,base0?base0.id:0,protVer,S.prot.cyl,S.prot.dia,S.prot.depth,S.prot.from].join('|')}
function spikeSites(){
 const k=siteKey();if(siteC.k===k)return siteC.sites;
 const f=S.fx.spikes,P=base0.pos,I=base0.idx,N=base0.nrm,D=base0.D,H=base0.H,rb=f.width/100*D*.25,nt=I.length/3,cum=new Float64Array(nt);let tot=0;
 for(let t=0;t<nt;t++){const a=3*I[3*t],b=3*I[3*t+1],c=3*I[3*t+2];
  const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];
  tot+=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx);cum[t]=tot}
 const r=rng(S.seed*7+13),sites=[],fade=Math.max(1,H*.025),minD=rb*1.9,full=f.count>=600,target=full?1e9:f.count;
 const sg=new Map(),sk=(x,y,z)=>Math.floor(x/minD)+','+Math.floor(y/minD)+','+Math.floor(z/minD);
 const close=(x,y,z)=>{const gx=Math.floor(x/minD),gy=Math.floor(y/minD),gz=Math.floor(z/minD);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){const g=sg.get((gx+a)+','+(gy+b)+','+(gz+c));if(g)for(const p of g)if((p.x-x)**2+(p.y-y)**2+(p.z-z)**2<minD*minD)return true}return false};
 for(let tries=0,miss=0;sites.length<target&&tries<Math.max(f.count*60,4000)*(full?20:1)&&miss<(full?4000:1e9);tries++){
  const q=r()*tot;let lo=0,hi=nt-1;while(lo<hi){const m=(lo+hi)>>1;if(cum[m]<q)lo=m+1;else hi=m}
  let u=r(),v=r();if(u+v>1){u=1-u;v=1-v}
  const a=I[3*lo],b=I[3*lo+1],c=I[3*lo+2],sx=P[3*a]+u*(P[3*b]-P[3*a])+v*(P[3*c]-P[3*a]),sy=P[3*a+1]+u*(P[3*b+1]-P[3*a+1])+v*(P[3*c+1]-P[3*a+1]),sz=P[3*a+2]+u*(P[3*b+2]-P[3*a+2])+v*(P[3*c+2]-P[3*a+2]);
  const ra=r()*6.2832,rn=r();
  if(zoneW(sy,H,S.zb,S.zt,fade)<.6)continue;
  if(PF&&PF[base0.par[lo]])continue;
  if(cylOn()){const [y0,y1]=cylRange();if(sy>y0-rb&&sy<y1+rb&&Math.hypot(sx,sz)<S.prot.dia/2+rb*1.5)continue}
  if(close(sx,sy,sz)){miss++;continue}miss=0;
  let nx=N[3*a]+N[3*b]+N[3*c],ny=N[3*a+1]+N[3*b+1]+N[3*c+1],nz=N[3*a+2]+N[3*b+2]+N[3*c+2];const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
  let e1x=-nz,e1y=0,e1z=nx;let l1=Math.hypot(e1x,e1z);if(l1<.2){e1x=1;e1y=0;e1z=0;l1=1}e1x/=l1;e1z/=l1;
  const e2x=ny*e1z-nz*e1y,e2y=nz*e1x-nx*e1z,e2z=nx*e1y-ny*e1x;
  {const k=sk(sx,sy,sz);(sg.get(k)||sg.set(k,[]).get(k)).push({x:sx,y:sy,z:sz})}
  sites.push({x:sx,y:sy,z:sz,nx,ny,nz,rnd:rn,tx:Math.cos(ra)*e1x+Math.sin(ra)*e2x,ty:Math.cos(ra)*e1y+Math.sin(ra)*e2y,tz:Math.cos(ra)*e1z+Math.sin(ra)*e2z})}
 siteC={k,sites};return sites;
}
function spikeField(){
 const f=S.fx.spikes;if(!f.on||!f.len||!base||!base0)return null;
 const P=base.pos,n=P.length/3,D=base0.D,rb=f.width/100*D*.25,L=f.len/100*D*.4;
 const k1=siteKey()+'|'+n,k2=k1+'|'+[f.len,f.round,f.vary,f.curve,f.cmode].join('|');
 if(spC.k2===k2)return spC.D;
 const sites=spikeSites();
 if(spC.k1!==k1){
  const cs=Math.max(rb,1e-3),grid=new Map(),ck=(a,b,c)=>a+','+b+','+c;
  for(let i=0;i<n;i++){const k=ck(Math.floor(P[3*i]/cs),Math.floor(P[3*i+1]/cs),Math.floor(P[3*i+2]/cs));let g=grid.get(k);if(!g){g=[];grid.set(k,g)}g.push(i)}
  spC.lists=sites.map(p=>{const vs=[],ts=[],gx=Math.floor(p.x/cs),gy=Math.floor(p.y/cs),gz=Math.floor(p.z/cs);
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){const g=grid.get(ck(gx+a,gy+b,gz+c));if(!g)continue;
    for(const i of g){const d=Math.hypot(P[3*i]-p.x,P[3*i+1]-p.y,P[3*i+2]-p.z);if(d<rb){vs.push(i);ts.push(d/rb)}}}
   return {vs,ts}});
  spC.k1=k1;
 }
 const Dsp=new Float32Array(P.length),cv=Math.abs(f.curve)/100,rnd=f.cmode===2,dn=f.cmode===1;
 sites.forEach((p,j)=>{const Lj=L*(1-f.vary/100*.85*p.rnd),{vs,ts}=spC.lists[j];
  // Kegel mit Kugelkappe: Radius rho, tangential angesetzt
  const rt=Math.min(Math.max(f.round/100*rb*.55,Math.min(.45,rb*.5)),Lj*.9),hc=Lj-rt,sl=hc/Math.max(1e-6,rb-rt);
  const cx=rnd?p.tx:0,cy=rnd?p.ty:dn?-1:1,cz=rnd?p.tz:0;
  for(let k=0;k<vs.length;k++){const t=ts[k],r=t*rb;let h=r<rt?hc+Math.sqrt(Math.max(0,rt*rt-r*r)):sl*(rb-r);h=Math.max(0,h)*sm01((1-t)/.3);
   const pr=Lj>0?h/Lj:0,c=cv*Lj*pr*pr*.6,q=3*vs[k];
   Dsp[q]+=p.nx*h+cx*c;Dsp[q+1]+=p.ny*h+cy*c;Dsp[q+2]+=p.nz*h+cz*c}});
 spC.k2=k2;spC.D=Dsp;return Dsp;
}
function buildCrease(P,I,cosT){
 const n=P.length/3,nt=I.length/3,fN=new Float32Array(I.length);
 for(let t=0;t<nt;t++){const a=3*I[3*t],b=3*I[3*t+1],c=3*I[3*t+2];
  const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];
  let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z)||1;fN[3*t]=x/l;fN[3*t+1]=y/l;fN[3*t+2]=z/l}
 const deg=new Uint32Array(n+1);for(let i=0;i<I.length;i++)deg[I[i]]++;
 const off=new Uint32Array(n+1);for(let i=0;i<n;i++)off[i+1]=off[i]+deg[i];
 const cur=off.slice(0,n),inc=new Uint32Array(I.length);for(let i=0;i<I.length;i++)inc[cur[I[i]]++]=i;
 const corner=new Uint32Array(I.length),src=[];
 for(let v=0;v<n;v++){const g=[];
  for(let j=off[v];j<off[v+1];j++){const c=inc[j],t=(c/3)|0,nx=fN[3*t],ny=fN[3*t+1],nz=fN[3*t+2];let id=-1;
   for(const q of g)if(q[0]*nx+q[1]*ny+q[2]*nz>cosT){id=q[3];break}
   if(id<0){id=src.length;src.push(v);g.push([nx,ny,nz,id])}corner[c]=id}}
 const em=new Map(),pr=[];
 for(let t=0;t<nt;t++)for(let e=0;e<3;e++){const a=I[3*t+e],b=I[3*t+(e+1)%3];const o=em.get(b*4194304+a);if(o!==undefined){pr.push(o,t);em.delete(b*4194304+a)}else em.set(a*4194304+b,t)}
 return {corner,src:Uint32Array.from(src),fN,pairs:Uint32Array.from(pr)};
}
function foldScan(out){
 const {pairs,fN}=base.cr,I=base.idx,nt=I.length/3,tn=new Float32Array(I.length),verts=[];let count=0;
 for(let t=0;t<I.length;t+=3){const a=3*I[t],b=3*I[t+1],c=3*I[t+2];
  const ux=out[b]-out[a],uy=out[b+1]-out[a+1],uz=out[b+2]-out[a+2],vx=out[c]-out[a],vy=out[c+1]-out[a+1],vz=out[c+2]-out[a+2];
  const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=Math.hypot(x,y,z)||1;tn[t]=x/l;tn[t+1]=y/l;tn[t+2]=z/l}
 for(let p=0;p<pairs.length;p+=2){const a=3*pairs[p],b=3*pairs[p+1],d=tn[a]*tn[b]+tn[a+1]*tn[b+1]+tn[a+2]*tn[b+2];
  if(d<-.8&&d<fN[a]*fN[b]+fN[a+1]*fN[b+1]+fN[a+2]*fN[b+2]-1){let q=I[b];if(q===I[a]||q===I[a+1]||q===I[a+2])q=I[b+1];if(q===I[a]||q===I[a+1]||q===I[a+2])q=I[b+2];
   const pa=3*I[a],pq=3*q;if((out[pq]-out[pa])*tn[a]+(out[pq+1]-out[pa+1])*tn[a+1]+(out[pq+2]-out[pa+2])*tn[a+2]>0){count++;verts.push(I[a],I[a+1],I[a+2],q)}}}
 return {count,verts};
}
function repairFolds(out,Pb){
 let r=foldScan(out);const before=r.count;if(!before)return {before:0,after:0};
 const n=Pb.length/3;if(!base.adj)base.adj=buildAdj(n,base.idx);const {off,nb}=base.adj,H=base.H,fade=Math.max(1,H*.025);
 const budget=Math.max(1500,Math.round(n*.04)),mark=new Uint8Array(n),list=[];
 const add=vs=>{for(const v of vs)if(!mark[v]&&list.length<budget){mark[v]=1;list.push(v)}};
 const ring=k=>{for(let j=0;j<k;j++){const cur=list.slice();for(const v of cur){if(list.length>=budget)return;for(let e=off[v];e<off[v+1];e++){const u=nb[e];if(!mark[u]&&list.length<budget){mark[u]=1;list.push(u)}}}}};
 add(r.verts);ring(2);let best=r.count,bestOut=out.slice();
 for(let round=0;round<6&&r.count;round++){
  for(let it=0;it<4;it++)for(const v of list){const k=off[v+1]-off[v];if(!k)continue;const WPr=wpC.w,w=zoneW(Pb[3*v+1],H,S.zb,S.zt,fade)*(WPr?WPr[v]:1);if(!w)continue;
   let dx=0,dy=0,dz=0;for(let e=off[v];e<off[v+1];e++){const q=3*nb[e];dx+=out[q]-Pb[q];dy+=out[q+1]-Pb[q+1];dz+=out[q+2]-Pb[q+2]}
   const q=3*v,f=.6*w;out[q]+=f*(Pb[q]+dx/k-out[q]);out[q+1]+=f*(Pb[q+1]+dy/k-out[q+1]);out[q+2]+=f*(Pb[q+2]+dz/k-out[q+2])}
  r=foldScan(out);if(r.count<best){best=r.count;bestOut=out.slice()}add(r.verts);ring(1)}
 if(r.count>best){out.set(bestOut);r.count=best}
 return {before,after:r.count};
}
let fixInfo={before:0,after:0},autoFix=true,quick=false;
function updateColors(){
 if(!base||!geoV.attributes.color)return;const C=geoV.attributes.color.array,src=base.cr.src,W=protWeights(),show=sel==='protect'&&W;
 for(let i=0;i<src.length;i++){const w=show?W[src[i]]:1;C[3*i]=.45+.55*w;C[3*i+1]=.88+.12*w;C[3*i+2]=.83+.17*w}
 geoV.attributes.color.needsUpdate=true;
}
function updateDisplay(out,fast){
 const {corner,src,fN,pairs}=base.cr,tn=new Float32Array(base.idx.length);let flips=0;const P=geoV.attributes.position.array,Nm=geoV.attributes.normal.array,I=base.idx,soft=S.fx.smooth.on&&S.fx.smooth.amount>0;
 for(let i=0;i<src.length;i++){const q=3*src[i];P[3*i]=out[q];P[3*i+1]=out[q+1];P[3*i+2]=out[q+2]}
 const acc=soft?new Float32Array(out.length):Nm;acc.fill(0);
 for(let t=0;t<I.length;t+=3){const a=3*I[t],b=3*I[t+1],c=3*I[t+2];
  const ux=out[b]-out[a],uy=out[b+1]-out[a+1],uz=out[b+2]-out[a+2],vx=out[c]-out[a],vy=out[c+1]-out[a+1],vz=out[c+2]-out[a+2];
  const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
  {const l=Math.hypot(x,y,z)||1;tn[t]=x/l;tn[t+1]=y/l;tn[t+2]=z/l}
  for(let k=0;k<3;k++){const d=3*(soft?I[t+k]:corner[t+k]);acc[d]+=x;acc[d+1]+=y;acc[d+2]+=z}}
 if(soft)for(let i=0;i<src.length;i++){const q=3*src[i];Nm[3*i]=acc[q];Nm[3*i+1]=acc[q+1];Nm[3*i+2]=acc[q+2]}
 for(let i=0;i<Nm.length;i+=3){const l=Math.hypot(Nm[i],Nm[i+1],Nm[i+2])||1;Nm[i]/=l;Nm[i+1]/=l;Nm[i+2]/=l}
 geoV.attributes.position.needsUpdate=true;geoV.attributes.normal.needsUpdate=true;geoV.computeBoundingSphere();
 if(!fast) for(let p=0;p<pairs.length;p+=2){const a=3*pairs[p],b=3*pairs[p+1],d=tn[a]*tn[b]+tn[a+1]*tn[b+1]+tn[a+2]*tn[b+2];if(d<-.8&&d<fN[a]*fN[b]+fN[a+1]*fN[b+1]+fN[a+2]*fN[b+2]-1){let q=I[b];if(q===I[a]||q===I[a+1]||q===I[a+2])q=I[b+1];if(q===I[a]||q===I[a+1]||q===I[a+2])q=I[b+2];const pa=3*I[a],pq=3*q;if((out[pq]-out[pa])*tn[a]+(out[pq+1]-out[pa+1])*tn[a+1]+(out[pq+2]-out[pa+2])*tn[a+2]>0)flips++}}
 if(fast){geoV.attributes.position.needsUpdate=true;geoV.attributes.normal.needsUpdate=true;geoV.computeBoundingSphere();return}
 const wn=$('#warn');if(flips>=5&&!(autoFix&&quick)){wn.textContent=L(`Hinweis: ${flips.toLocaleString(LOC())} Stellen überschneiden sich. Beim Export werden sie automatisch zu einer geschlossenen, druckbaren Form verschmolzen.`,`Note: ${flips.toLocaleString(LOC())} spots intersect. On export they are merged automatically into one closed, printable shape.`);wn.style.display='block'}else wn.style.display='none';
 const fx=$('#fixinfo');if(fx&&!quick)fx.textContent=autoFix&&fixInfo.before?L(`${(fixInfo.before-Math.min(fixInfo.before,flips)).toLocaleString(LOC())} Faltstellen automatisch geglättet`,`${(fixInfo.before-Math.min(fixInfo.before,flips)).toLocaleString(LOC())} folds smoothed automatically`):'';
}
function smoothed(){
 const amt=S.fx.smooth.on?S.fx.smooth.amount|0:0, key=amt+'|'+S.zb+'|'+S.zt+'|'+base.pos.length+'|'+wpC.k;protWeights();
 if(sm.key===key)return sm.pos;
 if(!amt){sm={key,pos:base.pos};return base.pos}
 if(!base.adj)base.adj=buildAdj(base.pos.length/3,base.idx);
 const {off,nb}=base.adj,n=base.pos.length/3,H=base.H,fade=Math.max(1,H*.025),w=new Float32Array(n);
 const wpS=protWeights();for(let i=0;i<n;i++)w[i]=zoneW(base.pos[3*i+1],H,S.zb,S.zt,fade)*(wpS?wpS[i]:1);
 let A=base.pos.slice(),B=new Float32Array(A.length);
 for(let it=0;it<amt;it++)for(const lam of [.5,-.53]){
  for(let i=0;i<n;i++){const o0=off[i],o1=off[i+1],k=o1-o0,f=lam*w[i];
   if(!k||!f){B[3*i]=A[3*i];B[3*i+1]=A[3*i+1];B[3*i+2]=A[3*i+2];continue}
   let cx=0,cy=0,cz=0;for(let j=o0;j<o1;j++){const q=3*nb[j];cx+=A[q];cy+=A[q+1];cz+=A[q+2]}
   B[3*i]=A[3*i]+f*(cx/k-A[3*i]);B[3*i+1]=A[3*i+1]+f*(cy/k-A[3*i+1]);B[3*i+2]=A[3*i+2]+f*(cz/k-A[3*i+2])}
  [A,B]=[B,A]}
 sm={key,pos:A};return A;
}
function deform(){
 if(!base)return;ensureMesh();
 const P=smoothed(),N=base.nrm,out=geoD.attributes.position.array,f=S.fx,{H,D,R}=base;
 const zb=Math.min(S.zb,H*.45),zt=Math.min(S.zt,H*.45),Lr=Math.max(1e-3,H-zb-zt),fade=Math.max(1,H*.025);
 const spD=spikeField(),sa=f.stretch.on?f.stretch.amount/100:0,sc=f.stretch.on?f.stretch.counter/100*.8:0,sdx=Math.cos(f.stretch.dir*Math.PI/180),sdz=Math.sin(f.stretch.dir*Math.PI/180),nSh=f.noise.sharp/100;
 const nOn=f.noise.on&&f.noise.amp>0,nF=1/(Math.max(.05,f.noise.size/100)*D*.5),nA=f.noise.amp/100*.1/nF,oct=f.noise.detail|0,fadeN=Math.max(fade,nA*1.6);
 const tw=f.twist.on?f.twist.angle*Math.PI/180:0;
 const tp=f.taper.on?-f.taper.taper/100:0,bu=f.taper.on?f.taper.bulge/100:0,bp=f.taper.pos/100;
 const ml=f.melt.on?f.melt.amount/100:0,mF=1/Math.max(1e-3,R*.5);
 const wv=f.wave.on?f.wave.amp/100*Math.max(R,H*.15)*.45:0,wf=f.wave.freq,wd=SR.wd;
 const le=f.lean.on?Math.tan(f.lean.angle*Math.PI/180):0,ld=f.lean.dir*Math.PI/180;
 const bd=f.bend.on?f.bend.amount*Math.PI/180:0,bx=Math.cos(f.bend.dir*Math.PI/180),bz=Math.sin(f.bend.dir*Math.PI/180);
 const LrB=Lr*(1-.35*ml),Rb=bd?LrB/bd:0;
 let mn=[1e30,1e30,1e30],mx=[-1e30,-1e30,-1e30];
 for(let i=0,n=P.length;i<n;i+=3){
  let x=P[i],y=P[i+1],z=P[i+2];
  const w=zoneW(y,H,zb,zt,fade), te=Math.min(1,Math.max(0,(y-zb)/Lr));
  if(nOn){const wn=zoneW(y,H,zb,zt,fadeN);if(wn>0){const a=nA*wn,qx=x*nF,qy=y*nF,qz=z*nF;
   let dx=fbm(qx+SR.ox,qy+SR.oy,qz+SR.oz,oct),dy=fbm(qx+SR.oy+31.7,qy+SR.oz+17.3,qz+SR.ox+5.9,oct),dz=fbm(qx+SR.oz+71.1,qy+SR.ox+43.9,qz+SR.oy+29.3,oct);
   if(nSh){dx+=nSh*((.5-Math.abs(dx))*2-dx);dy+=nSh*((.5-Math.abs(dy))*2-dy);dz+=nSh*((.5-Math.abs(dz))*2-dz)}
   x+=a*dx;y+=a*dy;z+=a*dz}}
  if(spD&&w>0){x+=spD[i]*w;y+=spD[i+1]*w;z+=spD[i+2]*w}
  if(sa||sc){const ws=zoneW(P[i+1],H,zb,zt,Math.max(fade,H*.15)),u=x*sdx+z*sdz,v=-x*sdz+z*sdx,k=sc*(te-.5)*2,fu=1+ws*(sa+k),fv=1-ws*k*.8;const nu=u*Math.max(.05,fu),nv=v*Math.max(.05,fv);x=nu*sdx-nv*sdz;z=nu*sdz+nv*sdx}
  if(tp||bu){const b=Math.exp(-(((te-bp)/.3)**2));const s=Math.max(.05,1+w*(-tp*te+bu*b));x*=s;z*=s}
  if(ml){const sp=1+ml*.7*(1-te)**3*w;x*=sp;z*=sp;
   const dr=Math.max(0,noise3(x*mF+SR.ox,z*mF+SR.oz,SR.oy))*ml*.12*H*te*w;
   y-=ml*.35*te*Lr+dr}
  if(wv&&w>0){const a=wv*w*Math.sin(6.283*wf*te+SR.ph1),b=wv*.6*w*Math.sin(6.283*wf*.73*te+SR.ph2);
   x+=a*Math.cos(wd)-b*Math.sin(wd);z+=a*Math.sin(wd)+b*Math.cos(wd)}
  if(tw){const a=tw*te,c=Math.cos(a),s=Math.sin(a),nx=x*c-z*s;z=x*s+z*c;x=nx}
  if(le){const sh=le*te*Lr;x+=sh*Math.cos(ld);z+=sh*Math.sin(ld)}
  if(bd){const u=x*bx+z*bz,px=x-u*bx,pz=z-u*bz,s=Math.min(LrB,Math.max(0,y-zb)),ex=(y-zb)-s,th=s/Rb,r=Rb-u;
   const nu=Rb-r*Math.cos(th)+ex*Math.sin(th);y=zb+r*Math.sin(th)+ex*Math.cos(th);x=px+nu*bx;z=pz+nu*bz}
  if(zb>0&&y<0)y=0;
  out[i]=x;out[i+1]=y;out[i+2]=z;
  if(x<mn[0])mn[0]=x;if(x>mx[0])mx[0]=x;if(y<mn[1])mn[1]=y;if(y>mx[1])mx[1]=y;if(z<mn[2])mn[2]=z;if(z>mx[2])mx[2]=z;
 }
 if(!OUT0||OUT0.length!==out.length)OUT0=new Float32Array(out.length);OUT0.set(out);N0=normals(OUT0,base.idx);OUTK=base.id;
 finishStamps(true);
}
let OUT0=null,N0=null,OUTK=null,bvhStale=true,tmpSt=null,pv3d=false,overCv=false,pvPend=false;
function applyStamps(out,back=true){
 const list=(S.stamps||[]).concat(tmpSt?[tmpSt]:[]);if(!list.length)return;const B=base.pos,H=base.H,zb=Math.min(S.zb,H*.45),zt=Math.min(S.zt,H*.45),fade=Math.max(1,H*.025);
 for(const st of list){const sc=stampScalars(st);if(!sc)continue;const {vs,fs,os}=sc,dep=isThru(st)?1:st.depth;
  for(let k=0;k<vs.length;k++){const i=vs[k],q=3*i,w=zoneW(B[q+1],H,zb,zt,fade);if(!w)continue;const m=fs[k]*dep*w;out[q]+=N0[q]*m;out[q+1]+=N0[q+1]*m;out[q+2]+=N0[q+2]*m;if(os){out[q]+=os[3*k]*w;out[q+1]+=os[3*k+1]*w;out[q+2]+=os[3*k+2]*w}}
  const bv=sc.bv;if(bv)for(let k=0;k<bv.length;k+=4){const q=3*bv[k],w=zoneW(B[q+1],H,zb,zt,fade)*dep;if(!w)continue;out[q]+=bv[k+1]*w;out[q+1]+=bv[k+2]*w;out[q+2]+=bv[k+3]*w}}
 // Blech-Verhalten: Innenwand nach der Gesamtdelle aller Stempel nachschieben (Restwand ≥ 1,2 mm senkrecht zur Wand)
 const PU=new Map(),NB=base.nrm;
 if(back)for(const st of list){const sc=stampScalars(st);if(!sc||!sc.bk)continue;const {b,front,hc}=sc.bk,[nx,ny,nz]=st.n;
  for(let k=0;k<b.length;k+=5){const i=b[k],q0=3*i,h=b[k+3],cs2=Math.max(.3,b[k+4]),gx=Math.floor(b[k+1]/hc),gy=Math.floor(b[k+2]/hc);
   let hf=Infinity,bj=-1,bd=12.25;
   for(let a=-2;a<=2;a++)for(let c2=-2;c2<=2;c2++){const o=front.get((gx+a)+','+(gy+c2));if(!o)continue;
    for(let t=0;t<o.length;t+=2){const q=3*o[t];if(NB[q]*NB[q0]+NB[q+1]*NB[q0+1]+NB[q+2]*NB[q0+2]>-.3)continue;const d=(out[q]-OUT0[q])*nx+(out[q+1]-OUT0[q+1])*ny+(out[q+2]-OUT0[q+2])*nz,v=o[t+1]+Math.min(0,d);if(a>=-1&&a<=1&&c2>=-1&&c2<=1&&v<hf)hf=v;
     const dd=(B[q]-B[q0])**2+(B[q+1]-B[q0+1])**2+(B[q+2]-B[q0+2])**2;if(dd<bd){bd=dd;bj=o[t]}}}
   let vx=0,vy=0,vz=0;
   if(bj>=0){const q=3*bj;vx=out[q]-OUT0[q];vy=out[q+1]-OUT0[q+1];vz=out[q+2]-OUT0[q+2]}   // dünne Wand: wie die Außenwand mitbewegen
   else{if(hf===Infinity||hf-h>8+Math.abs(st.depth))continue;const push=h-(hf-1.3/cs2);if(push<=0)continue;vx=-nx*push;vy=-ny*push;vz=-nz*push}
   const m2=vx*vx+vy*vy+vz*vz;if(m2<1e-6)continue;const pr=PU.get(i);if(!pr||m2>pr[0])PU.set(i,[m2,vx,vy,vz])}}
 for(const [i,[m2,vx,vy,vz]] of PU){const q=3*i,w=zoneW(B[q+1],H,zb,zt,fade);if(!w)continue;out[q]+=vx*w;out[q+1]+=vy*w;out[q+2]+=vz*w}
}
let backT=0;function finishStamps(full,back){if(back===undefined)back=full||!(S.stamps||[]).length;if(!back){clearTimeout(backT);backT=setTimeout(()=>finishStamps(false,true),350)}
 if(!base||!OUT0||OUTK!==base.id||OUT0.length!==geoD.attributes.position.array.length){req();return}
 const t0=performance.now(),out=geoD.attributes.position.array;out.set(OUT0);applyTex(out);applyStamps(out,back);
 const WP=protWeights();
 if(WP){const B0=base.pos,cy=cylOn(),R=S.prot.dia/2,[cy0,cy1]=cy?cylRange():[0,0];
  for(let i=0,v=0;i<out.length;i+=3,v++){const w=WP[v];if(w<1){out[i]=B0[i]+(out[i]-B0[i])*w;out[i+1]=B0[i+1]+(out[i+1]-B0[i+1])*w;out[i+2]=B0[i+2]+(out[i+2]-B0[i+2])*w}
   if(cy&&w>0){const y=out[i+1];if(y>cy0&&y<cy1){const r=Math.hypot(out[i],out[i+2]);if(r<R){let ux=out[i],uz=out[i+2],l=r;if(l<1e-6){ux=B0[i];uz=B0[i+2];l=Math.hypot(ux,uz)||1}out[i]=ux/l*R;out[i+2]=uz/l*R}}}}}
 if(S.zb>0)for(let i=1;i<out.length;i+=3)if(out[i]<0)out[i]=0;
 const mn=[1e30,1e30,1e30],mx=[-1e30,-1e30,-1e30];
 for(let i=0;i<out.length;i+=3){const x=out[i],y=out[i+1],z=out[i+2];if(x<mn[0])mn[0]=x;if(x>mx[0])mx[0]=x;if(y<mn[1])mn[1]=y;if(y>mx[1])mx[1]=y;if(z<mn[2])mn[2]=z;if(z>mx[2])mx[2]=z}
 if(full)fixInfo=autoFix&&!quick?repairFolds(out,smoothed()):{before:0,after:0};
 {const hs=(S.stamps||[]).concat(tmpSt?[tmpSt]:[]).filter(isThru);if(hs.length||cutOn)computeCut(out,hs)}
 updateDisplay(out,!full);updateColors();updateRuler(mn,mx);bvhStale=true;
 LM={w:mx[0]-mn[0],d:mx[2]-mn[2],h:mx[1]-mn[1]};showMeas();window.__dt=performance.now()-t0;
}
let LM=null;function showMeas(){if(!LM||!base){$('#meas').textContent='–';return}$('#meas').innerHTML=`${L('B','W')} ${fmtL(LM.w)} × ${L('T','D')} ${fmtL(LM.d)} × H ${fmtL(LM.h)}<small>${(base.idx.length/3).toLocaleString(LOC())} ${L('Dreiecke','triangles')}</small>`}
function req(){if(!dirty){dirty=true;requestAnimationFrame(()=>{dirty=false;deform()})}}

/* ---------- Laden ---------- */
function collect(g){
 g.updateMatrixWorld(true);const arrs=[];let len=0;
 g.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.attributes.position){let geo=o.geometry.clone();geo.applyMatrix4(o.matrixWorld);if(geo.index)geo=geo.toNonIndexed();const a=geo.attributes.position.array;arrs.push(a);len+=a.length}});
 const out=new Float32Array(len);let p=0;for(const a of arrs){out.set(a,p);p+=a.length}return out;
}
async function openFile(file){
 const ext=(file.name.split('.').pop()||'').toLowerCase();
 if(!['stl','obj','3mf'].includes(ext)){toast(L('Bitte eine STL-, OBJ- oder 3MF-Datei wählen.','Please choose an STL, OBJ or 3MF file.'));return}
 busy(L('Datei wird gelesen …','Reading file …'));await tick();
 try{
  let soup,zUp=true;
  if(ext==='stl')soup=new STLLoader().parse(await file.arrayBuffer()).attributes.position.array;
  else if(ext==='obj'){soup=collect(new OBJLoader().parse(await file.text()));zUp=false}
  else{try{soup=collect(new ThreeMFLoader().parse(await file.arrayBuffer()))}catch(e){throw new Error('3mf')}}
  if(!soup||soup.length<9)throw new Error(ext==='3mf'?'3mf':'leer');
  busy(L('Netz wird vorbereitet …','Preparing mesh …'));await tick();
  const w=weld(soup);M={name:file.name.replace(/\.[^.]+$/,''),raw:w.pos,idx:w.idx,zUp};
  S.flip=0;showOrig=false;fineOn=false;const hadProt=loadProt();if((S.stamps||[]).length)fineOn=true;await rebuild(true);commit();renderTiles();renderDetail();if(hadProt)toast(L('Gespeicherter Schutz für diese Datei wiederhergestellt','Saved protection restored for this file'));
 }catch(e){console.error(e);unbusy();
  toast(e.message==='3mf'?L('Diese 3MF-Datei ließ sich nicht lesen. Tipp: in Bambu Studio als STL exportieren.','This 3MF file could not be read. Tip: export it as STL from your slicer.'):L('Die Datei konnte nicht gelesen werden.','The file could not be read.'))}
}
async function loadDemo(){
 busy(L('Beispiel wird erstellt …','Creating example …'));await tick();
 const g=new THREE.CylinderGeometry(30,38,130,6,1).toNonIndexed();
 const w=weld(g.attributes.position.array);M={name:L('Beispiel-Prisma','Example-prism'),raw:w.pos,idx:w.idx,zUp:false};
 S.flip=0;loadProt();await rebuild(true);
 if(!Object.values(S.fx).some(f=>f.on))applyPreset(PRESETS[0],true);
 commit();
}

/* ---------- Oberfläche ---------- */
const fmtV=(v,p)=>p.full&&+v>=p.max?L('voll','full'):p.u===' mm'?fmtL(+v):(+v).toLocaleString(LOC(),{maximumFractionDigits:1})+(p.u?(p.u==='%'?' %':p.u):'');
function protActive(){return S.zb>0||S.zt>0||S.prot.cyl||(PF&&PF.some(x=>x))}
function renderTiles(){
 $('#tiles').innerHTML=FX.map(f=>`<button class="tile${S.fx[f.id].on?' on':''}${sel===f.id?' sel':''}" data-id="${f.id}" aria-pressed="${sel===f.id}">${ICON[f.id]}<span>${tr(f.n)}</span><i class="lamp"></i></button>`).join('')+
  `<button class="tile tstamp${(S.stamps||[]).length?' on':''}${sel==='stamp'?' sel':''}" data-id="stamp" aria-pressed="${sel==='stamp'}">${ICON.stamp}<span>${L('Stempel','Stamps')}</span><i class="lamp"></i></button>`+
  `<button class="tile tprot${protActive()?' on':''}${sel==='protect'?' sel':''}" data-id="protect" aria-pressed="${sel==='protect'}">${ICON.protect}<span>${L('Schützen','Protect')}</span>${S.prot.locked?`<i class="tlock">${ICON.lockC}</i>`:'<i class="lamp"></i>'}</button>`;
 updateCylVis();if(base)updateColors();
}
const PP={tol:{l:'Toleranz',min:2,max:60,u:'°'},trans:{l:'Übergang',min:0,max:20,s:.5,u:' mm'},dia:{l:'Ø Bohrung',min:5,max:150,s:.5,u:' mm'},depth:{l:'Tiefe',min:2,max:260,s:1,u:' mm'}};
function protRow(k){const p=PP[k];return `<label class="row r2"><span>${tr(p.l)}</span><input type="range" min="${p.min}" max="${p.max}" step="${p.s||1}" value="${S.prot[k]}" data-pk="${k}"><em data-o="${k}">${fmtV(S.prot[k],p)}</em></label>`}
function zoneRow(k,l){const zmax=base0?Math.max(1,Math.round(base0.H/2)):60;return `<label class="row r2"><span>${l}</span><input type="range" min="0" max="${zmax}" step="0.5" value="${S[k]}" data-z="${k}"><em data-o="${k}">${fmtV(S[k],{u:' mm'})}</em></label>`}
function protInfo(){const n=PF?PF.reduce((a,b)=>a+b,0):0;return n?L(`${n.toLocaleString(LOC())} Originalflächen geschützt.`,`${n.toLocaleString(LOC())} original faces protected.`):L('Noch keine Fläche ausgewählt.','No surface selected yet.')}
function renderProtect(){

 const K=S.prot.locked;
 $('#detail').innerHTML=`<div class="dh"><b>${L('Schützen','Protect')}</b><button class="lockb${K?' on':''}" id="lockbtn" aria-pressed="${K}" title="${K?L('Schutz entsperren','Unlock protection'):L('Schutz sperren','Lock protection')}">${K?ICON.lockC:ICON.lockO}<span>${K?L('Gesperrt','Locked'):L('Sperren','Lock')}</span></button></div><p class="hint">${K?L('Gesperrt – zum Ändern das Schloss öffnen.','Locked – open the lock to make changes.'):L('Geschützte Bereiche bleiben exakt maßhaltig.','Protected areas keep their exact dimensions.')}</p><fieldset class="pf"${K?' disabled':''}>
 <div class="sub">${L('Höhe','Height')}</div>${zoneRow('zb',L('Unten','Bottom'))}${zoneRow('zt',L('Oben','Top'))}
 <div class="sub">${L('Zauberstab','Magic wand')}</div>
 <div class="row r2 rseg"><span>${L('Werkzeug','Tool')}</span><div class="seg2"><button class="chip${wand?' act':''}" id="wandbtn">${wand?L('Aktiv','Active'):L('Zauberstab','Magic wand')}</button><button class="chip" id="wandclr">${L('Löschen','Clear')}</button></div></div>
 ${protRow('tol')}${protRow('trans')}<p class="hint" id="wandinfo">${protInfo()}${wand?L(' Klick: auswählen · ⇧ hinzufügen · ⌥ entfernen',' Click: select · ⇧ add · ⌥ remove'):''}</p>
 <div class="sub">${L('Bohrung freihalten','Keep bore clear')} <label class="sw" style="float:right"><input type="checkbox" id="cylon"${S.prot.cyl?' checked':''}><span></span></label></div>
 ${protRow('dia')}${protRow('depth')}
 <div class="row r2 rseg"><span>${L('Ab','From')}</span><div class="seg2"><button class="chip${S.prot.from===0?' act':''}" data-pf="0">${L('Oben','Top')}</button><button class="chip${S.prot.from===1?' act':''}" data-pf="1">${L('Unten','Bottom')}</button></div></div></fieldset>`;
}
function renderDetail(){
 if(sel==='protect'){renderProtect();return}
 if(sel==='stamp'){renderStamp();return}
 const f=FX.find(x=>x.id===sel),st=S.fx[sel];
 $('#detail').innerHTML=`<div class="dh"><b>${tr(f.n)}</b><span style="display:flex;gap:10px;align-items:center"><button class="chip" id="fxreset" title="${L('Effekt ausschalten und alle Werte zurücksetzen','Turn the effect off and reset all values')}"${fxUsed(sel)?'':' disabled'}>${L('Löschen','Clear')}</button><label class="sw"><input type="checkbox" id="fxon"${st.on?' checked':''}><span></span><i id="fxonl" style="font-style:normal">${st.on?L('An','On'):L('Aus','Off')}</i></label></span></div><p class="hint">${tr(f.h)}</p>`+(sel==='tex'?`<div class="vrow" style="margin:2px 0 6px"><button class="chip" id="texload">${S.texImg?L('Andere Textur …','Other texture …'):L('Textur laden …','Load texture …')}</button><span class="hint">${S.texImg?(TEXN[S.texImg]||''):L('JPEG oder PNG','JPEG or PNG')}</span></div>`+texLibHTML():'')+
  f.p.map(p=>p.seg?`<div class="row r2 rseg"><span>${tr(p.l)}</span><div class="seg2">${p.seg.map((o,i)=>`<button class="chip${st[p.k]===i?' act':''}" data-sk="${p.k}" data-sv="${i}">${tr(o)}</button>`).join('')}</div></div>`:`<label class="row r2"><span>${tr(p.l)}</span><input type="range" min="${p.min}" max="${p.max}" step="${p.s||1}" value="${st[p.k]}" data-k="${p.k}"><em data-o="${p.k}">${fmtV(st[p.k],p)}</em></label>`).join('');
}
function renderPresets(){const v=$('#psel').value;$('#psel').innerHTML=`<option value="">${L('Vorlage wählen …','Choose preset …')}</option>`+PRESETS.map((p,i)=>`<option value="${i}">${tr(p.n)}</option>`).join('');$('#psel').value=v}
function syncView(){
 $('#swatches').innerHTML=COLORS.map(c=>`<button class="swc${S.color===c.id?' act':''}" data-c="${c.id}" title="${tr(c.n)}" aria-label="${tr(c.n)}" style="background:${c.metal?`radial-gradient(circle at 35% 30%,#fff3c4,${c.c} 45%,#6b5320)`:c.c}"></button>`).join('');
 document.querySelectorAll('#gloss .chip').forEach(b=>b.classList.toggle('act',+b.dataset.g===S.gloss));
 document.querySelectorAll('#res .chip').forEach(b=>b.classList.toggle('act',+b.dataset.r===S.res));

 $('#orig').classList.toggle('act',showOrig);$('#rul').classList.toggle('act',showRuler);rKey='';$('#ghost').classList.toggle('act',showGhost);
 meshO.visible=showOrig&&!!base;meshD.visible=!showOrig;meshG.visible=showGhost&&!showOrig&&!!base;
}
function renderAll(){renderTiles();renderDetail();syncView();updateMat()}

$('#tiles').addEventListener('click',async e=>{const b=e.target.closest('.tile');if(!b)return;sel=b.dataset.id;if(sel!=='stamp'){stampOn=false;controls.enableZoom=true;ringM.visible=false;pvMesh.visible=false;lastHit=null;pinHit=null;restHit=null;if(tmpSt){tmpSt=null;finishStamps(false)};renderer.domElement.style.cursor=''}else{stampOn=true;controls.enableZoom=false;wand=false;renderer.domElement.style.cursor='crosshair'}renderTiles();renderDetail();
 if(sel==='stamp'&&M&&!fineOn){fineOn=true;busy(L('Feines Netz für Stempel wird einmalig vorbereitet …','Preparing a fine mesh for stamping (once) …'));await tick();await rebuild(false)}});
$('#detail').addEventListener('input',e=>{
 const t=e.target;
 if(sel==='stamp'){stampInput(t,false);return}
 if(sel==='protect'){
  if(S.prot.locked)return;
  if(t.id==='cylon'){S.prot.cyl=t.checked;wpC.k='';renderTiles();req();commit();return}
  if(t.dataset.z){const k=t.dataset.z;S[k]=+t.value;$(`#detail [data-o="${k}"]`).textContent=fmtV(S[k],{u:' mm'});showZones();quick=true;req();return}
  if(t.dataset.pk){const k=t.dataset.pk;S.prot[k]=+t.value;$(`#detail [data-o="${k}"]`).textContent=fmtV(S.prot[k],PP[k]);if(k!=='tol'){updateCylVis();quick=true;req()}return}
  return}
 if(t.id==='fxon'){S.fx[sel].on=t.checked;if(sel==='tex'&&t.checked&&M&&!fineOn){fineOn=true;busy(L('Feines Netz für die Textur wird vorbereitet …','Preparing a fine mesh for the texture …'));tick().then(()=>rebuild(false))}$('#fxonl').textContent=t.checked?L('An','On'):L('Aus','Off');renderTiles();req();commit();return}
 const k=t.dataset.k;if(!k)return;const p=FX.find(x=>x.id===sel).p.find(q=>q.k===k);
 S.fx[sel][k]=+t.value;$(`#detail [data-o="${k}"]`).textContent=fmtV(t.value,p);
 if(!S.fx[sel].on){S.fx[sel].on=true;$('#fxon').checked=true;$('#fxonl').textContent=L('An','On');renderTiles()}
 if(!p.lazy){quick=true;req()}
});
$('#detail').addEventListener('click',e=>{
 if(sel==='stamp'){stampClick(e);return}
 if(sel==='protect'){
  if(e.target.closest('#lockbtn')){S.prot.locked=!S.prot.locked;if(S.prot.locked){wand=false;renderer.domElement.style.cursor=''}saveProt();renderProtect();renderTiles();toast(S.prot.locked?L('Schutz gesperrt','Protection locked'):L('Schutz entsperrt','Protection unlocked'));return}
  if(S.prot.locked)return;
  if(e.target.closest('#wandbtn')){wand=!wand;renderProtect();renderer.domElement.style.cursor=wand?'crosshair':'';if(wand)toast(L('Zauberstab: Fläche im 3D-Bild anklicken','Magic wand: click a surface in the 3D view'));return}
  if(e.target.closest('#wandclr')){PF=null;protVer++;wpC.k='';saveProt();renderProtect();renderTiles();req();return}
  const pf=e.target.closest('[data-pf]');if(pf){S.prot.from=+pf.dataset.pf;wpC.k='';renderProtect();updateCylVis();req();commit();saveProt()}
  return}
 if(e.target.closest('#texload')){texIn.click();return}
 if(e.target.closest('#tlibadd')){dirIn.click();return}
 if(e.target.closest('#tlibclr')){if(confirmBox){texLibClear().then(()=>{confirmBox=false;renderDetail()})}else{confirmBox=true;renderDetail();setTimeout(()=>{if(confirmBox){confirmBox=false;if(sel==='tex')renderDetail()}},4000)}return}
 {const tc=e.target.closest('[data-tcat]');if(tc){TLIB.cat=tc.dataset.tcat;renderDetail();return}const ti=e.target.closest('[data-tid]');if(ti){texLibUse(ti.dataset.tid);return}}
 if(e.target.closest('#fxreset')){const d=defaults()[sel];if(d){S.fx[sel]=d;quick=false;renderTiles();renderDetail();req();commit();toast(L('Effekt gelöscht.','Effect cleared.'))}return}
 const b=e.target.closest('[data-sk]');if(!b)return;const st=S.fx[sel];st[b.dataset.sk]=+b.dataset.sv;st.on=true;renderTiles();renderDetail();req();commit()});
$('#detail').addEventListener('change',e=>{if(sel==='stamp'){stampInput(e.target,true);return}if(e.target.dataset.k||e.target.dataset.z||e.target.dataset.pk){quick=false;if(sel==='protect'){renderTiles();if(e.target.dataset.z||e.target.dataset.pk!=='tol')saveProt()}req();commit()}});
$('#psel').addEventListener('change',e=>{const v=e.target.value;if(v!==''){applyPreset(PRESETS[+v]);commit()}});
function applyPreset(p,quiet){
 const keep={dir:{bend:S.fx.bend.dir,lean:S.fx.lean.dir}};S.fx=defaults();S.fx.bend.dir=keep.dir.bend;S.fx.lean.dir=keep.dir.lean;
 for(const[id,v]of Object.entries(p.fx)){Object.assign(S.fx[id],v);S.fx[id].on=true}
 sel=Object.keys(p.fx)[0];renderTiles();renderDetail();req();if(!quiet)toast(L('Vorlage: ','Preset: ')+tr(p.n));
}
$('#swatches').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){S.color=b.dataset.c;updateMat();syncView();commit()}});
$('#gloss').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){S.gloss=+b.dataset.g;updateMat();syncView();commit()}});
$('#res').addEventListener('click',async e=>{const b=e.target.closest('[data-r]');if(!b||+b.dataset.r===S.res)return;S.res=+b.dataset.r;syncView();if(M){await rebuild(false)}commit()});

$('#center').addEventListener('click',()=>{if(!LB){toast(L('Zuerst eine Datei laden.','Load a file first.'));return}
 const {mn,mx}=LB,cx=(mn[0]+mx[0])/2,cy=(mn[1]+mx[1])/2,cz=(mn[2]+mx[2])/2,D=Math.hypot(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]);
 const dir=camera.position.clone().sub(controls.target).normalize();controls.target.set(cx,cy,cz);camera.position.set(cx,cy,cz).addScaledVector(dir,D*1.7);camera.near=D/300;camera.far=D*200;camera.updateProjectionMatrix();rKey=''});
function stBasis(n,rotDeg){const [nx,ny,nz]=n;let rx=0,ry=1,rz=0;if(Math.abs(ny)>.9){rx=1;ry=0}
 let e1x=ny*rz-nz*ry,e1y=nz*rx-nx*rz,e1z=nx*ry-ny*rx;const l1=Math.hypot(e1x,e1y,e1z)||1;e1x/=l1;e1y/=l1;e1z/=l1;
 const e2x=ny*e1z-nz*e1y,e2y=nz*e1x-nx*e1z,e2z=nx*e1y-ny*e1x,ca=Math.cos(rotDeg*Math.PI/180),sa=Math.sin(rotDeg*Math.PI/180);
 const t1=[ca*e1x+sa*e2x,ca*e1y+sa*e2y,ca*e1z+sa*e2z];return [t1,[ny*t1[2]-nz*t1[1],nz*t1[0]-nx*t1[2],nx*t1[1]-ny*t1[0]]]}
async function turnBy(q){if(!M)return;
 const k0=(M.zUp?1:0)+S.flip,A=orient(M.raw,k0).pos,B=orient(M.raw,k0+q).pos,rt=v=>{let [x,y,z]=v;for(let t=0;t<q;t++){const yy=y;y=z;z=-yy}return [x,y,z]};
 let ma=[0,0,0],mb=[0,0,0];const n=A.length/3;for(let i=0;i<A.length;i+=3)for(let c=0;c<3;c++){ma[c]+=A[i+c]/n;mb[c]+=B[i+c]/n}
 const rma=rt(ma),tr=[mb[0]-rma[0],mb[1]-rma[1],mb[2]-rma[2]];
 if((S.stamps||[]).length){S.stamps=S.stamps.map(st=>{const p=rt(st.p),nn=rt(st.n),b0=stBasis(st.n,st.rot||0),t1=rt(b0[0]),b1=stBasis(nn,0);
  const rot=Math.atan2(t1[0]*b1[1][0]+t1[1]*b1[1][1]+t1[2]*b1[1][2],t1[0]*b1[0][0]+t1[1]*b1[0][1]+t1[2]*b1[0][2])*180/Math.PI;
  return Object.assign({},st,{p:p.map((v,c)=>+(v+tr[c]).toFixed(3)),n:nn.map(v=>+v.toFixed(4)),rot:+(((rot%360)+360)%360).toFixed(2)})});selSt=-1;stS.clear()}
 S.flip=(S.flip+q)%4;await rebuild(true);saveProt();commit()}
$('#flip').addEventListener('click',()=>turnBy(1));$('#flip2').addEventListener('click',()=>turnBy(2));
/* ---------- Projekt speichern / laden ---------- */
function bboxOf(P){const mn=[1e30,1e30,1e30],mx=[-1e30,-1e30,-1e30];for(let i=0;i<P.length;i+=3)for(let c=0;c<3;c++){const v=P[i+c];if(v<mn[c])mn[c]=v;if(v>mx[c])mx[c]=v}return {mn,mx}}
function pfB64(){if(!PF)return '';const by=new Uint8Array(Math.ceil(PF.length/8));PF.forEach((v,i)=>{if(v)by[i>>3]|=1<<(i&7)});let b='';for(let i=0;i<by.length;i+=8192)b+=String.fromCharCode.apply(null,by.subarray(i,i+8192));return btoa(b)}
function texPNG(id){const T=TEXD[id];if(!T)return null;const cv=document.createElement('canvas');cv.width=T.w;cv.height=T.h;const g=cv.getContext('2d'),im=g.createImageData(T.w,T.h);for(let i=0;i<T.w*T.h;i++){const v=Math.round(T.A[i]*255);im.data[4*i]=im.data[4*i+1]=im.data[4*i+2]=v;im.data[4*i+3]=255}g.putImageData(im,0,0);return cv.toDataURL('image/png')}
$('#psave').addEventListener('click',async()=>{if(!M||!base){toast(L('Zuerst eine Datei laden.','Load a file first.'));return}
 const bb=bboxOf(base0?base0.pos:base.pos),st=S.stamps||[];
 const P={app:'organic-deformer',v:1,body:{name:M.name,faces:M.idx.length/3,mn:bb.mn,mx:bb.mx},
  S:{fx:S.fx,seed:S.seed,zb:S.zb,zt:S.zt,color:S.color,gloss:S.gloss,res:S.res,flip:S.flip,prot:S.prot,stamps:st,sc:S.sc},
  pf:pfB64(),imgs:Object.fromEntries(st.filter(x=>x.img&&IMGS[x.img]).map(x=>[x.img,IMGS[x.img]])),
  tex:S.texImg&&TEXD[S.texImg]?{name:TEXN[S.texImg]||'',png:texPNG(S.texImg)}:null};
 await saveFile((M.name||'objekt')+L('_projekt','_project')+'.zip',zipSync({'organic-deformer-projekt.json':strToU8(JSON.stringify(P))}))});
const projIn=document.createElement('input');projIn.type='file';projIn.accept='.zip,.json';projIn.style.display='none';document.body.appendChild(projIn);
$('#pload').addEventListener('click',()=>{if(!M){toast(L('Zuerst den Körper laden, auf den das Projekt soll.','First load the body the project should go on.'));return}projIn.click()});
projIn.addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 let P=null;try{const b=new Uint8Array(await f.arrayBuffer());let txt;if(b[0]===0x50&&b[1]===0x4b){const z=unzipSync(b),k=Object.keys(z).find(n=>n.endsWith('.json'));txt=strFromU8(z[k])}else txt=new TextDecoder().decode(b);P=JSON.parse(txt)}catch(_){}
 if(!P||P.app!=='organic-deformer'||!P.S){toast(L('Das ist keine Projektdatei des Organic Deformer.','This is not an Organic Deformer project file.'));return}
 busy(L('Projekt wird geladen …','Loading project …'));await tick();
 const same=P.body&&P.body.name===M.name&&P.body.faces===M.idx.length/3,Q=P.S,fx=defaults();for(const id in fx)Object.assign(fx[id],Q.fx&&Q.fx[id]);
 const oldFlip=S.flip,oldRes=S.res;
 Object.assign(S,{fx,seed:Q.seed??S.seed,zb:Q.zb??S.zb,zt:Q.zt??S.zt,color:Q.color??S.color,gloss:Q.gloss??S.gloss,res:Q.res??S.res,prot:Object.assign({},S.prot,Q.prot||{}),sc:Q.sc||S.sc});
 S.flip=Q.flip||0;
 if(P.imgs)Object.assign(IMGS,P.imgs);OM.clear();stS.clear();
 if(P.tex&&P.tex.png){await new Promise(res=>{const im=new Image();im.onload=()=>{const id='p'+Date.now().toString(36),w=im.naturalWidth,h=im.naturalHeight,cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,w,h).data,A=new Float32Array(w*h);let sm=0;for(let i=0;i<w*h;i++){A[i]=d[4*i]/255;sm+=A[i]}TEXD[id]={A,w,h,mean:sm/(w*h),b:{}};TEXN[id]=P.tex.name||'';S.texImg=id;res()};im.onerror=res;im.src=P.tex.png})}
 const stamps=Array.isArray(Q.stamps)?Q.stamps:[];
 if(same&&P.pf){const s2=atob(P.pf),nf=M.idx.length/3;PF=new Uint8Array(nf);for(let i=0;i<nf;i++)if(s2.charCodeAt(i>>3)&(1<<(i&7)))PF[i]=1;protVer++;wpC.k=''}
 if(stamps.some(needsDetail)||stamps.length)fineOn=true;
 S.stamps=same?stamps:[];selSt=-1;seedAll();
 await rebuild(S.flip!==oldFlip);
 if(!same&&stamps.length&&P.body){const b0=bboxOf(base.pos),A=P.body,nrm=base.nrm,Pp=base.pos;buildGrid();
  S.stamps=stamps.map(st=>{const q=[0,1,2].map(c=>{const s0=A.mx[c]-A.mn[c]||1;return b0.mn[c]+(st.p[c]-A.mn[c])/s0*(b0.mx[c]-b0.mn[c])});let i=nearV(q);
   if(i<0){let bd=Infinity;for(let j=0;j<Pp.length/3;j++){const d=(Pp[3*j]-q[0])**2+(Pp[3*j+1]-q[1])**2+(Pp[3*j+2]-q[2])**2;if(d<bd){bd=d;i=j}}}
   return Object.assign({},st,{p:[Pp[3*i],Pp[3*i+1],Pp[3*i+2]].map(v=>+v.toFixed(3)),n:[nrm[3*i],nrm[3*i+1],nrm[3*i+2]].map(v=>+v.toFixed(4))})});stS.clear()}
 renderAll();req();commit();saveProt();unbusy();
 toast(same?L('Projekt geladen.','Project loaded.'):L('Projekt auf diesen Körper übertragen. Stempel wurden an seine Größe angepasst – bitte prüfen.','Project applied to this body. Stamps were fitted to its size – please check.'))});
$('#save').addEventListener('click',()=>{try{localStorage.setItem('orgdef.saved',JSON.stringify({fx:S.fx,zb:S.zb,zt:S.zt,color:S.color,gloss:S.gloss}));toast(L('Einstellung gemerkt','Settings remembered'))}catch(e){toast(L('Merken ist in diesem Browser nicht möglich.','This browser cannot remember settings.'))}});
$('#restore').addEventListener('click',()=>{let d=null;try{d=JSON.parse(localStorage.getItem('orgdef.saved'))}catch(e){}
 if(!d){toast(L('Noch nichts gemerkt.','Nothing remembered yet.'));return}const fx=defaults();for(const id in fx)Object.assign(fx[id],d.fx&&d.fx[id]);if(S.prot.locked){d.zb=S.zb;d.zt=S.zt}Object.assign(S,d,{fx});renderAll();req();commit();toast(L('Gemerkte Einstellung geladen','Remembered settings loaded'))});
$('#orig').addEventListener('click',()=>{showOrig=!showOrig;syncView()});
$('#ghost').addEventListener('click',()=>{showGhost=!showGhost;syncView()});
$('#rul').addEventListener('click',()=>{showRuler=!showRuler;syncView()});
$('#autofix').addEventListener('change',e=>{autoFix=e.target.checked;req()});
$('#load').addEventListener('click',()=>$('#file').click());
let wand=false,pd=null;const ray=new THREE.Raycaster();
function buildOrigAdj(){
 const I=M.idx,nf=I.length/3,em=new Map(),nb=new Int32Array(nf*3).fill(-1),P=geoO.attributes.position.array,fn=new Float32Array(nf*3);
 for(let t=0;t<nf;t++){const a=3*I[3*t],b=3*I[3*t+1],c=3*I[3*t+2];const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];
  let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z)||1;fn[3*t]=x/l;fn[3*t+1]=y/l;fn[3*t+2]=z/l;
  for(let e=0;e<3;e++){const p=I[3*t+e],q=I[3*t+(e+1)%3],k=p<q?p*4194304+q:q*4194304+p,o=em.get(k);if(o===undefined)em.set(k,3*t+e);else{nb[3*t+e]=(o/3)|0;nb[o]=t;em.delete(k)}}}
 origAdj={nb,fn};
}
function wandSelect(seed,mode){
 if(!origAdj)buildOrigAdj();const {nb,fn}=origAdj,nf=fn.length/3,ct=Math.cos(S.prot.tol*Math.PI/180),sel2=new Uint8Array(nf),st=[seed];sel2[seed]=1;
 while(st.length){const t=st.pop();for(let e=0;e<3;e++){const u=nb[3*t+e];if(u<0||sel2[u])continue;if(fn[3*t]*fn[3*u]+fn[3*t+1]*fn[3*u+1]+fn[3*t+2]*fn[3*u+2]>=ct){sel2[u]=1;st.push(u)}}}
 if(!PF||mode===0)PF=new Uint8Array(nf);
 let n=0;for(let i=0;i<nf;i++)if(sel2[i]){PF[i]=mode<0?0:1;n++}
 protVer++;wpC.k='';saveProt();renderProtect();renderTiles();req();
 toast(mode<0?L(`${n.toLocaleString(LOC())} Flächen entfernt`,`${n.toLocaleString(LOC())} faces removed`):L(`${n.toLocaleString(LOC())} Flächen geschützt`,`${n.toLocaleString(LOC())} faces protected`));
}
renderer.domElement.addEventListener('pointerdown',e=>{pd={x:e.clientX,y:e.clientY}});
renderer.domElement.addEventListener('pointerup',e=>{
 if(stampOn&&pd&&base&&!showOrig&&Math.hypot(e.clientX-pd.x,e.clientY-pd.y)<=5){const h=pickAt(e);if(h)placeStamp(h);else toast(L('Keine Fläche getroffen','No surface hit'));return}
 if(!wand||!pd||!base||showOrig||S.prot.locked)return;if(Math.hypot(e.clientX-pd.x,e.clientY-pd.y)>5)return;
 const r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);
 const hit=pickAt(e);if(!hit){toast(L('Keine Fläche getroffen','No surface hit'));return}
 wandSelect(base.par[hit.faceIndex],e.shiftKey?1:e.altKey?-1:0);
});
function protKey(){return M?'orgdef.prot.'+M.name+'.'+(M.idx.length/3):''}
function saveProt(){if(!M)return;try{let b='';if(PF){const by=new Uint8Array(Math.ceil(PF.length/8));PF.forEach((v,i)=>{if(v)by[i>>3]|=1<<(i&7)});for(let i=0;i<by.length;i+=8192)b+=String.fromCharCode.apply(null,by.subarray(i,i+8192))}
 localStorage.setItem(protKey(),JSON.stringify({f:b?btoa(b):'',p:S.prot,zb:S.zb,zt:S.zt,st:S.stamps||[],im:Object.fromEntries((S.stamps||[]).filter(x=>x.img&&IMGS[x.img]).map(x=>[x.img,IMGS[x.img]]))}))}catch(e){}}
function loadProt(){PF=null;protVer++;wpC.k='';S.stamps=[];if(!M)return false;try{const d=JSON.parse(localStorage.getItem(protKey()));if(!d)return false;
 if(d.f){const s2=atob(d.f),nf=M.idx.length/3;PF=new Uint8Array(nf);for(let i=0;i<nf;i++)if(s2.charCodeAt(i>>3)&(1<<(i&7)))PF[i]=1}
 Object.assign(S.prot,d.p||{});if(d.zb!==undefined){S.zb=d.zb;S.zt=d.zt}S.stamps=Array.isArray(d.st)?d.st:[];if(d.im)Object.assign(IMGS,d.im);return true}catch(e){return false}}
const cylMesh=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,48,1,true),new THREE.MeshBasicMaterial({color:'#ff4f00',transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false,depthTest:false}));
cylMesh.renderOrder=12;cylMesh.visible=false;scene.add(cylMesh);
function updateCylVis(){if(!base0||!S.prot.cyl||sel!=='protect'){cylMesh.visible=false;return}const [y0,y1]=cylRange(),a=Math.max(y0,0),b=Math.min(y1,base0.H);
 cylMesh.scale.set(S.prot.dia/2,Math.max(.1,b-a),S.prot.dia/2);cylMesh.position.set(0,(a+b)/2,0);cylMesh.visible=true}
/* ---------- Stempel ---------- */
const HOLE=[['Durchgehend','Through'],['Sackloch','Blind']],STY=[['Glatt','Smooth'],['Schlagstempel','Punch']],REL=[['Vertieft','Recessed'],['Erhaben','Raised']];
const STYPES=[
 {id:'dent',n:'Delle',en:'Dent',p:['size','depth','wild','rot'],d:{size:30,depth:4,wild:70}},
 {id:'bump',n:'Beule',en:'Bump',p:['size','depth','wild','rot'],d:{size:30,depth:4,wild:70}},
 {id:'crush',n:'Knautsch',en:'Crushed',p:['size','depth','wild','rot'],d:{size:45,depth:7,wild:85}},
 {id:'press',n:'Eindruck',en:'Impression',p:['size','depth','wild','rot'],d:{size:25,depth:3,wild:70}},
 {id:'fold',n:'Falten',en:'Wrinkles',p:['size','depth','count','wild','rot'],seg:{style:[['Parallel','Parallel'],['Strahlen','Radial']]},d:{size:40,depth:3,count:5,style:0,wild:75}},
 {id:'drip',n:'Farbspritzer',en:'Paint splash',p:['size','depth','run'],seg:{runs:[['Aus','Off'],['Wenige','Few'],['Viele','Many']]},d:{size:14,depth:1.2,run:25,runs:1,rnd:30}},
 {id:'kink',n:'Verbogen',en:'Bent',p:['size','depth','wild','rot'],d:{size:40,depth:6,wild:70}},
 {id:'scratch',n:'Kratzer',en:'Scratch',p:['size','width','depth','rot'],d:{size:30,depth:.6,width:1.5}},
 {id:'knurl',n:'Rändel',en:'Knurl',p:['size','pitch','depth','wild','rot'],seg:{style:[['Raute','Diamond'],['Linien','Lines']]},d:{size:30,depth:.6,pitch:2,style:0,wild:60}},
 {id:'emboss',n:'Prägung',en:'Emboss',p:['size','depth','rot'],seg:{shape:[['Kreis','Circle'],['Ring','Ring'],['Stern','Star'],['Raute','Diamond'],['Quadrat','Square'],['Kreuz','Cross']],relief:[['Erhaben','Raised'],['Vertieft','Recessed']]},d:{size:20,depth:1,shape:2,relief:0}},
 {id:'rust',n:'Rost',en:'Rust',p:['size','density','depth'],d:{size:25,depth:.8,density:50}},
 {id:'punch',g:1,n:'Stanzung',en:'Punch',p:['size','rot','depth'],seg:{shape:[['Kreis','Circle'],['Quadrat','Square'],['Sechseck','Hexagon'],['Dreieck','Triangle'],['Stern','Star'],['Raute','Diamond'],['Kreuz','Cross']],bl:HOLE},d:{size:10,depth:2,shape:0,bl:0,rnd:0}},
 {id:'slot',g:1,n:'Schlitz',en:'Slot',p:['size','sw','rot','depth'],seg:{bl:HOLE},d:{size:25,sw:3,depth:2,bl:0,rnd:0}},
 {id:'open',g:1,n:'Öffnung',en:'Opening',p:['size','wild','rot','depth'],seg:{bl:HOLE},d:{size:22,wild:70,depth:2,bl:0,rnd:30}},
 {id:'rusthole',g:1,n:'Rostloch',en:'Rust hole',p:['size','density','wild','depth'],seg:{bl:HOLE},d:{size:20,density:55,wild:70,depth:2,bl:0,rnd:30}},
 {id:'text',g:2,n:'Text',en:'Text',p:['size','depth','wild','rot'],seg:{font:[['Grotesk','Sans'],['Serif','Serif'],['Schreibm.','Mono'],['Plakativ','Heavy']],sty:STY,rel:REL},d:{text:'ABC 123',font:0,sty:1,rel:0,size:30,depth:.8,wild:50,rnd:0}},
 {id:'image',g:2,n:'Bild / Logo',en:'Image / logo',p:['size','depth','wild','rot'],seg:{con:[['Scharf','Sharp'],['Graustufen','Grayscale']],inv:[['Dunkles','Dark parts'],['Helles','Light parts']],sty:STY,rel:REL},d:{img:'',con:0,inv:0,sty:0,rel:1,size:40,depth:.8,wild:40,rnd:0}}];
const SP={size:{l:'Größe',en:'Size',min:2,max:120,s:.5,u:' mm'},depth:{l:'Stärke',en:'Strength',min:.1,max:15,s:.1,u:' mm'},rot:{l:'Drehung',en:'Rotation',min:0,max:360,s:1,u:'°'},rnd:{l:'Zufall',en:'Random',min:0,max:100,s:1,u:'%'},
 count:{l:'Anzahl',en:'Count',min:2,max:14,s:1,u:''},width:{l:'Breite',en:'Width',min:.3,max:6,s:.1,u:' mm'},pitch:{l:'Teilung',en:'Pitch',min:.8,max:8,s:.1,u:' mm'},density:{l:'Dichte',en:'Density',min:5,max:100,s:1,u:'%'},sw:{l:'Breite',en:'Width',min:.6,max:30,s:.1,u:' mm'},wild:{l:'Wildheit',en:'Wildness',min:0,max:100,s:1,u:'%'},run:{l:'Läufer-Länge',en:'Drip length',min:0,max:80,s:1,u:' mm'}};
let stampOn=false,stCur='dent',selSt=-1;
function h2(i,j,s){const n=Math.sin(i*127.1+j*311.7+s*74.7)*43758.5453;return n-Math.floor(n)}
function worley(x,y,s){const xi=Math.floor(x),yi=Math.floor(y);let f1=9,f2=9;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const cx=xi+a,cy=yi+b,px=cx+h2(cx,cy,s),py=cy+h2(cy,cx,s+1.3),d=Math.hypot(px-x,py-y);if(d<f1){f2=f1;f1=d}else if(d<f2)f2=d}return f2-f1}
function scfg(){if(!S.sc)S.sc={};STYPES.forEach(t=>{if(!S.sc[t.id])S.sc[t.id]=Object.assign({rot:0,rnd:30},t.d)});return S.sc}
function stName(t){const d=STYPES.find(x=>x.id===t);return d?L(d.n,d.en):t}
function stLabel(st){return st.t==='text'?`„${(st.text||'').slice(0,12)}“`:stName(st.t)+(isHole(st)?(st.bl?L(' (Sackloch)',' (blind)'):''):'')}
function renderStamp(){setTimeout(updStWarn,0);
 scfg();const editing=selSt>=0&&S.stamps[selSt],t=editing?S.stamps[selSt].t:stCur,def=STYPES.find(x=>x.id===t),P=editing?S.stamps[selSt]:S.sc[t];
 const hole=HOLES.includes(t),own=t==='text'||t==='image';
 const vis=k=>!(k==='depth'&&hole&&!P.bl)&&!(k==='wild'&&own&&!P.sty);
 const row=k=>{if(!vis(k))return '';const p=SP[k];const lab=k==='size'&&(t==='scratch'||t==='slot')?L('Länge','Length'):k==='depth'&&hole?L('Tiefe','Depth'):k==='wild'&&own?L('Unruhe','Irregularity'):k==='density'&&t==='rusthole'?L('Zerfressen','Corrosion'):k==='depth'&&t==='drip'?L('Höhe','Height'):L(p.l,p.en);const mx=k==='depth'&&t==='drip'?3:p.max;return `<label class="row r2"><span>${lab}</span><input type="range" min="${p.min}" max="${mx}" step="${p.s}" value="${P[k]}" data-sp="${k}"><em data-o="${k}">${fmtV(P[k],p)}</em></label>`};
 const SL={shape:L('Form','Shape'),bl:L('Loch','Hole'),sty:L('Stil','Style'),rel:L('Relief','Relief'),con:L('Kontrast','Contrast'),inv:L('Motiv','Motif'),font:L('Schrift','Font'),style:L('Art','Style'),relief:L('Relief','Relief'),runs:L('Läufer','Drips')};
 const segs=Object.entries(def.seg||{}).filter(([k])=>!(k==='rel'&&own&&P.sty)).map(([k,opts])=>opts.length>3?`<div class="sub">${SL[k]}</div><div class="stg">${opts.map((o,i)=>`<button class="chip${P[k]===i?' act':''}" data-ss="${k}" data-sv="${i}">${L(o[0],o[1])}</button>`).join('')}</div>`:`<div class="row r2 rseg"><span>${SL[k]||k}</span><div class="seg2 segw">${opts.map((o,i)=>`<button class="chip${P[k]===i?' act':''}" data-ss="${k}" data-sv="${i}">${L(o[0],o[1])}</button>`).join('')}</div></div>`).join('');
 const list=S.stamps.map((st,i)=>{const is=stIss(i),wn=!is&&tooDeep(st);return `<span class="strow"><button class="chip stli${i===selSt?' act':''}${is?' bad':''}${wn?' warn':''}" data-si="${i}"${is||wn?` title="${is?L('Zu dünn / durchbrochen','Too thin / broken through'):L('Tiefer als die Wand','Deeper than the wall')}"`:''}>${i+1} · ${stLabel(st)} · ${fmtL(st.size)}${is||wn?' · ⚠':''}</button>${is||wn?`<button class="chip stx-del" data-del="${i}" aria-label="${L('Stempel löschen','Delete stamp')}">×</button>`:''}</span>`}).join('');
 $('#detail').innerHTML=`<div class="dh"><b>${L('Stempel','Stamps')}</b></div>
 <p class="hint">${L('Klick: setzen · Ziehen: Objekt drehen · Mausrad: Größe · ⇧ + Mausrad: Drehung · Leertaste: neue Variante · ⌥ + Mausrad: Zoom','Click: place · Drag: rotate object · Wheel: size · ⇧ + wheel: rotation · Space: new variant · ⌥ + wheel: zoom')}</p>
 ${[[0,L('Verformung','Deform')],[1,L('Löcher','Holes')],[2,L('Eigenes Motiv','Custom')]].map(([gi,gl])=>`<div class="sub">${gl}</div><div class="stg">${STYPES.filter(x=>x.id!=='emboss'&&(x.g||0)===gi).map(x=>`<button class="chip${t===x.id?' act':''}" data-st="${x.id}"${editing?' disabled':''}>${L(x.n,x.en)}</button>`).join('')}</div>`).join('')}
 ${editing?'':`<div class="pvrow"><canvas id="stpv" width="96" height="96"></canvas><div><span class="hint">${L('Vorschau: dunkel = eingedrückt, hell = erhaben. Bleibt stehen, wenn du zu den Reglern gehst.','Preview: dark = pressed in, light = raised. Stays put while you use the sliders.')}</span><label class="sw" style="margin-top:6px"><input type="checkbox" id="pv3d"${pv3d?' checked':''}><span></span>${L('3D-Vorschau','3D preview')}</label></div></div>`}
 <div class="sub">${editing?L(`Stempel ${selSt+1} bearbeiten`,`Editing stamp ${selSt+1}`):L('Neuer Stempel','New stamp')}</div>
 ${t==='text'?`<label class="row r2"><span>Text</span><input type="text" class="stx" data-stx="1" maxlength="40" value="${(P.text||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}" placeholder="${L('Text eingeben','Type text')}"></label>`:''}
 ${t==='image'?`<div class="vrow" style="margin:4px 0"><button class="chip" id="stimg">${P.img?L('Anderes Bild …','Other image …'):L('Bild laden …','Load image …')}</button><span class="hint">${P.img?(IMGN[P.img]||''):L('PNG, JPG oder SVG','PNG, JPG or SVG')}</span></div>`:''}
 ${def.p.map(row).join('')}<div id="stwarn" class="stwarn" style="display:none"></div>${editing?'':row('rnd')}${segs}
 <div class="sub stHead">${L('Gesetzt','Placed')}: ${S.stamps.length}${S.stamps.reduce((a,_,i)=>a+(stIss(i)?1:0),0)?` · <span style="color:#d02a10">${S.stamps.reduce((a,_,i)=>a+(stIss(i)?1:0),0)} ⚠</span>`:''}<span class="stbtns">${S.stamps.length?(S.stamps.some((_,i)=>stIss(i)||tooDeep(S.stamps[i]))?`<button class="chip tlb" id="stfix" style="background:#d02a10;border-color:#d02a10;color:#fff">${L('Rote flacher machen','Flatten red')}</button><button class="chip tlb" id="stdelred" style="border-color:#d02a10;color:#d02a10">${L('Rote löschen','Delete red')}</button>`:`<button class="chip tlb" disabled title="${L('Erst „Stempel prüfen“ klicken – dann werden zu tiefe Stempel rot markiert.','Click “Check stamps” first – too deep stamps are then marked red.')}">${L('Alle roten löschen','Delete all red')}</button>`):''}${S.stamps.length?`<button class="chip tlb" id="stcheck">${L('Stempel prüfen','Check stamps')}</button>`:''}</span></div><div class="stl">${list||`<span class="hint">${L('Noch keine Stempel.','No stamps yet.')}</span>`}</div>
 <div class="vrow" style="margin-top:6px">${editing?`<button class="chip" id="stdel">${L('Löschen','Delete')}</button><button class="chip" id="stnew">${L('Fertig','Done')}</button>`:''}${S.stamps.length?`<button class="chip" id="stclr"${clrAsk?' style="border-color:#d02a10;color:#d02a10"':''}>${clrAsk?L('Wirklich alle löschen?','Really delete all?'):L('Alle löschen','Delete all')}</button>`:''}</div>`;
 drawPreview();
}
function stampInput(t,final){setTimeout(updStWarn,0);
 if(t.id==='pv3d'){if(pv3d!==t.checked){pv3d=t.checked;if(!pv3d&&tmpSt){tmpSt=null;finishStamps(false)}if(lastHit)updateRing()}return}
 if(t.dataset.stx){const editing=selSt>=0&&S.stamps[selSt],P=editing?S.stamps[selSt]:scfg()[stCur];P.text=t.value;
  if(editing){finishStamps(false);if(final){commit();saveProt();req()}}else{drawPreview();if(lastHit)updateRing()}return}
 const k=t.dataset.sp;if(!k)return;const editing=selSt>=0&&S.stamps[selSt],P=editing?S.stamps[selSt]:scfg()[stCur];
 if(editing&&final&&needsDetail(P))req();
 P[k]=+t.value;if(k==='depth'){const Q=editing?P:Object.assign({t:stCur},P),wt=editing?P.wt:curWT;if(wt>0&&!isThru(Q)){const mx=+Math.max(.2,deepLim(Q,wt)-.1).toFixed(2);if(P.depth>mx){P.depth=mx;t.value=mx;if(final)toast(L(`Tiefe auf ${fmtL(mx)} begrenzt – mehr hält die Wand hier nicht aus.`,`Depth limited to ${fmtL(mx)} – the wall can't take more here.`))}}}
 const o=$(`#detail [data-o="${k}"]`);if(o)o.textContent=fmtV(P[k],SP[k]);if(!editing){drawPreview();if(lastHit)updateRing()}
 if(editing){if(final){finishStamps(false);commit();saveProt()}else if(!editRaf){editRaf=requestAnimationFrame(()=>{editRaf=0;finishStamps(false)})}}
 updateRing();
}
let editRaf=0,clrAsk=false;
function stampClick(e){
 const g=x=>e.target.closest(x);
 if(g('#stbtn')){stampOn=!stampOn;controls.enableZoom=!stampOn;if(stampOn){wand=false}renderer.domElement.style.cursor=stampOn?'crosshair':'';ringM.visible=false;pvMesh.visible=false;lastHit=null;pinHit=null;restHit=null;if(tmpSt){tmpSt=null;finishStamps(false)}renderStamp();return}

 if(g('#stimg')){imgIn.click();return}
 if(g('#stcheck')){$('#exp').click();return}
 if(g('#stfix')){let n=0;const det=[];
  S.stamps=S.stamps.map((st,i)=>{const red=stIss(i),or=tooDeep(st);if(!red&&!or)return st;const c=Object.assign({},st);
   if(!(c.wt>0)){const F=holeFrame(c);const t=F?wallThick(F.c,F.n):null;if(t)c.wt=+t.toFixed(2)}
   const lim=c.wt>0?Math.max(.2,deepLim(c,c.wt)-.1):c.depth;let d=Math.min(c.depth,lim);if(red)d=Math.min(d,c.depth*.6);c.depth=+Math.max(.15,d).toFixed(2);if(c.depth<st.depth){n++;if(needsDetail(c))det.push(1)}return c});
  STISS={key:'',n:[]};selSt=-1;renderStamp();commit();saveProt();
  toast(L(`${n} Stempel flacher gemacht – Prüfung läuft erneut …`,`${n} stamps flattened – checking again …`));setTimeout(()=>{if(det.length)deform();else finishStamps(true);$('#exp').click()},60);return}
 if(g('#stdelred')){const keep=S.stamps.filter((st,i)=>!(stIss(i)||tooDeep(st))),n=S.stamps.length-keep.length,det=S.stamps.some((st,i)=>(stIss(i)||tooDeep(st))&&needsDetail(st));S.stamps=keep;selSt=-1;STISS={key:'',n:[]};renderStamp();renderTiles();commit();saveProt();if(det)req();else finishStamps(false);toast(L(`${n} Stempel gelöscht.`,`${n} stamps deleted.`));return}
 const b=g('[data-st]');if(b){stCur=b.dataset.st;renderStamp();if(lastHit)updateRing();return}
 const sg=g('[data-ss]');if(sg){const editing=selSt>=0&&S.stamps[selSt],P=editing?S.stamps[selSt]:scfg()[stCur];P[sg.dataset.ss]=+sg.dataset.sv;renderStamp();if(!editing&&lastHit)updateRing();if(editing){finishStamps(false);commit();saveProt();if(needsDetail(P))req()}return}
 const dl=g('[data-del]');if(dl){const i=+dl.dataset.del,was=S.stamps[i];S.stamps.splice(i,1);if(selSt===i)selSt=-1;else if(selSt>i)selSt--;if(STISS.n.length){STISS.n.splice(i,1);STISS.key=JSON.stringify(S.stamps)}renderStamp();renderTiles();commit();saveProt();if(was&&needsDetail(was))req();else finishStamps(false);return}
 const li=g('[data-si]');if(li){selSt=+li.dataset.si===selSt?-1:+li.dataset.si;renderStamp();return}
 if(g('#stdel')){S.stamps.splice(selSt,1);selSt=-1;renderStamp();renderTiles();finishStamps(false);commit();saveProt();return}
 if(g('#stnew')){selSt=-1;renderStamp();return}
 if(g('#stclr')){if(!clrAsk){clrAsk=true;renderStamp();setTimeout(()=>{if(clrAsk){clrAsk=false;if(sel==='stamp')renderStamp()}},6000);return}clrAsk=false;const det=S.stamps.some(needsDetail);S.stamps=[];selSt=-1;STISS={key:'',n:[]};renderStamp();renderTiles();commit();saveProt();if(det)req();else finishStamps(false);toast(L('Alle Stempel gelöscht','All stamps deleted'));return}
}
function pickAt(e){if(!geoV.boundsTree)geoV.computeBoundsTree({indirect:true});else if(bvhStale)geoV.boundsTree.refit();bvhStale=false;const r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);return ray.intersectObject(meshD,false)[0]||null}
const _tri=new THREE.Triangle(),_bc=new THREE.Vector3(),_va=new THREE.Vector3(),_vb=new THREE.Vector3(),_vc=new THREE.Vector3();
function hitToBase(h){
 const I=base.idx,f=h.faceIndex,a=I[3*f],b=I[3*f+1],c=I[3*f+2],O=geoD.attributes.position.array,B=base.pos,N=base.nrm;
 _va.fromArray(O,3*a);_vb.fromArray(O,3*b);_vc.fromArray(O,3*c);_tri.set(_va,_vb,_vc);_tri.getBarycoord(h.point,_bc);
 const w=[_bc.x,_bc.y,_bc.z],ids=[a,b,c],p=[0,0,0],n=[0,0,0];
 for(let k=0;k<3;k++)for(let j=0;j<3;j++){p[j]+=w[k]*B[3*ids[k]+j];n[j]+=w[k]*N[3*ids[k]+j]}
 const l=Math.hypot(...n)||1;return {p,n:n.map(v=>v/l),ids}
}
function placeStamp(h){
 const hb=hitToBase(h),WP=protWeights();
 if(WP&&(WP[hb.ids[0]]+WP[hb.ids[1]]+WP[hb.ids[2]])/3<.5){toast(L('Dieser Bereich ist geschützt.','This area is protected.'));return}
 const c0=curStamp();if(c0.t==='image'&&!c0.img){toast(L('Zuerst ein Bild laden.','Load an image first.'));return}if(c0.t==='text'&&!(c0.text||'').trim()){toast(L('Bitte Text eingeben.','Please type some text.'));return}
 tmpSt=null;restHit=h;mvs=[];const st=Object.assign(c0,{p:hb.p.map(v=>+v.toFixed(3)),n:hb.n.map(v=>+v.toFixed(4))});
 {const t=wallThick([h.point.x,h.point.y,h.point.z],[h.face.normal.x,h.face.normal.y,h.face.normal.z]);if(isThru(st))st.th=+(t??st.size).toFixed(2);if(t)st.wt=+t.toFixed(2)}
 if(tooDeep(st)){st.depth=+Math.max(.2,deepLim(st,st.wt)-.1).toFixed(2);toast(L(`Tiefe auf ${fmtL(st.depth)} begrenzt – die Wand ist hier nur ${fmtL(st.wt)} dick.`,`Depth limited to ${fmtL(st.depth)} – the wall here is only ${fmtL(st.wt)} thick.`))}
 S.stamps.push(st);rollPV(stCur);drawPreview();selSt=-1;commit();saveProt();renderStamp();renderTiles();if(needsDetail(st))req();else finishStamps(false);
}
const ringM=new THREE.Mesh(new THREE.RingGeometry(.93,1,72),new THREE.MeshBasicMaterial({color:'#1f9e93',transparent:true,opacity:.95,side:THREE.DoubleSide,depthTest:false}));
ringM.renderOrder=13;ringM.visible=false;scene.add(ringM);let ringPend=null,lastHit=null;
function updateRing(){if(!stampOn||!lastHit||selSt>=0){ringM.visible=false;pvMesh.visible=false;if(tmpSt){tmpSt=null;finishStamps(false)}if(stampOn)drawPreview();return}placePreview(lastHit);
 {const h=lastHit,t=wallThick([h.point.x,h.point.y,h.point.z],[h.face.normal.x,h.face.normal.y,h.face.normal.z]);if(t)curWT=t;updStWarn()}
 if(pv3d&&!overCv){pvMesh.visible=false;if(!pvPend){pvPend=true;requestAnimationFrame(()=>{pvPend=false;if(!lastHit||overCv||!stampOn)return;const hb=hitToBase(lastHit),ts=Object.assign(curStamp(),{p:hb.p,n:hb.n});{const h=lastHit,t=wallThick([h.point.x,h.point.y,h.point.z],[h.face.normal.x,h.face.normal.y,h.face.normal.z]);if(t)curWT=t;updStWarn()}if(isThru(ts)){const h=lastHit,t=wallThick([h.point.x,h.point.y,h.point.z],[h.face.normal.x,h.face.normal.y,h.face.normal.z]);ts.th=t??ts.size}tmpSt=ts;finishStamps(false)})}}const c=curStamp(),h=lastHit,n=h.face.normal.clone();
 ringM.position.copy(h.point).addScaledVector(n,.3);ringM.lookAt(h.point.clone().add(n));
 if(stCur==='scratch'){ringM.scale.set(c.size/2,Math.max(c.width,1.5),1);ringM.rotateZ(c.rot*Math.PI/180)}else ringM.scale.setScalar(c.size/2);ringM.visible=false}
renderer.domElement.addEventListener('wheel',e=>{
 if(!stampOn)return;e.preventDefault();e.stopImmediatePropagation();
 if(e.altKey){const k=Math.exp(e.deltaY*.0012);camera.position.sub(controls.target).multiplyScalar(k).add(controls.target);return}
 const editing=selSt>=0&&S.stamps[selSt],P=editing?S.stamps[selSt]:scfg()[stCur],dy=e.deltaY||e.deltaX,key=e.shiftKey?'rot':'size',p=SP[key];
 if(key==='rot')P.rot=((P.rot+(dy>0?-5:5))%360+360)%360;else P.size=Math.min(p.max,Math.max(p.min,+(P.size*Math.exp(-dy*.0015)).toFixed(1)));
 const inp=$(`#detail input[data-sp="${key}"]`),o=$(`#detail [data-o="${key}"]`);if(inp)inp.value=P[key];if(o)o.textContent=fmtV(P[key],p);
 updateRing();if(editing){finishStamps(false);clearTimeout(window.__wt);window.__wt=setTimeout(()=>{commit();saveProt()},400)}
},{passive:false,capture:true});
let dragSt=false,ringBusy=false,pinHit=null,restHit=null,mvs=[];renderer.domElement.addEventListener('pointermove',e=>{if(!stampOn||!base||showOrig)return;overCv=true;
 if(e.buttons){if(pd&&Math.hypot(e.clientX-pd.x,e.clientY-pd.y)>5){dragSt=true;ringPend=null;lastHit=null;pvMesh.visible=false;if(tmpSt){tmpSt=null;finishStamps(false)}}return}dragSt=false;ringPend=e;
 mvs.push({clientX:e.clientX,clientY:e.clientY,t:e.timeStamp});if(mvs.length>80)mvs.shift();
 if(ringBusy)return;ringBusy=true;setTimeout(()=>{const ev=ringPend;ringPend=null;ringBusy=false;if(!ev||!overCv)return;const h=pickAt(ev);
  if(h){lastHit=pinHit=h;if(tmpSt){tmpSt=null;finishStamps(false)}updateRing()}else{lastHit=null;ringM.visible=false;pvMesh.visible=false}},40)});
renderer.domElement.addEventListener('pointerleave',e=>{overCv=false;ringPend=null;if(!stampOn||selSt>=0||dragSt||e.buttons)return;
 mvs.push({t:e.timeStamp});let ph=null;const t1=e.timeStamp,cand=[];for(let i=0;i<mvs.length-1;i++)cand.push([mvs[i+1].t-mvs[i].t,i]);cand.sort((a,b)=>b[0]-a[0]);
 for(const [,i] of cand.slice(0,4)){const h=pickAt(mvs[i]);if(h){ph=h;break}}
 ph=ph||restHit||pinHit;mvs=[];if(ph){lastHit=ph;updateRing()}});
renderer.domElement.addEventListener('pointerenter',()=>{overCv=true;if(tmpSt){tmpSt=null;finishStamps(false)}});
const SHP={};
function shapeMap(i){if(SHP[i])return SHP[i];const N=128,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,N,N);g.fillStyle='#fff';g.strokeStyle='#fff';g.translate(N/2,N/2);const r=N*.42;g.beginPath();
 if(i===0)g.arc(0,0,r,0,7);else if(i===1){g.lineWidth=r*.32;g.arc(0,0,r*.82,0,7);g.stroke()}
 else if(i===2){for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k%2?r*.42:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath()}
 else if(i===3){g.moveTo(0,-r);g.lineTo(r*.75,0);g.lineTo(0,r);g.lineTo(-r*.75,0);g.closePath()}
 else if(i===4)g.rect(-r*.8,-r*.8,r*1.6,r*1.6);else if(i===5){g.rect(-r*.28,-r,r*.56,r*2);g.rect(-r,-r*.28,r*2,r*.56)}else if(i===6){for(let k=0;k<6;k++){const a=k*Math.PI/3;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()}else{for(let k=0;k<3;k++){const a=-Math.PI/2+k*2*Math.PI/3;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()}
 if(i!==1)g.fill();
 const d=g.getImageData(0,0,N,N).data;let A=new Float32Array(N*N);for(let k=0;k<N*N;k++)A[k]=d[4*k]/255;
 for(let pass=0;pass<3;pass++){const T=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0,c=0;for(let o=-2;o<=2;o++){const xx=x+o;if(xx>=0&&xx<N){s+=A[y*N+xx];c++}}T[y*N+x]=s/c}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0,c=0;for(let o=-2;o<=2;o++){const yy=y+o;if(yy>=0&&yy<N){s+=T[yy*N+x];c++}}A[y*N+x]=s/c}}
 SHP[i]={A,N};return SHP[i]}
function sampleMap(m,x,y){const N=m.N,fx=(x*.5+.5)*(N-1),fy=(y*.5+.5)*(N-1);if(fx<0||fy<0||fx>N-1||fy>N-1)return 0;const x0=Math.floor(fx),y0=Math.floor(fy),x1=Math.min(N-1,x0+1),y1=Math.min(N-1,y0+1),tx=fx-x0,ty=fy-y0,A=m.A;
 return (A[y0*N+x0]*(1-tx)+A[y0*N+x1]*tx)*(1-ty)+(A[y1*N+x0]*(1-tx)+A[y1*N+x1]*tx)*ty}
function stampProfile(st,u,v,R){
 const r=Math.sqrt(u*u+v*v)/R,tri=x=>1-2*Math.abs(x-Math.round(x));
 switch(st.t){
  case 'bump':case 'dent':case 'crush':case 'press':{
   const W=(st.wild??70)/100,q=st.seed%997,asp=.75+.58*h2(q,1,2),uu=u/asp,vv=v*asp,ang=Math.atan2(vv,uu);
   const wob=1+W*(.38*noise3(Math.cos(ang)*1.2+q,Math.sin(ang)*1.2,q*.1)+.18*noise3(Math.cos(ang)*3.1+q,Math.sin(ang)*3.1,q*.2+5)+.08*noise3(Math.cos(ang)*7+q,Math.sin(ang)*7,q*.3+9));
   const rr=Math.sqrt(uu*uu+vv*vv)/(R*Math.max(.35,wob));if(rr>=1.12)return 0;
   const ox=(h2(q,3,4)-.5)*.7*W*R,oy=(h2(q,5,6)-.5)*.7*W*R,rc=Math.min(1,Math.hypot(u-ox,v-oy)/(R*1.05));
   const cs=R*(1-.4*W),cr=worley(u/cs+q*.37,v/cs-q*.21,q),crease=Math.min(1,cr*1.5);
   const rid=1-Math.abs(noise3(u/(R*.75)+q,v/(R*.75),q*.5));
   let f;
   if(st.t==='press'){const m=sm01((1-rr)/(.08+.1*(1-W)));f=-m*(.75+.25*(1-rc))*(1+W*.55*(crease-.5)-W*.25*rid*rid)+.18*Math.exp(-(((rr-1.04)/.07)**2))*(.6+.4*noise3(ang*2,q,1))}
   else{const m=sm01((1-rr)/(.45-.25*W)),core=(1-rc)**(1.2+.8*(1-W));f=m*(.3+.7*core);
    const crumple=W*(.8*(crease-.45)-.25*rid**3);f=f*(1+crumple*(st.t==='crush'?1.8:1.1));
    if(st.t==='crush'){for(let k=0;k<3;k++){const sx=(h2(q,k,7)-.5)*1.2*R,sy=(h2(q,k,8)-.5)*1.2*R,sr=R*(.25+.25*h2(q,k,9)),d=Math.hypot(u-sx,v-sy)/sr;if(d<1)f+=(1-d*d)**2*.6*m}
     f+=W*.35*m*Math.max(0,(.35-cr))*3}
    f=st.t==='bump'?f:-f;
    if(st.t!=='bump')f+=.1*W*Math.exp(-(((rr-1.02)/.08)**2))}
   return f}
  case 'fold':{const W=(st.wild??70)/100,q=st.seed%997,ang=Math.atan2(v,u),wob=1+W*.35*noise3(Math.cos(ang)*1.4+q,Math.sin(ang)*1.4,q*.1),r2=Math.sqrt(u*u+v*v)/(R*wob);if(r2>=1)return 0;
   const env=sm01((1-r2)/.35),tw=x=>1-2*Math.abs(x-Math.floor(x)-.5);
   if(st.style===1){const a=ang*st.count/(2*Math.PI)+W*.5*noise3(r2*2+q,q,2);return env*(tw(a)*2-1)*Math.min(1,r2*3)*(.6+.4*noise3(Math.cos(ang)*2,Math.sin(ang)*2,q))}
   const uw=u+W*R*.4*noise3(u/R*1.3+q,v/R*1.3,q*.7),vw=v+W*R*.25*noise3(u/R+q*2,v/R,q);const ph=uw*st.count/(2*R);
   const amp=.55+.45*noise3(vw/R*1.8+q,ph*.5,3.3),sharp=tw(ph)*2-1;return env*amp*(sharp+W*.3*(worley(u/(R*.35)+q,v/(R*.35),q)-.4))}
  case 'kink':{const W=(st.wild??70)/100,q=st.seed%997,vw=v-W*R*.3*noise3(u/R*1.2+q,q,2),side=vw>0?1:.5+.45*h2(q,2,3),s2=Math.abs(vw)*side/R;
   const along=1-(u/(R*(1+W*.3*noise3(q,v/R,4))))**2;if(along<=0||s2>=1)return 0;
   return -((1-s2)**1.6)*Math.min(1,along*1.6)*(1+W*.5*(worley(u/(R*.3)+q,v/(R*.3),q)-.4))}
  case 'scratch':{const Lh=R,wd=st.width/2,du=Math.max(-Lh,Math.min(Lh,u)),vv=v+noise3(u*.15+st.seed%97,st.seed%13,1.7)*wd*.8,d=Math.sqrt((u-du)**2+vv*vv),s=d/wd;
   const end=sm01((Lh-Math.abs(u))/(wd*3+1e-6));const g=s<1?-(1-s*s):0,rim=.3*Math.exp(-(((s-1.45)/.35)**2));return (g+rim)*end}
  case 'knurl':{const W=(st.wild??60)/100,q=st.seed%997,asp=.55+.35*h2(q,4,5),sk=(h2(q,6,7)-.5)*.5*W;
   const uw=u+W*R*.12*noise3(u/R*1.5+q,v/R*1.5,q*.3)+sk*v,vw=v+W*R*.12*noise3(u/R*1.5,v/R*1.5+q,q*.6)+W*R*.15*(u/R)**2*(h2(q,8,9)-.5)*2;
   const ex=1+W*.18*noise3(Math.atan2(vw,uw)*1.5+q,q,1),d=Math.max(Math.abs(uw)/R,Math.abs(vw)/(R*asp))/ex;if(d>=1)return 0;
   const m=sm01((1-d)/(.05+.06*W)),p=st.pitch;u=uw;v=vw;let pat;if(st.style===1)pat=tri(u/p);else{const a=(u+v)/(p*Math.SQRT2),b=(u-v)/(p*Math.SQRT2);pat=Math.min(tri(a),tri(b))}return -(1-pat)*m*(1-W*.35*(.5+.5*noise3(u/(R*.5)+q,v/(R*.5),2.2)))}
  case 'emboss':{const h=sampleMap(shapeMap(st.shape|0),u/R,v/R);return st.relief===1?-h:h}
  case 'punch':case 'slot':case 'open':case 'rusthole':{const m=holeMask(st,u,v,R),rim=st.t==='rusthole'?rustRim(st,u,v,R)*(1-m):0;
   if(st.bl)return -m-rim*Math.min(.5,.5*st.depth)/Math.max(st.depth,.1);return -rim*.6}
  case 'text':case 'image':{const m=ownMap(st);if(!m)return 0;const X=-u/R,Y=v/R,a=smp(m,m.A,X,Y);
   if(!st.sty)return st.rel?a:-a;
   const b=Math.min(1,smp(m,m.B,X,Y)*m.bk),c=smp(m,m.C,X,Y),t=smp(m,m.T,X,Y)||1,W=(st.wild??50)/100;
   return -(.4*a+.6*b)*t*(1-W*.12*(.5+.5*noise3(u/R*9+st.seed%97,v/R*9,2.1)))+Math.max(0,c-a*1.3)*.5*(1+W*.6*noise3(u/R*7+st.seed%89,v/R*7,1.3))}
  case 'drip':return dripProfile(st,u,v,R);
  case 'rust':{const e=1+.28*noise3(u/R*2+st.seed%31,v/R*2,3.1),rp=r/e;if(rp>=1.15)return 0;const m=sm01((1-rp)/.3),k=1/(R*.13),thr=.55-st.density/100*.5;
   const n1=noise3(u*k+st.seed%53,v*k,st.seed%7),pit=sm01((n1-thr)/.22),rough=.5+.5*noise3(u*k*3,v*k*3,9.3);return -(pit*.85+rough*.15)*m}
 }return 0;
}

/* Farbspritzer: erhabene Insel + Läufer Richtung Druckunterseite. DG = Schwerkraft im (u,v)-System + Stärke */
let DG=[0,1,1];
function smax(a,b,k){const h=Math.max(0,Math.min(1,.5+.5*(a-b)/k));return b+(a-b)*h+k*h*(1-h)}
function dripProfile(st,u,v,R){
 const q=st.seed%997,[gu,gv,gs]=DG,a=u*gu+v*gv,b=v*gu-u*gv,run=(st.run??25)*gs,nr=st.runs??1;
 if(a<-R*1.9||a>R*1.9+run+R||Math.abs(b)>R*2)return 0;
 // Insel
 const asp=.8+.4*h2(q,1,2),ang=Math.atan2(a,b*asp);
 const wob=1+.13*noise3(Math.cos(ang)*.6+q,Math.sin(ang)*.6,q*.1)+.03*noise3(Math.cos(ang)*1.4+q,Math.sin(ang)*1.4,q*.2+4);
 const rr=Math.hypot(b*asp,a)/(R*Math.max(.45,wob));
 let f=0;if(rr<1.08){const x=Math.min(1,rr),dome=Math.sqrt(1-.88*x*x),foot=sm01((1.08-rr)/.2);f=dome*foot*(1+.12*Math.max(-1,Math.min(1,a/R)))}
 // Spritzpunkte
 const ns=Math.floor(h2(q,3,4)*5);for(let k=0;k<ns;k++){const an=h2(q,k,11)*6.283,di=R*(1.15+.55*h2(q,k,12)),sr=R*(.05+.1*h2(q,k,13)),d=Math.hypot(b-Math.cos(an)*di,a-Math.sin(an)*di)/sr;if(d<1)f=Math.max(f,(1-d*d)**1.5*.5)}
 // Läufer
 if(nr>0&&run>.5){const n=nr===1?1+Math.floor(h2(q,5,6)*2):2+Math.floor(h2(q,5,7)*3);
  for(let k=0;k<n;k++){const hk=h2(q,k,21),b0=(n===1?(hk-.5)*.6:((k+.5)/n-.5)*1.3+(hk-.5)*.3)*R,
    a0=R*(.1+.25*h2(q,k,22)),Lk=run*(.3+.7*h2(q,k,23)),w0=Math.max(.7,R*(.11+.1*h2(q,k,24))),hh=.55+.25*h2(q,k,25);
   if(a<a0-w0*2||a>a0+Lk+w0*3)continue;const t=Math.max(0,Math.min(1,(a-a0)/Lk));
   const bc=b0+w0*(.25+.55*t)*noise3(a/(9+6*hk)+q+k*7.1,k*3.3,q*.13),w=w0*(1-.4*t),s2=Math.abs(b-bc)/w;
   const ne=1-sm01((a-a0)/(R*.9)),wn=w*(1+1.3*ne),sn=Math.abs(b-bc)/wn;
   if(a<=a0+Lk&&sn<1){const g=(1-sn*sn)**.75*sm01((1-sn)/.35)*hh*(1-.15*t)*(1+.35*ne)*sm01((a-a0+2*w0)/(2*w0));f=smax(f,g,.18)}
   const ab=(a-(a0+Lk))/(w*1.7),bb=(b-bc)/(w*1.45),d=ab*ab+bb*bb;if(d<1)f=smax(f,Math.sqrt(1-d)*sm01((1-d)/.4)*hh*1.2,.25)}}
 return f}
/* ---------- Textur (Höhenbild rund ums Objekt) ---------- */
const TEXD={},TEXN={};let texTV={k:'',v:null},texRad={id:null};
function texData(id,soft){const T=TEXD[id];if(!T)return null;const r=Math.round(soft);if(!T.b[r])T.b[r]=blurA(T.A,T.w,T.h,r);return T}
function texSample(T,arr,s,t){const mi=x=>{x=x%2;if(x<0)x+=2;return x>1?2-x:x};const fx=mi(s)*(T.w-1),fy=(1-mi(t))*(T.h-1),x0=fx|0,y0=fy|0,x1=Math.min(T.w-1,x0+1),y1=Math.min(T.h-1,y0+1),tx=fx-x0,ty=fy-y0,w=T.w;
 return (arr[y0*w+x0]*(1-tx)+arr[y0*w+x1]*tx)*(1-ty)+(arr[y1*w+x0]*(1-tx)+arr[y1*w+x1]*tx)*ty}
function texValues(){
 const f=S.fx.tex,T=texData(S.texImg,f.soft);if(!T)return null;
 const k=[base.id,S.texImg,f.map,f.fit,f.scale,f.rot,f.off,f.soft,f.inv,S.zb,S.zt].join('|');if(texTV.k===k)return texTV.v;
 const P=base.pos,Nb=base.nrm,n=P.length/3,H=base.H,zb=Math.min(S.zb,H*.45),zt=Math.min(S.zt,H*.45),Ht=Math.max(1,H-zb-zt),asp=T.w/T.h,arr=T.b[Math.round(f.soft)],sc=f.scale/100;
 const ra=f.rot*Math.PI/180,cr=Math.cos(ra),sr=Math.sin(ra),rot=(s,t)=>[(s-.5)*cr-(t-.5)*sr+.5,(s-.5)*sr+(t-.5)*cr+.5],V=new Float32Array(n);
 let mn=[1e30,1e30,1e30],mx=[-1e30,-1e30,-1e30];for(let i=0;i<P.length;i+=3)for(let c=0;c<3;c++){const v=P[i+c];if(v<mn[c])mn[c]=v;if(v>mx[c])mx[c]=v}
 const mean=T.mean,val=(s,t)=>{const [a,b]=rot(s,t);let h=texSample(T,arr,a,b);if(f.inv)h=1-h;return h-(f.inv?1-mean:mean)};
 if(f.map===0){ // rundum
  let rs=0,c=0;for(let i=0;i<n;i++){const y=P[3*i+1];if(y>=zb&&y<=H-zt){rs+=Math.hypot(P[3*i],P[3*i+2]);c++}}const C=2*Math.PI*(c?rs/c:base.R);
  let ku,kv;if(f.fit===1){ku=1/sc;kv=1/sc}else{const tw=Ht*sc*asp;const k=Math.max(2,2*Math.round(C/tw/2));ku=k;kv=Ht/((C/k)/asp)}
  const o=f.off/100*2;
  for(let i=0;i<n;i++){const x=P[3*i],y=P[3*i+1],z=P[3*i+2],ny=Math.abs(Nb[3*i+1]),w=clamp01((.97-ny)/.3);if(!w)continue;
   const s=(Math.atan2(z,x)/(2*Math.PI)+.5)*ku+o,t=(y-zb)/Ht*kv;V[i]=val(s,t)*w}}
 else{ // projiziert, weich überblendet
  const ex=[mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]],M=Math.max(ex[0],ex[1],ex[2])*sc,o=f.off/100;
  const S2=(a,b,ea,eb)=>f.fit===1?[a/(ea*sc)+o,b/(eb*sc)]:[a/M+o,b/M];
  for(let i=0;i<n;i++){const x=P[3*i]-mn[0],y=P[3*i+1]-mn[1],z=P[3*i+2]-mn[2];let wx=Nb[3*i]**4,wy=Nb[3*i+1]**4,wz=Nb[3*i+2]**4;const sw=wx+wy+wz||1;wx/=sw;wy/=sw;wz/=sw;let h=0;
   if(wx>.01){const [a,b]=S2(z,y,ex[2],ex[1]);h+=wx*val(a,b)}if(wy>.01){const [a,b]=S2(x,z,ex[0],ex[2]);h+=wy*val(a,b)}if(wz>.01){const [a,b]=S2(x,y,ex[0],ex[1]);h+=wz*val(a,b)}V[i]=h}}
 texTV={k,v:V};return V}
function applyTex(out){const f=S.fx.tex;if(!f||!f.on||!f.amp||!S.texImg||!TEXD[S.texImg])return;const V=texValues();if(!V||V.length*3!==out.length)return;
 const B=base.pos,H=base.H,zb=Math.min(S.zb,H*.45),zt=Math.min(S.zt,H*.45),fade=Math.max(1,H*.025),a=f.amp;
 for(let i=0,q=0;i<V.length;i++,q+=3){const v=V[i];if(!v)continue;const w=zoneW(B[q+1],H,zb,zt,fade);if(!w)continue;const m=v*a*w;out[q]+=N0[q]*m;out[q+1]+=N0[q+1]*m;out[q+2]+=N0[q+2]*m}}
const texIn=document.createElement('input');texIn.type='file';texIn.accept='image/jpeg,image/png,image/webp,.jpg,.jpeg,.png';texIn.style.display='none';document.body.appendChild(texIn);
texIn.addEventListener('change',e=>{const fl=e.target.files[0];e.target.value='';if(!fl)return;busy(L('Textur wird gelesen …','Reading texture …'));const url=URL.createObjectURL(fl),im=new Image();
 im.onload=async()=>{URL.revokeObjectURL(url);await applyTexImage(im,fl.name,'t'+Date.now().toString(36));toast(L('Textur geladen: ','Texture loaded: ')+fl.name)};
 im.onerror=()=>{URL.revokeObjectURL(url);unbusy();toast(L('Die Datei ließ sich nicht lesen. Bitte JPEG oder PNG verwenden.','The file could not be read. Please use JPEG or PNG.'))};im.src=url});
/* ---------- Textur-Bibliothek (im Browser gespeichert) ---------- */
async function applyTexImage(im,name,id){
 if(!TEXD[id]){let w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;const s=Math.min(1,1024/Math.max(w,h));w=Math.max(2,Math.round(w*s));h=Math.max(2,Math.round(h*s));const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(im,0,0,w,h);
  const d=g.getImageData(0,0,w,h).data,A=new Float32Array(w*h);let sm=0;for(let i=0;i<w*h;i++){A[i]=(.2126*d[4*i]+.7152*d[4*i+1]+.0722*d[4*i+2])/255;sm+=A[i]}
  TEXD[id]={A,w,h,mean:sm/(w*h),b:{}}}
 TEXN[id]=name;S.texImg=id;S.fx.tex.on=true;sel='tex';
 if(M&&!fineOn){fineOn=true;busy(L('Feines Netz für die Textur wird vorbereitet …','Preparing a fine mesh for the texture …'));await tick();await rebuild(false)}else unbusy();
 renderTiles();renderDetail();req();commit()}
const TLIB={list:[],cat:'',db:null};
function tdb(){return TLIB.db||(TLIB.db=new Promise((res,rej)=>{const r=indexedDB.open('orgdef-texlib',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('meta',{keyPath:'id'});d.createObjectStore('img')};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))}
async function texLibLoad(){try{const d=await tdb();TLIB.list=await new Promise((res,rej)=>{const q=d.transaction('meta').objectStore('meta').getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>rej(q.error)});
 TLIB.list.sort((a,b)=>(a.cat+a.name).localeCompare(b.cat+b.name,'de',{numeric:true}));if(sel==='tex')renderDetail()}catch(e){console.warn(e)}}
async function texLibAdd(files){const IMG=/\.(jpe?g|png|webp|gif|bmp)$/i,fl=[...files].filter(f=>IMG.test(f.name));
 if(!fl.length){toast(L('In diesem Ordner sind keine JPEG- oder PNG-Bilder.','No JPEG or PNG images in this folder.'));return}
 const have=new Set(TLIB.list.map(x=>x.key));let n=0,skip=0,bad=0;const d=await tdb();
 for(let i=0;i<fl.length;i++){const f=fl[i],rel=f.webkitRelativePath||f.name,key=rel+'|'+f.size;if(have.has(key)){skip++;continue}
  busy(L(`Bibliothek wird angelegt … ${i+1} von ${fl.length}`,`Building library … ${i+1} of ${fl.length}`));if(i%4===0)await tick();
  try{const bm=await createImageBitmap(f),s=Math.min(1,1024/Math.max(bm.width,bm.height)),w=Math.max(2,Math.round(bm.width*s)),h=Math.max(2,Math.round(bm.height*s));
   const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(bm,0,0,w,h);
   const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.9));const tc=document.createElement('canvas'),ts=112/Math.max(w,h);tc.width=Math.max(1,Math.round(w*ts));tc.height=Math.max(1,Math.round(h*ts));tc.getContext('2d').drawImage(cv,0,0,tc.width,tc.height);
   const parts=rel.split('/'),cat=parts.length>2?parts[parts.length-2]:(parts.length>1?parts[0]:''),id='L'+Date.now().toString(36)+i,m={id,key,name:f.name.replace(/\.[^.]+$/,''),cat,thumb:tc.toDataURL('image/jpeg',.8)};
   await new Promise((res,rej)=>{const t=d.transaction(['meta','img'],'readwrite');t.objectStore('meta').put(m);t.objectStore('img').put(blob,id);t.oncomplete=res;t.onerror=()=>rej(t.error)});
   TLIB.list.push(m);have.add(key);n++}catch(e){bad++}}
 unbusy();TLIB.list.sort((a,b)=>(a.cat+a.name).localeCompare(b.cat+b.name,'de',{numeric:true}));renderDetail();
 toast(L(`${n} Texturen aufgenommen`,`${n} textures added`)+(skip?L(`, ${skip} schon vorhanden`,`, ${skip} already there`):'')+(bad?L(`, ${bad} nicht lesbar`,`, ${bad} unreadable`):'')+'.')}
async function texLibUse(id){const m=TLIB.list.find(x=>x.id===id);if(!m)return;if(TEXD[id]){applyTexImage(null,m.name,id);return}
 busy(L('Textur wird gelesen …','Reading texture …'));await tick();
 try{const d=await tdb(),blob=await new Promise((res,rej)=>{const q=d.transaction('img').objectStore('img').get(id);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});const bm=await createImageBitmap(blob);await applyTexImage(bm,m.name,id)}
 catch(e){unbusy();toast(L('Diese Textur ließ sich nicht laden.','This texture could not be loaded.'))}}
async function texLibClear(){if(!confirmBox)return;const d=await tdb();await new Promise((res,rej)=>{const t=d.transaction(['meta','img'],'readwrite');t.objectStore('meta').clear();t.objectStore('img').clear();t.oncomplete=res;t.onerror=()=>rej(t.error)});TLIB.list=[];TLIB.cat='';renderDetail();toast(L('Bibliothek geleert.','Library cleared.'))}
let confirmBox=false;
function texLibHTML(){const cats=[...new Set(TLIB.list.map(x=>x.cat))].filter(Boolean),c=cats.includes(TLIB.cat)?TLIB.cat:'',items=TLIB.list.filter(x=>!c||x.cat===c);
 return `<div class="sub" style="display:flex;justify-content:space-between;align-items:center">${L('Bibliothek','Library')} · ${TLIB.list.length}<span style="display:flex;gap:4px"><button class="chip tlb" id="tlibadd">${L('Ordner wählen …','Choose folder …')}</button>${TLIB.list.length?`<button class="chip tlb" id="tlibclr">${confirmBox?L('Wirklich leeren?','Really clear?'):L('Leeren','Clear')}</button>`:''}</span></div>`+
 (TLIB.list.length?(cats.length>1?`<div class="tlcats"><button class="chip tlb${c?'':' act'}" data-tcat="">${L('Alle','All')}</button>${cats.map(k=>`<button class="chip tlb${c===k?' act':''}" data-tcat="${k.replace(/"/g,'&quot;')}">${k.replace(/</g,'&lt;')}</button>`).join('')}</div>`:'')+
  `<div class="tlgrid">${items.map(x=>`<button class="tli${S.texImg===x.id?' act':''}" data-tid="${x.id}" title="${x.name.replace(/"/g,'&quot;')}" aria-label="${x.name.replace(/"/g,'&quot;')}"><img src="${x.thumb}" alt=""></button>`).join('')}</div>`
 :`<p class="hint">${L('Wähle einmal einen Ordner mit Graustufenbildern. Sie bleiben in diesem Browser gespeichert; Unterordner werden zu Kategorien.','Choose a folder of grayscale images once. They stay stored in this browser; subfolders become categories.')}</p>`)}
const dirIn=document.createElement('input');dirIn.type='file';dirIn.multiple=true;dirIn.setAttribute('webkitdirectory','');dirIn.style.display='none';document.body.appendChild(dirIn);
dirIn.addEventListener('change',e=>{const fs=[...e.target.files];e.target.value='';if(fs.length)texLibAdd(fs)});
texLibLoad();


/* ---------- Löcher, Text, Bild ---------- */
var CUTB=null,cutOn=false;
const HOLES=['punch','slot','open','rusthole'],PSH=[0,4,6,7,2,3,5],clamp01=x=>x<0?0:x>1?1:x;
function isHole(st){return HOLES.includes(st.t)}
function isThru(st){return HOLES.includes(st.t)&&!st.bl}
function needsDetail(st){return HOLES.includes(st.t)||st.t==='text'||st.t==='image'||st.t==='drip'}
function detailSites(){return (S.stamps||[]).filter(needsDetail).map(st=>{const R=st.size/2,own=st.t==='text'||st.t==='image';
 if(st.t==='drip'){const rn=st.run??25,w=Math.max(.7,R*.11);return {x:st.p[0],y:st.p[1]-rn*.45,z:st.p[2],r:R*1.9+rn*.6,L:Math.min(.45,Math.max(.2,w/3))}}
 const Lq=st.t==='text'?st.size/(Math.max(1,[...(st.text||'')].length)*22):st.t==='image'?st.size/130:st.t==='slot'?Math.min(st.sw,st.size)/8:st.size/90;
 return {x:st.p[0],y:st.p[1],z:st.p[2],r:R*(own?1.2:st.t==='open'||st.t==='rusthole'?1.6:1.15)+.6,L:Math.min(.45,Math.max(.14,Lq))}})}
function holeMask(st,u,v,R){
 const q=st.seed%997,W=(st.wild??60)/100;
 if(st.t==='punch'||st.t==='slot')return holeSD(st,u,v,R).d<0?1:0;
 const ang=Math.atan2(v,u),ca=Math.cos(ang),sa=Math.sin(ang);
 if(st.t==='open'){const wob=1+W*(.34*noise3(ca*1.3+q,sa*1.3,q*.1)+.16*noise3(ca*3.2+q,sa*3.2,q*.2+5)+.07*noise3(ca*8+q,sa*8,q*.3+9));
  const rr=Math.hypot(u,v)/(R*Math.max(.3,wob))+W*.12*(worley(u/(R*.22)+q,v/(R*.22),q)-.35);return clamp01((1-rr)*R/.4+.5)}
 const k=1/(R*.2),n=.6*noise3(u*k+q,v*k,q*.3)+.3*noise3(u*k*2.3+5,v*k*2.3,q+4)+.15*noise3(u*k*5.5,v*k*5.5,q+9);
 const e=1+.3*W*noise3(ca*1.5+q,sa*1.5,2.2),rr=Math.hypot(u,v)/(R*e),den=(st.density??55)/100;
 return clamp01(((1-rr)*(.55+.6*den)+.5*n*(.4+W)-.18)/.05+.5)}
const PPOLY={};
function punchPoly(k){if(PPOLY[k])return PPOLY[k];let p=[];const ng=(n,r,a0,f)=>{for(let i=0;i<n;i++){const a=a0+i*2*Math.PI/n,q=f?f(i):r;p.push([Math.cos(a)*q,Math.sin(a)*q])}};
 if(k===0)ng(96,1,0);else if(k===1)p=[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]];else if(k===2)ng(6,1,0);else if(k===3)ng(3,1,-Math.PI/2);
 else if(k===4)ng(10,1,-Math.PI/2,i=>i%2?.42:1);else if(k===5)p=[[0,-1],[.75,0],[0,1],[-.75,0]];
 else p=[[.28,-1],[.28,-.28],[1,-.28],[1,.28],[.28,.28],[.28,1],[-.28,1],[-.28,.28],[-1,.28],[-1,-.28],[-.28,-.28],[-.28,-1]];
 return PPOLY[k]=p}
function holeSD(st,u,v,R){
 if(st.t==='slot'){const hw=Math.min(st.sw,st.size)/2,Lh=Math.max(0,R-hw),du=Math.max(-Lh,Math.min(Lh,u)),dx=u-du,l=Math.hypot(dx,v);if(l<1e-9)return {d:-hw,px:du,py:hw};return {d:l-hw,px:du+dx/l*hw,py:v/l*hw}}
 const P=punchPoly(st.shape|0),n=P.length;let bd=Infinity,bx=0,by=0,ins=false;
 for(let i=0,j=n-1;i<n;j=i++){const ax=P[j][0]*R,ay=P[j][1]*R,cx=P[i][0]*R,cy=P[i][1]*R;
  if((cy>v)!==(ay>v)&&u<(ax-cx)*(v-cy)/(ay-cy)+cx)ins=!ins;
  const ex=cx-ax,ey=cy-ay,t=Math.max(0,Math.min(1,((u-ax)*ex+(v-ay)*ey)/(ex*ex+ey*ey||1))),qx=ax+ex*t,qy=ay+ey*t,d=(u-qx)**2+(v-qy)**2;if(d<bd){bd=d;bx=qx;by=qy}}
 const d=Math.sqrt(bd);return {d:ins?-d:d,px:bx,py:by}}
function rustRim(st,u,v,R){const q=st.seed%997,rr=Math.hypot(u,v)/R;if(rr>1.55)return 0;const env=sm01((1.55-rr)/.5),k=1/(R*.1),n=noise3(u*k+q,v*k,q*.7),pit=sm01((n+.1)/.4),rough=.5+.5*noise3(u*k*3,v*k*3,7.7);return env*(pit*.8+rough*.2)}
// Höhenbilder für Text und eigene Bilder
const OM=new Map(),IMGS={},IMGN={},IMGEL={};
function blurA(A,w,h,r){if(r<1)return A.slice();let a=A.slice(),b=new Float32Array(A.length);
 for(let pass=0;pass<3;pass++){for(let y=0;y<h;y++){let s=0;const o=y*w;for(let x=-r;x<=r;x++)s+=a[o+Math.min(w-1,Math.max(0,x))];for(let x=0;x<w;x++){b[o+x]=s/(2*r+1);s+=a[o+Math.min(w-1,x+r+1)]-a[o+Math.max(0,x-r)]}}
  for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=b[Math.min(h-1,Math.max(0,y))*w+x];for(let y=0;y<h;y++){a[y*w+x]=s/(2*r+1);s+=b[Math.min(h-1,y+r+1)*w+x]-b[Math.max(0,y-r)*w+x]}}}
 return a}
function finishMap(A,w,h,kpx,r1,T){const A0=blurA(A,w,h,1),B=blurA(A,w,h,r1),C=blurA(A,w,h,Math.round(r1*2.3));let bm=0;for(let i=0;i<B.length;i++)if(B[i]>bm)bm=B[i];
 return {A:A0,B,C,T,Nx:w,Ny:h,k:kpx,bk:1/Math.max(.2,bm*.85),sx:(w/2)/kpx,sy:(h/2)/kpx}}
function smp(m,arr,X,Y){const fx=(m.Nx-1)/2+X*m.k,fy=(m.Ny-1)/2+Y*m.k;if(fx<0||fy<0||fx>m.Nx-1||fy>m.Ny-1)return 0;const N=m.Nx,x0=fx|0,y0=fy|0,x1=Math.min(N-1,x0+1),y1=Math.min(m.Ny-1,y0+1),tx=fx-x0,ty=fy-y0;
 return (arr[y0*N+x0]*(1-tx)+arr[y0*N+x1]*tx)*(1-ty)+(arr[y1*N+x0]*(1-tx)+arr[y1*N+x1]*tx)*ty}
const FONTS=['700 120px "Helvetica Neue", Helvetica, Arial, sans-serif','700 120px Georgia, "Times New Roman", serif','700 120px "Courier New", Courier, monospace','900 120px Impact, "Arial Black", sans-serif'];
function ownKey(st){const sd=st.sty?[st.seed%9973,st.wild]:[0,0];return st.t==='text'?['t',st.text,st.font|0,st.sty|0,...sd].join('|'):['i',st.img,st.con|0,st.inv|0,st.sty|0,...sd].join('|')}
function ownMap(st){const k=ownKey(st);let m=OM.get(k);if(m)return m;if(OM.size>40)OM.clear();m=st.t==='text'?buildText(st):buildImage(st);if(m)OM.set(k,m);return m}
function buildText(st){
 const chars=[...((st.text||'').slice(0,40)||' ')],W=st.sty?(st.wild??50)/100:0,q=st.seed%9973;
 const cv=document.createElement('canvas'),g=cv.getContext('2d');g.font=FONTS[st.font|0];
 const gap=st.sty?14:0,ws=chars.map(c=>g.measureText(c).width+gap),tw=Math.max(1,ws.reduce((a,b)=>a+b,0)-gap),ch=120,cl=Math.max(tw,ch);
 const sc=Math.min(1,700/cl),pad=Math.ceil(cl*.1+30),w=Math.ceil((tw+2*pad)*sc),h=Math.ceil((ch+2*pad)*sc);
 cv.width=w;cv.height=h;g.fillStyle='#000';g.fillRect(0,0,w,h);g.scale(sc,sc);g.font=FONTS[st.font|0];g.fillStyle='#fff';g.textBaseline='middle';g.textAlign='center';
 let x=pad;const cen=[];
 chars.forEach((c,i)=>{const cw=ws[i]-gap,cx=x+cw/2,cy=pad+ch/2+(st.sty?(h2(q,i,1)-.5)*ch*.12*W:0),rot=st.sty?(h2(q,i,2)-.5)*.22*W:0;
  g.save();g.translate(cx,cy);g.rotate(rot);g.fillText(c,0,ch*.04);g.restore();cen.push([cx*sc,cy*sc,Math.max(cw,40)*sc/2,h2(q,i,3)*6.283]);x+=ws[i]});
 const d=g.getImageData(0,0,w,h).data,A=new Float32Array(w*h),T=new Float32Array(w*h).fill(1);for(let i=0;i<w*h;i++)A[i]=d[4*i]/255;
 if(st.sty){for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){let bi=0,bd=1e9;for(let i=0;i<cen.length;i++){const dd=Math.abs(xx-cen[i][0]);if(dd<bd){bd=dd;bi=i}}const c=cen[bi],gq=((xx-c[0])*Math.cos(c[3])+(y-c[1])*Math.sin(c[3]))/c[2];T[y*w+xx]=1-W*.5*clamp01(.5-.5*gq)}}
 return finishMap(A,w,h,cl*sc/2,Math.max(1,Math.round(8*sc)),T)}
function imgEl(id){if(!IMGS[id])return null;let e=IMGEL[id];if(!e){e=IMGEL[id]=new Image();e.onload=()=>{stS.clear();pvKey='';if(stampOn||sel==='stamp')drawPreview();finishStamps(false)};e.src=IMGS[id]}return e.complete&&e.naturalWidth?e:null}
function buildImage(st){const el=imgEl(st.img);if(!el)return null;const iw=el.naturalWidth,ih=el.naturalHeight,cl=Math.max(iw,ih),pad=Math.ceil(cl*.08+12),w=iw+2*pad,h=ih+2*pad;
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.drawImage(el,pad,pad);const d=g.getImageData(0,0,w,h).data,A=new Float32Array(w*h),T=new Float32Array(w*h).fill(1);
 for(let i=0;i<w*h;i++){const l=d[4*i]/255,al=d[4*i+3]/255;let m=al*(st.inv?l:1-l);if(!st.con)m=m>.5?1:0;A[i]=m}
 if(st.sty){const W=(st.wild??40)/100,q=st.seed%9973,an=h2(q,7,8)*6.283,ca=Math.cos(an),sa=Math.sin(an);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const gq=((x-w/2)*ca+(y-h/2)*sa)/(cl/2);T[y*w+x]=1-W*.5*clamp01(.5-.5*gq)}}
 return finishMap(A,w,h,cl/2,Math.max(1,Math.round(cl*.012)),T)}
const imgIn=document.createElement('input');imgIn.type='file';imgIn.accept='image/png,image/jpeg,image/svg+xml,image/webp,image/gif,.svg';imgIn.style.display='none';document.body.appendChild(imgIn);
imgIn.addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const url=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{let w=im.naturalWidth||512,h=im.naturalHeight||512;const lg=Math.max(w,h),tl=lg>420?420:lg<240?240:lg,s=tl/lg;w=Math.max(1,Math.round(w*s));h=Math.max(1,Math.round(h*s));
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.drawImage(im,0,0,w,h);const id=g.getImageData(0,0,w,h),D=id.data;
  for(let i=0;i<D.length;i+=4){const l=Math.round(.2126*D[i]+.7152*D[i+1]+.0722*D[i+2]);D[i]=D[i+1]=D[i+2]=l}g.putImageData(id,0,0);URL.revokeObjectURL(url);
  const key='i'+Date.now().toString(36);IMGS[key]=cv.toDataURL('image/png');IMGN[key]=f.name;
  const editing=selSt>=0&&S.stamps[selSt],P=editing?S.stamps[selSt]:scfg().image;P.img=key;
  imgEl(key);renderStamp();if(editing){commit();saveProt()}toast(L('Bild geladen – jetzt aufs Objekt klicken.','Image loaded – now click the object.'))};
 im.onerror=()=>{URL.revokeObjectURL(url);toast(L('Das Bild ließ sich nicht lesen.','The image could not be read.'))};im.src=url});
// Durchgangslöcher: Wandstärke, Lage im verformten Objekt, Vorschau
const _ray=new THREE.Ray();
function wallThick(p,n){if(!geoV.attributes.position)return null;if(!geoV.boundsTree)geoV.computeBoundsTree({indirect:true});else if(bvhStale)geoV.boundsTree.refit();bvhStale=false;
 _ray.origin.set(p[0]+n[0]*.5,p[1]+n[1]*.5,p[2]+n[2]*.5);_ray.direction.set(-n[0],-n[1],-n[2]).normalize();
 let best=Infinity;for(const h of geoV.boundsTree.raycast(_ray,THREE.DoubleSide)){const fn=h.face&&h.face.normal;if(!fn)continue;if(-(fn.x*n[0]+fn.y*n[1]+fn.z*n[2])>.05&&h.distance>.6&&h.distance<best)best=h.distance}
 return best===Infinity?null:best-.5}
function nearV(p){buildGrid();const {g,cs}=stGrid,P=base.pos,gx=Math.floor(p[0]/cs),gy=Math.floor(p[1]/cs),gz=Math.floor(p[2]/cs);let bi=-1,bd=Infinity;
 for(let r=1;r<=3&&bi<0;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)for(let c=-r;c<=r;c++){const l=g.get((gx+a)+','+(gy+b)+','+(gz+c));if(l)for(const i of l){const d=(P[3*i]-p[0])**2+(P[3*i+1]-p[1])**2+(P[3*i+2]-p[2])**2;if(d<bd){bd=d;bi=i}}}
 return bi}
function holeFrame(st){if(!OUT0||!N0)return null;const i=nearV(st.p);if(i<0)return null;const q=3*i,B=base.pos,c=[OUT0[q]+st.p[0]-B[q],OUT0[q+1]+st.p[1]-B[q+1],OUT0[q+2]+st.p[2]-B[q+2]];
 let nx=N0[q],ny=N0[q+1],nz=N0[q+2];const ln=Math.hypot(nx,ny,nz)||1;nx/=ln;ny/=ln;nz/=ln;
 let rx=0,ry=1,rz=0;if(Math.abs(ny)>.9){rx=1;ry=0}
 let e1x=ny*rz-nz*ry,e1y=nz*rx-nx*rz,e1z=nx*ry-ny*rx;const l1=Math.hypot(e1x,e1y,e1z)||1;e1x/=l1;e1y/=l1;e1z/=l1;
 const e2x=ny*e1z-nz*e1y,e2y=nz*e1x-nx*e1z,e2z=nx*e1y-ny*e1x,ca=Math.cos(st.rot*Math.PI/180),sa=Math.sin(st.rot*Math.PI/180);
 const t1=[ca*e1x+sa*e2x,ca*e1y+sa*e2y,ca*e1z+sa*e2z],t2=[ny*t1[2]-nz*t1[1],nz*t1[0]-nx*t1[2],nx*t1[1]-ny*t1[0]];
 return {c,n:[nx,ny,nz],t1,t2}}
function computeCut(out,hs){const ca=geoV.attributes.cut;if(!ca)return;const C=ca.array,src=base.cr.src,n=out.length/3;
 if(!CUTB||CUTB.length!==n)CUTB=new Float32Array(n);const cb=CUTB;cb.fill(0);
 for(const st of hs){const F=holeFrame(st);if(!F)continue;const R=st.size/2,ex=stExt(st)+1.2,ee=ex*ex,d=(st.th??st.size)+Math.max(1.5,R*.35),top=Math.max(6,R*.7),[cx,cy,cz]=F.c,[nx,ny,nz]=F.n,[ax,ay,az]=F.t1,[bx,by,bz]=F.t2,rr=ee+d*d+top*top,sr=R/(R+1.1);
  for(let i=0,q=0;i<n;i++,q+=3){const dx=out[q]-cx,dy=out[q+1]-cy,dz=out[q+2]-cz;if(dx*dx+dy*dy+dz*dz>rr)continue;const h=dx*nx+dy*ny+dz*nz;if(h>top||h<-d)continue;
   const u=dx*ax+dy*ay+dz*az,v=dx*bx+dy*by+dz*bz;if(u*u+v*v>ee)continue;let m=holeMask(st,u,v,R);if(m<=.5&&holeMask(st,u*sr,v*sr,R)>.5)m=Math.max(m,.3);if(m>cb[i])cb[i]=m}}
 for(let i=0;i<src.length;i++)C[i]=cb[src[i]];ca.needsUpdate=true;cutOn=hs.length>0}

/* Graustufen-Vorschau */
const PV={};function rollPV(t){PV[t]={seed:Math.floor(Math.random()*1e6),a:Math.random()-.5,b:Math.random()-.5,c:Math.random()-.5}}
function curStamp(){const c=scfg()[stCur];if(!PV[stCur])rollPV(stCur);const p=PV[stCur],r=c.rnd/100,st=Object.assign({},c,{t:stCur,seed:p.seed});delete st.rnd;
 st.size=+Math.max(SP.size.min,c.size*(1+p.a*.6*r)).toFixed(2);st.depth=+Math.max(SP.depth.min,c.depth*(1+p.b*.6*r)).toFixed(2);st.rot=+(((c.rot+p.c*360*r)%360+360)%360).toFixed(1);return st}
function stExt(st){const R=st.size/2;if(st.t==='drip')return R*1.9+(st.run??25)+R*.6;if(st.t==='text'||st.t==='image'){const m=ownMap(st);return R*(m?Math.max(m.sx,m.sy):1.3)}
 if(st.t==='rusthole')return R*1.6;if(st.t==='open')return R*1.5;if(st.t==='punch'||st.t==='slot')return R*1.1+.6;
 return R*(['dent','bump','crush','press','fold','kink'].includes(st.t)?2.25:1.3)+(st.t==='scratch'?st.width*2:0)}
const pvCanvas=document.createElement('canvas');pvCanvas.width=pvCanvas.height=192;const pvTex=new THREE.CanvasTexture(pvCanvas);pvTex.colorSpace=THREE.SRGBColorSpace;
const pvMesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:pvTex,transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));
pvMesh.renderOrder=12;pvMesh.visible=false;scene.add(pvMesh);let pvKey='',pvSt=null;
let PVN=null;
function drawPreview(){
 const st=curStamp();let DGp=[0,1,1];
 if(st.t==='drip'&&PVN){const n=PVN;let rx=0,ry=1,rz=0;if(Math.abs(n.y)>.9){rx=1;ry=0}
  const e1=new THREE.Vector3(n.y*rz-n.z*ry,n.z*rx-n.x*rz,n.x*ry-n.y*rx).normalize(),e2=new THREE.Vector3().crossVectors(n,e1),a=st.rot*Math.PI/180;
  const t1=e1.clone().multiplyScalar(Math.cos(a)).addScaledVector(e2,Math.sin(a)),t2=new THREE.Vector3().crossVectors(n,t1),gu=-t1.y,gv=-t2.y,gl=Math.hypot(gu,gv);
  DGp=gl>1e-4?[+(gu/gl).toFixed(3),+(gv/gl).toFixed(3),+sm01((gl-.15)/.35).toFixed(3)]:[0,1,0]}
 const k=JSON.stringify(st)+DGp;const DG0=DG;DG=DGp;try{return drawPreview0(st,k)}finally{DG=DG0}}
function drawPreview0(st,k){
 if(k!==pvKey){pvKey=k;pvSt=st;const N=pvCanvas.width,ext=stExt(st),R=st.size/2,F=new Float32Array(N*N);let fm=1e-6;
  const thru=isThru(st),Hm=thru?new Uint8Array(N*N):null;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=((x+.5)/N*2-1)*ext,v=(1-(y+.5)/N*2)*ext,f=stampProfile(st,u,v,R)||0;F[y*N+x]=f;if(Math.abs(f)>fm)fm=Math.abs(f);if(thru&&holeMask(st,u,v,R)>.5)Hm[y*N+x]=1}
  if(thru)fm=Math.max(fm,.6);
  const g=pvCanvas.getContext('2d'),im=g.createImageData(N,N),D=im.data;
  for(let i=0;i<N*N;i++){if(Hm&&Hm[i]){const x=i%N,y=(i/N)|0,c=((x>>3)+(y>>3))&1?72:28;D[4*i]=D[4*i+1]=D[4*i+2]=c;D[4*i+3]=245;continue}const f=F[i]/fm,c=Math.max(0,Math.min(255,Math.round(128+f*120)));D[4*i]=D[4*i+1]=D[4*i+2]=c;D[4*i+3]=Math.abs(F[i])>1e-4?235:0}
  g.putImageData(im,0,0);pvTex.needsUpdate=true}
 const tc=$('#stpv');if(tc){const g2=tc.getContext('2d');g2.clearRect(0,0,tc.width,tc.height);g2.fillStyle='#8a8a8a';g2.fillRect(0,0,tc.width,tc.height);g2.save();g2.translate(tc.width,tc.height);g2.rotate(Math.PI);g2.drawImage(pvCanvas,0,0,tc.width,tc.height);g2.restore()}
 return pvSt;
}
const _m4=new THREE.Matrix4();
function placePreview(h){
 const n=h.face.normal.clone().transformDirection(meshD.matrixWorld);PVN=n;const st=drawPreview(),ext=stExt(st);
 let rx=0,ry=1,rz=0;if(Math.abs(n.y)>.9){rx=1;ry=0}
 const e1=new THREE.Vector3(n.y*rz-n.z*ry,n.z*rx-n.x*rz,n.x*ry-n.y*rx).normalize(),e2=new THREE.Vector3().crossVectors(n,e1),a=st.rot*Math.PI/180;
 const t1=e1.clone().multiplyScalar(Math.cos(a)).addScaledVector(e2,Math.sin(a)),t2=new THREE.Vector3().crossVectors(n,t1);
 _m4.makeBasis(t1,t2,n);pvMesh.quaternion.setFromRotationMatrix(_m4);pvMesh.scale.set(2*ext,2*ext,1);pvMesh.position.copy(h.point).addScaledVector(n,.25);pvMesh.visible=true;
}
const stS=new Map();let stGrid={id:null};
function buildGrid(){if(stGrid.id===base.id)return;const P=base.pos,n=P.length/3,cs=Math.max(4,base.D/30),ck=(a,b,c)=>a+','+b+','+c,g=new Map();for(let i=0;i<n;i++){const kk=ck(Math.floor(P[3*i]/cs),Math.floor(P[3*i+1]/cs),Math.floor(P[3*i+2]/cs));(g.get(kk)||g.set(kk,[]).get(kk)).push(i)}stGrid={id:base.id,g,cs}}
function stampScalars(st){
 const key=JSON.stringify(st,(k,v)=>k==='depth'&&st.t!=='rusthole'?undefined:(k==='wt'||k==='th'?undefined:v))+'|'+base.id;let c=stS.get(key);if(c)return c;
 if(stS.size>400)stS.clear();
 const P=base.pos,N=base.nrm,n=P.length/3,cs=Math.max(4,base.D/30),ck=(a,b,c)=>a+','+b+','+c;
 buildGrid();
 const grid=stGrid.g,R=st.size/2,ext=stExt(st),[cx,cy,cz]=st.p,[nx,ny,nz]=st.n;
 let rx=0,ry=1,rz=0;if(Math.abs(ny)>.9){rx=1;ry=0}
 let e1x=ny*rz-nz*ry,e1y=nz*rx-nx*rz,e1z=nx*ry-ny*rx;const l1=Math.hypot(e1x,e1y,e1z)||1;e1x/=l1;e1y/=l1;e1z/=l1;
 const e2x=ny*e1z-nz*e1y,e2y=nz*e1x-nx*e1z,e2z=nx*e1y-ny*e1x,ca=Math.cos(st.rot*Math.PI/180),sa=Math.sin(st.rot*Math.PI/180);
 const t1x=ca*e1x+sa*e2x,t1y=ca*e1y+sa*e2y,t1z=ca*e1z+sa*e2z,t2x=ny*t1z-nz*t1y,t2y=nz*t1x-nx*t1z,t2z=nx*t1y-ny*t1x;
 const DG0=DG;if(st.t==='drip'){const gu=-t1y,gv=-t2y,gl=Math.hypot(gu,gv);DG=gl>1e-4?[gu/gl,gv/gl,sm01((gl-.15)/.35)]:[0,1,0]}
 const hmax=Math.max(R*.6,Math.abs(st.depth)*2+2),hmax2=Math.max(R*1.1,Math.abs(st.depth)*3+3),DD=isThru(st)?1:st.depth,back=[],bv=[],fl=[],top0=new Map(),front=new Map(),hc=.6,vs=[],fs=[],sn=st.t==='punch'||st.t==='slot',os=[];let band=0;
 if(sn){let cnt=0;const e2=ext*ext;for(let a=Math.floor((cx-ext)/cs);a<=Math.floor((cx+ext)/cs);a++)for(let b=Math.floor((cy-ext)/cs);b<=Math.floor((cy+ext)/cs);b++)for(let c2=Math.floor((cz-ext)/cs);c2<=Math.floor((cz+ext)/cs);c2++){const g=grid.get(ck(a,b,c2));if(g)for(const i of g){const dx=P[3*i]-cx,dy=P[3*i+1]-cy,dz=P[3*i+2]-cz;if(dx*dx+dy*dy+dz*dz<e2&&Math.abs(dx*nx+dy*ny+dz*nz)<hmax)cnt++}}
  band=.62*Math.sqrt(Math.PI*e2/Math.max(1,cnt))*1.07}
 for(let a=Math.floor((cx-ext)/cs);a<=Math.floor((cx+ext)/cs);a++)for(let b=Math.floor((cy-ext)/cs);b<=Math.floor((cy+ext)/cs);b++)for(let c2=Math.floor((cz-ext)/cs);c2<=Math.floor((cz+ext)/cs);c2++){const g=grid.get(ck(a,b,c2));if(!g)continue;
  for(const i of g){const dx=P[3*i]-cx,dy=P[3*i+1]-cy,dz=P[3*i+2]-cz;if(dx*dx+dy*dy+dz*dz>ext*ext)continue;
   const h=dx*nx+dy*ny+dz*nz,dn=N[3*i]*nx+N[3*i+1]*ny+N[3*i+2]*nz;let wf=1;
   if(sn){if(Math.abs(h)>hmax||dn<.2)continue}else{if(Math.abs(h)>hmax2)continue;
    if(dn<-.08){if(h<0&&st.depth>0)back.push(i,dx*t1x+dy*t1y+dz*t1z,dx*t2x+dy*t2y+dz*t2z,h,-dn);continue}
    if(dn<-.05)continue;wf=sm01((dn+.05)/.55)*sm01((hmax2-Math.abs(h))/(hmax2*.5));if(wf<1e-3)continue}
   const u=dx*t1x+dy*t1y+dz*t1z,v=dx*t2x+dy*t2y+dz*t2z;
   const fr=!sn&&dn>.2,kk=fr?Math.floor(u/hc)+','+Math.floor(v/hc):'';
   if(sn){const sd=holeSD(st,u,v,R);let ou=0,ov=0;if(Math.abs(sd.d)<band){const e=Math.abs(sd.d)>1e-6?.02/Math.abs(sd.d):0;ou=sd.px+(u-sd.px)*e-u;ov=sd.py+(v-sd.py)*e-v}
    const f=sd.d<0&&st.bl?-1:0;if(f||ou||ov){vs.push(i);fs.push(f);os.push(ou*t1x+ov*t2x,ou*t1y+ov*t2y,ou*t1z+ov*t2z)}continue}
   if(fr){fl.push(i,u,v,h,dn,wf);const o=top0.get(kk);if(o===undefined||h>o)top0.set(kk,h);continue}
   const f=stampProfile(st,u,v,R)*wf;if(f){vs.push(i);fs.push(f)}}}
 // nur die vorderste Fläche bekommt den Stempel (nicht die gegenüberliegende Innenwand)
 for(let k=0;k<fl.length;k+=6){const i=fl[k],u=fl[k+1],v=fl[k+2],h=fl[k+3],dn=fl[k+4],wf=fl[k+5],gx=Math.floor(u/hc),gy=Math.floor(v/hc);let tp=-Infinity;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const o=top0.get((gx+a)+','+(gy+b));if(o!==undefined&&o>tp)tp=o}if(h<tp-Math.max(6,Math.abs(st.depth)*2+3))continue;
  const f=stampProfile(st,u,v,R)*wf,kk=gx+','+gy,dd=f;let o=front.get(kk);if(!o)front.set(kk,o=[]);o.push(i,h);if(f)bv.push(i,nx*dd,ny*dd,nz*dd)}
 const bk=back.length&&front.size?{b:Float32Array.from(back),front,hc}:null;
 DG=DG0;
 c={vs:Int32Array.from(vs),fs:Float32Array.from(fs),os:sn?Float32Array.from(os):null,bv:bv.length?Float32Array.from(bv):null,bk};stS.set(key,c);return c;
}
function clearAll(){
 M=null;base=null;base0=null;OUT0=null;fineOn=false;PF=null;protVer++;wand=false;renderer.domElement.style.cursor='';meshKey='';meshSites=[];meshSp='';siteC.k='';spC.k1='';spC.k2='';sm={key:'',pos:null};LB=null;rKey='';svg.innerHTML='';
 for(const g of [geoD,geoV,geoO])g.dispose();
 geoD=new THREE.BufferGeometry();geoV=new THREE.BufferGeometry();geoO=new THREE.BufferGeometry();
 meshD.geometry=geoV;meshO.geometry=meshG.geometry=geoO;ghostLine.geometry.dispose();ghostLine.geometry=new THREE.BufferGeometry();
 S.fx=defaults();S.flip=0;sel='noise';S.stamps=[];selSt=-1;stampOn=false;showOrig=false;showGhost=false;$('#psel').value='';
 $('#warn').style.display='none';$('#fixinfo').textContent='';$('#meas').textContent='–';
 hist.length=0;last=null;commit();renderAll();fitScene(100,170);$('#drop').style.display='';
}
$('#new').addEventListener('click',()=>{if(!M){clearAll();return}$('#newd').style.display='grid'});
$('#newno').addEventListener('click',()=>$('#newd').style.display='none');
$('#newyes').addEventListener('click',()=>{$('#newd').style.display='none';clearAll();toast(L('Leeres Fenster – neue Datei laden oder hineinziehen.','Empty window – open a file or drop one in.'))});
$('#pick').addEventListener('click',()=>$('#file').click());
$('#demo').addEventListener('click',loadDemo);
$('#file').addEventListener('change',e=>{const f=e.target.files[0];if(f)openFile(f);e.target.value=''});
let RINT=(()=>{try{const v=+localStorage.getItem('orgdef.rint');return v>=0&&v<=2?v:1}catch(e){return 1}})();
function syncRint(){document.querySelectorAll('#rint button').forEach(b=>b.classList.toggle('act',+b.dataset.ri===RINT))}
$('#rint').addEventListener('click',e=>{const b=e.target.closest('[data-ri]');if(!b)return;RINT=+b.dataset.ri;try{localStorage.setItem('orgdef.rint',RINT)}catch(_){}syncRint();rollRandom()});syncRint();
function rollRandom(){
 const I=[.35,.65,1][RINT],r=Math.random,ri=(a,b)=>a+r()*(b-a),sg=()=>r()<.5?-1:1,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rd=(v,d=0)=>+v.toFixed(d);
 const D=defaults(),keep={tex:S.fx.tex,smooth:S.fx.smooth};
 const POOL=[['noise',3],['twist',2],['wave',2],['taper',2],['stretch',1.6],['lean',1.4],['bend',1.5],['melt',.8]];
 const n=2+Math.floor(r()*3),pick=[];const pool=POOL.slice();
 while(pick.length<n&&pool.length){const tot=pool.reduce((a,b)=>a+b[1],0);let x=r()*tot,i=0;for(;i<pool.length-1;i++){x-=pool[i][1];if(x<=0)break}pick.push(pool[i][0]);pool.splice(i,1)}
 const fx=D;Object.assign(fx,keep);
 for(const id of pick){const f=fx[id];f.on=true;
  if(id==='noise'){f.amp=rd(cl(I*ri(70,250),15,250));f.size=rd(ri(20,120));f.sharp=rd(r()<.4?ri(0,80*I):0);f.detail=Math.round(ri(2,4))}
  else if(id==='twist'){f.angle=rd(sg()*ri(30,180)*I)}
  else if(id==='bend'){f.amount=rd(sg()*ri(20,110)*I);f.dir=rd(ri(0,360))}
  else if(id==='lean'){f.angle=rd(sg()*ri(8,38)*I);f.dir=rd(ri(0,360))}
  else if(id==='taper'){f.taper=rd(cl(sg()*ri(20,80)*I,-90,100));f.bulge=rd(cl(sg()*ri(15,80)*I,-60,100));f.pos=rd(ri(25,75))}
  else if(id==='stretch'){f.amount=rd(cl((r()<.8?1:-.5)*ri(20,120)*I,-60,150));f.counter=rd(r()*80*I);f.dir=rd(ri(0,180))}
  else if(id==='wave'){f.amp=rd(ri(20,80)*I);f.freq=Math.round(ri(1,4)*2)/2}
  else if(id==='melt'){f.amount=rd(ri(20,80)*I)}
  else if(id==='spikes'){f.count=Math.round(ri(8,40+160*I));f.len=rd(ri(20,80)*I);f.width=rd(ri(6,25));f.round=rd(ri(10,80));f.vary=rd(ri(30,80));f.curve=rd(r()*60*I);f.cmode=Math.floor(r()*3)}}
 S.fx=fx;S.seed=Math.floor(r()*1e9);seedAll();sel=pick[0];quick=false;
 renderTiles();renderDetail();req();commit();
 toast(L(['Sanft','Mittel','Wild'][RINT]+': ',['Mild','Medium','Wild'][RINT]+': ')+pick.map(id=>tr(FX.find(x=>x.id===id).n)).join(' · '));
}
addEventListener('dragover',e=>{e.preventDefault();document.body.classList.add('dragging')});
addEventListener('dragleave',e=>{if(!e.relatedTarget)document.body.classList.remove('dragging')});
addEventListener('drop',e=>{e.preventDefault();document.body.classList.remove('dragging');const f=e.dataTransfer.files[0];if(f)openFile(f)});

/* ---------- Rückgängig ---------- */
const hist=[];let last=null;
function commit(){const j=JSON.stringify(S);if(j===last)return;if(last)hist.push(last);if(hist.length>60)hist.shift();last=j}
async function undo(){
 if(!hist.length){toast(L('Nichts mehr rückgängig zu machen.','Nothing left to undo.'));return}
 const prev=JSON.parse(hist.pop()),rb=prev.res!==S.res||prev.flip!==S.flip,sd=prev.seed!==S.seed;
 if(S.prot.locked){prev.prot=S.prot;prev.zb=S.zb;prev.zt=S.zt}
 S=prev;last=JSON.stringify(S);if(sd)seedAll();renderAll();if(rb&&M)await rebuild(prev.flip!==S.flip);else req();
}
$('#undo').addEventListener('click',undo);
addEventListener('keydown',e=>{if(stampOn&&e.code==='Space'&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();rollPV(stCur);drawPreview();if(lastHit)updateRing();return}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!e.shiftKey&&e.target.tagName!=='INPUT'){e.preventDefault();undo()}
 if(e.key==='Escape'){$('#expd').style.display='none';$('#newd').style.display='none'}});

/* ---------- Export ---------- */
function exportPos(A,sc){const P=new Float32Array(A.length);
 for(let i=0;i<A.length;i+=3){P[i]=A[i]*sc;P[i+1]=-A[i+2]*sc;P[i+2]=A[i+1]*sc}return P}
function stlBytes(P,I){
 const t=I.length/3,buf=new ArrayBuffer(84+50*t),dv=new DataView(buf);dv.setUint32(80,t,true);let o=84;
 for(let k=0;k<I.length;k+=3){const a=3*I[k],b=3*I[k+1],c=3*I[k+2];
  const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;
  for(const v of [nx/l,ny/l,nz/l,P[a],P[a+1],P[a+2],P[b],P[b+1],P[b+2],P[c],P[c+1],P[c+2]]){dv.setFloat32(o,v,true);o+=4}o+=2}
 return new Uint8Array(buf);
}
function threeMF(P,I){
 const r=v=>Math.round(v*1e4)/1e4,parts=['<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="de-DE" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources><object id="1" type="model"><mesh><vertices>'];
 for(let i=0;i<P.length;i+=3)parts.push(`<vertex x="${r(P[i])}" y="${r(P[i+1])}" z="${r(P[i+2])}"/>`);
 parts.push('</vertices><triangles>');
 for(let t=0;t<I.length;t+=3)parts.push(`<triangle v1="${I[t]}" v2="${I[t+1]}" v3="${I[t+2]}"/>`);
 parts.push('</triangles></mesh></object></resources><build><item objectid="1"/></build></model>');
 return zipSync({'[Content_Types].xml':strToU8('<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),
  '_rels/.rels':strToU8('<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),
  '3D/3dmodel.model':strToU8(parts.join(''))},{level:6});
}
let dl;
async function getDl(){if(dl!==undefined)return dl;try{dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null}catch(e){dl=null}return dl}
getDl();
async function saveFile(name,bytes){
 const d=await getDl();
 if(d){try{await d.save({filename:name,data:new Blob([bytes])});toast(L('Gespeichert: ','Saved: ')+name)}
  catch(e){toast(e&&e.code==='declined'?L('Speichern abgebrochen.','Save canceled.'):L('Speichern hat nicht geklappt','Saving failed')+(e&&e.message?': '+e.message:'.'))}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes]));a.download=name;document.body.appendChild(a);a.click();a.remove();
 toast(L('Download gestartet: ','Download started: ')+name);
}
let EX=null,checkRun=0;
const fm1=v=>fmtN(v,1);
function chkItem(state,title,text){return `<li class="ci ${state}"><i></i><div><b>${title}</b><span>${text}</span></div></li>`}

/* Winzige lose Splitter (< 5 mm³) nach dem Neuaufbau entfernen */
function dropSpecks(P,I){const nv=P.length/3,par=new Int32Array(nv);for(let i=0;i<nv;i++)par[i]=i;
 const fd=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x};
 for(let t=0;t<I.length;t+=3){const a=fd(I[t]),b=fd(I[t+1]),c=fd(I[t+2]);par[b]=a;par[fd(c)]=a}
 const vol=new Map();for(let t=0;t<I.length;t+=3){const a=3*I[t],b=3*I[t+1],c=3*I[t+2],r=fd(I[t]);
  const v=(P[a]*(P[b+1]*P[c+2]-P[b+2]*P[c+1])-P[a+1]*(P[b]*P[c+2]-P[b+2]*P[c])+P[a+2]*(P[b]*P[c+1]-P[b+1]*P[c]))/6;vol.set(r,(vol.get(r)||0)+v)}
 let mx=0;for(const v of vol.values())mx=Math.max(mx,Math.abs(v));const keep=new Set();let n=0;
 for(const [k,v] of vol){if(Math.abs(v)>=5||Math.abs(v)>=mx*.5)keep.add(k);else n++}
 if(!n)return {idx:I,n:0};const out=[];for(let t=0;t<I.length;t+=3)if(keep.has(fd(I[t])))out.push(I[t],I[t+1],I[t+2]);
 return {idx:new Uint32Array(out),n}}

/* Problemstellen den Stempeln zuordnen (für rote Markierung in der Stempel-Liste) */
let STISS={key:'',n:[]};
function stampIssues(A,G,F,TH){const st=S.stamps||[];if(!st.length){STISS={key:'',n:[]};return []}
 const {nx,ny,nz,ox,oy,oz,v}=G,pts=[];
 if(TH&&TH.T){const T=TH.T;for(let i=0;i<T.length;i++)if(T[i]){const ix=i%nx,iy=Math.floor(i/nx)%ny,iz=Math.floor(i/(nx*ny));pts.push(ox+(ix+.5)*v,oy+(iy+.5)*v,oz+(iz+.5)*v)}}
 if(F){const RP=F.pos,RI=F.idx,cs=.5,hk=(x,y,z)=>(x*73856093)^(y*19349663)^(z*83492791),H=new Set();
  for(let t=0;t<RI.length;t++){const q=3*RI[t];H.add(hk(Math.floor(RP[q]/cs),Math.floor(RP[q+1]/cs),Math.floor(RP[q+2]/cs)))}
  for(let q=0;q<A.length;q+=3){const ix=Math.floor(A[q]/cs),iy=Math.floor(A[q+1]/cs),iz=Math.floor(A[q+2]/cs);let ok=false;
   for(let a=-2;a<=2&&!ok;a++)for(let b=-2;b<=2&&!ok;b++)for(let c=-2;c<=2&&!ok;c++)if(H.has(hk(ix+a,iy+b,iz+c)))ok=true;
   if(!ok)pts.push(A[q],A[q+1],A[q+2])}}
 const fr=st.map(x=>{const f=holeFrame(x);return f?{c:f.c,e:stExt(x)+1,thru:isThru(x)}:null});
 const n=st.map(()=>0);
 for(let k=0;k<pts.length;k+=3){const x=pts[k],y=pts[k+1],z=pts[k+2];if(fr.some(f=>f&&f.thru&&(x-f.c[0])**2+(y-f.c[1])**2+(z-f.c[2])**2<f.e*f.e))continue;
  let bi=-1,bd=Infinity;fr.forEach((f,i)=>{if(!f||f.thru)return;const d=Math.sqrt((x-f.c[0])**2+(y-f.c[1])**2+(z-f.c[2])**2);if(d<f.e&&d/f.e<bd){bd=d/f.e;bi=i}});if(bi>=0)n[bi]++}
 STISS={key:JSON.stringify(st),n};if(sel==='stamp')renderStamp();return n}
function deepLim(st,wt){if(st.t==='drip')return Infinity;return (st.t==='punch'||st.t==='slot')?wt-.8:wt}
function tooDeep(st){return !isThru(st)&&st.wt>0&&st.depth>0&&st.depth>=deepLim(st,st.wt)}
let curWT=0;function updStWarn(){const el=document.getElementById('stwarn');if(!el)return;const editing=selSt>=0&&S.stamps[selSt],P=editing?S.stamps[selSt]:Object.assign({t:stCur},scfg()[stCur]),wt=editing?P.wt:curWT;
 const lim=deepLim(P,wt),bad=!isThru(P)&&wt>0&&P.depth>=lim;el.textContent=bad?L(`⚠ Zu tief: Die Wand ist hier nur ${fmtL(wt)} dick – Tiefe unter ${fmtL(Math.max(.2,lim-.1))} halten.`,`⚠ Too deep: the wall here is only ${fmtL(wt)} thick – keep depth below ${fmtL(Math.max(.2,lim-.1))}.`):'';el.style.display=bad?'block':'none'}
function stIss(i){const c=STISS.key===JSON.stringify(S.stamps||[])?STISS.n[i]||0:0;return c>=6?c:0}
async function runCheck(){
 const my=++checkRun,list=$('#chk'),sum=$('#chksum'),go=$('#ego');go.disabled=true;EX=null;$('#escale').parentElement.style.display='none';
 const prog=t=>{if(my===checkRun)sum.textContent=t};
 const A=geoD.attributes.position.array.slice(),I=base.idx,items=[];
 const show=(extra)=>{list.innerHTML=items.join('')+(extra||'')};
 show(chkItem('run',L('Prüfung läuft','Checking'),L('Geometrie wird untersucht …','Analyzing geometry …')));prog(L('Prüfe Hülle …','Checking shell …'));await tick();
 const st0=surfaceStats(A,I),W=st0.mx[0]-st0.mn[0],T=st0.mx[2]-st0.mn[2],H=st0.mx[1]-st0.mn[1];
 const ec=edgeCheck(I),folds=foldScan(A).count;
 prog(L('Prüfe Volumen und Überschneidungen …','Checking volume and intersections …'));await tick();
 const G=await voxelize(A,I,.4,20e6,prog);if(my!==checkRun)return;
 prog(L('Prüfe Wandstärken …','Checking wall thickness …'));await tick();
 const th=thinMask(G);
 const TH=(S.stamps||[]).filter(isThru);let carve=null,nCut=0;
 if(TH.length){const frames=TH.map(st=>{const F=holeFrame(st);if(!F)return null;const t=wallThick(F.c,F.n);F.st=st;F.R=st.size/2;F.d=(t??st.th??st.size)+Math.max(1.5,F.R*.35);F.top=Math.max(6,F.R*.7);return F}).filter(Boolean);nCut=frames.length;
  carve=Fv=>{const {nx,ny,nz,ox,oy,oz,v}=G;for(const f of frames){const e=stExt(f.st)+f.d+1,[cx,cy,cz]=f.c,[nX,nY,nZ]=f.n,[ax,ay,az]=f.t1,[bx,by,bz]=f.t2,cl=(x,n)=>Math.max(0,Math.min(n-1,x));
   const x0=cl(Math.floor((cx-e-ox)/v),nx),x1=cl(Math.ceil((cx+e-ox)/v),nx),y0=cl(Math.floor((cy-e-oy)/v),ny),y1=cl(Math.ceil((cy+e-oy)/v),ny),z0=cl(Math.floor((cz-e-oz)/v),nz),z1=cl(Math.ceil((cz+e-oz)/v),nz),ee=stExt(f.st)**2;
   for(let iz=z0;iz<=z1;iz++)for(let iy=y0;iy<=y1;iy++)for(let ix=x0;ix<=x1;ix++){const dx=ox+(ix+.5)*v-cx,dy=oy+(iy+.5)*v-cy,dz=oz+(iz+.5)*v-cz,h=dx*nX+dy*nY+dz*nZ;if(h>f.top||h<-f.d)continue;
    const u=dx*ax+dy*ay+dz*az,w=dx*bx+dy*by+dz*bz;if(u*u+w*w>ee)continue;if(holeMask(f.st,u,w,f.R)>.5)Fv[ix+nx*(iy+ny*iz)]=0}}}}
 const closed=!ec.open&&!ec.nonman&&!G.openCols,clean=!G.overlap&&folds<5&&!G.inverted,thick=th.count<30;
 items.push(chkItem(closed?'ok':'fix',L('Geschlossene Hülle','Closed shell'),closed?L('Hülle dicht, keine offenen Kanten.','Shell is sealed, no open edges.'):L(`${ec.open+ec.nonman+G.openCols} offene oder doppelte Kanten gefunden.`,`${ec.open+ec.nonman+G.openCols} open or duplicate edges found.`)));
 items.push(chkItem(clean?'ok':'fix',L('Keine Überschneidungen','No self-intersections'),clean?L('Die Oberfläche durchdringt sich nirgends.','The surface does not intersect itself anywhere.'):L(`Die Oberfläche durchdringt sich${G.overlap?` an ${fmtV3(G.overlap*G.v**3)}`:''}${folds>=5?` (${folds} Faltstellen)`:''}.`,`The surface intersects itself${G.overlap?` in ${fmtV3(G.overlap*G.v**3)}`:''}${folds>=5?` (${folds} folds)`:''}.`)));
 items.push(chkItem(thick?'ok':'fix',L('Wandstärke ≥ ','Wall thickness ≥ ')+fmtL(.8),thick?L('Keine zu dünnen Stellen.','No areas that are too thin.'):L(`Stellen dünner als ca. ${fmtL(G.v*2)} gefunden (Düse 0,4 mm).`,`Areas thinner than about ${fmtL(G.v*2)} found (0.4 mm nozzle).`)));
 let mesh={pos:A,idx:I},repaired=false;
 if(!closed||!clean||!thick||carve){
  show(chkItem('run',L('Automatische Reparatur','Automatic repair'),L('Das Objekt wird als saubere, geschlossene Hülle neu aufgebaut …','Rebuilding the object as a clean, closed shell …')));
  const WPe=protWeights();let snapTris=null;
  if(WPe){const tl=[],B=A;for(let t=0;t<I.length;t+=3){if(WPe[I[t]]===0&&WPe[I[t+1]]===0&&WPe[I[t+2]]===0)for(let k=0;k<3;k++){const q=3*I[t+k];tl.push(B[q],B[q+1],B[q+2])}}if(tl.length)snapTris=new Float32Array(tl)}
  const r=await remesh(G,th,prog,S.zb>0?st0.mn[1]:undefined,snapTris,carve);if(my!==checkRun)return;
  {const d=dropSpecks(r.pos,r.idx);r.idx=d.idx;r.specks=d.n}
  {const ni=stampIssues(A,G,r,th),bad=ni.map((c,i)=>c>=6?i+1:0).filter(Boolean);if(bad.length)items.push(chkItem('bad',L('Problem-Stempel','Problem stamps'),L(`Durchstoßen oder zu dünn bei Stempel ${bad.join(', ')} – im Stempel-Bereich rot markiert. Dort Tiefe verringern oder Stempel löschen.`,`Pierced or too thin at stamp ${bad.join(', ')} – marked red in the stamp panel. Reduce depth there or delete the stamp.`)))}
  {const chi=I2=>{const vs=new Set(I2),es=new Set();for(let t=0;t<I2.length;t+=3)for(let k=0;k<3;k++){const a=I2[t+k],b=I2[t+(k+1)%3];es.add(a<b?a*4294967296+b:b*4294967296+a)}return vs.size-es.size+I2.length/3};
   const c0=chi(M.idx)+2*(S.stamps||[]).filter(isThru).length,c1=chi(r.idx);
   if(c1<c0)items.push(chkItem('bad',L('Achtung: Durchbrüche','Warning: breakthroughs'),L(`Beim Neuaufbau sind etwa ${Math.max(1,Math.round((c0-c1)/2))} ungewollte Durchbrüche entstanden – die Wand war an diesen Stellen dünner als 0,4 mm. Stempel oder Effekte dort etwas schwächer stellen oder trotzdem speichern und prüfen.`,`About ${Math.max(1,Math.round((c0-c1)/2))} unwanted breakthroughs appeared during rebuilding – the wall was thinner than 0.4 mm there. Weaken stamps or effects there, or save anyway and check.`)))}
  const ec2=edgeCheck(r.idx);
  if(ec2.open||ec2.nonman||!r.idx.length){items.push(chkItem('bad',L('Reparatur fehlgeschlagen','Repair failed'),L('Die Hülle ließ sich nicht schließen. Es wird keine Datei erstellt. Bitte Stärke der Effekte verringern.','The shell could not be closed. No file will be created. Please reduce the effect strength.')));show();prog(L('Nicht druckbar – keine Datei.','Not printable – no file.'));return}
  if(S.prot.cyl&&base0){const R=S.prot.dia/2,[y0,y1]=cylRange(),Q=r.pos,fl=r.snapFlag;
   for(let i=0,v=0;i<Q.length;i+=3,v++){if(fl[v])continue;const y=Q[i+1];if(y>y0&&y<y1){const rr=Math.hypot(Q[i],Q[i+2]);if(rr<R&&rr>1e-6){Q[i]*=R/rr;Q[i+2]*=R/rr}}}}
  mesh=r;repaired=true;
  if(carve)items.push(chkItem('ok',L('Löcher ausgeschnitten','Holes cut'),L(`${nCut} durchgehende${nCut>1?'':'s'} ${nCut>1?'Löcher':'Loch'} sauber durch die Wand geschnitten.`,`${nCut} through-hole${nCut>1?'s':''} cut cleanly through the wall.`)));
  if(!closed||!clean||!thick)items.push(chkItem('ok',L('Repariert','Repaired'),L(`Neue geschlossene Hülle ohne Überschneidungen, dünne Stellen verstärkt (Auflösung ${fmtL(G.v)}, ${(r.idx.length/3).toLocaleString(LOC())} Dreiecke).`,`New closed shell without intersections, thin areas reinforced (resolution ${fmtL(G.v)}, ${(r.idx.length/3).toLocaleString(LOC())} triangles).`)));
  else items.push(chkItem('ok',L('Neue Hülle','New shell'),L(`Geschlossen und druckbar (Auflösung ${fmtL(G.v)}, ${(r.idx.length/3).toLocaleString(LOC())} Dreiecke).`,`Closed and printable (resolution ${fmtL(G.v)}, ${(r.idx.length/3).toLocaleString(LOC())} triangles).`)));
 }
 {const WPc=protWeights();
  if(WPc){const nP=WPc.reduce((a,w)=>a+(w===0?1:0),0);items.push(chkItem('ok',L('Geschützte Bereiche','Protected areas'),L(`${nP.toLocaleString(LOC())} Punkte exakt unverändert${repaired&&mesh.snapped!==undefined?` (nach Reparatur ${mesh.snapped.toLocaleString(LOC())} Punkte auf die Originalfläche zurückgesetzt)`:''}.`,`${nP.toLocaleString(LOC())} points exactly unchanged${repaired&&mesh.snapped!==undefined?` (after repair ${mesh.snapped.toLocaleString(LOC())} points restored to the original surface)`:''}.`)))}
  if(S.prot.cyl&&base0){const R=S.prot.dia/2-.05,[y0,y1]=cylRange(),Q=mesh.pos,fl=mesh.snapFlag;let bad=0;
   for(let i=0,v=0;i<Q.length;i+=3,v++){const y=Q[i+1];if(y>y0+.3&&y<y1-.3&&Q[i]*Q[i]+Q[i+2]*Q[i+2]<R*R){if(repaired?!(fl&&fl[v]):WPc&&WPc[v]>0)bad++}}
   if(bad){items.push(chkItem('bad',L('Bohrung frei','Bore clear'),L(`In die Bohrung Ø ${fmtL(S.prot.dia)} ragen ${bad} Punkte hinein. Es wird keine Datei erstellt.`,`${bad} points reach into the Ø ${fmtL(S.prot.dia)} bore. No file will be created.`)));show();prog(L('Bohrung nicht frei – keine Datei.','Bore not clear – no file.'));sum.className='badt';return}
   items.push(chkItem('ok',L('Bohrung frei','Bore clear'),L(`Ø ${fmtL(S.prot.dia)}, ${fmtL(S.prot.depth)} tief ${S.prot.from===0?'von oben':'von unten'} – frei.`,`Ø ${fmtL(S.prot.dia)}, ${fmtL(S.prot.depth)} deep ${S.prot.from===0?'from the top':'from the bottom'} – clear.`)))}}
 let meshS=null;
 try{prog(L('Dreiecke werden reduziert …','Reducing triangles …'));await tick();await MeshoptSimplifier.ready;
  const Pm=mesh.pos instanceof Float32Array?mesh.pos:new Float32Array(mesh.pos),Im=mesh.idx instanceof Uint32Array?mesh.idx:new Uint32Array(mesh.idx),scl=MeshoptSimplifier.getScale(Pm,3);
  const [si,serr]=MeshoptSimplifier.simplify(Im,Pm,3,0,.02/scl,[]);const [remap,nu]=MeshoptSimplifier.compactMesh(si);
  const np=new Float32Array(nu*3);for(let i=0;i<remap.length;i++){const j=remap[i];if(j!==0xffffffff&&j<nu){np[3*j]=Pm[3*i];np[3*j+1]=Pm[3*i+1];np[3*j+2]=Pm[3*i+2]}}
  const ec3=edgeCheck(si);
  if(!ec3.open&&!ec3.nonman&&si.length<Im.length){meshS={pos:np,idx:si};items.push(chkItem('ok',L('Dreiecke reduziert','Triangles reduced'),L(`${(Im.length/3).toLocaleString(LOC())} → ${(si.length/3).toLocaleString(LOC())} (max. Abweichung ${UNIT==='in'?fmtL(serr*scl):fmtN(serr*scl,3)+' mm'}).`,`${(Im.length/3).toLocaleString(LOC())} → ${(si.length/3).toLocaleString(LOC())} (max. deviation ${UNIT==='in'?fmtL(serr*scl):fmtN(serr*scl,3)+' mm'}).`)))}
 }catch(err){console.error(err)}
 const st=repaired?surfaceStats(mesh.pos,mesh.idx):st0,W2=st.mx[0]-st.mn[0],T2=st.mx[2]-st.mn[2],H2=st.mx[1]-st.mn[1];
 const BED=bed(),bx=Math.max(BED.x,BED.y),by=Math.min(BED.x,BED.y),fits=Math.max(W2,T2)<=bx&&Math.min(W2,T2)<=by&&H2<=BED.z,sc=fits?1:Math.min(bx/Math.max(W2,T2),by/Math.min(W2,T2),BED.z/H2)*.98,bs=`${fmtL(BED.x)} × ${fmtL(BED.y)} × ${fmtL(BED.z)}`;
 items.push(chkItem(fits?'ok':'fix',L('Passt auf die Druckplatte','Fits the build plate'),fits?`${fmtL(W2)} × ${fmtL(T2)} × ${fmtL(H2)} – ${BED.n}: ${bs}.`:L(`${fmtL(W2)} × ${fmtL(T2)} × ${fmtL(H2)} ist zu groß für ${BED.n} (${bs}).`,`${fmtL(W2)} × ${fmtL(T2)} × ${fmtL(H2)} is too large for ${BED.n} (${bs}).`)));
 const ov=st.total?st.over/st.total*100:0;
 items.push(chkItem(ov>8?'info':'ok',L('Überhänge','Overhangs'),ov>.5?L(`${fm1(ov)} % der Oberfläche hängen steiler als 45° über – dort braucht es Stützen.`,`${fm1(ov)} % of the surface overhangs more than 45° – supports needed there.`):L('Kaum Überhänge, Stützen kaum nötig.','Hardly any overhangs, few supports needed.')));
 items.push(chkItem(st.foot<30?'info':'ok',L('Standfläche','Base contact'),st.foot<30?L(`Nur ${fmtA(st.foot)} flache Auflage – Rand (Brim) oder Stützen empfohlen.`,`Only ${fmtA(st.foot)} of flat contact – a brim or supports are recommended.`):L(`${fmtA(st.foot)} flache Auflage.`,`${fmtA(st.foot)} of flat contact.`)));
 show();
 EX={mesh,meshS,sc};$('#esimp').parentElement.style.display=meshS?'flex':'none';
 if(!fits){$('#escale').parentElement.style.display='flex';$('#escale').checked=true;$('#escalel').textContent=L(`Auf Druckplatte verkleinern (${fm1(sc*100)} %)`,`Scale down to fit the build plate (${fm1(sc*100)} %)`)}
 const upd=()=>{const okSize=fits||$('#escale').checked;go.disabled=!okSize;sum.textContent=okSize?(!fits?L(`Druckbar – wird auf ${fm1(sc*100)} % verkleinert.`,`Printable – will be scaled to ${fm1(sc*100)} %.`):repaired?L('Druckbar nach automatischer Reparatur.','Printable after automatic repair.'):L('Druckbar – alle Prüfungen bestanden.','Printable – all checks passed.')):L('Zu groß – ohne Verkleinern wird keine Datei erstellt.','Too large – no file will be created without scaling down.');sum.className=okSize?'okt':'badt'};
 $('#escale').onchange=upd;upd();
}
$('#exp').addEventListener('click',()=>{if(!base){toast(L('Zuerst eine Datei laden.','Load a file first.'));return}$('#ename').value=(M.name||L('objekt','object'))+L('_organisch','_organic');$('#expd').style.display='grid';$('#chksum').className='';runCheck()});
$('#ecancel').addEventListener('click',()=>{checkRun++;$('#expd').style.display='none'});
$('#ego').addEventListener('click',async()=>{
 if(!EX)return;
 const st=$('#estl').checked,mf=$('#e3mf').checked;if(!st&&!mf){toast(L('Bitte mindestens ein Format wählen.','Please choose at least one format.'));return}
 const name=($('#ename').value.trim()||'objekt_organisch').replace(/[^\p{L}\p{N} ._-]/gu,'_');
 const sc=$('#escale').parentElement.style.display!=='none'&&$('#escale').checked?EX.sc:1;
 $('#expd').style.display='none';busy(L('Dateien werden erstellt …','Creating files …'));await tick();
 try{const MS=EX.meshS&&$('#esimp').checked?EX.meshS:EX.mesh,P=exportPos(MS.pos,sc),I=MS.idx,files={};
  if(st)files[name+'.stl']=[stlBytes(P,I),{level:6}];
  if(mf)files[name+'.3mf']=[threeMF(P,I),{level:0}];
  const zip=zipSync(files);unbusy();await saveFile(name+'.zip',zip);
 }catch(e){console.error(e);unbusy();toast(L('Export fehlgeschlagen.','Export failed.'))}
});

/* ---------- Hilfen ---------- */
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('show'),3400)}
function busy(m){$('#busyt').textContent=m;$('#busy').style.display='grid'}
function unbusy(){$('#busy').style.display='none'}

/* ---------- Sprache, Einheit, Drucker ---------- */
const STAT={'Sanft':'Mild','Wild':'Wild','3D-Dateien organisch verformen':'Shape 3D files organically','Effekte':'Effects','Vorlage':'Preset','Ansicht':'View','Vorschau':'Preview','Farbe':'Color','Oberfläche':'Finish','Matt':'Matte','Glänzend':'Glossy',
'Feinheit des Netzes':'Mesh resolution','Grob':'Coarse','Mittel':'Medium','Fein':'Fine','Sehr fein':'Very fine','Falten':'Folds','Falten automatisch glätten':'Smooth folds automatically','Maße':'Dimensions','Drucker':'Printer','Einheit':'Units',
'Ansicht & Lage':'View & orientation','Objekt zentrieren':'Center object','Kippen 90°':'Tilt 90°','Umdrehen 180°':'Flip 180°','Einstellungen':'Settings','Merken':'Remember','Gemerkte laden':'Load remembered','Abrufen':'Recall','Projekt speichern':'Save project','Projekt laden …':'Load project …','Neu':'New','Zurück':'Undo','Original':'Original','Geist':'Ghost',
'Datei laden':'Open file','Zufall':'Random','Exportieren':'Export','3D-Datei hier hineinziehen':'Drop a 3D file here','STL, OBJ oder 3MF. Die Datei bleibt auf deinem Rechner, es wird nichts hochgeladen.':'STL, OBJ or 3MF. The file stays on your computer – nothing is uploaded.',
'Datei wählen':'Choose file','Beispiel laden':'Load example','Moment …':'One moment …','Druckprüfung & Export':'Print check & export','Auf Druckplatte verkleinern':'Scale down to fit the build plate','Dateiname':'File name',
'3MF (für Bambu Studio)':'3MF (for Bambu Studio and other slicers)','Abbrechen':'Cancel','Speichern':'Save','Neu anfangen?':'Start over?','Das aktuelle Objekt und alle Effekte werden entfernt. Nicht exportierte Änderungen gehen verloren.':'The current object and all effects will be removed. Unexported changes will be lost.',
'Leeres Fenster':'Empty window','Neues, leeres Fenster':'New, empty window','Rückgängig (⌘Z)':'Undo (⌘Z)','Original zeigen':'Show original','Lineal ein/aus':'Rulers on/off','Original als Geisterbild':'Show original as ghost','Dreiecke reduzieren (empfohlen)':'Reduce triangles (recommended)','Breite':'Width','Tiefe':'Depth','Höhe':'Height'};
const STAT_ID={rul:'Rulers'};
function applyStatic(){
 document.documentElement.lang=LANG==='de'?'de':'en-US';
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){const p=n.parentElement;if(!p||p.closest('script,style,#detail,#tiles,#chk,#meas,#rulers,#toast,#warn,#fixinfo,#swatches,#psel,#chksum,#busyt,#prsel,#escalel'))continue;
  if(n.__de===undefined){const k=n.nodeValue.trim();if(!k||!(STAT_ID[p.id]&&k)&&!STAT[k])continue;n.__de=n.nodeValue}
  const k=n.__de.trim(),en=STAT_ID[p.id]||STAT[k];n.nodeValue=LANG==='de'?n.__de:n.__de.replace(k,en)}
 document.querySelectorAll('[title],[aria-label]').forEach(el=>{for(const a of ['title','aria-label']){if(!el.hasAttribute(a))continue;const key='de'+a.replace('-','');
  if(el.dataset[key]===undefined){if(!STAT[el.getAttribute(a)])continue;el.dataset[key]=el.getAttribute(a)}const de=el.dataset[key];el.setAttribute(a,LANG==='de'?de:STAT[de])}});
 document.querySelectorAll('#lang button').forEach(b=>b.classList.toggle('act',b.dataset.lang===LANG));
}
function renderPrinters(){
 $('#prsel').innerHTML=PRINTERS.map(p=>{const d=p.id==='custom'?'':` (${fmtL(p.x)} × ${fmtL(p.y)} × ${fmtL(p.z)})`;return `<option value="${p.id}">${tr(p.n)}${d}</option>`}).join('');
 $('#prsel').value=PR.id;$('#prcustom').style.display=PR.id==='custom'?'grid':'none';
 $('#prnote').textContent=L('Angaben in mm','Values in mm');$('#prx').value=PR.x;$('#pry').value=PR.y;$('#prz').value=PR.z;
 document.querySelectorAll('#unit .chip').forEach(b=>b.classList.toggle('act',b.dataset.u===UNIT));
}
function savePR(){try{localStorage.setItem('orgdef.printer',JSON.stringify(PR))}catch(e){}}
$('#prsel').addEventListener('change',e=>{PR.id=e.target.value;savePR();renderPrinters()});
for(const k of ['x','y','z'])$('#pr'+k).addEventListener('change',e=>{const v=+e.target.value;if(v>=20&&v<=2000){PR[k]=v;savePR()}else e.target.value=PR[k]});
$('#unit').addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;UNIT=b.dataset.u;try{localStorage.setItem('orgdef.unit',UNIT)}catch(err){}renderPrinters();renderDetail();showMeas();rKey=''});
$('#lang').addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(!b||b.dataset.lang===LANG)return;LANG=b.dataset.lang;try{localStorage.setItem('orgdef.lang',LANG)}catch(err){}
 for(const f of [applyStatic,renderPresets,renderPrinters,renderAll,showMeas])try{f()}catch(err){console.error(err)}
 rKey='';req();if($('#expd').style.display==='grid'&&base)runCheck()});
if(!PRINTERS.some(p=>p.id===PR.id))PR.id='x2d';
applyStatic();renderPrinters();
seedAll();renderPresets();renderAll();commit();

/* ---------- Drehknöpfe (Stil 5) ---------- */
(function(){
 const NS='http://www.w3.org/2000/svg',A0=135*Math.PI/180,SW=270*Math.PI/180;
 const pt=(a,r)=>[27+r*Math.cos(a),27+r*Math.sin(a)];
 const arc=(a1,a2,r)=>{if(Math.abs(a2-a1)<1e-3)return '';const [x1,y1]=pt(a1,r),[x2,y2]=pt(a2,r),lg=Math.abs(a2-a1)>Math.PI?1:0,sw=a2>a1?1:0;return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${r} ${r} 0 ${lg} ${sw} ${x2.toFixed(2)} ${y2.toFixed(2)}`};
 const draw=(k)=>{const inp=k._in,mn=+inp.min,mx=+inp.max,v=+inp.value;if(k._v===v&&k._mn===mn&&k._mx===mx)return;k._v=v;k._mn=mn;k._mx=mx;
  const t=(v-mn)/((mx-mn)||1),z=mn<0&&mx>0?(0-mn)/(mx-mn):0,a=A0+SW*t,az=A0+SW*z;
  k._val.setAttribute('d',arc(Math.min(a,az),Math.max(a,az),23));const [x,y]=pt(a,15);k._ptr.setAttribute('x2',x.toFixed(2));k._ptr.setAttribute('y2',y.toFixed(2))};
 const make=(inp)=>{const lab=inp.closest('.r2');if(!lab||lab.classList.contains('kn'))return;
  const k=document.createElementNS(NS,'svg');k.setAttribute('viewBox','0 0 54 54');k.setAttribute('class','knob');k.setAttribute('aria-hidden','true');
  k.innerHTML=`<path d="${arc(A0,A0+SW,23)}" fill="none" stroke="#c9c9c3" stroke-width="3"/><path class="kv" fill="none" stroke="#ff4f00" stroke-width="3"/><circle class="kb" cx="27" cy="27" r="17" fill="#f4f4f1" stroke="#111" stroke-width="2"/><line class="kp" x1="27" y1="27" x2="27" y2="12" stroke="#ff4f00" stroke-width="3.2" stroke-linecap="round"/>`;
  k._in=inp;k._val=k.querySelector('.kv');k._ptr=k.querySelector('.kp');lab.insertBefore(k,lab.firstChild);lab.classList.add('kn');draw(k);
  let drag=null;
  inp.addEventListener('pointerdown',e=>{e.preventDefault();inp.focus({preventScroll:true});drag={x:e.clientX,y:e.clientY,v:+inp.value,moved:false};inp.setPointerCapture(e.pointerId)});
  inp.addEventListener('pointermove',e=>{if(!drag)return;const mn=+inp.min,mx=+inp.max,st=+inp.step||1,d=(e.clientX-drag.x)-(e.clientY-drag.y),sens=e.shiftKey?600:180;
   let v=drag.v+d/sens*(mx-mn);v=Math.round((v-mn)/st)*st+mn;v=Math.max(mn,Math.min(mx,+v.toFixed(6)));if(v!==+inp.value){inp.value=v;drag.moved=true;inp.dispatchEvent(new Event('input',{bubbles:true}))}});
  const end=e=>{if(!drag)return;const m=drag.moved;drag=null;try{inp.releasePointerCapture(e.pointerId)}catch(_){}if(m)inp.dispatchEvent(new Event('change',{bubbles:true}))};
  inp.addEventListener('pointerup',end);inp.addEventListener('pointercancel',end);
  inp.addEventListener('dblclick',()=>{const d=inp.getAttribute('value');if(d!=null&&d!==inp.value){inp.value=d;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))}})};
 const scan=()=>document.querySelectorAll('#fx input[type=range]').forEach(make);
 new MutationObserver(scan).observe(document.getElementById('fx'),{childList:true,subtree:true});scan();
 const loop=()=>{document.querySelectorAll('#fx svg.knob').forEach(draw);requestAnimationFrame(loop)};requestAnimationFrame(loop);
})();

}

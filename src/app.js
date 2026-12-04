
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {STLLoader} from 'three/addons/loaders/STLLoader.js';
import {OBJLoader} from 'three/addons/loaders/OBJLoader.js';
import {ThreeMFLoader} from 'three/addons/loaders/3MFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {zipSync, strToU8} from 'three/addons/libs/fflate.module.js';
import {edgeCheck, voxelize, thinMask, remesh, surfaceStats} from './printcheck.js';
window.__od = true;
{
const $ = s => document.querySelector(s);
let LANG=(()=>{try{const v=localStorage.getItem('orgdef.lang');if(v)return v}catch(e){}return (navigator.language||'de').toLowerCase().startsWith('de')?'de':'en'})();
let UNIT=(()=>{try{const v=localStorage.getItem('orgdef.unit');if(v)return v}catch(e){}return 'mm'})();
const L=(de,en)=>LANG==='de'?de:en;
const LOC=()=>LANG==='de'?'de-DE':'en-US';
const DICT={'Verdrehen':'Twist','Windet das Objekt um die eigene Achse.':'Twists the object around its own axis.','Winkel':'Angle',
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
 {id:'smooth',n:'Glätten',h:'Rundet Kanten ab (rechnet beim Loslassen).',p:[{k:'amount',l:'Stärke',min:0,max:20,v:0,u:'',lazy:1}]}
];
const ICON = {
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

function defaults(){const fx={};FX.forEach(f=>{fx[f.id]={on:false};f.p.forEach(p=>fx[f.id][p.k]=p.v)});return fx}
let S = {fx:defaults(), seed:4711, color:'weiss', gloss:0, zb:3, zt:0, res:1, flip:0, prot:{tol:20,trans:3,cyl:false,dia:40,depth:30,from:0,locked:false}};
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
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
stage.appendChild(renderer.domElement);
const scene=new THREE.Scene();
const HOR=new THREE.Color('#e7c7a3');
scene.fog=new THREE.Fog(HOR,300,4000);
const pm=new THREE.PMREMGenerator(renderer);
scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;
scene.environmentIntensity=0.55;
const camera=new THREE.PerspectiveCamera(38,1,0.5,20000);
camera.position.set(160,140,220);
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.target.set(0,50,0);controls.maxPolarAngle=Math.PI*0.495;
const sky=new THREE.Mesh(new THREE.SphereGeometry(1,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 uniforms:{top:{value:new THREE.Color('#1c3768')},mid:{value:new THREE.Color('#6f9cc6')},hor:{value:HOR}},
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top,mid,hor;varying vec3 vP;void main(){float h=vP.y;vec3 c=h>0.?mix(mix(hor,mid,smoothstep(0.,.22,h)),top,smoothstep(.22,.95,h)):hor*.9;gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'}));
sky.scale.setScalar(6000);scene.add(sky);
const ground=new THREE.Mesh(new THREE.CircleGeometry(1,96),new THREE.MeshStandardMaterial({color:'#c4a684',roughness:.95}));
ground.rotation.x=-Math.PI/2;ground.scale.setScalar(8000);ground.receiveShadow=true;scene.add(ground);
scene.add(new THREE.HemisphereLight('#bcd3ef','#8a6c4c',0.9));
const sun=new THREE.DirectionalLight('#ffe7c9',2.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0004;sun.shadow.normalBias=0.02;
scene.add(sun,sun.target);
const mat=new THREE.MeshPhysicalMaterial({color:'#efebe4',roughness:.8,vertexColors:true});
const ghostMat=new THREE.MeshBasicMaterial({color:'#2fb5a8',transparent:true,opacity:.22,depthWrite:false,depthTest:false});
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
 const Vx=fixed?vr.left-sr.left-40:W-44, Hy=fixed?br.top-sr.top-40:Hs-36;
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
const zMat=new THREE.MeshBasicMaterial({color:'#63d2c6',transparent:true,opacity:.32,side:THREE.DoubleSide,depthWrite:false});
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
 base={pos:b.pos,idx:b.idx,par:b.par,nrm:b.nrm||normals(b.pos,b.idx),adj:null,H:b.H,D:b.D,R:b.R,id:Math.random()};wpC.k='';
 sm.key='';spC.k1='';spC.k2='';
 geoD.dispose();geoD=new THREE.BufferGeometry();geoD.setAttribute('position',new THREE.BufferAttribute(new Float32Array(b.pos),3));geoD.setIndex(new THREE.BufferAttribute(b.idx,1));
 base.cr=buildCrease(b.pos,b.idx,Math.cos(35*Math.PI/180));
 geoV.dispose();geoV=new THREE.BufferGeometry();const nv=base.cr.src.length;
 geoV.setAttribute('position',new THREE.BufferAttribute(new Float32Array(nv*3),3));geoV.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(nv*3),3));
 geoV.setAttribute('color',new THREE.BufferAttribute(new Float32Array(nv*3).fill(1),3));
 geoV.setIndex(new THREE.BufferAttribute(base.cr.corner,1));meshD.geometry=geoV;
}
function subdivideLocal(pos0,idx0,par0,sites,rad,L,maxT){
 const P=Array.from(pos0);let I=idx0,PA=par0;const L2=L*L,cs=rad,grid=new Map(),ck=(a,b,c)=>a+','+b+','+c;
 sites.forEach(p=>{const k=ck(Math.floor(p.x/cs),Math.floor(p.y/cs),Math.floor(p.z/cs));(grid.get(k)||grid.set(k,[]).get(k)).push(p)});
 const near=(x,y,z)=>{const gx=Math.floor(x/cs),gy=Math.floor(y/cs),gz=Math.floor(z/cs);
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){const g=grid.get(ck(gx+a,gy+b,gz+c));if(g)for(const p of g)if((p.x-x)**2+(p.y-y)**2+(p.z-z)**2<rad*rad)return true}return false};
 for(let pass=0;pass<10;pass++){
  if(I.length/3>maxT/2)break;
  const mids=new Map();let split=false;const out=[],op=[];
  const mid=(a,b)=>{const dx=P[3*a]-P[3*b],dy=P[3*a+1]-P[3*b+1],dz=P[3*a+2]-P[3*b+2];if(dx*dx+dy*dy+dz*dz<=L2)return -1;
   const k=a<b?a*4194304+b:b*4194304+a;let m=mids.get(k);if(m!==undefined)return m;
   const mx=(P[3*a]+P[3*b])/2,my=(P[3*a+1]+P[3*b+1])/2,mz=(P[3*a+2]+P[3*b+2])/2;
   if(!near(mx,my,mz)&&!near(P[3*a],P[3*a+1],P[3*a+2])&&!near(P[3*b],P[3*b+1],P[3*b+2])){mids.set(k,-1);return -1}
   m=P.length/3;P.push(mx,my,mz);mids.set(k,m);return m};
  for(let t=0;t<I.length;t+=3){
   const v=[I[t],I[t+1],I[t+2]],m=[mid(v[0],v[1]),mid(v[1],v[2]),mid(v[2],v[0])],cnt=(m[0]>=0)+(m[1]>=0)+(m[2]>=0),pp=PA[t/3];
   if(!cnt){out.push(v[0],v[1],v[2]);op.push(pp);continue}split=true;
   if(cnt===3){out.push(v[0],m[0],m[2],m[0],v[1],m[1],m[2],m[1],v[2],m[0],m[1],m[2]);op.push(pp,pp,pp,pp);continue}
   if(cnt===1){const k=m[0]>=0?0:m[1]>=0?1:2;const a=v[k],b=v[(k+1)%3],c=v[(k+2)%3];out.push(a,m[k],c,m[k],b,c);op.push(pp,pp);continue}
   const k=m[0]<0?0:m[1]<0?1:2;const a=v[(k+1)%3],b=v[(k+2)%3],c=v[k],m1=m[(k+1)%3],m2=m[(k+2)%3];out.push(m1,b,m2,a,m1,m2,a,m2,c);op.push(pp,pp,pp)}
  I=new Uint32Array(out);PA=Uint32Array.from(op);if(!split)break}
 return {pos:new Float32Array(P),idx:I,par:PA};
}
function ensureMesh(){
 if(!base0)return;const f=S.fx.spikes,on=f.on&&f.len>0;
 const want=on?'sp|'+siteKey():'plain';if(want===meshKey)return;
 if(!on)setBase(base0);
 else{const sites=spikeSites(),rb=f.width/100*base0.D*.25,r=subdivideLocal(base0.pos,base0.idx,base0.par,sites,rb*1.15,Math.max(rb/(sites.length>150?6:8),base0.D/700),2000000);
  setBase({pos:r.pos,idx:r.idx,par:r.par,H:base0.H,D:base0.D,R:base0.R})}
 meshKey=want;
}
async function rebuild(fit){
 busy(L('Netz wird verfeinert …','Refining mesh …'));await tick();
 try{
  const o=orient(M.raw,(M.zUp?1:0)+S.flip);
  geoO.dispose();geoO=new THREE.BufferGeometry();geoO.setAttribute('position',new THREE.BufferAttribute(o.pos,3));geoO.setIndex(new THREE.BufferAttribute(M.idx,1));geoO.computeVertexNormals();
  meshO.geometry=meshG.geometry=geoO;ghostLine.geometry.dispose();ghostLine.geometry=new THREE.EdgesGeometry(geoO,25);
  const sd=subdivide(o.pos,M.idx,o.D/RES[S.res],1500000);
  base0={pos:sd.pos,idx:sd.idx,par:sd.par,nrm:normals(sd.pos,sd.idx),H:o.H,D:o.D,R:o.R,id:Math.random()};origAdj=null;
  meshKey='';siteC.k='';setBase(base0);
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
 const mark=new Uint8Array(n),list=[];
 const add=vs=>{for(const v of vs)if(!mark[v]){mark[v]=1;list.push(v)}};
 const ring=k=>{for(let j=0;j<k;j++){const cur=list.slice();for(const v of cur)for(let e=off[v];e<off[v+1];e++){const u=nb[e];if(!mark[u]){mark[u]=1;list.push(u)}}}};
 add(r.verts);ring(4);let best=r.count,bestOut=out.slice();const t0=performance.now();
 for(let round=0;round<30&&r.count&&performance.now()-t0<1200;round++){
  for(let it=0;it<8;it++)for(const v of list){const k=off[v+1]-off[v];if(!k)continue;const WPr=wpC.w,w=zoneW(Pb[3*v+1],H,S.zb,S.zt,fade)*(WPr?WPr[v]:1);if(!w)continue;
   let dx=0,dy=0,dz=0;for(let e=off[v];e<off[v+1];e++){const q=3*nb[e];dx+=out[q]-Pb[q];dy+=out[q+1]-Pb[q+1];dz+=out[q+2]-Pb[q+2]}
   const q=3*v,f=w;out[q]+=f*(Pb[q]+dx/k-out[q]);out[q+1]+=f*(Pb[q+1]+dy/k-out[q+1]);out[q+2]+=f*(Pb[q+2]+dz/k-out[q+2])}
  r=foldScan(out);if(r.count<best){best=r.count;bestOut=null}else if(!bestOut&&r.count>best){bestOut=null}
  if(r.count<=best)bestOut=out.slice();add(r.verts);ring(r.count>best?3:2)}
 if(bestOut&&r.count>best){out.set(bestOut);r.count=best}
 return {before,after:Math.min(r.count,best)};
}
let fixInfo={before:0,after:0},autoFix=true,quick=false;
function updateColors(){
 if(!base||!geoV.attributes.color)return;const C=geoV.attributes.color.array,src=base.cr.src,W=protWeights(),show=sel==='protect'&&W;
 for(let i=0;i<src.length;i++){const w=show?W[src[i]]:1;C[3*i]=.45+.55*w;C[3*i+1]=.88+.12*w;C[3*i+2]=.83+.17*w}
 geoV.attributes.color.needsUpdate=true;
}
function updateDisplay(out){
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
 for(let p=0;p<pairs.length;p+=2){const a=3*pairs[p],b=3*pairs[p+1],d=tn[a]*tn[b]+tn[a+1]*tn[b+1]+tn[a+2]*tn[b+2];if(d<-.8&&d<fN[a]*fN[b]+fN[a+1]*fN[b+1]+fN[a+2]*fN[b+2]-1){let q=I[b];if(q===I[a]||q===I[a+1]||q===I[a+2])q=I[b+1];if(q===I[a]||q===I[a+1]||q===I[a+2])q=I[b+2];const pa=3*I[a],pq=3*q;if((out[pq]-out[pa])*tn[a]+(out[pq+1]-out[pa+1])*tn[a+1]+(out[pq+2]-out[pa+2])*tn[a+2]>0)flips++}}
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
 const WP=protWeights();
 if(WP){const B0=base.pos,cy=cylOn(),R=S.prot.dia/2,[cy0,cy1]=cy?cylRange():[0,0];
  for(let i=0,v=0;i<out.length;i+=3,v++){const w=WP[v];if(w<1){out[i]=B0[i]+(out[i]-B0[i])*w;out[i+1]=B0[i+1]+(out[i+1]-B0[i+1])*w;out[i+2]=B0[i+2]+(out[i+2]-B0[i+2])*w}
   if(cy&&w>0){const y=out[i+1];if(y>cy0&&y<cy1){const r=Math.hypot(out[i],out[i+2]);if(r<R){let ux=out[i],uz=out[i+2],l=r;if(l<1e-6){ux=B0[i];uz=B0[i+2];l=Math.hypot(ux,uz)||1}out[i]=ux/l*R;out[i+2]=uz/l*R}}}}
  for(let i=0;i<out.length;i+=3){const x=out[i],y=out[i+1],z=out[i+2];if(x<mn[0])mn[0]=x;if(x>mx[0])mx[0]=x;if(y<mn[1])mn[1]=y;if(y>mx[1])mx[1]=y;if(z<mn[2])mn[2]=z;if(z>mx[2])mx[2]=z}}
 fixInfo=autoFix&&!quick?repairFolds(out,P):{before:0,after:0};
 updateDisplay(out);updateColors();updateRuler(mn,mx);
 LM={w:mx[0]-mn[0],d:mx[2]-mn[2],h:mx[1]-mn[1]};showMeas();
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
  S.flip=0;showOrig=false;const hadProt=loadProt();await rebuild(true);commit();renderTiles();renderDetail();if(hadProt)toast(L('Gespeicherter Schutz für diese Datei wiederhergestellt','Saved protection restored for this file'));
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
 const f=FX.find(x=>x.id===sel),st=S.fx[sel];
 $('#detail').innerHTML=`<div class="dh"><b>${tr(f.n)}</b><label class="sw"><input type="checkbox" id="fxon"${st.on?' checked':''}><span></span><i id="fxonl" style="font-style:normal">${st.on?L('An','On'):L('Aus','Off')}</i></label></div><p class="hint">${tr(f.h)}</p>`+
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

$('#tiles').addEventListener('click',e=>{const b=e.target.closest('.tile');if(!b)return;sel=b.dataset.id;renderTiles();renderDetail()});
$('#detail').addEventListener('input',e=>{
 const t=e.target;
 if(sel==='protect'){
  if(S.prot.locked)return;
  if(t.id==='cylon'){S.prot.cyl=t.checked;wpC.k='';renderTiles();req();commit();return}
  if(t.dataset.z){const k=t.dataset.z;S[k]=+t.value;$(`#detail [data-o="${k}"]`).textContent=fmtV(S[k],{u:' mm'});showZones();quick=true;req();return}
  if(t.dataset.pk){const k=t.dataset.pk;S.prot[k]=+t.value;$(`#detail [data-o="${k}"]`).textContent=fmtV(S.prot[k],PP[k]);if(k!=='tol'){updateCylVis();quick=true;req()}return}
  return}
 if(t.id==='fxon'){S.fx[sel].on=t.checked;$('#fxonl').textContent=t.checked?L('An','On'):L('Aus','Off');renderTiles();req();commit();return}
 const k=t.dataset.k;if(!k)return;const p=FX.find(x=>x.id===sel).p.find(q=>q.k===k);
 S.fx[sel][k]=+t.value;$(`#detail [data-o="${k}"]`).textContent=fmtV(t.value,p);
 if(!S.fx[sel].on){S.fx[sel].on=true;$('#fxon').checked=true;$('#fxonl').textContent=L('An','On');renderTiles()}
 if(!p.lazy){quick=true;req()}
});
$('#detail').addEventListener('click',e=>{
 if(sel==='protect'){
  if(e.target.closest('#lockbtn')){S.prot.locked=!S.prot.locked;if(S.prot.locked){wand=false;renderer.domElement.style.cursor=''}saveProt();renderProtect();renderTiles();toast(S.prot.locked?L('Schutz gesperrt','Protection locked'):L('Schutz entsperrt','Protection unlocked'));return}
  if(S.prot.locked)return;
  if(e.target.closest('#wandbtn')){wand=!wand;renderProtect();renderer.domElement.style.cursor=wand?'crosshair':'';if(wand)toast(L('Zauberstab: Fläche im 3D-Bild anklicken','Magic wand: click a surface in the 3D view'));return}
  if(e.target.closest('#wandclr')){PF=null;protVer++;wpC.k='';saveProt();renderProtect();renderTiles();req();return}
  const pf=e.target.closest('[data-pf]');if(pf){S.prot.from=+pf.dataset.pf;wpC.k='';renderProtect();updateCylVis();req();commit();saveProt()}
  return}
 const b=e.target.closest('[data-sk]');if(!b)return;const st=S.fx[sel];st[b.dataset.sk]=+b.dataset.sv;st.on=true;renderTiles();renderDetail();req();commit()});
$('#detail').addEventListener('change',e=>{if(e.target.dataset.k||e.target.dataset.z||e.target.dataset.pk){quick=false;if(sel==='protect'){renderTiles();if(e.target.dataset.z||e.target.dataset.pk!=='tol')saveProt()}req();commit()}});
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
$('#flip').addEventListener('click',async()=>{if(!M)return;S.flip=(S.flip+1)%4;await rebuild(true);commit()});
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
 if(!wand||!pd||!base||showOrig||S.prot.locked)return;if(Math.hypot(e.clientX-pd.x,e.clientY-pd.y)>5)return;
 const r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);
 const hit=ray.intersectObject(meshD,false)[0];if(!hit){toast(L('Keine Fläche getroffen','No surface hit'));return}
 wandSelect(base.par[hit.faceIndex],e.shiftKey?1:e.altKey?-1:0);
});
function protKey(){return M?'orgdef.prot.'+M.name+'.'+(M.idx.length/3):''}
function saveProt(){if(!M)return;try{let b='';if(PF){const by=new Uint8Array(Math.ceil(PF.length/8));PF.forEach((v,i)=>{if(v)by[i>>3]|=1<<(i&7)});for(let i=0;i<by.length;i+=8192)b+=String.fromCharCode.apply(null,by.subarray(i,i+8192))}
 localStorage.setItem(protKey(),JSON.stringify({f:b?btoa(b):'',p:S.prot,zb:S.zb,zt:S.zt}))}catch(e){}}
function loadProt(){PF=null;protVer++;wpC.k='';if(!M)return false;try{const d=JSON.parse(localStorage.getItem(protKey()));if(!d)return false;
 if(d.f){const s2=atob(d.f),nf=M.idx.length/3;PF=new Uint8Array(nf);for(let i=0;i<nf;i++)if(s2.charCodeAt(i>>3)&(1<<(i&7)))PF[i]=1}
 Object.assign(S.prot,d.p||{});if(d.zb!==undefined){S.zb=d.zb;S.zt=d.zt}return true}catch(e){return false}}
const cylMesh=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,48,1,true),new THREE.MeshBasicMaterial({color:'#2fb5a8',transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false,depthTest:false}));
cylMesh.renderOrder=12;cylMesh.visible=false;scene.add(cylMesh);
function updateCylVis(){if(!base0||!S.prot.cyl||sel!=='protect'){cylMesh.visible=false;return}const [y0,y1]=cylRange(),a=Math.max(y0,0),b=Math.min(y1,base0.H);
 cylMesh.scale.set(S.prot.dia/2,Math.max(.1,b-a),S.prot.dia/2);cylMesh.position.set(0,(a+b)/2,0);cylMesh.visible=true}
function clearAll(){
 M=null;base=null;base0=null;PF=null;protVer++;wand=false;renderer.domElement.style.cursor='';meshKey='';siteC.k='';spC.k1='';spC.k2='';sm={key:'',pos:null};LB=null;rKey='';svg.innerHTML='';
 for(const g of [geoD,geoV,geoO])g.dispose();
 geoD=new THREE.BufferGeometry();geoV=new THREE.BufferGeometry();geoO=new THREE.BufferGeometry();
 meshD.geometry=geoV;meshO.geometry=meshG.geometry=geoO;ghostLine.geometry.dispose();ghostLine.geometry=new THREE.BufferGeometry();
 S.fx=defaults();S.flip=0;sel='noise';showOrig=false;showGhost=false;$('#psel').value='';
 $('#warn').style.display='none';$('#fixinfo').textContent='';$('#meas').textContent='–';
 hist.length=0;last=null;commit();renderAll();fitScene(100,170);$('#drop').style.display='';
}
$('#new').addEventListener('click',()=>{if(!M){clearAll();return}$('#newd').style.display='grid'});
$('#newno').addEventListener('click',()=>$('#newd').style.display='none');
$('#newyes').addEventListener('click',()=>{$('#newd').style.display='none';clearAll();toast(L('Leeres Fenster – neue Datei laden oder hineinziehen.','Empty window – open a file or drop one in.'))});
$('#pick').addEventListener('click',()=>$('#file').click());
$('#demo').addEventListener('click',loadDemo);
$('#file').addEventListener('change',e=>{const f=e.target.files[0];if(f)openFile(f);e.target.value=''});
$('#rand').addEventListener('click',()=>{
 S.seed=Math.floor(Math.random()*1e9);seedAll();S.fx.bend.dir=Math.round(Math.random()*360);S.fx.lean.dir=Math.round(Math.random()*360);
 if(!Object.values(S.fx).some(f=>f.on)){Object.assign(S.fx.noise,{on:true,amp:30});sel='noise'}
 renderTiles();renderDetail();req();commit();
});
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
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!e.shiftKey&&e.target.tagName!=='INPUT'){e.preventDefault();undo()}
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
 const closed=!ec.open&&!ec.nonman&&!G.openCols,clean=!G.overlap&&folds<5&&!G.inverted,thick=th.count<30;
 items.push(chkItem(closed?'ok':'fix',L('Geschlossene Hülle','Closed shell'),closed?L('Keine Löcher, keine offenen Kanten.','No holes, no open edges.'):L(`${ec.open+ec.nonman+G.openCols} offene oder doppelte Kanten gefunden.`,`${ec.open+ec.nonman+G.openCols} open or duplicate edges found.`)));
 items.push(chkItem(clean?'ok':'fix',L('Keine Überschneidungen','No self-intersections'),clean?L('Die Oberfläche durchdringt sich nirgends.','The surface does not intersect itself anywhere.'):L(`Die Oberfläche durchdringt sich${G.overlap?` an ${fmtV3(G.overlap*G.v**3)}`:''}${folds>=5?` (${folds} Faltstellen)`:''}.`,`The surface intersects itself${G.overlap?` in ${fmtV3(G.overlap*G.v**3)}`:''}${folds>=5?` (${folds} folds)`:''}.`)));
 items.push(chkItem(thick?'ok':'fix',L('Wandstärke ≥ ','Wall thickness ≥ ')+fmtL(.8),thick?L('Keine zu dünnen Stellen.','No areas that are too thin.'):L(`Stellen dünner als ca. ${fmtL(G.v*2)} gefunden (Düse 0,4 mm).`,`Areas thinner than about ${fmtL(G.v*2)} found (0.4 mm nozzle).`)));
 let mesh={pos:A,idx:I},repaired=false;
 if(!closed||!clean||!thick){
  show(chkItem('run',L('Automatische Reparatur','Automatic repair'),L('Das Objekt wird als saubere, geschlossene Hülle neu aufgebaut …','Rebuilding the object as a clean, closed shell …')));
  const WPe=protWeights();let snapTris=null;
  if(WPe){const tl=[],B=A;for(let t=0;t<I.length;t+=3){if(WPe[I[t]]===0&&WPe[I[t+1]]===0&&WPe[I[t+2]]===0)for(let k=0;k<3;k++){const q=3*I[t+k];tl.push(B[q],B[q+1],B[q+2])}}if(tl.length)snapTris=new Float32Array(tl)}
  const r=await remesh(G,th,prog,S.zb>0?st0.mn[1]:undefined,snapTris);if(my!==checkRun)return;
  const ec2=edgeCheck(r.idx);
  if(ec2.open||ec2.nonman||!r.idx.length){items.push(chkItem('bad',L('Reparatur fehlgeschlagen','Repair failed'),L('Die Hülle ließ sich nicht schließen. Es wird keine Datei erstellt. Bitte Stärke der Effekte verringern.','The shell could not be closed. No file will be created. Please reduce the effect strength.')));show();prog(L('Nicht druckbar – keine Datei.','Not printable – no file.'));return}
  if(S.prot.cyl&&base0){const R=S.prot.dia/2,[y0,y1]=cylRange(),Q=r.pos,fl=r.snapFlag;
   for(let i=0,v=0;i<Q.length;i+=3,v++){if(fl[v])continue;const y=Q[i+1];if(y>y0&&y<y1){const rr=Math.hypot(Q[i],Q[i+2]);if(rr<R&&rr>1e-6){Q[i]*=R/rr;Q[i+2]*=R/rr}}}}
  mesh=r;repaired=true;
  items.push(chkItem('ok',L('Repariert','Repaired'),L(`Neue geschlossene Hülle ohne Überschneidungen, dünne Stellen verstärkt (Auflösung ${fmtL(G.v)}, ${(r.idx.length/3).toLocaleString(LOC())} Dreiecke).`,`New closed shell without intersections, thin areas reinforced (resolution ${fmtL(G.v)}, ${(r.idx.length/3).toLocaleString(LOC())} triangles).`)));
 }
 {const WPc=protWeights();
  if(WPc){const nP=WPc.reduce((a,w)=>a+(w===0?1:0),0);items.push(chkItem('ok',L('Geschützte Bereiche','Protected areas'),L(`${nP.toLocaleString(LOC())} Punkte exakt unverändert${repaired&&mesh.snapped!==undefined?` (nach Reparatur ${mesh.snapped.toLocaleString(LOC())} Punkte auf die Originalfläche zurückgesetzt)`:''}.`,`${nP.toLocaleString(LOC())} points exactly unchanged${repaired&&mesh.snapped!==undefined?` (after repair ${mesh.snapped.toLocaleString(LOC())} points restored to the original surface)`:''}.`)))}
  if(S.prot.cyl&&base0){const R=S.prot.dia/2-.05,[y0,y1]=cylRange(),Q=mesh.pos,fl=mesh.snapFlag;let bad=0;
   for(let i=0,v=0;i<Q.length;i+=3,v++){const y=Q[i+1];if(y>y0+.3&&y<y1-.3&&Q[i]*Q[i]+Q[i+2]*Q[i+2]<R*R){if(repaired?!(fl&&fl[v]):WPc&&WPc[v]>0)bad++}}
   if(bad){items.push(chkItem('bad',L('Bohrung frei','Bore clear'),L(`In die Bohrung Ø ${fmtL(S.prot.dia)} ragen ${bad} Punkte hinein. Es wird keine Datei erstellt.`,`${bad} points reach into the Ø ${fmtL(S.prot.dia)} bore. No file will be created.`)));show();prog(L('Bohrung nicht frei – keine Datei.','Bore not clear – no file.'));sum.className='badt';return}
   items.push(chkItem('ok',L('Bohrung frei','Bore clear'),L(`Ø ${fmtL(S.prot.dia)}, ${fmtL(S.prot.depth)} tief ${S.prot.from===0?'von oben':'von unten'} – frei.`,`Ø ${fmtL(S.prot.dia)}, ${fmtL(S.prot.depth)} deep ${S.prot.from===0?'from the top':'from the bottom'} – clear.`)))}}
 const st=repaired?surfaceStats(mesh.pos,mesh.idx):st0,W2=st.mx[0]-st.mn[0],T2=st.mx[2]-st.mn[2],H2=st.mx[1]-st.mn[1];
 const BED=bed(),bx=Math.max(BED.x,BED.y),by=Math.min(BED.x,BED.y),fits=Math.max(W2,T2)<=bx&&Math.min(W2,T2)<=by&&H2<=BED.z,sc=fits?1:Math.min(bx/Math.max(W2,T2),by/Math.min(W2,T2),BED.z/H2)*.98,bs=`${fmtL(BED.x)} × ${fmtL(BED.y)} × ${fmtL(BED.z)}`;
 items.push(chkItem(fits?'ok':'fix',L('Passt auf die Druckplatte','Fits the build plate'),fits?`${fmtL(W2)} × ${fmtL(T2)} × ${fmtL(H2)} – ${BED.n}: ${bs}.`:L(`${fmtL(W2)} × ${fmtL(T2)} × ${fmtL(H2)} ist zu groß für ${BED.n} (${bs}).`,`${fmtL(W2)} × ${fmtL(T2)} × ${fmtL(H2)} is too large for ${BED.n} (${bs}).`)));
 const ov=st.total?st.over/st.total*100:0;
 items.push(chkItem(ov>8?'info':'ok',L('Überhänge','Overhangs'),ov>.5?L(`${fm1(ov)} % der Oberfläche hängen steiler als 45° über – dort braucht es Stützen.`,`${fm1(ov)} % of the surface overhangs more than 45° – supports needed there.`):L('Kaum Überhänge, Stützen kaum nötig.','Hardly any overhangs, few supports needed.')));
 items.push(chkItem(st.foot<30?'info':'ok',L('Standfläche','Base contact'),st.foot<30?L(`Nur ${fmtA(st.foot)} flache Auflage – Rand (Brim) oder Stützen empfohlen.`,`Only ${fmtA(st.foot)} of flat contact – a brim or supports are recommended.`):L(`${fmtA(st.foot)} flache Auflage.`,`${fmtA(st.foot)} of flat contact.`)));
 show();
 EX={mesh,sc};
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
 try{const P=exportPos(EX.mesh.pos,sc),I=EX.mesh.idx,files={};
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
const STAT={'3D-Dateien organisch verformen':'Shape 3D files organically','Effekte':'Effects','Vorlage':'Preset','Ansicht':'View','Farbe':'Color','Oberfläche':'Finish','Matt':'Matte','Glänzend':'Glossy',
'Feinheit des Netzes':'Mesh resolution','Grob':'Coarse','Mittel':'Medium','Fein':'Fine','Sehr fein':'Very fine','Falten':'Folds','Falten automatisch glätten':'Smooth folds automatically','Maße':'Dimensions','Drucker':'Printer','Einheit':'Units',
'Ansicht & Lage':'View & orientation','Objekt zentrieren':'Center object','Kippen 90°':'Rotate 90°','Einstellungen':'Settings','Merken':'Remember','Gemerkte laden':'Load remembered','Neu':'New','Zurück':'Undo','Original':'Original','Geist':'Ghost',
'Datei laden':'Open file','Zufall':'Random','Exportieren':'Export','3D-Datei hier hineinziehen':'Drop a 3D file here','STL, OBJ oder 3MF. Die Datei bleibt auf deinem Rechner, es wird nichts hochgeladen.':'STL, OBJ or 3MF. The file stays on your computer – nothing is uploaded.',
'Datei wählen':'Choose file','Beispiel laden':'Load example','Moment …':'One moment …','Druckprüfung & Export':'Print check & export','Auf Druckplatte verkleinern':'Scale down to fit the build plate','Dateiname':'File name',
'3MF (für Bambu Studio)':'3MF (for Bambu Studio and other slicers)','Abbrechen':'Cancel','Speichern':'Save','Neu anfangen?':'Start over?','Das aktuelle Objekt und alle Effekte werden entfernt. Nicht exportierte Änderungen gehen verloren.':'The current object and all effects will be removed. Unexported changes will be lost.',
'Leeres Fenster':'Empty window','Neues, leeres Fenster':'New, empty window','Rückgängig (⌘Z)':'Undo (⌘Z)','Original zeigen':'Show original','Lineal ein/aus':'Rulers on/off','Original als Geisterbild':'Show original as ghost','Breite':'Width','Tiefe':'Depth','Höhe':'Height'};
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
}

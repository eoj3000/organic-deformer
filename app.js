(()=>{var pc="170",Cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},af=0,jc=1,lf=2;var lu=1,mc=2,Fi=3,is=0,vn=1,ei=2,es=0,Zs=1,Jc=2,Kc=3,Qc=4,cf=5,vs=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,xf=203,Ka=204,Qa=205,_f=206,vf=207,yf=208,Mf=209,bf=210,Sf=211,wf=212,Ef=213,Af=214,tl=0,el=1,nl=2,tr=3,il=4,sl=5,rl=6,ol=7,gc=0,Tf=1,Cf=2,ns=0,Rf=1,Pf=2,If=3,xc=4,Lf=5,Df=6,Uf=7;var cu=300,er=301,nr=302,al=303,ll=304,la=306,ss=1e3,bi=1001,ir=1002,On=1003,Nf=1004;var to=1005;var Un=1006,ya=1007;var Si=1008;var ki=1009,hu=1010,uu=1011,Lr=1012,_c=1013,Ms=1014,Oi=1015,kr=1016,vc=1017,yc=1018,sr=1020,fu=35902,du=1021,pu=1022,ui=1023,mu=1024,gu=1025,js=1026,rr=1027,xu=1028,Mc=1029,_u=1030,bc=1031;var Sc=1033,Po=33776,Io=33777,Lo=33778,Do=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37808,xl=37809,_l=37810,vl=37811,yl=37812,Ml=37813,bl=37814,Sl=37815,wl=37816,El=37817,Al=37818,Tl=37819,Cl=37820,Rl=37821,Uo=36492,Pl=36494,Il=36495,vu=36283,Ll=36284,Dl=36285,Ul=36286;var No=2300,Nl=2301,Ma=2302,th=2400,eh=2401,nh=2402;var Ff=3200,Of=3201;var wc=0,zf=1,Qi="",_n="srgb",fr="srgb-linear",ca="linear",Ze="srgb";var Ds=7680;var ih=519,Bf=512,kf=513,Vf=514,yu=515,Hf=516,Gf=517,Wf=518,Xf=519,sh=35044;var rh="300 es",zi=2e3,Fo=2001,Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oh=1234567,Js=Math.PI/180,Dr=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function bn(i,t,e){return Math.max(t,Math.min(e,i))}function Ec(i,t){return(i%t+t)%t}function qf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yf(i,t,e){return i!==t?(e-i)/(t-i):0}function Pr(i,t,e){return(1-e)*i+e*t}function $f(i,t,e,n){return Pr(i,t,1-Math.exp(-e*n))}function Zf(i,t=1){return t-Math.abs(Ec(i,t*2)-t)}function jf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qf(i,t){return i+Math.random()*(t-i)}function td(i){return i*(.5-Math.random())}function ed(i){i!==void 0&&(oh=i);let t=oh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nd(i){return i*Js}function id(i){return i*Dr}function sd(i){return(i&i-1)===0&&i!==0}function rd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function od(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ad(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),h=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),l=o((t-n)/2),p=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,h*f,h*l,a*c);break;case"YZY":i.set(h*l,a*u,h*f,a*c);break;case"ZXZ":i.set(h*f,h*l,a*u,a*c);break;case"XZX":i.set(a*u,h*x,h*p,a*c);break;case"YXY":i.set(h*p,a*u,h*x,a*c);break;case"ZYZ":i.set(h*x,h*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mu={DEG2RAD:Js,RAD2DEG:Dr,generateUUID:dr,clamp:bn,euclideanModulo:Ec,mapLinear:qf,inverseLerp:Yf,lerp:Pr,damp:$f,pingpong:Zf,smoothstep:jf,smootherstep:Jf,randInt:Kf,randFloat:Qf,randFloatSpread:td,seededRandom:ed,degToRad:nd,radToDeg:id,isPowerOfTwo:sd,ceilPowerOfTwo:rd,floorPowerOfTwo:od,setQuaternionFromProperEuler:ad,normalize:Ln,denormalize:Ys},me=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class i{constructor(t,e,n,s,r,o,a,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,c)}set(t,e,n,s,r,o,a,h,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],u=n[4],f=n[7],l=n[2],p=n[5],x=n[8],_=s[0],m=s[3],d=s[6],w=s[1],A=s[4],M=s[7],O=s[2],P=s[5],L=s[8];return r[0]=o*_+a*w+h*O,r[3]=o*m+a*A+h*P,r[6]=o*d+a*M+h*L,r[1]=c*_+u*w+f*O,r[4]=c*m+u*A+f*P,r[7]=c*d+u*M+f*L,r[2]=l*_+p*w+x*O,r[5]=l*m+p*A+x*P,r[8]=l*d+p*M+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*h+s*r*c-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],u=t[8],f=u*o-a*c,l=a*h-u*r,p=c*r-o*h,x=e*f+n*l+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=l*_,t[4]=(u*e-s*h)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*h-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+t,-s*c,s*h,-s*(-c*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ba.makeScale(t,e)),this}rotate(t){return this.premultiply(ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ba=new Ae;function bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=Ur("canvas");return i.style.display="block",i}var ah={};function Cr(i){i in ah||(ah[i]=!0,console.warn(i))}function cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ud(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Be={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ze&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ze&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lh=[.64,.33,.3,.6,.15,.06],ch=[.2126,.7152,.0722],hh=[.3127,.329],uh=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Be.define({[fr]:{primaries:lh,whitePoint:hh,transfer:ca,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:ch,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:lh,whitePoint:hh,transfer:Ze,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:ch,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}});var Us,Fl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=Ur("canvas")),Us.width=t.width,Us.height=t.height;let n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fd=0,Oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sa(s[o].image)):r.push(Sa(s[o]))}else r=Sa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dd=0,Yn=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=Un,o=Si,a=ui,h=ki,c=i.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=dr(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case ir:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case ir:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=cu;Yn.DEFAULT_ANISOTROPY=1;var je=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,c=h[0],u=h[4],f=h[8],l=h[1],p=h[5],x=h[9],_=h[2],m=h[6],d=h[10];if(Math.abs(u-l)<.01&&Math.abs(f-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+l)<.1&&Math.abs(f+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(p+1)/2,O=(d+1)/2,P=(u+l)/4,L=(f+_)/4,F=(x+m)/4;return A>M&&A>O?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=P/n,r=L/n):M>O?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=P/s,r=F/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=L/r,s=F/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-x)*(m-x)+(f-_)*(f-_)+(l-u)*(l-u));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(f-_)/w,this.z=(l-u)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends Ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zo=class extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let h=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],l=r[o+0],p=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=h,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=l,t[e+1]=p,t[e+2]=x,t[e+3]=_;return}if(f!==_||h!==l||c!==p||u!==x){let m=1-a,d=h*l+c*p+u*x+f*_,w=d>=0?1:-1,A=1-d*d;if(A>Number.EPSILON){let O=Math.sqrt(A),P=Math.atan2(O,d*w);m=Math.sin(m*P)/O,a=Math.sin(a*P)/O}let M=a*w;if(h=h*m+l*M,c=c*m+p*M,u=u*m+x*M,f=f*m+_*M,m===1-a){let O=1/Math.sqrt(h*h+c*c+u*u+f*f);h*=O,c*=O,u*=O,f*=O}}t[e]=h,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],h=n[s+1],c=n[s+2],u=n[s+3],f=r[o],l=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*f+h*p-c*l,t[e+1]=h*x+u*l+c*f-a*p,t[e+2]=c*x+u*p+a*l-h*f,t[e+3]=u*x-a*f-h*l-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),l=h(n/2),p=h(s/2),x=h(r/2);switch(o){case"XYZ":this._x=l*u*f+c*p*x,this._y=c*p*f-l*u*x,this._z=c*u*x+l*p*f,this._w=c*u*f-l*p*x;break;case"YXZ":this._x=l*u*f+c*p*x,this._y=c*p*f-l*u*x,this._z=c*u*x-l*p*f,this._w=c*u*f+l*p*x;break;case"ZXY":this._x=l*u*f-c*p*x,this._y=c*p*f+l*u*x,this._z=c*u*x+l*p*f,this._w=c*u*f-l*p*x;break;case"ZYX":this._x=l*u*f-c*p*x,this._y=c*p*f+l*u*x,this._z=c*u*x-l*p*f,this._w=c*u*f+l*p*x;break;case"YZX":this._x=l*u*f+c*p*x,this._y=c*p*f+l*u*x,this._z=c*u*x-l*p*f,this._w=c*u*f-l*p*x;break;case"XZY":this._x=l*u*f-c*p*x,this._y=c*p*f-l*u*x,this._z=c*u*x+l*p*f,this._w=c*u*f+l*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],c=e[2],u=e[6],f=e[10],l=n+a+f;if(l>0){let p=.5/Math.sqrt(l+1);this._w=.25/p,this._x=(u-h)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-h)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(h+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(h+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*h,this._y=s*u+o*h+r*a-n*c,this._z=r*u+o*c+n*h-s*a,this._w=o*u-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(h),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,l=Math.sin(e*u)/c;return this._w=o*f+this._w*l,this._x=n*f+this._x*l,this._y=s*f+this._y*l,this._z=r*f+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+h*c+o*f-a*u,this.y=n+h*u+a*c-r*f,this.z=s+h*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new V,dh=new fi,bs=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),no.subVectors(this.max,br),Ns.subVectors(t.a,br),Fs.subVectors(t.b,br),Os.subVectors(t.c,br),Yi.subVectors(Fs,Ns),$i.subVectors(Os,Fs),fs.subVectors(Ns,Os);let e=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-fs.z,fs.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,fs.z,0,-fs.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-fs.y,fs.x,0];return!Ea(e,Ns,Fs,Os,no)||(e=[1,0,0,0,1,0,0,0,1],!Ea(e,Ns,Fs,Os,no))?!1:(io.crossVectors(Yi,$i),e=[io.x,io.y,io.z],Ea(e,Ns,Fs,Os,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Pi=[new V,new V,new V,new V,new V,new V,new V,new V],ai=new V,eo=new bs,Ns=new V,Fs=new V,Os=new V,Yi=new V,$i=new V,fs=new V,br=new V,no=new V,io=new V,ds=new V;function Ea(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),h=t.dot(ds),c=e.dot(ds),u=n.dot(ds);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>a)return!1}return!0}var pd=new bs,Sr=new V,Aa=new V,Ss=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Aa)),this.expandByPoint(Sr.copy(t.center).sub(Aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new V,Ta=new V,so=new V,Zi=new V,Ca=new V,ro=new V,Ra=new V,rs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ta.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(Ta);let r=t.distanceTo(e)*.5,o=-this.direction.dot(so),a=Zi.dot(this.direction),h=-Zi.dot(so),c=Zi.lengthSq(),u=Math.abs(1-o*o),f,l,p,x;if(u>0)if(f=o*h-a,l=o*a-h,x=r*u,f>=0)if(l>=-x)if(l<=x){let _=1/u;f*=_,l*=_,p=f*(f+o*l+2*a)+l*(o*f+l+2*h)+c}else l=r,f=Math.max(0,-(o*l+a)),p=-f*f+l*(l+2*h)+c;else l=-r,f=Math.max(0,-(o*l+a)),p=-f*f+l*(l+2*h)+c;else l<=-x?(f=Math.max(0,-(-o*r+a)),l=f>0?-r:Math.min(Math.max(-r,-h),r),p=-f*f+l*(l+2*h)+c):l<=x?(f=0,l=Math.min(Math.max(-r,-h),r),p=l*(l+2*h)+c):(f=Math.max(0,-(o*r+a)),l=f>0?r:Math.min(Math.max(-r,-h),r),p=-f*f+l*(l+2*h)+c);else l=o>0?-r:r,f=Math.max(0,-(o*l+a)),p=-f*f+l*(l+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ta).addScaledVector(so,l),p}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,h,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,l=this.origin;return c>=0?(n=(t.min.x-l.x)*c,s=(t.max.x-l.x)*c):(n=(t.max.x-l.x)*c,s=(t.min.x-l.x)*c),u>=0?(r=(t.min.y-l.y)*u,o=(t.max.y-l.y)*u):(r=(t.max.y-l.y)*u,o=(t.min.y-l.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-l.z)*f,h=(t.max.z-l.z)*f):(a=(t.max.z-l.z)*f,h=(t.min.z-l.z)*f),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){Ca.subVectors(e,t),ro.subVectors(n,t),Ra.crossVectors(Ca,ro);let o=this.direction.dot(Ra),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);let h=a*this.direction.dot(ro.crossVectors(Zi,ro));if(h<0)return null;let c=a*this.direction.dot(Ca.cross(Zi));if(c<0||h+c>o)return null;let u=-a*Zi.dot(Ra);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class i{constructor(t,e,n,s,r,o,a,h,c,u,f,l,p,x,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,c,u,f,l,p,x,_,m)}set(t,e,n,s,r,o,a,h,c,u,f,l,p,x,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=h,d[2]=c,d[6]=u,d[10]=f,d[14]=l,d[3]=p,d[7]=x,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let l=o*u,p=o*f,x=a*u,_=a*f;e[0]=h*u,e[4]=-h*f,e[8]=c,e[1]=p+x*c,e[5]=l-_*c,e[9]=-a*h,e[2]=_-l*c,e[6]=x+p*c,e[10]=o*h}else if(t.order==="YXZ"){let l=h*u,p=h*f,x=c*u,_=c*f;e[0]=l+_*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=_+l*a,e[10]=o*h}else if(t.order==="ZXY"){let l=h*u,p=h*f,x=c*u,_=c*f;e[0]=l-_*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=_-l*a,e[2]=-o*c,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let l=o*u,p=o*f,x=a*u,_=a*f;e[0]=h*u,e[4]=x*c-p,e[8]=l*c+_,e[1]=h*f,e[5]=_*c+l,e[9]=p*c-x,e[2]=-c,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let l=o*h,p=o*c,x=a*h,_=a*c;e[0]=h*u,e[4]=_-l*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+x,e[10]=l-_*f}else if(t.order==="XZY"){let l=o*h,p=o*c,x=a*h,_=a*c;e[0]=h*u,e[4]=-f,e[8]=c*u,e[1]=l*f+_,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=_*f+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ji.crossVectors(n,Xn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ji.crossVectors(n,Xn)),ji.normalize(),oo.crossVectors(Xn,ji),s[0]=ji.x,s[4]=oo.x,s[8]=Xn.x,s[1]=ji.y,s[5]=oo.y,s[9]=Xn.y,s[2]=ji.z,s[6]=oo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],u=n[1],f=n[5],l=n[9],p=n[13],x=n[2],_=n[6],m=n[10],d=n[14],w=n[3],A=n[7],M=n[11],O=n[15],P=s[0],L=s[4],F=s[8],y=s[12],b=s[1],D=s[5],q=s[9],$=s[13],Z=s[2],ot=s[6],J=s[10],at=s[14],k=s[3],ut=s[7],Pt=s[11],Bt=s[15];return r[0]=o*P+a*b+h*Z+c*k,r[4]=o*L+a*D+h*ot+c*ut,r[8]=o*F+a*q+h*J+c*Pt,r[12]=o*y+a*$+h*at+c*Bt,r[1]=u*P+f*b+l*Z+p*k,r[5]=u*L+f*D+l*ot+p*ut,r[9]=u*F+f*q+l*J+p*Pt,r[13]=u*y+f*$+l*at+p*Bt,r[2]=x*P+_*b+m*Z+d*k,r[6]=x*L+_*D+m*ot+d*ut,r[10]=x*F+_*q+m*J+d*Pt,r[14]=x*y+_*$+m*at+d*Bt,r[3]=w*P+A*b+M*Z+O*k,r[7]=w*L+A*D+M*ot+O*ut,r[11]=w*F+A*q+M*J+O*Pt,r[15]=w*y+A*$+M*at+O*Bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],c=t[13],u=t[2],f=t[6],l=t[10],p=t[14],x=t[3],_=t[7],m=t[11],d=t[15];return x*(+r*h*f-s*c*f-r*a*l+n*c*l+s*a*p-n*h*p)+_*(+e*h*p-e*c*l+r*o*l-s*o*p+s*c*u-r*h*u)+m*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*u-n*c*u)+d*(-s*a*u-e*h*f+e*a*l+s*o*f-n*o*l+n*h*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],u=t[8],f=t[9],l=t[10],p=t[11],x=t[12],_=t[13],m=t[14],d=t[15],w=f*m*c-_*l*c+_*h*p-a*m*p-f*h*d+a*l*d,A=x*l*c-u*m*c-x*h*p+o*m*p+u*h*d-o*l*d,M=u*_*c-x*f*c+x*a*p-o*_*p-u*a*d+o*f*d,O=x*f*h-u*_*h-x*a*l+o*_*l+u*a*m-o*f*m,P=e*w+n*A+s*M+r*O;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=w*L,t[1]=(_*l*r-f*m*r-_*s*p+n*m*p+f*s*d-n*l*d)*L,t[2]=(a*m*r-_*h*r+_*s*c-n*m*c-a*s*d+n*h*d)*L,t[3]=(f*h*r-a*l*r-f*s*c+n*l*c+a*s*p-n*h*p)*L,t[4]=A*L,t[5]=(u*m*r-x*l*r+x*s*p-e*m*p-u*s*d+e*l*d)*L,t[6]=(x*h*r-o*m*r-x*s*c+e*m*c+o*s*d-e*h*d)*L,t[7]=(o*l*r-u*h*r+u*s*c-e*l*c-o*s*p+e*h*p)*L,t[8]=M*L,t[9]=(x*f*r-u*_*r-x*n*p+e*_*p+u*n*d-e*f*d)*L,t[10]=(o*_*r-x*a*r+x*n*c-e*_*c-o*n*d+e*a*d)*L,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*p-e*a*p)*L,t[12]=O*L,t[13]=(u*_*s-x*f*s+x*n*l-e*_*l-u*n*m+e*f*m)*L,t[14]=(x*a*s-o*_*s-x*n*h+e*_*h+o*n*m-e*a*m)*L,t[15]=(o*f*s-u*a*s+u*n*h-e*f*h-o*n*l+e*a*l)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,u*a+n,u*h-s*o,0,c*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,c=r+r,u=o+o,f=a+a,l=r*c,p=r*u,x=r*f,_=o*u,m=o*f,d=a*f,w=h*c,A=h*u,M=h*f,O=n.x,P=n.y,L=n.z;return s[0]=(1-(_+d))*O,s[1]=(p+M)*O,s[2]=(x-A)*O,s[3]=0,s[4]=(p-M)*P,s[5]=(1-(l+d))*P,s[6]=(m+w)*P,s[7]=0,s[8]=(x+A)*L,s[9]=(m-w)*L,s[10]=(1-(l+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);let c=1/r,u=1/o,f=1/a;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,e.setFromRotationMatrix(li),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=zi){let h=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),l=(n+s)/(n-s),p,x;if(a===zi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Fo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=u,h[9]=l,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zi){let h=this.elements,c=1/(e-t),u=1/(n-s),f=1/(o-r),l=(e+t)*c,p=(n+s)*u,x,_;if(a===zi)x=(o+r)*f,_=-2*f;else if(a===Fo)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=2*c,h[4]=0,h[8]=0,h[12]=-l,h[1]=0,h[5]=2*u,h[9]=0,h[13]=-p,h[2]=0,h[6]=0,h[10]=_,h[14]=-x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new V,li=new Qe,md=new V(0,0,0),gd=new V(1,1,1),ji=new V,oo=new V,Xn=new V,ph=new Qe,mh=new fi,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],u=s[9],f=s[2],l=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(bn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-bn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(l,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xd=0,gh=new V,Bs=new fi,Li=new Qe,ao=new V,wr=new V,_d=new V,vd=new fi,xh=new V(1,0,0),_h=new V(0,1,0),vh=new V(0,0,1),yh={type:"added"},yd={type:"removed"},ks={type:"childadded",child:null},Pa={type:"childremoved",child:null},Sn=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new di,n=new fi,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ae}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(vh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(wr,ao,this.up):Li.lookAt(ao,wr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Li),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let f=h[c];r(t.shapes,f)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),l=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),l.length>0&&(n.skeletons=l),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let h=[];for(let c in a){let u=a[c];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new V(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new V,Di=new V,Ia=new V,Ui=new V,Vs=new V,Hs=new V,Mh=new V,La=new V,Da=new V,Ua=new V,Na=new je,Fa=new je,Oa=new je,ts=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Di.subVectors(n,e),Ia.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(Di),h=ci.dot(Ia),c=Di.dot(Di),u=Di.dot(Ia),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let l=1/f,p=(c*h-a*u)*l,x=(o*u-a*h)*l;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,h){return this.getBarycoord(t,e,n,s,Ui)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Ui.x),h.addScaledVector(o,Ui.y),h.addScaledVector(a,Ui.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return Na.setScalar(0),Fa.setScalar(0),Oa.setScalar(0),Na.fromBufferAttribute(t,e),Fa.fromBufferAttribute(t,n),Oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Na,r.x),o.addScaledVector(Fa,r.y),o.addScaledVector(Oa,r.z),o}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Di.subVectors(t,e),ci.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ci.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,n),Hs.subVectors(r,n),La.subVectors(t,n);let h=Vs.dot(La),c=Hs.dot(La);if(h<=0&&c<=0)return e.copy(n);Da.subVectors(t,s);let u=Vs.dot(Da),f=Hs.dot(Da);if(u>=0&&f<=u)return e.copy(s);let l=h*f-u*c;if(l<=0&&h>=0&&u<=0)return o=h/(h-u),e.copy(n).addScaledVector(Vs,o);Ua.subVectors(t,r);let p=Vs.dot(Ua),x=Hs.dot(Ua);if(x>=0&&p<=x)return e.copy(r);let _=p*c-h*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Hs,a);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return Mh.subVectors(r,s),a=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(Mh,a);let d=1/(m+_+l);return o=_*d,a=l*d,e.copy(n).addScaledVector(Vs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},lo={h:0,s:0,l:0};function za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=Ec(t,1),e=bn(e,0,1),n=bn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=za(o,r,t+1/3),this.g=za(o,r,t),this.b=za(o,r,t-1/3)}return Be.toWorkingColorSpace(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=Su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return Be.fromWorkingColorSpace(Rn.copy(this),t),Math.round(bn(Rn.r*255,0,255))*65536+Math.round(bn(Rn.g*255,0,255))*256+Math.round(bn(Rn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.fromWorkingColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,c,u=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return t.h=h,t.s=c,t.l=u,t}getRGB(t,e=Be.workingColorSpace){return Be.fromWorkingColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=_n){Be.fromWorkingColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(lo);let n=Pr(Ji.h,lo.h,e),s=Pr(Ji.s,lo.s,e),r=Pr(Ji.l,lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new ue;ue.NAMES=Su;var Md=0,$n=class extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=dr(),this.name="",this.blending=Zs,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Qa,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==is&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wi=class extends $n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var un=new V,co=new me,Je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array),s=Ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),n=Ln(n,this.array),s=Ln(s,this.array),r=Ln(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sh&&(t.usage=this.usage),t}};var Bo=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ko=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},bd=0,ti=new Qe,Ba=new Sn,Gs=new V,qn=new bs,Er=new bs,xn=new V,Le=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?ko:Bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(qn.min,Er.min),qn.expandByPoint(xn),xn.addVectors(qn.max,Er.max),qn.expandByPoint(xn)):(qn.expandByPoint(Er.min),qn.expandByPoint(Er.max))}qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),h&&(Gs.fromBufferAttribute(t,c),xn.add(Gs)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let F=0;F<n.count;F++)a[F]=new V,h[F]=new V;let c=new V,u=new V,f=new V,l=new me,p=new me,x=new me,_=new V,m=new V;function d(F,y,b){c.fromBufferAttribute(n,F),u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,b),l.fromBufferAttribute(r,F),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,b),u.sub(c),f.sub(c),p.sub(l),x.sub(l);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),a[F].add(_),a[y].add(_),a[b].add(_),h[F].add(m),h[y].add(m),h[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let F=0,y=w.length;F<y;++F){let b=w[F],D=b.start,q=b.count;for(let $=D,Z=D+q;$<Z;$+=3)d(t.getX($+0),t.getX($+1),t.getX($+2))}let A=new V,M=new V,O=new V,P=new V;function L(F){O.fromBufferAttribute(s,F),P.copy(O);let y=a[F];A.copy(y),A.sub(O.multiplyScalar(O.dot(y))).normalize(),M.crossVectors(P,y);let D=M.dot(h[F])<0?-1:1;o.setXYZW(F,A.x,A.y,A.z,D)}for(let F=0,y=w.length;F<y;++F){let b=w[F],D=b.start,q=b.count;for(let $=D,Z=D+q;$<Z;$+=3)L(t.getX($+0)),L(t.getX($+1)),L(t.getX($+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,p=n.count;l<p;l++)n.setXYZ(l,0,0,0);let s=new V,r=new V,o=new V,a=new V,h=new V,c=new V,u=new V,f=new V;if(t)for(let l=0,p=t.count;l<p;l+=3){let x=t.getX(l+0),_=t.getX(l+1),m=t.getX(l+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),h.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let l=0,p=e.count;l<p;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),o.fromBufferAttribute(e,l+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(l+0,u.x,u.y,u.z),n.setXYZ(l+1,u.x,u.y,u.z),n.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,h){let c=a.array,u=a.itemSize,f=a.normalized,l=new c.constructor(h.length*u),p=0,x=0;for(let _=0,m=h.length;_<m;_++){a.isInterleavedBufferAttribute?p=h[_]*a.data.stride+a.offset:p=h[_]*u;for(let d=0;d<u;d++)l[x++]=c[p++]}return new Je(l,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=t(h,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let l=c[u],p=t(l,n);h.push(p)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let f=0,l=c.length;f<l;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[h]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let l=0,p=f.length;l<p;l++)u.push(f[l].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bh=new Qe,ps=new rs,ho=new Ss,Sh=new V,uo=new V,fo=new V,po=new V,ka=new V,mo=new V,wh=new V,go=new V,we=class extends Sn{constructor(t=new Le,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){mo.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=a[h],f=r[h];u!==0&&(ka.fromBufferAttribute(f,t),o?mo.addScaledVector(ka,u):mo.addScaledVector(ka.sub(e),u))}e.add(mo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(ho.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ho,Sh)===null||ps.origin.distanceToSquared(Sh)>(t.far-t.near)**2))&&(bh.copy(r).invert(),ps.copy(t.ray).applyMatrix4(bh),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,l=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=l.length;x<_;x++){let m=l[x],d=o[m.materialIndex],w=Math.max(m.start,p.start),A=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,O=A;M<O;M+=3){let P=a.getX(M),L=a.getX(M+1),F=a.getX(M+2);s=xo(this,d,t,n,c,u,f,P,L,F),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=x,d=_;m<d;m+=3){let w=a.getX(m),A=a.getX(m+1),M=a.getX(m+2);s=xo(this,o,t,n,c,u,f,w,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let x=0,_=l.length;x<_;x++){let m=l[x],d=o[m.materialIndex],w=Math.max(m.start,p.start),A=Math.min(h.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,O=A;M<O;M+=3){let P=M,L=M+1,F=M+2;s=xo(this,d,t,n,c,u,f,P,L,F),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(h.count,p.start+p.count);for(let m=x,d=_;m<d;m+=3){let w=m,A=m+1,M=m+2;s=xo(this,o,t,n,c,u,f,w,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sd(i,t,e,n,s,r,o,a){let h;if(t.side===vn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,t.side===is,a),h===null)return null;go.copy(a),go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:i}}function xo(i,t,e,n,s,r,o,a,h,c){i.getVertexPosition(a,uo),i.getVertexPosition(h,fo),i.getVertexPosition(c,po);let u=Sd(i,t,e,n,uo,fo,po,wh);if(u){let f=new V;ts.getBarycoord(wh,uo,fo,po,f),s&&(u.uv=ts.getInterpolatedAttribute(s,a,h,c,f,new me)),r&&(u.uv1=ts.getInterpolatedAttribute(r,a,h,c,f,new me)),o&&(u.normal=ts.getInterpolatedAttribute(o,a,h,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let l={a,b:h,c,normal:new V,materialIndex:0};ts.getNormal(uo,fo,po,l.normal),u.face=l,u.barycoord=f}return u}var ws=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],u=[],f=[],l=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(f,2));function x(_,m,d,w,A,M,O,P,L,F,y){let b=M/L,D=O/F,q=M/2,$=O/2,Z=P/2,ot=L+1,J=F+1,at=0,k=0,ut=new V;for(let Pt=0;Pt<J;Pt++){let Bt=Pt*D-$;for(let Xt=0;Xt<ot;Xt++){let lt=Xt*b-q;ut[_]=lt*w,ut[m]=Bt*A,ut[d]=Z,c.push(ut.x,ut.y,ut.z),ut[_]=0,ut[m]=0,ut[d]=P>0?1:-1,u.push(ut.x,ut.y,ut.z),f.push(Xt/L),f.push(1-Pt/F),at+=1}}for(let Pt=0;Pt<F;Pt++)for(let Bt=0;Bt<L;Bt++){let Xt=l+Bt+ot*Pt,lt=l+Bt+ot*(Pt+1),X=l+(Bt+1)+ot*(Pt+1),Q=l+(Bt+1)+ot*Pt;h.push(Xt,lt,Q),h.push(lt,X,Q),k+=6}a.addGroup(p,k,y),p+=k,l+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function wd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var Ed={clone:or,merge:Dn},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends $n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vo=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new V,Eh=new me,Ah=new me,Pn=class extends Vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,Ah),e.subVectors(Ah,Eh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,Bl=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new Pn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let o=new Pn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let a=new Pn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let h=new Pn(Ws,Xs,t,e);h.layers=this.layers,this.add(h);let c=new Pn(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,h]=e;for(let c of e)this.remove(c);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,u]=this.children,f=t.getRenderTarget(),l=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,l,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ho=class extends Yn{constructor(t,e,n,s,r,o,a,h,c,u){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,n,s,r,o,a,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kl=class extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ho(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ws(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:es});r.uniforms.tEquirect.value=e;let o=new we(s,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=Un),new Bl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Va=new V,Cd=new V,Rd=new Ae,hi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Va.subVectors(n,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(Va).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Ss,_o=new V,Fr=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],h=s[3],c=s[4],u=s[5],f=s[6],l=s[7],p=s[8],x=s[9],_=s[10],m=s[11],d=s[12],w=s[13],A=s[14],M=s[15];if(n[0].setComponents(h-r,l-c,m-p,M-d).normalize(),n[1].setComponents(h+r,l+c,m+p,M+d).normalize(),n[2].setComponents(h+o,l+u,m+x,M+w).normalize(),n[3].setComponents(h-o,l-u,m-x,M-w).normalize(),n[4].setComponents(h-a,l-f,m-_,M-A).normalize(),e===zi)n[5].setComponents(h+a,l+f,m+_,M+A).normalize();else if(e===Fo)n[5].setComponents(a,f,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Eu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pd(i){let t=new WeakMap;function e(a,h){let c=a.array,u=a.usage,f=c.byteLength,l=i.createBuffer();i.bindBuffer(h,l),i.bufferData(h,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:l,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,h,c){let u=h.array,f=h.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let l=0;for(let p=1;p<f.length;p++){let x=f[l],_=f[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++l,f[l]=_)}f.length=l+1;for(let p=0,x=f.length;p<x;p++){let _=f[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var Go=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(s),c=a+1,u=h+1,f=t/a,l=e/h,p=[],x=[],_=[],m=[];for(let d=0;d<u;d++){let w=d*l-o;for(let A=0;A<c;A++){let M=A*f-r;x.push(M,-w,0),_.push(0,0,1),m.push(A/a),m.push(1-d/h)}}for(let d=0;d<h;d++)for(let w=0;w<a;w++){let A=w+c*d,M=w+c*(d+1),O=w+1+c*(d+1),P=w+1+c*d;p.push(A,M,P),p.push(M,O,P)}this.setIndex(p),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ld=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,np=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Sp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Pp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,mm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Em=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Om=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Xm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ym=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Km=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,e0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,r0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,l0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Te={alphahash_fragment:Id,alphahash_pars_fragment:Ld,alphamap_fragment:Dd,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:Od,aomap_pars_fragment:zd,batching_pars_vertex:Bd,batching_vertex:kd,begin_vertex:Vd,beginnormal_vertex:Hd,bsdfs:Gd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Zd,color_fragment:jd,color_pars_fragment:Jd,color_pars_vertex:Kd,color_vertex:Qd,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:op,colorspace_fragment:ap,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:fp,envmap_physical_pars_fragment:Sp,envmap_vertex:dp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:xp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:vp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:bp,lights_toon_fragment:wp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Ap,lights_phong_pars_fragment:Tp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Rp,lights_fragment_begin:Pp,lights_fragment_maps:Ip,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:zp,map_particle_fragment:Bp,map_particle_pars_fragment:kp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:qp,morphtarget_vertex:Yp,normal_fragment_begin:$p,normal_fragment_maps:Zp,normal_pars_fragment:jp,normal_pars_vertex:Jp,normal_vertex:Kp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:om,project_vertex:am,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:dm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:xm,skinning_vertex:_m,skinnormal_vertex:vm,specularmap_fragment:ym,specularmap_pars_fragment:Mm,tonemapping_fragment:bm,tonemapping_pars_fragment:Sm,transmission_fragment:wm,transmission_pars_fragment:Em,uv_pars_fragment:Am,uv_pars_vertex:Tm,uv_vertex:Cm,worldpos_vertex:Rm,background_vert:Pm,background_frag:Im,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:zm,distanceRGBA_frag:Bm,equirect_vert:km,equirect_frag:Vm,linedashed_vert:Hm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:qm,meshlambert_frag:Ym,meshmatcap_vert:$m,meshmatcap_frag:Zm,meshnormal_vert:jm,meshnormal_frag:Jm,meshphong_vert:Km,meshphong_frag:Qm,meshphysical_vert:t0,meshphysical_frag:e0,meshtoon_vert:n0,meshtoon_frag:i0,points_vert:s0,points_frag:r0,shadow_vert:o0,shadow_frag:a0,sprite_vert:l0,sprite_frag:c0},Jt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Mi={basic:{uniforms:Dn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Dn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Dn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Dn([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Dn([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Dn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Dn([Jt.points,Jt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Dn([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Dn([Jt.common,Jt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Dn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Dn([Jt.sprite,Jt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:Dn([Jt.common,Jt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:Dn([Jt.lights,Jt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Mi.physical={uniforms:Dn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var vo={r:0,b:0,g:0},gs=new di,h0=new Qe;function u0(i,t,e,n,s,r,o){let a=new ue(0),h=r===!0?0:1,c,u,f=null,l=0,p=null;function x(w){let A=w.isScene===!0?w.background:null;return A&&A.isTexture&&(A=(w.backgroundBlurriness>0?e:t).get(A)),A}function _(w){let A=!1,M=x(w);M===null?d(a,h):M&&M.isColor&&(d(M,1),A=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,A){let M=x(A);M&&(M.isCubeTexture||M.mapping===la)?(u===void 0&&(u=new we(new ws(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:or(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gs.copy(A.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(gs)),u.material.toneMapped=Be.getTransfer(M.colorSpace)!==Ze,(f!==M||l!==M.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=M,l=M.version,p=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new we(new Go(2,2),new ii({name:"BackgroundMaterial",uniforms:or(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Be.getTransfer(M.colorSpace)!==Ze,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||l!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,l=M.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,A){w.getRGB(vo,wu(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,A,o)}return{getClearColor:function(){return a},setClearColor:function(w,A=1){a.set(w),h=A,d(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(w){h=w,d(a,h)},render:_,addToRenderList:m}}function f0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,o=!1;function a(b,D,q,$,Z){let ot=!1,J=f($,q,D);r!==J&&(r=J,c(r.object)),ot=p(b,$,q,Z),ot&&x(b,$,q,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,M(b,D,q,$),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function h(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function f(b,D,q){let $=q.wireframe===!0,Z=n[b.id];Z===void 0&&(Z={},n[b.id]=Z);let ot=Z[D.id];ot===void 0&&(ot={},Z[D.id]=ot);let J=ot[$];return J===void 0&&(J=l(h()),ot[$]=J),J}function l(b){let D=[],q=[],$=[];for(let Z=0;Z<e;Z++)D[Z]=0,q[Z]=0,$[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:q,attributeDivisors:$,object:b,attributes:{},index:null}}function p(b,D,q,$){let Z=r.attributes,ot=D.attributes,J=0,at=q.getAttributes();for(let k in at)if(at[k].location>=0){let Pt=Z[k],Bt=ot[k];if(Bt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Bt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Bt=b.instanceColor)),Pt===void 0||Pt.attribute!==Bt||Bt&&Pt.data!==Bt.data)return!0;J++}return r.attributesNum!==J||r.index!==$}function x(b,D,q,$){let Z={},ot=D.attributes,J=0,at=q.getAttributes();for(let k in at)if(at[k].location>=0){let Pt=ot[k];Pt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Pt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Pt=b.instanceColor));let Bt={};Bt.attribute=Pt,Pt&&Pt.data&&(Bt.data=Pt.data),Z[k]=Bt,J++}r.attributes=Z,r.attributesNum=J,r.index=$}function _(){let b=r.newAttributes;for(let D=0,q=b.length;D<q;D++)b[D]=0}function m(b){d(b,0)}function d(b,D){let q=r.newAttributes,$=r.enabledAttributes,Z=r.attributeDivisors;q[b]=1,$[b]===0&&(i.enableVertexAttribArray(b),$[b]=1),Z[b]!==D&&(i.vertexAttribDivisor(b,D),Z[b]=D)}function w(){let b=r.newAttributes,D=r.enabledAttributes;for(let q=0,$=D.length;q<$;q++)D[q]!==b[q]&&(i.disableVertexAttribArray(q),D[q]=0)}function A(b,D,q,$,Z,ot,J){J===!0?i.vertexAttribIPointer(b,D,q,Z,ot):i.vertexAttribPointer(b,D,q,$,Z,ot)}function M(b,D,q,$){_();let Z=$.attributes,ot=q.getAttributes(),J=D.defaultAttributeValues;for(let at in ot){let k=ot[at];if(k.location>=0){let ut=Z[at];if(ut===void 0&&(at==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),at==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){let Pt=ut.normalized,Bt=ut.itemSize,Xt=t.get(ut);if(Xt===void 0)continue;let lt=Xt.buffer,X=Xt.type,Q=Xt.bytesPerElement,U=X===i.INT||X===i.UNSIGNED_INT||ut.gpuType===_c;if(ut.isInterleavedBufferAttribute){let I=ut.data,B=I.stride,H=ut.offset;if(I.isInstancedInterleavedBuffer){for(let K=0;K<k.locationSize;K++)d(k.location+K,I.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let K=0;K<k.locationSize;K++)m(k.location+K);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let K=0;K<k.locationSize;K++)A(k.location+K,Bt/k.locationSize,X,Pt,B*Q,(H+Bt/k.locationSize*K)*Q,U)}else{if(ut.isInstancedBufferAttribute){for(let I=0;I<k.locationSize;I++)d(k.location+I,ut.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let I=0;I<k.locationSize;I++)m(k.location+I);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let I=0;I<k.locationSize;I++)A(k.location+I,Bt/k.locationSize,X,Pt,Bt*Q,Bt/k.locationSize*I*Q,U)}}else if(J!==void 0){let Pt=J[at];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(k.location,Pt);break;case 3:i.vertexAttrib3fv(k.location,Pt);break;case 4:i.vertexAttrib4fv(k.location,Pt);break;default:i.vertexAttrib1fv(k.location,Pt)}}}}w()}function O(){F();for(let b in n){let D=n[b];for(let q in D){let $=D[q];for(let Z in $)u($[Z].object),delete $[Z];delete D[q]}delete n[b]}}function P(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let q in D){let $=D[q];for(let Z in $)u($[Z].object),delete $[Z];delete D[q]}delete n[b.id]}function L(b){for(let D in n){let q=n[D];if(q[b.id]===void 0)continue;let $=q[b.id];for(let Z in $)u($[Z].object),delete $[Z];delete q[b.id]}}function F(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:y,dispose:O,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function d0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,n,1)}function h(c,u,f,l){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],u[x],l[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,l,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_]*l[_];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function p0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==ui&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let F=L===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==ki&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Oi&&!F)}function h(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=h(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=x>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:l,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:M,vertexTextures:O,maxSamples:P}}function m0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hi,a=new Ae,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,l){let p=f.length!==0||l||n!==0||s;return s=l,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,l){e=u(f,l,0)},this.setState=function(f,l,p){let x=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let w=r?0:n,A=w*4,M=d.clippingState||null;h.value=M,M=u(x,l,A,p);for(let O=0;O!==A;++O)M[O]=e[O];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,l,p,x){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=h.value,x!==!0||m===null){let d=p+_*4,w=l.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,M=p;A!==_;++A,M+=4)o.copy(f[A]).applyMatrix4(w,a),o.normal.toArray(m,M),m[M+3]=o.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function g0(i){let t=new WeakMap;function e(o,a){return a===al?o.mapping=er:a===ll&&(o.mapping=nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===al||a===ll)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let c=new kl(h.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Wo=class extends Vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$s=4,Th=[.125,.215,.35,.446,.526,.582],ys=20,Ha=new Wo,Ch=new ue,Ga=null,Wa=0,Xa=0,qa=!1,_s=(1+Math.sqrt(5))/2,qs=1/_s,Rh=[new V(-_s,qs,0),new V(_s,qs,0),new V(-qs,0,_s),new V(qs,0,_s),new V(0,_s,-qs),new V(0,_s,qs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],ar=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ga,Wa,Xa),this._renderer.xr.enabled=qa,t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:kr,format:ui,colorSpace:fr,depthBuffer:!1},s=Ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x0(r)),this._blurMaterial=_0(r,t,e)}return s}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,Ha)}_sceneToCubeUV(t,e,n,s){let a=new Pn(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,l=u.toneMapping;u.getClearColor(Ch),u.toneMapping=ns,u.autoClear=!1;let p=new wi({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),x=new we(new ws,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Ch),_=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(a.up.set(0,h[d],0),a.lookAt(c[d],0,0)):w===1?(a.up.set(0,0,h[d]),a.lookAt(0,c[d],0)):(a.up.set(0,h[d],0),a.lookAt(0,0,c[d]));let A=this._cubeSize;yo(s,w*A,d>2?A:0,A,A),u.setRenderTarget(s),_&&u.render(x,a),u.render(t,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=l,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;yo(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,Ha)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rh[(s-r-1)%Rh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new we(this._lodPlanes[s],c),l=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ys-1),_=r/x,m=isFinite(r)?1+Math.floor(u*_):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let d=[],w=0;for(let L=0;L<ys;++L){let F=L/_,y=Math.exp(-F*F/2);d.push(y),L===0?w+=y:L<m&&(w+=2*y)}for(let L=0;L<d.length;L++)d[L]=d[L]/w;l.envMap.value=t.texture,l.samples.value=m,l.weights.value=d,l.latitudinal.value=o==="latitudinal",a&&(l.poleAxis.value=a);let{_lodMax:A}=this;l.dTheta.value=x,l.mipInt.value=A-n;let M=this._sizeLods[s],O=3*M*(s>A-$s?s-A+$s:0),P=4*(this._cubeSize-M);yo(e,O,P,3*M,2*M),h.setRenderTarget(e),h.render(f,Ha)}};function x0(i){let t=[],e=[],n=[],s=i,r=i-$s+1+Th.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let h=1/a;o>i-$s?h=Th[o-i+$s-1]:o===0&&(h=0),n.push(h);let c=1/(a-2),u=-c,f=1+c,l=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,_=3,m=2,d=1,w=new Float32Array(_*x*p),A=new Float32Array(m*x*p),M=new Float32Array(d*x*p);for(let P=0;P<p;P++){let L=P%3*2/3-1,F=P>2?0:-1,y=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];w.set(y,_*x*P),A.set(l,m*x*P);let b=[P,P,P,P,P,P];M.set(b,d*x*P)}let O=new Le;O.setAttribute("position",new Je(w,_)),O.setAttribute("uv",new Je(A,m)),O.setAttribute("faceIndex",new Je(M,d)),t.push(O),s>$s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ph(i,t,e){let n=new Hi(i,t,e);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _0(i,t,e){let n=new Float32Array(ys),s=new V(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Ih(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Lh(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Ac(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function v0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let h=a.mapping,c=h===al||h===ll,u=h===er||h===nr;if(c||u){let f=t.get(a),l=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return e===null&&(e=new ar(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new ar(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let h=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&h++;return h===c}function r(a){let h=a.target;h.removeEventListener("dispose",r);let c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function y0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M0(i,t,e,n){let s={},r=new WeakMap;function o(f){let l=f.target;l.index!==null&&t.remove(l.index);for(let x in l.attributes)t.remove(l.attributes[x]);for(let x in l.morphAttributes){let _=l.morphAttributes[x];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}l.removeEventListener("dispose",o),delete s[l.id];let p=r.get(l);p&&(t.remove(p),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function a(f,l){return s[l.id]===!0||(l.addEventListener("dispose",o),s[l.id]=!0,e.memory.geometries++),l}function h(f){let l=f.attributes;for(let x in l)t.update(l[x],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let _=p[x];for(let m=0,d=_.length;m<d;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(f){let l=[],p=f.index,x=f.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let A=0,M=w.length;A<M;A+=3){let O=w[A+0],P=w[A+1],L=w[A+2];l.push(O,P,P,L,L,O)}}else if(x!==void 0){let w=x.array;_=x.version;for(let A=0,M=w.length/3-1;A<M;A+=3){let O=A+0,P=A+1,L=A+2;l.push(O,P,P,L,L,O)}}else return;let m=new(bu(l)?ko:Bo)(l,1);m.version=_;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let l=r.get(f);if(l){let p=f.index;p!==null&&l.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:h,getWireframeAttribute:u}}function b0(i,t,e){let n;function s(l){n=l}let r,o;function a(l){r=l.type,o=l.bytesPerElement}function h(l,p){i.drawElements(n,p,r,l*o),e.update(p,n,1)}function c(l,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,l*o,x),e.update(p,n,x))}function u(l,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,l,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,n,1)}function f(l,p,x,_){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<l.length;d++)c(l[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,l,0,_,0,x);let d=0;for(let w=0;w<x;w++)d+=p[w]*_[w];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function S0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w0(i,t,e){let n=new WeakMap,s=new je;function r(o,a,h){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,l=n.get(a);if(l===void 0||l.count!==f){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};l!==void 0&&l.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),_===!0&&(A=3);let M=a.attributes.position.count*A,O=1;M>t.maxTextureSize&&(O=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let P=new Float32Array(M*O*4*f),L=new zo(P,M,O,f);L.type=Oi,L.needsUpdate=!0;let F=A*4;for(let b=0;b<f;b++){let D=m[b],q=d[b],$=w[b],Z=M*O*4*b;for(let ot=0;ot<D.count;ot++){let J=ot*F;p===!0&&(s.fromBufferAttribute(D,ot),P[Z+J+0]=s.x,P[Z+J+1]=s.y,P[Z+J+2]=s.z,P[Z+J+3]=0),x===!0&&(s.fromBufferAttribute(q,ot),P[Z+J+4]=s.x,P[Z+J+5]=s.y,P[Z+J+6]=s.z,P[Z+J+7]=0),_===!0&&(s.fromBufferAttribute($,ot),P[Z+J+8]=s.x,P[Z+J+9]=s.y,P[Z+J+10]=s.z,P[Z+J+11]=$.itemSize===4?s.w:1)}}l={count:f,texture:L,size:new me(M,O)},n.set(a,l),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=a.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",x),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function E0(i,t,e,n){let s=new WeakMap;function r(h){let c=n.render.frame,u=h.geometry,f=t.get(h,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let l=h.skeleton;s.get(l)!==c&&(l.update(),s.set(l,c))}return f}function o(){s=new WeakMap}function a(h){let c=h.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Xo=class extends Yn{constructor(t,e,n,s,r,o,a,h,c,u=js){if(u!==js&&u!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===js&&(n=Ms),n===void 0&&u===rr&&(n=sr),super(null,s,r,o,a,h,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:On,this.minFilter=h!==void 0?h:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Au=new Yn,Dh=new Xo(1,1),Tu=new zo,Cu=new zl,Ru=new Ho,Uh=[],Nh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),zh=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ha(i,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function A0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function P0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),pn(e,n)}}function I0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),pn(e,n)}}function L0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),pn(e,n)}}function D0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function O0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function V0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dh.compareFunction=yu,r=Dh):r=Au,e.setTexture2D(t||r,s)}function H0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cu,s)}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ru,s)}function W0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function X0(i){switch(i){case 5126:return A0;case 35664:return T0;case 35665:return C0;case 35666:return R0;case 35674:return P0;case 35675:return I0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return z0;case 36295:return B0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return W0}}function q0(i,t){i.uniform1fv(this.addr,t)}function Y0(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function $0(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function Z0(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function j0(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function J0(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function K0(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Q0(i,t){i.uniform1iv(this.addr,t)}function tg(i,t){i.uniform2iv(this.addr,t)}function eg(i,t){i.uniform3iv(this.addr,t)}function ng(i,t){i.uniform4iv(this.addr,t)}function ig(i,t){i.uniform1uiv(this.addr,t)}function sg(i,t){i.uniform2uiv(this.addr,t)}function rg(i,t){i.uniform3uiv(this.addr,t)}function og(i,t){i.uniform4uiv(this.addr,t)}function ag(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Au,r[o])}function lg(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cu,r[o])}function cg(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ru,r[o])}function hg(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tu,r[o])}function ug(i){switch(i){case 5126:return q0;case 35664:return Y0;case 35665:return $0;case 35666:return Z0;case 35674:return j0;case 35675:return J0;case 35676:return K0;case 5124:case 35670:return Q0;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}var Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=X0(e.type)}},Hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ug(e.type)}},Gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ya=/(\w+)(\])?(\[|\.)?/g;function Bh(i,t){i.seq.push(t),i.map[t.id]=t}function fg(i,t,e){let n=i.name,s=n.length;for(Ya.lastIndex=0;;){let r=Ya.exec(n),o=Ya.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){Bh(e,c===void 0?new Vl(a,i,t):new Hl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Gl(a),Bh(e,f)),e=f}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);fg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function kh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var dg=37297,pg=0;function mg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vh=new Ae;function gg(i){Be._getMatrix(Vh,Be.workingColorSpace,i);let t=`mat3( ${Vh.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+mg(i.getShaderSource(t),o)}else return s}function xg(i,t){let e=gg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _g(i,t){let e;switch(t){case Rf:e="Linear";break;case Pf:e="Reinhard";break;case If:e="Cineon";break;case xc:e="ACESFilmic";break;case Df:e="AgX";break;case Uf:e="Neutral";break;case Lf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new V;function vg(){Be.getLuminanceCoefficients(Mo);let i=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Mg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Rr(i){return i!==""}function Gh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(Sg,Eg)}var wg=new Map;function Eg(i,t){let e=Te[t];if(e===void 0){let n=wg.get(t);if(n!==void 0)e=Te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wl(e)}var Ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(Ag,Tg)}function Tg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Cg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===mc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Rg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case nr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ig(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gc:t="ENVMAP_BLENDING_MULTIPLY";break;case Tf:t="ENVMAP_BLENDING_MIX";break;case Cf:t="ENVMAP_BLENDING_ADD";break}return t}function Lg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Dg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=Cg(e),c=Rg(e),u=Pg(e),f=Ig(e),l=Lg(e),p=yg(e),x=Mg(r),_=s.createProgram(),m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Rr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Rr).join(`
`),d.length>0&&(d+=`
`)):(m=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),d=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?Te.tonemapping_pars_fragment:"",e.toneMapping!==ns?_g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,xg("linearToOutputTexel",e.outputColorSpace),vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),o=Wl(o),o=Gh(o,e),o=Wh(o,e),a=Wl(a),a=Gh(a,e),a=Wh(a,e),o=Xh(o),a=Xh(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let A=w+m+o,M=w+d+a,O=kh(s,s.VERTEX_SHADER,A),P=kh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,O),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(D){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(_).trim(),$=s.getShaderInfoLog(O).trim(),Z=s.getShaderInfoLog(P).trim(),ot=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,O,P);else{let at=Hh(s,O,"vertex"),k=Hh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+at+`
`+k)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):($===""||Z==="")&&(J=!1);J&&(D.diagnostics={runnable:ot,programLog:q,vertexShader:{log:$,prefix:m},fragmentShader:{log:Z,prefix:d}})}s.deleteShader(O),s.deleteShader(P),F=new Qs(s,_),y=bg(s,_)}let F;this.getUniforms=function(){return F===void 0&&L(this),F};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,dg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=O,this.fragmentShader=P,this}var Ug=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ql(t),e.set(t,n)),n}},ql=class{constructor(t){this.id=Ug++,this.code=t,this.usedTimes=0}};function Ng(i,t,e,n,s,r,o){let a=new Nr,h=new Xl,c=new Set,u=[],f=s.logarithmicDepthBuffer,l=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,D,q,$){let Z=q.fog,ot=$.geometry,J=y.isMeshStandardMaterial?q.environment:null,at=(y.isMeshStandardMaterial?e:t).get(y.envMap||J),k=at&&at.mapping===la?at.image.height:null,ut=x[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let Pt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Bt=Pt!==void 0?Pt.length:0,Xt=0;ot.morphAttributes.position!==void 0&&(Xt=1),ot.morphAttributes.normal!==void 0&&(Xt=2),ot.morphAttributes.color!==void 0&&(Xt=3);let lt,X,Q,U;if(ut){let be=Mi[ut];lt=be.vertexShader,X=be.fragmentShader}else lt=y.vertexShader,X=y.fragmentShader,h.update(y),Q=h.getVertexShaderID(y),U=h.getFragmentShaderID(y);let I=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),H=$.isInstancedMesh===!0,K=$.isBatchedMesh===!0,tt=!!y.map,nt=!!y.matcap,gt=!!at,C=!!y.aoMap,Ct=!!y.lightMap,Rt=!!y.bumpMap,_t=!!y.normalMap,kt=!!y.displacementMap,Zt=!!y.emissiveMap,Dt=!!y.metalnessMap,T=!!y.roughnessMap,v=y.anisotropy>0,Y=y.clearcoat>0,xt=y.dispersion>0,Mt=y.iridescence>0,yt=y.sheen>0,te=y.transmission>0,Gt=v&&!!y.anisotropyMap,Wt=Y&&!!y.clearcoatMap,Ce=Y&&!!y.clearcoatNormalMap,Ot=Y&&!!y.clearcoatRoughnessMap,ee=Mt&&!!y.iridescenceMap,fe=Mt&&!!y.iridescenceThicknessMap,xe=yt&&!!y.sheenColorMap,It=yt&&!!y.sheenRoughnessMap,Re=!!y.specularMap,ye=!!y.specularColorMap,_e=!!y.specularIntensityMap,G=te&&!!y.transmissionMap,Ht=te&&!!y.thicknessMap,mt=!!y.gradientMap,At=!!y.alphaMap,qt=y.alphaTest>0,Kt=!!y.alphaHash,Me=!!y.extensions,sn=ns;y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(sn=i.toneMapping);let ln={shaderID:ut,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:X,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:U,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:K,batchingColor:K&&$._colorsTexture!==null,instancing:H,instancingColor:H&&$.instanceColor!==null,instancingMorph:H&&$.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:fr,alphaToCoverage:!!y.alphaToCoverage,map:tt,matcap:nt,envMap:gt,envMapMode:gt&&at.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:Ct,bumpMap:Rt,normalMap:_t,displacementMap:l&&kt,emissiveMap:Zt,normalMapObjectSpace:_t&&y.normalMapType===zf,normalMapTangentSpace:_t&&y.normalMapType===wc,metalnessMap:Dt,roughnessMap:T,anisotropy:v,anisotropyMap:Gt,clearcoat:Y,clearcoatMap:Wt,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Ot,dispersion:xt,iridescence:Mt,iridescenceMap:ee,iridescenceThicknessMap:fe,sheen:yt,sheenColorMap:xe,sheenRoughnessMap:It,specularMap:Re,specularColorMap:ye,specularIntensityMap:_e,transmission:te,transmissionMap:G,thicknessMap:Ht,gradientMap:mt,opaque:y.transparent===!1&&y.blending===Zs&&y.alphaToCoverage===!1,alphaMap:At,alphaTest:qt,alphaHash:Kt,combine:y.combine,mapUv:tt&&_(y.map.channel),aoMapUv:C&&_(y.aoMap.channel),lightMapUv:Ct&&_(y.lightMap.channel),bumpMapUv:Rt&&_(y.bumpMap.channel),normalMapUv:_t&&_(y.normalMap.channel),displacementMapUv:kt&&_(y.displacementMap.channel),emissiveMapUv:Zt&&_(y.emissiveMap.channel),metalnessMapUv:Dt&&_(y.metalnessMap.channel),roughnessMapUv:T&&_(y.roughnessMap.channel),anisotropyMapUv:Gt&&_(y.anisotropyMap.channel),clearcoatMapUv:Wt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(y.sheenRoughnessMap.channel),specularMapUv:Re&&_(y.specularMap.channel),specularColorMapUv:ye&&_(y.specularColorMap.channel),specularIntensityMapUv:_e&&_(y.specularIntensityMap.channel),transmissionMapUv:G&&_(y.transmissionMap.channel),thicknessMapUv:Ht&&_(y.thicknessMap.channel),alphaMapUv:At&&_(y.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(_t||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ot.attributes.uv&&(tt||At),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:B,skinning:$.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:Xt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:sn,decodeVideoTexture:tt&&y.map.isVideoTexture===!0&&Be.getTransfer(y.map.colorSpace)===Ze,decodeVideoTextureEmissive:Zt&&y.emissiveMap.isVideoTexture===!0&&Be.getTransfer(y.emissiveMap.colorSpace)===Ze,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ei,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Me&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&y.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ln.vertexUv1s=c.has(1),ln.vertexUv2s=c.has(2),ln.vertexUv3s=c.has(3),c.clear(),ln}function d(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)b.push(D),b.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(w(b,y),A(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function w(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function A(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let b=x[y.type],D;if(b){let q=Mi[b];D=Ed.clone(q.uniforms)}else D=y.uniforms;return D}function O(y,b){let D;for(let q=0,$=u.length;q<$;q++){let Z=u[q];if(Z.cacheKey===b){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new Dg(i,b,y,r),u.push(D)),D}function P(y){if(--y.usedTimes===0){let b=u.indexOf(y);u[b]=u[u.length-1],u.pop(),y.destroy()}}function L(y){h.remove(y)}function F(){h.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:O,releaseProgram:P,releaseShaderCache:L,programs:u,dispose:F}}function Fg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,l,p,x,_,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:l,material:p,groupOrder:x,renderOrder:f.renderOrder,z:_,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=l,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=_,d.group=m),t++,d}function a(f,l,p,x,_,m){let d=o(f,l,p,x,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function h(f,l,p,x,_,m){let d=o(f,l,p,x,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,l){e.length>1&&e.sort(f||Og),n.length>1&&n.sort(l||Yh),s.length>1&&s.sort(l||Yh)}function u(){for(let f=t,l=i.length;f<l;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:u,sort:c}}function zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $h,i.set(n,[o])):s>=r.length?(o=new $h,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new ue};break;case"SpotLight":e={position:new V,direction:new V,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Vg=0;function Hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gg(i){let t=new Bg,e=kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Qe,o=new Qe;function a(c){let u=0,f=0,l=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,x=0,_=0,m=0,d=0,w=0,A=0,M=0,O=0,P=0,L=0;c.sort(Hg);for(let y=0,b=c.length;y<b;y++){let D=c[y],q=D.color,$=D.intensity,Z=D.distance,ot=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=q.r*$,f+=q.g*$,l+=q.b*$;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],$);L++}else if(D.isDirectionalLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let at=D.shadow,k=e.get(D);k.shadowIntensity=at.intensity,k.shadowBias=at.bias,k.shadowNormalBias=at.normalBias,k.shadowRadius=at.radius,k.shadowMapSize=at.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=ot,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=J,p++}else if(D.isSpotLight){let J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(q).multiplyScalar($),J.distance=Z,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[_]=J;let at=D.shadow;if(D.map&&(n.spotLightMap[O]=D.map,O++,at.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[_]=at.matrix,D.castShadow){let k=e.get(D);k.shadowIntensity=at.intensity,k.shadowBias=at.bias,k.shadowNormalBias=at.normalBias,k.shadowRadius=at.radius,k.shadowMapSize=at.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=ot,M++}_++}else if(D.isRectAreaLight){let J=t.get(D);J.color.copy(q).multiplyScalar($),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=J,m++}else if(D.isPointLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let at=D.shadow,k=e.get(D);k.shadowIntensity=at.intensity,k.shadowBias=at.bias,k.shadowNormalBias=at.normalBias,k.shadowRadius=at.radius,k.shadowMapSize=at.mapSize,k.shadowCameraNear=at.camera.near,k.shadowCameraFar=at.camera.far,n.pointShadow[x]=k,n.pointShadowMap[x]=ot,n.pointShadowMatrix[x]=D.shadow.matrix,A++}n.point[x]=J,x++}else if(D.isHemisphereLight){let J=t.get(D);J.skyColor.copy(D.color).multiplyScalar($),J.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[d]=J,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=l;let F=n.hash;(F.directionalLength!==p||F.pointLength!==x||F.spotLength!==_||F.rectAreaLength!==m||F.hemiLength!==d||F.numDirectionalShadows!==w||F.numPointShadows!==A||F.numSpotShadows!==M||F.numSpotMaps!==O||F.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=M+O-P,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,F.directionalLength=p,F.pointLength=x,F.spotLength=_,F.rectAreaLength=m,F.hemiLength=d,F.numDirectionalShadows=w,F.numPointShadows=A,F.numSpotShadows=M,F.numSpotMaps=O,F.numLightProbes=L,n.version=Vg++)}function h(c,u){let f=0,l=0,p=0,x=0,_=0,m=u.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let A=c[d];if(A.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(A.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(A.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(A.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(A.width*.5,0,0),M.halfHeight.set(0,A.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(A.isPointLight){let M=n.point[l];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),l++}else if(A.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:h,state:n}}function Zh(i){let t=new Gg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function Wg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zh(i),t.set(s,[a])):r>=o.length?(a=new Zh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yl=class extends $n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$l=class extends $n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Yg(i,t,e){let n=new Fr,s=new me,r=new me,o=new je,a=new Yl({depthPacking:Of}),h=new $l,c={},u=e.maxTextureSize,f={[is]:vn,[vn]:is,[ei]:ei},l=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),p=l.clone();p.defines.HORIZONTAL_PASS=1;let x=new Le;x.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new we(x,l),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let d=this.type;this.render=function(P,L,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),q=i.state;q.setBlending(es),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let $=d!==Fi&&this.type===Fi,Z=d===Fi&&this.type!==Fi;for(let ot=0,J=P.length;ot<J;ot++){let at=P[ot],k=at.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ut=k.getFrameExtents();if(s.multiply(ut),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ut.x),s.x=r.x*ut.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ut.y),s.y=r.y*ut.y,k.mapSize.y=r.y)),k.map===null||$===!0||Z===!0){let Bt=this.type!==Fi?{minFilter:On,magFilter:On}:{};k.map!==null&&k.map.dispose(),k.map=new Hi(s.x,s.y,Bt),k.map.texture.name=at.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let Pt=k.getViewportCount();for(let Bt=0;Bt<Pt;Bt++){let Xt=k.getViewport(Bt);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),q.viewport(o),k.updateMatrices(at,Bt),n=k.getFrustum(),M(L,F,k.camera,at,this.type)}k.isPointLightShadow!==!0&&this.type===Fi&&w(k,F),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,D)};function w(P,L){let F=t.update(_);l.defines.VSM_SAMPLES!==P.blurSamples&&(l.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,l.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Hi(s.x,s.y)),l.uniforms.shadow_pass.value=P.map.texture,l.uniforms.resolution.value=P.mapSize,l.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,F,l,_,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,F,p,_,null)}function A(P,L,F,y){let b=null,D=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(D!==void 0)b=D;else if(b=F.isPointLight===!0?h:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let q=b.uuid,$=L.uuid,Z=c[q];Z===void 0&&(Z={},c[q]=Z);let ot=Z[$];ot===void 0&&(ot=b.clone(),Z[$]=ot,L.addEventListener("dispose",O)),b=ot}if(b.visible=L.visible,b.wireframe=L.wireframe,y===Fi?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:f[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=i.properties.get(b);q.light=F}return b}function M(P,L,F,y,b){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===Fi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);let $=t.update(P),Z=P.material;if(Array.isArray(Z)){let ot=$.groups;for(let J=0,at=ot.length;J<at;J++){let k=ot[J],ut=Z[k.materialIndex];if(ut&&ut.visible){let Pt=A(P,ut,y,b);P.onBeforeShadow(i,P,L,F,$,Pt,k),i.renderBufferDirect(F,null,$,Pt,P,k),P.onAfterShadow(i,P,L,F,$,Pt,k)}}}else if(Z.visible){let ot=A(P,Z,y,b);P.onBeforeShadow(i,P,L,F,$,ot,null),i.renderBufferDirect(F,null,$,ot,P,null),P.onAfterShadow(i,P,L,F,$,ot,null)}}let q=P.children;for(let $=0,Z=q.length;$<Z;$++)M(q[$],L,F,y,b)}function O(P){P.target.removeEventListener("dispose",O);for(let F in c){let y=c[F],b=P.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var $g={[tl]:el,[nl]:rl,[il]:ol,[tr]:sl,[el]:tl,[rl]:nl,[ol]:il,[sl]:tr};function Zg(i,t){function e(){let G=!1,Ht=new je,mt=null,At=new je(0,0,0,0);return{setMask:function(qt){mt!==qt&&!G&&(i.colorMask(qt,qt,qt,qt),mt=qt)},setLocked:function(qt){G=qt},setClear:function(qt,Kt,Me,sn,ln){ln===!0&&(qt*=sn,Kt*=sn,Me*=sn),Ht.set(qt,Kt,Me,sn),At.equals(Ht)===!1&&(i.clearColor(qt,Kt,Me,sn),At.copy(Ht))},reset:function(){G=!1,mt=null,At.set(-1,0,0,0)}}}function n(){let G=!1,Ht=!1,mt=null,At=null,qt=null;return{setReversed:function(Kt){if(Ht!==Kt){let Me=t.get("EXT_clip_control");Ht?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT);let sn=qt;qt=null,this.setClear(sn)}Ht=Kt},getReversed:function(){return Ht},setTest:function(Kt){Kt?I(i.DEPTH_TEST):B(i.DEPTH_TEST)},setMask:function(Kt){mt!==Kt&&!G&&(i.depthMask(Kt),mt=Kt)},setFunc:function(Kt){if(Ht&&(Kt=$g[Kt]),At!==Kt){switch(Kt){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Kt}},setLocked:function(Kt){G=Kt},setClear:function(Kt){qt!==Kt&&(Ht&&(Kt=1-Kt),i.clearDepth(Kt),qt=Kt)},reset:function(){G=!1,mt=null,At=null,qt=null,Ht=!1}}}function s(){let G=!1,Ht=null,mt=null,At=null,qt=null,Kt=null,Me=null,sn=null,ln=null;return{setTest:function(be){G||(be?I(i.STENCIL_TEST):B(i.STENCIL_TEST))},setMask:function(be){Ht!==be&&!G&&(i.stencilMask(be),Ht=be)},setFunc:function(be,yn,Bn){(mt!==be||At!==yn||qt!==Bn)&&(i.stencilFunc(be,yn,Bn),mt=be,At=yn,qt=Bn)},setOp:function(be,yn,Bn){(Kt!==be||Me!==yn||sn!==Bn)&&(i.stencilOp(be,yn,Bn),Kt=be,Me=yn,sn=Bn)},setLocked:function(be){G=be},setClear:function(be){ln!==be&&(i.clearStencil(be),ln=be)},reset:function(){G=!1,Ht=null,mt=null,At=null,qt=null,Kt=null,Me=null,sn=null,ln=null}}}let r=new e,o=new n,a=new s,h=new WeakMap,c=new WeakMap,u={},f={},l=new WeakMap,p=[],x=null,_=!1,m=null,d=null,w=null,A=null,M=null,O=null,P=null,L=new ue(0,0,0),F=0,y=!1,b=null,D=null,q=null,$=null,Z=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,at=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(k)[1]),J=at>=1):k.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),J=at>=2);let ut=null,Pt={},Bt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),lt=new je().fromArray(Bt),X=new je().fromArray(Xt);function Q(G,Ht,mt,At){let qt=new Uint8Array(4),Kt=i.createTexture();i.bindTexture(G,Kt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<mt;Me++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ht,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,qt):i.texImage2D(Ht+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qt);return Kt}let U={};U[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),I(i.DEPTH_TEST),o.setFunc(tr),Rt(!1),_t(jc),I(i.CULL_FACE),C(es);function I(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function B(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function H(G,Ht){return f[G]!==Ht?(i.bindFramebuffer(G,Ht),f[G]=Ht,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ht),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ht),!0):!1}function K(G,Ht){let mt=p,At=!1;if(G){mt=l.get(Ht),mt===void 0&&(mt=[],l.set(Ht,mt));let qt=G.textures;if(mt.length!==qt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Kt=0,Me=qt.length;Kt<Me;Kt++)mt[Kt]=i.COLOR_ATTACHMENT0+Kt;mt.length=qt.length,At=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,At=!0);At&&i.drawBuffers(mt)}function tt(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let nt={[vs]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};nt[ff]=i.MIN,nt[df]=i.MAX;let gt={[pf]:i.ZERO,[mf]:i.ONE,[gf]:i.SRC_COLOR,[Ka]:i.SRC_ALPHA,[bf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[Qa]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[wf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function C(G,Ht,mt,At,qt,Kt,Me,sn,ln,be){if(G===es){_===!0&&(B(i.BLEND),_=!1);return}if(_===!1&&(I(i.BLEND),_=!0),G!==cf){if(G!==m||be!==y){if((d!==vs||M!==vs)&&(i.blendEquation(i.FUNC_ADD),d=vs,M=vs),be)switch(G){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jc:i.blendFunc(i.ONE,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}w=null,A=null,O=null,P=null,L.set(0,0,0),F=0,m=G,y=be}return}qt=qt||Ht,Kt=Kt||mt,Me=Me||At,(Ht!==d||qt!==M)&&(i.blendEquationSeparate(nt[Ht],nt[qt]),d=Ht,M=qt),(mt!==w||At!==A||Kt!==O||Me!==P)&&(i.blendFuncSeparate(gt[mt],gt[At],gt[Kt],gt[Me]),w=mt,A=At,O=Kt,P=Me),(sn.equals(L)===!1||ln!==F)&&(i.blendColor(sn.r,sn.g,sn.b,ln),L.copy(sn),F=ln),m=G,y=!1}function Ct(G,Ht){G.side===ei?B(i.CULL_FACE):I(i.CULL_FACE);let mt=G.side===vn;Ht&&(mt=!mt),Rt(mt),G.blending===Zs&&G.transparent===!1?C(es):C(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let At=G.stencilWrite;a.setTest(At),At&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Zt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?I(i.SAMPLE_ALPHA_TO_COVERAGE):B(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(G){b!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),b=G)}function _t(G){G!==af?(I(i.CULL_FACE),G!==D&&(G===jc?i.cullFace(i.BACK):G===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):B(i.CULL_FACE),D=G}function kt(G){G!==q&&(J&&i.lineWidth(G),q=G)}function Zt(G,Ht,mt){G?(I(i.POLYGON_OFFSET_FILL),($!==Ht||Z!==mt)&&(i.polygonOffset(Ht,mt),$=Ht,Z=mt)):B(i.POLYGON_OFFSET_FILL)}function Dt(G){G?I(i.SCISSOR_TEST):B(i.SCISSOR_TEST)}function T(G){G===void 0&&(G=i.TEXTURE0+ot-1),ut!==G&&(i.activeTexture(G),ut=G)}function v(G,Ht,mt){mt===void 0&&(ut===null?mt=i.TEXTURE0+ot-1:mt=ut);let At=Pt[mt];At===void 0&&(At={type:void 0,texture:void 0},Pt[mt]=At),(At.type!==G||At.texture!==Ht)&&(ut!==mt&&(i.activeTexture(mt),ut=mt),i.bindTexture(G,Ht||U[G]),At.type=G,At.texture=Ht)}function Y(){let G=Pt[ut];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function xt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(G){lt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),lt.copy(G))}function It(G){X.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),X.copy(G))}function Re(G,Ht){let mt=c.get(Ht);mt===void 0&&(mt=new WeakMap,c.set(Ht,mt));let At=mt.get(G);At===void 0&&(At=i.getUniformBlockIndex(Ht,G.name),mt.set(G,At))}function ye(G,Ht){let At=c.get(Ht).get(G);h.get(Ht)!==At&&(i.uniformBlockBinding(Ht,At,G.__bindingPointIndex),h.set(Ht,At))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ut=null,Pt={},f={},l=new WeakMap,p=[],x=null,_=!1,m=null,d=null,w=null,A=null,M=null,O=null,P=null,L=new ue(0,0,0),F=0,y=!1,b=null,D=null,q=null,$=null,Z=null,lt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:I,disable:B,bindFramebuffer:H,drawBuffers:K,useProgram:tt,setBlending:C,setMaterial:Ct,setFlipSided:Rt,setCullFace:_t,setLineWidth:kt,setPolygonOffset:Zt,setScissorTest:Dt,activeTexture:T,bindTexture:v,unbindTexture:Y,compressedTexImage2D:xt,compressedTexImage3D:Mt,texImage2D:ee,texImage3D:fe,updateUBOMapping:Re,uniformBlockBinding:ye,texStorage2D:Ce,texStorage3D:Ot,texSubImage2D:yt,texSubImage3D:te,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Wt,scissor:xe,viewport:It,reset:_e}}function jh(i,t,e,n){let s=jg(n);switch(e){case du:return i*t;case mu:return i*t;case gu:return i*t*2;case xu:return i*t/s.components*s.byteLength;case Mc:return i*t/s.components*s.byteLength;case _u:return i*t*2/s.components*s.byteLength;case bc:return i*t*2/s.components*s.byteLength;case pu:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case fl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vu:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jg(i){switch(i){case ki:case hu:return{byteLength:1,components:1};case Lr:case uu:case kr:return{byteLength:2,components:1};case vc:case yc:return{byteLength:2,components:4};case Ms:case _c:case Oi:return{byteLength:4,components:1};case fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Jg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap,f,l=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,v){return p?new OffscreenCanvas(T,v):Ur("canvas")}function _(T,v,Y){let xt=1,Mt=Dt(T);if((Mt.width>Y||Mt.height>Y)&&(xt=Y/Math.max(Mt.width,Mt.height)),xt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let yt=Math.floor(xt*Mt.width),te=Math.floor(xt*Mt.height);f===void 0&&(f=x(yt,te));let Gt=v?x(yt,te):f;return Gt.width=yt,Gt.height=te,Gt.getContext("2d").drawImage(T,0,0,yt,te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+yt+"x"+te+")."),Gt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,v,Y,xt,Mt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let yt=v;if(v===i.RED&&(Y===i.FLOAT&&(yt=i.R32F),Y===i.HALF_FLOAT&&(yt=i.R16F),Y===i.UNSIGNED_BYTE&&(yt=i.R8)),v===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(yt=i.R8UI),Y===i.UNSIGNED_SHORT&&(yt=i.R16UI),Y===i.UNSIGNED_INT&&(yt=i.R32UI),Y===i.BYTE&&(yt=i.R8I),Y===i.SHORT&&(yt=i.R16I),Y===i.INT&&(yt=i.R32I)),v===i.RG&&(Y===i.FLOAT&&(yt=i.RG32F),Y===i.HALF_FLOAT&&(yt=i.RG16F),Y===i.UNSIGNED_BYTE&&(yt=i.RG8)),v===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(yt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(yt=i.RG16UI),Y===i.UNSIGNED_INT&&(yt=i.RG32UI),Y===i.BYTE&&(yt=i.RG8I),Y===i.SHORT&&(yt=i.RG16I),Y===i.INT&&(yt=i.RG32I)),v===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),Y===i.UNSIGNED_INT&&(yt=i.RGB32UI),Y===i.BYTE&&(yt=i.RGB8I),Y===i.SHORT&&(yt=i.RGB16I),Y===i.INT&&(yt=i.RGB32I)),v===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(yt=i.RGBA32UI),Y===i.BYTE&&(yt=i.RGBA8I),Y===i.SHORT&&(yt=i.RGBA16I),Y===i.INT&&(yt=i.RGBA32I)),v===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),v===i.RGBA){let te=Mt?ca:Be.getTransfer(xt);Y===i.FLOAT&&(yt=i.RGBA32F),Y===i.HALF_FLOAT&&(yt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(yt=te===Ze?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function M(T,v){let Y;return T?v===null||v===Ms||v===sr?Y=i.DEPTH24_STENCIL8:v===Oi?Y=i.DEPTH32F_STENCIL8:v===Lr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ms||v===sr?Y=i.DEPTH_COMPONENT24:v===Oi?Y=i.DEPTH_COMPONENT32F:v===Lr&&(Y=i.DEPTH_COMPONENT16),Y}function O(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==On&&T.minFilter!==Un?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function P(T){let v=T.target;v.removeEventListener("dispose",P),F(v),v.isVideoTexture&&u.delete(v)}function L(T){let v=T.target;v.removeEventListener("dispose",L),b(v)}function F(T){let v=n.get(T);if(v.__webglInit===void 0)return;let Y=T.source,xt=l.get(Y);if(xt){let Mt=xt[v.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&y(T),Object.keys(xt).length===0&&l.delete(Y)}n.remove(T)}function y(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let Y=T.source,xt=l.get(Y);delete xt[v.__cacheKey],o.memory.textures--}function b(T){let v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(v.__webglFramebuffer[xt]))for(let Mt=0;Mt<v.__webglFramebuffer[xt].length;Mt++)i.deleteFramebuffer(v.__webglFramebuffer[xt][Mt]);else i.deleteFramebuffer(v.__webglFramebuffer[xt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[xt])}else{if(Array.isArray(v.__webglFramebuffer))for(let xt=0;xt<v.__webglFramebuffer.length;xt++)i.deleteFramebuffer(v.__webglFramebuffer[xt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let xt=0;xt<v.__webglColorRenderbuffer.length;xt++)v.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[xt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Y=T.textures;for(let xt=0,Mt=Y.length;xt<Mt;xt++){let yt=n.get(Y[xt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(Y[xt])}n.remove(T)}let D=0;function q(){D=0}function $(){let T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function Z(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function ot(T,v){let Y=n.get(T);if(T.isVideoTexture&&kt(T),T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){let xt=T.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,T,v);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+v)}function J(T,v){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){X(Y,T,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+v)}function at(T,v){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){X(Y,T,v);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+v)}function k(T,v){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){Q(Y,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+v)}let ut={[ss]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[ir]:i.MIRRORED_REPEAT},Pt={[On]:i.NEAREST,[Nf]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Bt={[Bf]:i.NEVER,[Xf]:i.ALWAYS,[kf]:i.LESS,[yu]:i.LEQUAL,[Vf]:i.EQUAL,[Wf]:i.GEQUAL,[Hf]:i.GREATER,[Gf]:i.NOTEQUAL};function Xt(T,v){if(v.type===Oi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Un||v.magFilter===ya||v.magFilter===to||v.magFilter===Si||v.minFilter===Un||v.minFilter===ya||v.minFilter===to||v.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ut[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ut[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ut[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Pt[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Pt[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===On||v.minFilter!==to&&v.minFilter!==Si||v.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function lt(T,v){let Y=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",P));let xt=v.source,Mt=l.get(xt);Mt===void 0&&(Mt={},l.set(xt,Mt));let yt=Z(v);if(yt!==T.__cacheKey){Mt[yt]===void 0&&(Mt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),Mt[yt].usedTimes++;let te=Mt[T.__cacheKey];te!==void 0&&(Mt[T.__cacheKey].usedTimes--,te.usedTimes===0&&y(v)),T.__cacheKey=yt,T.__webglTexture=Mt[yt].texture}return Y}function X(T,v,Y){let xt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(xt=i.TEXTURE_3D);let Mt=lt(T,v),yt=v.source;e.bindTexture(xt,T.__webglTexture,i.TEXTURE0+Y);let te=n.get(yt);if(yt.version!==te.__version||Mt===!0){e.activeTexture(i.TEXTURE0+Y);let Gt=Be.getPrimaries(Be.workingColorSpace),Wt=v.colorSpace===Qi?null:Be.getPrimaries(v.colorSpace),Ce=v.colorSpace===Qi||Gt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ot=_(v.image,!1,s.maxTextureSize);Ot=Zt(v,Ot);let ee=r.convert(v.format,v.colorSpace),fe=r.convert(v.type),xe=A(v.internalFormat,ee,fe,v.colorSpace,v.isVideoTexture);Xt(xt,v);let It,Re=v.mipmaps,ye=v.isVideoTexture!==!0,_e=te.__version===void 0||Mt===!0,G=yt.dataReady,Ht=O(v,Ot);if(v.isDepthTexture)xe=M(v.format===rr,v.type),_e&&(ye?e.texStorage2D(i.TEXTURE_2D,1,xe,Ot.width,Ot.height):e.texImage2D(i.TEXTURE_2D,0,xe,Ot.width,Ot.height,0,ee,fe,null));else if(v.isDataTexture)if(Re.length>0){ye&&_e&&e.texStorage2D(i.TEXTURE_2D,Ht,xe,Re[0].width,Re[0].height);for(let mt=0,At=Re.length;mt<At;mt++)It=Re[mt],ye?G&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,It.width,It.height,ee,fe,It.data):e.texImage2D(i.TEXTURE_2D,mt,xe,It.width,It.height,0,ee,fe,It.data);v.generateMipmaps=!1}else ye?(_e&&e.texStorage2D(i.TEXTURE_2D,Ht,xe,Ot.width,Ot.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot.width,Ot.height,ee,fe,Ot.data)):e.texImage2D(i.TEXTURE_2D,0,xe,Ot.width,Ot.height,0,ee,fe,Ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ye&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,xe,Re[0].width,Re[0].height,Ot.depth);for(let mt=0,At=Re.length;mt<At;mt++)if(It=Re[mt],v.format!==ui)if(ee!==null)if(ye){if(G)if(v.layerUpdates.size>0){let qt=jh(It.width,It.height,v.format,v.type);for(let Kt of v.layerUpdates){let Me=It.data.subarray(Kt*qt/It.data.BYTES_PER_ELEMENT,(Kt+1)*qt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Kt,It.width,It.height,1,ee,Me)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,It.width,It.height,Ot.depth,ee,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,xe,It.width,It.height,Ot.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,It.width,It.height,Ot.depth,ee,fe,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,xe,It.width,It.height,Ot.depth,0,ee,fe,It.data)}else{ye&&_e&&e.texStorage2D(i.TEXTURE_2D,Ht,xe,Re[0].width,Re[0].height);for(let mt=0,At=Re.length;mt<At;mt++)It=Re[mt],v.format!==ui?ee!==null?ye?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,It.width,It.height,ee,It.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,xe,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?G&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,It.width,It.height,ee,fe,It.data):e.texImage2D(i.TEXTURE_2D,mt,xe,It.width,It.height,0,ee,fe,It.data)}else if(v.isDataArrayTexture)if(ye){if(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,xe,Ot.width,Ot.height,Ot.depth),G)if(v.layerUpdates.size>0){let mt=jh(Ot.width,Ot.height,v.format,v.type);for(let At of v.layerUpdates){let qt=Ot.data.subarray(At*mt/Ot.data.BYTES_PER_ELEMENT,(At+1)*mt/Ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,Ot.width,Ot.height,1,ee,fe,qt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ot.width,Ot.height,Ot.depth,ee,fe,Ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,Ot.width,Ot.height,Ot.depth,0,ee,fe,Ot.data);else if(v.isData3DTexture)ye?(_e&&e.texStorage3D(i.TEXTURE_3D,Ht,xe,Ot.width,Ot.height,Ot.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ot.width,Ot.height,Ot.depth,ee,fe,Ot.data)):e.texImage3D(i.TEXTURE_3D,0,xe,Ot.width,Ot.height,Ot.depth,0,ee,fe,Ot.data);else if(v.isFramebufferTexture){if(_e)if(ye)e.texStorage2D(i.TEXTURE_2D,Ht,xe,Ot.width,Ot.height);else{let mt=Ot.width,At=Ot.height;for(let qt=0;qt<Ht;qt++)e.texImage2D(i.TEXTURE_2D,qt,xe,mt,At,0,ee,fe,null),mt>>=1,At>>=1}}else if(Re.length>0){if(ye&&_e){let mt=Dt(Re[0]);e.texStorage2D(i.TEXTURE_2D,Ht,xe,mt.width,mt.height)}for(let mt=0,At=Re.length;mt<At;mt++)It=Re[mt],ye?G&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,ee,fe,It):e.texImage2D(i.TEXTURE_2D,mt,xe,ee,fe,It);v.generateMipmaps=!1}else if(ye){if(_e){let mt=Dt(Ot);e.texStorage2D(i.TEXTURE_2D,Ht,xe,mt.width,mt.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,fe,Ot)}else e.texImage2D(i.TEXTURE_2D,0,xe,ee,fe,Ot);m(v)&&d(xt),te.__version=yt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Q(T,v,Y){if(v.image.length!==6)return;let xt=lt(T,v),Mt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Y);let yt=n.get(Mt);if(Mt.version!==yt.__version||xt===!0){e.activeTexture(i.TEXTURE0+Y);let te=Be.getPrimaries(Be.workingColorSpace),Gt=v.colorSpace===Qi?null:Be.getPrimaries(v.colorSpace),Wt=v.colorSpace===Qi||te===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Ce=v.isCompressedTexture||v.image[0].isCompressedTexture,Ot=v.image[0]&&v.image[0].isDataTexture,ee=[];for(let At=0;At<6;At++)!Ce&&!Ot?ee[At]=_(v.image[At],!0,s.maxCubemapSize):ee[At]=Ot?v.image[At].image:v.image[At],ee[At]=Zt(v,ee[At]);let fe=ee[0],xe=r.convert(v.format,v.colorSpace),It=r.convert(v.type),Re=A(v.internalFormat,xe,It,v.colorSpace),ye=v.isVideoTexture!==!0,_e=yt.__version===void 0||xt===!0,G=Mt.dataReady,Ht=O(v,fe);Xt(i.TEXTURE_CUBE_MAP,v);let mt;if(Ce){ye&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Re,fe.width,fe.height);for(let At=0;At<6;At++){mt=ee[At].mipmaps;for(let qt=0;qt<mt.length;qt++){let Kt=mt[qt];v.format!==ui?xe!==null?ye?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt,0,0,Kt.width,Kt.height,xe,Kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt,Re,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt,0,0,Kt.width,Kt.height,xe,It,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt,Re,Kt.width,Kt.height,0,xe,It,Kt.data)}}}else{if(mt=v.mipmaps,ye&&_e){mt.length>0&&Ht++;let At=Dt(ee[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Re,At.width,At.height)}for(let At=0;At<6;At++)if(Ot){ye?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ee[At].width,ee[At].height,xe,It,ee[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Re,ee[At].width,ee[At].height,0,xe,It,ee[At].data);for(let qt=0;qt<mt.length;qt++){let Me=mt[qt].image[At].image;ye?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt+1,0,0,Me.width,Me.height,xe,It,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt+1,Re,Me.width,Me.height,0,xe,It,Me.data)}}else{ye?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,xe,It,ee[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Re,xe,It,ee[At]);for(let qt=0;qt<mt.length;qt++){let Kt=mt[qt];ye?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt+1,0,0,xe,It,Kt.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt+1,Re,xe,It,Kt.image[At])}}}m(v)&&d(i.TEXTURE_CUBE_MAP),yt.__version=Mt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function U(T,v,Y,xt,Mt,yt){let te=r.convert(Y.format,Y.colorSpace),Gt=r.convert(Y.type),Wt=A(Y.internalFormat,te,Gt,Y.colorSpace),Ce=n.get(v),Ot=n.get(Y);if(Ot.__renderTarget=v,!Ce.__hasExternalTextures){let ee=Math.max(1,v.width>>yt),fe=Math.max(1,v.height>>yt);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,yt,Wt,ee,fe,v.depth,0,te,Gt,null):e.texImage2D(Mt,yt,Wt,ee,fe,0,te,Gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),_t(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,Mt,Ot.__webglTexture,0,Rt(v)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,Mt,Ot.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function I(T,v,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let xt=v.depthTexture,Mt=xt&&xt.isDepthTexture?xt.type:null,yt=M(v.stencilBuffer,Mt),te=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=Rt(v);_t(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt,yt,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,yt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,yt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,T)}else{let xt=v.textures;for(let Mt=0;Mt<xt.length;Mt++){let yt=xt[Mt],te=r.convert(yt.format,yt.colorSpace),Gt=r.convert(yt.type),Wt=A(yt.internalFormat,te,Gt,yt.colorSpace),Ce=Rt(v);Y&&_t(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Wt,v.width,v.height):_t(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Wt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xt=n.get(v.depthTexture);xt.__renderTarget=v,(!xt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ot(v.depthTexture,0);let Mt=xt.__webglTexture,yt=Rt(v);if(v.depthTexture.format===js)_t(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0);else if(v.depthTexture.format===rr)_t(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function H(T){let v=n.get(T),Y=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let xt=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),xt){let Mt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,xt.removeEventListener("dispose",Mt)};xt.addEventListener("dispose",Mt),v.__depthDisposeCallback=Mt}v.__boundDepthTexture=xt}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");B(v.__webglFramebuffer,T)}else if(Y){v.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[xt]),v.__webglDepthbuffer[xt]===void 0)v.__webglDepthbuffer[xt]=i.createRenderbuffer(),I(v.__webglDepthbuffer[xt],T,!1);else{let Mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=v.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,yt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),I(v.__webglDepthbuffer,T,!1);else{let xt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(T,v,Y){let xt=n.get(T);v!==void 0&&U(xt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&H(T)}function tt(T){let v=T.texture,Y=n.get(T),xt=n.get(v);T.addEventListener("dispose",L);let Mt=T.textures,yt=T.isWebGLCubeRenderTarget===!0,te=Mt.length>1;if(te||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=v.version,o.memory.textures++),yt){Y.__webglFramebuffer=[];for(let Gt=0;Gt<6;Gt++)if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer[Gt]=[];for(let Wt=0;Wt<v.mipmaps.length;Wt++)Y.__webglFramebuffer[Gt][Wt]=i.createFramebuffer()}else Y.__webglFramebuffer[Gt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Gt=0;Gt<v.mipmaps.length;Gt++)Y.__webglFramebuffer[Gt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(te)for(let Gt=0,Wt=Mt.length;Gt<Wt;Gt++){let Ce=n.get(Mt[Gt]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&_t(T)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Gt=0;Gt<Mt.length;Gt++){let Wt=Mt[Gt];Y.__webglColorRenderbuffer[Gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Gt]);let Ce=r.convert(Wt.format,Wt.colorSpace),Ot=r.convert(Wt.type),ee=A(Wt.internalFormat,Ce,Ot,Wt.colorSpace,T.isXRRenderTarget===!0),fe=Rt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ee,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),I(Y.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,v);for(let Gt=0;Gt<6;Gt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Wt=0;Wt<v.mipmaps.length;Wt++)U(Y.__webglFramebuffer[Gt][Wt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Wt);else U(Y.__webglFramebuffer[Gt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0);m(v)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(te){for(let Gt=0,Wt=Mt.length;Gt<Wt;Gt++){let Ce=Mt[Gt],Ot=n.get(Ce);e.bindTexture(i.TEXTURE_2D,Ot.__webglTexture),Xt(i.TEXTURE_2D,Ce),U(Y.__webglFramebuffer,T,Ce,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,0),m(Ce)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let Gt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Gt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Gt,xt.__webglTexture),Xt(Gt,v),v.mipmaps&&v.mipmaps.length>0)for(let Wt=0;Wt<v.mipmaps.length;Wt++)U(Y.__webglFramebuffer[Wt],T,v,i.COLOR_ATTACHMENT0,Gt,Wt);else U(Y.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,Gt,0);m(v)&&d(Gt),e.unbindTexture()}T.depthBuffer&&H(T)}function nt(T){let v=T.textures;for(let Y=0,xt=v.length;Y<xt;Y++){let Mt=v[Y];if(m(Mt)){let yt=w(T),te=n.get(Mt).__webglTexture;e.bindTexture(yt,te),d(yt),e.unbindTexture()}}}let gt=[],C=[];function Ct(T){if(T.samples>0){if(_t(T)===!1){let v=T.textures,Y=T.width,xt=T.height,Mt=i.COLOR_BUFFER_BIT,yt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(T),Gt=v.length>1;if(Gt)for(let Wt=0;Wt<v.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let Wt=0;Wt<v.length;Wt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),Gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[Wt]);let Ce=n.get(v[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,Y,xt,0,0,Y,xt,Mt,i.NEAREST),h===!0&&(gt.length=0,C.length=0,gt.push(i.COLOR_ATTACHMENT0+Wt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(gt.push(yt),C.push(yt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Gt)for(let Wt=0;Wt<v.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,te.__webglColorRenderbuffer[Wt]);let Ce=n.get(v[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,Ce,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&h){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Rt(T){return Math.min(s.maxSamples,T.samples)}function _t(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function kt(T){let v=o.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function Zt(T,v){let Y=T.colorSpace,xt=T.format,Mt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Y!==fr&&Y!==Qi&&(Be.getTransfer(Y)===Ze?(xt!==ui||Mt!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),v}function Dt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=q,this.setTexture2D=ot,this.setTexture2DArray=J,this.setTexture3D=at,this.setTextureCube=k,this.rebindTextures=K,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=U,this.useMultisampledRTT=_t}function Kg(i,t){function e(n,s=Qi){let r,o=Be.getTransfer(s);if(n===ki)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.BYTE;if(n===uu)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Ms)return i.UNSIGNED_INT;if(n===Oi)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===pu)return i.RGB;if(n===ui)return i.RGBA;if(n===mu)return i.LUMINANCE;if(n===gu)return i.LUMINANCE_ALPHA;if(n===js)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===xu)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===_u)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===Po||n===Io||n===Lo||n===Do)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===El||n===Al||n===Tl||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vu||n===Ll||n===Dl||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zl=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ni=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],l=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&l>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&l<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:t1,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Go(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,u=null,f=null,l=null,p=null,x=null,_=new jl,m=e.getContextAttributes(),d=null,w=null,A=[],M=[],O=new me,P=null,L=new Pn;L.viewport=new je;let F=new Pn;F.viewport=new je;let y=[L,F],b=new Zl,D=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=A[X];return Q===void 0&&(Q=new Ir,A[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=A[X];return Q===void 0&&(Q=new Ir,A[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=A[X];return Q===void 0&&(Q=new Ir,A[X]=Q),Q.getHandSpace()};function $(X){let Q=M.indexOf(X.inputSource);if(Q===-1)return;let U=A[Q];U!==void 0&&(U.update(X.inputSource,X.frame,c||o),U.dispatchEvent({type:X.type,data:X.inputSource}))}function Z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ot);for(let X=0;X<A.length;X++){let Q=M[X];Q!==null&&(M[X]=null,A[X].disconnect(Q))}D=null,q=null,_.reset(),t.setRenderTarget(d),p=null,l=null,f=null,s=null,w=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return l!==null?l:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ot),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Hi(p.framebufferWidth,p.framebufferHeight,{format:ui,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,U=null,I=null;m.depth&&(I=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?rr:js,U=m.stencil?sr:Ms);let B={colorFormat:e.RGBA8,depthFormat:I,scaleFactor:r};f=new XRWebGLBinding(s,e),l=f.createProjectionLayer(B),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),w=new Hi(l.textureWidth,l.textureHeight,{format:ui,type:ki,depthTexture:new Xo(l.textureWidth,l.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ot(X){for(let Q=0;Q<X.removed.length;Q++){let U=X.removed[Q],I=M.indexOf(U);I>=0&&(M[I]=null,A[I].disconnect(U))}for(let Q=0;Q<X.added.length;Q++){let U=X.added[Q],I=M.indexOf(U);if(I===-1){for(let H=0;H<A.length;H++)if(H>=M.length){M.push(U),I=H;break}else if(M[H]===null){M[H]=U,I=H;break}if(I===-1)break}let B=A[I];B&&B.connect(U)}}let J=new V,at=new V;function k(X,Q,U){J.setFromMatrixPosition(Q.matrixWorld),at.setFromMatrixPosition(U.matrixWorld);let I=J.distanceTo(at),B=Q.projectionMatrix.elements,H=U.projectionMatrix.elements,K=B[14]/(B[10]-1),tt=B[14]/(B[10]+1),nt=(B[9]+1)/B[5],gt=(B[9]-1)/B[5],C=(B[8]-1)/B[0],Ct=(H[8]+1)/H[0],Rt=K*C,_t=K*Ct,kt=I/(-C+Ct),Zt=kt*-C;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Zt),X.translateZ(kt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),B[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Dt=K+kt,T=tt+kt,v=Rt-Zt,Y=_t+(I-Zt),xt=nt*tt/T*Dt,Mt=gt*tt/T*Dt;X.projectionMatrix.makePerspective(v,Y,xt,Mt,Dt,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ut(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,U=X.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(U=_.depthFar)),b.near=F.near=L.near=Q,b.far=F.far=L.far=U,(D!==b.near||q!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,q=b.far),L.layers.mask=X.layers.mask|2,F.layers.mask=X.layers.mask|4,b.layers.mask=L.layers.mask|F.layers.mask;let I=X.parent,B=b.cameras;ut(b,I);for(let H=0;H<B.length;H++)ut(B[H],I);B.length===2?k(b,L,F):b.projectionMatrix.copy(L.projectionMatrix),Pt(X,b,I)};function Pt(X,Q,U){U===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(U.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Dr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(l===null&&p===null))return h},this.setFoveation=function(X){h=X,l!==null&&(l.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Bt=null;function Xt(X,Q){if(u=Q.getViewerPose(c||o),x=Q,u!==null){let U=u.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let I=!1;U.length!==b.cameras.length&&(b.cameras.length=0,I=!0);for(let H=0;H<U.length;H++){let K=U[H],tt=null;if(p!==null)tt=p.getViewport(K);else{let gt=f.getViewSubImage(l,K);tt=gt.viewport,H===0&&(t.setRenderTargetTextures(w,gt.colorTexture,l.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(w))}let nt=y[H];nt===void 0&&(nt=new Pn,nt.layers.enable(H),nt.viewport=new je,y[H]=nt),nt.matrix.fromArray(K.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(K.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(tt.x,tt.y,tt.width,tt.height),H===0&&(b.matrix.copy(nt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),I===!0&&b.cameras.push(nt)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")){let H=f.getDepthInformation(U[0]);H&&H.isValid&&H.texture&&_.init(t,H,s.renderState)}}for(let U=0;U<A.length;U++){let I=M[U],B=A[U];I!==null&&B!==void 0&&B.update(I,Q,c||o)}Bt&&Bt(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),x=null}let lt=new Eu;lt.setAnimationLoop(Xt),this.setAnimationLoop=function(X){Bt=X},this.dispose=function(){}}},xs=new di,n1=new Qe;function i1(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,wu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,A,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),l(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?h(m,d,w,A):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===vn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===vn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=t.get(d),A=w.envMap,M=w.envMapRotation;A&&(m.envMap.value=A,xs.copy(M),xs.x*=-1,xs.y*=-1,xs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(xs)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function h(m,d,w,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=A*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function l(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===vn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(w,A){let M=A.program;n.uniformBlockBinding(w,M)}function c(w,A){let M=s[w.id];M===void 0&&(x(w),M=u(w),s[w.id]=M,w.addEventListener("dispose",m));let O=A.program;n.updateUBOMapping(w,O);let P=t.render.frame;r[w.id]!==P&&(l(w),r[w.id]=P)}function u(w){let A=f();w.__bindingPointIndex=A;let M=i.createBuffer(),O=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,O,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,M),M}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(w){let A=s[w.id],M=w.uniforms,O=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let P=0,L=M.length;P<L;P++){let F=Array.isArray(M[P])?M[P]:[M[P]];for(let y=0,b=F.length;y<b;y++){let D=F[y];if(p(D,P,y,O)===!0){let q=D.__offset,$=Array.isArray(D.value)?D.value:[D.value],Z=0;for(let ot=0;ot<$.length;ot++){let J=$[ot],at=_(J);typeof J=="number"||typeof J=="boolean"?(D.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,q+Z,D.__data)):J.isMatrix3?(D.__data[0]=J.elements[0],D.__data[1]=J.elements[1],D.__data[2]=J.elements[2],D.__data[3]=0,D.__data[4]=J.elements[3],D.__data[5]=J.elements[4],D.__data[6]=J.elements[5],D.__data[7]=0,D.__data[8]=J.elements[6],D.__data[9]=J.elements[7],D.__data[10]=J.elements[8],D.__data[11]=0):(J.toArray(D.__data,Z),Z+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,A,M,O){let P=w.value,L=A+"_"+M;if(O[L]===void 0)return typeof P=="number"||typeof P=="boolean"?O[L]=P:O[L]=P.clone(),!0;{let F=O[L];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return O[L]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function x(w){let A=w.uniforms,M=0,O=16;for(let L=0,F=A.length;L<F;L++){let y=Array.isArray(A[L])?A[L]:[A[L]];for(let b=0,D=y.length;b<D;b++){let q=y[b],$=Array.isArray(q.value)?q.value:[q.value];for(let Z=0,ot=$.length;Z<ot;Z++){let J=$[Z],at=_(J),k=M%O,ut=k%at.boundary,Pt=k+ut;M+=ut,Pt!==0&&O-Pt<at.storage&&(M+=O-Pt),q.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=M,M+=at.storage}}}let P=M%O;return P>0&&(M+=O-P),w.__size=M,w.__cache={},this}function _(w){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),A}function m(w){let A=w.target;A.removeEventListener("dispose",m);let M=o.indexOf(A.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:h,update:c,dispose:d}}var qo=class{constructor(t={}){let{canvas:e=ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,w=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=ns,this.toneMappingExposure=1;let M=this,O=!1,P=0,L=0,F=null,y=-1,b=null,D=new je,q=new je,$=null,Z=new ue(0),ot=0,J=e.width,at=e.height,k=1,ut=null,Pt=null,Bt=new je(0,0,J,at),Xt=new je(0,0,J,at),lt=!1,X=new Fr,Q=!1,U=!1,I=new Qe,B=new Qe,H=new V,K=new je,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function gt(){return F===null?k:1}let C=n;function Ct(S,j){return e.getContext(S,j)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pc}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Kt,!1),C===null){let j="webgl2";if(C=Ct(j,S),C===null)throw Ct(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Rt,_t,kt,Zt,Dt,T,v,Y,xt,Mt,yt,te,Gt,Wt,Ce,Ot,ee,fe,xe,It,Re,ye,_e,G;function Ht(){Rt=new y0(C),Rt.init(),ye=new Kg(C,Rt),_t=new p0(C,Rt,t,ye),kt=new Zg(C,Rt),_t.reverseDepthBuffer&&l&&kt.buffers.depth.setReversed(!0),Zt=new S0(C),Dt=new Fg,T=new Jg(C,Rt,kt,Dt,_t,ye,Zt),v=new g0(M),Y=new v0(M),xt=new Pd(C),_e=new f0(C,xt),Mt=new M0(C,xt,Zt,_e),yt=new E0(C,Mt,xt,Zt),xe=new w0(C,_t,T),Ot=new m0(Dt),te=new Ng(M,v,Y,Rt,_t,_e,Ot),Gt=new i1(M,Dt),Wt=new zg,Ce=new Wg(Rt),fe=new u0(M,v,Y,kt,yt,p,h),ee=new Yg(M,yt,_t),G=new s1(C,Zt,_t,kt),It=new d0(C,Rt,Zt),Re=new b0(C,Rt,Zt),Zt.programs=te.programs,M.capabilities=_t,M.extensions=Rt,M.properties=Dt,M.renderLists=Wt,M.shadowMap=ee,M.state=kt,M.info=Zt}Ht();let mt=new Jl(M,C);this.xr=mt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=Rt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Rt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(S){S!==void 0&&(k=S,this.setSize(J,at,!1))},this.getSize=function(S){return S.set(J,at)},this.setSize=function(S,j,rt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=S,at=j,e.width=Math.floor(S*k),e.height=Math.floor(j*k),rt===!0&&(e.style.width=S+"px",e.style.height=j+"px"),this.setViewport(0,0,S,j)},this.getDrawingBufferSize=function(S){return S.set(J*k,at*k).floor()},this.setDrawingBufferSize=function(S,j,rt){J=S,at=j,k=rt,e.width=Math.floor(S*rt),e.height=Math.floor(j*rt),this.setViewport(0,0,S,j)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(Bt)},this.setViewport=function(S,j,rt,ct){S.isVector4?Bt.set(S.x,S.y,S.z,S.w):Bt.set(S,j,rt,ct),kt.viewport(D.copy(Bt).multiplyScalar(k).round())},this.getScissor=function(S){return S.copy(Xt)},this.setScissor=function(S,j,rt,ct){S.isVector4?Xt.set(S.x,S.y,S.z,S.w):Xt.set(S,j,rt,ct),kt.scissor(q.copy(Xt).multiplyScalar(k).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(S){kt.setScissorTest(lt=S)},this.setOpaqueSort=function(S){ut=S},this.setTransparentSort=function(S){Pt=S},this.getClearColor=function(S){return S.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor.apply(fe,arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha.apply(fe,arguments)},this.clear=function(S=!0,j=!0,rt=!0){let ct=0;if(S){let W=!1;if(F!==null){let Vt=F.texture.format;W=Vt===Sc||Vt===bc||Vt===Mc}if(W){let Vt=F.texture.type,jt=Vt===ki||Vt===Ms||Vt===Lr||Vt===sr||Vt===vc||Vt===yc,re=fe.getClearColor(),oe=fe.getClearAlpha(),de=re.r,ge=re.g,ae=re.b;jt?(x[0]=de,x[1]=ge,x[2]=ae,x[3]=oe,C.clearBufferuiv(C.COLOR,0,x)):(_[0]=de,_[1]=ge,_[2]=ae,_[3]=oe,C.clearBufferiv(C.COLOR,0,_))}else ct|=C.COLOR_BUFFER_BIT}j&&(ct|=C.DEPTH_BUFFER_BIT),rt&&(ct|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),Wt.dispose(),Ce.dispose(),Dt.dispose(),v.dispose(),Y.dispose(),yt.dispose(),_e.dispose(),G.dispose(),te.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",_r),mt.removeEventListener("sessionend",qr),Ci.stop()};function At(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let S=Zt.autoReset,j=ee.enabled,rt=ee.autoUpdate,ct=ee.needsUpdate,W=ee.type;Ht(),Zt.autoReset=S,ee.enabled=j,ee.autoUpdate=rt,ee.needsUpdate=ct,ee.type=W}function Kt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Me(S){let j=S.target;j.removeEventListener("dispose",Me),sn(j)}function sn(S){ln(S),Dt.remove(S)}function ln(S){let j=Dt.get(S).programs;j!==void 0&&(j.forEach(function(rt){te.releaseProgram(rt)}),S.isShaderMaterial&&te.releaseShaderCache(S))}this.renderBufferDirect=function(S,j,rt,ct,W,Vt){j===null&&(j=tt);let jt=W.isMesh&&W.matrixWorld.determinant()<0,re=jr(S,j,rt,ct,W);kt.setMaterial(ct,jt);let oe=rt.index,de=1;if(ct.wireframe===!0){if(oe=Mt.getWireframeAttribute(rt),oe===void 0)return;de=2}let ge=rt.drawRange,ae=rt.attributes.position,Ee=ge.start*de,Ve=(ge.start+ge.count)*de;Vt!==null&&(Ee=Math.max(Ee,Vt.start*de),Ve=Math.min(Ve,(Vt.start+Vt.count)*de)),oe!==null?(Ee=Math.max(Ee,0),Ve=Math.min(Ve,oe.count)):ae!=null&&(Ee=Math.max(Ee,0),Ve=Math.min(Ve,ae.count));let Ye=Ve-Ee;if(Ye<0||Ye===1/0)return;_e.setup(W,ct,re,rt,oe);let en,De=It;if(oe!==null&&(en=xt.get(oe),De=Re,De.setIndex(en)),W.isMesh)ct.wireframe===!0?(kt.setLineWidth(ct.wireframeLinewidth*gt()),De.setMode(C.LINES)):De.setMode(C.TRIANGLES);else if(W.isLine){let le=ct.linewidth;le===void 0&&(le=1),kt.setLineWidth(le*gt()),W.isLineSegments?De.setMode(C.LINES):W.isLineLoop?De.setMode(C.LINE_LOOP):De.setMode(C.LINE_STRIP)}else W.isPoints?De.setMode(C.POINTS):W.isSprite&&De.setMode(C.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)De.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))De.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let le=W._multiDrawStarts,ri=W._multiDrawCounts,ke=W._multiDrawCount,Fn=oe?xt.get(oe).bytesPerElement:1,Jn=Dt.get(ct).currentProgram.getUniforms();for(let En=0;En<ke;En++)Jn.setValue(C,"_gl_DrawID",En),De.render(le[En]/Fn,ri[En])}else if(W.isInstancedMesh)De.renderInstances(Ee,Ye,W.count);else if(rt.isInstancedBufferGeometry){let le=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,ri=Math.min(rt.instanceCount,le);De.renderInstances(Ee,Ye,ri)}else De.render(Ee,Ye)};function be(S,j,rt){S.transparent===!0&&S.side===ei&&S.forceSinglePass===!1?(S.side=vn,S.needsUpdate=!0,us(S,j,rt),S.side=is,S.needsUpdate=!0,us(S,j,rt),S.side=ei):us(S,j,rt)}this.compile=function(S,j,rt=null){rt===null&&(rt=S),d=Ce.get(rt),d.init(j),A.push(d),rt.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),S!==rt&&S.traverseVisible(function(W){W.isLight&&W.layers.test(j.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let ct=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Vt=W.material;if(Vt)if(Array.isArray(Vt))for(let jt=0;jt<Vt.length;jt++){let re=Vt[jt];be(re,rt,W),ct.add(re)}else be(Vt,rt,W),ct.add(Vt)}),A.pop(),d=null,ct},this.compileAsync=function(S,j,rt=null){let ct=this.compile(S,j,rt);return new Promise(W=>{function Vt(){if(ct.forEach(function(jt){Dt.get(jt).currentProgram.isReady()&&ct.delete(jt)}),ct.size===0){W(S);return}setTimeout(Vt,10)}Rt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let yn=null;function Bn(S){yn&&yn(S)}function _r(){Ci.stop()}function qr(){Ci.start()}let Ci=new Eu;Ci.setAnimationLoop(Bn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(S){yn=S,mt.setAnimationLoop(S),S===null?Ci.stop():Ci.start()},mt.addEventListener("sessionstart",_r),mt.addEventListener("sessionend",qr),this.render=function(S,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(j),j=mt.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,j,F),d=Ce.get(S,A.length),d.init(j),A.push(d),B.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X.setFromProjectionMatrix(B),U=this.localClippingEnabled,Q=Ot.init(this.clippingPlanes,U),m=Wt.get(S,w.length),m.init(),w.push(m),mt.enabled===!0&&mt.isPresenting===!0){let Vt=M.xr.getDepthSensingMesh();Vt!==null&&cs(Vt,j,-1/0,M.sortObjects)}cs(S,j,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ut,Pt),nt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,nt&&fe.addToRenderList(m,S),this.info.render.frame++,Q===!0&&Ot.beginShadows();let rt=d.state.shadowsArray;ee.render(rt,S,j),Q===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=m.opaque,W=m.transmissive;if(d.setupLights(),j.isArrayCamera){let Vt=j.cameras;if(W.length>0)for(let jt=0,re=Vt.length;jt<re;jt++){let oe=Vt[jt];hs(ct,W,S,oe)}nt&&fe.render(S);for(let jt=0,re=Vt.length;jt<re;jt++){let oe=Vt[jt];Yr(m,S,oe,oe.viewport)}}else W.length>0&&hs(ct,W,S,j),nt&&fe.render(S),Yr(m,S,j);F!==null&&(T.updateMultisampleRenderTarget(F),T.updateRenderTargetMipmap(F)),S.isScene===!0&&S.onAfterRender(M,S,j),_e.resetDefaultState(),y=-1,b=null,A.pop(),A.length>0?(d=A[A.length-1],Q===!0&&Ot.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function cs(S,j,rt,ct){if(S.visible===!1)return;if(S.layers.test(j.layers)){if(S.isGroup)rt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(j);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){ct&&K.setFromMatrixPosition(S.matrixWorld).applyMatrix4(B);let jt=yt.update(S),re=S.material;re.visible&&m.push(S,jt,re,rt,K.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){let jt=yt.update(S),re=S.material;if(ct&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),K.copy(S.boundingSphere.center)):(jt.boundingSphere===null&&jt.computeBoundingSphere(),K.copy(jt.boundingSphere.center)),K.applyMatrix4(S.matrixWorld).applyMatrix4(B)),Array.isArray(re)){let oe=jt.groups;for(let de=0,ge=oe.length;de<ge;de++){let ae=oe[de],Ee=re[ae.materialIndex];Ee&&Ee.visible&&m.push(S,jt,Ee,rt,K.z,ae)}}else re.visible&&m.push(S,jt,re,rt,K.z,null)}}let Vt=S.children;for(let jt=0,re=Vt.length;jt<re;jt++)cs(Vt[jt],j,rt,ct)}function Yr(S,j,rt,ct){let W=S.opaque,Vt=S.transmissive,jt=S.transparent;d.setupLightsView(rt),Q===!0&&Ot.setGlobalState(M.clippingPlanes,rt),ct&&kt.viewport(D.copy(ct)),W.length>0&&Ri(W,j,rt),Vt.length>0&&Ri(Vt,j,rt),jt.length>0&&Ri(jt,j,rt),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function hs(S,j,rt,ct){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ct.id]===void 0&&(d.state.transmissionRenderTarget[ct.id]=new Hi(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?kr:ki,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace}));let Vt=d.state.transmissionRenderTarget[ct.id],jt=ct.viewport||D;Vt.setSize(jt.z,jt.w);let re=M.getRenderTarget();M.setRenderTarget(Vt),M.getClearColor(Z),ot=M.getClearAlpha(),ot<1&&M.setClearColor(16777215,.5),M.clear(),nt&&fe.render(rt);let oe=M.toneMapping;M.toneMapping=ns;let de=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),d.setupLightsView(ct),Q===!0&&Ot.setGlobalState(M.clippingPlanes,ct),Ri(S,rt,ct),T.updateMultisampleRenderTarget(Vt),T.updateRenderTargetMipmap(Vt),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let ae=0,Ee=j.length;ae<Ee;ae++){let Ve=j[ae],Ye=Ve.object,en=Ve.geometry,De=Ve.material,le=Ve.group;if(De.side===ei&&Ye.layers.test(ct.layers)){let ri=De.side;De.side=vn,De.needsUpdate=!0,xi(Ye,rt,ct,en,De,le),De.side=ri,De.needsUpdate=!0,ge=!0}}ge===!0&&(T.updateMultisampleRenderTarget(Vt),T.updateRenderTargetMipmap(Vt))}M.setRenderTarget(re),M.setClearColor(Z,ot),de!==void 0&&(ct.viewport=de),M.toneMapping=oe}function Ri(S,j,rt){let ct=j.isScene===!0?j.overrideMaterial:null;for(let W=0,Vt=S.length;W<Vt;W++){let jt=S[W],re=jt.object,oe=jt.geometry,de=ct===null?jt.material:ct,ge=jt.group;re.layers.test(rt.layers)&&xi(re,j,rt,oe,de,ge)}}function xi(S,j,rt,ct,W,Vt){S.onBeforeRender(M,j,rt,ct,W,Vt),S.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(M,j,rt,ct,S,Vt),W.transparent===!0&&W.side===ei&&W.forceSinglePass===!1?(W.side=vn,W.needsUpdate=!0,M.renderBufferDirect(rt,j,ct,W,S,Vt),W.side=is,W.needsUpdate=!0,M.renderBufferDirect(rt,j,ct,W,S,Vt),W.side=ei):M.renderBufferDirect(rt,j,ct,W,S,Vt),S.onAfterRender(M,j,rt,ct,W,Vt)}function us(S,j,rt){j.isScene!==!0&&(j=tt);let ct=Dt.get(S),W=d.state.lights,Vt=d.state.shadowsArray,jt=W.state.version,re=te.getParameters(S,W.state,Vt,j,rt),oe=te.getProgramCacheKey(re),de=ct.programs;ct.environment=S.isMeshStandardMaterial?j.environment:null,ct.fog=j.fog,ct.envMap=(S.isMeshStandardMaterial?Y:v).get(S.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&S.envMap===null?j.environmentRotation:S.envMapRotation,de===void 0&&(S.addEventListener("dispose",Me),de=new Map,ct.programs=de);let ge=de.get(oe);if(ge!==void 0){if(ct.currentProgram===ge&&ct.lightsStateVersion===jt)return Zr(S,re),ge}else re.uniforms=te.getUniforms(S),S.onBeforeCompile(re,M),ge=te.acquireProgram(re,oe),de.set(oe,ge),ct.uniforms=re.uniforms;let ae=ct.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ae.clippingPlanes=Ot.uniform),Zr(S,re),ct.needsLights=Jr(S),ct.lightsStateVersion=jt,ct.needsLights&&(ae.ambientLightColor.value=W.state.ambient,ae.lightProbe.value=W.state.probe,ae.directionalLights.value=W.state.directional,ae.directionalLightShadows.value=W.state.directionalShadow,ae.spotLights.value=W.state.spot,ae.spotLightShadows.value=W.state.spotShadow,ae.rectAreaLights.value=W.state.rectArea,ae.ltc_1.value=W.state.rectAreaLTC1,ae.ltc_2.value=W.state.rectAreaLTC2,ae.pointLights.value=W.state.point,ae.pointLightShadows.value=W.state.pointShadow,ae.hemisphereLights.value=W.state.hemi,ae.directionalShadowMap.value=W.state.directionalShadowMap,ae.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ae.spotShadowMap.value=W.state.spotShadowMap,ae.spotLightMatrix.value=W.state.spotLightMatrix,ae.spotLightMap.value=W.state.spotLightMap,ae.pointShadowMap.value=W.state.pointShadowMap,ae.pointShadowMatrix.value=W.state.pointShadowMatrix),ct.currentProgram=ge,ct.uniformsList=null,ge}function $r(S){if(S.uniformsList===null){let j=S.currentProgram.getUniforms();S.uniformsList=Qs.seqWithValue(j.seq,S.uniforms)}return S.uniformsList}function Zr(S,j){let rt=Dt.get(S);rt.outputColorSpace=j.outputColorSpace,rt.batching=j.batching,rt.batchingColor=j.batchingColor,rt.instancing=j.instancing,rt.instancingColor=j.instancingColor,rt.instancingMorph=j.instancingMorph,rt.skinning=j.skinning,rt.morphTargets=j.morphTargets,rt.morphNormals=j.morphNormals,rt.morphColors=j.morphColors,rt.morphTargetsCount=j.morphTargetsCount,rt.numClippingPlanes=j.numClippingPlanes,rt.numIntersection=j.numClipIntersection,rt.vertexAlphas=j.vertexAlphas,rt.vertexTangents=j.vertexTangents,rt.toneMapping=j.toneMapping}function jr(S,j,rt,ct,W){j.isScene!==!0&&(j=tt),T.resetTextureUnits();let Vt=j.fog,jt=ct.isMeshStandardMaterial?j.environment:null,re=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:fr,oe=(ct.isMeshStandardMaterial?Y:v).get(ct.envMap||jt),de=ct.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ge=!!rt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),ae=!!rt.morphAttributes.position,Ee=!!rt.morphAttributes.normal,Ve=!!rt.morphAttributes.color,Ye=ns;ct.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ye=M.toneMapping);let en=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,De=en!==void 0?en.length:0,le=Dt.get(ct),ri=d.state.lights;if(Q===!0&&(U===!0||S!==b)){let fn=S===b&&ct.id===y;Ot.setState(ct,S,fn)}let ke=!1;ct.version===le.__version?(le.needsLights&&le.lightsStateVersion!==ri.state.version||le.outputColorSpace!==re||W.isBatchedMesh&&le.batching===!1||!W.isBatchedMesh&&le.batching===!0||W.isBatchedMesh&&le.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&le.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&le.instancing===!1||!W.isInstancedMesh&&le.instancing===!0||W.isSkinnedMesh&&le.skinning===!1||!W.isSkinnedMesh&&le.skinning===!0||W.isInstancedMesh&&le.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&le.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&le.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&le.instancingMorph===!1&&W.morphTexture!==null||le.envMap!==oe||ct.fog===!0&&le.fog!==Vt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==Ot.numPlanes||le.numIntersection!==Ot.numIntersection)||le.vertexAlphas!==de||le.vertexTangents!==ge||le.morphTargets!==ae||le.morphNormals!==Ee||le.morphColors!==Ve||le.toneMapping!==Ye||le.morphTargetsCount!==De)&&(ke=!0):(ke=!0,le.__version=ct.version);let Fn=le.currentProgram;ke===!0&&(Fn=us(ct,j,W));let Jn=!1,En=!1,kn=!1,We=Fn.getUniforms(),Vn=le.uniforms;if(kt.useProgram(Fn.program)&&(Jn=!0,En=!0,kn=!0),ct.id!==y&&(y=ct.id,En=!0),Jn||b!==S){kt.buffers.depth.getReversed()?(I.copy(S.projectionMatrix),hd(I),ud(I),We.setValue(C,"projectionMatrix",I)):We.setValue(C,"projectionMatrix",S.projectionMatrix),We.setValue(C,"viewMatrix",S.matrixWorldInverse);let nn=We.map.cameraPosition;nn!==void 0&&nn.setValue(C,H.setFromMatrixPosition(S.matrixWorld)),_t.logarithmicDepthBuffer&&We.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&We.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,En=!0,kn=!0)}if(W.isSkinnedMesh){We.setOptional(C,W,"bindMatrix"),We.setOptional(C,W,"bindMatrixInverse");let fn=W.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),We.setValue(C,"boneTexture",fn.boneTexture,T))}W.isBatchedMesh&&(We.setOptional(C,W,"batchingTexture"),We.setValue(C,"batchingTexture",W._matricesTexture,T),We.setOptional(C,W,"batchingIdTexture"),We.setValue(C,"batchingIdTexture",W._indirectTexture,T),We.setOptional(C,W,"batchingColorTexture"),W._colorsTexture!==null&&We.setValue(C,"batchingColorTexture",W._colorsTexture,T));let Kn=rt.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&xe.update(W,rt,Fn),(En||le.receiveShadow!==W.receiveShadow)&&(le.receiveShadow=W.receiveShadow,We.setValue(C,"receiveShadow",W.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Vn.envMap.value=oe,Vn.flipEnvMap.value=oe.isCubeTexture&&oe.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&j.environment!==null&&(Vn.envMapIntensity.value=j.environmentIntensity),En&&(We.setValue(C,"toneMappingExposure",M.toneMappingExposure),le.needsLights&&Mn(Vn,kn),Vt&&ct.fog===!0&&Gt.refreshFogUniforms(Vn,Vt),Gt.refreshMaterialUniforms(Vn,ct,k,at,d.state.transmissionRenderTarget[S.id]),Qs.upload(C,$r(le),Vn,T)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Qs.upload(C,$r(le),Vn,T),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&We.setValue(C,"center",W.center),We.setValue(C,"modelViewMatrix",W.modelViewMatrix),We.setValue(C,"normalMatrix",W.normalMatrix),We.setValue(C,"modelMatrix",W.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let fn=ct.uniformsGroups;for(let nn=0,oi=fn.length;nn<oi;nn++){let Kr=fn[nn];G.update(Kr,Fn),G.bind(Kr,Fn)}}return Fn}function Mn(S,j){S.ambientLightColor.needsUpdate=j,S.lightProbe.needsUpdate=j,S.directionalLights.needsUpdate=j,S.directionalLightShadows.needsUpdate=j,S.pointLights.needsUpdate=j,S.pointLightShadows.needsUpdate=j,S.spotLights.needsUpdate=j,S.spotLightShadows.needsUpdate=j,S.rectAreaLights.needsUpdate=j,S.hemisphereLights.needsUpdate=j}function Jr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(S,j,rt){Dt.get(S.texture).__webglTexture=j,Dt.get(S.depthTexture).__webglTexture=rt;let ct=Dt.get(S);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=rt===void 0,ct.__autoAllocateDepthBuffer||Rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,j){let rt=Dt.get(S);rt.__webglFramebuffer=j,rt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(S,j=0,rt=0){F=S,P=j,L=rt;let ct=!0,W=null,Vt=!1,jt=!1;if(S){let oe=Dt.get(S);if(oe.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(C.FRAMEBUFFER,null),ct=!1;else if(oe.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(oe.__hasExternalTextures)T.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ae=S.depthTexture;if(oe.__boundDepthTexture!==ae){if(ae!==null&&Dt.has(ae)&&(S.width!==ae.image.width||S.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let de=S.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(jt=!0);let ge=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ge[j])?W=ge[j][rt]:W=ge[j],Vt=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?W=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(ge)?W=ge[rt]:W=ge,D.copy(S.viewport),q.copy(S.scissor),$=S.scissorTest}else D.copy(Bt).multiplyScalar(k).floor(),q.copy(Xt).multiplyScalar(k).floor(),$=lt;if(kt.bindFramebuffer(C.FRAMEBUFFER,W)&&ct&&kt.drawBuffers(S,W),kt.viewport(D),kt.scissor(q),kt.setScissorTest($),Vt){let oe=Dt.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe.__webglTexture,rt)}else if(jt){let oe=Dt.get(S.texture),de=j||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,oe.__webglTexture,rt||0,de)}y=-1},this.readRenderTargetPixels=function(S,j,rt,ct,W,Vt,jt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&jt!==void 0&&(re=re[jt]),re){kt.bindFramebuffer(C.FRAMEBUFFER,re);try{let oe=S.texture,de=oe.format,ge=oe.type;if(!_t.textureFormatReadable(de)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=S.width-ct&&rt>=0&&rt<=S.height-W&&C.readPixels(j,rt,ct,W,ye.convert(de),ye.convert(ge),Vt)}finally{let oe=F!==null?Dt.get(F).__webglFramebuffer:null;kt.bindFramebuffer(C.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(S,j,rt,ct,W,Vt,jt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&jt!==void 0&&(re=re[jt]),re){let oe=S.texture,de=oe.format,ge=oe.type;if(!_t.textureFormatReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=S.width-ct&&rt>=0&&rt<=S.height-W){kt.bindFramebuffer(C.FRAMEBUFFER,re);let ae=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ae),C.bufferData(C.PIXEL_PACK_BUFFER,Vt.byteLength,C.STREAM_READ),C.readPixels(j,rt,ct,W,ye.convert(de),ye.convert(ge),0);let Ee=F!==null?Dt.get(F).__webglFramebuffer:null;kt.bindFramebuffer(C.FRAMEBUFFER,Ee);let Ve=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await cd(C,Ve,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ae),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Vt),C.deleteBuffer(ae),C.deleteSync(Ve),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,j=null,rt=0){S.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,S=arguments[1]);let ct=Math.pow(2,-rt),W=Math.floor(S.image.width*ct),Vt=Math.floor(S.image.height*ct),jt=j!==null?j.x:0,re=j!==null?j.y:0;T.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,rt,0,0,jt,re,W,Vt),kt.unbindTexture()},this.copyTextureToTexture=function(S,j,rt=null,ct=null,W=0){S.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,S=arguments[1],j=arguments[2],W=arguments[3]||0,rt=null);let Vt,jt,re,oe,de,ge,ae,Ee,Ve,Ye=S.isCompressedTexture?S.mipmaps[W]:S.image;rt!==null?(Vt=rt.max.x-rt.min.x,jt=rt.max.y-rt.min.y,re=rt.isBox3?rt.max.z-rt.min.z:1,oe=rt.min.x,de=rt.min.y,ge=rt.isBox3?rt.min.z:0):(Vt=Ye.width,jt=Ye.height,re=Ye.depth||1,oe=0,de=0,ge=0),ct!==null?(ae=ct.x,Ee=ct.y,Ve=ct.z):(ae=0,Ee=0,Ve=0);let en=ye.convert(j.format),De=ye.convert(j.type),le;j.isData3DTexture?(T.setTexture3D(j,0),le=C.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(T.setTexture2DArray(j,0),le=C.TEXTURE_2D_ARRAY):(T.setTexture2D(j,0),le=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,j.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,j.unpackAlignment);let ri=C.getParameter(C.UNPACK_ROW_LENGTH),ke=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Fn=C.getParameter(C.UNPACK_SKIP_PIXELS),Jn=C.getParameter(C.UNPACK_SKIP_ROWS),En=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ye.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ye.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,oe),C.pixelStorei(C.UNPACK_SKIP_ROWS,de),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ge);let kn=S.isDataArrayTexture||S.isData3DTexture,We=j.isDataArrayTexture||j.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Vn=Dt.get(S),Kn=Dt.get(j),fn=Dt.get(Vn.__renderTarget),nn=Dt.get(Kn.__renderTarget);kt.bindFramebuffer(C.READ_FRAMEBUFFER,fn.__webglFramebuffer),kt.bindFramebuffer(C.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let oi=0;oi<re;oi++)kn&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,W,ge+oi),S.isDepthTexture?(We&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Dt.get(j).__webglTexture,W,Ve+oi),C.blitFramebuffer(oe,de,Vt,jt,ae,Ee,Vt,jt,C.DEPTH_BUFFER_BIT,C.NEAREST)):We?C.copyTexSubImage3D(le,W,ae,Ee,Ve+oi,oe,de,Vt,jt):C.copyTexSubImage2D(le,W,ae,Ee,Ve+oi,oe,de,Vt,jt);kt.bindFramebuffer(C.READ_FRAMEBUFFER,null),kt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else We?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(le,W,ae,Ee,Ve,Vt,jt,re,en,De,Ye.data):j.isCompressedArrayTexture?C.compressedTexSubImage3D(le,W,ae,Ee,Ve,Vt,jt,re,en,Ye.data):C.texSubImage3D(le,W,ae,Ee,Ve,Vt,jt,re,en,De,Ye):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,W,ae,Ee,Vt,jt,en,De,Ye.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,W,ae,Ee,Ye.width,Ye.height,en,Ye.data):C.texSubImage2D(C.TEXTURE_2D,W,ae,Ee,Vt,jt,en,De,Ye);C.pixelStorei(C.UNPACK_ROW_LENGTH,ri),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ke),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Jn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,En),W===0&&j.generateMipmaps&&C.generateMipmap(le),kt.unbindTexture()},this.copyTextureToTexture3D=function(S,j,rt=null,ct=null,W=0){return S.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,ct=arguments[1]||null,S=arguments[2],j=arguments[3],W=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,j,rt,ct,W)},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),kt.unbindTexture()},this.resetState=function(){P=0,L=0,F=null,kt.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var Yo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ue(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lr=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gi=class extends $n{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$o=new V,Zo=new V,Jh=new Qe,Ar=new rs,bo=new Ss,$a=new V,Kh=new V,Kl=class extends Sn{constructor(t=new Le,e=new Gi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$o.fromBufferAttribute(e,s-1),Zo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$o.distanceTo(Zo);t.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;Jh.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(Jh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=this.isLineSegments?2:1,u=n.index,l=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=p,m=x-1;_<m;_+=c){let d=u.getX(_),w=u.getX(_+1),A=So(this,t,Ar,h,d,w);A&&e.push(A)}if(this.isLineLoop){let _=u.getX(x-1),m=u.getX(p),d=So(this,t,Ar,h,_,m);d&&e.push(d)}}else{let p=Math.max(0,o.start),x=Math.min(l.count,o.start+o.count);for(let _=p,m=x-1;_<m;_+=c){let d=So(this,t,Ar,h,_,_+1);d&&e.push(d)}if(this.isLineLoop){let _=So(this,t,Ar,h,x-1,p);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function So(i,t,e,n,s,r){let o=i.geometry.attributes.position;if($o.fromBufferAttribute(o,s),Zo.fromBufferAttribute(o,r),e.distanceSqToSegment($o,Zo,$a,Kh)>n)return;$a.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo($a);if(!(h<t.near||h>t.far))return{distance:h,point:Kh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Qh=new V,tu=new V,Es=class extends Kl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Qh.fromBufferAttribute(e,s),tu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qh.distanceTo(tu);t.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var os=class extends $n{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eu=new Qe,Ql=new rs,wo=new Ss,Eo=new V,cr=class extends Sn{constructor(t=new Le,e=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;eu.copy(s).invert(),Ql.copy(t.ray).applyMatrix4(eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=n.index,f=n.attributes.position;if(c!==null){let l=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=l,_=p;x<_;x++){let m=c.getX(x);Eo.fromBufferAttribute(f,m),nu(Eo,m,h,s,t,e,this)}}else{let l=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=l,_=p;x<_;x++)Eo.fromBufferAttribute(f,x),nu(Eo,x,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nu(i,t,e,n,s,r,o){let a=Ql.distanceSqToPoint(i);if(a<e){let h=new V;Ql.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hr=class i extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],h=[],c=new V,u=new me;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let f=0,l=3;f<=e;f++,l+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[l]/t+1)/2,u.y=(o[l+1]/t+1)/2,h.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Or=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],l=[],p=[],x=0,_=[],m=n/2,d=0;w(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(p,2));function w(){let M=new V,O=new V,P=0,L=(e-t)/n;for(let F=0;F<=r;F++){let y=[],b=F/r,D=b*(e-t)+t;for(let q=0;q<=s;q++){let $=q/s,Z=$*h+a,ot=Math.sin(Z),J=Math.cos(Z);O.x=D*ot,O.y=-b*n+m,O.z=D*J,f.push(O.x,O.y,O.z),M.set(ot,L,J).normalize(),l.push(M.x,M.y,M.z),p.push($,1-b),y.push(x++)}_.push(y)}for(let F=0;F<s;F++)for(let y=0;y<r;y++){let b=_[y][F],D=_[y+1][F],q=_[y+1][F+1],$=_[y][F+1];(t>0||y!==0)&&(u.push(b,D,$),P+=3),(e>0||y!==r-1)&&(u.push(D,q,$),P+=3)}c.addGroup(d,P,0),d+=P}function A(M){let O=x,P=new me,L=new V,F=0,y=M===!0?t:e,b=M===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,m*b,0),l.push(0,b,0),p.push(.5,.5),x++;let D=x;for(let q=0;q<=s;q++){let Z=q/s*h+a,ot=Math.cos(Z),J=Math.sin(Z);L.x=y*J,L.y=m*b,L.z=y*ot,f.push(L.x,L.y,L.z),l.push(0,b,0),P.x=ot*.5+.5,P.y=J*.5*b+.5,p.push(P.x,P.y),x++}for(let q=0;q<s;q++){let $=O+q,Z=D+q;M===!0?u.push(Z,Z+1,$):u.push(Z+1,Z,$),F+=3}c.addGroup(d,F,M===!0?1:2),d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ao=new V,To=new V,Za=new V,Co=new ts,jo=class extends Le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Js*e),o=t.getIndex(),a=t.getAttribute("position"),h=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),l={},p=[];for(let x=0;x<h;x+=3){o?(c[0]=o.getX(x),c[1]=o.getX(x+1),c[2]=o.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:_,b:m,c:d}=Co;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Co.getNormal(Za),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let w=0;w<3;w++){let A=(w+1)%3,M=f[w],O=f[A],P=Co[u[w]],L=Co[u[A]],F=`${M}_${O}`,y=`${O}_${M}`;y in l&&l[y]?(Za.dot(l[y].normal)<=r&&(p.push(P.x,P.y,P.z),p.push(L.x,L.y,L.z)),l[y]=null):F in l||(l[F]={index0:c[w],index1:c[A],normal:Za.clone()})}}for(let x in l)if(l[x]){let{index0:_,index1:m}=l[x];Ao.fromBufferAttribute(a,_),To.fromBufferAttribute(a,m),p.push(Ao.x,Ao.y,Ao.z),p.push(To.x,To.y,To.z)}this.setAttribute("position",new Ie(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Jo=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,u=[],f=new V,l=new V,p=[],x=[],_=[],m=[];for(let d=0;d<=n;d++){let w=[],A=d/n,M=0;d===0&&o===0?M=.5/e:d===n&&h===Math.PI&&(M=-.5/e);for(let O=0;O<=e;O++){let P=O/e;f.x=-t*Math.cos(s+P*r)*Math.sin(o+A*a),f.y=t*Math.cos(o+A*a),f.z=t*Math.sin(s+P*r)*Math.sin(o+A*a),x.push(f.x,f.y,f.z),l.copy(f).normalize(),_.push(l.x,l.y,l.z),m.push(P+M,1-A),w.push(c++)}u.push(w)}for(let d=0;d<n;d++)for(let w=0;w<e;w++){let A=u[d][w+1],M=u[d][w],O=u[d+1][w],P=u[d+1][w+1];(d!==0||o>0)&&p.push(A,M,P),(d!==n-1||h<Math.PI)&&p.push(M,O,P)}this.setIndex(p),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ei=class extends $n{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ko=class extends Ei{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Wi=class extends $n{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new ue(16777215),this.specular=new ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ro(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function r1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ur=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tc=class extends ur{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=t,a=2*e-n;break;case nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case eh:o=t,h=2*n-e;break;case nh:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,u=this._offsetPrev,f=this._offsetNext,l=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),_=x*x,m=_*x,d=-l*m+2*l*_-l*x,w=(1+l)*m+(-1.5-2*l)*_+(-.5+l)*x+1,A=(-1-p)*m+(1.5+p)*_+.5*x,M=p*m-p*_;for(let O=0;O!==a;++O)r[O]=d*o[u+O]+w*o[c+O]+A*o[h+O]+M*o[f+O];return r}},ec=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,u=(n-e)/(s-e),f=1-u;for(let l=0;l!==a;++l)r[l]=o[c+l]*f+o[h+l]*u;return r}},nc=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case No:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&r1(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)h=!0;else{let f=a*n,l=f-n,p=f+n;for(let x=0;x!==n;++x){let _=e[f+x];if(_!==e[l+x]||_!==e[p+x]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let f=a*n,l=o*n;for(let p=0;p!==n;++p)e[l+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,h=o*n,c=0;c!==n;++c)e[h+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Nl;var As=class extends pi{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=No;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends pi{};ic.prototype.ValueTypeName="color";var sc=class extends pi{};sc.prototype.ValueTypeName="number";var rc=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)fi.slerpFlat(r,0,o,c-a,o,c,h);return r}},Qo=class extends pi{InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends pi{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=No;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends pi{};oc.prototype.ValueTypeName="vector";var ta={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ac=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,l=c.length;f<l;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},o1=new ac,Zn=class{constructor(t){this.manager=t!==void 0?t:o1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},lc=class extends Error{constructor(t,e){super(t),this.response=e}},as=class extends Zn{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ta.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ni[t]!==void 0){Ni[t].push({onLoad:e,onProgress:n,onError:s});return}Ni[t]=[],Ni[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,h=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ni[t],f=c.body.getReader(),l=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=l?parseInt(l):0,x=p!==0,_=0,m=new ReadableStream({start(d){w();function w(){f.read().then(({done:A,value:M})=>{if(A)d.close();else{_+=M.byteLength;let O=new ProgressEvent("progress",{lengthComputable:x,loaded:_,total:p});for(let P=0,L=u.length;P<L;P++){let F=u[P];F.onProgress&&F.onProgress(O)}d.enqueue(M),w()}},A=>{d.error(A)})}}});return new Response(m)}else throw new lc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(h){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),l=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(l);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{ta.add(t,c);let u=Ni[t];delete Ni[t];for(let f=0,l=u.length;f<l;f++){let p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Ni[t];if(u===void 0)throw this.manager.itemError(t),c;delete Ni[t];for(let f=0,l=u.length;f<l;f++){let p=u[f];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var cc=class extends Zn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ta.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Ur("img");function h(){u(),ta.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",h,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",h,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var ea=class extends Zn{constructor(t){super(t)}load(t,e,n,s){let r=new Yn,o=new cc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},zr=class extends Sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},na=class extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ja=new Qe,iu=new V,su=new V,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(iu),su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(su),e.updateMatrixWorld(),ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ru=new Qe,Tr=new V,Ja=new V,hc=class extends ia{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Tr),Ja.copy(n.position),Ja.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ja),n.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),ru.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru)}},sa=class extends zr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},uc=class extends ia{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new uc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Tc="\\[\\]\\.:\\/",a1=new RegExp("["+Tc+"]","g"),Cc="[^"+Tc+"]",l1="[^"+Tc.replace("\\.","")+"]",c1=/((?:WC+[\/:])*)/.source.replace("WC",Cc),h1=/(WCOD+)?/.source.replace("WCOD",l1),u1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),f1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),d1=new RegExp("^"+c1+h1+u1+f1+"$"),p1=["material","materials","bones","map"],fc=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a1,"")}static parseTrackName(t){let e=d1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=n(a.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=fc;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ix=new Float32Array(1);var ou=new Qe,oa=class{constructor(t,e,n=0,s=1/0){this.ray=new rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(t,e=!0,n=[]){return dc(t,this,n,e),n.sort(au),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)dc(t[s],this,n,e);return n.sort(au),n}};function au(i,t){return i.distance-t.distance}function dc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)dc(r[o],t,e,!0)}}var Br=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(bn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var aa=class extends Vi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pc);var Pu={type:"change"},Pc={type:"start"},Lu={type:"end"},ua=new rs,Iu=new hi,g1=Math.cos(70*Mu.DEG2RAD),mn=new V,zn=2*Math.PI,Ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rc=1e-6,fa=class extends aa{constructor(t,e=null){super(t,e),this.state=Ke.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Rs.ROTATE,TWO:Rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new fi,this._lastTargetPosition=new V,this._quat=new fi().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Br,this._sphericalDelta=new Br,this._scale=1,this._panOffset=new V,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new V,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_1.bind(this),this._onPointerDown=x1.bind(this),this._onPointerUp=v1.bind(this),this._onContextMenu=A1.bind(this),this._onMouseWheel=b1.bind(this),this._onKeyDown=S1.bind(this),this._onTouchStart=w1.bind(this),this._onTouchMove=E1.bind(this),this._onMouseDown=y1.bind(this),this._onMouseMove=M1.bind(this),this._interceptControlDown=T1.bind(this),this._interceptControlUp=C1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pu),this.update(),this.state=Ke.NONE}update(t=null){let e=this.object.position;mn.copy(e).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=zn:n>Math.PI&&(n-=zn),s<-Math.PI?s+=zn:s>Math.PI&&(s-=zn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),e.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=mn.length();o=this._clampDistance(a*this._scale);let h=a-o;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ua.origin.copy(this.object.position),ua.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ua.direction))<g1?this.object.lookAt(this.target):(Iu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ua.intersectPlane(Iu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rc||this._lastTargetPosition.distanceToSquared(this.target)>Rc?(this.dispatchEvent(Pu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?zn/60*this.autoRotateSpeed*t:zn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){mn.setFromMatrixColumn(e,0),mn.multiplyScalar(-t),this._panOffset.add(mn)}_panUp(t,e){this.screenSpacePanning===!0?mn.setFromMatrixColumn(e,1):(mn.setFromMatrixColumn(e,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(t),this._panOffset.add(mn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;mn.copy(s).sub(this.target);let r=mn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(zn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-zn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(zn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-zn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new me,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function x1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function _1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function v1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lu),this.state=Ke.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function y1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ke.DOLLY;break;case Cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ke.ROTATE}break;case Cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ke.PAN}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(Pc)}function M1(i){switch(this.state){case Ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function b1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ke.NONE||(i.preventDefault(),this.dispatchEvent(Pc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Lu))}function S1(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function w1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ke.TOUCH_ROTATE;break;case Rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ke.TOUCH_PAN;break;default:this.state=Ke.NONE}break;case 2:switch(this.touches.TWO){case Rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ke.TOUCH_DOLLY_PAN;break;case Rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ke.TOUCH_DOLLY_ROTATE;break;default:this.state=Ke.NONE}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(Pc)}function E1(i){switch(this._trackPointer(i),this.state){case Ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ke.NONE}}function A1(i){this.enabled!==!1&&i.preventDefault()}function T1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function C1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var da=class extends Zn{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new as(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(h){s?s(h):console.error(h),r.manager.itemError(t)}},n,s)}parse(t){function e(c){let u=new DataView(c),f=32/8*3+32/8*3*3+16/8,l=u.getUint32(80,!0);if(80+32/8+l*f===u.byteLength)return!0;let x=[115,111,108,105,100];for(let _=0;_<5;_++)if(n(x,u,_))return!1;return!0}function n(c,u,f){for(let l=0,p=c.length;l<p;l++)if(c[l]!==u.getUint8(f+l))return!1;return!0}function s(c){let u=new DataView(c),f=u.getUint32(80,!0),l,p,x,_=!1,m,d,w,A,M;for(let D=0;D<70;D++)u.getUint32(D,!1)==1129270351&&u.getUint8(D+4)==82&&u.getUint8(D+5)==61&&(_=!0,m=new Float32Array(f*3*3),d=u.getUint8(D+6)/255,w=u.getUint8(D+7)/255,A=u.getUint8(D+8)/255,M=u.getUint8(D+9)/255);let O=84,P=12*4+2,L=new Le,F=new Float32Array(f*3*3),y=new Float32Array(f*3*3),b=new ue;for(let D=0;D<f;D++){let q=O+D*P,$=u.getFloat32(q,!0),Z=u.getFloat32(q+4,!0),ot=u.getFloat32(q+8,!0);if(_){let J=u.getUint16(q+48,!0);J&32768?(l=d,p=w,x=A):(l=(J&31)/31,p=(J>>5&31)/31,x=(J>>10&31)/31)}for(let J=1;J<=3;J++){let at=q+J*12,k=D*3*3+(J-1)*3;F[k]=u.getFloat32(at,!0),F[k+1]=u.getFloat32(at+4,!0),F[k+2]=u.getFloat32(at+8,!0),y[k]=$,y[k+1]=Z,y[k+2]=ot,_&&(b.setRGB(l,p,x,_n),m[k]=b.r,m[k+1]=b.g,m[k+2]=b.b)}}return L.setAttribute("position",new Je(F,3)),L.setAttribute("normal",new Je(y,3)),_&&(L.setAttribute("color",new Je(m,3)),L.hasColors=!0,L.alpha=M),L}function r(c){let u=new Le,f=/solid([\s\S]*?)endsolid/g,l=/facet([\s\S]*?)endfacet/g,p=/solid\s(.+)/,x=0,_=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,m=new RegExp("vertex"+_+_+_,"g"),d=new RegExp("normal"+_+_+_,"g"),w=[],A=[],M=[],O=new V,P,L=0,F=0,y=0;for(;(P=f.exec(c))!==null;){F=y;let b=P[0],D=(P=p.exec(b))!==null?P[1]:"";for(M.push(D);(P=l.exec(b))!==null;){let Z=0,ot=0,J=P[0];for(;(P=d.exec(J))!==null;)O.x=parseFloat(P[1]),O.y=parseFloat(P[2]),O.z=parseFloat(P[3]),ot++;for(;(P=m.exec(J))!==null;)w.push(parseFloat(P[1]),parseFloat(P[2]),parseFloat(P[3])),A.push(O.x,O.y,O.z),Z++,y++;ot!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+x),Z!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+x),x++}let q=F,$=y-F;u.userData.groupNames=M,u.addGroup(q,$,L),L++}return u.setAttribute("position",new Ie(w,3)),u.setAttribute("normal",new Ie(A,3)),u}function o(c){return typeof c!="string"?new TextDecoder().decode(c):c}function a(c){if(typeof c=="string"){let u=new Uint8Array(c.length);for(let f=0;f<c.length;f++)u[f]=c.charCodeAt(f)&255;return u.buffer||u}else return c}let h=a(t);return e(h)?s(h):r(o(t))}};var R1=/^[og]\s*(.+)?/,P1=/^mtllib /,I1=/^usemtl /,L1=/^usemap /,Du=/\s+/,Uu=new V,Ic=new V,Nu=new V,Fu=new V,si=new V,pa=new ue;function D1(){let i={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(t,e){if(this.object&&this.object.fromDeclaration===!1){this.object.name=t,this.object.fromDeclaration=e!==!1;return}let n=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:t||"",fromDeclaration:e!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(s,r){let o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);let a={index:this.materials.length,name:s||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(h){let c={index:typeof h=="number"?h:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(s){let r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),s&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return s&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},n&&n.name&&typeof n.clone=="function"){let s=n.clone(0);s.inherited=!0,this.object.materials.push(s)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(t,e){let n=parseInt(t,10);return(n>=0?n-1:n+e/3)*3},parseNormalIndex:function(t,e){let n=parseInt(t,10);return(n>=0?n-1:n+e/3)*3},parseUVIndex:function(t,e){let n=parseInt(t,10);return(n>=0?n-1:n+e/2)*2},addVertex:function(t,e,n){let s=this.vertices,r=this.object.geometry.vertices;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[n+0],s[n+1],s[n+2])},addVertexPoint:function(t){let e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addVertexLine:function(t){let e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addNormal:function(t,e,n){let s=this.normals,r=this.object.geometry.normals;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[n+0],s[n+1],s[n+2])},addFaceNormal:function(t,e,n){let s=this.vertices,r=this.object.geometry.normals;Uu.fromArray(s,t),Ic.fromArray(s,e),Nu.fromArray(s,n),si.subVectors(Nu,Ic),Fu.subVectors(Uu,Ic),si.cross(Fu),si.normalize(),r.push(si.x,si.y,si.z),r.push(si.x,si.y,si.z),r.push(si.x,si.y,si.z)},addColor:function(t,e,n){let s=this.colors,r=this.object.geometry.colors;s[t]!==void 0&&r.push(s[t+0],s[t+1],s[t+2]),s[e]!==void 0&&r.push(s[e+0],s[e+1],s[e+2]),s[n]!==void 0&&r.push(s[n+0],s[n+1],s[n+2])},addUV:function(t,e,n){let s=this.uvs,r=this.object.geometry.uvs;r.push(s[t+0],s[t+1]),r.push(s[e+0],s[e+1]),r.push(s[n+0],s[n+1])},addDefaultUV:function(){let t=this.object.geometry.uvs;t.push(0,0),t.push(0,0),t.push(0,0)},addUVLine:function(t){let e=this.uvs;this.object.geometry.uvs.push(e[t+0],e[t+1])},addFace:function(t,e,n,s,r,o,a,h,c){let u=this.vertices.length,f=this.parseVertexIndex(t,u),l=this.parseVertexIndex(e,u),p=this.parseVertexIndex(n,u);if(this.addVertex(f,l,p),this.addColor(f,l,p),a!==void 0&&a!==""){let x=this.normals.length;f=this.parseNormalIndex(a,x),l=this.parseNormalIndex(h,x),p=this.parseNormalIndex(c,x),this.addNormal(f,l,p)}else this.addFaceNormal(f,l,p);if(s!==void 0&&s!==""){let x=this.uvs.length;f=this.parseUVIndex(s,x),l=this.parseUVIndex(r,x),p=this.parseUVIndex(o,x),this.addUV(f,l,p),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(t){this.object.geometry.type="Points";let e=this.vertices.length;for(let n=0,s=t.length;n<s;n++){let r=this.parseVertexIndex(t[n],e);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(t,e){this.object.geometry.type="Line";let n=this.vertices.length,s=this.uvs.length;for(let r=0,o=t.length;r<o;r++)this.addVertexLine(this.parseVertexIndex(t[r],n));for(let r=0,o=e.length;r<o;r++)this.addUVLine(this.parseUVIndex(e[r],s))}};return i.startObject("",!1),i}var ma=class extends Zn{constructor(t){super(t),this.materials=null}load(t,e,n,s){let r=this,o=new as(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(h){s?s(h):console.error(h),r.manager.itemError(t)}},n,s)}setMaterials(t){return this.materials=t,this}parse(t){let e=new D1;t.indexOf(`\r
`)!==-1&&(t=t.replace(/\r\n/g,`
`)),t.indexOf(`\\
`)!==-1&&(t=t.replace(/\\\n/g,""));let n=t.split(`
`),s=[];for(let a=0,h=n.length;a<h;a++){let c=n[a].trimStart();if(c.length===0)continue;let u=c.charAt(0);if(u!=="#")if(u==="v"){let f=c.split(Du);switch(f[0]){case"v":e.vertices.push(parseFloat(f[1]),parseFloat(f[2]),parseFloat(f[3])),f.length>=7?(pa.setRGB(parseFloat(f[4]),parseFloat(f[5]),parseFloat(f[6]),_n),e.colors.push(pa.r,pa.g,pa.b)):e.colors.push(void 0,void 0,void 0);break;case"vn":e.normals.push(parseFloat(f[1]),parseFloat(f[2]),parseFloat(f[3]));break;case"vt":e.uvs.push(parseFloat(f[1]),parseFloat(f[2]));break}}else if(u==="f"){let l=c.slice(1).trim().split(Du),p=[];for(let _=0,m=l.length;_<m;_++){let d=l[_];if(d.length>0){let w=d.split("/");p.push(w)}}let x=p[0];for(let _=1,m=p.length-1;_<m;_++){let d=p[_],w=p[_+1];e.addFace(x[0],d[0],w[0],x[1],d[1],w[1],x[2],d[2],w[2])}}else if(u==="l"){let f=c.substring(1).trim().split(" "),l=[],p=[];if(c.indexOf("/")===-1)l=f;else for(let x=0,_=f.length;x<_;x++){let m=f[x].split("/");m[0]!==""&&l.push(m[0]),m[1]!==""&&p.push(m[1])}e.addLineGeometry(l,p)}else if(u==="p"){let l=c.slice(1).trim().split(" ");e.addPointGeometry(l)}else if((s=R1.exec(c))!==null){let f=(" "+s[0].slice(1).trim()).slice(1);e.startObject(f)}else if(I1.test(c))e.object.startMaterial(c.substring(7).trim(),e.materialLibraries);else if(P1.test(c))e.materialLibraries.push(c.substring(7).trim());else if(L1.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(s=c.split(" "),s.length>1){let l=s[1].trim().toLowerCase();e.object.smooth=l!=="0"&&l!=="off"}else e.object.smooth=!0;let f=e.object.currentMaterial();f&&(f.smooth=e.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}e.finalize();let r=new ni;if(r.materialLibraries=[].concat(e.materialLibraries),!(e.objects.length===1&&e.objects[0].geometry.vertices.length===0)===!0)for(let a=0,h=e.objects.length;a<h;a++){let c=e.objects[a],u=c.geometry,f=c.materials,l=u.type==="Line",p=u.type==="Points",x=!1;if(u.vertices.length===0)continue;let _=new Le;_.setAttribute("position",new Ie(u.vertices,3)),u.normals.length>0&&_.setAttribute("normal",new Ie(u.normals,3)),u.colors.length>0&&(x=!0,_.setAttribute("color",new Ie(u.colors,3))),u.hasUVIndices===!0&&_.setAttribute("uv",new Ie(u.uvs,2));let m=[];for(let w=0,A=f.length;w<A;w++){let M=f[w],O=M.name+"_"+M.smooth+"_"+x,P=e.materials[O];if(this.materials!==null){if(P=this.materials.create(M.name),l&&P&&!(P instanceof Gi)){let L=new Gi;$n.prototype.copy.call(L,P),L.color.copy(P.color),P=L}else if(p&&P&&!(P instanceof os)){let L=new os({size:10,sizeAttenuation:!1});$n.prototype.copy.call(L,P),L.color.copy(P.color),L.map=P.map,P=L}}P===void 0&&(l?P=new Gi:p?P=new os({size:1,sizeAttenuation:!1}):P=new Wi,P.name=M.name,P.flatShading=!M.smooth,P.vertexColors=x,e.materials[O]=P),m.push(P)}let d;if(m.length>1){for(let w=0,A=f.length;w<A;w++){let M=f[w];_.addGroup(M.groupStart,M.groupCount,w)}l?d=new Es(_,m):p?d=new cr(_,m):d=new we(_,m)}else l?d=new Es(_,m[0]):p?d=new cr(_,m[0]):d=new we(_,m[0]);d.name=c.name,r.add(d)}else if(e.vertices.length>0){let a=new os({size:1,sizeAttenuation:!1}),h=new Le;h.setAttribute("position",new Ie(e.vertices,3)),e.colors.length>0&&e.colors[0]!==void 0&&(h.setAttribute("color",new Ie(e.colors,3)),a.vertexColors=!0);let c=new cr(h,a);r.add(c)}return r}};var an=Uint8Array,jn=Uint16Array,Hc=Int32Array,ga=new an([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),xa=new an([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Fc=new an([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hu=function(i,t){for(var e=new jn(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Hc(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Gu=Hu(ga,2),Wu=Gu.b,Oc=Gu.r;Wu[28]=258,Oc[258]=28;var Xu=Hu(xa,0),U1=Xu.b,Ou=Xu.r,zc=new jn(32768);for(He=0;He<32768;++He)Xi=(He&43690)>>1|(He&21845)<<1,Xi=(Xi&52428)>>2|(Xi&13107)<<2,Xi=(Xi&61680)>>4|(Xi&3855)<<4,zc[He]=((Xi&65280)>>8|(Xi&255)<<8)>>1;var Xi,He,Ti=function(i,t,e){for(var n=i.length,s=0,r=new jn(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new jn(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new jn(1<<t);var h=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=t-i[s],f=o[i[s]-1]++<<u,l=f|(1<<u)-1;f<=l;++f)a[zc[f]>>h]=c}else for(a=new jn(n),s=0;s<n;++s)i[s]&&(a[s]=zc[o[i[s]-1]++]>>15-i[s]);return a},ls=new an(288);for(He=0;He<144;++He)ls[He]=8;var He;for(He=144;He<256;++He)ls[He]=9;var He;for(He=256;He<280;++He)ls[He]=7;var He;for(He=280;He<288;++He)ls[He]=8;var He,Gr=new an(32);for(He=0;He<32;++He)Gr[He]=5;var He,N1=Ti(ls,9,0),F1=Ti(ls,9,1),O1=Ti(Gr,5,0),z1=Ti(Gr,5,1),Lc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},mi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Dc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Gc=function(i){return(i+7)/8|0},Wr=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new an(i.subarray(t,e))};var B1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Nn=function(i,t,e){var n=new Error(t||B1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Nn),!e)throw n;return n},k1=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new an(0);var o=!e,a=o||t.i!=2,h=t.i;o&&(e=new an(s*3));var c=function(tt){var nt=e.length;if(tt>nt){var gt=new an(Math.max(nt*2,tt));gt.set(e),e=gt}},u=t.f||0,f=t.p||0,l=t.b||0,p=t.l,x=t.d,_=t.m,m=t.n,d=s*8;do{if(!p){u=mi(i,f,1);var w=mi(i,f+1,3);if(f+=3,w)if(w==1)p=F1,x=z1,_=9,m=5;else if(w==2){var P=mi(i,f,31)+257,L=mi(i,f+10,15)+4,F=P+mi(i,f+5,31)+1;f+=14;for(var y=new an(F),b=new an(19),D=0;D<L;++D)b[Fc[D]]=mi(i,f+D*3,7);f+=L*3;for(var q=Lc(b),$=(1<<q)-1,Z=Ti(b,q,1),D=0;D<F;){var ot=Z[mi(i,f,$)];f+=ot&15;var A=ot>>4;if(A<16)y[D++]=A;else{var J=0,at=0;for(A==16?(at=3+mi(i,f,3),f+=2,J=y[D-1]):A==17?(at=3+mi(i,f,7),f+=3):A==18&&(at=11+mi(i,f,127),f+=7);at--;)y[D++]=J}}var k=y.subarray(0,P),ut=y.subarray(P);_=Lc(k),m=Lc(ut),p=Ti(k,_,1),x=Ti(ut,m,1)}else Nn(1);else{var A=Gc(f)+4,M=i[A-4]|i[A-3]<<8,O=A+M;if(O>s){h&&Nn(0);break}a&&c(l+M),e.set(i.subarray(A,O),l),t.b=l+=M,t.p=f=O*8,t.f=u;continue}if(f>d){h&&Nn(0);break}}a&&c(l+131072);for(var Pt=(1<<_)-1,Bt=(1<<m)-1,Xt=f;;Xt=f){var J=p[Dc(i,f)&Pt],lt=J>>4;if(f+=J&15,f>d){h&&Nn(0);break}if(J||Nn(2),lt<256)e[l++]=lt;else if(lt==256){Xt=f,p=null;break}else{var X=lt-254;if(lt>264){var D=lt-257,Q=ga[D];X=mi(i,f,(1<<Q)-1)+Wu[D],f+=Q}var U=x[Dc(i,f)&Bt],I=U>>4;U||Nn(3),f+=U&15;var ut=U1[I];if(I>3){var Q=xa[I];ut+=Dc(i,f)&(1<<Q)-1,f+=Q}if(f>d){h&&Nn(0);break}a&&c(l+131072);var B=l+X;if(l<ut){var H=r-ut,K=Math.min(ut,B);for(H+l<0&&Nn(3);l<K;++l)e[l]=n[H+l]}for(;l<B;++l)e[l]=e[l-ut]}}t.l=p,t.p=Xt,t.b=l,t.f=u,p&&(u=1,t.m=_,t.d=x,t.n=m)}while(!u);return l!=e.length&&o?Wr(e,0,l):e.subarray(0,l)},qi=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},Vr=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},Uc=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var s=e.length,r=e.slice();if(!s)return{t:Yu,l:0};if(s==1){var o=new an(e[0].s+1);return o[e[0].s]=1,{t:o,l:1}}e.sort(function(O,P){return O.f-P.f}),e.push({s:-1,f:25001});var a=e[0],h=e[1],c=0,u=1,f=2;for(e[0]={s:-1,f:a.f+h.f,l:a,r:h};u!=s-1;)a=e[e[c].f<e[f].f?c++:f++],h=e[c!=u&&e[c].f<e[f].f?c++:f++],e[u++]={s:-1,f:a.f+h.f,l:a,r:h};for(var l=r[0].s,n=1;n<s;++n)r[n].s>l&&(l=r[n].s);var p=new jn(l+1),x=Bc(e[u-1],p,0);if(x>t){var n=0,_=0,m=x-t,d=1<<m;for(r.sort(function(P,L){return p[L.s]-p[P.s]||P.f-L.f});n<s;++n){var w=r[n].s;if(p[w]>t)_+=d-(1<<x-p[w]),p[w]=t;else break}for(_>>=m;_>0;){var A=r[n].s;p[A]<t?_-=1<<t-p[A]++-1:++n}for(;n>=0&&_;--n){var M=r[n].s;p[M]==t&&(--p[M],++_)}x=t}return{t:new an(p),l:x}},Bc=function(i,t,e){return i.s==-1?Math.max(Bc(i.l,t,e+1),Bc(i.r,t,e+1)):t[i.s]=e},zu=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new jn(++t),n=0,s=i[0],r=1,o=function(h){e[n++]=h},a=1;a<=t;++a)if(i[a]==s&&a!=t)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=i[a]}return{c:e.subarray(0,n),n:t}},Hr=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},qu=function(i,t,e){var n=e.length,s=Gc(t+2);i[s]=n&255,i[s+1]=n>>8,i[s+2]=i[s]^255,i[s+3]=i[s+1]^255;for(var r=0;r<n;++r)i[s+r+4]=e[r];return(s+4+n)*8},Bu=function(i,t,e,n,s,r,o,a,h,c,u){qi(t,u++,e),++s[256];for(var f=Uc(s,15),l=f.t,p=f.l,x=Uc(r,15),_=x.t,m=x.l,d=zu(l),w=d.c,A=d.n,M=zu(_),O=M.c,P=M.n,L=new jn(19),F=0;F<w.length;++F)++L[w[F]&31];for(var F=0;F<O.length;++F)++L[O[F]&31];for(var y=Uc(L,7),b=y.t,D=y.l,q=19;q>4&&!b[Fc[q-1]];--q);var $=c+5<<3,Z=Hr(s,ls)+Hr(r,Gr)+o,ot=Hr(s,l)+Hr(r,_)+o+14+3*q+Hr(L,b)+2*L[16]+3*L[17]+7*L[18];if(h>=0&&$<=Z&&$<=ot)return qu(t,u,i.subarray(h,h+c));var J,at,k,ut;if(qi(t,u,1+(ot<Z)),u+=2,ot<Z){J=Ti(l,p,0),at=l,k=Ti(_,m,0),ut=_;var Pt=Ti(b,D,0);qi(t,u,A-257),qi(t,u+5,P-1),qi(t,u+10,q-4),u+=14;for(var F=0;F<q;++F)qi(t,u+3*F,b[Fc[F]]);u+=3*q;for(var Bt=[w,O],Xt=0;Xt<2;++Xt)for(var lt=Bt[Xt],F=0;F<lt.length;++F){var X=lt[F]&31;qi(t,u,Pt[X]),u+=b[X],X>15&&(qi(t,u,lt[F]>>5&127),u+=lt[F]>>12)}}else J=N1,at=ls,k=O1,ut=Gr;for(var F=0;F<a;++F){var Q=n[F];if(Q>255){var X=Q>>18&31;Vr(t,u,J[X+257]),u+=at[X+257],X>7&&(qi(t,u,Q>>23&31),u+=ga[X]);var U=Q&31;Vr(t,u,k[U]),u+=ut[U],U>3&&(Vr(t,u,Q>>5&8191),u+=xa[U])}else Vr(t,u,J[Q]),u+=at[Q]}return Vr(t,u,J[256]),u+at[256]},V1=new Hc([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Yu=new an(0),H1=function(i,t,e,n,s,r){var o=r.z||i.length,a=new an(n+o+5*(1+Math.ceil(o/7e3))+s),h=a.subarray(n,a.length-s),c=r.l,u=(r.r||0)&7;if(t){u&&(h[0]=r.r>>3);for(var f=V1[t-1],l=f>>13,p=f&8191,x=(1<<e)-1,_=r.p||new jn(32768),m=r.h||new jn(x+1),d=Math.ceil(e/3),w=2*d,A=function(C){return(i[C]^i[C+1]<<d^i[C+2]<<w)&x},M=new Hc(25e3),O=new jn(288),P=new jn(32),L=0,F=0,y=r.i||0,b=0,D=r.w||0,q=0;y+2<o;++y){var $=A(y),Z=y&32767,ot=m[$];if(_[Z]=ot,m[$]=Z,D<=y){var J=o-y;if((L>7e3||b>24576)&&(J>423||!c)){u=Bu(i,h,0,M,O,P,F,b,q,y-q,u),b=L=F=0,q=y;for(var at=0;at<286;++at)O[at]=0;for(var at=0;at<30;++at)P[at]=0}var k=2,ut=0,Pt=p,Bt=Z-ot&32767;if(J>2&&$==A(y-Bt))for(var Xt=Math.min(l,J)-1,lt=Math.min(32767,y),X=Math.min(258,J);Bt<=lt&&--Pt&&Z!=ot;){if(i[y+k]==i[y+k-Bt]){for(var Q=0;Q<X&&i[y+Q]==i[y+Q-Bt];++Q);if(Q>k){if(k=Q,ut=Bt,Q>Xt)break;for(var U=Math.min(Bt,Q-2),I=0,at=0;at<U;++at){var B=y-Bt+at&32767,H=_[B],K=B-H&32767;K>I&&(I=K,ot=B)}}}Z=ot,ot=_[Z],Bt+=Z-ot&32767}if(ut){M[b++]=268435456|Oc[k]<<18|Ou[ut];var tt=Oc[k]&31,nt=Ou[ut]&31;F+=ga[tt]+xa[nt],++O[257+tt],++P[nt],D=y+k,++L}else M[b++]=i[y],++O[i[y]]}}for(y=Math.max(y,D);y<o;++y)M[b++]=i[y],++O[i[y]];u=Bu(i,h,c,M,O,P,F,b,q,y-q,u),c||(r.r=u&7|h[u/8|0]<<3,u-=7,r.h=m,r.p=_,r.i=y,r.w=D)}else{for(var y=r.w||0;y<o+c;y+=65535){var gt=y+65535;gt>=o&&(h[u/8|0]=c,gt=o),u=qu(h,u+1,i.subarray(y,gt))}r.i=o}return Wr(a,0,n+Gc(u)+s)},G1=function(){for(var i=new Int32Array(256),t=0;t<256;++t){for(var e=t,n=9;--n;)e=(e&1&&-306674912)^e>>>1;i[t]=e}return i}(),W1=function(){var i=-1;return{p:function(t){for(var e=i,n=0;n<t.length;++n)e=G1[e&255^t[n]]^e>>>8;i=e},d:function(){return~i}}};var X1=function(i,t,e,n,s){if(!s&&(s={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),o=new an(r.length+i.length);o.set(r),o.set(i,r.length),i=o,s.w=r.length}return H1(i,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,s)},$u=function(i,t){var e={};for(var n in i)e[n]=i[n];for(var n in t)e[n]=t[n];return e};var Ai=function(i,t){return i[t]|i[t+1]<<8},gi=function(i,t){return(i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24)>>>0},Nc=function(i,t){return gi(i,t)+gi(i,t+4)*4294967296},wn=function(i,t,e){for(;e;++t)i[t]=e,e>>>=8};function q1(i,t){return X1(i,t||{},0,0)}function Y1(i,t){return k1(i,{i:2},t&&t.out,t&&t.dictionary)}var Zu=function(i,t,e,n){for(var s in i){var r=i[s],o=t+s,a=n;Array.isArray(r)&&(a=$u(n,r[1]),r=r[0]),r instanceof an?e[o]=[r,a]:(e[o+="/"]=[new an(0),a],Zu(r,o,e,n))}},ku=typeof TextEncoder<"u"&&new TextEncoder,kc=typeof TextDecoder<"u"&&new TextDecoder,$1=0;try{kc.decode(Yu,{stream:!0}),$1=1}catch{}var Z1=function(i){for(var t="",e=0;;){var n=i[e++],s=(n>127)+(n>223)+(n>239);if(e+s>i.length)return{s:t,r:Wr(i,e-1)};s?s==3?(n=((n&15)<<18|(i[e++]&63)<<12|(i[e++]&63)<<6|i[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):s&1?t+=String.fromCharCode((n&31)<<6|i[e++]&63):t+=String.fromCharCode((n&15)<<12|(i[e++]&63)<<6|i[e++]&63):t+=String.fromCharCode(n)}};function mr(i,t){if(t){for(var e=new an(i.length),n=0;n<i.length;++n)e[n]=i.charCodeAt(n);return e}if(ku)return ku.encode(i);for(var s=i.length,r=new an(i.length+(i.length>>1)),o=0,a=function(u){r[o++]=u},n=0;n<s;++n){if(o+5>r.length){var h=new an(o+8+(s-n<<1));h.set(r),r=h}var c=i.charCodeAt(n);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|i.charCodeAt(++n)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return Wr(r,0,o)}function j1(i,t){if(t){for(var e="",n=0;n<i.length;n+=16384)e+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return e}else{if(kc)return kc.decode(i);var s=Z1(i),r=s.s,e=s.r;return e.length&&Nn(8),r}}var J1=function(i,t){return t+30+Ai(i,t+26)+Ai(i,t+28)},K1=function(i,t,e){var n=Ai(i,t+28),s=j1(i.subarray(t+46,t+46+n),!(Ai(i,t+8)&2048)),r=t+46+n,o=gi(i,t+20),a=e&&o==4294967295?Q1(i,r):[o,gi(i,t+24),gi(i,t+42)],h=a[0],c=a[1],u=a[2];return[Ai(i,t+10),h,c,s,r+Ai(i,t+30)+Ai(i,t+32),u]},Q1=function(i,t){for(;Ai(i,t)!=1;t+=4+Ai(i,t+2));return[Nc(i,t+12),Nc(i,t+4),Nc(i,t+20)]},Vc=function(i){var t=0;if(i)for(var e in i){var n=i[e].length;n>65535&&Nn(9),t+=n+4}return t},Vu=function(i,t,e,n,s,r,o,a){var h=n.length,c=e.extra,u=a&&a.length,f=Vc(c);wn(i,t,o!=null?33639248:67324752),t+=4,o!=null&&(i[t++]=20,i[t++]=e.os),i[t]=20,t+=2,i[t++]=e.flag<<1|(r<0&&8),i[t++]=s&&8,i[t++]=e.compression&255,i[t++]=e.compression>>8;var l=new Date(e.mtime==null?Date.now():e.mtime),p=l.getFullYear()-1980;if((p<0||p>119)&&Nn(10),wn(i,t,p<<25|l.getMonth()+1<<21|l.getDate()<<16|l.getHours()<<11|l.getMinutes()<<5|l.getSeconds()>>1),t+=4,r!=-1&&(wn(i,t,e.crc),wn(i,t+4,r<0?-r-2:r),wn(i,t+8,e.size)),wn(i,t+12,h),wn(i,t+14,f),t+=16,o!=null&&(wn(i,t,u),wn(i,t+6,e.attrs),wn(i,t+10,o),t+=14),i.set(n,t),t+=h,f)for(var x in c){var _=c[x],m=_.length;wn(i,t,+x),wn(i,t+2,m),i.set(_,t+4),t+=4+m}return u&&(i.set(a,t),t+=u),t},tx=function(i,t,e,n,s){wn(i,t,101010256),wn(i,t+8,e),wn(i,t+10,e),wn(i,t+12,n),wn(i,t+16,s)};function Wc(i,t){t||(t={});var e={},n=[];Zu(i,"",e,t);var s=0,r=0;for(var o in e){var a=e[o],h=a[0],c=a[1],u=c.level==0?0:8,f=mr(o),l=f.length,p=c.comment,x=p&&mr(p),_=x&&x.length,m=Vc(c.extra);l>65535&&Nn(11);var d=u?q1(h,c):h,w=d.length,A=W1();A.p(h),n.push($u(c,{size:h.length,crc:A.d(),c:d,f,m:x,u:l!=o.length||x&&p.length!=_,o:s,compression:u})),s+=30+l+m+w,r+=76+2*(l+m)+(_||0)+w}for(var M=new an(r+22),O=s,P=r-s,L=0;L<n.length;++L){var f=n[L];Vu(M,f.o,f,f.f,f.u,f.c.length);var F=30+f.f.length+Vc(f.extra);M.set(f.c,f.o+F),Vu(M,s,f,f.f,f.u,f.c.length,f.o,f.m),s+=16+F+(f.m?f.m.length:0)}return tx(M,s,n.length,P,O),M}function ju(i,t){for(var e={},n=i.length-22;gi(i,n)!=101010256;--n)(!n||i.length-n>65558)&&Nn(13);var s=Ai(i,n+8);if(!s)return{};var r=gi(i,n+16),o=r==4294967295||s==65535;if(o){var a=gi(i,n-12);o=gi(i,a)==101075792,o&&(s=gi(i,a+32),r=gi(i,a+48))}for(var h=t&&t.filter,c=0;c<s;++c){var u=K1(i,r,o),f=u[0],l=u[1],p=u[2],x=u[3],_=u[4],m=u[5],d=J1(i,m);r=_,(!h||h({name:x,size:l,originalSize:p,compression:f}))&&(f?f==8?e[x]=Y1(i.subarray(d,d+l),{out:new an(p)}):Nn(14,"unknown compression type "+f):e[x]=Wr(i,d,d+l))}return e}var Xc=_n,_a=class extends Zn{constructor(t){super(t),this.availableExtensions=[]}load(t,e,n,s){let r=this,o=new as(r.manager);o.setPath(r.path),o.setResponseType("arraybuffer"),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(h){s?s(h):console.error(h),r.manager.itemError(t)}},n,s)}parse(t){let e=this,n=new ea(this.manager);function s(U){let I=null,B=null,H,K,tt=[],nt=[],gt,C={},Ct={},Rt={},_t=new TextDecoder;try{I=ju(new Uint8Array(U))}catch(T){if(T instanceof ReferenceError)return console.error("THREE.3MFLoader: fflate missing and file is compressed."),null}for(B in I)B.match(/\_rels\/.rels$/)?H=B:B.match(/3D\/_rels\/.*\.model\.rels$/)?K=B:B.match(/^3D\/.*\.model$/)?tt.push(B):B.match(/^3D\/Textures?\/.*/)&&nt.push(B);if(H===void 0)throw new Error("THREE.ThreeMFLoader: Cannot find relationship file `rels` in 3MF archive.");let kt=I[H],Zt=_t.decode(kt),Dt=r(Zt);if(K){let T=I[K],v=_t.decode(T);gt=r(v)}for(let T=0;T<tt.length;T++){let v=tt[T],Y=I[v],xt=_t.decode(Y),Mt=new DOMParser().parseFromString(xt,"application/xml");Mt.documentElement.nodeName.toLowerCase()!=="model"&&console.error("THREE.3MFLoader: Error loading 3MF - no 3MF document found: ",v);let yt=Mt.querySelector("model"),te={};for(let Wt=0;Wt<yt.attributes.length;Wt++){let Ce=yt.attributes[Wt];Ce.name.match(/^xmlns:(.+)$/)&&(te[Ce.value]=RegExp.$1)}let Gt=P(yt);Gt.xml=yt,0<Object.keys(te).length&&(Gt.extensions=te),C[v]=Gt}for(let T=0;T<nt.length;T++){let v=nt[T];Rt[v]=I[v].buffer}return{rels:Dt,modelRels:gt,model:C,printTicket:Ct,texture:Rt}}function r(U){let I=[],H=new DOMParser().parseFromString(U,"application/xml").querySelectorAll("Relationship");for(let K=0;K<H.length;K++){let tt=H[K],nt={target:tt.getAttribute("Target"),id:tt.getAttribute("Id"),type:tt.getAttribute("Type")};I.push(nt)}return I}function o(U){let I={};for(let B=0;B<U.length;B++){let H=U[B],K=H.getAttribute("name");0<=["Title","Designer","Description","Copyright","LicenseTerms","Rating","CreationDate","ModificationDate"].indexOf(K)&&(I[K]=H.textContent)}return I}function a(U){let I={id:U.getAttribute("id"),basematerials:[]},B=U.querySelectorAll("base");for(let H=0;H<B.length;H++){let K=B[H],tt=x(K);tt.index=H,I.basematerials.push(tt)}return I}function h(U){return{id:U.getAttribute("id"),path:U.getAttribute("path"),contenttype:U.getAttribute("contenttype"),tilestyleu:U.getAttribute("tilestyleu"),tilestylev:U.getAttribute("tilestylev"),filter:U.getAttribute("filter")}}function c(U){let I={id:U.getAttribute("id"),texid:U.getAttribute("texid"),displaypropertiesid:U.getAttribute("displaypropertiesid")},B=U.querySelectorAll("tex2coord"),H=[];for(let K=0;K<B.length;K++){let tt=B[K],nt=tt.getAttribute("u"),gt=tt.getAttribute("v");H.push(parseFloat(nt),parseFloat(gt))}return I.uvs=new Float32Array(H),I}function u(U){let I={id:U.getAttribute("id"),displaypropertiesid:U.getAttribute("displaypropertiesid")},B=U.querySelectorAll("color"),H=[],K=new ue;for(let tt=0;tt<B.length;tt++){let gt=B[tt].getAttribute("color");K.setStyle(gt.substring(0,7),Xc),H.push(K.r,K.g,K.b)}return I.colors=new Float32Array(H),I}function f(U){let I=U.children,B={};for(let H=0;H<I.length;H++){let K={type:I[H].nodeName.substring(2)};for(let tt=0;tt<I[H].attributes.length;tt++){let nt=I[H].attributes[tt];nt.specified&&(K[nt.name]=nt.value)}B[I[H].getAttribute("identifier")]=K}return B}function l(U){let I={id:U.getAttribute("id"),displayname:U.getAttribute("displayname")},B=U.children,H={};for(let K=0;K<B.length;K++){let tt=B[K];if(tt.nodeName==="i:in"||tt.nodeName==="i:out")H[tt.nodeName==="i:in"?"inputs":"outputs"]=f(tt);else{let nt=tt.children,gt={op:tt.nodeName.substring(2),identifier:tt.getAttribute("identifier")};for(let C=0;C<nt.length;C++)gt[nt[C].nodeName.substring(2)]=f(nt[C]);H[gt.identifier]=gt}}return I.operations=H,I}function p(U){let I={id:U.getAttribute("id")},B=U.querySelectorAll("pbmetallic"),H=[];for(let K=0;K<B.length;K++){let tt=B[K];H.push({name:tt.getAttribute("name"),metallicness:parseFloat(tt.getAttribute("metallicness")),roughness:parseFloat(tt.getAttribute("roughness"))})}return I.data=H,I}function x(U){let I={};return I.name=U.getAttribute("name"),I.displaycolor=U.getAttribute("displaycolor"),I.displaypropertiesid=U.getAttribute("displaypropertiesid"),I}function _(U){let I={},B=[],H=U.querySelectorAll("vertices vertex");for(let gt=0;gt<H.length;gt++){let C=H[gt],Ct=C.getAttribute("x"),Rt=C.getAttribute("y"),_t=C.getAttribute("z");B.push(parseFloat(Ct),parseFloat(Rt),parseFloat(_t))}I.vertices=new Float32Array(B);let K=[],tt=[],nt=U.querySelectorAll("triangles triangle");for(let gt=0;gt<nt.length;gt++){let C=nt[gt],Ct=C.getAttribute("v1"),Rt=C.getAttribute("v2"),_t=C.getAttribute("v3"),kt=C.getAttribute("p1"),Zt=C.getAttribute("p2"),Dt=C.getAttribute("p3"),T=C.getAttribute("pid"),v={};v.v1=parseInt(Ct,10),v.v2=parseInt(Rt,10),v.v3=parseInt(_t,10),tt.push(v.v1,v.v2,v.v3),kt&&(v.p1=parseInt(kt,10)),Zt&&(v.p2=parseInt(Zt,10)),Dt&&(v.p3=parseInt(Dt,10)),T&&(v.pid=T),0<Object.keys(v).length&&K.push(v)}return I.triangleProperties=K,I.triangles=new Uint32Array(tt),I}function m(U){let I=[],B=U.querySelectorAll("component");for(let H=0;H<B.length;H++){let K=B[H],tt=d(K);I.push(tt)}return I}function d(U){let I={};I.objectId=U.getAttribute("objectid");let B=U.getAttribute("transform");return B&&(I.transform=w(B)),I}function w(U){let I=[];U.split(" ").forEach(function(H){I.push(parseFloat(H))});let B=new Qe;return B.set(I[0],I[3],I[6],I[9],I[1],I[4],I[7],I[10],I[2],I[5],I[8],I[11],0,0,0,1),B}function A(U){let I={type:U.getAttribute("type")},B=U.getAttribute("id");B&&(I.id=B);let H=U.getAttribute("pid");H&&(I.pid=H);let K=U.getAttribute("pindex");K&&(I.pindex=K);let tt=U.getAttribute("thumbnail");tt&&(I.thumbnail=tt);let nt=U.getAttribute("partnumber");nt&&(I.partnumber=nt);let gt=U.getAttribute("name");gt&&(I.name=gt);let C=U.querySelector("mesh");C&&(I.mesh=_(C));let Ct=U.querySelector("components");return Ct&&(I.components=m(Ct)),I}function M(U){let I={};I.basematerials={};let B=U.querySelectorAll("basematerials");for(let Ct=0;Ct<B.length;Ct++){let Rt=B[Ct],_t=a(Rt);I.basematerials[_t.id]=_t}I.texture2d={};let H=U.querySelectorAll("texture2d");for(let Ct=0;Ct<H.length;Ct++){let Rt=H[Ct],_t=h(Rt);I.texture2d[_t.id]=_t}I.colorgroup={};let K=U.querySelectorAll("colorgroup");for(let Ct=0;Ct<K.length;Ct++){let Rt=K[Ct],_t=u(Rt);I.colorgroup[_t.id]=_t}let tt=U.querySelectorAll("implicitfunction");tt.length>0&&(I.implicitfunction={});for(let Ct=0;Ct<tt.length;Ct++){let Rt=tt[Ct],_t=l(Rt);I.implicitfunction[_t.id]=_t}I.pbmetallicdisplayproperties={};let nt=U.querySelectorAll("pbmetallicdisplayproperties");for(let Ct=0;Ct<nt.length;Ct++){let Rt=nt[Ct],_t=p(Rt);I.pbmetallicdisplayproperties[_t.id]=_t}I.texture2dgroup={};let gt=U.querySelectorAll("texture2dgroup");for(let Ct=0;Ct<gt.length;Ct++){let Rt=gt[Ct],_t=c(Rt);I.texture2dgroup[_t.id]=_t}I.object={};let C=U.querySelectorAll("object");for(let Ct=0;Ct<C.length;Ct++){let Rt=C[Ct],_t=A(Rt);I.object[_t.id]=_t}return I}function O(U){let I=[],B=U.querySelectorAll("item");for(let H=0;H<B.length;H++){let K=B[H],tt={objectId:K.getAttribute("objectid")},nt=K.getAttribute("transform");nt&&(tt.transform=w(nt)),I.push(tt)}return I}function P(U){let I={unit:U.getAttribute("unit")||"millimeter"},B=U.querySelectorAll("metadata");B&&(I.metadata=o(B));let H=U.querySelector("resources");H&&(I.resources=M(H));let K=U.querySelector("build");return K&&(I.build=O(K)),I}function L(U,I,B,H){let K=U.texid,nt=B.resources.texture2d[K];if(nt){let gt=H[nt.path],C=nt.contenttype,Ct=new Blob([gt],{type:C}),Rt=URL.createObjectURL(Ct),_t=n.load(Rt,function(){URL.revokeObjectURL(Rt)});switch(_t.colorSpace=Xc,nt.tilestyleu){case"wrap":_t.wrapS=ss;break;case"mirror":_t.wrapS=ir;break;case"none":case"clamp":_t.wrapS=bi;break;default:_t.wrapS=ss}switch(nt.tilestylev){case"wrap":_t.wrapT=ss;break;case"mirror":_t.wrapT=ir;break;case"none":case"clamp":_t.wrapT=bi;break;default:_t.wrapT=ss}switch(nt.filter){case"auto":_t.magFilter=Un,_t.minFilter=Si;break;case"linear":_t.magFilter=Un,_t.minFilter=Un,_t.generateMipmaps=!1;break;case"nearest":_t.magFilter=On,_t.minFilter=On,_t.generateMipmaps=!1;break;default:_t.magFilter=Un,_t.minFilter=Si}return _t}else return null}function F(U,I,B,H,K,tt,nt){let gt=nt.pindex,C={};for(let _t=0,kt=I.length;_t<kt;_t++){let Zt=I[_t],Dt=Zt.p1!==void 0?Zt.p1:gt;C[Dt]===void 0&&(C[Dt]=[]),C[Dt].push(Zt)}let Ct=Object.keys(C),Rt=[];for(let _t=0,kt=Ct.length;_t<kt;_t++){let Zt=Ct[_t],Dt=C[Zt],T=U.basematerials[Zt],v=at(T,H,K,tt,nt,k),Y=new Le,xt=[],Mt=B.vertices;for(let te=0,Gt=Dt.length;te<Gt;te++){let Wt=Dt[te];xt.push(Mt[Wt.v1*3+0]),xt.push(Mt[Wt.v1*3+1]),xt.push(Mt[Wt.v1*3+2]),xt.push(Mt[Wt.v2*3+0]),xt.push(Mt[Wt.v2*3+1]),xt.push(Mt[Wt.v2*3+2]),xt.push(Mt[Wt.v3*3+0]),xt.push(Mt[Wt.v3*3+1]),xt.push(Mt[Wt.v3*3+2])}Y.setAttribute("position",new Ie(xt,3));let yt=new we(Y,v);Rt.push(yt)}return Rt}function y(U,I,B,H,K,tt,nt){let gt=new Le,C=[],Ct=[],Rt=B.vertices,_t=U.uvs;for(let T=0,v=I.length;T<v;T++){let Y=I[T];C.push(Rt[Y.v1*3+0]),C.push(Rt[Y.v1*3+1]),C.push(Rt[Y.v1*3+2]),C.push(Rt[Y.v2*3+0]),C.push(Rt[Y.v2*3+1]),C.push(Rt[Y.v2*3+2]),C.push(Rt[Y.v3*3+0]),C.push(Rt[Y.v3*3+1]),C.push(Rt[Y.v3*3+2]),Ct.push(_t[Y.p1*2+0]),Ct.push(_t[Y.p1*2+1]),Ct.push(_t[Y.p2*2+0]),Ct.push(_t[Y.p2*2+1]),Ct.push(_t[Y.p3*2+0]),Ct.push(_t[Y.p3*2+1])}gt.setAttribute("position",new Ie(C,3)),gt.setAttribute("uv",new Ie(Ct,2));let kt=at(U,H,K,tt,nt,L),Zt=new Wi({map:kt,flatShading:!0});return new we(gt,Zt)}function b(U,I,B,H){let K=new Le,tt=[],nt=[],gt=B.vertices,C=U.colors;for(let _t=0,kt=I.length;_t<kt;_t++){let Zt=I[_t],Dt=Zt.v1,T=Zt.v2,v=Zt.v3;tt.push(gt[Dt*3+0]),tt.push(gt[Dt*3+1]),tt.push(gt[Dt*3+2]),tt.push(gt[T*3+0]),tt.push(gt[T*3+1]),tt.push(gt[T*3+2]),tt.push(gt[v*3+0]),tt.push(gt[v*3+1]),tt.push(gt[v*3+2]);let Y=Zt.p1!==void 0?Zt.p1:H.pindex,xt=Zt.p2!==void 0?Zt.p2:Y,Mt=Zt.p3!==void 0?Zt.p3:Y;nt.push(C[Y*3+0]),nt.push(C[Y*3+1]),nt.push(C[Y*3+2]),nt.push(C[xt*3+0]),nt.push(C[xt*3+1]),nt.push(C[xt*3+2]),nt.push(C[Mt*3+0]),nt.push(C[Mt*3+1]),nt.push(C[Mt*3+2])}K.setAttribute("position",new Ie(tt,3)),K.setAttribute("color",new Ie(nt,3));let Ct=new Wi({vertexColors:!0,flatShading:!0});return new we(K,Ct)}function D(U){let I=new Le;I.setIndex(new Je(U.triangles,1)),I.setAttribute("position",new Je(U.vertices,3));let B=new Wi({name:Zn.DEFAULT_MATERIAL_NAME,color:16777215,flatShading:!0});return new we(I,B)}function q(U,I,B,H,K,tt){let nt=Object.keys(U),gt=[];for(let C=0,Ct=nt.length;C<Ct;C++){let Rt=nt[C],_t=U[Rt];switch($(Rt,H)){case"material":let Zt=H.resources.basematerials[Rt],Dt=F(Zt,_t,I,B,H,K,tt);for(let Y=0,xt=Dt.length;Y<xt;Y++)gt.push(Dt[Y]);break;case"texture":let T=H.resources.texture2dgroup[Rt];gt.push(y(T,_t,I,B,H,K,tt));break;case"vertexColors":let v=H.resources.colorgroup[Rt];gt.push(b(v,_t,I,tt));break;case"default":gt.push(D(I));break;default:console.error("THREE.3MFLoader: Unsupported resource type.")}}if(tt.name)for(let C=0;C<gt.length;C++)gt[C].name=tt.name;return gt}function $(U,I){return I.resources.texture2dgroup[U]!==void 0?"texture":I.resources.basematerials[U]!==void 0?"material":I.resources.colorgroup[U]!==void 0?"vertexColors":U==="default"?"default":void 0}function Z(U,I){let B={},H=U.triangleProperties,K=I.pid;for(let tt=0,nt=H.length;tt<nt;tt++){let gt=H[tt],C=gt.pid!==void 0?gt.pid:K;C===void 0&&(C="default"),B[C]===void 0&&(B[C]=[]),B[C].push(gt)}return B}function ot(U,I,B,H,K){let tt=new ni,nt=Z(U,K),gt=q(nt,U,I,B,H,K);for(let C=0,Ct=gt.length;C<Ct;C++)tt.add(gt[C]);return tt}function J(U,I,B){if(!U)return;let H=[],K=Object.keys(U);for(let tt=0;tt<K.length;tt++){let nt=K[tt];for(let gt=0;gt<e.availableExtensions.length;gt++){let C=e.availableExtensions[gt];C.ns===nt&&H.push(C)}}for(let tt=0;tt<H.length;tt++){let nt=H[tt];nt.apply(B,U[nt.ns],I)}}function at(U,I,B,H,K,tt){return U.build!==void 0||(U.build=tt(U,I,B,H,K)),U.build}function k(U,I,B){let H,K=U.displaypropertiesid,tt=B.resources.pbmetallicdisplayproperties;if(K!==null&&tt[K]!==void 0){let Ct=tt[K].data[U.index];H=new Ei({flatShading:!0,roughness:Ct.roughness,metalness:Ct.metallicness})}else H=new Wi({flatShading:!0});H.name=U.name;let nt=U.displaycolor,gt=nt.substring(0,7);return H.color.setStyle(gt,Xc),nt.length===9&&(H.opacity=parseInt(nt.charAt(7)+nt.charAt(8),16)/255),H}function ut(U,I,B,H){let K=new ni;for(let tt=0;tt<U.length;tt++){let nt=U[tt],gt=I[nt.objectId];gt===void 0&&(Pt(nt.objectId,I,B,H),gt=I[nt.objectId]);let C=gt.clone(),Ct=nt.transform;Ct&&C.applyMatrix4(Ct),K.add(C)}return K}function Pt(U,I,B,H){let K=B.resources.object[U];if(K.mesh){let tt=K.mesh,nt=B.extensions,gt=B.xml;J(nt,tt,gt),I[K.id]=at(tt,I,B,H,K,ot)}else{let tt=K.components;I[K.id]=at(tt,I,B,H,K,ut)}K.name&&(I[K.id].name=K.name),B.resources.implicitfunction&&console.warn("THREE.ThreeMFLoader: Implicit Functions are implemented in data-only.",B.resources.implicitfunction)}function Bt(U){let I=U.model,B=U.modelRels,H={},K=Object.keys(I),tt={};if(B)for(let nt=0,gt=B.length;nt<gt;nt++){let C=B[nt],Ct=C.target.substring(1);U.texture[Ct]&&(tt[C.target]=U.texture[Ct])}for(let nt=0;nt<K.length;nt++){let gt=K[nt],C=I[gt],Ct=Object.keys(C.resources.object);for(let Rt=0;Rt<Ct.length;Rt++){let _t=Ct[Rt];Pt(_t,H,C,tt)}}return H}function Xt(U){for(let I=0;I<U.length;I++){let B=U[I];if(B.target.split(".").pop().toLowerCase()==="model")return B}}function lt(U,I){let B=new ni,H=Xt(I.rels),K=I.model[H.target.substring(1)].build;for(let tt=0;tt<K.length;tt++){let nt=K[tt],gt=U[nt.objectId].clone(),C=nt.transform;C&&gt.applyMatrix4(C),B.add(gt)}return B}let X=s(t),Q=Bt(X);return lt(Q,X)}addExtension(t){this.availableExtensions.push(t)}};var va=class extends lr{constructor(){super();let t=new ws;t.deleteAttribute("uv");let e=new Ei({side:vn}),n=new Ei,s=new sa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new we(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new we(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new we(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let h=new we(t,n);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let c=new we(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new we(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new we(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let l=new we(t,gr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let p=new we(t,gr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let x=new we(t,gr(17));x.position.set(14.904,12.198,-1.832),x.scale.set(.15,4.265,6.331),this.add(x);let _=new we(t,gr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new we(t,gr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let d=new we(t,gr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function gr(i){let t=new wi;return t.color.setScalar(i),t}var Ju=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Xr=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var xr=()=>new Promise(i=>setTimeout(i,0));function qc(i){let t=new Map,e=0;for(let s=0;s<i.length;s+=3)for(let r=0;r<3;r++){let o=i[s+r],a=i[s+(r+1)%3],h=o*4194304+a;t.has(h)?e++:t.set(h,1)}let n=0;for(let s of t.keys()){let r=Math.floor(s/4194304),o=s-r*4194304;t.has(o*4194304+r)||n++}return{open:n,nonman:e}}function Ku(i){let t=[1e30,1e30,1e30],e=[-1e30,-1e30,-1e30];for(let n=0;n<i.length;n+=3)for(let s=0;s<3;s++){let r=i[n+s];r<t[s]&&(t[s]=r),r>e[s]&&(e[s]=r)}return{mn:t,mx:e}}async function Qu(i,t,e,n,s){let{mn:r,mx:o}=Ku(i),a=o[0]-r[0],h=o[1]-r[1],c=o[2]-r[2],u=Math.max(e,Math.cbrt(Math.max(1,a*h*c)/n)),f=3,l=Math.ceil(a/u)+2*f,p=Math.ceil(h/u)+2*f,x=Math.ceil(c/u)+2*f,_=r[0]-f*u,m=r[1]-f*u,d=r[2]-f*u,w=u*137e-6,A=u*271e-6,M=l*x,O=new Uint32Array(M+1),P=at=>{for(let k=0;k<t.length;k+=3){let ut=3*t[k],Pt=3*t[k+1],Bt=3*t[k+2],Xt=i[ut],lt=i[ut+2],X=i[Pt],Q=i[Pt+2],U=i[Bt],I=i[Bt+2],B=(X-Xt)*(I-lt)-(Q-lt)*(U-Xt);if(Math.abs(B)<1e-14)continue;let H=Math.max(0,Math.ceil((Math.min(Xt,X,U)-_-w)/u-.5)),K=Math.min(l-1,Math.floor((Math.max(Xt,X,U)-_-w)/u-.5)),tt=Math.max(0,Math.ceil((Math.min(lt,Q,I)-d-A)/u-.5)),nt=Math.min(x-1,Math.floor((Math.max(lt,Q,I)-d-A)/u-.5)),gt=B>0?1:-1;for(let C=tt;C<=nt;C++){let Ct=d+(C+.5)*u+A;for(let Rt=H;Rt<=K;Rt++){let _t=_+(Rt+.5)*u+w,kt=((U-X)*(Ct-Q)-(I-Q)*(_t-X))*gt,Zt=((Xt-U)*(Ct-I)-(lt-I)*(_t-U))*gt,Dt=((X-Xt)*(Ct-lt)-(Q-lt)*(_t-Xt))*gt;kt<0||Zt<0||Dt<0||at(Rt+l*C,kt,Zt,Dt,ut,Pt,Bt,B)}}}};P(at=>O[at]++),s&&(s("Volumen wird erfasst \u2026"),await xr());let L=new Uint32Array(M+1);for(let at=0;at<M;at++)L[at+1]=L[at]+O[at];let F=new Float32Array(L[M]),y=new Int8Array(L[M]),b=L.slice(0,M);P((at,k,ut,Pt,Bt,Xt,lt,X)=>{let Q=k+ut+Pt,U=(k*i[Bt+1]+ut*i[Xt+1]+Pt*i[lt+1])/Q,I=b[at]++;F[I]=U,y[I]=X>0?1:-1});let D=l*p*x,q=new Uint8Array(D),$=0,Z=0,ot=0,J=[];for(let at=0;at<x;at++){for(let k=0;k<l;k++){let ut=k+l*at,Pt=L[ut],Bt=L[ut+1],Xt=Bt-Pt;if(!Xt)continue;J.length=0;for(let Q=Pt;Q<Bt;Q++)J.push(Q);J.sort((Q,U)=>F[Q]-F[U]);let lt=0,X=0;for(let Q=0;Q<p;Q++){let U=m+(Q+.5)*u;for(;X<Xt&&F[J[X]]<U;)lt+=y[J[X]],X++;lt>0?(q[k+l*(Q+p*at)]=1,lt>1&&$++):lt<0&&Z++}for(;X<Xt;)lt+=y[J[X]],X++;lt!==0&&ot++}s&&at%64===0&&await xr()}return{ins:q,nx:l,ny:p,nz:x,ox:_,oy:m,oz:d,v:u,overlap:$,inverted:Z,openCols:ot}}function tf(i){let{ins:t,nx:e,ny:n,nz:s}=i,r=e,o=e*n,a=t.length,h=new Uint8Array(a);for(let l=1;l<s-1;l++)for(let p=1;p<n-1;p++){let x=1+e*(p+n*l);for(let _=1;_<e-1;_++,x++)t[x]&&t[x-1]&&t[x+1]&&t[x-r]&&t[x+r]&&t[x-o]&&t[x+o]&&(h[x]=1)}let c=h;for(let l=0;l<3;l++){let p=[];for(let x=1;x<s-1;x++)for(let _=1;_<n-1;_++){let m=1+e*(_+n*x);for(let d=1;d<e-1;d++,m++){if(!t[m]||c[m])continue;let w=!1;for(let A=-o;A<=o&&!w;A+=o)for(let M=-r;M<=r&&!w;M+=r)for(let O=-1;O<=1;O++)if(c[m+A+M+O]===1){w=!0;break}w&&p.push(m)}}for(let x of p)c[x]=1;if(!p.length)break}let u=new Uint8Array(a),f=0;for(let l=0;l<a;l++)t[l]&&!c[l]&&(u[l]=1,f++);return{T:u,count:f}}async function ef(i,t,e,n,s){let{nx:r,ny:o,nz:a,ox:h,oy:c,oz:u,v:f}=i,l=r,p=r*o,x=r*o*a,_=i.ins;if(t&&t.count){_=_.slice();let lt=t.T;for(let X=p;X<x-p;X++)lt[X]&&(_[X-1]=_[X+1]=_[X-l]=_[X+l]=_[X-p]=_[X+p]=1)}e&&(e("Neue H\xFClle wird berechnet \u2026"),await xr());let m=new Uint8Array(x),d=new Uint8Array(x);for(let lt=1;lt<x-1;lt++)m[lt]=_[lt-1]+_[lt]+_[lt+1];for(let lt=l;lt<x-l;lt++)d[lt]=m[lt-l]+m[lt]+m[lt+l];for(let lt=0;lt<x;lt++)m[lt]=0;for(let lt=p;lt<x-p;lt++)m[lt]=d[lt-p]+d[lt]+d[lt+p];let w=m,A=13.5,M=[],O=[],P=new Map,L=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]],F=[[0,1],[1,2],[3,2],[0,3],[4,5],[5,6],[7,6],[4,7],[0,4],[1,5],[2,6],[3,7]],y=new Float32Array(8),b=new Int32Array(12);for(let lt=0;lt<a-1;lt++){for(let X=0;X<o-1;X++)for(let Q=0;Q<r-1;Q++){let U=0;for(let H=0;H<8;H++){let K=Q+L[H][0]+r*(X+L[H][1]+o*(lt+L[H][2]));y[H]=w[K],y[H]<A&&(U|=1<<H)}let I=Ju[U];if(!I)continue;for(let H=0;H<12;H++)if(I&1<<H){let[K,tt]=F[H],nt=L[K],gt=L[tt],C=Q+nt[0],Ct=X+nt[1],Rt=lt+nt[2],_t=gt[0]-nt[0]?0:gt[1]-nt[1]?1:2,kt=((Rt*o+Ct)*r+C)*3+_t,Zt=P.get(kt);if(Zt===void 0){let Dt=(A-y[K])/(y[tt]-y[K]);Zt=M.length/3,P.set(kt,Zt),M.push(h+(C+.5+(gt[0]-nt[0])*Dt)*f,c+(Ct+.5+(gt[1]-nt[1])*Dt)*f,u+(Rt+.5+(gt[2]-nt[2])*Dt)*f)}b[H]=Zt}let B=U<<4;for(let H=0;Xr[B+H]!==-1;H+=3){let K=b[Xr[B+H]],tt=b[Xr[B+H+1]],nt=b[Xr[B+H+2]];K!==tt&&tt!==nt&&K!==nt&&O.push(K,tt,nt)}}e&&lt%32===0&&await xr()}let D=new Float32Array(M),q=new Uint32Array(O),$=0;for(let lt=0;lt<q.length;lt+=3){let X=3*q[lt],Q=3*q[lt+1],U=3*q[lt+2];$+=D[X]*(D[Q+1]*D[U+2]-D[Q+2]*D[U+1])-D[X+1]*(D[Q]*D[U+2]-D[Q+2]*D[U])+D[X+2]*(D[Q]*D[U+1]-D[Q+1]*D[U])}if($<0)for(let lt=0;lt<q.length;lt+=3){let X=q[lt+1];q[lt+1]=q[lt+2],q[lt+2]=X}e&&(e("Oberfl\xE4che wird gegl\xE4ttet \u2026"),await xr());let Z=D.length/3,ot=new Uint32Array(Z+1);for(let lt=0;lt<q.length;lt++)ot[q[lt]]+=2;let J=new Uint32Array(Z+1);for(let lt=0;lt<Z;lt++)J[lt+1]=J[lt]+ot[lt];let at=J.slice(0,Z),k=new Uint32Array(J[Z]);for(let lt=0;lt<q.length;lt+=3){let X=q[lt],Q=q[lt+1],U=q[lt+2];k[at[X]++]=Q,k[at[X]++]=U,k[at[Q]++]=X,k[at[Q]++]=U,k[at[U]++]=X,k[at[U]++]=Q}let ut=D,Pt=new Float32Array(D.length);for(let lt=0;lt<4;lt++)for(let X of[.5,-.53]){for(let Q=0;Q<Z;Q++){let U=J[Q],I=J[Q+1],B=I-U,H=0,K=0,tt=0;for(let gt=U;gt<I;gt++){let C=3*k[gt];H+=ut[C],K+=ut[C+1],tt+=ut[C+2]}let nt=3*Q;Pt[nt]=ut[nt]+X*(H/B-ut[nt]),Pt[nt+1]=ut[nt+1]+X*(K/B-ut[nt+1]),Pt[nt+2]=ut[nt+2]+X*(tt/B-ut[nt+2])}[ut,Pt]=[Pt,ut]}if(n!==void 0){let lt=n+.8*f;for(let X=1;X<ut.length;X+=3)ut[X]<lt&&(ut[X]=n)}let Bt=0,Xt=new Uint8Array(Z);if(s&&s.length){e&&(e("Gesch\xFCtzte Fl\xE4chen werden exakt \xFCbernommen \u2026"),await xr());let lt=s,X=lt.length/9,Q=2*f,U=new Map,I=(K,tt,nt)=>K+","+tt+","+nt,B=1.6*f;for(let K=0;K<X;K++){let tt=9*K,nt=1e30,gt=1e30,C=1e30,Ct=-1e30,Rt=-1e30,_t=-1e30;for(let kt=0;kt<3;kt++){let Zt=lt[tt+3*kt],Dt=lt[tt+3*kt+1],T=lt[tt+3*kt+2];nt=Math.min(nt,Zt),gt=Math.min(gt,Dt),C=Math.min(C,T),Ct=Math.max(Ct,Zt),Rt=Math.max(Rt,Dt),_t=Math.max(_t,T)}for(let kt=Math.floor((nt-B)/Q);kt<=Math.floor((Ct+B)/Q);kt++)for(let Zt=Math.floor((gt-B)/Q);Zt<=Math.floor((Rt+B)/Q);Zt++)for(let Dt=Math.floor((C-B)/Q);Dt<=Math.floor((_t+B)/Q);Dt++){let T=I(kt,Zt,Dt),v=U.get(T);v||(v=[],U.set(T,v)),v.push(K)}}let H=[0,0,0];for(let K=0;K<Z;K++){let tt=3*K,nt=ut[tt],gt=ut[tt+1],C=ut[tt+2],Ct=U.get(I(Math.floor(nt/Q),Math.floor(gt/Q),Math.floor(C/Q)));if(!Ct)continue;let Rt=B*B,_t=0,kt=0,Zt=0,Dt=!1;for(let T of Ct){nx(lt,9*T,nt,gt,C,H);let v=(H[0]-nt)**2+(H[1]-gt)**2+(H[2]-C)**2;v<Rt&&(Rt=v,_t=H[0],kt=H[1],Zt=H[2],Dt=!0)}Dt&&(ut[tt]=_t,ut[tt+1]=kt,ut[tt+2]=Zt,Xt[K]=1,Bt++)}}return{pos:ut,idx:q,snapped:Bt,snapFlag:Xt}}function Yc(i,t){let{mn:e,mx:n}=Ku(i),s=0,r=0,o=0;for(let a=0;a<t.length;a+=3){let h=3*t[a],c=3*t[a+1],u=3*t[a+2],f=i[c]-i[h],l=i[c+1]-i[h+1],p=i[c+2]-i[h+2],x=i[u]-i[h],_=i[u+1]-i[h+1],m=i[u+2]-i[h+2],d=l*m-p*_,w=p*x-f*m,A=f*_-l*x,M=Math.hypot(d,w,A);if(!M)continue;let O=M/2,P=(i[h+1]+i[c+1]+i[u+1])/3,L=w/M;s+=O,L<-.97&&P<e[1]+.3?o+=O:L<-.7071&&P>e[1]+.5&&(r+=O)}return{mn:e,mx:n,total:s,over:r,foot:o}}function nx(i,t,e,n,s,r){let o=i[t],a=i[t+1],h=i[t+2],c=i[t+3],u=i[t+4],f=i[t+5],l=i[t+6],p=i[t+7],x=i[t+8],_=c-o,m=u-a,d=f-h,w=l-o,A=p-a,M=x-h,O=e-o,P=n-a,L=s-h,F=_*O+m*P+d*L,y=w*O+A*P+M*L;if(F<=0&&y<=0){r[0]=o,r[1]=a,r[2]=h;return}let b=e-c,D=n-u,q=s-f,$=_*b+m*D+d*q,Z=w*b+A*D+M*q;if($>=0&&Z<=$){r[0]=c,r[1]=u,r[2]=f;return}let ot=F*Z-$*y;if(ot<=0&&F>=0&&$<=0){let U=F/(F-$);r[0]=o+U*_,r[1]=a+U*m,r[2]=h+U*d;return}let J=e-l,at=n-p,k=s-x,ut=_*J+m*at+d*k,Pt=w*J+A*at+M*k;if(Pt>=0&&ut<=Pt){r[0]=l,r[1]=p,r[2]=x;return}let Bt=ut*y-F*Pt;if(Bt<=0&&y>=0&&Pt<=0){let U=y/(y-Pt);r[0]=o+U*w,r[1]=a+U*A,r[2]=h+U*M;return}let Xt=$*Pt-ut*Z;if(Xt<=0&&Z-$>=0&&ut-Pt>=0){let U=(Z-$)/(Z-$+(ut-Pt));r[0]=c+U*(l-c),r[1]=u+U*(p-u),r[2]=f+U*(x-f);return}let lt=1/(Xt+Bt+ot),X=Bt*lt,Q=ot*lt;r[0]=o+_*X+w*Q,r[1]=a+m*X+A*Q,r[2]=h+d*X+M*Q}window.__od=!0;{let f=function(){let g={};return o.forEach(E=>{g[E.id]={on:!1},E.p.forEach(R=>g[E.id][R.k]=R.v)}),g},d=function(g){return()=>{g|=0,g=g+1831565813|0;let E=Math.imul(g^g>>>15,1|g);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296}},A=function(){let g=d(l.seed),E=[...Array(256).keys()];for(let R=255;R>0;R--){let N=Math.floor(g()*(R+1));[E[R],E[N]]=[E[N],E[R]]}for(let R=0;R<512;R++)_[R]=E[R&255],m[R]=_[R]%12;w={ph1:g()*6.283,ph2:g()*6.283,wd:g()*6.283,ox:g()*100,oy:g()*100,oz:g()*100}},M=function(g,E,R){let N=.3333333333333333,z=1/6,ft=(g+E+R)*N,vt=Math.floor(g+ft),ht=Math.floor(E+ft),pt=Math.floor(R+ft),it=(vt+ht+pt)*z,Nt=g-vt+it,wt=E-ht+it,bt=R-pt+it,St,et,st,dt,Lt,Tt;Nt>=wt?wt>=bt?(St=1,et=0,st=0,dt=1,Lt=1,Tt=0):Nt>=bt?(St=1,et=0,st=0,dt=1,Lt=0,Tt=1):(St=0,et=0,st=1,dt=1,Lt=0,Tt=1):wt<bt?(St=0,et=0,st=1,dt=0,Lt=1,Tt=1):Nt<bt?(St=0,et=1,st=0,dt=0,Lt=1,Tt=1):(St=0,et=1,st=0,dt=1,Lt=1,Tt=0);let Yt=Nt-St+z,Ft=wt-et+z,Ut=bt-st+z,Et=Nt-dt+2*z,zt=wt-Lt+2*z,se=bt-Tt+2*z,Qt=Nt-1+.5,$t=wt-1+.5,ie=bt-1+.5,he=vt&255,Pe=ht&255,ne=pt&255,ve=0,ce,pe;return ce=.6-Nt*Nt-wt*wt-bt*bt,ce>0&&(pe=3*m[he+_[Pe+_[ne]]],ce*=ce,ve+=ce*ce*(x[pe]*Nt+x[pe+1]*wt+x[pe+2]*bt)),ce=.6-Yt*Yt-Ft*Ft-Ut*Ut,ce>0&&(pe=3*m[he+St+_[Pe+et+_[ne+st]]],ce*=ce,ve+=ce*ce*(x[pe]*Yt+x[pe+1]*Ft+x[pe+2]*Ut)),ce=.6-Et*Et-zt*zt-se*se,ce>0&&(pe=3*m[he+dt+_[Pe+Lt+_[ne+Tt]]],ce*=ce,ve+=ce*ce*(x[pe]*Et+x[pe+1]*zt+x[pe+2]*se)),ce=.6-Qt*Qt-$t*$t-ie*ie,ce>0&&(pe=3*m[he+1+_[Pe+1+_[ne+1]]],ce*=ce,ve+=ce*ce*(x[pe]*Qt+x[pe+1]*$t+x[pe+2]*ie)),32*ve},O=function(g,E,R,N){let z=0,ft=1,vt=1,ht=0;for(let pt=0;pt<N;pt++)z+=ft*M(g*vt,E*vt,R*vt),ht+=ft,ft*=.5,vt*=2.03;return z/ht},P=function(g){let E=g.length/3,R=[1e30,1e30,1e30],N=[-1e30,-1e30,-1e30];for(let wt=0;wt<E;wt++)for(let bt=0;bt<3;bt++){let St=g[3*wt+bt];St<R[bt]&&(R[bt]=St),St>N[bt]&&(N[bt]=St)}let z=Math.hypot(N[0]-R[0],N[1]-R[1],N[2]-R[2])||1,ft=z*1e-6,vt=new Map,ht=[],pt=new Uint32Array(E),it=0;for(let wt=0;wt<E;wt++){let bt=Math.round(g[3*wt]/ft)+"_"+Math.round(g[3*wt+1]/ft)+"_"+Math.round(g[3*wt+2]/ft),St=vt.get(bt);St===void 0&&(St=it++,vt.set(bt,St),ht.push(g[3*wt],g[3*wt+1],g[3*wt+2])),pt[wt]=St}let Nt=[];for(let wt=0;wt<E;wt+=3){let bt=pt[wt],St=pt[wt+1],et=pt[wt+2];bt!==St&&St!==et&&bt!==et&&Nt.push(bt,St,et)}return{pos:new Float32Array(ht),idx:new Uint32Array(Nt)}},L=function(g,E){let R=new Float32Array(g);E=(E%4+4)%4;for(let pt=0;pt<E;pt++)for(let it=0;it<R.length;it+=3){let Nt=R[it+1],wt=R[it+2];R[it+1]=wt,R[it+2]=-Nt}let N=[1e30,1e30,1e30],z=[-1e30,-1e30,-1e30];for(let pt=0;pt<R.length;pt+=3)for(let it=0;it<3;it++){let Nt=R[pt+it];Nt<N[it]&&(N[it]=Nt),Nt>z[it]&&(z[it]=Nt)}let ft=(N[0]+z[0])/2,vt=(N[2]+z[2])/2,ht=0;for(let pt=0;pt<R.length;pt+=3){R[pt]-=ft,R[pt+1]-=N[1],R[pt+2]-=vt;let it=Math.hypot(R[pt],R[pt+2]);it>ht&&(ht=it)}return{pos:R,H:z[1]-N[1],D:Math.hypot(z[0]-N[0],z[1]-N[1],z[2]-N[2]),R:ht}},F=function(g,E,R,N){let z=Array.from(g),ft=E,vt=new Uint32Array(E.length/3).map((pt,it)=>it),ht=R*R;for(let pt=0;pt<12&&!(ft.length/3>N/4);pt++){let it=new Map,Nt=!1,wt=[],bt=[],St=(et,st)=>{let dt=z[3*et]-z[3*st],Lt=z[3*et+1]-z[3*st+1],Tt=z[3*et+2]-z[3*st+2];if(dt*dt+Lt*Lt+Tt*Tt<=ht)return-1;let Yt=et<st?et*4194304+st:st*4194304+et,Ft=it.get(Yt);return Ft===void 0&&(Ft=z.length/3,z.push((z[3*et]+z[3*st])/2,(z[3*et+1]+z[3*st+1])/2,(z[3*et+2]+z[3*st+2])/2),it.set(Yt,Ft)),Ft};for(let et=0;et<ft.length;et+=3){let st=[ft[et],ft[et+1],ft[et+2]],dt=[St(st[0],st[1]),St(st[1],st[2]),St(st[2],st[0])],Lt=(dt[0]>=0)+(dt[1]>=0)+(dt[2]>=0),Tt=vt[et/3];if(!Lt){wt.push(st[0],st[1],st[2]),bt.push(Tt);continue}if(Nt=!0,Lt===3){wt.push(st[0],dt[0],dt[2],dt[0],st[1],dt[1],dt[2],dt[1],st[2],dt[0],dt[1],dt[2]),bt.push(Tt,Tt,Tt,Tt);continue}if(Lt===1){let Qt=dt[0]>=0?0:dt[1]>=0?1:2,$t=st[Qt],ie=st[(Qt+1)%3],he=st[(Qt+2)%3];wt.push($t,dt[Qt],he,dt[Qt],ie,he),bt.push(Tt,Tt);continue}let Yt=dt[0]<0?0:dt[1]<0?1:2,Ft=st[(Yt+1)%3],Ut=st[(Yt+2)%3],Et=st[Yt],zt=dt[(Yt+1)%3],se=dt[(Yt+2)%3];wt.push(zt,Ut,se,Ft,zt,se,Ft,se,Et),bt.push(Tt,Tt,Tt)}if(ft=new Uint32Array(wt),vt=Uint32Array.from(bt),!Nt)break}return{pos:new Float32Array(z),idx:ft,par:vt}},y=function(g,E){let R=new Float32Array(g.length);for(let N=0;N<E.length;N+=3){let z=3*E[N],ft=3*E[N+1],vt=3*E[N+2],ht=g[ft]-g[z],pt=g[ft+1]-g[z+1],it=g[ft+2]-g[z+2],Nt=g[vt]-g[z],wt=g[vt+1]-g[z+1],bt=g[vt+2]-g[z+2],St=pt*bt-it*wt,et=it*Nt-ht*bt,st=ht*wt-pt*Nt;for(let dt of[z,ft,vt])R[dt]+=St,R[dt+1]+=et,R[dt+2]+=st}for(let N=0;N<R.length;N+=3){let z=Math.hypot(R[N],R[N+1],R[N+2])||1;R[N]/=z,R[N+1]/=z,R[N+2]/=z}return R},b=function(g,E){let R=new Uint32Array(g+1);for(let vt=0;vt<E.length;vt++)R[E[vt]]+=2;let N=new Uint32Array(g+1);for(let vt=0;vt<g;vt++)N[vt+1]=N[vt]+R[vt];let z=N.slice(0,g),ft=new Uint32Array(N[g]);for(let vt=0;vt<E.length;vt+=3){let ht=E[vt],pt=E[vt+1],it=E[vt+2];ft[z[ht]++]=pt,ft[z[ht]++]=it,ft[z[pt]++]=ht,ft[z[pt]++]=it,ft[z[it]++]=ht,ft[z[it]++]=pt}return{off:N,nb:ft}},q=function(g,E,R,N,z){return(R>0?D((g-R)/z):1)*(N>0?D((E-N-g)/z):1)},nt=function(){let g=$.clientWidth,E=$.clientHeight;Z.setSize(g,E,!1),k.aspect=g/E,k.updateProjectionMatrix()},C=function(g,E){ut.target.set(0,g*.5,0),k.position.set(E*1.15,g*.5+E*.6,E*1.55),k.near=E/300,k.far=E*200,k.updateProjectionMatrix(),Pt.scale.setScalar(E*80),Bt.scale.setScalar(E*100),ot.fog.near=E*3,ot.fog.far=E*45,Xt.position.set(E*1.1,E*2,E*.8),Xt.target.position.set(0,g*.4,0);let R=Xt.shadow.camera;R.left=R.bottom=-E*1.1,R.right=R.top=E*1.1,R.near=E*.1,R.far=E*6,R.updateProjectionMatrix()},_t=function(){let g=c.find(E=>E.id===l.color)||c[0];lt.color.set(g.c),lt.metalness=g.metal?1:0,lt.roughness=l.gloss?g.metal?.22:.28:g.metal?.5:.82,lt.clearcoat=l.gloss&&!g.metal?.7:0,lt.clearcoatRoughness=.15,lt.needsUpdate=!0},Y=function(g){for(let E of[1,2,5,10,20,50,100,200,500])if(g/E<=30)return E;return 1e3},xt=function(g,E){Dt={mn:g.slice(),mx:E.slice()},v++},te=function(g,E,R,N,z){return Mt.set(g,E,R).project(k),[(Mt.x*.5+.5)*N,(-Mt.y*.5+.5)*z,Mt.z]},Wt=function(){let g=$.clientWidth,E=$.clientHeight,R=[k.position.x,k.position.y,k.position.z,ut.target.y,g,E,v,Zt,Ct].map(ne=>typeof ne=="number"?ne.toFixed(2):ne).join("|");if(R===T)return;if(T=R,!Zt||Ct||!e||!Dt){kt.innerHTML="";return}let N=$.getBoundingClientRect(),z=i("#view").getBoundingClientRect(),ft=i("#bar").getBoundingClientRect(),vt=getComputedStyle(i("#view")).position==="fixed",ht=vt?z.left-N.left-40:g-44,pt=vt?ft.top-N.top-40:E-36;k.getWorldDirection(yt);let it=-yt.z,Nt=yt.x,wt=Math.hypot(it,Nt)||1;it/=wt,Nt/=wt;let bt=U.attributes.position.array,St=3*Math.max(1,Math.floor(bt.length/3/8e4)),et=1e30,st=-1e30;for(let ne=0;ne<bt.length;ne+=St){let ve=bt[ne]*it+bt[ne+2]*Nt;ve<et&&(et=ve),ve>st&&(st=ve)}let{mn:dt,mx:Lt}=Dt,Tt=(dt[0]+Lt[0])/2,Yt=(dt[1]+Lt[1])/2,Ft=(dt[2]+Lt[2])/2,Ut=Tt*it+Ft*Nt,Et=te(Tt,dt[1],Ft,g,E),zt=te(Tt,Lt[1],Ft,g,E),se=te(Tt+it*(et-Ut),Yt,Ft+Nt*(et-Ut),g,E),Qt=te(Tt+it*(st-Ut),Yt,Ft+Nt*(st-Ut),g,E),$t="",ie="#2b241d",he=Lt[1]-dt[1],Pe=st-et;if(Et[2]<1&&zt[2]<1&&he>0){let ne=(Et[1]-zt[1])/he,ve=Y(he);if($t+=`<line x1="${zt[0]}" y1="${zt[1]}" x2="${ht}" y2="${zt[1]}" class="ext"/><line x1="${Et[0]}" y1="${Et[1]}" x2="${ht}" y2="${Et[1]}" class="ext"/>`,$t+=`<line x1="${ht}" y1="${zt[1]}" x2="${ht}" y2="${Et[1]}" class="ax"/>`,ve*ne>=4)for(let pe=0;pe*ve<=he+1e-6;pe++){let Oe=Et[1]-pe*ve*ne,Xe=pe%5===0;$t+=`<line x1="${ht}" y1="${Oe}" x2="${ht-(Xe?12:6)}" y2="${Oe}" class="tk"/>`,Xe&&pe&&ve*ne*5>=26&&($t+=`<text x="${ht-15}" y="${Oe+4}" text-anchor="end" class="nm">${pe*ve}</text>`)}$t+=`<line x1="${ht-14}" y1="${zt[1]}" x2="${ht+6}" y2="${zt[1]}" class="ax"/><line x1="${ht-14}" y1="${Et[1]}" x2="${ht+6}" y2="${Et[1]}" class="ax"/>`;let ce=(zt[1]+Et[1])/2;$t+=`<text x="${ht+19}" y="${ce}" transform="rotate(-90 ${ht+19} ${ce})" text-anchor="middle" class="tt">H\xF6he ${Gt(he)}</text>`}if(se[2]<1&&Qt[2]<1&&Pe>0){let ne=Math.min(se[0],Qt[0]),ve=Math.max(se[0],Qt[0]),ce=(ve-ne)/Pe,pe=Y(Pe);if($t+=`<line x1="${ne}" y1="${Math.min(Et[1],pt)}" x2="${ne}" y2="${pt}" class="ext"/><line x1="${ve}" y1="${Math.min(Et[1],pt)}" x2="${ve}" y2="${pt}" class="ext"/>`,$t+=`<line x1="${ne}" y1="${pt}" x2="${ve}" y2="${pt}" class="ax"/>`,pe*ce>=4)for(let Oe=0;Oe*pe<=Pe+1e-6;Oe++){let Xe=ne+Oe*pe*ce,rn=Oe%5===0;$t+=`<line x1="${Xe}" y1="${pt}" x2="${Xe}" y2="${pt-(rn?12:6)}" class="tk"/>`,rn&&Oe&&pe*ce*5>=30&&($t+=`<text x="${Xe}" y="${pt-16}" text-anchor="middle" class="nm">${Oe*pe}</text>`)}$t+=`<line x1="${ne}" y1="${pt-14}" x2="${ne}" y2="${pt+6}" class="ax"/><line x1="${ve}" y1="${pt-14}" x2="${ve}" y2="${pt+6}" class="ax"/>`,$t+=`<text x="${(ne+ve)/2}" y="${pt+22}" text-anchor="middle" class="tt">Breite ${Gt(Pe)}</text>`}kt.setAttribute("viewBox",`0 0 ${g} ${E}`),kt.innerHTML=$t},xe=function(){if(!e)return;let g=Math.max(e.R*1.35,5);Ot.scale.setScalar(g),ee.scale.setScalar(g),Ot.position.y=Math.min(l.zb,e.H*.45),ee.position.y=e.H-Math.min(l.zt,e.H*.45),Ot.visible=l.zb>0,ee.visible=l.zt>0,clearTimeout(fe),fe=setTimeout(()=>{Ot.visible=ee.visible=!1},1800)},mt=function(){return l.prot.cyl&&It},At=function(){let g=It.H,E=l.prot.depth;return l.prot.from===0?[g-E,g+5]:[-5,E]},qt=function(){if(!e)return null;let g=_e&&_e.some(bt=>bt),E=mt();if(!g&&!E)return null;let R=[G,e.id,l.prot.trans,l.prot.cyl,l.prot.dia,l.prot.depth,l.prot.from].join("|");if(Ht.k===R)return Ht.w;let N=e.pos,z=e.idx,ft=N.length/3,vt=new Uint8Array(ft);if(g)for(let bt=0;bt<z.length;bt+=3)_e[e.par[bt/3]]&&(vt[z[bt]]=vt[z[bt+1]]=vt[z[bt+2]]=1);if(E){let bt=(l.prot.dia/2+.05)**2,[St,et]=At();for(let st=0;st<ft;st++){let dt=N[3*st+1];dt>=St&&dt<=et&&N[3*st]**2+N[3*st+2]**2<=bt&&(vt[st]=1)}}let ht=Math.max(.3,l.prot.trans),pt=ht,it=new Map,Nt=(bt,St,et)=>bt+","+St+","+et,wt=new Float32Array(ft);for(let bt=0;bt<ft;bt++)if(vt[bt]){let St=Nt(Math.floor(N[3*bt]/pt),Math.floor(N[3*bt+1]/pt),Math.floor(N[3*bt+2]/pt));(it.get(St)||it.set(St,[]).get(St)).push(bt)}for(let bt=0;bt<ft;bt++){if(vt[bt]){wt[bt]=0;continue}let St=Math.floor(N[3*bt]/pt),et=Math.floor(N[3*bt+1]/pt),st=Math.floor(N[3*bt+2]/pt),dt=ht*ht;for(let Lt=-1;Lt<=1;Lt++)for(let Tt=-1;Tt<=1;Tt++)for(let Yt=-1;Yt<=1;Yt++){let Ft=it.get(Nt(St+Lt,et+Tt,st+Yt));if(Ft)for(let Ut of Ft){let Et=(N[3*bt]-N[3*Ut])**2+(N[3*bt+1]-N[3*Ut+1])**2+(N[3*bt+2]-N[3*Ut+2])**2;Et<dt&&(dt=Et)}}wt[bt]=D(Math.sqrt(dt)/ht)}return Ht.k=R,Ht.w=wt,Ht.pv=vt,wt},Kt=function(g){e={pos:g.pos,idx:g.idx,par:g.par,nrm:g.nrm||y(g.pos,g.idx),adj:null,H:g.H,D:g.D,R:g.R,id:Math.random()},Ht.k="",n.key="",be.k1="",be.k2="",U.dispose(),U=new Le,U.setAttribute("position",new Je(new Float32Array(g.pos),3)),U.setIndex(new Je(g.idx,1)),e.cr=Ci(g.pos,g.idx,Math.cos(35*Math.PI/180)),B.dispose(),B=new Le;let E=e.cr.src.length;B.setAttribute("position",new Je(new Float32Array(E*3),3)),B.setAttribute("normal",new Je(new Float32Array(E*3),3)),B.setAttribute("color",new Je(new Float32Array(E*3).fill(1),3)),B.setIndex(new Je(e.cr.corner,1)),H.geometry=B},Me=function(g,E,R,N,z,ft,vt){let ht=Array.from(g),pt=E,it=R,Nt=ft*ft,wt=z,bt=new Map,St=(st,dt,Lt)=>st+","+dt+","+Lt;N.forEach(st=>{let dt=St(Math.floor(st.x/wt),Math.floor(st.y/wt),Math.floor(st.z/wt));(bt.get(dt)||bt.set(dt,[]).get(dt)).push(st)});let et=(st,dt,Lt)=>{let Tt=Math.floor(st/wt),Yt=Math.floor(dt/wt),Ft=Math.floor(Lt/wt);for(let Ut=-1;Ut<=1;Ut++)for(let Et=-1;Et<=1;Et++)for(let zt=-1;zt<=1;zt++){let se=bt.get(St(Tt+Ut,Yt+Et,Ft+zt));if(se){for(let Qt of se)if((Qt.x-st)**2+(Qt.y-dt)**2+(Qt.z-Lt)**2<z*z)return!0}}return!1};for(let st=0;st<10&&!(pt.length/3>vt/2);st++){let dt=new Map,Lt=!1,Tt=[],Yt=[],Ft=(Ut,Et)=>{let zt=ht[3*Ut]-ht[3*Et],se=ht[3*Ut+1]-ht[3*Et+1],Qt=ht[3*Ut+2]-ht[3*Et+2];if(zt*zt+se*se+Qt*Qt<=Nt)return-1;let $t=Ut<Et?Ut*4194304+Et:Et*4194304+Ut,ie=dt.get($t);if(ie!==void 0)return ie;let he=(ht[3*Ut]+ht[3*Et])/2,Pe=(ht[3*Ut+1]+ht[3*Et+1])/2,ne=(ht[3*Ut+2]+ht[3*Et+2])/2;return!et(he,Pe,ne)&&!et(ht[3*Ut],ht[3*Ut+1],ht[3*Ut+2])&&!et(ht[3*Et],ht[3*Et+1],ht[3*Et+2])?(dt.set($t,-1),-1):(ie=ht.length/3,ht.push(he,Pe,ne),dt.set($t,ie),ie)};for(let Ut=0;Ut<pt.length;Ut+=3){let Et=[pt[Ut],pt[Ut+1],pt[Ut+2]],zt=[Ft(Et[0],Et[1]),Ft(Et[1],Et[2]),Ft(Et[2],Et[0])],se=(zt[0]>=0)+(zt[1]>=0)+(zt[2]>=0),Qt=it[Ut/3];if(!se){Tt.push(Et[0],Et[1],Et[2]),Yt.push(Qt);continue}if(Lt=!0,se===3){Tt.push(Et[0],zt[0],zt[2],zt[0],Et[1],zt[1],zt[2],zt[1],Et[2],zt[0],zt[1],zt[2]),Yt.push(Qt,Qt,Qt,Qt);continue}if(se===1){let ce=zt[0]>=0?0:zt[1]>=0?1:2,pe=Et[ce],Oe=Et[(ce+1)%3],Xe=Et[(ce+2)%3];Tt.push(pe,zt[ce],Xe,zt[ce],Oe,Xe),Yt.push(Qt,Qt);continue}let $t=zt[0]<0?0:zt[1]<0?1:2,ie=Et[($t+1)%3],he=Et[($t+2)%3],Pe=Et[$t],ne=zt[($t+1)%3],ve=zt[($t+2)%3];Tt.push(ne,he,ve,ie,ne,ve,ie,ve,Pe),Yt.push(Qt,Qt,Qt)}if(pt=new Uint32Array(Tt),it=Uint32Array.from(Yt),!Lt)break}return{pos:new Float32Array(ht),idx:pt,par:it}},sn=function(){if(!It)return;let g=l.fx.spikes,E=g.on&&g.len>0,R=E?"sp|"+Bn():"plain";if(R!==Re){if(!E)Kt(It);else{let N=_r(),z=g.width/100*It.D*.25,ft=Me(It.pos,It.idx,It.par,N,z*1.15,Math.max(z/(N.length>150?6:8),It.D/700),2e6);Kt({pos:ft.pos,idx:ft.idx,par:ft.par,H:It.H,D:It.D,R:It.R})}Re=R}},Bn=function(){let g=l.fx.spikes;return[g.count,g.width,l.seed,l.zb,l.zt,It?It.id:0,G,l.prot.cyl,l.prot.dia,l.prot.depth,l.prot.from].join("|")},_r=function(){let g=Bn();if(yn.k===g)return yn.sites;let E=l.fx.spikes,R=It.pos,N=It.idx,z=It.nrm,ft=It.D,vt=It.H,ht=E.width/100*ft*.25,pt=N.length/3,it=new Float64Array(pt),Nt=0;for(let Ft=0;Ft<pt;Ft++){let Ut=3*N[3*Ft],Et=3*N[3*Ft+1],zt=3*N[3*Ft+2],se=R[Et]-R[Ut],Qt=R[Et+1]-R[Ut+1],$t=R[Et+2]-R[Ut+2],ie=R[zt]-R[Ut],he=R[zt+1]-R[Ut+1],Pe=R[zt+2]-R[Ut+2];Nt+=Math.hypot(Qt*Pe-$t*he,$t*ie-se*Pe,se*he-Qt*ie),it[Ft]=Nt}let wt=d(l.seed*7+13),bt=[],St=Math.max(1,vt*.025),et=ht*1.9,st=E.count>=600,dt=st?1e9:E.count,Lt=new Map,Tt=(Ft,Ut,Et)=>Math.floor(Ft/et)+","+Math.floor(Ut/et)+","+Math.floor(Et/et),Yt=(Ft,Ut,Et)=>{let zt=Math.floor(Ft/et),se=Math.floor(Ut/et),Qt=Math.floor(Et/et);for(let $t=-1;$t<=1;$t++)for(let ie=-1;ie<=1;ie++)for(let he=-1;he<=1;he++){let Pe=Lt.get(zt+$t+","+(se+ie)+","+(Qt+he));if(Pe){for(let ne of Pe)if((ne.x-Ft)**2+(ne.y-Ut)**2+(ne.z-Et)**2<et*et)return!0}}return!1};for(let Ft=0,Ut=0;bt.length<dt&&Ft<Math.max(E.count*60,4e3)*(st?20:1)&&Ut<(st?4e3:1e9);Ft++){let Et=wt()*Nt,zt=0,se=pt-1;for(;zt<se;){let Ne=zt+se>>1;it[Ne]<Et?zt=Ne+1:se=Ne}let Qt=wt(),$t=wt();Qt+$t>1&&(Qt=1-Qt,$t=1-$t);let ie=N[3*zt],he=N[3*zt+1],Pe=N[3*zt+2],ne=R[3*ie]+Qt*(R[3*he]-R[3*ie])+$t*(R[3*Pe]-R[3*ie]),ve=R[3*ie+1]+Qt*(R[3*he+1]-R[3*ie+1])+$t*(R[3*Pe+1]-R[3*ie+1]),ce=R[3*ie+2]+Qt*(R[3*he+2]-R[3*ie+2])+$t*(R[3*Pe+2]-R[3*ie+2]),pe=wt()*6.2832,Oe=wt();if(q(ve,vt,l.zb,l.zt,St)<.6||_e&&_e[It.par[zt]])continue;if(mt()){let[Ne,Se]=At();if(ve>Ne-ht&&ve<Se+ht&&Math.hypot(ne,ce)<l.prot.dia/2+ht*1.5)continue}if(Yt(ne,ve,ce)){Ut++;continue}Ut=0;let Xe=z[3*ie]+z[3*he]+z[3*Pe],rn=z[3*ie+1]+z[3*he+1]+z[3*Pe+1],qe=z[3*ie+2]+z[3*he+2]+z[3*Pe+2],Ge=Math.hypot(Xe,rn,qe)||1;Xe/=Ge,rn/=Ge,qe/=Ge;let Ue=-qe,_i=0,Gn=Xe,ze=Math.hypot(Ue,Gn);ze<.2&&(Ue=1,_i=0,Gn=0,ze=1),Ue/=ze,Gn/=ze;let Ls=rn*Gn-qe*_i,$e=qe*Ue-Xe*Gn,hn=Xe*_i-rn*Ue;{let Ne=Tt(ne,ve,ce);(Lt.get(Ne)||Lt.set(Ne,[]).get(Ne)).push({x:ne,y:ve,z:ce})}bt.push({x:ne,y:ve,z:ce,nx:Xe,ny:rn,nz:qe,rnd:Oe,tx:Math.cos(pe)*Ue+Math.sin(pe)*Ls,ty:Math.cos(pe)*_i+Math.sin(pe)*$e,tz:Math.cos(pe)*Gn+Math.sin(pe)*hn})}return yn={k:g,sites:bt},bt},qr=function(){let g=l.fx.spikes;if(!g.on||!g.len||!e||!It)return null;let E=e.pos,R=E.length/3,N=It.D,z=g.width/100*N*.25,ft=g.len/100*N*.4,vt=Bn()+"|"+R,ht=vt+"|"+[g.len,g.round,g.vary,g.curve,g.cmode].join("|");if(be.k2===ht)return be.D;let pt=_r();if(be.k1!==vt){let St=Math.max(z,.001),et=new Map,st=(dt,Lt,Tt)=>dt+","+Lt+","+Tt;for(let dt=0;dt<R;dt++){let Lt=st(Math.floor(E[3*dt]/St),Math.floor(E[3*dt+1]/St),Math.floor(E[3*dt+2]/St)),Tt=et.get(Lt);Tt||(Tt=[],et.set(Lt,Tt)),Tt.push(dt)}be.lists=pt.map(dt=>{let Lt=[],Tt=[],Yt=Math.floor(dt.x/St),Ft=Math.floor(dt.y/St),Ut=Math.floor(dt.z/St);for(let Et=-1;Et<=1;Et++)for(let zt=-1;zt<=1;zt++)for(let se=-1;se<=1;se++){let Qt=et.get(st(Yt+Et,Ft+zt,Ut+se));if(Qt)for(let $t of Qt){let ie=Math.hypot(E[3*$t]-dt.x,E[3*$t+1]-dt.y,E[3*$t+2]-dt.z);ie<z&&(Lt.push($t),Tt.push(ie/z))}}return{vs:Lt,ts:Tt}}),be.k1=vt}let it=new Float32Array(E.length),Nt=Math.abs(g.curve)/100,wt=g.cmode===2,bt=g.cmode===1;return pt.forEach((St,et)=>{let st=ft*(1-g.vary/100*.85*St.rnd),{vs:dt,ts:Lt}=be.lists[et],Tt=Math.min(Math.max(g.round/100*z*.55,Math.min(.45,z*.5)),st*.9),Yt=st-Tt,Ft=Yt/Math.max(1e-6,z-Tt),Ut=wt?St.tx:0,Et=wt?St.ty:bt?-1:1,zt=wt?St.tz:0;for(let se=0;se<dt.length;se++){let Qt=Lt[se],$t=Qt*z,ie=$t<Tt?Yt+Math.sqrt(Math.max(0,Tt*Tt-$t*$t)):Ft*(z-$t);ie=Math.max(0,ie)*D((1-Qt)/.3);let he=st>0?ie/st:0,Pe=Nt*st*he*he*.6,ne=3*dt[se];it[ne]+=St.nx*ie+Ut*Pe,it[ne+1]+=St.ny*ie+Et*Pe,it[ne+2]+=St.nz*ie+zt*Pe}}),be.k2=ht,be.D=it,it},Ci=function(g,E,R){let N=g.length/3,z=E.length/3,ft=new Float32Array(E.length);for(let et=0;et<z;et++){let st=3*E[3*et],dt=3*E[3*et+1],Lt=3*E[3*et+2],Tt=g[dt]-g[st],Yt=g[dt+1]-g[st+1],Ft=g[dt+2]-g[st+2],Ut=g[Lt]-g[st],Et=g[Lt+1]-g[st+1],zt=g[Lt+2]-g[st+2],se=Yt*zt-Ft*Et,Qt=Ft*Ut-Tt*zt,$t=Tt*Et-Yt*Ut,ie=Math.hypot(se,Qt,$t)||1;ft[3*et]=se/ie,ft[3*et+1]=Qt/ie,ft[3*et+2]=$t/ie}let vt=new Uint32Array(N+1);for(let et=0;et<E.length;et++)vt[E[et]]++;let ht=new Uint32Array(N+1);for(let et=0;et<N;et++)ht[et+1]=ht[et]+vt[et];let pt=ht.slice(0,N),it=new Uint32Array(E.length);for(let et=0;et<E.length;et++)it[pt[E[et]]++]=et;let Nt=new Uint32Array(E.length),wt=[];for(let et=0;et<N;et++){let st=[];for(let dt=ht[et];dt<ht[et+1];dt++){let Lt=it[dt],Tt=Lt/3|0,Yt=ft[3*Tt],Ft=ft[3*Tt+1],Ut=ft[3*Tt+2],Et=-1;for(let zt of st)if(zt[0]*Yt+zt[1]*Ft+zt[2]*Ut>R){Et=zt[3];break}Et<0&&(Et=wt.length,wt.push(et),st.push([Yt,Ft,Ut,Et])),Nt[Lt]=Et}}let bt=new Map,St=[];for(let et=0;et<z;et++)for(let st=0;st<3;st++){let dt=E[3*et+st],Lt=E[3*et+(st+1)%3],Tt=bt.get(Lt*4194304+dt);Tt!==void 0?(St.push(Tt,et),bt.delete(Lt*4194304+dt)):bt.set(dt*4194304+Lt,et)}return{corner:Nt,src:Uint32Array.from(wt),fN:ft,pairs:Uint32Array.from(St)}},cs=function(g){let{pairs:E,fN:R}=e.cr,N=e.idx,z=N.length/3,ft=new Float32Array(N.length),vt=[],ht=0;for(let pt=0;pt<N.length;pt+=3){let it=3*N[pt],Nt=3*N[pt+1],wt=3*N[pt+2],bt=g[Nt]-g[it],St=g[Nt+1]-g[it+1],et=g[Nt+2]-g[it+2],st=g[wt]-g[it],dt=g[wt+1]-g[it+1],Lt=g[wt+2]-g[it+2],Tt=St*Lt-et*dt,Yt=et*st-bt*Lt,Ft=bt*dt-St*st,Ut=Math.hypot(Tt,Yt,Ft)||1;ft[pt]=Tt/Ut,ft[pt+1]=Yt/Ut,ft[pt+2]=Ft/Ut}for(let pt=0;pt<E.length;pt+=2){let it=3*E[pt],Nt=3*E[pt+1],wt=ft[it]*ft[Nt]+ft[it+1]*ft[Nt+1]+ft[it+2]*ft[Nt+2];if(wt<-.8&&wt<R[it]*R[Nt]+R[it+1]*R[Nt+1]+R[it+2]*R[Nt+2]-1){let bt=N[Nt];(bt===N[it]||bt===N[it+1]||bt===N[it+2])&&(bt=N[Nt+1]),(bt===N[it]||bt===N[it+1]||bt===N[it+2])&&(bt=N[Nt+2]);let St=3*N[it],et=3*bt;(g[et]-g[St])*ft[it]+(g[et+1]-g[St+1])*ft[it+1]+(g[et+2]-g[St+2])*ft[it+2]>0&&(ht++,vt.push(N[it],N[it+1],N[it+2],bt))}}return{count:ht,verts:vt}},Yr=function(g,E){let R=cs(g),N=R.count;if(!N)return{before:0,after:0};let z=E.length/3;e.adj||(e.adj=b(z,e.idx));let{off:ft,nb:vt}=e.adj,ht=e.H,pt=Math.max(1,ht*.025),it=new Uint8Array(z),Nt=[],wt=dt=>{for(let Lt of dt)it[Lt]||(it[Lt]=1,Nt.push(Lt))},bt=dt=>{for(let Lt=0;Lt<dt;Lt++){let Tt=Nt.slice();for(let Yt of Tt)for(let Ft=ft[Yt];Ft<ft[Yt+1];Ft++){let Ut=vt[Ft];it[Ut]||(it[Ut]=1,Nt.push(Ut))}}};wt(R.verts),bt(4);let St=R.count,et=g.slice(),st=performance.now();for(let dt=0;dt<30&&R.count&&performance.now()-st<1200;dt++){for(let Lt=0;Lt<8;Lt++)for(let Tt of Nt){let Yt=ft[Tt+1]-ft[Tt];if(!Yt)continue;let Ft=Ht.w,Ut=q(E[3*Tt+1],ht,l.zb,l.zt,pt)*(Ft?Ft[Tt]:1);if(!Ut)continue;let Et=0,zt=0,se=0;for(let ie=ft[Tt];ie<ft[Tt+1];ie++){let he=3*vt[ie];Et+=g[he]-E[he],zt+=g[he+1]-E[he+1],se+=g[he+2]-E[he+2]}let Qt=3*Tt,$t=Ut;g[Qt]+=$t*(E[Qt]+Et/Yt-g[Qt]),g[Qt+1]+=$t*(E[Qt+1]+zt/Yt-g[Qt+1]),g[Qt+2]+=$t*(E[Qt+2]+se/Yt-g[Qt+2])}R=cs(g),R.count<St?(St=R.count,et=null):!et&&R.count>St&&(et=null),R.count<=St&&(et=g.slice()),wt(R.verts),bt(R.count>St?3:2)}return et&&R.count>St&&(g.set(et),R.count=St),{before:N,after:Math.min(R.count,St)}},us=function(){if(!e||!B.attributes.color)return;let g=B.attributes.color.array,E=e.cr.src,R=qt(),N=p==="protect"&&R;for(let z=0;z<E.length;z++){let ft=N?R[E[z]]:1;g[3*z]=.45+.55*ft,g[3*z+1]=.88+.12*ft,g[3*z+2]=.83+.17*ft}B.attributes.color.needsUpdate=!0},$r=function(g){let{corner:E,src:R,fN:N,pairs:z}=e.cr,ft=new Float32Array(e.idx.length),vt=0,ht=B.attributes.position.array,pt=B.attributes.normal.array,it=e.idx,Nt=l.fx.smooth.on&&l.fx.smooth.amount>0;for(let et=0;et<R.length;et++){let st=3*R[et];ht[3*et]=g[st],ht[3*et+1]=g[st+1],ht[3*et+2]=g[st+2]}let wt=Nt?new Float32Array(g.length):pt;wt.fill(0);for(let et=0;et<it.length;et+=3){let st=3*it[et],dt=3*it[et+1],Lt=3*it[et+2],Tt=g[dt]-g[st],Yt=g[dt+1]-g[st+1],Ft=g[dt+2]-g[st+2],Ut=g[Lt]-g[st],Et=g[Lt+1]-g[st+1],zt=g[Lt+2]-g[st+2],se=Yt*zt-Ft*Et,Qt=Ft*Ut-Tt*zt,$t=Tt*Et-Yt*Ut;{let ie=Math.hypot(se,Qt,$t)||1;ft[et]=se/ie,ft[et+1]=Qt/ie,ft[et+2]=$t/ie}for(let ie=0;ie<3;ie++){let he=3*(Nt?it[et+ie]:E[et+ie]);wt[he]+=se,wt[he+1]+=Qt,wt[he+2]+=$t}}if(Nt)for(let et=0;et<R.length;et++){let st=3*R[et];pt[3*et]=wt[st],pt[3*et+1]=wt[st+1],pt[3*et+2]=wt[st+2]}for(let et=0;et<pt.length;et+=3){let st=Math.hypot(pt[et],pt[et+1],pt[et+2])||1;pt[et]/=st,pt[et+1]/=st,pt[et+2]/=st}B.attributes.position.needsUpdate=!0,B.attributes.normal.needsUpdate=!0,B.computeBoundingSphere();for(let et=0;et<z.length;et+=2){let st=3*z[et],dt=3*z[et+1],Lt=ft[st]*ft[dt]+ft[st+1]*ft[dt+1]+ft[st+2]*ft[dt+2];if(Lt<-.8&&Lt<N[st]*N[dt]+N[st+1]*N[dt+1]+N[st+2]*N[dt+2]-1){let Tt=it[dt];(Tt===it[st]||Tt===it[st+1]||Tt===it[st+2])&&(Tt=it[dt+1]),(Tt===it[st]||Tt===it[st+1]||Tt===it[st+2])&&(Tt=it[dt+2]);let Yt=3*it[st],Ft=3*Tt;(g[Ft]-g[Yt])*ft[st]+(g[Ft+1]-g[Yt+1])*ft[st+1]+(g[Ft+2]-g[Yt+2])*ft[st+2]>0&&vt++}}let bt=i("#warn");vt>=5&&!(Ri&&xi)?(bt.textContent=`Hinweis: ${vt.toLocaleString("de-DE")} Stellen \xFCberschneiden sich. Beim Export werden sie automatisch zu einer geschlossenen, druckbaren Form verschmolzen.`,bt.style.display="block"):bt.style.display="none";let St=i("#fixinfo");St&&!xi&&(St.textContent=Ri&&hs.before?`${(hs.before-Math.min(hs.before,vt)).toLocaleString("de-DE")} Faltstellen automatisch gegl\xE4ttet`:"")},Zr=function(){let g=l.fx.smooth.on?l.fx.smooth.amount|0:0,E=g+"|"+l.zb+"|"+l.zt+"|"+e.pos.length+"|"+Ht.k;if(qt(),n.key===E)return n.pos;if(!g)return n={key:E,pos:e.pos},e.pos;e.adj||(e.adj=b(e.pos.length/3,e.idx));let{off:R,nb:N}=e.adj,z=e.pos.length/3,ft=e.H,vt=Math.max(1,ft*.025),ht=new Float32Array(z),pt=qt();for(let wt=0;wt<z;wt++)ht[wt]=q(e.pos[3*wt+1],ft,l.zb,l.zt,vt)*(pt?pt[wt]:1);let it=e.pos.slice(),Nt=new Float32Array(it.length);for(let wt=0;wt<g;wt++)for(let bt of[.5,-.53]){for(let St=0;St<z;St++){let et=R[St],st=R[St+1],dt=st-et,Lt=bt*ht[St];if(!dt||!Lt){Nt[3*St]=it[3*St],Nt[3*St+1]=it[3*St+1],Nt[3*St+2]=it[3*St+2];continue}let Tt=0,Yt=0,Ft=0;for(let Ut=et;Ut<st;Ut++){let Et=3*N[Ut];Tt+=it[Et],Yt+=it[Et+1],Ft+=it[Et+2]}Nt[3*St]=it[3*St]+Lt*(Tt/dt-it[3*St]),Nt[3*St+1]=it[3*St+1]+Lt*(Yt/dt-it[3*St+1]),Nt[3*St+2]=it[3*St+2]+Lt*(Ft/dt-it[3*St+2])}[it,Nt]=[Nt,it]}return n={key:E,pos:it},it},jr=function(){if(!e)return;sn();let g=Zr(),E=e.nrm,R=U.attributes.position.array,N=l.fx,{H:z,D:ft,R:vt}=e,ht=Math.min(l.zb,z*.45),pt=Math.min(l.zt,z*.45),it=Math.max(.001,z-ht-pt),Nt=Math.max(1,z*.025),wt=qr(),bt=N.stretch.on?N.stretch.amount/100:0,St=N.stretch.on?N.stretch.counter/100*.8:0,et=Math.cos(N.stretch.dir*Math.PI/180),st=Math.sin(N.stretch.dir*Math.PI/180),dt=N.noise.sharp/100,Lt=N.noise.on&&N.noise.amp>0,Tt=1/(Math.max(.05,N.noise.size/100)*ft*.5),Yt=N.noise.amp/100*.1/Tt,Ft=N.noise.detail|0,Ut=Math.max(Nt,Yt*1.6),Et=N.twist.on?N.twist.angle*Math.PI/180:0,zt=N.taper.on?-N.taper.taper/100:0,se=N.taper.on?N.taper.bulge/100:0,Qt=N.taper.pos/100,$t=N.melt.on?N.melt.amount/100:0,ie=1/Math.max(.001,vt*.5),he=N.wave.on?N.wave.amp/100*Math.max(vt,z*.15)*.45:0,Pe=N.wave.freq,ne=w.wd,ve=N.lean.on?Math.tan(N.lean.angle*Math.PI/180):0,ce=N.lean.dir*Math.PI/180,pe=N.bend.on?N.bend.amount*Math.PI/180:0,Oe=Math.cos(N.bend.dir*Math.PI/180),Xe=Math.sin(N.bend.dir*Math.PI/180),rn=it*(1-.35*$t),qe=pe?rn/pe:0,Ge=[1e30,1e30,1e30],Ue=[-1e30,-1e30,-1e30];for(let ze=0,Ls=g.length;ze<Ls;ze+=3){let $e=g[ze],hn=g[ze+1],Ne=g[ze+2],Se=q(hn,z,ht,pt,Nt),gn=Math.min(1,Math.max(0,(hn-ht)/it));if(Lt){let Fe=q(hn,z,ht,pt,Ut);if(Fe>0){let tn=Yt*Fe,Wn=$e*Tt,In=hn*Tt,Qn=Ne*Tt,Tn=O(Wn+w.ox,In+w.oy,Qn+w.oz,Ft),vi=O(Wn+w.oy+31.7,In+w.oz+17.3,Qn+w.ox+5.9,Ft),yi=O(Wn+w.oz+71.1,In+w.ox+43.9,Qn+w.oy+29.3,Ft);dt&&(Tn+=dt*((.5-Math.abs(Tn))*2-Tn),vi+=dt*((.5-Math.abs(vi))*2-vi),yi+=dt*((.5-Math.abs(yi))*2-yi)),$e+=tn*Tn,hn+=tn*vi,Ne+=tn*yi}}if(wt&&Se>0&&($e+=wt[ze]*Se,hn+=wt[ze+1]*Se,Ne+=wt[ze+2]*Se),bt||St){let Fe=q(g[ze+1],z,ht,pt,Math.max(Nt,z*.15)),tn=$e*et+Ne*st,Wn=-$e*st+Ne*et,In=St*(gn-.5)*2,Qn=1+Fe*(bt+In),Tn=1-Fe*In*.8,vi=tn*Math.max(.05,Qn),yi=Wn*Math.max(.05,Tn);$e=vi*et-yi*st,Ne=vi*st+yi*et}if(zt||se){let Fe=Math.exp(-(((gn-Qt)/.3)**2)),tn=Math.max(.05,1+Se*(-zt*gn+se*Fe));$e*=tn,Ne*=tn}if($t){let Fe=1+$t*.7*(1-gn)**3*Se;$e*=Fe,Ne*=Fe;let tn=Math.max(0,M($e*ie+w.ox,Ne*ie+w.oz,w.oy))*$t*.12*z*gn*Se;hn-=$t*.35*gn*it+tn}if(he&&Se>0){let Fe=he*Se*Math.sin(6.283*Pe*gn+w.ph1),tn=he*.6*Se*Math.sin(6.283*Pe*.73*gn+w.ph2);$e+=Fe*Math.cos(ne)-tn*Math.sin(ne),Ne+=Fe*Math.sin(ne)+tn*Math.cos(ne)}if(Et){let Fe=Et*gn,tn=Math.cos(Fe),Wn=Math.sin(Fe),In=$e*tn-Ne*Wn;Ne=$e*Wn+Ne*tn,$e=In}if(ve){let Fe=ve*gn*it;$e+=Fe*Math.cos(ce),Ne+=Fe*Math.sin(ce)}if(pe){let Fe=$e*Oe+Ne*Xe,tn=$e-Fe*Oe,Wn=Ne-Fe*Xe,In=Math.min(rn,Math.max(0,hn-ht)),Qn=hn-ht-In,Tn=In/qe,vi=qe-Fe,yi=qe-vi*Math.cos(Tn)+Qn*Math.sin(Tn);hn=ht+vi*Math.sin(Tn)+Qn*Math.cos(Tn),$e=tn+yi*Oe,Ne=Wn+yi*Xe}ht>0&&hn<0&&(hn=0),R[ze]=$e,R[ze+1]=hn,R[ze+2]=Ne,$e<Ge[0]&&(Ge[0]=$e),$e>Ue[0]&&(Ue[0]=$e),hn<Ge[1]&&(Ge[1]=hn),hn>Ue[1]&&(Ue[1]=hn),Ne<Ge[2]&&(Ge[2]=Ne),Ne>Ue[2]&&(Ue[2]=Ne)}let _i=qt();if(_i){let ze=e.pos,Ls=mt(),$e=l.prot.dia/2,[hn,Ne]=Ls?At():[0,0];for(let Se=0,gn=0;Se<R.length;Se+=3,gn++){let Fe=_i[gn];if(Fe<1&&(R[Se]=ze[Se]+(R[Se]-ze[Se])*Fe,R[Se+1]=ze[Se+1]+(R[Se+1]-ze[Se+1])*Fe,R[Se+2]=ze[Se+2]+(R[Se+2]-ze[Se+2])*Fe),Ls&&Fe>0){let tn=R[Se+1];if(tn>hn&&tn<Ne){let Wn=Math.hypot(R[Se],R[Se+2]);if(Wn<$e){let In=R[Se],Qn=R[Se+2],Tn=Wn;Tn<1e-6&&(In=ze[Se],Qn=ze[Se+2],Tn=Math.hypot(In,Qn)||1),R[Se]=In/Tn*$e,R[Se+2]=Qn/Tn*$e}}}}for(let Se=0;Se<R.length;Se+=3){let gn=R[Se],Fe=R[Se+1],tn=R[Se+2];gn<Ge[0]&&(Ge[0]=gn),gn>Ue[0]&&(Ue[0]=gn),Fe<Ge[1]&&(Ge[1]=Fe),Fe>Ue[1]&&(Ue[1]=Fe),tn<Ge[2]&&(Ge[2]=tn),tn>Ue[2]&&(Ue[2]=tn)}}hs=Ri&&!xi?Yr(R,g):{before:0,after:0},$r(R),us(),xt(Ge,Ue);let Gn=ze=>ze.toLocaleString("de-DE",{maximumFractionDigits:1});i("#meas").innerHTML=`B ${Gn(Ue[0]-Ge[0])} \xD7 T ${Gn(Ue[2]-Ge[2])} \xD7 H ${Gn(Ue[1]-Ge[1])} mm<small>${(e.idx.length/3).toLocaleString("de-DE")} Dreiecke</small>`},Mn=function(){s||(s=!0,requestAnimationFrame(()=>{s=!1,jr()}))},Jr=function(g){g.updateMatrixWorld(!0);let E=[],R=0;g.traverse(ft=>{if(ft.isMesh&&ft.geometry&&ft.geometry.attributes.position){let vt=ft.geometry.clone();vt.applyMatrix4(ft.matrixWorld),vt.index&&(vt=vt.toNonIndexed());let ht=vt.attributes.position.array;E.push(ht),R+=ht.length}});let N=new Float32Array(R),z=0;for(let ft of E)N.set(ft,z),z+=ft.length;return N},ct=function(){return l.zb>0||l.zt>0||l.prot.cyl||_e&&_e.some(g=>g)},W=function(){i("#tiles").innerHTML=o.map(g=>`<button class="tile${l.fx[g.id].on?" on":""}${p===g.id?" sel":""}" data-id="${g.id}" aria-pressed="${p===g.id}">${a[g.id]}<span>${g.n}</span><i class="lamp"></i></button>`).join("")+`<button class="tile tprot${ct()?" on":""}${p==="protect"?" sel":""}" data-id="protect" aria-pressed="${p==="protect"}">${a.protect}<span>Sch\xFCtzen</span>${l.prot.locked?`<i class="tlock">${a.lockC}</i>`:'<i class="lamp"></i>'}</button>`,We(),e&&us()},jt=function(g){let E=Vt[g];return`<label class="row r2"><span>${E.l}</span><input type="range" min="${E.min}" max="${E.max}" step="${E.s||1}" value="${l.prot[g]}" data-pk="${g}"><em data-o="${g}">${rt(l.prot[g],E)}</em></label>`},re=function(g,E){let R=It?Math.max(1,Math.round(It.H/2)):60;return`<label class="row r2"><span>${E}</span><input type="range" min="0" max="${R}" step="0.5" value="${l[g]}" data-z="${g}"><em data-o="${g}">${rt(l[g],{u:" mm"})}</em></label>`},oe=function(){let g=_e?_e.reduce((E,R)=>E+R,0):0;return g?`${g.toLocaleString("de-DE")} Originalfl\xE4chen gesch\xFCtzt.`:"Noch keine Fl\xE4che ausgew\xE4hlt."},de=function(){let g=l.prot.locked;i("#detail").innerHTML=`<div class="dh"><b>Sch\xFCtzen</b><button class="lockb${g?" on":""}" id="lockbtn" aria-pressed="${g}" title="${g?"Schutz entsperren":"Schutz sperren"}">${g?a.lockC:a.lockO}<span>${g?"Gesperrt":"Sperren"}</span></button></div><p class="hint">${g?"Gesperrt \u2013 zum \xC4ndern das Schloss \xF6ffnen.":"Gesch\xFCtzte Bereiche bleiben exakt ma\xDFhaltig."}</p><fieldset class="pf"${g?" disabled":""}>
 <div class="sub">H\xF6he</div>${re("zb","Unten")}${re("zt","Oben")}
 <div class="sub">Zauberstab</div>
 <div class="row r2 rseg"><span>Werkzeug</span><div class="seg2"><button class="chip${en?" act":""}" id="wandbtn">${en?"Aktiv":"Zauberstab"}</button><button class="chip" id="wandclr">L\xF6schen</button></div></div>
 ${jt("tol")}${jt("trans")}<p class="hint" id="wandinfo">${oe()}${en?" Klick: ausw\xE4hlen \xB7 \u21E7 hinzuf\xFCgen \xB7 \u2325 entfernen":""}</p>
 <div class="sub">Bohrung freihalten <label class="sw" style="float:right"><input type="checkbox" id="cylon"${l.prot.cyl?" checked":""}><span></span></label></div>
 ${jt("dia")}${jt("depth")}
 <div class="row r2 rseg"><span>Ab</span><div class="seg2"><button class="chip${l.prot.from===0?" act":""}" data-pf="0">Oben</button><button class="chip${l.prot.from===1?" act":""}" data-pf="1">Unten</button></div></div></fieldset>`},ge=function(){if(p==="protect"){de();return}let g=o.find(R=>R.id===p),E=l.fx[p];i("#detail").innerHTML=`<div class="dh"><b>${g.n}</b><label class="sw"><input type="checkbox" id="fxon"${E.on?" checked":""}><span></span><i id="fxonl" style="font-style:normal">${E.on?"An":"Aus"}</i></label></div><p class="hint">${g.h}</p>`+g.p.map(R=>R.seg?`<div class="row r2 rseg"><span>${R.l}</span><div class="seg2">${R.seg.map((N,z)=>`<button class="chip${E[R.k]===z?" act":""}" data-sk="${R.k}" data-sv="${z}">${N}</button>`).join("")}</div></div>`:`<label class="row r2"><span>${R.l}</span><input type="range" min="${R.min}" max="${R.max}" step="${R.s||1}" value="${E[R.k]}" data-k="${R.k}"><em data-o="${R.k}">${rt(E[R.k],R)}</em></label>`).join("")},ae=function(){i("#psel").innerHTML='<option value="">Vorlage w\xE4hlen \u2026</option>'+h.map((g,E)=>`<option value="${E}">${g.n}</option>`).join("")},Ee=function(){i("#swatches").innerHTML=c.map(g=>`<button class="swc${l.color===g.id?" act":""}" data-c="${g.id}" title="${g.n}" aria-label="${g.n}" style="background:${g.metal?`radial-gradient(circle at 35% 30%,#fff3c4,${g.c} 45%,#6b5320)`:g.c}"></button>`).join(""),document.querySelectorAll("#gloss .chip").forEach(g=>g.classList.toggle("act",+g.dataset.g===l.gloss)),document.querySelectorAll("#res .chip").forEach(g=>g.classList.toggle("act",+g.dataset.r===l.res)),i("#orig").classList.toggle("act",Ct),i("#rul").classList.toggle("act",Zt),T="",i("#ghost").classList.toggle("act",Rt),K.visible=Ct&&!!e,H.visible=!Ct,tt.visible=Rt&&!Ct&&!!e},Ve=function(){W(),ge(),Ee(),_t()},Ye=function(g,E){let R={dir:{bend:l.fx.bend.dir,lean:l.fx.lean.dir}};l.fx=f(),l.fx.bend.dir=R.dir.bend,l.fx.lean.dir=R.dir.lean;for(let[N,z]of Object.entries(g.fx))Object.assign(l.fx[N],z),l.fx[N].on=!0;p=Object.keys(g.fx)[0],W(),ge(),Mn(),E||cn("Vorlage: "+g.n)},ri=function(){let g=t.idx,E=g.length/3,R=new Map,N=new Int32Array(E*3).fill(-1),z=I.attributes.position.array,ft=new Float32Array(E*3);for(let vt=0;vt<E;vt++){let ht=3*g[3*vt],pt=3*g[3*vt+1],it=3*g[3*vt+2],Nt=z[pt]-z[ht],wt=z[pt+1]-z[ht+1],bt=z[pt+2]-z[ht+2],St=z[it]-z[ht],et=z[it+1]-z[ht+1],st=z[it+2]-z[ht+2],dt=wt*st-bt*et,Lt=bt*St-Nt*st,Tt=Nt*et-wt*St,Yt=Math.hypot(dt,Lt,Tt)||1;ft[3*vt]=dt/Yt,ft[3*vt+1]=Lt/Yt,ft[3*vt+2]=Tt/Yt;for(let Ft=0;Ft<3;Ft++){let Ut=g[3*vt+Ft],Et=g[3*vt+(Ft+1)%3],zt=Ut<Et?Ut*4194304+Et:Et*4194304+Ut,se=R.get(zt);se===void 0?R.set(zt,3*vt+Ft):(N[3*vt+Ft]=se/3|0,N[se]=vt,R.delete(zt))}}ye={nb:N,fn:ft}},ke=function(g,E){ye||ri();let{nb:R,fn:N}=ye,z=N.length/3,ft=Math.cos(l.prot.tol*Math.PI/180),vt=new Uint8Array(z),ht=[g];for(vt[g]=1;ht.length;){let it=ht.pop();for(let Nt=0;Nt<3;Nt++){let wt=R[3*it+Nt];wt<0||vt[wt]||N[3*it]*N[3*wt]+N[3*it+1]*N[3*wt+1]+N[3*it+2]*N[3*wt+2]>=ft&&(vt[wt]=1,ht.push(wt))}}(!_e||E===0)&&(_e=new Uint8Array(z));let pt=0;for(let it=0;it<z;it++)vt[it]&&(_e[it]=E<0?0:1,pt++);G++,Ht.k="",Jn(),de(),W(),Mn(),cn(E<0?`${pt.toLocaleString("de-DE")} Fl\xE4chen entfernt`:`${pt.toLocaleString("de-DE")} Fl\xE4chen gesch\xFCtzt`)},Fn=function(){return t?"orgdef.prot."+t.name+"."+t.idx.length/3:""},Jn=function(){if(t)try{let g="";if(_e){let E=new Uint8Array(Math.ceil(_e.length/8));_e.forEach((R,N)=>{R&&(E[N>>3]|=1<<(N&7))});for(let R=0;R<E.length;R+=8192)g+=String.fromCharCode.apply(null,E.subarray(R,R+8192))}localStorage.setItem(Fn(),JSON.stringify({f:g?btoa(g):"",p:l.prot,zb:l.zb,zt:l.zt}))}catch{}},En=function(){if(_e=null,G++,Ht.k="",!t)return!1;try{let g=JSON.parse(localStorage.getItem(Fn()));if(!g)return!1;if(g.f){let E=atob(g.f),R=t.idx.length/3;_e=new Uint8Array(R);for(let N=0;N<R;N++)E.charCodeAt(N>>3)&1<<(N&7)&&(_e[N]=1)}return Object.assign(l.prot,g.p||{}),g.zb!==void 0&&(l.zb=g.zb,l.zt=g.zt),!0}catch{return!1}},We=function(){if(!It||!l.prot.cyl||p!=="protect"){kn.visible=!1;return}let[g,E]=At(),R=Math.max(g,0),N=Math.min(E,It.H);kn.scale.set(l.prot.dia/2,Math.max(.1,N-R),l.prot.dia/2),kn.position.set(0,(R+N)/2,0),kn.visible=!0},Vn=function(){t=null,e=null,It=null,_e=null,G++,en=!1,Z.domElement.style.cursor="",Re="",yn.k="",be.k1="",be.k2="",n={key:"",pos:null},Dt=null,T="",kt.innerHTML="";for(let g of[U,B,I])g.dispose();U=new Le,B=new Le,I=new Le,H.geometry=B,K.geometry=tt.geometry=I,Q.geometry.dispose(),Q.geometry=new Le,l.fx=f(),l.flip=0,p="noise",Ct=!1,Rt=!1,i("#psel").value="",i("#warn").style.display="none",i("#fixinfo").textContent="",i("#meas").textContent="\u2013",Kn.length=0,fn=null,nn(),Ve(),C(100,170),i("#drop").style.display=""},nn=function(){let g=JSON.stringify(l);g!==fn&&(fn&&Kn.push(fn),Kn.length>60&&Kn.shift(),fn=g)},Kr=function(g,E){let R=new Float32Array(g.length);for(let N=0;N<g.length;N+=3)R[N]=g[N]*E,R[N+1]=-g[N+2]*E,R[N+2]=g[N+1]*E;return R},nf=function(g,E){let R=E.length/3,N=new ArrayBuffer(84+50*R),z=new DataView(N);z.setUint32(80,R,!0);let ft=84;for(let vt=0;vt<E.length;vt+=3){let ht=3*E[vt],pt=3*E[vt+1],it=3*E[vt+2],Nt=g[pt]-g[ht],wt=g[pt+1]-g[ht+1],bt=g[pt+2]-g[ht+2],St=g[it]-g[ht],et=g[it+1]-g[ht+1],st=g[it+2]-g[ht+2],dt=wt*st-bt*et,Lt=bt*St-Nt*st,Tt=Nt*et-wt*St,Yt=Math.hypot(dt,Lt,Tt)||1;for(let Ft of[dt/Yt,Lt/Yt,Tt/Yt,g[ht],g[ht+1],g[ht+2],g[pt],g[pt+1],g[pt+2],g[it],g[it+1],g[it+2]])z.setFloat32(ft,Ft,!0),ft+=4;ft+=2}return new Uint8Array(N)},sf=function(g,E){let R=z=>Math.round(z*1e4)/1e4,N=['<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="de-DE" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources><object id="1" type="model"><mesh><vertices>'];for(let z=0;z<g.length;z+=3)N.push(`<vertex x="${R(g[z])}" y="${R(g[z+1])}" z="${R(g[z+2])}"/>`);N.push("</vertices><triangles>");for(let z=0;z<E.length;z+=3)N.push(`<triangle v1="${E[z]}" v2="${E[z+1]}" v3="${E[z+2]}"/>`);return N.push('</triangles></mesh></object></resources><build><item objectid="1"/></build></model>'),Wc({"[Content_Types].xml":mr('<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),"_rels/.rels":mr('<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),"3D/3dmodel.model":mr(N.join(""))},{level:6})},Hn=function(g,E,R){return`<li class="ci ${g}"><i></i><div><b>${E}</b><span>${R}</span></div></li>`},cn=function(g){let E=i("#toast");E.textContent=g,E.classList.add("show"),clearTimeout(Zc),Zc=setTimeout(()=>E.classList.remove("show"),3400)},Mr=function(g){i("#busyt").textContent=g,i("#busy").style.display="grid"},Qr=function(){i("#busy").style.display="none"},i=g=>document.querySelector(g),t=null,e=null,n={key:"",pos:null},s=!1,r=()=>new Promise(g=>setTimeout(g,40)),o=[{id:"twist",n:"Verdrehen",h:"Windet das Objekt um die eigene Achse.",p:[{k:"angle",l:"Winkel",min:-360,max:360,v:0,u:"\xB0"}]},{id:"bend",n:"Biegen",h:"Kr\xFCmmt das Objekt wie einen Ast.",p:[{k:"amount",l:"St\xE4rke",min:-180,max:180,v:0,u:"\xB0"},{k:"dir",l:"Richtung",min:0,max:360,v:0,u:"\xB0"}]},{id:"lean",n:"Schief",h:"Kippt das Objekt nach oben hin weg.",p:[{k:"angle",l:"Neigung",min:-45,max:45,v:0,u:"\xB0"},{k:"dir",l:"Richtung",min:0,max:360,v:0,u:"\xB0"}]},{id:"taper",n:"Form",h:"Oben schmaler oder breiter, dazu ein Bauch.",p:[{k:"taper",l:"Oben schmal \u2194 breit",min:-90,max:100,v:0,u:"%"},{k:"bulge",l:"Bauch",min:-60,max:100,v:0,u:"%"},{k:"pos",l:"Bauch-H\xF6he",min:5,max:95,v:50,u:"%"}]},{id:"stretch",n:"Verzerren",h:"Oval breitziehen. Gegenl\xE4ufig: oben anders als unten.",p:[{k:"amount",l:"Breitziehen",min:-60,max:150,v:0,u:"%"},{k:"counter",l:"Gegenl\xE4ufig",min:0,max:100,v:0,u:"%"},{k:"dir",l:"Richtung",min:0,max:180,v:0,u:"\xB0"}]},{id:"noise",n:"Organisch",h:"Beulen und Dellen. Mit \u201ESpitz\u201C Grate wie bei Fels.",p:[{k:"amp",l:"St\xE4rke",min:0,max:250,v:0,u:"%"},{k:"size",l:"Beulen\xADgr\xF6\xDFe",min:5,max:200,v:40,u:"%"},{k:"sharp",l:"Rund \u2194 Spitz",min:0,max:100,v:0,u:"%"},{k:"detail",l:"Detail",min:1,max:5,v:2,u:""}]},{id:"spikes",n:"Stacheln",h:"Spitzen aus der Oberfl\xE4che \u2013 von Kaktus bis Horn.",p:[{k:"count",l:"Anzahl",min:1,max:600,v:12,u:"",lazy:1,full:1},{k:"len",l:"L\xE4nge",min:0,max:100,v:0,u:"%"},{k:"width",l:"Dicke",min:2,max:40,v:12,u:"%",lazy:1},{k:"round",l:"Spitze rund",min:0,max:100,v:20,u:"%"},{k:"vary",l:"Unregel\xADm\xE4\xDFig",min:0,max:100,v:40,u:"%"},{k:"curve",l:"Kr\xFCmmung",min:0,max:100,v:0,u:"%"},{k:"cmode",l:"Richtung",seg:["Oben","Unten","Zuf\xE4llig"],v:0}]},{id:"wave",n:"Welle",h:"Schwingt \xFCber die H\xF6he hin und her.",p:[{k:"amp",l:"Ausschlag",min:0,max:100,v:0,u:"%"},{k:"freq",l:"Wellen",min:.5,max:8,s:.5,v:2,u:""}]},{id:"melt",n:"Schmelzen",h:"Sackt nach unten und l\xE4uft unten breit.",p:[{k:"amount",l:"St\xE4rke",min:0,max:100,v:0,u:"%"}]},{id:"smooth",n:"Gl\xE4tten",h:"Rundet Kanten ab (rechnet beim Loslassen).",p:[{k:"amount",l:"St\xE4rke",min:0,max:20,v:0,u:"",lazy:1}]}],a={twist:'<svg viewBox="0 0 32 32"><path d="M10 4c9 4 9 8 0 12s-9 8 0 12M22 4c-9 4-9 8 0 12s9 8 0 12"/></svg>',bend:'<svg viewBox="0 0 32 32"><path d="M9 29C9 15 15 7 27 5M15 29c0-10 5-15 13-17"/></svg>',lean:'<svg viewBox="0 0 32 32"><path d="M7 28h12l7-24H14z"/></svg>',taper:'<svg viewBox="0 0 32 32"><path d="M12 4h8c0 6 7 9 7 15s-4 9-11 9-11-3-11-9 7-9 7-15z"/></svg>',noise:'<svg viewBox="0 0 32 32"><path d="M16 4c6 0 7 5 10 8s2 9-3 12-6 5-11 3-8-6-7-11 5-12 11-12z"/></svg>',wave:'<svg viewBox="0 0 32 32"><path d="M4 16c3-8 5-8 8 0s5 8 8 0 5-8 8 0"/></svg>',melt:'<svg viewBox="0 0 32 32"><path d="M6 5h20v9c0 4-3 3-3 8 0 2-3 2-3 0 0-4-3-4-3 1 0 4-4 4-4 0v-5c0-2-3-2-3 1 0 2-3 2-3 0V14z"/></svg>',stretch:'<svg viewBox="0 0 32 32"><ellipse cx="16" cy="16" rx="12" ry="7"/><path d="M2 16h4M26 16h4"/></svg>',spikes:'<svg viewBox="0 0 32 32"><path d="M4 27h24M7 27l3-11 3 11M13 27l3-20 3 20M19 27l3-13 3 13"/></svg>',lockC:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.3"/></svg>',lockO:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',protect:'<svg viewBox="0 0 32 32"><path d="M16 4l10 4v7c0 7-5 11-10 13-5-2-10-6-10-13V8z"/><path d="M11 16l4 4 6-7"/></svg>',smooth:'<svg viewBox="0 0 32 32"><rect x="5" y="5" width="22" height="22" rx="9"/></svg>'},h=[{n:"Leicht gewachsen",fx:{noise:{amp:22,size:45,detail:2},twist:{angle:14},lean:{angle:4}}},{n:"Treibholz",fx:{twist:{angle:70},bend:{amount:28},noise:{amp:28,size:18,detail:4},smooth:{amount:3}}},{n:"Geschmolzen",fx:{melt:{amount:60},noise:{amp:14,size:55,detail:2},taper:{bulge:12}}},{n:"Kaktus",fx:{spikes:{count:600,len:18,width:7,round:25,vary:35},noise:{amp:10,size:60}}},{n:"H\xF6rner",fx:{spikes:{count:5,len:70,width:26,round:15,vary:40,curve:55},noise:{amp:20,size:60}}},{n:"Fels",fx:{noise:{amp:120,size:100,sharp:55,detail:2},taper:{taper:-15}}},{n:"Cartoon-wackelig",fx:{wave:{amp:40,freq:1.5},taper:{bulge:30,pos:45},lean:{angle:8},smooth:{amount:4}}}],c=[{id:"weiss",n:"Wei\xDF",c:"#efebe4"},{id:"schwarz",n:"Schwarz",c:"#232325"},{id:"rot",n:"Rot",c:"#c3302a"},{id:"messing",n:"Messing",c:"#c9a24a",metal:1},{id:"grau",n:"Grau",c:"#8b8f93"}],u=[45,90,150,230],l={fx:f(),seed:4711,color:"weiss",gloss:0,zb:3,zt:0,res:1,flip:0,prot:{tol:20,trans:3,cyl:!1,dia:40,depth:30,from:0,locked:!1}},p="noise",x=[1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1],_=new Uint8Array(512),m=new Uint8Array(512),w={},D=g=>g<=0?0:g>=1?1:g*g*(3-2*g),$=i("#stage"),Z;try{Z=new qo({antialias:!0})}catch(g){throw i("#toast").textContent="3D-Darstellung (WebGL) ist in diesem Browser ausgeschaltet. Bitte in Safari oder Chrome mit aktivierter Hardware-Beschleunigung \xF6ffnen.",i("#toast").classList.add("show"),g}Z.setPixelRatio(Math.min(devicePixelRatio,2)),Z.shadowMap.enabled=!0,Z.shadowMap.type=mc,Z.toneMapping=xc,Z.toneMappingExposure=1.05,$.appendChild(Z.domElement);let ot=new lr,J=new ue("#e7c7a3");ot.fog=new Yo(J,300,4e3);let at=new ar(Z);ot.environment=at.fromScene(new va,.04).texture,ot.environmentIntensity=.55;let k=new Pn(38,1,.5,2e4);k.position.set(160,140,220);let ut=new fa(k,Z.domElement);ut.enableDamping=!0,ut.target.set(0,50,0),ut.maxPolarAngle=Math.PI*.495;let Pt=new we(new Jo(1,48,24),new ii({side:vn,depthWrite:!1,fog:!1,uniforms:{top:{value:new ue("#1c3768")},mid:{value:new ue("#6f9cc6")},hor:{value:J}},vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,mid,hor;varying vec3 vP;void main(){float h=vP.y;vec3 c=h>0.?mix(mix(hor,mid,smoothstep(0.,.22,h)),top,smoothstep(.22,.95,h)):hor*.9;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));Pt.scale.setScalar(6e3),ot.add(Pt);let Bt=new we(new hr(1,96),new Ei({color:"#c4a684",roughness:.95}));Bt.rotation.x=-Math.PI/2,Bt.scale.setScalar(8e3),Bt.receiveShadow=!0,ot.add(Bt),ot.add(new na("#bcd3ef","#8a6c4c",.9));let Xt=new ra("#ffe7c9",2.4);Xt.castShadow=!0,Xt.shadow.mapSize.set(2048,2048),Xt.shadow.bias=-4e-4,Xt.shadow.normalBias=.02,ot.add(Xt,Xt.target);let lt=new Ko({color:"#efebe4",roughness:.8,vertexColors:!0}),X=new wi({color:"#2fb5a8",transparent:!0,opacity:.22,depthWrite:!1,depthTest:!1}),Q=new Es(new Le,new Gi({color:"#0f6f67",transparent:!0,opacity:.9,depthTest:!1}));Q.renderOrder=11;let U=new Le,I=new Le,B=new Le,H=new we(B,lt),K=new we(I,lt),tt=new we(I,X);H.castShadow=K.castShadow=!0,K.visible=tt.visible=!1,tt.renderOrder=10,tt.add(Q),ot.add(H,K,tt),new ResizeObserver(nt).observe($),nt(),C(100,170);let Ct=!1,Rt=!1,kt=document.createElementNS("http://www.w3.org/2000/svg","svg");kt.id="rulers",$.appendChild(kt);let Zt=!0,Dt=null,T="",v=0,Mt=new V,yt=new V,Gt=g=>g.toLocaleString("de-DE",{maximumFractionDigits:1})+" mm",Ce=new wi({color:"#63d2c6",transparent:!0,opacity:.32,side:ei,depthWrite:!1}),Ot=new we(new hr(1,64),Ce),ee=new we(new hr(1,64),Ce);for(let g of[Ot,ee])g.rotation.x=-Math.PI/2,g.visible=!1,g.renderOrder=2,ot.add(g);let fe;(function g(){ut.update(),Z.render(ot,k),Wt(),requestAnimationFrame(g)})();let It=null,Re="",ye=null,_e=null,G=0,Ht={k:"",w:null};async function ln(g){Mr("Netz wird verfeinert \u2026"),await r();try{let E=L(t.raw,(t.zUp?1:0)+l.flip);I.dispose(),I=new Le,I.setAttribute("position",new Je(E.pos,3)),I.setIndex(new Je(t.idx,1)),I.computeVertexNormals(),K.geometry=tt.geometry=I,Q.geometry.dispose(),Q.geometry=new jo(I,25);let R=F(E.pos,t.idx,E.D/u[l.res],15e5);It={pos:R.pos,idx:R.idx,par:R.par,nrm:y(R.pos,R.idx),H:E.H,D:E.D,R:E.R,id:Math.random()},ye=null,Re="",yn.k="",Kt(It);let N=Math.max(1,Math.round(E.H/2));l.zb=Math.min(l.zb,N),l.zt=Math.min(l.zt,N),g&&C(E.H,E.D),i("#drop").style.display="none",jr(),Ee()}catch(E){console.error(E),cn("Das Netz konnte nicht aufbereitet werden.")}Qr()}let be={k1:"",k2:"",lists:null,D:null},yn={k:"",sites:null},hs={before:0,after:0},Ri=!0,xi=!1;async function S(g){let E=(g.name.split(".").pop()||"").toLowerCase();if(!["stl","obj","3mf"].includes(E)){cn("Bitte eine STL-, OBJ- oder 3MF-Datei w\xE4hlen.");return}Mr("Datei wird gelesen \u2026"),await r();try{let R,N=!0;if(E==="stl")R=new da().parse(await g.arrayBuffer()).attributes.position.array;else if(E==="obj")R=Jr(new ma().parse(await g.text())),N=!1;else try{R=Jr(new _a().parse(await g.arrayBuffer()))}catch{throw new Error("3mf")}if(!R||R.length<9)throw new Error(E==="3mf"?"3mf":"leer");Mr("Netz wird vorbereitet \u2026"),await r();let z=P(R);t={name:g.name.replace(/\.[^.]+$/,""),raw:z.pos,idx:z.idx,zUp:N},l.flip=0,Ct=!1;let ft=En();await ln(!0),nn(),W(),ge(),ft&&cn("Gespeicherter Schutz f\xFCr diese Datei wiederhergestellt")}catch(R){console.error(R),Qr(),cn(R.message==="3mf"?"Diese 3MF-Datei lie\xDF sich nicht lesen. Tipp: in Bambu Studio als STL exportieren.":"Die Datei konnte nicht gelesen werden.")}}async function j(){Mr("Beispiel wird erstellt \u2026"),await r();let g=new Or(30,38,130,6,1).toNonIndexed(),E=P(g.attributes.position.array);t={name:"Beispiel-Prisma",raw:E.pos,idx:E.idx,zUp:!1},l.flip=0,En(),await ln(!0),Object.values(l.fx).some(R=>R.on)||Ye(h[0],!0),nn()}let rt=(g,E)=>E.full&&+g>=E.max?"voll":(+g).toLocaleString("de-DE",{maximumFractionDigits:1})+(E.u?E.u==="%"?" %":E.u:""),Vt={tol:{l:"Toleranz",min:2,max:60,u:"\xB0"},trans:{l:"\xDCbergang",min:0,max:20,s:.5,u:" mm"},dia:{l:"\xD8 Bohrung",min:5,max:150,s:.5,u:" mm"},depth:{l:"Tiefe",min:2,max:260,s:1,u:" mm"}};i("#tiles").addEventListener("click",g=>{let E=g.target.closest(".tile");E&&(p=E.dataset.id,W(),ge())}),i("#detail").addEventListener("input",g=>{let E=g.target;if(p==="protect"){if(l.prot.locked)return;if(E.id==="cylon"){l.prot.cyl=E.checked,Ht.k="",W(),Mn(),nn();return}if(E.dataset.z){let z=E.dataset.z;l[z]=+E.value,i(`#detail [data-o="${z}"]`).textContent=rt(l[z],{u:" mm"}),xe(),xi=!0,Mn();return}if(E.dataset.pk){let z=E.dataset.pk;l.prot[z]=+E.value,i(`#detail [data-o="${z}"]`).textContent=rt(l.prot[z],Vt[z]),z!=="tol"&&(We(),xi=!0,Mn());return}return}if(E.id==="fxon"){l.fx[p].on=E.checked,i("#fxonl").textContent=E.checked?"An":"Aus",W(),Mn(),nn();return}let R=E.dataset.k;if(!R)return;let N=o.find(z=>z.id===p).p.find(z=>z.k===R);l.fx[p][R]=+E.value,i(`#detail [data-o="${R}"]`).textContent=rt(E.value,N),l.fx[p].on||(l.fx[p].on=!0,i("#fxon").checked=!0,i("#fxonl").textContent="An",W()),N.lazy||(xi=!0,Mn())}),i("#detail").addEventListener("click",g=>{if(p==="protect"){if(g.target.closest("#lockbtn")){l.prot.locked=!l.prot.locked,l.prot.locked&&(en=!1,Z.domElement.style.cursor=""),Jn(),de(),W(),cn(l.prot.locked?"Schutz gesperrt":"Schutz entsperrt");return}if(l.prot.locked)return;if(g.target.closest("#wandbtn")){en=!en,de(),Z.domElement.style.cursor=en?"crosshair":"",en&&cn("Zauberstab: Fl\xE4che im 3D-Bild anklicken");return}if(g.target.closest("#wandclr")){_e=null,G++,Ht.k="",Jn(),de(),W(),Mn();return}let N=g.target.closest("[data-pf]");N&&(l.prot.from=+N.dataset.pf,Ht.k="",de(),We(),Mn(),nn(),Jn());return}let E=g.target.closest("[data-sk]");if(!E)return;let R=l.fx[p];R[E.dataset.sk]=+E.dataset.sv,R.on=!0,W(),ge(),Mn(),nn()}),i("#detail").addEventListener("change",g=>{(g.target.dataset.k||g.target.dataset.z||g.target.dataset.pk)&&(xi=!1,p==="protect"&&(W(),(g.target.dataset.z||g.target.dataset.pk!=="tol")&&Jn()),Mn(),nn())}),i("#psel").addEventListener("change",g=>{let E=g.target.value;E!==""&&(Ye(h[+E]),nn())}),i("#swatches").addEventListener("click",g=>{let E=g.target.closest("[data-c]");E&&(l.color=E.dataset.c,_t(),Ee(),nn())}),i("#gloss").addEventListener("click",g=>{let E=g.target.closest("[data-g]");E&&(l.gloss=+E.dataset.g,_t(),Ee(),nn())}),i("#res").addEventListener("click",async g=>{let E=g.target.closest("[data-r]");!E||+E.dataset.r===l.res||(l.res=+E.dataset.r,Ee(),t&&await ln(!1),nn())}),i("#center").addEventListener("click",()=>{if(!Dt){cn("Zuerst eine Datei laden.");return}let{mn:g,mx:E}=Dt,R=(g[0]+E[0])/2,N=(g[1]+E[1])/2,z=(g[2]+E[2])/2,ft=Math.hypot(E[0]-g[0],E[1]-g[1],E[2]-g[2]),vt=k.position.clone().sub(ut.target).normalize();ut.target.set(R,N,z),k.position.set(R,N,z).addScaledVector(vt,ft*1.7),k.near=ft/300,k.far=ft*200,k.updateProjectionMatrix(),T=""}),i("#flip").addEventListener("click",async()=>{t&&(l.flip=(l.flip+1)%4,await ln(!0),nn())}),i("#save").addEventListener("click",()=>{try{localStorage.setItem("orgdef.saved",JSON.stringify({fx:l.fx,zb:l.zb,zt:l.zt,color:l.color,gloss:l.gloss})),cn("Einstellung gemerkt")}catch{cn("Merken ist in diesem Browser nicht m\xF6glich.")}}),i("#restore").addEventListener("click",()=>{let g=null;try{g=JSON.parse(localStorage.getItem("orgdef.saved"))}catch{}if(!g){cn("Noch nichts gemerkt.");return}let E=f();for(let R in E)Object.assign(E[R],g.fx&&g.fx[R]);l.prot.locked&&(g.zb=l.zb,g.zt=l.zt),Object.assign(l,g,{fx:E}),Ve(),Mn(),nn(),cn("Gemerkte Einstellung geladen")}),i("#orig").addEventListener("click",()=>{Ct=!Ct,Ee()}),i("#ghost").addEventListener("click",()=>{Rt=!Rt,Ee()}),i("#rul").addEventListener("click",()=>{Zt=!Zt,Ee()}),i("#autofix").addEventListener("change",g=>{Ri=g.target.checked,Mn()}),i("#load").addEventListener("click",()=>i("#file").click());let en=!1,De=null,le=new oa;Z.domElement.addEventListener("pointerdown",g=>{De={x:g.clientX,y:g.clientY}}),Z.domElement.addEventListener("pointerup",g=>{if(!en||!De||!e||Ct||l.prot.locked||Math.hypot(g.clientX-De.x,g.clientY-De.y)>5)return;let E=Z.domElement.getBoundingClientRect();le.setFromCamera(new me((g.clientX-E.left)/E.width*2-1,-(g.clientY-E.top)/E.height*2+1),k);let R=le.intersectObject(H,!1)[0];if(!R){cn("Keine Fl\xE4che getroffen");return}ke(e.par[R.faceIndex],g.shiftKey?1:g.altKey?-1:0)});let kn=new we(new Or(1,1,1,48,1,!0),new wi({color:"#2fb5a8",transparent:!0,opacity:.28,side:ei,depthWrite:!1,depthTest:!1}));kn.renderOrder=12,kn.visible=!1,ot.add(kn),i("#new").addEventListener("click",()=>{if(!t){Vn();return}i("#newd").style.display="grid"}),i("#newno").addEventListener("click",()=>i("#newd").style.display="none"),i("#newyes").addEventListener("click",()=>{i("#newd").style.display="none",Vn(),cn("Leeres Fenster \u2013 neue Datei laden oder hineinziehen.")}),i("#pick").addEventListener("click",()=>i("#file").click()),i("#demo").addEventListener("click",j),i("#file").addEventListener("change",g=>{let E=g.target.files[0];E&&S(E),g.target.value=""}),i("#rand").addEventListener("click",()=>{l.seed=Math.floor(Math.random()*1e9),A(),l.fx.bend.dir=Math.round(Math.random()*360),l.fx.lean.dir=Math.round(Math.random()*360),Object.values(l.fx).some(g=>g.on)||(Object.assign(l.fx.noise,{on:!0,amp:30}),p="noise"),W(),ge(),Mn(),nn()}),addEventListener("dragover",g=>{g.preventDefault(),document.body.classList.add("dragging")}),addEventListener("dragleave",g=>{g.relatedTarget||document.body.classList.remove("dragging")}),addEventListener("drop",g=>{g.preventDefault(),document.body.classList.remove("dragging");let E=g.dataTransfer.files[0];E&&S(E)});let Kn=[],fn=null;async function oi(){if(!Kn.length){cn("Nichts mehr r\xFCckg\xE4ngig zu machen.");return}let g=JSON.parse(Kn.pop()),E=g.res!==l.res||g.flip!==l.flip,R=g.seed!==l.seed;l.prot.locked&&(g.prot=l.prot,g.zb=l.zb,g.zt=l.zt),l=g,fn=JSON.stringify(l),R&&A(),Ve(),E&&t?await ln(g.flip!==l.flip):Mn()}i("#undo").addEventListener("click",oi),addEventListener("keydown",g=>{(g.metaKey||g.ctrlKey)&&g.key.toLowerCase()==="z"&&!g.shiftKey&&g.target.tagName!=="INPUT"&&(g.preventDefault(),oi()),g.key==="Escape"&&(i("#expd").style.display="none",i("#newd").style.display="none")});let vr;async function $c(){if(vr!==void 0)return vr;try{vr=window.claude&&window.claude.use?await window.claude.use("downloads"):null}catch{vr=null}return vr}$c();async function rf(g,E){let R=await $c();if(R){try{await R.save({filename:g,data:new Blob([E])}),cn("Gespeichert: "+g)}catch(z){cn(z&&z.code==="declined"?"Speichern abgebrochen.":"Speichern hat nicht geklappt"+(z&&z.message?": "+z.message:"."))}return}let N=document.createElement("a");N.href=URL.createObjectURL(new Blob([E])),N.download=g,document.body.appendChild(N),N.click(),N.remove(),cn("Download gestartet: "+g)}let Ps={x:256,y:256,z:260},Is=null,yr=0,An=g=>g.toLocaleString("de-DE",{maximumFractionDigits:1});async function of(){let g=++yr,E=i("#chk"),R=i("#chksum"),N=i("#ego");N.disabled=!0,Is=null,i("#escale").parentElement.style.display="none";let z=ne=>{g===yr&&(R.textContent=ne)},ft=U.attributes.position.array.slice(),vt=e.idx,ht=[],pt=ne=>{E.innerHTML=ht.join("")+(ne||"")};pt(Hn("run","Pr\xFCfung l\xE4uft","Geometrie wird untersucht \u2026")),z("Pr\xFCfe H\xFClle \u2026"),await r();let it=Yc(ft,vt),Nt=it.mx[0]-it.mn[0],wt=it.mx[2]-it.mn[2],bt=it.mx[1]-it.mn[1],St=qc(vt),et=cs(ft).count;z("Pr\xFCfe Volumen und \xDCberschneidungen \u2026"),await r();let st=await Qu(ft,vt,.4,2e7,z);if(g!==yr)return;z("Pr\xFCfe Wandst\xE4rken \u2026"),await r();let dt=tf(st),Lt=!St.open&&!St.nonman&&!st.openCols,Tt=!st.overlap&&et<5&&!st.inverted,Yt=dt.count<30;ht.push(Hn(Lt?"ok":"fix","Geschlossene H\xFClle",Lt?"Keine L\xF6cher, keine offenen Kanten.":`${St.open+St.nonman+st.openCols} offene oder doppelte Kanten gefunden.`)),ht.push(Hn(Tt?"ok":"fix","Keine \xDCberschneidungen",Tt?"Die Oberfl\xE4che durchdringt sich nirgends.":`Die Oberfl\xE4che durchdringt sich${st.overlap?` an ${An(st.overlap*st.v**3)} mm\xB3`:""}${et>=5?` (${et} Faltstellen)`:""}.`)),ht.push(Hn(Yt?"ok":"fix","Wandst\xE4rke \u2265 0,8 mm",Yt?"Keine zu d\xFCnnen Stellen.":`Stellen d\xFCnner als ca. ${An(st.v*2)} mm gefunden (D\xFCse 0,4 mm).`));let Ft={pos:ft,idx:vt},Ut=!1;if(!Lt||!Tt||!Yt){pt(Hn("run","Automatische Reparatur","Das Objekt wird als saubere, geschlossene H\xFClle neu aufgebaut \u2026"));let ne=qt(),ve=null;if(ne){let Oe=[],Xe=ft;for(let rn=0;rn<vt.length;rn+=3)if(ne[vt[rn]]===0&&ne[vt[rn+1]]===0&&ne[vt[rn+2]]===0)for(let qe=0;qe<3;qe++){let Ge=3*vt[rn+qe];Oe.push(Xe[Ge],Xe[Ge+1],Xe[Ge+2])}Oe.length&&(ve=new Float32Array(Oe))}let ce=await ef(st,dt,z,l.zb>0?it.mn[1]:void 0,ve);if(g!==yr)return;let pe=qc(ce.idx);if(pe.open||pe.nonman||!ce.idx.length){ht.push(Hn("bad","Reparatur fehlgeschlagen","Die H\xFClle lie\xDF sich nicht schlie\xDFen. Es wird keine Datei erstellt. Bitte St\xE4rke der Effekte verringern.")),pt(),z("Nicht druckbar \u2013 keine Datei.");return}if(l.prot.cyl&&It){let Oe=l.prot.dia/2,[Xe,rn]=At(),qe=ce.pos,Ge=ce.snapFlag;for(let Ue=0,_i=0;Ue<qe.length;Ue+=3,_i++){if(Ge[_i])continue;let Gn=qe[Ue+1];if(Gn>Xe&&Gn<rn){let ze=Math.hypot(qe[Ue],qe[Ue+2]);ze<Oe&&ze>1e-6&&(qe[Ue]*=Oe/ze,qe[Ue+2]*=Oe/ze)}}}Ft=ce,Ut=!0,ht.push(Hn("ok","Repariert",`Neue geschlossene H\xFClle ohne \xDCberschneidungen, d\xFCnne Stellen verst\xE4rkt (Aufl\xF6sung ${An(st.v)} mm, ${(ce.idx.length/3).toLocaleString("de-DE")} Dreiecke).`))}{let ne=qt();if(ne){let ve=ne.reduce((ce,pe)=>ce+(pe===0?1:0),0);ht.push(Hn("ok","Gesch\xFCtzte Bereiche",`${ve.toLocaleString("de-DE")} Punkte exakt unver\xE4ndert${Ut&&Ft.snapped!==void 0?` (nach Reparatur ${Ft.snapped.toLocaleString("de-DE")} Punkte auf die Originalfl\xE4che zur\xFCckgesetzt)`:""}.`))}if(l.prot.cyl&&It){let ve=l.prot.dia/2-.05,[ce,pe]=At(),Oe=Ft.pos,Xe=Ft.snapFlag,rn=0;for(let qe=0,Ge=0;qe<Oe.length;qe+=3,Ge++){let Ue=Oe[qe+1];Ue>ce+.3&&Ue<pe-.3&&Oe[qe]*Oe[qe]+Oe[qe+2]*Oe[qe+2]<ve*ve&&(Ut?!(Xe&&Xe[Ge]):ne&&ne[Ge]>0)&&rn++}if(rn){ht.push(Hn("bad","Bohrung frei",`In die Bohrung \xD8 ${An(l.prot.dia)} mm ragen ${rn} Punkte hinein. Es wird keine Datei erstellt.`)),pt(),z("Bohrung nicht frei \u2013 keine Datei."),R.className="badt";return}ht.push(Hn("ok","Bohrung frei",`\xD8 ${An(l.prot.dia)} mm, ${An(l.prot.depth)} mm tief ${l.prot.from===0?"von oben":"von unten"} \u2013 frei.`))}}let Et=Ut?Yc(Ft.pos,Ft.idx):it,zt=Et.mx[0]-Et.mn[0],se=Et.mx[2]-Et.mn[2],Qt=Et.mx[1]-Et.mn[1],$t=Math.max(zt,se)<=Ps.x&&Math.min(zt,se)<=Ps.y&&Qt<=Ps.z,ie=$t?1:Math.min(Ps.x/Math.max(zt,se),Ps.y/Math.min(zt,se),Ps.z/Qt)*.98;ht.push(Hn($t?"ok":"fix","Passt auf die Druckplatte",$t?`${An(zt)} \xD7 ${An(se)} \xD7 ${An(Qt)} mm \u2013 X2D: 256 \xD7 256 \xD7 260 mm.`:`${An(zt)} \xD7 ${An(se)} \xD7 ${An(Qt)} mm ist zu gro\xDF f\xFCr 256 \xD7 256 \xD7 260 mm.`));let he=Et.total?Et.over/Et.total*100:0;ht.push(Hn(he>8?"info":"ok","\xDCberh\xE4nge",he>.5?`${An(he)} % der Oberfl\xE4che h\xE4ngen steiler als 45\xB0 \xFCber \u2013 dort braucht es St\xFCtzen.`:"Kaum \xDCberh\xE4nge, St\xFCtzen kaum n\xF6tig.")),ht.push(Hn(Et.foot<30?"info":"ok","Standfl\xE4che",Et.foot<30?`Nur ${An(Et.foot)} mm\xB2 flache Auflage \u2013 Rand (Brim) oder St\xFCtzen empfohlen.`:`${An(Et.foot)} mm\xB2 flache Auflage.`)),pt(),Is={mesh:Ft,sc:ie},$t||(i("#escale").parentElement.style.display="flex",i("#escale").checked=!0,i("#escalel").textContent=`Auf Druckplatte verkleinern (${An(ie*100)} %)`);let Pe=()=>{let ne=$t||i("#escale").checked;N.disabled=!ne,R.textContent=ne?Ut?"Druckbar nach automatischer Reparatur.":"Druckbar \u2013 alle Pr\xFCfungen bestanden.":"Zu gro\xDF \u2013 ohne Verkleinern wird keine Datei erstellt.",R.className=ne?"okt":"badt"};i("#escale").onchange=Pe,Pe()}i("#exp").addEventListener("click",()=>{if(!e){cn("Zuerst eine Datei laden.");return}i("#ename").value=(t.name||"objekt")+"_organisch",i("#expd").style.display="grid",i("#chksum").className="",of()}),i("#ecancel").addEventListener("click",()=>{yr++,i("#expd").style.display="none"}),i("#ego").addEventListener("click",async()=>{if(!Is)return;let g=i("#estl").checked,E=i("#e3mf").checked;if(!g&&!E){cn("Bitte mindestens ein Format w\xE4hlen.");return}let R=(i("#ename").value.trim()||"objekt_organisch").replace(/[^\p{L}\p{N} ._-]/gu,"_"),N=i("#escale").parentElement.style.display!=="none"&&i("#escale").checked?Is.sc:1;i("#expd").style.display="none",Mr("Dateien werden erstellt \u2026"),await r();try{let z=Kr(Is.mesh.pos,N),ft=Is.mesh.idx,vt={};g&&(vt[R+".stl"]=[nf(z,ft),{level:6}]),E&&(vt[R+".3mf"]=[sf(z,ft),{level:0}]);let ht=Wc(vt);Qr(),await rf(R+".zip",ht)}catch(z){console.error(z),Qr(),cn("Export fehlgeschlagen.")}});let Zc;A(),ae(),Ve(),nn()}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/

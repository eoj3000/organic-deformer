(()=>{var Mc="170",Ds={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ef=0,fh=1,Af=2;var wu=1,bc=2,Oi=3,as=0,bn=1,ni=2,rs=0,nr=1,dh=2,ph=3,mh=4,Tf=5,ws=100,Cf=101,Rf=102,Pf=103,If=104,Lf=200,Df=201,Uf=202,Nf=203,rl=204,ol=205,Ff=206,Of=207,zf=208,Bf=209,kf=210,Vf=211,Hf=212,Gf=213,Wf=214,al=0,ll=1,cl=2,ar=3,hl=4,ul=5,fl=6,dl=7,Sc=0,Xf=1,$f=2,os=0,qf=1,Yf=2,Zf=3,wc=4,jf=5,Jf=6,Kf=7;var Eu=300,lr=301,cr=302,pl=303,ml=304,pa=306,ls=1e3,bi=1001,hr=1002,Gn=1003,Qf=1004;var oo=1005;var zn=1006,Ta=1007;var Si=1008;var Vi=1009,Au=1010,Tu=1011,kr=1012,Ec=1013,As=1014,zi=1015,Yr=1016,Ac=1017,Tc=1018,ur=1020,Cu=35902,Ru=1021,Pu=1022,di=1023,Iu=1024,Lu=1025,ir=1026,fr=1027,Du=1028,Cc=1029,Uu=1030,Rc=1031;var Pc=1033,Fo=33776,Oo=33777,zo=33778,Bo=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,bl=37496,Sl=37808,wl=37809,El=37810,Al=37811,Tl=37812,Cl=37813,Rl=37814,Pl=37815,Il=37816,Ll=37817,Dl=37818,Ul=37819,Nl=37820,Fl=37821,ko=36492,Ol=36494,zl=36495,Nu=36283,Bl=36284,kl=36285,Vl=36286;var Vo=2300,Hl=2301,Ca=2302,gh=2400,xh=2401,_h=2402;var td=3200,ed=3201;var Ic=0,nd=1,is="",Mn="srgb",vr="srgb-linear",ma="linear",Ze="srgb";var ks=7680;var vh=519,id=512,sd=513,rd=514,Fu=515,od=516,ad=517,ld=518,cd=519,yh=35044;var Mh="300 es",Bi=2e3,Ho=2001,Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=1234567,sr=Math.PI/180,Vr=180/Math.PI;function yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function wn(i,t,e){return Math.max(t,Math.min(e,i))}function Lc(i,t){return(i%t+t)%t}function hd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ud(i,t,e){return i!==t?(e-i)/(t-i):0}function zr(i,t,e){return(1-e)*i+e*t}function fd(i,t,e,n){return zr(i,t,1-Math.exp(-e*n))}function dd(i,t=1){return t-Math.abs(Lc(i,t*2)-t)}function pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function md(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xd(i,t){return i+Math.random()*(t-i)}function _d(i){return i*(.5-Math.random())}function vd(i){i!==void 0&&(bh=i);let t=bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yd(i){return i*sr}function Md(i){return i*Vr}function bd(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*v,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*v,a*c);break;case"ZYZ":i.set(l*v,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ou={DEG2RAD:sr,RAD2DEG:Vr,generateUUID:yr,clamp:wn,euclideanModulo:Lc,mapLinear:hd,inverseLerp:ud,lerp:zr,damp:fd,pingpong:dd,smoothstep:pd,smootherstep:md,randInt:gd,randFloat:xd,randFloatSpread:_d,seededRandom:vd,degToRad:yd,radToDeg:Md,isPowerOfTwo:bd,ceilPowerOfTwo:Sd,floorPowerOfTwo:wd,setQuaternionFromProperEuler:Ed,normalize:Fn,denormalize:tr},ge=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Te=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],v=n[8],_=s[0],g=s[3],d=s[6],C=s[1],T=s[4],b=s[7],z=s[2],P=s[5],D=s[8];return r[0]=o*_+a*C+l*z,r[3]=o*g+a*T+l*P,r[6]=o*d+a*b+l*D,r[1]=c*_+h*C+u*z,r[4]=c*g+h*T+u*P,r[7]=c*d+h*b+u*D,r[2]=f*_+m*C+v*z,r[5]=f*g+m*T+v*P,r[8]=f*d+m*b+v*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,m=c*r-o*l,v=e*u+n*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ra.makeScale(t,e)),this}rotate(t){return this.premultiply(Ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new Te;function zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=Hr("canvas");return i.style.display="block",i}var Sh={};function Fr(i){i in Sh||(Sh[i]=!0,console.warn(i))}function Td(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Be={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ze&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ze&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?ma:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wh=[.64,.33,.3,.6,.15,.06],Eh=[.2126,.7152,.0722],Ah=[.3127,.329],Th=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Be.define({[vr]:{primaries:wh,whitePoint:Ah,transfer:ma,toXYZ:Th,fromXYZ:Ch,luminanceCoefficients:Eh,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:wh,whitePoint:Ah,transfer:Ze,toXYZ:Th,fromXYZ:Ch,luminanceCoefficients:Eh,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}});var Vs,Gl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vs===void 0&&(Vs=Hr("canvas")),Vs.width=t.width,Vs.height=t.height;let n=Vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pd=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pa(s[o].image)):r.push(Pa(s[o]))}else r=Pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Id=0,jn=class i extends Hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=zn,o=Si,a=di,l=Vi,c=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=yr(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case hr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case hr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Eu;jn.DEFAULT_ANISOTROPY=1;var je=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],v=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(m+1)/2,z=(d+1)/2,P=(h+f)/4,D=(u+_)/4,F=(v+g)/4;return T>b&&T>z?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=P/n,r=D/n):b>z?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=P/s,r=F/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=D/r,s=F/r),this.set(n,s,r,e),this}let C=Math.sqrt((g-v)*(g-v)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(C)<.001&&(C=1),this.x=(g-v)/C,this.y=(u-_)/C,this.z=(f-h)/C,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Hi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new jn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Go(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends Wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wo=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],m=r[o+1],v=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=v,t[e+3]=_;return}if(u!==_||l!==f||c!==m||h!==v){let g=1-a,d=l*f+c*m+h*v+u*_,C=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let z=Math.sqrt(T),P=Math.atan2(z,d*C);g=Math.sin(g*P)/z,a=Math.sin(a*P)/z}let b=a*C;if(l=l*g+f*b,c=c*g+m*b,h=h*g+v*b,u=u*g+_*b,g===1-a){let z=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=z,c*=z,h*=z,u*=z}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],m=r[o+2],v=r[o+3];return t[e]=a*v+h*u+l*m-c*f,t[e+1]=l*v+h*f+c*u-a*m,t[e+2]=c*v+h*m+a*f-l*u,t[e+3]=h*v-a*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),m=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*m*v,this._y=c*m*u-f*h*v,this._z=c*h*v+f*m*u,this._w=c*h*u-f*m*v;break;case"YXZ":this._x=f*h*u+c*m*v,this._y=c*m*u-f*h*v,this._z=c*h*v-f*m*u,this._w=c*h*u+f*m*v;break;case"ZXY":this._x=f*h*u-c*m*v,this._y=c*m*u+f*h*v,this._z=c*h*v+f*m*u,this._w=c*h*u-f*m*v;break;case"ZYX":this._x=f*h*u-c*m*v,this._y=c*m*u+f*h*v,this._z=c*h*v-f*m*u,this._w=c*h*u+f*m*v;break;case"YZX":this._x=f*h*u+c*m*v,this._y=c*m*u+f*h*v,this._z=c*h*v-f*m*u,this._w=c*h*u-f*m*v;break;case"XZY":this._x=f*h*u-c*m*v,this._y=c*m*u-f*h*v,this._z=c*h*v+f*m*u,this._w=c*h*u+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ia=new k,Rh=new pi,Ts=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),lo.subVectors(this.max,Pr),Hs.subVectors(t.a,Pr),Gs.subVectors(t.b,Pr),Ws.subVectors(t.c,Pr),Ji.subVectors(Gs,Hs),Ki.subVectors(Ws,Gs),xs.subVectors(Hs,Ws);let e=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-xs.z,xs.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,xs.z,0,-xs.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-xs.y,xs.x,0];return!La(e,Hs,Gs,Ws,lo)||(e=[1,0,0,0,1,0,0,0,1],!La(e,Hs,Gs,Ws,lo))?!1:(co.crossVectors(Ji,Ki),e=[co.x,co.y,co.z],La(e,Hs,Gs,Ws,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ii=[new k,new k,new k,new k,new k,new k,new k,new k],ci=new k,ao=new Ts,Hs=new k,Gs=new k,Ws=new k,Ji=new k,Ki=new k,xs=new k,Pr=new k,lo=new k,co=new k,_s=new k;function La(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ld=new Ts,Ir=new k,Da=new k,Cs=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Da)),this.expandByPoint(Ir.copy(t.center).sub(Da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Li=new k,Ua=new k,ho=new k,Qi=new k,Na=new k,uo=new k,Fa=new k,cs=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ua.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(Ua);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ho),a=Qi.dot(this.direction),l=-Qi.dot(ho),c=Qi.lengthSq(),h=Math.abs(1-o*o),u,f,m,v;if(h>0)if(u=o*l-a,f=o*a-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let _=1/h;u*=_,f*=_,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ua).addScaledVector(ho,f),m}intersectSphere(t,e){Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){Na.subVectors(e,t),uo.subVectors(n,t),Fa.crossVectors(Na,uo);let o=this.direction.dot(Fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,t);let l=a*this.direction.dot(uo.crossVectors(Qi,uo));if(l<0)return null;let c=a*this.direction.dot(Na.cross(Qi));if(c<0||l+c>o)return null;let h=-a*Qi.dot(Fa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,m,v,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,m,v,_,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,m,v,_,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=v,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,v=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+v*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=v+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,m=l*u,v=c*h,_=c*u;e[0]=f+_*a,e[4]=v*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-v,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,m=l*u,v=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=v+m*a,e[1]=m+v*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,m=o*u,v=a*h,_=a*u;e[0]=l*h,e[4]=v*c-m,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=m*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,v=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=v*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+v,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,m=o*c,v=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=m*u-v,e[2]=v*u-m,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Ud)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),ts.crossVectors(n,Yn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),ts.crossVectors(n,Yn)),ts.normalize(),fo.crossVectors(Yn,ts),s[0]=ts.x,s[4]=fo.x,s[8]=Yn.x,s[1]=ts.y,s[5]=fo.y,s[9]=Yn.y,s[2]=ts.z,s[6]=fo.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],v=n[2],_=n[6],g=n[10],d=n[14],C=n[3],T=n[7],b=n[11],z=n[15],P=s[0],D=s[4],F=s[8],x=s[12],M=s[1],L=s[5],H=s[9],j=s[13],it=s[2],rt=s[6],J=s[10],ot=s[14],Y=s[3],mt=s[7],It=s[11],Vt=s[15];return r[0]=o*P+a*M+l*it+c*Y,r[4]=o*D+a*L+l*rt+c*mt,r[8]=o*F+a*H+l*J+c*It,r[12]=o*x+a*j+l*ot+c*Vt,r[1]=h*P+u*M+f*it+m*Y,r[5]=h*D+u*L+f*rt+m*mt,r[9]=h*F+u*H+f*J+m*It,r[13]=h*x+u*j+f*ot+m*Vt,r[2]=v*P+_*M+g*it+d*Y,r[6]=v*D+_*L+g*rt+d*mt,r[10]=v*F+_*H+g*J+d*It,r[14]=v*x+_*j+g*ot+d*Vt,r[3]=C*P+T*M+b*it+z*Y,r[7]=C*D+T*L+b*rt+z*mt,r[11]=C*F+T*H+b*J+z*It,r[15]=C*x+T*j+b*ot+z*Vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],v=t[3],_=t[7],g=t[11],d=t[15];return v*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*m-n*l*m)+_*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+g*(+e*c*u-e*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],v=t[12],_=t[13],g=t[14],d=t[15],C=u*g*c-_*f*c+_*l*m-a*g*m-u*l*d+a*f*d,T=v*f*c-h*g*c-v*l*m+o*g*m+h*l*d-o*f*d,b=h*_*c-v*u*c+v*a*m-o*_*m-h*a*d+o*u*d,z=v*u*l-h*_*l-v*a*f+o*_*f+h*a*g-o*u*g,P=e*C+n*T+s*b+r*z;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=C*D,t[1]=(_*f*r-u*g*r-_*s*m+n*g*m+u*s*d-n*f*d)*D,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*d+n*l*d)*D,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*m-n*l*m)*D,t[4]=T*D,t[5]=(h*g*r-v*f*r+v*s*m-e*g*m-h*s*d+e*f*d)*D,t[6]=(v*l*r-o*g*r-v*s*c+e*g*c+o*s*d-e*l*d)*D,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*m+e*l*m)*D,t[8]=b*D,t[9]=(v*u*r-h*_*r-v*n*m+e*_*m+h*n*d-e*u*d)*D,t[10]=(o*_*r-v*a*r+v*n*c-e*_*c-o*n*d+e*a*d)*D,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*m-e*a*m)*D,t[12]=z*D,t[13]=(h*_*s-v*u*s+v*n*f-e*_*f-h*n*g+e*u*g)*D,t[14]=(v*a*s-o*_*s-v*n*l+e*_*l+o*n*g-e*a*g)*D,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,m=r*h,v=r*u,_=o*h,g=o*u,d=a*u,C=l*c,T=l*h,b=l*u,z=n.x,P=n.y,D=n.z;return s[0]=(1-(_+d))*z,s[1]=(m+b)*z,s[2]=(v-T)*z,s[3]=0,s[4]=(m-b)*P,s[5]=(1-(f+d))*P,s[6]=(g+C)*P,s[7]=0,s[8]=(v+T)*D,s[9]=(g-C)*D,s[10]=(1-(f+_))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),a=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);let c=1/r,h=1/o,u=1/a;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,v;if(a===Bi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ho)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,m=(n+s)*h,v,_;if(a===Bi)v=(o+r)*u,_=-2*u;else if(a===Ho)v=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new k,hi=new Qe,Dd=new k(0,0,0),Ud=new k(1,1,1),ts=new k,fo=new k,Yn=new k,Ph=new Qe,Ih=new pi,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(wn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nd=0,Lh=new k,$s=new pi,Di=new Qe,po=new k,Lr=new k,Fd=new k,Od=new pi,Dh=new k(1,0,0),Uh=new k(0,1,0),Nh=new k(0,0,1),Fh={type:"added"},zd={type:"removed"},qs={type:"childadded",child:null},Oa={type:"childremoved",child:null},En=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new mi,n=new pi,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Te}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Dh,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,e){return Lh.copy(t).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dh,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?po.copy(t):po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Lr,po,this.up):Di.lookAt(po,Lr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Di),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};En.DEFAULT_UP=new k(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new k,Ui=new k,za=new k,Ni=new k,Ys=new k,Zs=new k,Oh=new k,Ba=new k,ka=new k,Va=new k,Ha=new je,Ga=new je,Wa=new je,ss=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Ui.subVectors(n,e),za.subVectors(t,e);let o=ui.dot(ui),a=ui.dot(Ui),l=ui.dot(za),c=Ui.dot(Ui),h=Ui.dot(za),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-a*h)*f,v=(o*h-a*l)*f;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ha.setScalar(0),Ga.setScalar(0),Wa.setScalar(0),Ha.fromBufferAttribute(t,e),Ga.fromBufferAttribute(t,n),Wa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ha,r.x),o.addScaledVector(Ga,r.y),o.addScaledVector(Wa,r.z),o}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Ui.subVectors(t,e),ui.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ui.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ys.subVectors(s,n),Zs.subVectors(r,n),Ba.subVectors(t,n);let l=Ys.dot(Ba),c=Zs.dot(Ba);if(l<=0&&c<=0)return e.copy(n);ka.subVectors(t,s);let h=Ys.dot(ka),u=Zs.dot(ka);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ys,o);Va.subVectors(t,r);let m=Ys.dot(Va),v=Zs.dot(Va);if(v>=0&&m<=v)return e.copy(r);let _=m*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Zs,a);let g=h*v-m*u;if(g<=0&&u-h>=0&&m-v>=0)return Oh.subVectors(r,s),a=(u-h)/(u-h+(m-v)),e.copy(s).addScaledVector(Oh,a);let d=1/(g+_+f);return o=_*d,a=f*d,e.copy(n).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},mo={h:0,s:0,l:0};function Xa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=Lc(t,1),e=wn(e,0,1),n=wn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xa(o,r,t+1/3),this.g=Xa(o,r,t),this.b=Xa(o,r,t-1/3)}return Be.toWorkingColorSpace(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Be.fromWorkingColorSpace(Ln.copy(this),t),Math.round(wn(Ln.r*255,0,255))*65536+Math.round(wn(Ln.g*255,0,255))*256+Math.round(wn(Ln.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.fromWorkingColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.fromWorkingColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Mn){Be.fromWorkingColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(mo);let n=zr(es.h,mo.h,e),s=zr(es.s,mo.s,e),r=zr(es.l,mo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new de;de.NAMES=Bu;var Bd=0,Jn=class extends Hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=yr(),this.name="",this.blending=nr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==as&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rl&&(n.blendSrc=this.blendSrc),this.blendDst!==ol&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wi=class extends Jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var dn=new k,go=new ge,Je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),n=Fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),n=Fn(n,this.array),s=Fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),n=Fn(n,this.array),s=Fn(s,this.array),r=Fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yh&&(t.usage=this.usage),t}};var Xo=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $o=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=0,ei=new Qe,$a=new En,js=new k,Zn=new Ts,Dr=new Ts,yn=new k,Fe=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?$o:Xo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Zn.min,Dr.min),Zn.expandByPoint(yn),yn.addVectors(Zn.max,Dr.max),Zn.expandByPoint(yn)):(Zn.expandByPoint(Dr.min),Zn.expandByPoint(Dr.max))}Zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yn.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(t,c),yn.add(js)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new k,l[F]=new k;let c=new k,h=new k,u=new k,f=new ge,m=new ge,v=new ge,_=new k,g=new k;function d(F,x,M){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,F),m.fromBufferAttribute(r,x),v.fromBufferAttribute(r,M),h.sub(c),u.sub(c),m.sub(f),v.sub(f);let L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(L),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(L),a[F].add(_),a[x].add(_),a[M].add(_),l[F].add(g),l[x].add(g),l[M].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let F=0,x=C.length;F<x;++F){let M=C[F],L=M.start,H=M.count;for(let j=L,it=L+H;j<it;j+=3)d(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let T=new k,b=new k,z=new k,P=new k;function D(F){z.fromBufferAttribute(s,F),P.copy(z);let x=a[F];T.copy(x),T.sub(z.multiplyScalar(z.dot(x))).normalize(),b.crossVectors(P,x);let L=b.dot(l[F])<0?-1:1;o.setXYZW(F,T.x,T.y,T.z,L)}for(let F=0,x=C.length;F<x;++F){let M=C[F],L=M.start,H=M.count;for(let j=L,it=L+H;j<it;j+=3)D(t.getX(j+0)),D(t.getX(j+1)),D(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,m=t.count;f<m;f+=3){let v=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),m=0,v=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*h;for(let d=0;d<h;d++)f[v++]=c[m++]}return new Je(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zh=new Qe,vs=new cs,xo=new Cs,Bh=new k,_o=new k,vo=new k,yo=new k,qa=new k,Mo=new k,kh=new k,bo=new k,Ee=class extends En{constructor(t=new Fe,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(qa.fromBufferAttribute(u,t),o?Mo.addScaledVector(qa,h):Mo.addScaledVector(qa.sub(e),h))}e.add(Mo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(xo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(xo,Bh)===null||vs.origin.distanceToSquared(Bh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),vs.copy(t.ray).applyMatrix4(zh),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=f.length;v<_;v++){let g=f[v],d=o[g.materialIndex],C=Math.max(g.start,m.start),T=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let b=C,z=T;b<z;b+=3){let P=a.getX(b),D=a.getX(b+1),F=a.getX(b+2);s=So(this,d,t,n,c,h,u,P,D,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let g=v,d=_;g<d;g+=3){let C=a.getX(g),T=a.getX(g+1),b=a.getX(g+2);s=So(this,o,t,n,c,h,u,C,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=f.length;v<_;v++){let g=f[v],d=o[g.materialIndex],C=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=C,z=T;b<z;b+=3){let P=b,D=b+1,F=b+2;s=So(this,d,t,n,c,h,u,P,D,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let g=v,d=_;g<d;g+=3){let C=g,T=g+1,b=g+2;s=So(this,o,t,n,c,h,u,C,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Vd(i,t,e,n,s,r,o,a){let l;if(t.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===as,a),l===null)return null;bo.copy(a),bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:i}}function So(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,_o),i.getVertexPosition(l,vo),i.getVertexPosition(c,yo);let h=Vd(i,t,e,n,_o,vo,yo,kh);if(h){let u=new k;ss.getBarycoord(kh,_o,vo,yo,u),s&&(h.uv=ss.getInterpolatedAttribute(s,a,l,c,u,new ge)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,l,c,u,new ge)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};ss.getNormal(_o,vo,yo,f.normal),h.face=f,h.barycoord=u}return h}var Rs=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,m=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2));function v(_,g,d,C,T,b,z,P,D,F,x){let M=b/D,L=z/F,H=b/2,j=z/2,it=P/2,rt=D+1,J=F+1,ot=0,Y=0,mt=new k;for(let It=0;It<J;It++){let Vt=It*L-j;for(let Jt=0;Jt<rt;Jt++){let ut=Jt*M-H;mt[_]=ut*C,mt[g]=Vt*T,mt[d]=it,c.push(mt.x,mt.y,mt.z),mt[_]=0,mt[g]=0,mt[d]=P>0?1:-1,h.push(mt.x,mt.y,mt.z),u.push(Jt/D),u.push(1-It/F),ot+=1}}for(let It=0;It<F;It++)for(let Vt=0;Vt<D;Vt++){let Jt=f+Vt+rt*It,ut=f+Vt+rt*(It+1),V=f+(Vt+1)+rt*(It+1),K=f+(Vt+1)+rt*It;l.push(Jt,ut,K),l.push(ut,V,K),Y+=6}a.addGroup(m,Y,x),m+=Y,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function On(i){let t={};for(let e=0;e<i.length;e++){let n=dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var Gd={clone:dr,merge:On},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=Hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qo=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new k,Vh=new ge,Hh=new ge,Dn=class extends qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,Vh,Hh),e.subVectors(Hh,Vh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,Ks=1,$l=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Js,Ks,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Js,Ks,t,e);r.layers=this.layers,this.add(r);let o=new Dn(Js,Ks,t,e);o.layers=this.layers,this.add(o);let a=new Dn(Js,Ks,t,e);a.layers=this.layers,this.add(a);let l=new Dn(Js,Ks,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Yo=class extends jn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:lr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ql=class extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:rs});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=zn),new $l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ya=new k,$d=new k,qd=new Te,fi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ya.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qd.getNormalMatrix(t),s=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Cs,wo=new k,Wr=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],m=s[8],v=s[9],_=s[10],g=s[11],d=s[12],C=s[13],T=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,g-m,b-d).normalize(),n[1].setComponents(l+r,f+c,g+m,b+d).normalize(),n[2].setComponents(l+o,f+h,g+v,b+C).normalize(),n[3].setComponents(l-o,f-h,g-v,b-C).normalize(),n[4].setComponents(l-a,f-u,g-_,b-T).normalize(),e===Bi)n[5].setComponents(l+a,f+u,g+_,b+T).normalize();else if(e===Ho)n[5].setComponents(a,u,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<u.length;m++){let v=u[f],_=u[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,v=u.length;m<v;m++){let _=u[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Zo=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,m=[],v=[],_=[],g=[];for(let d=0;d<h;d++){let C=d*f-o;for(let T=0;T<c;T++){let b=T*u-r;v.push(b,-C,0),_.push(0,0,1),g.push(T/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let C=0;C<a;C++){let T=C+c*d,b=C+c*(d+1),z=C+1+c*(d+1),P=C+1+c*d;m.push(T,b,P),m.push(b,z,P)}this.setIndex(m),this.setAttribute("position",new Ue(v,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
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
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,cp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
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
}`,Op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,qp=`struct PhysicalMaterial {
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
}`,Yp=`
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sm=`#if defined( USE_POINTS_UV )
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
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,ng=`#define DISTANCE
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
}`,ig=`#define DISTANCE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define MATCAP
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
}`,dg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,Mg=`#define TOON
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
}`,bg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Zd,alphahash_pars_fragment:jd,alphamap_fragment:Jd,alphamap_pars_fragment:Kd,alphatest_fragment:Qd,alphatest_pars_fragment:tp,aomap_fragment:ep,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:op,bsdfs:ap,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:fp,clipping_planes_vertex:dp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:xp,common:_p,cube_uv_reflection_fragment:vp,defaultnormal_vertex:yp,displacementmap_pars_vertex:Mp,displacementmap_vertex:bp,emissivemap_fragment:Sp,emissivemap_pars_fragment:wp,colorspace_fragment:Ep,colorspace_pars_fragment:Ap,envmap_fragment:Tp,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Rp,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Vp,envmap_vertex:Ip,fog_vertex:Lp,fog_pars_vertex:Dp,fog_fragment:Up,fog_pars_fragment:Np,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:Op,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Bp,lights_pars_begin:kp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Wp,lights_phong_pars_fragment:Xp,lights_physical_fragment:$p,lights_physical_pars_fragment:qp,lights_fragment_begin:Yp,lights_fragment_maps:Zp,lights_fragment_end:jp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:tm,map_fragment:em,map_pars_fragment:nm,map_particle_fragment:im,map_particle_pars_fragment:sm,metalnessmap_fragment:rm,metalnessmap_pars_fragment:om,morphinstance_vertex:am,morphcolor_vertex:lm,morphnormal_vertex:cm,morphtarget_pars_vertex:hm,morphtarget_vertex:um,normal_fragment_begin:fm,normal_fragment_maps:dm,normal_pars_fragment:pm,normal_pars_vertex:mm,normal_vertex:gm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:ym,iridescence_pars_fragment:Mm,opaque_fragment:bm,packing:Sm,premultiplied_alpha_fragment:wm,project_vertex:Em,dithering_fragment:Am,dithering_pars_fragment:Tm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Im,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Um,skinning_pars_vertex:Nm,skinning_vertex:Fm,skinnormal_vertex:Om,specularmap_fragment:zm,specularmap_pars_fragment:Bm,tonemapping_fragment:km,tonemapping_pars_fragment:Vm,transmission_fragment:Hm,transmission_pars_fragment:Gm,uv_pars_fragment:Wm,uv_pars_vertex:Xm,uv_vertex:$m,worldpos_vertex:qm,background_vert:Ym,background_frag:Zm,backgroundCube_vert:jm,backgroundCube_frag:Jm,cube_vert:Km,cube_frag:Qm,depth_vert:tg,depth_frag:eg,distanceRGBA_vert:ng,distanceRGBA_frag:ig,equirect_vert:sg,equirect_frag:rg,linedashed_vert:og,linedashed_frag:ag,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:hg,meshlambert_frag:ug,meshmatcap_vert:fg,meshmatcap_frag:dg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:xg,meshphysical_vert:_g,meshphysical_frag:vg,meshtoon_vert:yg,meshtoon_frag:Mg,points_vert:bg,points_frag:Sg,shadow_vert:wg,shadow_frag:Eg,sprite_vert:Ag,sprite_frag:Tg},Zt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},Mi={basic:{uniforms:On([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:On([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new de(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:On([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:On([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:On([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new de(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:On([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:On([Zt.points,Zt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:On([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:On([Zt.common,Zt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:On([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:On([Zt.sprite,Zt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:On([Zt.common,Zt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:On([Zt.lights,Zt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};Mi.physical={uniforms:On([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var Eo={r:0,b:0,g:0},Ms=new mi,Cg=new Qe;function Rg(i,t,e,n,s,r,o){let a=new de(0),l=r===!0?0:1,c,h,u=null,f=0,m=null;function v(C){let T=C.isScene===!0?C.background:null;return T&&T.isTexture&&(T=(C.backgroundBlurriness>0?e:t).get(T)),T}function _(C){let T=!1,b=v(C);b===null?d(a,l):b&&b.isColor&&(d(b,1),T=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(C,T){let b=v(T);b&&(b.isCubeTexture||b.mapping===pa)?(h===void 0&&(h=new Ee(new Rs(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:dr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(T.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(Ms)),h.material.toneMapped=Be.getTransfer(b.colorSpace)!==Ze,(u!==b||f!==b.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,m=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ee(new Zo(2,2),new si({name:"BackgroundMaterial",uniforms:dr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Be.getTransfer(b.colorSpace)!==Ze,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,m=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function d(C,T){C.getRGB(Eo,ku(i)),n.buffers.color.setClear(Eo.r,Eo.g,Eo.b,T,o)}return{getClearColor:function(){return a},setClearColor:function(C,T=1){a.set(C),l=T,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,d(a,l)},render:_,addToRenderList:g}}function Pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,L,H,j,it){let rt=!1,J=u(j,H,L);r!==J&&(r=J,c(r.object)),rt=m(M,j,H,it),rt&&v(M,j,H,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(rt||o)&&(o=!1,b(M,L,H,j),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,H){let j=H.wireframe===!0,it=n[M.id];it===void 0&&(it={},n[M.id]=it);let rt=it[L.id];rt===void 0&&(rt={},it[L.id]=rt);let J=rt[j];return J===void 0&&(J=f(l()),rt[j]=J),J}function f(M){let L=[],H=[],j=[];for(let it=0;it<e;it++)L[it]=0,H[it]=0,j[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:j,object:M,attributes:{},index:null}}function m(M,L,H,j){let it=r.attributes,rt=L.attributes,J=0,ot=H.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let It=it[Y],Vt=rt[Y];if(Vt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Vt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Vt=M.instanceColor)),It===void 0||It.attribute!==Vt||Vt&&It.data!==Vt.data)return!0;J++}return r.attributesNum!==J||r.index!==j}function v(M,L,H,j){let it={},rt=L.attributes,J=0,ot=H.getAttributes();for(let Y in ot)if(ot[Y].location>=0){let It=rt[Y];It===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(It=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(It=M.instanceColor));let Vt={};Vt.attribute=It,It&&It.data&&(Vt.data=It.data),it[Y]=Vt,J++}r.attributes=it,r.attributesNum=J,r.index=j}function _(){let M=r.newAttributes;for(let L=0,H=M.length;L<H;L++)M[L]=0}function g(M){d(M,0)}function d(M,L){let H=r.newAttributes,j=r.enabledAttributes,it=r.attributeDivisors;H[M]=1,j[M]===0&&(i.enableVertexAttribArray(M),j[M]=1),it[M]!==L&&(i.vertexAttribDivisor(M,L),it[M]=L)}function C(){let M=r.newAttributes,L=r.enabledAttributes;for(let H=0,j=L.length;H<j;H++)L[H]!==M[H]&&(i.disableVertexAttribArray(H),L[H]=0)}function T(M,L,H,j,it,rt,J){J===!0?i.vertexAttribIPointer(M,L,H,it,rt):i.vertexAttribPointer(M,L,H,j,it,rt)}function b(M,L,H,j){_();let it=j.attributes,rt=H.getAttributes(),J=L.defaultAttributeValues;for(let ot in rt){let Y=rt[ot];if(Y.location>=0){let mt=it[ot];if(mt===void 0&&(ot==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),ot==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),mt!==void 0){let It=mt.normalized,Vt=mt.itemSize,Jt=t.get(mt);if(Jt===void 0)continue;let ut=Jt.buffer,V=Jt.type,K=Jt.bytesPerElement,U=V===i.INT||V===i.UNSIGNED_INT||mt.gpuType===Ec;if(mt.isInterleavedBufferAttribute){let I=mt.data,B=I.stride,W=mt.offset;if(I.isInstancedInterleavedBuffer){for(let et=0;et<Y.locationSize;et++)d(Y.location+et,I.meshPerAttribute);M.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let et=0;et<Y.locationSize;et++)g(Y.location+et);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let et=0;et<Y.locationSize;et++)T(Y.location+et,Vt/Y.locationSize,V,It,B*K,(W+Vt/Y.locationSize*et)*K,U)}else{if(mt.isInstancedBufferAttribute){for(let I=0;I<Y.locationSize;I++)d(Y.location+I,mt.meshPerAttribute);M.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let I=0;I<Y.locationSize;I++)g(Y.location+I);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let I=0;I<Y.locationSize;I++)T(Y.location+I,Vt/Y.locationSize,V,It,Vt*K,Vt/Y.locationSize*I*K,U)}}else if(J!==void 0){let It=J[ot];if(It!==void 0)switch(It.length){case 2:i.vertexAttrib2fv(Y.location,It);break;case 3:i.vertexAttrib3fv(Y.location,It);break;case 4:i.vertexAttrib4fv(Y.location,It);break;default:i.vertexAttrib1fv(Y.location,It)}}}}C()}function z(){F();for(let M in n){let L=n[M];for(let H in L){let j=L[H];for(let it in j)h(j[it].object),delete j[it];delete L[H]}delete n[M]}}function P(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let H in L){let j=L[H];for(let it in j)h(j[it].object),delete j[it];delete L[H]}delete n[M.id]}function D(M){for(let L in n){let H=n[L];if(H[M.id]===void 0)continue;let j=H[M.id];for(let it in j)h(j[it].object),delete j[it];delete H[M.id]}}function F(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:x,dispose:z,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:g,disableUnusedAttributes:C}}function Ig(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v];e.update(m,n,1)}function l(c,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)o(c[v],h[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let v=0;for(let _=0;_<u;_++)v+=h[_]*f[_];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==di&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let F=D===Yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Vi&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==zi&&!F)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=v>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:C,maxVaryings:T,maxFragmentUniforms:b,vertexTextures:z,maxSamples:P}}function Dg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fi,a=new Te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let v=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||v===null||v.length===0||r&&!g)r?h(null):c();else{let C=r?0:n,T=C*4,b=d.clippingState||null;l.value=b,b=h(v,f,T,m);for(let z=0;z!==T;++z)b[z]=e[z];d.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,v){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,v!==!0||g===null){let d=m+_*4,C=f.matrixWorldInverse;a.getNormalMatrix(C),(g===null||g.length<d)&&(g=new Float32Array(d));for(let T=0,b=m;T!==_;++T,b+=4)o.copy(u[T]).applyMatrix4(C,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Ug(i){let t=new WeakMap;function e(o,a){return a===pl?o.mapping=lr:a===ml&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===pl||a===ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ql(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var jo=class extends qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},er=4,Gh=[.125,.215,.35,.446,.526,.582],Es=20,Za=new jo,Wh=new de,ja=null,Ja=0,Ka=0,Qa=!1,Ss=(1+Math.sqrt(5))/2,Qs=1/Ss,Xh=[new k(-Ss,Qs,0),new k(Ss,Qs,0),new k(-Qs,0,Ss),new k(Qs,0,Ss),new k(0,Ss,-Qs),new k(0,Ss,Qs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],pr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ja=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Ja,Ka),this._renderer.xr.enabled=Qa,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Yr,format:di,colorSpace:vr,depthBuffer:!1},s=$h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ng(r)),this._blurMaterial=Fg(r,t,e)}return s}_compileMaterial(t){let e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,Za)}_sceneToCubeUV(t,e,n,s){let a=new Dn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wh),h.toneMapping=os,h.autoClear=!1;let m=new wi({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),v=new Ee(new Rs,m),_=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,_=!0):(m.color.copy(Wh),_=!0);for(let d=0;d<6;d++){let C=d%3;C===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):C===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let T=this._cubeSize;Ao(s,C*T,d>2?T:0,T,T),h.setRenderTarget(s),_&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===lr||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ao(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Za)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xh[(s-r-1)%Xh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ee(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Es-1),_=r/v,g=isFinite(r)?1+Math.floor(h*_):Es;g>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Es}`);let d=[],C=0;for(let D=0;D<Es;++D){let F=D/_,x=Math.exp(-F*F/2);d.push(x),D===0?C+=x:D<g&&(C+=2*x)}for(let D=0;D<d.length;D++)d[D]=d[D]/C;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=v,f.mipInt.value=T-n;let b=this._sizeLods[s],z=3*b*(s>T-er?s-T+er:0),P=4*(this._cubeSize-b);Ao(e,z,P,3*b,2*b),l.setRenderTarget(e),l.render(u,Za)}};function Ng(i){let t=[],e=[],n=[],s=i,r=i-er+1+Gh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-er?l=Gh[o-i+er-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,v=6,_=3,g=2,d=1,C=new Float32Array(_*v*m),T=new Float32Array(g*v*m),b=new Float32Array(d*v*m);for(let P=0;P<m;P++){let D=P%3*2/3-1,F=P>2?0:-1,x=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];C.set(x,_*v*P),T.set(f,g*v*P);let M=[P,P,P,P,P,P];b.set(M,d*v*P)}let z=new Fe;z.setAttribute("position",new Je(C,_)),z.setAttribute("uv",new Je(T,g)),z.setAttribute("faceIndex",new Je(b,d)),t.push(z),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $h(i,t,e){let n=new Gi(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fg(i,t,e){let n=new Float32Array(Es),s=new k(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function qh(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Yh(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function Og(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===pl||l===ml,h=l===lr||l===cr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new pr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new pr(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function zg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let _=f.morphAttributes[v];for(let g=0,d=_.length;g<d;g++)t.remove(_[g])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let v in f)t.update(f[v],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let v in m){let _=m[v];for(let g=0,d=_.length;g<d;g++)t.update(_[g],i.ARRAY_BUFFER)}}function c(u){let f=[],m=u.index,v=u.attributes.position,_=0;if(m!==null){let C=m.array;_=m.version;for(let T=0,b=C.length;T<b;T+=3){let z=C[T+0],P=C[T+1],D=C[T+2];f.push(z,P,P,D,D,z)}}else if(v!==void 0){let C=v.array;_=v.version;for(let T=0,b=C.length/3-1;T<b;T+=3){let z=T+0,P=T+1,D=T+2;f.push(z,P,P,D,D,z)}}else return;let g=new(zu(f)?$o:Xo)(f,1);g.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function kg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function c(f,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,f*o,v),e.update(m,n,v))}function h(f,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,v);let g=0;for(let d=0;d<v;d++)g+=m[d];e.update(g,n,1)}function u(f,m,v,_){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,v);let d=0;for(let C=0;C<v;C++)d+=m[C]*_[C];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hg(i,t,e){let n=new WeakMap,s=new je;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let x=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],T=0;m===!0&&(T=1),v===!0&&(T=2),_===!0&&(T=3);let b=a.attributes.position.count*T,z=1;b>t.maxTextureSize&&(z=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let P=new Float32Array(b*z*4*u),D=new Wo(P,b,z,u);D.type=zi,D.needsUpdate=!0;let F=T*4;for(let M=0;M<u;M++){let L=g[M],H=d[M],j=C[M],it=b*z*4*M;for(let rt=0;rt<L.count;rt++){let J=rt*F;m===!0&&(s.fromBufferAttribute(L,rt),P[it+J+0]=s.x,P[it+J+1]=s.y,P[it+J+2]=s.z,P[it+J+3]=0),v===!0&&(s.fromBufferAttribute(H,rt),P[it+J+4]=s.x,P[it+J+5]=s.y,P[it+J+6]=s.z,P[it+J+7]=0),_===!0&&(s.fromBufferAttribute(j,rt),P[it+J+8]=s.x,P[it+J+9]=s.y,P[it+J+10]=s.z,P[it+J+11]=j.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new ge(b,z)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Gg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Jo=class extends jn{constructor(t,e,n,s,r,o,a,l,c,h=ir){if(h!==ir&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ir&&(n=As),n===void 0&&h===fr&&(n=ur),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Gn,this.minFilter=l!==void 0?l:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hu=new jn,Zh=new Jo(1,1),Gu=new Wo,Wu=new Xl,Xu=new Yo,jh=[],Jh=[],Kh=new Float32Array(16),Qh=new Float32Array(9),tu=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jh[s];if(r===void 0&&(r=new Float32Array(s),jh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=Jh[t];e===void 0&&(e=new Int32Array(t),Jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function Yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;tu.set(n),i.uniformMatrix2fv(this.addr,!1,tu),gn(e,n)}}function Zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Qh.set(n),i.uniformMatrix3fv(this.addr,!1,Qh),gn(e,n)}}function jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Kh.set(n),i.uniformMatrix4fv(this.addr,!1,Kh),gn(e,n)}}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function e0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function r0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zh.compareFunction=Fu,r=Zh):r=Hu,e.setTexture2D(t||r,s)}function o0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wu,s)}function a0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xu,s)}function l0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gu,s)}function c0(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return $g;case 35666:return qg;case 35674:return Yg;case 35675:return Zg;case 35676:return jg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return Qg;case 35669:case 35673:return t0;case 5125:return e0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(i,t){i.uniform1fv(this.addr,t)}function u0(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function f0(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function d0(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function p0(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function m0(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function g0(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x0(i,t){i.uniform1iv(this.addr,t)}function _0(i,t){i.uniform2iv(this.addr,t)}function v0(i,t){i.uniform3iv(this.addr,t)}function y0(i,t){i.uniform4iv(this.addr,t)}function M0(i,t){i.uniform1uiv(this.addr,t)}function b0(i,t){i.uniform2uiv(this.addr,t)}function S0(i,t){i.uniform3uiv(this.addr,t)}function w0(i,t){i.uniform4uiv(this.addr,t)}function E0(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hu,r[o])}function A0(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wu,r[o])}function T0(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xu,r[o])}function C0(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gu,r[o])}function R0(i){switch(i){case 5126:return h0;case 35664:return u0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return x0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return y0;case 5125:return M0;case 36294:return b0;case 36295:return S0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return C0}}var Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c0(e.type)}},Zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R0(e.type)}},jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function eu(i,t){i.seq.push(t),i.map[t.id]=t}function P0(i,t,e){let n=i.name,s=n.length;for(tl.lastIndex=0;;){let r=tl.exec(n),o=tl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){eu(e,c===void 0?new Yl(a,i,t):new Zl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new jl(a),eu(e,u)),e=u}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);P0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function nu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I0=37297,L0=0;function D0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var iu=new Te;function U0(i){Be._getMatrix(iu,Be.workingColorSpace,i);let t=`mat3( ${iu.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function su(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+D0(i.getShaderSource(t),o)}else return s}function N0(i,t){let e=U0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F0(i,t){let e;switch(t){case qf:e="Linear";break;case Yf:e="Reinhard";break;case Zf:e="Cineon";break;case wc:e="ACESFilmic";break;case Jf:e="AgX";break;case Kf:e="Neutral";break;case jf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var To=new k;function O0(){Be.getLuminanceCoefficients(To);let i=To.x.toFixed(4),t=To.y.toFixed(4),e=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function B0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Or(i){return i!==""}function ru(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ou(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(V0,G0)}var H0=new Map;function G0(i,t){let e=Pe[t];if(e===void 0){let n=H0.get(t);if(n!==void 0)e=Pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(i){return i.replace(W0,X0)}function X0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function q0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Y0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:t="ENVMAP_MODE_REFRACTION";break}return t}function Z0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sc:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case $f:t="ENVMAP_BLENDING_ADD";break}return t}function j0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function J0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$0(e),c=q0(e),h=Y0(e),u=Z0(e),f=j0(e),m=z0(e),v=B0(r),_=s.createProgram(),g,d,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Or).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Or).join(`
`),d.length>0&&(d+=`
`)):(g=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),d=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?Pe.tonemapping_pars_fragment:"",e.toneMapping!==os?F0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,N0("linearToOutputTexel",e.outputColorSpace),O0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),o=Jl(o),o=ru(o,e),o=ou(o,e),a=Jl(a),a=ru(a,e),a=ou(a,e),o=au(o),a=au(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=C+g+o,b=C+d+a,z=nu(s,s.VERTEX_SHADER,T),P=nu(s,s.FRAGMENT_SHADER,b);s.attachShader(_,z),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(L){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(_).trim(),j=s.getShaderInfoLog(z).trim(),it=s.getShaderInfoLog(P).trim(),rt=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,z,P);else{let ot=su(s,z,"vertex"),Y=su(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+ot+`
`+Y)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(j===""||it==="")&&(J=!1);J&&(L.diagnostics={runnable:rt,programLog:H,vertexShader:{log:j,prefix:g},fragmentShader:{log:it,prefix:d}})}s.deleteShader(z),s.deleteShader(P),F=new or(s,_),x=k0(s,_)}let F;this.getUniforms=function(){return F===void 0&&D(this),F};let x;this.getAttributes=function(){return x===void 0&&D(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,I0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=z,this.fragmentShader=P,this}var K0=0,Kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ql(t),e.set(t,n)),n}},Ql=class{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}};function Q0(i,t,e,n,s,r,o){let a=new Gr,l=new Kl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,M,L,H,j){let it=H.fog,rt=j.geometry,J=x.isMeshStandardMaterial?H.environment:null,ot=(x.isMeshStandardMaterial?e:t).get(x.envMap||J),Y=ot&&ot.mapping===pa?ot.image.height:null,mt=v[x.type];x.precision!==null&&(m=s.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));let It=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Vt=It!==void 0?It.length:0,Jt=0;rt.morphAttributes.position!==void 0&&(Jt=1),rt.morphAttributes.normal!==void 0&&(Jt=2),rt.morphAttributes.color!==void 0&&(Jt=3);let ut,V,K,U;if(mt){let oe=Mi[mt];ut=oe.vertexShader,V=oe.fragmentShader}else ut=x.vertexShader,V=x.fragmentShader,l.update(x),K=l.getVertexShaderID(x),U=l.getFragmentShaderID(x);let I=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),W=j.isInstancedMesh===!0,et=j.isBatchedMesh===!0,$=!!x.map,tt=!!x.matcap,gt=!!ot,R=!!x.aoMap,Rt=!!x.lightMap,Ct=!!x.bumpMap,vt=!!x.normalMap,Bt=!!x.displacementMap,Wt=!!x.emissiveMap,Pt=!!x.metalnessMap,E=!!x.roughnessMap,y=x.anisotropy>0,G=x.clearcoat>0,pt=x.dispersion>0,St=x.iridescence>0,yt=x.sheen>0,te=x.transmission>0,kt=y&&!!x.anisotropyMap,Ht=G&&!!x.clearcoatMap,Ce=G&&!!x.clearcoatNormalMap,Nt=G&&!!x.clearcoatRoughnessMap,Qt=St&&!!x.iridescenceMap,ce=St&&!!x.iridescenceThicknessMap,fe=yt&&!!x.sheenColorMap,ne=yt&&!!x.sheenRoughnessMap,De=!!x.specularMap,Se=!!x.specularColorMap,We=!!x.specularIntensityMap,X=te&&!!x.transmissionMap,$t=te&&!!x.thicknessMap,xt=!!x.gradientMap,Tt=!!x.alphaMap,Kt=x.alphaTest>0,qt=!!x.alphaHash,xe=!!x.extensions,en=os;x.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(en=i.toneMapping);let _n={shaderID:mt,shaderType:x.type,shaderName:x.name,vertexShader:ut,fragmentShader:V,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:U,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:et,batchingColor:et&&j._colorsTexture!==null,instancing:W,instancingColor:W&&j.instanceColor!==null,instancingMorph:W&&j.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:vr,alphaToCoverage:!!x.alphaToCoverage,map:$,matcap:tt,envMap:gt,envMapMode:gt&&ot.mapping,envMapCubeUVHeight:Y,aoMap:R,lightMap:Rt,bumpMap:Ct,normalMap:vt,displacementMap:f&&Bt,emissiveMap:Wt,normalMapObjectSpace:vt&&x.normalMapType===nd,normalMapTangentSpace:vt&&x.normalMapType===Ic,metalnessMap:Pt,roughnessMap:E,anisotropy:y,anisotropyMap:kt,clearcoat:G,clearcoatMap:Ht,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Nt,dispersion:pt,iridescence:St,iridescenceMap:Qt,iridescenceThicknessMap:ce,sheen:yt,sheenColorMap:fe,sheenRoughnessMap:ne,specularMap:De,specularColorMap:Se,specularIntensityMap:We,transmission:te,transmissionMap:X,thicknessMap:$t,gradientMap:xt,opaque:x.transparent===!1&&x.blending===nr&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Kt,alphaHash:qt,combine:x.combine,mapUv:$&&_(x.map.channel),aoMapUv:R&&_(x.aoMap.channel),lightMapUv:Rt&&_(x.lightMap.channel),bumpMapUv:Ct&&_(x.bumpMap.channel),normalMapUv:vt&&_(x.normalMap.channel),displacementMapUv:Bt&&_(x.displacementMap.channel),emissiveMapUv:Wt&&_(x.emissiveMap.channel),metalnessMapUv:Pt&&_(x.metalnessMap.channel),roughnessMapUv:E&&_(x.roughnessMap.channel),anisotropyMapUv:kt&&_(x.anisotropyMap.channel),clearcoatMapUv:Ht&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&_(x.sheenRoughnessMap.channel),specularMapUv:De&&_(x.specularMap.channel),specularColorMapUv:Se&&_(x.specularColorMap.channel),specularIntensityMapUv:We&&_(x.specularIntensityMap.channel),transmissionMapUv:X&&_(x.transmissionMap.channel),thicknessMapUv:$t&&_(x.thicknessMap.channel),alphaMapUv:Tt&&_(x.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(vt||y),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!rt.attributes.uv&&($||Tt),fog:!!it,useFog:x.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:B,skinning:j.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:Jt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:en,decodeVideoTexture:$&&x.map.isVideoTexture===!0&&Be.getTransfer(x.map.colorSpace)===Ze,decodeVideoTextureEmissive:Wt&&x.emissiveMap.isVideoTexture===!0&&Be.getTransfer(x.emissiveMap.colorSpace)===Ze,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ni,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return _n.vertexUv1s=c.has(1),_n.vertexUv2s=c.has(2),_n.vertexUv3s=c.has(3),c.clear(),_n}function d(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)M.push(L),M.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(C(M,x),T(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function C(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function T(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),x.push(a.mask)}function b(x){let M=v[x.type],L;if(M){let H=Mi[M];L=Gd.clone(H.uniforms)}else L=x.uniforms;return L}function z(x,M){let L;for(let H=0,j=h.length;H<j;H++){let it=h[H];if(it.cacheKey===M){L=it,++L.usedTimes;break}}return L===void 0&&(L=new J0(i,M,x,r),h.push(L)),L}function P(x){if(--x.usedTimes===0){let M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function D(x){l.remove(x)}function F(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:b,acquireProgram:z,releaseProgram:P,releaseShaderCache:D,programs:h,dispose:F}}function t1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function e1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,m,v,_,g){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:v,renderOrder:u.renderOrder,z:_,group:g},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=_,d.group=g),t++,d}function a(u,f,m,v,_,g){let d=o(u,f,m,v,_,g);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(u,f,m,v,_,g){let d=o(u,f,m,v,_,g);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||e1),n.length>1&&n.sort(f||cu),s.length>1&&s.sort(f||cu)}function h(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function n1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new hu,i.set(n,[o])):s>=r.length?(o=new hu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function i1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new de};break;case"SpotLight":e={position:new k,direction:new k,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function s1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var r1=0;function o1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function a1(i){let t=new i1,e=s1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Qe,o=new Qe;function a(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let m=0,v=0,_=0,g=0,d=0,C=0,T=0,b=0,z=0,P=0,D=0;c.sort(o1);for(let x=0,M=c.length;x<M;x++){let L=c[x],H=L.color,j=L.intensity,it=L.distance,rt=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=H.r*j,u+=H.g*j,f+=H.b*j;else if(L.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(L.sh.coefficients[J],j);D++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ot=L.shadow,Y=e.get(L);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=L.shadow.matrix,C++}n.directional[m]=J,m++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(H).multiplyScalar(j),J.distance=it,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[_]=J;let ot=L.shadow;if(L.map&&(n.spotLightMap[z]=L.map,z++,ot.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[_]=ot.matrix,L.castShadow){let Y=e.get(L);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=rt,b++}_++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(H).multiplyScalar(j),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=J,g++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let ot=L.shadow,Y=e.get(L);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,Y.shadowCameraNear=ot.camera.near,Y.shadowCameraFar=ot.camera.far,n.pointShadow[v]=Y,n.pointShadowMap[v]=rt,n.pointShadowMatrix[v]=L.shadow.matrix,T++}n.point[v]=J,v++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(j),J.groundColor.copy(L.groundColor).multiplyScalar(j),n.hemi[d]=J,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let F=n.hash;(F.directionalLength!==m||F.pointLength!==v||F.spotLength!==_||F.rectAreaLength!==g||F.hemiLength!==d||F.numDirectionalShadows!==C||F.numPointShadows!==T||F.numSpotShadows!==b||F.numSpotMaps!==z||F.numLightProbes!==D)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=b+z-P,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=D,F.directionalLength=m,F.pointLength=v,F.spotLength=_,F.rectAreaLength=g,F.hemiLength=d,F.numDirectionalShadows=C,F.numPointShadows=T,F.numSpotShadows=b,F.numSpotMaps=z,F.numLightProbes=D,n.version=r1++)}function l(c,h){let u=0,f=0,m=0,v=0,_=0,g=h.matrixWorldInverse;for(let d=0,C=c.length;d<C;d++){let T=c[d];if(T.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(T.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(T.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(T.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){let b=n.hemi[_];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function uu(i){let t=new a1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function l1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new uu(i),t.set(s,[a])):r>=o.length?(a=new uu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var tc=class extends Jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ec=class extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h1=`uniform sampler2D shadow_pass;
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
}`;function u1(i,t,e){let n=new Wr,s=new ge,r=new ge,o=new je,a=new tc({depthPacking:ed}),l=new ec,c={},h=e.maxTextureSize,u={[as]:bn,[bn]:as,[ni]:ni},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:c1,fragmentShader:h1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let v=new Fe;v.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ee(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wu;let d=this.type;this.render=function(P,D,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;let x=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(rs),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let j=d!==Oi&&this.type===Oi,it=d===Oi&&this.type!==Oi;for(let rt=0,J=P.length;rt<J;rt++){let ot=P[rt],Y=ot.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let mt=Y.getFrameExtents();if(s.multiply(mt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,Y.mapSize.y=r.y)),Y.map===null||j===!0||it===!0){let Vt=this.type!==Oi?{minFilter:Gn,magFilter:Gn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Gi(s.x,s.y,Vt),Y.map.texture.name=ot.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let It=Y.getViewportCount();for(let Vt=0;Vt<It;Vt++){let Jt=Y.getViewport(Vt);o.set(r.x*Jt.x,r.y*Jt.y,r.x*Jt.z,r.y*Jt.w),H.viewport(o),Y.updateMatrices(ot,Vt),n=Y.getFrustum(),b(D,F,Y.camera,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===Oi&&C(Y,F),Y.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(x,M,L)};function C(P,D){let F=t.update(_);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Gi(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(D,null,F,f,_,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(D,null,F,m,_,null)}function T(P,D,F,x){let M=null,L=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)M=L;else if(M=F.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let H=M.uuid,j=D.uuid,it=c[H];it===void 0&&(it={},c[H]=it);let rt=it[j];rt===void 0&&(rt=M.clone(),it[j]=rt,D.addEventListener("dispose",z)),M=rt}if(M.visible=D.visible,M.wireframe=D.wireframe,x===Oi?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:u[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=i.properties.get(M);H.light=F}return M}function b(P,D,F,x,M){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&M===Oi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);let j=t.update(P),it=P.material;if(Array.isArray(it)){let rt=j.groups;for(let J=0,ot=rt.length;J<ot;J++){let Y=rt[J],mt=it[Y.materialIndex];if(mt&&mt.visible){let It=T(P,mt,x,M);P.onBeforeShadow(i,P,D,F,j,It,Y),i.renderBufferDirect(F,null,j,It,P,Y),P.onAfterShadow(i,P,D,F,j,It,Y)}}}else if(it.visible){let rt=T(P,it,x,M);P.onBeforeShadow(i,P,D,F,j,rt,null),i.renderBufferDirect(F,null,j,rt,P,null),P.onAfterShadow(i,P,D,F,j,rt,null)}}let H=P.children;for(let j=0,it=H.length;j<it;j++)b(H[j],D,F,x,M)}function z(P){P.target.removeEventListener("dispose",z);for(let F in c){let x=c[F],M=P.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}var f1={[al]:ll,[cl]:fl,[hl]:dl,[ar]:ul,[ll]:al,[fl]:cl,[dl]:hl,[ul]:ar};function d1(i,t){function e(){let X=!1,$t=new je,xt=null,Tt=new je(0,0,0,0);return{setMask:function(Kt){xt!==Kt&&!X&&(i.colorMask(Kt,Kt,Kt,Kt),xt=Kt)},setLocked:function(Kt){X=Kt},setClear:function(Kt,qt,xe,en,_n){_n===!0&&(Kt*=en,qt*=en,xe*=en),$t.set(Kt,qt,xe,en),Tt.equals($t)===!1&&(i.clearColor(Kt,qt,xe,en),Tt.copy($t))},reset:function(){X=!1,xt=null,Tt.set(-1,0,0,0)}}}function n(){let X=!1,$t=!1,xt=null,Tt=null,Kt=null;return{setReversed:function(qt){if($t!==qt){let xe=t.get("EXT_clip_control");$t?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT);let en=Kt;Kt=null,this.setClear(en)}$t=qt},getReversed:function(){return $t},setTest:function(qt){qt?I(i.DEPTH_TEST):B(i.DEPTH_TEST)},setMask:function(qt){xt!==qt&&!X&&(i.depthMask(qt),xt=qt)},setFunc:function(qt){if($t&&(qt=f1[qt]),Tt!==qt){switch(qt){case al:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=qt}},setLocked:function(qt){X=qt},setClear:function(qt){Kt!==qt&&($t&&(qt=1-qt),i.clearDepth(qt),Kt=qt)},reset:function(){X=!1,xt=null,Tt=null,Kt=null,$t=!1}}}function s(){let X=!1,$t=null,xt=null,Tt=null,Kt=null,qt=null,xe=null,en=null,_n=null;return{setTest:function(oe){X||(oe?I(i.STENCIL_TEST):B(i.STENCIL_TEST))},setMask:function(oe){$t!==oe&&!X&&(i.stencilMask(oe),$t=oe)},setFunc:function(oe,Tn,kn){(xt!==oe||Tt!==Tn||Kt!==kn)&&(i.stencilFunc(oe,Tn,kn),xt=oe,Tt=Tn,Kt=kn)},setOp:function(oe,Tn,kn){(qt!==oe||xe!==Tn||en!==kn)&&(i.stencilOp(oe,Tn,kn),qt=oe,xe=Tn,en=kn)},setLocked:function(oe){X=oe},setClear:function(oe){_n!==oe&&(i.clearStencil(oe),_n=oe)},reset:function(){X=!1,$t=null,xt=null,Tt=null,Kt=null,qt=null,xe=null,en=null,_n=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,m=[],v=null,_=!1,g=null,d=null,C=null,T=null,b=null,z=null,P=null,D=new de(0,0,0),F=0,x=!1,M=null,L=null,H=null,j=null,it=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ot=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=ot>=1):Y.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=ot>=2);let mt=null,It={},Vt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),ut=new je().fromArray(Vt),V=new je().fromArray(Jt);function K(X,$t,xt,Tt){let Kt=new Uint8Array(4),qt=i.createTexture();i.bindTexture(X,qt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<xt;xe++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D($t,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,Kt):i.texImage2D($t+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Kt);return qt}let U={};U[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),I(i.DEPTH_TEST),o.setFunc(ar),Ct(!1),vt(fh),I(i.CULL_FACE),R(rs);function I(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function B(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function W(X,$t){return u[X]!==$t?(i.bindFramebuffer(X,$t),u[X]=$t,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$t),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$t),!0):!1}function et(X,$t){let xt=m,Tt=!1;if(X){xt=f.get($t),xt===void 0&&(xt=[],f.set($t,xt));let Kt=X.textures;if(xt.length!==Kt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,xe=Kt.length;qt<xe;qt++)xt[qt]=i.COLOR_ATTACHMENT0+qt;xt.length=Kt.length,Tt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(xt)}function $(X){return v!==X?(i.useProgram(X),v=X,!0):!1}let tt={[ws]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};tt[Pf]=i.MIN,tt[If]=i.MAX;let gt={[Lf]:i.ZERO,[Df]:i.ONE,[Uf]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function R(X,$t,xt,Tt,Kt,qt,xe,en,_n,oe){if(X===rs){_===!0&&(B(i.BLEND),_=!1);return}if(_===!1&&(I(i.BLEND),_=!0),X!==Tf){if(X!==g||oe!==x){if((d!==ws||b!==ws)&&(i.blendEquation(i.FUNC_ADD),d=ws,b=ws),oe)switch(X){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}C=null,T=null,z=null,P=null,D.set(0,0,0),F=0,g=X,x=oe}return}Kt=Kt||$t,qt=qt||xt,xe=xe||Tt,($t!==d||Kt!==b)&&(i.blendEquationSeparate(tt[$t],tt[Kt]),d=$t,b=Kt),(xt!==C||Tt!==T||qt!==z||xe!==P)&&(i.blendFuncSeparate(gt[xt],gt[Tt],gt[qt],gt[xe]),C=xt,T=Tt,z=qt,P=xe),(en.equals(D)===!1||_n!==F)&&(i.blendColor(en.r,en.g,en.b,_n),D.copy(en),F=_n),g=X,x=!1}function Rt(X,$t){X.side===ni?B(i.CULL_FACE):I(i.CULL_FACE);let xt=X.side===bn;$t&&(xt=!xt),Ct(xt),X.blending===nr&&X.transparent===!1?R(rs):R(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Tt=X.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Wt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?I(i.SAMPLE_ALPHA_TO_COVERAGE):B(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(X){M!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),M=X)}function vt(X){X!==Ef?(I(i.CULL_FACE),X!==L&&(X===fh?i.cullFace(i.BACK):X===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):B(i.CULL_FACE),L=X}function Bt(X){X!==H&&(J&&i.lineWidth(X),H=X)}function Wt(X,$t,xt){X?(I(i.POLYGON_OFFSET_FILL),(j!==$t||it!==xt)&&(i.polygonOffset($t,xt),j=$t,it=xt)):B(i.POLYGON_OFFSET_FILL)}function Pt(X){X?I(i.SCISSOR_TEST):B(i.SCISSOR_TEST)}function E(X){X===void 0&&(X=i.TEXTURE0+rt-1),mt!==X&&(i.activeTexture(X),mt=X)}function y(X,$t,xt){xt===void 0&&(mt===null?xt=i.TEXTURE0+rt-1:xt=mt);let Tt=It[xt];Tt===void 0&&(Tt={type:void 0,texture:void 0},It[xt]=Tt),(Tt.type!==X||Tt.texture!==$t)&&(mt!==xt&&(i.activeTexture(xt),mt=xt),i.bindTexture(X,$t||U[X]),Tt.type=X,Tt.texture=$t)}function G(){let X=It[mt];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function pt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function te(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ce(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Qt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(X){ut.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),ut.copy(X))}function ne(X){V.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),V.copy(X))}function De(X,$t){let xt=c.get($t);xt===void 0&&(xt=new WeakMap,c.set($t,xt));let Tt=xt.get(X);Tt===void 0&&(Tt=i.getUniformBlockIndex($t,X.name),xt.set(X,Tt))}function Se(X,$t){let Tt=c.get($t).get(X);l.get($t)!==Tt&&(i.uniformBlockBinding($t,Tt,X.__bindingPointIndex),l.set($t,Tt))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},mt=null,It={},u={},f=new WeakMap,m=[],v=null,_=!1,g=null,d=null,C=null,T=null,b=null,z=null,P=null,D=new de(0,0,0),F=0,x=!1,M=null,L=null,H=null,j=null,it=null,ut.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:I,disable:B,bindFramebuffer:W,drawBuffers:et,useProgram:$,setBlending:R,setMaterial:Rt,setFlipSided:Ct,setCullFace:vt,setLineWidth:Bt,setPolygonOffset:Wt,setScissorTest:Pt,activeTexture:E,bindTexture:y,unbindTexture:G,compressedTexImage2D:pt,compressedTexImage3D:St,texImage2D:Qt,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:Se,texStorage2D:Ce,texStorage3D:Nt,texSubImage2D:yt,texSubImage3D:te,compressedTexSubImage2D:kt,compressedTexSubImage3D:Ht,scissor:fe,viewport:ne,reset:We}}function fu(i,t,e,n){let s=p1(n);switch(e){case Ru:return i*t;case Iu:return i*t;case Lu:return i*t*2;case Du:return i*t/s.components*s.byteLength;case Cc:return i*t/s.components*s.byteLength;case Uu:return i*t*2/s.components*s.byteLength;case Rc:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case Pc:return i*t*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ko:case Ol:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nu:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p1(i){switch(i){case Vi:case Au:return{byteLength:1,components:1};case kr:case Tu:case Yr:return{byteLength:2,components:1};case Ac:case Tc:return{byteLength:2,components:4};case As:case Ec:case zi:return{byteLength:4,components:1};case Cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function m1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,y){return m?new OffscreenCanvas(E,y):Hr("canvas")}function _(E,y,G){let pt=1,St=Pt(E);if((St.width>G||St.height>G)&&(pt=G/Math.max(St.width,St.height)),pt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let yt=Math.floor(pt*St.width),te=Math.floor(pt*St.height);u===void 0&&(u=v(yt,te));let kt=y?v(yt,te):u;return kt.width=yt,kt.height=te,kt.getContext("2d").drawImage(E,0,0,yt,te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+yt+"x"+te+")."),kt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),E;return E}function g(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,y,G,pt,St=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let yt=y;if(y===i.RED&&(G===i.FLOAT&&(yt=i.R32F),G===i.HALF_FLOAT&&(yt=i.R16F),G===i.UNSIGNED_BYTE&&(yt=i.R8)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(yt=i.R8UI),G===i.UNSIGNED_SHORT&&(yt=i.R16UI),G===i.UNSIGNED_INT&&(yt=i.R32UI),G===i.BYTE&&(yt=i.R8I),G===i.SHORT&&(yt=i.R16I),G===i.INT&&(yt=i.R32I)),y===i.RG&&(G===i.FLOAT&&(yt=i.RG32F),G===i.HALF_FLOAT&&(yt=i.RG16F),G===i.UNSIGNED_BYTE&&(yt=i.RG8)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(yt=i.RG8UI),G===i.UNSIGNED_SHORT&&(yt=i.RG16UI),G===i.UNSIGNED_INT&&(yt=i.RG32UI),G===i.BYTE&&(yt=i.RG8I),G===i.SHORT&&(yt=i.RG16I),G===i.INT&&(yt=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),G===i.UNSIGNED_INT&&(yt=i.RGB32UI),G===i.BYTE&&(yt=i.RGB8I),G===i.SHORT&&(yt=i.RGB16I),G===i.INT&&(yt=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),G===i.UNSIGNED_INT&&(yt=i.RGBA32UI),G===i.BYTE&&(yt=i.RGBA8I),G===i.SHORT&&(yt=i.RGBA16I),G===i.INT&&(yt=i.RGBA32I)),y===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),y===i.RGBA){let te=St?ma:Be.getTransfer(pt);G===i.FLOAT&&(yt=i.RGBA32F),G===i.HALF_FLOAT&&(yt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(yt=te===Ze?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function b(E,y){let G;return E?y===null||y===As||y===ur?G=i.DEPTH24_STENCIL8:y===zi?G=i.DEPTH32F_STENCIL8:y===kr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===As||y===ur?G=i.DEPTH_COMPONENT24:y===zi?G=i.DEPTH_COMPONENT32F:y===kr&&(G=i.DEPTH_COMPONENT16),G}function z(E,y){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Gn&&E.minFilter!==zn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function P(E){let y=E.target;y.removeEventListener("dispose",P),F(y),y.isVideoTexture&&h.delete(y)}function D(E){let y=E.target;y.removeEventListener("dispose",D),M(y)}function F(E){let y=n.get(E);if(y.__webglInit===void 0)return;let G=E.source,pt=f.get(G);if(pt){let St=pt[y.__cacheKey];St.usedTimes--,St.usedTimes===0&&x(E),Object.keys(pt).length===0&&f.delete(G)}n.remove(E)}function x(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let G=E.source,pt=f.get(G);delete pt[y.__cacheKey],o.memory.textures--}function M(E){let y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(y.__webglFramebuffer[pt]))for(let St=0;St<y.__webglFramebuffer[pt].length;St++)i.deleteFramebuffer(y.__webglFramebuffer[pt][St]);else i.deleteFramebuffer(y.__webglFramebuffer[pt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[pt])}else{if(Array.isArray(y.__webglFramebuffer))for(let pt=0;pt<y.__webglFramebuffer.length;pt++)i.deleteFramebuffer(y.__webglFramebuffer[pt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let pt=0;pt<y.__webglColorRenderbuffer.length;pt++)y.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[pt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let G=E.textures;for(let pt=0,St=G.length;pt<St;pt++){let yt=n.get(G[pt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(G[pt])}n.remove(E)}let L=0;function H(){L=0}function j(){let E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function it(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function rt(E,y){let G=n.get(E);if(E.isVideoTexture&&Bt(E),E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){let pt=E.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(G,E,y);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function J(E,y){let G=n.get(E);if(E.version>0&&G.__version!==E.version){V(G,E,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function ot(E,y){let G=n.get(E);if(E.version>0&&G.__version!==E.version){V(G,E,y);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function Y(E,y){let G=n.get(E);if(E.version>0&&G.__version!==E.version){K(G,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}let mt={[ls]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},It={[Gn]:i.NEAREST,[Qf]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Vt={[id]:i.NEVER,[cd]:i.ALWAYS,[sd]:i.LESS,[Fu]:i.LEQUAL,[rd]:i.EQUAL,[ld]:i.GEQUAL,[od]:i.GREATER,[ad]:i.NOTEQUAL};function Jt(E,y){if(y.type===zi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===zn||y.magFilter===Ta||y.magFilter===oo||y.magFilter===Si||y.minFilter===zn||y.minFilter===Ta||y.minFilter===oo||y.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,mt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,mt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,mt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,It[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,It[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Vt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Gn||y.minFilter!==oo&&y.minFilter!==Si||y.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ut(E,y){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",P));let pt=y.source,St=f.get(pt);St===void 0&&(St={},f.set(pt,St));let yt=it(y);if(yt!==E.__cacheKey){St[yt]===void 0&&(St[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),St[yt].usedTimes++;let te=St[E.__cacheKey];te!==void 0&&(St[E.__cacheKey].usedTimes--,te.usedTimes===0&&x(y)),E.__cacheKey=yt,E.__webglTexture=St[yt].texture}return G}function V(E,y,G){let pt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(pt=i.TEXTURE_3D);let St=ut(E,y),yt=y.source;e.bindTexture(pt,E.__webglTexture,i.TEXTURE0+G);let te=n.get(yt);if(yt.version!==te.__version||St===!0){e.activeTexture(i.TEXTURE0+G);let kt=Be.getPrimaries(Be.workingColorSpace),Ht=y.colorSpace===is?null:Be.getPrimaries(y.colorSpace),Ce=y.colorSpace===is||kt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Nt=_(y.image,!1,s.maxTextureSize);Nt=Wt(y,Nt);let Qt=r.convert(y.format,y.colorSpace),ce=r.convert(y.type),fe=T(y.internalFormat,Qt,ce,y.colorSpace,y.isVideoTexture);Jt(pt,y);let ne,De=y.mipmaps,Se=y.isVideoTexture!==!0,We=te.__version===void 0||St===!0,X=yt.dataReady,$t=z(y,Nt);if(y.isDepthTexture)fe=b(y.format===fr,y.type),We&&(Se?e.texStorage2D(i.TEXTURE_2D,1,fe,Nt.width,Nt.height):e.texImage2D(i.TEXTURE_2D,0,fe,Nt.width,Nt.height,0,Qt,ce,null));else if(y.isDataTexture)if(De.length>0){Se&&We&&e.texStorage2D(i.TEXTURE_2D,$t,fe,De[0].width,De[0].height);for(let xt=0,Tt=De.length;xt<Tt;xt++)ne=De[xt],Se?X&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,ne.width,ne.height,Qt,ce,ne.data):e.texImage2D(i.TEXTURE_2D,xt,fe,ne.width,ne.height,0,Qt,ce,ne.data);y.generateMipmaps=!1}else Se?(We&&e.texStorage2D(i.TEXTURE_2D,$t,fe,Nt.width,Nt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt.width,Nt.height,Qt,ce,Nt.data)):e.texImage2D(i.TEXTURE_2D,0,fe,Nt.width,Nt.height,0,Qt,ce,Nt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Se&&We&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,fe,De[0].width,De[0].height,Nt.depth);for(let xt=0,Tt=De.length;xt<Tt;xt++)if(ne=De[xt],y.format!==di)if(Qt!==null)if(Se){if(X)if(y.layerUpdates.size>0){let Kt=fu(ne.width,ne.height,y.format,y.type);for(let qt of y.layerUpdates){let xe=ne.data.subarray(qt*Kt/ne.data.BYTES_PER_ELEMENT,(qt+1)*Kt/ne.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,qt,ne.width,ne.height,1,Qt,xe)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,ne.width,ne.height,Nt.depth,Qt,ne.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,fe,ne.width,ne.height,Nt.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,ne.width,ne.height,Nt.depth,Qt,ce,ne.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,fe,ne.width,ne.height,Nt.depth,0,Qt,ce,ne.data)}else{Se&&We&&e.texStorage2D(i.TEXTURE_2D,$t,fe,De[0].width,De[0].height);for(let xt=0,Tt=De.length;xt<Tt;xt++)ne=De[xt],y.format!==di?Qt!==null?Se?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,ne.width,ne.height,Qt,ne.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,fe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?X&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,ne.width,ne.height,Qt,ce,ne.data):e.texImage2D(i.TEXTURE_2D,xt,fe,ne.width,ne.height,0,Qt,ce,ne.data)}else if(y.isDataArrayTexture)if(Se){if(We&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,fe,Nt.width,Nt.height,Nt.depth),X)if(y.layerUpdates.size>0){let xt=fu(Nt.width,Nt.height,y.format,y.type);for(let Tt of y.layerUpdates){let Kt=Nt.data.subarray(Tt*xt/Nt.data.BYTES_PER_ELEMENT,(Tt+1)*xt/Nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,Nt.width,Nt.height,1,Qt,ce,Kt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Nt.width,Nt.height,Nt.depth,Qt,ce,Nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,Nt.width,Nt.height,Nt.depth,0,Qt,ce,Nt.data);else if(y.isData3DTexture)Se?(We&&e.texStorage3D(i.TEXTURE_3D,$t,fe,Nt.width,Nt.height,Nt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Nt.width,Nt.height,Nt.depth,Qt,ce,Nt.data)):e.texImage3D(i.TEXTURE_3D,0,fe,Nt.width,Nt.height,Nt.depth,0,Qt,ce,Nt.data);else if(y.isFramebufferTexture){if(We)if(Se)e.texStorage2D(i.TEXTURE_2D,$t,fe,Nt.width,Nt.height);else{let xt=Nt.width,Tt=Nt.height;for(let Kt=0;Kt<$t;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,fe,xt,Tt,0,Qt,ce,null),xt>>=1,Tt>>=1}}else if(De.length>0){if(Se&&We){let xt=Pt(De[0]);e.texStorage2D(i.TEXTURE_2D,$t,fe,xt.width,xt.height)}for(let xt=0,Tt=De.length;xt<Tt;xt++)ne=De[xt],Se?X&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Qt,ce,ne):e.texImage2D(i.TEXTURE_2D,xt,fe,Qt,ce,ne);y.generateMipmaps=!1}else if(Se){if(We){let xt=Pt(Nt);e.texStorage2D(i.TEXTURE_2D,$t,fe,xt.width,xt.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Qt,ce,Nt)}else e.texImage2D(i.TEXTURE_2D,0,fe,Qt,ce,Nt);g(y)&&d(pt),te.__version=yt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function K(E,y,G){if(y.image.length!==6)return;let pt=ut(E,y),St=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let yt=n.get(St);if(St.version!==yt.__version||pt===!0){e.activeTexture(i.TEXTURE0+G);let te=Be.getPrimaries(Be.workingColorSpace),kt=y.colorSpace===is?null:Be.getPrimaries(y.colorSpace),Ht=y.colorSpace===is||te===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let Ce=y.isCompressedTexture||y.image[0].isCompressedTexture,Nt=y.image[0]&&y.image[0].isDataTexture,Qt=[];for(let Tt=0;Tt<6;Tt++)!Ce&&!Nt?Qt[Tt]=_(y.image[Tt],!0,s.maxCubemapSize):Qt[Tt]=Nt?y.image[Tt].image:y.image[Tt],Qt[Tt]=Wt(y,Qt[Tt]);let ce=Qt[0],fe=r.convert(y.format,y.colorSpace),ne=r.convert(y.type),De=T(y.internalFormat,fe,ne,y.colorSpace),Se=y.isVideoTexture!==!0,We=yt.__version===void 0||pt===!0,X=St.dataReady,$t=z(y,ce);Jt(i.TEXTURE_CUBE_MAP,y);let xt;if(Ce){Se&&We&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,De,ce.width,ce.height);for(let Tt=0;Tt<6;Tt++){xt=Qt[Tt].mipmaps;for(let Kt=0;Kt<xt.length;Kt++){let qt=xt[Kt];y.format!==di?fe!==null?Se?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt,0,0,qt.width,qt.height,fe,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt,De,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt,0,0,qt.width,qt.height,fe,ne,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt,De,qt.width,qt.height,0,fe,ne,qt.data)}}}else{if(xt=y.mipmaps,Se&&We){xt.length>0&&$t++;let Tt=Pt(Qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,De,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Nt){Se?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Qt[Tt].width,Qt[Tt].height,fe,ne,Qt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,De,Qt[Tt].width,Qt[Tt].height,0,fe,ne,Qt[Tt].data);for(let Kt=0;Kt<xt.length;Kt++){let xe=xt[Kt].image[Tt].image;Se?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt+1,0,0,xe.width,xe.height,fe,ne,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt+1,De,xe.width,xe.height,0,fe,ne,xe.data)}}else{Se?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,fe,ne,Qt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,De,fe,ne,Qt[Tt]);for(let Kt=0;Kt<xt.length;Kt++){let qt=xt[Kt];Se?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt+1,0,0,fe,ne,qt.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt+1,De,fe,ne,qt.image[Tt])}}}g(y)&&d(i.TEXTURE_CUBE_MAP),yt.__version=St.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function U(E,y,G,pt,St,yt){let te=r.convert(G.format,G.colorSpace),kt=r.convert(G.type),Ht=T(G.internalFormat,te,kt,G.colorSpace),Ce=n.get(y),Nt=n.get(G);if(Nt.__renderTarget=y,!Ce.__hasExternalTextures){let Qt=Math.max(1,y.width>>yt),ce=Math.max(1,y.height>>yt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,yt,Ht,Qt,ce,y.depth,0,te,kt,null):e.texImage2D(St,yt,Ht,Qt,ce,0,te,kt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),vt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,St,Nt.__webglTexture,0,Ct(y)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,St,Nt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function I(E,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let pt=y.depthTexture,St=pt&&pt.isDepthTexture?pt.type:null,yt=b(y.stencilBuffer,St),te=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=Ct(y);vt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,yt,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,yt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,yt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,E)}else{let pt=y.textures;for(let St=0;St<pt.length;St++){let yt=pt[St],te=r.convert(yt.format,yt.colorSpace),kt=r.convert(yt.type),Ht=T(yt.internalFormat,te,kt,yt.colorSpace),Ce=Ct(y);G&&vt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Ht,y.width,y.height):vt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Ht,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ht,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pt=n.get(y.depthTexture);pt.__renderTarget=y,(!pt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),rt(y.depthTexture,0);let St=pt.__webglTexture,yt=Ct(y);if(y.depthTexture.format===ir)vt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0);else if(y.depthTexture.format===fr)vt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function W(E){let y=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let pt=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),pt){let St=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,pt.removeEventListener("dispose",St)};pt.addEventListener("dispose",St),y.__depthDisposeCallback=St}y.__boundDepthTexture=pt}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");B(y.__webglFramebuffer,E)}else if(G){y.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[pt]),y.__webglDepthbuffer[pt]===void 0)y.__webglDepthbuffer[pt]=i.createRenderbuffer(),I(y.__webglDepthbuffer[pt],E,!1);else{let St=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=y.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,yt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),I(y.__webglDepthbuffer,E,!1);else{let pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(E,y,G){let pt=n.get(E);y!==void 0&&U(pt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&W(E)}function $(E){let y=E.texture,G=n.get(E),pt=n.get(y);E.addEventListener("dispose",D);let St=E.textures,yt=E.isWebGLCubeRenderTarget===!0,te=St.length>1;if(te||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=y.version,o.memory.textures++),yt){G.__webglFramebuffer=[];for(let kt=0;kt<6;kt++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[kt]=[];for(let Ht=0;Ht<y.mipmaps.length;Ht++)G.__webglFramebuffer[kt][Ht]=i.createFramebuffer()}else G.__webglFramebuffer[kt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let kt=0;kt<y.mipmaps.length;kt++)G.__webglFramebuffer[kt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(te)for(let kt=0,Ht=St.length;kt<Ht;kt++){let Ce=n.get(St[kt]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&vt(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let kt=0;kt<St.length;kt++){let Ht=St[kt];G.__webglColorRenderbuffer[kt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[kt]);let Ce=r.convert(Ht.format,Ht.colorSpace),Nt=r.convert(Ht.type),Qt=T(Ht.internalFormat,Ce,Nt,Ht.colorSpace,E.isXRRenderTarget===!0),ce=Ct(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Qt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,G.__webglColorRenderbuffer[kt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),I(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,y);for(let kt=0;kt<6;kt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ht=0;Ht<y.mipmaps.length;Ht++)U(G.__webglFramebuffer[kt][Ht],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ht);else U(G.__webglFramebuffer[kt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0);g(y)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(te){for(let kt=0,Ht=St.length;kt<Ht;kt++){let Ce=St[kt],Nt=n.get(Ce);e.bindTexture(i.TEXTURE_2D,Nt.__webglTexture),Jt(i.TEXTURE_2D,Ce),U(G.__webglFramebuffer,E,Ce,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,0),g(Ce)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let kt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(kt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(kt,pt.__webglTexture),Jt(kt,y),y.mipmaps&&y.mipmaps.length>0)for(let Ht=0;Ht<y.mipmaps.length;Ht++)U(G.__webglFramebuffer[Ht],E,y,i.COLOR_ATTACHMENT0,kt,Ht);else U(G.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,kt,0);g(y)&&d(kt),e.unbindTexture()}E.depthBuffer&&W(E)}function tt(E){let y=E.textures;for(let G=0,pt=y.length;G<pt;G++){let St=y[G];if(g(St)){let yt=C(E),te=n.get(St).__webglTexture;e.bindTexture(yt,te),d(yt),e.unbindTexture()}}}let gt=[],R=[];function Rt(E){if(E.samples>0){if(vt(E)===!1){let y=E.textures,G=E.width,pt=E.height,St=i.COLOR_BUFFER_BIT,yt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(E),kt=y.length>1;if(kt)for(let Ht=0;Ht<y.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let Ht=0;Ht<y.length;Ht++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),kt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[Ht]);let Ce=n.get(y[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,G,pt,0,0,G,pt,St,i.NEAREST),l===!0&&(gt.length=0,R.length=0,gt.push(i.COLOR_ATTACHMENT0+Ht),E.depthBuffer&&E.resolveDepthBuffer===!1&&(gt.push(yt),R.push(yt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),kt)for(let Ht=0;Ht<y.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,te.__webglColorRenderbuffer[Ht]);let Ce=n.get(y[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,Ce,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ct(E){return Math.min(s.maxSamples,E.samples)}function vt(E){let y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Bt(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Wt(E,y){let G=E.colorSpace,pt=E.format,St=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==vr&&G!==is&&(Be.getTransfer(G)===Ze?(pt!==di||St!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function Pt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=H,this.setTexture2D=rt,this.setTexture2DArray=J,this.setTexture3D=ot,this.setTextureCube=Y,this.rebindTextures=et,this.setupRenderTarget=$,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=U,this.useMultisampledRTT=vt}function g1(i,t){function e(n,s=is){let r,o=Be.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.BYTE;if(n===Tu)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===As)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===Yr)return i.HALF_FLOAT;if(n===Ru)return i.ALPHA;if(n===Pu)return i.RGB;if(n===di)return i.RGBA;if(n===Iu)return i.LUMINANCE;if(n===Lu)return i.LUMINANCE_ALPHA;if(n===ir)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===Du)return i.RED;if(n===Cc)return i.RED_INTEGER;if(n===Uu)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Pc)return i.RGBA_INTEGER;if(n===Fo||n===Oo||n===zo||n===Bo)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===wl||n===El||n===Al||n===Tl||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Ol||n===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nu||n===Bl||n===kl||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var nc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ii=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},x1={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),d=this._getHandJoint(c,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,v=.005;c.inputState.pinching&&f>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v1=`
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

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new jn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new si({vertexShader:_1,fragmentShader:v1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Zo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sc=class extends Hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,v=null,_=new ic,g=e.getContextAttributes(),d=null,C=null,T=[],b=[],z=new ge,P=null,D=new Dn;D.viewport=new je;let F=new Dn;F.viewport=new je;let x=[D,F],M=new nc,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let K=T[V];return K===void 0&&(K=new Br,T[V]=K),K.getTargetRaySpace()},this.getControllerGrip=function(V){let K=T[V];return K===void 0&&(K=new Br,T[V]=K),K.getGripSpace()},this.getHand=function(V){let K=T[V];return K===void 0&&(K=new Br,T[V]=K),K.getHandSpace()};function j(V){let K=b.indexOf(V.inputSource);if(K===-1)return;let U=T[K];U!==void 0&&(U.update(V.inputSource,V.frame,c||o),U.dispatchEvent({type:V.type,data:V.inputSource}))}function it(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",rt);for(let V=0;V<T.length;V++){let K=b[V];K!==null&&(b[V]=null,T[V].disconnect(K))}L=null,H=null,_.reset(),t.setRenderTarget(d),m=null,f=null,u=null,s=null,C=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",it),s.addEventListener("inputsourceschange",rt),g.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new Gi(m.framebufferWidth,m.framebufferHeight,{format:di,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,U=null,I=null;g.depth&&(I=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=g.stencil?fr:ir,U=g.stencil?ur:As);let B={colorFormat:e.RGBA8,depthFormat:I,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(B),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new Gi(f.textureWidth,f.textureHeight,{format:di,type:Vi,depthTexture:new Jo(f.textureWidth,f.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function rt(V){for(let K=0;K<V.removed.length;K++){let U=V.removed[K],I=b.indexOf(U);I>=0&&(b[I]=null,T[I].disconnect(U))}for(let K=0;K<V.added.length;K++){let U=V.added[K],I=b.indexOf(U);if(I===-1){for(let W=0;W<T.length;W++)if(W>=b.length){b.push(U),I=W;break}else if(b[W]===null){b[W]=U,I=W;break}if(I===-1)break}let B=T[I];B&&B.connect(U)}}let J=new k,ot=new k;function Y(V,K,U){J.setFromMatrixPosition(K.matrixWorld),ot.setFromMatrixPosition(U.matrixWorld);let I=J.distanceTo(ot),B=K.projectionMatrix.elements,W=U.projectionMatrix.elements,et=B[14]/(B[10]-1),$=B[14]/(B[10]+1),tt=(B[9]+1)/B[5],gt=(B[9]-1)/B[5],R=(B[8]-1)/B[0],Rt=(W[8]+1)/W[0],Ct=et*R,vt=et*Rt,Bt=I/(-R+Rt),Wt=Bt*-R;if(K.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Wt),V.translateZ(Bt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),B[10]===-1)V.projectionMatrix.copy(K.projectionMatrix),V.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Pt=et+Bt,E=$+Bt,y=Ct-Wt,G=vt+(I-Wt),pt=tt*$/E*Pt,St=gt*$/E*Pt;V.projectionMatrix.makePerspective(y,G,pt,St,Pt,E),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function mt(V,K){K===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(K.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let K=V.near,U=V.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(U=_.depthFar)),M.near=F.near=D.near=K,M.far=F.far=D.far=U,(L!==M.near||H!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,H=M.far),D.layers.mask=V.layers.mask|2,F.layers.mask=V.layers.mask|4,M.layers.mask=D.layers.mask|F.layers.mask;let I=V.parent,B=M.cameras;mt(M,I);for(let W=0;W<B.length;W++)mt(B[W],I);B.length===2?Y(M,D,F):M.projectionMatrix.copy(D.projectionMatrix),It(V,M,I)};function It(V,K,U){U===null?V.matrix.copy(K.matrixWorld):(V.matrix.copy(U.matrixWorld),V.matrix.invert(),V.matrix.multiply(K.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(K.projectionMatrix),V.projectionMatrixInverse.copy(K.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Vr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Vt=null;function Jt(V,K){if(h=K.getViewerPose(c||o),v=K,h!==null){let U=h.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let I=!1;U.length!==M.cameras.length&&(M.cameras.length=0,I=!0);for(let W=0;W<U.length;W++){let et=U[W],$=null;if(m!==null)$=m.getViewport(et);else{let gt=u.getViewSubImage(f,et);$=gt.viewport,W===0&&(t.setRenderTargetTextures(C,gt.colorTexture,f.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(C))}let tt=x[W];tt===void 0&&(tt=new Dn,tt.layers.enable(W),tt.viewport=new je,x[W]=tt),tt.matrix.fromArray(et.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(et.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set($.x,$.y,$.width,$.height),W===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),I===!0&&M.cameras.push(tt)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")){let W=u.getDepthInformation(U[0]);W&&W.isValid&&W.texture&&_.init(t,W,s.renderState)}}for(let U=0;U<T.length;U++){let I=b[U],B=T[U];I!==null&&B!==void 0&&B.update(I,K,c||o)}Vt&&Vt(V,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}let ut=new Vu;ut.setAnimationLoop(Jt),this.setAnimationLoop=function(V){Vt=V},this.dispose=function(){}}},bs=new mi,y1=new Qe;function M1(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,ku(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,C,T,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&m(g,d,b)):d.isMeshMatcapMaterial?(r(g,d),v(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,C,T):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===bn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===bn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let C=t.get(d),T=C.envMap,b=C.envMapRotation;T&&(g.envMap.value=T,bs.copy(b),bs.x*=-1,bs.y*=-1,bs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(y1.makeRotationFromEuler(bs)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,C,T){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*C,g.scale.value=T*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,C){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===bn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let C=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,T){let b=T.program;n.uniformBlockBinding(C,b)}function c(C,T){let b=s[C.id];b===void 0&&(v(C),b=h(C),s[C.id]=b,C.addEventListener("dispose",g));let z=T.program;n.updateUBOMapping(C,z);let P=t.render.frame;r[C.id]!==P&&(f(C),r[C.id]=P)}function h(C){let T=u();C.__bindingPointIndex=T;let b=i.createBuffer(),z=C.__size,P=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,z,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,b),b}function u(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let T=s[C.id],b=C.uniforms,z=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let P=0,D=b.length;P<D;P++){let F=Array.isArray(b[P])?b[P]:[b[P]];for(let x=0,M=F.length;x<M;x++){let L=F[x];if(m(L,P,x,z)===!0){let H=L.__offset,j=Array.isArray(L.value)?L.value:[L.value],it=0;for(let rt=0;rt<j.length;rt++){let J=j[rt],ot=_(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,H+it,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,it),it+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(C,T,b,z){let P=C.value,D=T+"_"+b;if(z[D]===void 0)return typeof P=="number"||typeof P=="boolean"?z[D]=P:z[D]=P.clone(),!0;{let F=z[D];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return z[D]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function v(C){let T=C.uniforms,b=0,z=16;for(let D=0,F=T.length;D<F;D++){let x=Array.isArray(T[D])?T[D]:[T[D]];for(let M=0,L=x.length;M<L;M++){let H=x[M],j=Array.isArray(H.value)?H.value:[H.value];for(let it=0,rt=j.length;it<rt;it++){let J=j[it],ot=_(J),Y=b%z,mt=Y%ot.boundary,It=Y+mt;b+=mt,It!==0&&z-It<ot.storage&&(b+=z-It),H.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=ot.storage}}}let P=b%z;return P>0&&(b+=z-P),C.__size=b,C.__cache={},this}function _(C){let T={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(T.boundary=4,T.storage=4):C.isVector2?(T.boundary=8,T.storage=8):C.isVector3||C.isColor?(T.boundary=16,T.storage=12):C.isVector4?(T.boundary=16,T.storage=16):C.isMatrix3?(T.boundary=48,T.storage=48):C.isMatrix4?(T.boundary=64,T.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),T}function g(C){let T=C.target;T.removeEventListener("dispose",g);let b=o.indexOf(T.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ko=class{constructor(t={}){let{canvas:e=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=new Uint32Array(4),_=new Int32Array(4),g=null,d=null,C=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=os,this.toneMappingExposure=1;let b=this,z=!1,P=0,D=0,F=null,x=-1,M=null,L=new je,H=new je,j=null,it=new de(0),rt=0,J=e.width,ot=e.height,Y=1,mt=null,It=null,Vt=new je(0,0,J,ot),Jt=new je(0,0,J,ot),ut=!1,V=new Wr,K=!1,U=!1,I=new Qe,B=new Qe,W=new k,et=new je,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function gt(){return F===null?Y:1}let R=n;function Rt(w,Z){return e.getContext(w,Z)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mc}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",qt,!1),R===null){let Z="webgl2";if(R=Rt(Z,w),R===null)throw Rt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ct,vt,Bt,Wt,Pt,E,y,G,pt,St,yt,te,kt,Ht,Ce,Nt,Qt,ce,fe,ne,De,Se,We,X;function $t(){Ct=new zg(R),Ct.init(),Se=new g1(R,Ct),vt=new Lg(R,Ct,t,Se),Bt=new d1(R,Ct),vt.reverseDepthBuffer&&f&&Bt.buffers.depth.setReversed(!0),Wt=new Vg(R),Pt=new t1,E=new m1(R,Ct,Bt,Pt,vt,Se,Wt),y=new Ug(b),G=new Og(b),pt=new Yd(R),We=new Pg(R,pt),St=new Bg(R,pt,Wt,We),yt=new Gg(R,St,pt,Wt),fe=new Hg(R,vt,E),Nt=new Dg(Pt),te=new Q0(b,y,G,Ct,vt,We,Nt),kt=new M1(b,Pt),Ht=new n1,Ce=new l1(Ct),ce=new Rg(b,y,G,Bt,yt,m,l),Qt=new u1(b,yt,vt),X=new b1(R,Wt,vt,Bt),ne=new Ig(R,Ct,Wt),De=new kg(R,Ct,Wt),Wt.programs=te.programs,b.capabilities=vt,b.extensions=Ct,b.properties=Pt,b.renderLists=Ht,b.shadowMap=Qt,b.state=Bt,b.info=Wt}$t();let xt=new sc(b,R);this.xr=xt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=Ct.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ct.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(J,ot,!1))},this.getSize=function(w){return w.set(J,ot)},this.setSize=function(w,Z,at=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=w,ot=Z,e.width=Math.floor(w*Y),e.height=Math.floor(Z*Y),at===!0&&(e.style.width=w+"px",e.style.height=Z+"px"),this.setViewport(0,0,w,Z)},this.getDrawingBufferSize=function(w){return w.set(J*Y,ot*Y).floor()},this.setDrawingBufferSize=function(w,Z,at){J=w,ot=Z,Y=at,e.width=Math.floor(w*at),e.height=Math.floor(Z*at),this.setViewport(0,0,w,Z)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Vt)},this.setViewport=function(w,Z,at,ct){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,Z,at,ct),Bt.viewport(L.copy(Vt).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(Jt)},this.setScissor=function(w,Z,at,ct){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,Z,at,ct),Bt.scissor(H.copy(Jt).multiplyScalar(Y).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(w){Bt.setScissorTest(ut=w)},this.setOpaqueSort=function(w){mt=w},this.setTransparentSort=function(w){It=w},this.getClearColor=function(w){return w.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(w=!0,Z=!0,at=!0){let ct=0;if(w){let q=!1;if(F!==null){let zt=F.texture.format;q=zt===Pc||zt===Rc||zt===Cc}if(q){let zt=F.texture.type,Xt=zt===Vi||zt===As||zt===kr||zt===ur||zt===Ac||zt===Tc,ae=ce.getClearColor(),le=ce.getClearAlpha(),ve=ae.r,ye=ae.g,ie=ae.b;Xt?(v[0]=ve,v[1]=ye,v[2]=ie,v[3]=le,R.clearBufferuiv(R.COLOR,0,v)):(_[0]=ve,_[1]=ye,_[2]=ie,_[3]=le,R.clearBufferiv(R.COLOR,0,_))}else ct|=R.COLOR_BUFFER_BIT}Z&&(ct|=R.DEPTH_BUFFER_BIT),at&&(ct|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Ht.dispose(),Ce.dispose(),Pt.dispose(),y.dispose(),G.dispose(),yt.dispose(),We.dispose(),X.dispose(),te.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",on),xt.removeEventListener("sessionend",Ci),cn.stop()};function Tt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Kt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let w=Wt.autoReset,Z=Qt.enabled,at=Qt.autoUpdate,ct=Qt.needsUpdate,q=Qt.type;$t(),Wt.autoReset=w,Qt.enabled=Z,Qt.autoUpdate=at,Qt.needsUpdate=ct,Qt.type=q}function qt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xe(w){let Z=w.target;Z.removeEventListener("dispose",xe),en(Z)}function en(w){_n(w),Pt.remove(w)}function _n(w){let Z=Pt.get(w).programs;Z!==void 0&&(Z.forEach(function(at){te.releaseProgram(at)}),w.isShaderMaterial&&te.releaseShaderCache(w))}this.renderBufferDirect=function(w,Z,at,ct,q,zt){Z===null&&(Z=$);let Xt=q.isMesh&&q.matrixWorld.determinant()<0,ae=ps(w,Z,at,ct,q);Bt.setMaterial(ct,Xt);let le=at.index,ve=1;if(ct.wireframe===!0){if(le=St.getWireframeAttribute(at),le===void 0)return;ve=2}let ye=at.drawRange,ie=at.attributes.position,Ne=ye.start*ve,be=(ye.start+ye.count)*ve;zt!==null&&(Ne=Math.max(Ne,zt.start*ve),be=Math.min(be,(zt.start+zt.count)*ve)),le!==null?(Ne=Math.max(Ne,0),be=Math.min(be,le.count)):ie!=null&&(Ne=Math.max(Ne,0),be=Math.min(be,ie.count));let Ye=be-Ne;if(Ye<0||Ye===1/0)return;We.setup(q,ct,ae,at,le);let Sn,ke=ne;if(le!==null&&(Sn=pt.get(le),ke=De,ke.setIndex(Sn)),q.isMesh)ct.wireframe===!0?(Bt.setLineWidth(ct.wireframeLinewidth*gt()),ke.setMode(R.LINES)):ke.setMode(R.TRIANGLES);else if(q.isLine){let re=ct.linewidth;re===void 0&&(re=1),Bt.setLineWidth(re*gt()),q.isLineSegments?ke.setMode(R.LINES):q.isLineLoop?ke.setMode(R.LINE_LOOP):ke.setMode(R.LINE_STRIP)}else q.isPoints?ke.setMode(R.POINTS):q.isSprite&&ke.setMode(R.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ke.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ct.get("WEBGL_multi_draw"))ke.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let re=q._multiDrawStarts,oi=q._multiDrawCounts,Me=q._multiDrawCount,Vn=le?pt.get(le).bytesPerElement:1,ai=Pt.get(ct).currentProgram.getUniforms();for(let Cn=0;Cn<Me;Cn++)ai.setValue(R,"_gl_DrawID",Cn),ke.render(re[Cn]/Vn,oi[Cn])}else if(q.isInstancedMesh)ke.renderInstances(Ne,Ye,q.count);else if(at.isInstancedBufferGeometry){let re=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,oi=Math.min(at.instanceCount,re);ke.renderInstances(Ne,Ye,oi)}else ke.render(Ne,Ye)};function oe(w,Z,at){w.transparent===!0&&w.side===ni&&w.forceSinglePass===!1?(w.side=bn,w.needsUpdate=!0,Ns(w,Z,at),w.side=as,w.needsUpdate=!0,Ns(w,Z,at),w.side=ni):Ns(w,Z,at)}this.compile=function(w,Z,at=null){at===null&&(at=w),d=Ce.get(at),d.init(Z),T.push(d),at.traverseVisible(function(q){q.isLight&&q.layers.test(Z.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),w!==at&&w.traverseVisible(function(q){q.isLight&&q.layers.test(Z.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();let ct=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let zt=q.material;if(zt)if(Array.isArray(zt))for(let Xt=0;Xt<zt.length;Xt++){let ae=zt[Xt];oe(ae,at,q),ct.add(ae)}else oe(zt,at,q),ct.add(zt)}),T.pop(),d=null,ct},this.compileAsync=function(w,Z,at=null){let ct=this.compile(w,Z,at);return new Promise(q=>{function zt(){if(ct.forEach(function(Xt){Pt.get(Xt).currentProgram.isReady()&&ct.delete(Xt)}),ct.size===0){q(w);return}setTimeout(zt,10)}Ct.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Tn=null;function kn(w){Tn&&Tn(w)}function on(){cn.stop()}function Ci(){cn.start()}let cn=new Vu;cn.setAnimationLoop(kn),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(w){Tn=w,xt.setAnimationLoop(w),w===null?cn.stop():cn.start()},xt.addEventListener("sessionstart",on),xt.addEventListener("sessionend",Ci),this.render=function(w,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(Z),Z=xt.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,Z,F),d=Ce.get(w,T.length),d.init(Z),T.push(d),B.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V.setFromProjectionMatrix(B),U=this.localClippingEnabled,K=Nt.init(this.clippingPlanes,U),g=Ht.get(w,C.length),g.init(),C.push(g),xt.enabled===!0&&xt.isPresenting===!0){let zt=b.xr.getDepthSensingMesh();zt!==null&&ds(zt,Z,-1/0,b.sortObjects)}ds(w,Z,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(mt,It),tt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,tt&&ce.addToRenderList(g,w),this.info.render.frame++,K===!0&&Nt.beginShadows();let at=d.state.shadowsArray;Qt.render(at,w,Z),K===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=g.opaque,q=g.transmissive;if(d.setupLights(),Z.isArrayCamera){let zt=Z.cameras;if(q.length>0)for(let Xt=0,ae=zt.length;Xt<ae;Xt++){let le=zt[Xt];Pi(ct,q,w,le)}tt&&ce.render(w);for(let Xt=0,ae=zt.length;Xt<ae;Xt++){let le=zt[Xt];Ri(g,w,le,le.viewport)}}else q.length>0&&Pi(ct,q,w,Z),tt&&ce.render(w),Ri(g,w,Z);F!==null&&(E.updateMultisampleRenderTarget(F),E.updateRenderTargetMipmap(F)),w.isScene===!0&&w.onAfterRender(b,w,Z),We.resetDefaultState(),x=-1,M=null,T.pop(),T.length>0?(d=T[T.length-1],K===!0&&Nt.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,C.pop(),C.length>0?g=C[C.length-1]:g=null};function ds(w,Z,at,ct){if(w.visible===!1)return;if(w.layers.test(Z.layers)){if(w.isGroup)at=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Z);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||V.intersectsSprite(w)){ct&&et.setFromMatrixPosition(w.matrixWorld).applyMatrix4(B);let Xt=yt.update(w),ae=w.material;ae.visible&&g.push(w,Xt,ae,at,et.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||V.intersectsObject(w))){let Xt=yt.update(w),ae=w.material;if(ct&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),et.copy(w.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),et.copy(Xt.boundingSphere.center)),et.applyMatrix4(w.matrixWorld).applyMatrix4(B)),Array.isArray(ae)){let le=Xt.groups;for(let ve=0,ye=le.length;ve<ye;ve++){let ie=le[ve],Ne=ae[ie.materialIndex];Ne&&Ne.visible&&g.push(w,Xt,Ne,at,et.z,ie)}}else ae.visible&&g.push(w,Xt,ae,at,et.z,null)}}let zt=w.children;for(let Xt=0,ae=zt.length;Xt<ae;Xt++)ds(zt[Xt],Z,at,ct)}function Ri(w,Z,at,ct){let q=w.opaque,zt=w.transmissive,Xt=w.transparent;d.setupLightsView(at),K===!0&&Nt.setGlobalState(b.clippingPlanes,at),ct&&Bt.viewport(L.copy(ct)),q.length>0&&Yi(q,Z,at),zt.length>0&&Yi(zt,Z,at),Xt.length>0&&Yi(Xt,Z,at),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function Pi(w,Z,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ct.id]===void 0&&(d.state.transmissionRenderTarget[ct.id]=new Gi(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float")?Yr:Vi,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace}));let zt=d.state.transmissionRenderTarget[ct.id],Xt=ct.viewport||L;zt.setSize(Xt.z,Xt.w);let ae=b.getRenderTarget();b.setRenderTarget(zt),b.getClearColor(it),rt=b.getClearAlpha(),rt<1&&b.setClearColor(16777215,.5),b.clear(),tt&&ce.render(at);let le=b.toneMapping;b.toneMapping=os;let ve=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),d.setupLightsView(ct),K===!0&&Nt.setGlobalState(b.clippingPlanes,ct),Yi(w,at,ct),E.updateMultisampleRenderTarget(zt),E.updateRenderTargetMipmap(zt),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let ie=0,Ne=Z.length;ie<Ne;ie++){let be=Z[ie],Ye=be.object,Sn=be.geometry,ke=be.material,re=be.group;if(ke.side===ni&&Ye.layers.test(ct.layers)){let oi=ke.side;ke.side=bn,ke.needsUpdate=!0,to(Ye,at,ct,Sn,ke,re),ke.side=oi,ke.needsUpdate=!0,ye=!0}}ye===!0&&(E.updateMultisampleRenderTarget(zt),E.updateRenderTargetMipmap(zt))}b.setRenderTarget(ae),b.setClearColor(it,rt),ve!==void 0&&(ct.viewport=ve),b.toneMapping=le}function Yi(w,Z,at){let ct=Z.isScene===!0?Z.overrideMaterial:null;for(let q=0,zt=w.length;q<zt;q++){let Xt=w[q],ae=Xt.object,le=Xt.geometry,ve=ct===null?Xt.material:ct,ye=Xt.group;ae.layers.test(at.layers)&&to(ae,Z,at,le,ve,ye)}}function to(w,Z,at,ct,q,zt){w.onBeforeRender(b,Z,at,ct,q,zt),w.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(b,Z,at,ct,w,zt),q.transparent===!0&&q.side===ni&&q.forceSinglePass===!1?(q.side=bn,q.needsUpdate=!0,b.renderBufferDirect(at,Z,ct,q,w,zt),q.side=as,q.needsUpdate=!0,b.renderBufferDirect(at,Z,ct,q,w,zt),q.side=ni):b.renderBufferDirect(at,Z,ct,q,w,zt),w.onAfterRender(b,Z,at,ct,q,zt)}function Ns(w,Z,at){Z.isScene!==!0&&(Z=$);let ct=Pt.get(w),q=d.state.lights,zt=d.state.shadowsArray,Xt=q.state.version,ae=te.getParameters(w,q.state,zt,Z,at),le=te.getProgramCacheKey(ae),ve=ct.programs;ct.environment=w.isMeshStandardMaterial?Z.environment:null,ct.fog=Z.fog,ct.envMap=(w.isMeshStandardMaterial?G:y).get(w.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&w.envMap===null?Z.environmentRotation:w.envMapRotation,ve===void 0&&(w.addEventListener("dispose",xe),ve=new Map,ct.programs=ve);let ye=ve.get(le);if(ye!==void 0){if(ct.currentProgram===ye&&ct.lightsStateVersion===Xt)return Un(w,ae),ye}else ae.uniforms=te.getUniforms(w),w.onBeforeCompile(ae,b),ye=te.acquireProgram(ae,le),ve.set(le,ye),ct.uniforms=ae.uniforms;let ie=ct.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ie.clippingPlanes=Nt.uniform),Un(w,ae),ct.needsLights=eo(w),ct.lightsStateVersion=Xt,ct.needsLights&&(ie.ambientLightColor.value=q.state.ambient,ie.lightProbe.value=q.state.probe,ie.directionalLights.value=q.state.directional,ie.directionalLightShadows.value=q.state.directionalShadow,ie.spotLights.value=q.state.spot,ie.spotLightShadows.value=q.state.spotShadow,ie.rectAreaLights.value=q.state.rectArea,ie.ltc_1.value=q.state.rectAreaLTC1,ie.ltc_2.value=q.state.rectAreaLTC2,ie.pointLights.value=q.state.point,ie.pointLightShadows.value=q.state.pointShadow,ie.hemisphereLights.value=q.state.hemi,ie.directionalShadowMap.value=q.state.directionalShadowMap,ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ie.spotShadowMap.value=q.state.spotShadowMap,ie.spotLightMatrix.value=q.state.spotLightMatrix,ie.spotLightMap.value=q.state.spotLightMap,ie.pointShadowMap.value=q.state.pointShadowMap,ie.pointShadowMatrix.value=q.state.pointShadowMatrix),ct.currentProgram=ye,ct.uniformsList=null,ye}function Zi(w){if(w.uniformsList===null){let Z=w.currentProgram.getUniforms();w.uniformsList=or.seqWithValue(Z.seq,w.uniforms)}return w.uniformsList}function Un(w,Z){let at=Pt.get(w);at.outputColorSpace=Z.outputColorSpace,at.batching=Z.batching,at.batchingColor=Z.batchingColor,at.instancing=Z.instancing,at.instancingColor=Z.instancingColor,at.instancingMorph=Z.instancingMorph,at.skinning=Z.skinning,at.morphTargets=Z.morphTargets,at.morphNormals=Z.morphNormals,at.morphColors=Z.morphColors,at.morphTargetsCount=Z.morphTargetsCount,at.numClippingPlanes=Z.numClippingPlanes,at.numIntersection=Z.numClipIntersection,at.vertexAlphas=Z.vertexAlphas,at.vertexTangents=Z.vertexTangents,at.toneMapping=Z.toneMapping}function ps(w,Z,at,ct,q){Z.isScene!==!0&&(Z=$),E.resetTextureUnits();let zt=Z.fog,Xt=ct.isMeshStandardMaterial?Z.environment:null,ae=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:vr,le=(ct.isMeshStandardMaterial?G:y).get(ct.envMap||Xt),ve=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ye=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),ie=!!at.morphAttributes.position,Ne=!!at.morphAttributes.normal,be=!!at.morphAttributes.color,Ye=os;ct.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ye=b.toneMapping);let Sn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ke=Sn!==void 0?Sn.length:0,re=Pt.get(ct),oi=d.state.lights;if(K===!0&&(U===!0||w!==M)){let hn=w===M&&ct.id===x;Nt.setState(ct,w,hn)}let Me=!1;ct.version===re.__version?(re.needsLights&&re.lightsStateVersion!==oi.state.version||re.outputColorSpace!==ae||q.isBatchedMesh&&re.batching===!1||!q.isBatchedMesh&&re.batching===!0||q.isBatchedMesh&&re.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&re.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&re.instancing===!1||!q.isInstancedMesh&&re.instancing===!0||q.isSkinnedMesh&&re.skinning===!1||!q.isSkinnedMesh&&re.skinning===!0||q.isInstancedMesh&&re.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&re.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&re.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&re.instancingMorph===!1&&q.morphTexture!==null||re.envMap!==le||ct.fog===!0&&re.fog!==zt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Nt.numPlanes||re.numIntersection!==Nt.numIntersection)||re.vertexAlphas!==ve||re.vertexTangents!==ye||re.morphTargets!==ie||re.morphNormals!==Ne||re.morphColors!==be||re.toneMapping!==Ye||re.morphTargetsCount!==ke)&&(Me=!0):(Me=!0,re.__version=ct.version);let Vn=re.currentProgram;Me===!0&&(Vn=Ns(ct,Z,q));let ai=!1,Cn=!1,ms=!1,Ve=Vn.getUniforms(),vn=re.uniforms;if(Bt.useProgram(Vn.program)&&(ai=!0,Cn=!0,ms=!0),ct.id!==x&&(x=ct.id,Cn=!0),ai||M!==w){Bt.buffers.depth.getReversed()?(I.copy(w.projectionMatrix),Cd(I),Rd(I),Ve.setValue(R,"projectionMatrix",I)):Ve.setValue(R,"projectionMatrix",w.projectionMatrix),Ve.setValue(R,"viewMatrix",w.matrixWorldInverse);let Hn=Ve.map.cameraPosition;Hn!==void 0&&Hn.setValue(R,W.setFromMatrixPosition(w.matrixWorld)),vt.logarithmicDepthBuffer&&Ve.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ve.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Cn=!0,ms=!0)}if(q.isSkinnedMesh){Ve.setOptional(R,q,"bindMatrix"),Ve.setOptional(R,q,"bindMatrixInverse");let hn=q.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ve.setValue(R,"boneTexture",hn.boneTexture,E))}q.isBatchedMesh&&(Ve.setOptional(R,q,"batchingTexture"),Ve.setValue(R,"batchingTexture",q._matricesTexture,E),Ve.setOptional(R,q,"batchingIdTexture"),Ve.setValue(R,"batchingIdTexture",q._indirectTexture,E),Ve.setOptional(R,q,"batchingColorTexture"),q._colorsTexture!==null&&Ve.setValue(R,"batchingColorTexture",q._colorsTexture,E));let ji=at.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&fe.update(q,at,Vn),(Cn||re.receiveShadow!==q.receiveShadow)&&(re.receiveShadow=q.receiveShadow,Ve.setValue(R,"receiveShadow",q.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(vn.envMap.value=le,vn.flipEnvMap.value=le.isCubeTexture&&le.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Z.environment!==null&&(vn.envMapIntensity.value=Z.environmentIntensity),Cn&&(Ve.setValue(R,"toneMappingExposure",b.toneMappingExposure),re.needsLights&&Er(vn,ms),zt&&ct.fog===!0&&kt.refreshFogUniforms(vn,zt),kt.refreshMaterialUniforms(vn,ct,Y,ot,d.state.transmissionRenderTarget[w.id]),or.upload(R,Zi(re),vn,E)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(or.upload(R,Zi(re),vn,E),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ve.setValue(R,"center",q.center),Ve.setValue(R,"modelViewMatrix",q.modelViewMatrix),Ve.setValue(R,"normalMatrix",q.normalMatrix),Ve.setValue(R,"modelMatrix",q.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let hn=ct.uniformsGroups;for(let Hn=0,li=hn.length;Hn<li;Hn++){let Xn=hn[Hn];X.update(Xn,Vn),X.bind(Xn,Vn)}}return Vn}function Er(w,Z){w.ambientLightColor.needsUpdate=Z,w.lightProbe.needsUpdate=Z,w.directionalLights.needsUpdate=Z,w.directionalLightShadows.needsUpdate=Z,w.pointLights.needsUpdate=Z,w.pointLightShadows.needsUpdate=Z,w.spotLights.needsUpdate=Z,w.spotLightShadows.needsUpdate=Z,w.rectAreaLights.needsUpdate=Z,w.hemisphereLights.needsUpdate=Z}function eo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,Z,at){Pt.get(w.texture).__webglTexture=Z,Pt.get(w.depthTexture).__webglTexture=at;let ct=Pt.get(w);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=at===void 0,ct.__autoAllocateDepthBuffer||Ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,Z){let at=Pt.get(w);at.__webglFramebuffer=Z,at.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(w,Z=0,at=0){F=w,P=Z,D=at;let ct=!0,q=null,zt=!1,Xt=!1;if(w){let le=Pt.get(w);if(le.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(R.FRAMEBUFFER,null),ct=!1;else if(le.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(le.__hasExternalTextures)E.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ie=w.depthTexture;if(le.__boundDepthTexture!==ie){if(ie!==null&&Pt.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let ve=w.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(Xt=!0);let ye=Pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ye[Z])?q=ye[Z][at]:q=ye[Z],zt=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?q=Pt.get(w).__webglMultisampledFramebuffer:Array.isArray(ye)?q=ye[at]:q=ye,L.copy(w.viewport),H.copy(w.scissor),j=w.scissorTest}else L.copy(Vt).multiplyScalar(Y).floor(),H.copy(Jt).multiplyScalar(Y).floor(),j=ut;if(Bt.bindFramebuffer(R.FRAMEBUFFER,q)&&ct&&Bt.drawBuffers(w,q),Bt.viewport(L),Bt.scissor(H),Bt.setScissorTest(j),zt){let le=Pt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Z,le.__webglTexture,at)}else if(Xt){let le=Pt.get(w.texture),ve=Z||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,le.__webglTexture,at||0,ve)}x=-1},this.readRenderTargetPixels=function(w,Z,at,ct,q,zt,Xt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xt!==void 0&&(ae=ae[Xt]),ae){Bt.bindFramebuffer(R.FRAMEBUFFER,ae);try{let le=w.texture,ve=le.format,ye=le.type;if(!vt.textureFormatReadable(ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=w.width-ct&&at>=0&&at<=w.height-q&&R.readPixels(Z,at,ct,q,Se.convert(ve),Se.convert(ye),zt)}finally{let le=F!==null?Pt.get(F).__webglFramebuffer:null;Bt.bindFramebuffer(R.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(w,Z,at,ct,q,zt,Xt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xt!==void 0&&(ae=ae[Xt]),ae){let le=w.texture,ve=le.format,ye=le.type;if(!vt.textureFormatReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=w.width-ct&&at>=0&&at<=w.height-q){Bt.bindFramebuffer(R.FRAMEBUFFER,ae);let ie=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ie),R.bufferData(R.PIXEL_PACK_BUFFER,zt.byteLength,R.STREAM_READ),R.readPixels(Z,at,ct,q,Se.convert(ve),Se.convert(ye),0);let Ne=F!==null?Pt.get(F).__webglFramebuffer:null;Bt.bindFramebuffer(R.FRAMEBUFFER,Ne);let be=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Td(R,be,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ie),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,zt),R.deleteBuffer(ie),R.deleteSync(be),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,Z=null,at=0){w.isTexture!==!0&&(Fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,w=arguments[1]);let ct=Math.pow(2,-at),q=Math.floor(w.image.width*ct),zt=Math.floor(w.image.height*ct),Xt=Z!==null?Z.x:0,ae=Z!==null?Z.y:0;E.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,at,0,0,Xt,ae,q,zt),Bt.unbindTexture()},this.copyTextureToTexture=function(w,Z,at=null,ct=null,q=0){w.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,w=arguments[1],Z=arguments[2],q=arguments[3]||0,at=null);let zt,Xt,ae,le,ve,ye,ie,Ne,be,Ye=w.isCompressedTexture?w.mipmaps[q]:w.image;at!==null?(zt=at.max.x-at.min.x,Xt=at.max.y-at.min.y,ae=at.isBox3?at.max.z-at.min.z:1,le=at.min.x,ve=at.min.y,ye=at.isBox3?at.min.z:0):(zt=Ye.width,Xt=Ye.height,ae=Ye.depth||1,le=0,ve=0,ye=0),ct!==null?(ie=ct.x,Ne=ct.y,be=ct.z):(ie=0,Ne=0,be=0);let Sn=Se.convert(Z.format),ke=Se.convert(Z.type),re;Z.isData3DTexture?(E.setTexture3D(Z,0),re=R.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(E.setTexture2DArray(Z,0),re=R.TEXTURE_2D_ARRAY):(E.setTexture2D(Z,0),re=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,Z.unpackAlignment);let oi=R.getParameter(R.UNPACK_ROW_LENGTH),Me=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Vn=R.getParameter(R.UNPACK_SKIP_PIXELS),ai=R.getParameter(R.UNPACK_SKIP_ROWS),Cn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ye.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ye.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,le),R.pixelStorei(R.UNPACK_SKIP_ROWS,ve),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ye);let ms=w.isDataArrayTexture||w.isData3DTexture,Ve=Z.isDataArrayTexture||Z.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let vn=Pt.get(w),ji=Pt.get(Z),hn=Pt.get(vn.__renderTarget),Hn=Pt.get(ji.__renderTarget);Bt.bindFramebuffer(R.READ_FRAMEBUFFER,hn.__webglFramebuffer),Bt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let li=0;li<ae;li++)ms&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,q,ye+li),w.isDepthTexture?(Ve&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pt.get(Z).__webglTexture,q,be+li),R.blitFramebuffer(le,ve,zt,Xt,ie,Ne,zt,Xt,R.DEPTH_BUFFER_BIT,R.NEAREST)):Ve?R.copyTexSubImage3D(re,q,ie,Ne,be+li,le,ve,zt,Xt):R.copyTexSubImage2D(re,q,ie,Ne,be+li,le,ve,zt,Xt);Bt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ve?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(re,q,ie,Ne,be,zt,Xt,ae,Sn,ke,Ye.data):Z.isCompressedArrayTexture?R.compressedTexSubImage3D(re,q,ie,Ne,be,zt,Xt,ae,Sn,Ye.data):R.texSubImage3D(re,q,ie,Ne,be,zt,Xt,ae,Sn,ke,Ye):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,q,ie,Ne,zt,Xt,Sn,ke,Ye.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,q,ie,Ne,Ye.width,Ye.height,Sn,Ye.data):R.texSubImage2D(R.TEXTURE_2D,q,ie,Ne,zt,Xt,Sn,ke,Ye);R.pixelStorei(R.UNPACK_ROW_LENGTH,oi),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Me),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Vn),R.pixelStorei(R.UNPACK_SKIP_ROWS,ai),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Cn),q===0&&Z.generateMipmaps&&R.generateMipmap(re),Bt.unbindTexture()},this.copyTextureToTexture3D=function(w,Z,at=null,ct=null,q=0){return w.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,ct=arguments[1]||null,w=arguments[2],Z=arguments[3],q=arguments[4]||0),Fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,Z,at,ct,q)},this.initRenderTarget=function(w){Pt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),Bt.unbindTexture()},this.resetState=function(){P=0,D=0,F=null,Bt.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var Qo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new de(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mr=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Wi=class extends Jn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ta=new k,ea=new k,du=new Qe,Ur=new cs,Co=new Cs,el=new k,pu=new k,rc=class extends En{constructor(t=new Fe,e=new Wi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ta.fromBufferAttribute(e,s-1),ea.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;du.copy(s).invert(),Ur.copy(t.ray).applyMatrix4(du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let _=m,g=v-1;_<g;_+=c){let d=h.getX(_),C=h.getX(_+1),T=Ro(this,t,Ur,l,d,C);T&&e.push(T)}if(this.isLineLoop){let _=h.getX(v-1),g=h.getX(m),d=Ro(this,t,Ur,l,_,g);d&&e.push(d)}}else{let m=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let _=m,g=v-1;_<g;_+=c){let d=Ro(this,t,Ur,l,_,_+1);d&&e.push(d)}if(this.isLineLoop){let _=Ro(this,t,Ur,l,v-1,m);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ro(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(ta.fromBufferAttribute(o,s),ea.fromBufferAttribute(o,r),e.distanceSqToSegment(ta,ea,el,pu)>n)return;el.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(el);if(!(l<t.near||l>t.far))return{distance:l,point:pu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var mu=new k,gu=new k,Ps=class extends rc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)mu.fromBufferAttribute(e,s),gu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mu.distanceTo(gu);t.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hs=class extends Jn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xu=new Qe,oc=new cs,Po=new Cs,Io=new k,gr=class extends En{constructor(t=new Fe,e=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;xu.copy(s).invert(),oc.copy(t.ray).applyMatrix4(xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let v=f,_=m;v<_;v++){let g=c.getX(v);Io.fromBufferAttribute(u,g),_u(Io,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,_=m;v<_;v++)Io.fromBufferAttribute(u,v),_u(Io,v,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _u(i,t,e,n,s,r,o){let a=oc.distanceSqToPoint(i);if(a<e){let l=new k;oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xr=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xr=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],v=0,_=[],g=n/2,d=0;C(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(m,2));function C(){let b=new k,z=new k,P=0,D=(e-t)/n;for(let F=0;F<=r;F++){let x=[],M=F/r,L=M*(e-t)+t;for(let H=0;H<=s;H++){let j=H/s,it=j*l+a,rt=Math.sin(it),J=Math.cos(it);z.x=L*rt,z.y=-M*n+g,z.z=L*J,u.push(z.x,z.y,z.z),b.set(rt,D,J).normalize(),f.push(b.x,b.y,b.z),m.push(j,1-M),x.push(v++)}_.push(x)}for(let F=0;F<s;F++)for(let x=0;x<r;x++){let M=_[x][F],L=_[x+1][F],H=_[x+1][F+1],j=_[x][F+1];(t>0||x!==0)&&(h.push(M,L,j),P+=3),(e>0||x!==r-1)&&(h.push(L,H,j),P+=3)}c.addGroup(d,P,0),d+=P}function T(b){let z=v,P=new ge,D=new k,F=0,x=b===!0?t:e,M=b===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,g*M,0),f.push(0,M,0),m.push(.5,.5),v++;let L=v;for(let H=0;H<=s;H++){let it=H/s*l+a,rt=Math.cos(it),J=Math.sin(it);D.x=x*J,D.y=g*M,D.z=x*rt,u.push(D.x,D.y,D.z),f.push(0,M,0),P.x=rt*.5+.5,P.y=J*.5*M+.5,m.push(P.x,P.y),v++}for(let H=0;H<s;H++){let j=z+H,it=L+H;b===!0?h.push(it,it+1,j):h.push(it+1,it,j),F+=3}c.addGroup(d,F,b===!0?1:2),d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Lo=new k,Do=new k,nl=new k,Uo=new ss,na=class extends Fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(sr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},m=[];for(let v=0;v<l;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);let{a:_,b:g,c:d}=Uo;if(_.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Uo.getNormal(nl),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let C=0;C<3;C++){let T=(C+1)%3,b=u[C],z=u[T],P=Uo[h[C]],D=Uo[h[T]],F=`${b}_${z}`,x=`${z}_${b}`;x in f&&f[x]?(nl.dot(f[x].normal)<=r&&(m.push(P.x,P.y,P.z),m.push(D.x,D.y,D.z)),f[x]=null):F in f||(f[F]={index0:c[C],index1:c[T],normal:nl.clone()})}}for(let v in f)if(f[v]){let{index0:_,index1:g}=f[v];Lo.fromBufferAttribute(a,_),Do.fromBufferAttribute(a,g),m.push(Lo.x,Lo.y,Lo.z),m.push(Do.x,Do.y,Do.z)}this.setAttribute("position",new Ue(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var ia=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,m=[],v=[],_=[],g=[];for(let d=0;d<=n;d++){let C=[],T=d/n,b=0;d===0&&o===0?b=.5/e:d===n&&l===Math.PI&&(b=-.5/e);for(let z=0;z<=e;z++){let P=z/e;u.x=-t*Math.cos(s+P*r)*Math.sin(o+T*a),u.y=t*Math.cos(o+T*a),u.z=t*Math.sin(s+P*r)*Math.sin(o+T*a),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(P+b,1-T),C.push(c++)}h.push(C)}for(let d=0;d<n;d++)for(let C=0;C<e;C++){let T=h[d][C+1],b=h[d][C],z=h[d+1][C],P=h[d+1][C+1];(d!==0||o>0)&&m.push(T,b,P),(d!==n-1||l<Math.PI)&&m.push(b,z,P)}this.setIndex(m),this.setAttribute("position",new Ue(v,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ei=class extends Jn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sa=class extends Ei{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Xi=class extends Jn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new de(16777215),this.specular=new de(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function No(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function S1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _r=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends _r{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xh:r=t,a=2*e-n;break;case _h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:o=t,l=2*n-e;break;case _h:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),_=v*v,g=_*v,d=-f*g+2*f*_-f*v,C=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*v+1,T=(-1-m)*g+(1.5+m)*_+.5*v,b=m*g-m*_;for(let z=0;z!==a;++z)r[z]=d*o[h+z]+C*o[c+z]+T*o[l+z]+b*o[u+z];return r}},lc=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},cc=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&S1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,m=u+n;for(let v=0;v!==n;++v){let _=e[u+v];if(_!==e[f+v]||_!==e[m+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Hl;var Is=class extends gi{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Vo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends gi{};hc.prototype.ValueTypeName="color";var uc=class extends gi{};uc.prototype.ValueTypeName="number";var fc=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)pi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ra=class extends gi{InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends gi{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Vo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends gi{};dc.prototype.ValueTypeName="vector";var oa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},pc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],v=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null}}},w1=new pc,Kn=class{constructor(t){this.manager=t!==void 0?t:w1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},mc=class extends Error{constructor(t,e){super(t),this.response=e}},us=class extends Kn{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=oa.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Fi[t]!==void 0){Fi[t].push({onLoad:e,onProgress:n,onError:s});return}Fi[t]=[],Fi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Fi[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=f?parseInt(f):0,v=m!==0,_=0,g=new ReadableStream({start(d){C();function C(){u.read().then(({done:T,value:b})=>{if(T)d.close();else{_+=b.byteLength;let z=new ProgressEvent("progress",{lengthComputable:v,loaded:_,total:m});for(let P=0,D=h.length;P<D;P++){let F=h[P];F.onProgress&&F.onProgress(z)}d.enqueue(b),C()}},T=>{d.error(T)})}}});return new Response(g)}else throw new mc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(f);return c.arrayBuffer().then(v=>m.decode(v))}}}).then(c=>{oa.add(t,c);let h=Fi[t];delete Fi[t];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onLoad&&m.onLoad(c)}}).catch(c=>{let h=Fi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Fi[t];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onError&&m.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var gc=class extends Kn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=oa.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Hr("img");function l(){h(),oa.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var aa=class extends Kn{constructor(t){super(t)}load(t,e,n,s){let r=new jn,o=new gc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},$r=class extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},la=class extends $r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},il=new Qe,vu=new k,yu=new k,ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(vu),yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yu),e.updateMatrixWorld(),il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Mu=new Qe,Nr=new k,sl=new k,xc=class extends ca{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Nr),sl.copy(n.position),sl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(sl),n.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu)}},ha=class extends $r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_c=class extends ca{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Uc="\\[\\]\\.:\\/",E1=new RegExp("["+Uc+"]","g"),Nc="[^"+Uc+"]",A1="[^"+Uc.replace("\\.","")+"]",T1=/((?:WC+[\/:])*)/.source.replace("WC",Nc),C1=/(WCOD+)?/.source.replace("WCOD",A1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),P1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),I1=new RegExp("^"+T1+C1+R1+P1+"$"),L1=["material","materials","bones","map"],vc=class{constructor(t,e,n){let s=n||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},rn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E1,"")}static parseTrackName(t){let e=I1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=vc;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mx=new Float32Array(1);var bu=new Qe,fa=class{constructor(t,e,n=0,s=1/0){this.ray=new cs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bu),this}intersectObject(t,e=!0,n=[]){return yc(t,this,n,e),n.sort(Su),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yc(t[s],this,n,e);return n.sort(Su),n}};function Su(i,t){return i.distance-t.distance}function yc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yc(r[o],t,e,!0)}}var qr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(wn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var da=class extends Hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mc);var $u={type:"change"},Oc={type:"start"},Yu={type:"end"},xa=new cs,qu=new fi,U1=Math.cos(70*Ou.DEG2RAD),xn=new k,Wn=2*Math.PI,Ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fc=1e-6,_a=class extends da{constructor(t,e=null){super(t,e),this.state=Ke.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ds.ROTATE,MIDDLE:Ds.DOLLY,RIGHT:Ds.PAN},this.touches={ONE:Us.ROTATE,TWO:Us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new pi,this._lastTargetPosition=new k,this._quat=new pi().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new k,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new k,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=F1.bind(this),this._onPointerDown=N1.bind(this),this._onPointerUp=O1.bind(this),this._onContextMenu=W1.bind(this),this._onMouseWheel=k1.bind(this),this._onKeyDown=V1.bind(this),this._onTouchStart=H1.bind(this),this._onTouchMove=G1.bind(this),this._onMouseDown=z1.bind(this),this._onMouseMove=B1.bind(this),this._interceptControlDown=X1.bind(this),this._interceptControlUp=$1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($u),this.update(),this.state=Ke.NONE}update(t=null){let e=this.object.position;xn.copy(e).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===Ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Wn:n>Math.PI&&(n-=Wn),s<-Math.PI?s+=Wn:s>Math.PI&&(s-=Wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=xn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(xa.origin.copy(this.object.position),xa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xa.direction))<U1?this.object.lookAt(this.target):(qu.setFromNormalAndCoplanarPoint(this.object.up,this.target),xa.intersectPlane(qu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fc||this._lastTargetPosition.distanceToSquared(this.target)>Fc?(this.dispatchEvent($u),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Wn/60*this.autoRotateSpeed*t:Wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xn.setFromMatrixColumn(e,0),xn.multiplyScalar(-t),this._panOffset.add(xn)}_panUp(t,e){this.screenSpacePanning===!0?xn.setFromMatrixColumn(e,1):(xn.setFromMatrixColumn(e,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(t),this._panOffset.add(xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xn.copy(s).sub(this.target);let r=xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ge,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function N1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function F1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function O1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yu),this.state=Ke.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function z1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ke.DOLLY;break;case Ds.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ke.ROTATE}break;case Ds.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ke.PAN}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(Oc)}function B1(i){switch(this.state){case Ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function k1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ke.NONE||(i.preventDefault(),this.dispatchEvent(Oc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yu))}function V1(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function H1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Us.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ke.TOUCH_ROTATE;break;case Us.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ke.TOUCH_PAN;break;default:this.state=Ke.NONE}break;case 2:switch(this.touches.TWO){case Us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ke.TOUCH_DOLLY_PAN;break;case Us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ke.TOUCH_DOLLY_ROTATE;break;default:this.state=Ke.NONE}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(Oc)}function G1(i){switch(this._trackPointer(i),this.state){case Ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ke.NONE}}function W1(i){this.enabled!==!1&&i.preventDefault()}function X1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var va=class extends Kn{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new us(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},n,s)}parse(t){function e(c){let h=new DataView(c),u=32/8*3+32/8*3*3+16/8,f=h.getUint32(80,!0);if(80+32/8+f*u===h.byteLength)return!0;let v=[115,111,108,105,100];for(let _=0;_<5;_++)if(n(v,h,_))return!1;return!0}function n(c,h,u){for(let f=0,m=c.length;f<m;f++)if(c[f]!==h.getUint8(u+f))return!1;return!0}function s(c){let h=new DataView(c),u=h.getUint32(80,!0),f,m,v,_=!1,g,d,C,T,b;for(let L=0;L<70;L++)h.getUint32(L,!1)==1129270351&&h.getUint8(L+4)==82&&h.getUint8(L+5)==61&&(_=!0,g=new Float32Array(u*3*3),d=h.getUint8(L+6)/255,C=h.getUint8(L+7)/255,T=h.getUint8(L+8)/255,b=h.getUint8(L+9)/255);let z=84,P=12*4+2,D=new Fe,F=new Float32Array(u*3*3),x=new Float32Array(u*3*3),M=new de;for(let L=0;L<u;L++){let H=z+L*P,j=h.getFloat32(H,!0),it=h.getFloat32(H+4,!0),rt=h.getFloat32(H+8,!0);if(_){let J=h.getUint16(H+48,!0);J&32768?(f=d,m=C,v=T):(f=(J&31)/31,m=(J>>5&31)/31,v=(J>>10&31)/31)}for(let J=1;J<=3;J++){let ot=H+J*12,Y=L*3*3+(J-1)*3;F[Y]=h.getFloat32(ot,!0),F[Y+1]=h.getFloat32(ot+4,!0),F[Y+2]=h.getFloat32(ot+8,!0),x[Y]=j,x[Y+1]=it,x[Y+2]=rt,_&&(M.setRGB(f,m,v,Mn),g[Y]=M.r,g[Y+1]=M.g,g[Y+2]=M.b)}}return D.setAttribute("position",new Je(F,3)),D.setAttribute("normal",new Je(x,3)),_&&(D.setAttribute("color",new Je(g,3)),D.hasColors=!0,D.alpha=b),D}function r(c){let h=new Fe,u=/solid([\s\S]*?)endsolid/g,f=/facet([\s\S]*?)endfacet/g,m=/solid\s(.+)/,v=0,_=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+_+_+_,"g"),d=new RegExp("normal"+_+_+_,"g"),C=[],T=[],b=[],z=new k,P,D=0,F=0,x=0;for(;(P=u.exec(c))!==null;){F=x;let M=P[0],L=(P=m.exec(M))!==null?P[1]:"";for(b.push(L);(P=f.exec(M))!==null;){let it=0,rt=0,J=P[0];for(;(P=d.exec(J))!==null;)z.x=parseFloat(P[1]),z.y=parseFloat(P[2]),z.z=parseFloat(P[3]),rt++;for(;(P=g.exec(J))!==null;)C.push(parseFloat(P[1]),parseFloat(P[2]),parseFloat(P[3])),T.push(z.x,z.y,z.z),it++,x++;rt!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+v),it!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+v),v++}let H=F,j=x-F;h.userData.groupNames=b,h.addGroup(H,j,D),D++}return h.setAttribute("position",new Ue(C,3)),h.setAttribute("normal",new Ue(T,3)),h}function o(c){return typeof c!="string"?new TextDecoder().decode(c):c}function a(c){if(typeof c=="string"){let h=new Uint8Array(c.length);for(let u=0;u<c.length;u++)h[u]=c.charCodeAt(u)&255;return h.buffer||h}else return c}let l=a(t);return e(l)?s(l):r(o(t))}};var q1=/^[og]\s*(.+)?/,Y1=/^mtllib /,Z1=/^usemtl /,j1=/^usemap /,Zu=/\s+/,ju=new k,zc=new k,Ju=new k,Ku=new k,ri=new k,ya=new de;function J1(){let i={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(t,e){if(this.object&&this.object.fromDeclaration===!1){this.object.name=t,this.object.fromDeclaration=e!==!1;return}let n=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:t||"",fromDeclaration:e!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(s,r){let o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);let a={index:this.materials.length,name:s||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){let c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(s){let r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),s&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return s&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},n&&n.name&&typeof n.clone=="function"){let s=n.clone(0);s.inherited=!0,this.object.materials.push(s)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(t,e){let n=parseInt(t,10);return(n>=0?n-1:n+e/3)*3},parseNormalIndex:function(t,e){let n=parseInt(t,10);return(n>=0?n-1:n+e/3)*3},parseUVIndex:function(t,e){let n=parseInt(t,10);return(n>=0?n-1:n+e/2)*2},addVertex:function(t,e,n){let s=this.vertices,r=this.object.geometry.vertices;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[n+0],s[n+1],s[n+2])},addVertexPoint:function(t){let e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addVertexLine:function(t){let e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addNormal:function(t,e,n){let s=this.normals,r=this.object.geometry.normals;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[n+0],s[n+1],s[n+2])},addFaceNormal:function(t,e,n){let s=this.vertices,r=this.object.geometry.normals;ju.fromArray(s,t),zc.fromArray(s,e),Ju.fromArray(s,n),ri.subVectors(Ju,zc),Ku.subVectors(ju,zc),ri.cross(Ku),ri.normalize(),r.push(ri.x,ri.y,ri.z),r.push(ri.x,ri.y,ri.z),r.push(ri.x,ri.y,ri.z)},addColor:function(t,e,n){let s=this.colors,r=this.object.geometry.colors;s[t]!==void 0&&r.push(s[t+0],s[t+1],s[t+2]),s[e]!==void 0&&r.push(s[e+0],s[e+1],s[e+2]),s[n]!==void 0&&r.push(s[n+0],s[n+1],s[n+2])},addUV:function(t,e,n){let s=this.uvs,r=this.object.geometry.uvs;r.push(s[t+0],s[t+1]),r.push(s[e+0],s[e+1]),r.push(s[n+0],s[n+1])},addDefaultUV:function(){let t=this.object.geometry.uvs;t.push(0,0),t.push(0,0),t.push(0,0)},addUVLine:function(t){let e=this.uvs;this.object.geometry.uvs.push(e[t+0],e[t+1])},addFace:function(t,e,n,s,r,o,a,l,c){let h=this.vertices.length,u=this.parseVertexIndex(t,h),f=this.parseVertexIndex(e,h),m=this.parseVertexIndex(n,h);if(this.addVertex(u,f,m),this.addColor(u,f,m),a!==void 0&&a!==""){let v=this.normals.length;u=this.parseNormalIndex(a,v),f=this.parseNormalIndex(l,v),m=this.parseNormalIndex(c,v),this.addNormal(u,f,m)}else this.addFaceNormal(u,f,m);if(s!==void 0&&s!==""){let v=this.uvs.length;u=this.parseUVIndex(s,v),f=this.parseUVIndex(r,v),m=this.parseUVIndex(o,v),this.addUV(u,f,m),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(t){this.object.geometry.type="Points";let e=this.vertices.length;for(let n=0,s=t.length;n<s;n++){let r=this.parseVertexIndex(t[n],e);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(t,e){this.object.geometry.type="Line";let n=this.vertices.length,s=this.uvs.length;for(let r=0,o=t.length;r<o;r++)this.addVertexLine(this.parseVertexIndex(t[r],n));for(let r=0,o=e.length;r<o;r++)this.addUVLine(this.parseUVIndex(e[r],s))}};return i.startObject("",!1),i}var Ma=class extends Kn{constructor(t){super(t),this.materials=null}load(t,e,n,s){let r=this,o=new us(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},n,s)}setMaterials(t){return this.materials=t,this}parse(t){let e=new J1;t.indexOf(`\r
`)!==-1&&(t=t.replace(/\r\n/g,`
`)),t.indexOf(`\\
`)!==-1&&(t=t.replace(/\\\n/g,""));let n=t.split(`
`),s=[];for(let a=0,l=n.length;a<l;a++){let c=n[a].trimStart();if(c.length===0)continue;let h=c.charAt(0);if(h!=="#")if(h==="v"){let u=c.split(Zu);switch(u[0]){case"v":e.vertices.push(parseFloat(u[1]),parseFloat(u[2]),parseFloat(u[3])),u.length>=7?(ya.setRGB(parseFloat(u[4]),parseFloat(u[5]),parseFloat(u[6]),Mn),e.colors.push(ya.r,ya.g,ya.b)):e.colors.push(void 0,void 0,void 0);break;case"vn":e.normals.push(parseFloat(u[1]),parseFloat(u[2]),parseFloat(u[3]));break;case"vt":e.uvs.push(parseFloat(u[1]),parseFloat(u[2]));break}}else if(h==="f"){let f=c.slice(1).trim().split(Zu),m=[];for(let _=0,g=f.length;_<g;_++){let d=f[_];if(d.length>0){let C=d.split("/");m.push(C)}}let v=m[0];for(let _=1,g=m.length-1;_<g;_++){let d=m[_],C=m[_+1];e.addFace(v[0],d[0],C[0],v[1],d[1],C[1],v[2],d[2],C[2])}}else if(h==="l"){let u=c.substring(1).trim().split(" "),f=[],m=[];if(c.indexOf("/")===-1)f=u;else for(let v=0,_=u.length;v<_;v++){let g=u[v].split("/");g[0]!==""&&f.push(g[0]),g[1]!==""&&m.push(g[1])}e.addLineGeometry(f,m)}else if(h==="p"){let f=c.slice(1).trim().split(" ");e.addPointGeometry(f)}else if((s=q1.exec(c))!==null){let u=(" "+s[0].slice(1).trim()).slice(1);e.startObject(u)}else if(Z1.test(c))e.object.startMaterial(c.substring(7).trim(),e.materialLibraries);else if(Y1.test(c))e.materialLibraries.push(c.substring(7).trim());else if(j1.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(h==="s"){if(s=c.split(" "),s.length>1){let f=s[1].trim().toLowerCase();e.object.smooth=f!=="0"&&f!=="off"}else e.object.smooth=!0;let u=e.object.currentMaterial();u&&(u.smooth=e.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}e.finalize();let r=new ii;if(r.materialLibraries=[].concat(e.materialLibraries),!(e.objects.length===1&&e.objects[0].geometry.vertices.length===0)===!0)for(let a=0,l=e.objects.length;a<l;a++){let c=e.objects[a],h=c.geometry,u=c.materials,f=h.type==="Line",m=h.type==="Points",v=!1;if(h.vertices.length===0)continue;let _=new Fe;_.setAttribute("position",new Ue(h.vertices,3)),h.normals.length>0&&_.setAttribute("normal",new Ue(h.normals,3)),h.colors.length>0&&(v=!0,_.setAttribute("color",new Ue(h.colors,3))),h.hasUVIndices===!0&&_.setAttribute("uv",new Ue(h.uvs,2));let g=[];for(let C=0,T=u.length;C<T;C++){let b=u[C],z=b.name+"_"+b.smooth+"_"+v,P=e.materials[z];if(this.materials!==null){if(P=this.materials.create(b.name),f&&P&&!(P instanceof Wi)){let D=new Wi;Jn.prototype.copy.call(D,P),D.color.copy(P.color),P=D}else if(m&&P&&!(P instanceof hs)){let D=new hs({size:10,sizeAttenuation:!1});Jn.prototype.copy.call(D,P),D.color.copy(P.color),D.map=P.map,P=D}}P===void 0&&(f?P=new Wi:m?P=new hs({size:1,sizeAttenuation:!1}):P=new Xi,P.name=b.name,P.flatShading=!b.smooth,P.vertexColors=v,e.materials[z]=P),g.push(P)}let d;if(g.length>1){for(let C=0,T=u.length;C<T;C++){let b=u[C];_.addGroup(b.groupStart,b.groupCount,C)}f?d=new Ps(_,g):m?d=new gr(_,g):d=new Ee(_,g)}else f?d=new Ps(_,g[0]):m?d=new gr(_,g[0]):d=new Ee(_,g[0]);d.name=c.name,r.add(d)}else if(e.vertices.length>0){let a=new hs({size:1,sizeAttenuation:!1}),l=new Fe;l.setAttribute("position",new Ue(e.vertices,3)),e.colors.length>0&&e.colors[0]!==void 0&&(l.setAttribute("color",new Ue(e.colors,3)),a.vertexColors=!0);let c=new gr(l,a);r.add(c)}return r}};var an=Uint8Array,Qn=Uint16Array,Zc=Int32Array,ba=new an([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Sa=new an([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Gc=new an([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),rf=function(i,t){for(var e=new Qn(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Zc(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},of=rf(ba,2),af=of.b,Wc=of.r;af[28]=258,Wc[258]=28;var lf=rf(Sa,0),K1=lf.b,Qu=lf.r,Xc=new Qn(32768);for($e=0;$e<32768;++$e)$i=($e&43690)>>1|($e&21845)<<1,$i=($i&52428)>>2|($i&13107)<<2,$i=($i&61680)>>4|($i&3855)<<4,Xc[$e]=(($i&65280)>>8|($i&255)<<8)>>1;var $i,$e,Ti=function(i,t,e){for(var n=i.length,s=0,r=new Qn(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new Qn(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Qn(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],u=o[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Xc[u]>>l]=c}else for(a=new Qn(n),s=0;s<n;++s)i[s]&&(a[s]=Xc[o[i[s]-1]++]>>15-i[s]);return a},fs=new an(288);for($e=0;$e<144;++$e)fs[$e]=8;var $e;for($e=144;$e<256;++$e)fs[$e]=9;var $e;for($e=256;$e<280;++$e)fs[$e]=7;var $e;for($e=280;$e<288;++$e)fs[$e]=8;var $e,Jr=new an(32);for($e=0;$e<32;++$e)Jr[$e]=5;var $e,Q1=Ti(fs,9,0),tx=Ti(fs,9,1),ex=Ti(Jr,5,0),nx=Ti(Jr,5,1),Bc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},xi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},kc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},jc=function(i){return(i+7)/8|0},Kr=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new an(i.subarray(t,e))};var ix=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Bn=function(i,t,e){var n=new Error(t||ix[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Bn),!e)throw n;return n},sx=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new an(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new an(s*3));var c=function($){var tt=e.length;if($>tt){var gt=new an(Math.max(tt*2,$));gt.set(e),e=gt}},h=t.f||0,u=t.p||0,f=t.b||0,m=t.l,v=t.d,_=t.m,g=t.n,d=s*8;do{if(!m){h=xi(i,u,1);var C=xi(i,u+1,3);if(u+=3,C)if(C==1)m=tx,v=nx,_=9,g=5;else if(C==2){var P=xi(i,u,31)+257,D=xi(i,u+10,15)+4,F=P+xi(i,u+5,31)+1;u+=14;for(var x=new an(F),M=new an(19),L=0;L<D;++L)M[Gc[L]]=xi(i,u+L*3,7);u+=D*3;for(var H=Bc(M),j=(1<<H)-1,it=Ti(M,H,1),L=0;L<F;){var rt=it[xi(i,u,j)];u+=rt&15;var T=rt>>4;if(T<16)x[L++]=T;else{var J=0,ot=0;for(T==16?(ot=3+xi(i,u,3),u+=2,J=x[L-1]):T==17?(ot=3+xi(i,u,7),u+=3):T==18&&(ot=11+xi(i,u,127),u+=7);ot--;)x[L++]=J}}var Y=x.subarray(0,P),mt=x.subarray(P);_=Bc(Y),g=Bc(mt),m=Ti(Y,_,1),v=Ti(mt,g,1)}else Bn(1);else{var T=jc(u)+4,b=i[T-4]|i[T-3]<<8,z=T+b;if(z>s){l&&Bn(0);break}a&&c(f+b),e.set(i.subarray(T,z),f),t.b=f+=b,t.p=u=z*8,t.f=h;continue}if(u>d){l&&Bn(0);break}}a&&c(f+131072);for(var It=(1<<_)-1,Vt=(1<<g)-1,Jt=u;;Jt=u){var J=m[kc(i,u)&It],ut=J>>4;if(u+=J&15,u>d){l&&Bn(0);break}if(J||Bn(2),ut<256)e[f++]=ut;else if(ut==256){Jt=u,m=null;break}else{var V=ut-254;if(ut>264){var L=ut-257,K=ba[L];V=xi(i,u,(1<<K)-1)+af[L],u+=K}var U=v[kc(i,u)&Vt],I=U>>4;U||Bn(3),u+=U&15;var mt=K1[I];if(I>3){var K=Sa[I];mt+=kc(i,u)&(1<<K)-1,u+=K}if(u>d){l&&Bn(0);break}a&&c(f+131072);var B=f+V;if(f<mt){var W=r-mt,et=Math.min(mt,B);for(W+f<0&&Bn(3);f<et;++f)e[f]=n[W+f]}for(;f<B;++f)e[f]=e[f-mt]}}t.l=m,t.p=Jt,t.b=f,t.f=h,m&&(h=1,t.m=_,t.d=v,t.n=g)}while(!h);return f!=e.length&&o?Kr(e,0,f):e.subarray(0,f)},qi=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},Zr=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},Vc=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var s=e.length,r=e.slice();if(!s)return{t:hf,l:0};if(s==1){var o=new an(e[0].s+1);return o[e[0].s]=1,{t:o,l:1}}e.sort(function(z,P){return z.f-P.f}),e.push({s:-1,f:25001});var a=e[0],l=e[1],c=0,h=1,u=2;for(e[0]={s:-1,f:a.f+l.f,l:a,r:l};h!=s-1;)a=e[e[c].f<e[u].f?c++:u++],l=e[c!=h&&e[c].f<e[u].f?c++:u++],e[h++]={s:-1,f:a.f+l.f,l:a,r:l};for(var f=r[0].s,n=1;n<s;++n)r[n].s>f&&(f=r[n].s);var m=new Qn(f+1),v=$c(e[h-1],m,0);if(v>t){var n=0,_=0,g=v-t,d=1<<g;for(r.sort(function(P,D){return m[D.s]-m[P.s]||P.f-D.f});n<s;++n){var C=r[n].s;if(m[C]>t)_+=d-(1<<v-m[C]),m[C]=t;else break}for(_>>=g;_>0;){var T=r[n].s;m[T]<t?_-=1<<t-m[T]++-1:++n}for(;n>=0&&_;--n){var b=r[n].s;m[b]==t&&(--m[b],++_)}v=t}return{t:new an(m),l:v}},$c=function(i,t,e){return i.s==-1?Math.max($c(i.l,t,e+1),$c(i.r,t,e+1)):t[i.s]=e},tf=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new Qn(++t),n=0,s=i[0],r=1,o=function(l){e[n++]=l},a=1;a<=t;++a)if(i[a]==s&&a!=t)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=i[a]}return{c:e.subarray(0,n),n:t}},jr=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},cf=function(i,t,e){var n=e.length,s=jc(t+2);i[s]=n&255,i[s+1]=n>>8,i[s+2]=i[s]^255,i[s+3]=i[s+1]^255;for(var r=0;r<n;++r)i[s+r+4]=e[r];return(s+4+n)*8},ef=function(i,t,e,n,s,r,o,a,l,c,h){qi(t,h++,e),++s[256];for(var u=Vc(s,15),f=u.t,m=u.l,v=Vc(r,15),_=v.t,g=v.l,d=tf(f),C=d.c,T=d.n,b=tf(_),z=b.c,P=b.n,D=new Qn(19),F=0;F<C.length;++F)++D[C[F]&31];for(var F=0;F<z.length;++F)++D[z[F]&31];for(var x=Vc(D,7),M=x.t,L=x.l,H=19;H>4&&!M[Gc[H-1]];--H);var j=c+5<<3,it=jr(s,fs)+jr(r,Jr)+o,rt=jr(s,f)+jr(r,_)+o+14+3*H+jr(D,M)+2*D[16]+3*D[17]+7*D[18];if(l>=0&&j<=it&&j<=rt)return cf(t,h,i.subarray(l,l+c));var J,ot,Y,mt;if(qi(t,h,1+(rt<it)),h+=2,rt<it){J=Ti(f,m,0),ot=f,Y=Ti(_,g,0),mt=_;var It=Ti(M,L,0);qi(t,h,T-257),qi(t,h+5,P-1),qi(t,h+10,H-4),h+=14;for(var F=0;F<H;++F)qi(t,h+3*F,M[Gc[F]]);h+=3*H;for(var Vt=[C,z],Jt=0;Jt<2;++Jt)for(var ut=Vt[Jt],F=0;F<ut.length;++F){var V=ut[F]&31;qi(t,h,It[V]),h+=M[V],V>15&&(qi(t,h,ut[F]>>5&127),h+=ut[F]>>12)}}else J=Q1,ot=fs,Y=ex,mt=Jr;for(var F=0;F<a;++F){var K=n[F];if(K>255){var V=K>>18&31;Zr(t,h,J[V+257]),h+=ot[V+257],V>7&&(qi(t,h,K>>23&31),h+=ba[V]);var U=K&31;Zr(t,h,Y[U]),h+=mt[U],U>3&&(Zr(t,h,K>>5&8191),h+=Sa[U])}else Zr(t,h,J[K]),h+=ot[K]}return Zr(t,h,J[256]),h+ot[256]},rx=new Zc([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),hf=new an(0),ox=function(i,t,e,n,s,r){var o=r.z||i.length,a=new an(n+o+5*(1+Math.ceil(o/7e3))+s),l=a.subarray(n,a.length-s),c=r.l,h=(r.r||0)&7;if(t){h&&(l[0]=r.r>>3);for(var u=rx[t-1],f=u>>13,m=u&8191,v=(1<<e)-1,_=r.p||new Qn(32768),g=r.h||new Qn(v+1),d=Math.ceil(e/3),C=2*d,T=function(R){return(i[R]^i[R+1]<<d^i[R+2]<<C)&v},b=new Zc(25e3),z=new Qn(288),P=new Qn(32),D=0,F=0,x=r.i||0,M=0,L=r.w||0,H=0;x+2<o;++x){var j=T(x),it=x&32767,rt=g[j];if(_[it]=rt,g[j]=it,L<=x){var J=o-x;if((D>7e3||M>24576)&&(J>423||!c)){h=ef(i,l,0,b,z,P,F,M,H,x-H,h),M=D=F=0,H=x;for(var ot=0;ot<286;++ot)z[ot]=0;for(var ot=0;ot<30;++ot)P[ot]=0}var Y=2,mt=0,It=m,Vt=it-rt&32767;if(J>2&&j==T(x-Vt))for(var Jt=Math.min(f,J)-1,ut=Math.min(32767,x),V=Math.min(258,J);Vt<=ut&&--It&&it!=rt;){if(i[x+Y]==i[x+Y-Vt]){for(var K=0;K<V&&i[x+K]==i[x+K-Vt];++K);if(K>Y){if(Y=K,mt=Vt,K>Jt)break;for(var U=Math.min(Vt,K-2),I=0,ot=0;ot<U;++ot){var B=x-Vt+ot&32767,W=_[B],et=B-W&32767;et>I&&(I=et,rt=B)}}}it=rt,rt=_[it],Vt+=it-rt&32767}if(mt){b[M++]=268435456|Wc[Y]<<18|Qu[mt];var $=Wc[Y]&31,tt=Qu[mt]&31;F+=ba[$]+Sa[tt],++z[257+$],++P[tt],L=x+Y,++D}else b[M++]=i[x],++z[i[x]]}}for(x=Math.max(x,L);x<o;++x)b[M++]=i[x],++z[i[x]];h=ef(i,l,c,b,z,P,F,M,H,x-H,h),c||(r.r=h&7|l[h/8|0]<<3,h-=7,r.h=g,r.p=_,r.i=x,r.w=L)}else{for(var x=r.w||0;x<o+c;x+=65535){var gt=x+65535;gt>=o&&(l[h/8|0]=c,gt=o),h=cf(l,h+1,i.subarray(x,gt))}r.i=o}return Kr(a,0,n+jc(h)+s)},ax=function(){for(var i=new Int32Array(256),t=0;t<256;++t){for(var e=t,n=9;--n;)e=(e&1&&-306674912)^e>>>1;i[t]=e}return i}(),lx=function(){var i=-1;return{p:function(t){for(var e=i,n=0;n<t.length;++n)e=ax[e&255^t[n]]^e>>>8;i=e},d:function(){return~i}}};var cx=function(i,t,e,n,s){if(!s&&(s={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),o=new an(r.length+i.length);o.set(r),o.set(i,r.length),i=o,s.w=r.length}return ox(i,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,s)},uf=function(i,t){var e={};for(var n in i)e[n]=i[n];for(var n in t)e[n]=t[n];return e};var Ai=function(i,t){return i[t]|i[t+1]<<8},_i=function(i,t){return(i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24)>>>0},Hc=function(i,t){return _i(i,t)+_i(i,t+4)*4294967296},An=function(i,t,e){for(;e;++t)i[t]=e,e>>>=8};function hx(i,t){return cx(i,t||{},0,0)}function ux(i,t){return sx(i,{i:2},t&&t.out,t&&t.dictionary)}var ff=function(i,t,e,n){for(var s in i){var r=i[s],o=t+s,a=n;Array.isArray(r)&&(a=uf(n,r[1]),r=r[0]),r instanceof an?e[o]=[r,a]:(e[o+="/"]=[new an(0),a],ff(r,o,e,n))}},nf=typeof TextEncoder<"u"&&new TextEncoder,qc=typeof TextDecoder<"u"&&new TextDecoder,fx=0;try{qc.decode(hf,{stream:!0}),fx=1}catch{}var dx=function(i){for(var t="",e=0;;){var n=i[e++],s=(n>127)+(n>223)+(n>239);if(e+s>i.length)return{s:t,r:Kr(i,e-1)};s?s==3?(n=((n&15)<<18|(i[e++]&63)<<12|(i[e++]&63)<<6|i[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):s&1?t+=String.fromCharCode((n&31)<<6|i[e++]&63):t+=String.fromCharCode((n&15)<<12|(i[e++]&63)<<6|i[e++]&63):t+=String.fromCharCode(n)}};function br(i,t){if(t){for(var e=new an(i.length),n=0;n<i.length;++n)e[n]=i.charCodeAt(n);return e}if(nf)return nf.encode(i);for(var s=i.length,r=new an(i.length+(i.length>>1)),o=0,a=function(h){r[o++]=h},n=0;n<s;++n){if(o+5>r.length){var l=new an(o+8+(s-n<<1));l.set(r),r=l}var c=i.charCodeAt(n);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|i.charCodeAt(++n)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return Kr(r,0,o)}function px(i,t){if(t){for(var e="",n=0;n<i.length;n+=16384)e+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return e}else{if(qc)return qc.decode(i);var s=dx(i),r=s.s,e=s.r;return e.length&&Bn(8),r}}var mx=function(i,t){return t+30+Ai(i,t+26)+Ai(i,t+28)},gx=function(i,t,e){var n=Ai(i,t+28),s=px(i.subarray(t+46,t+46+n),!(Ai(i,t+8)&2048)),r=t+46+n,o=_i(i,t+20),a=e&&o==4294967295?xx(i,r):[o,_i(i,t+24),_i(i,t+42)],l=a[0],c=a[1],h=a[2];return[Ai(i,t+10),l,c,s,r+Ai(i,t+30)+Ai(i,t+32),h]},xx=function(i,t){for(;Ai(i,t)!=1;t+=4+Ai(i,t+2));return[Hc(i,t+12),Hc(i,t+4),Hc(i,t+20)]},Yc=function(i){var t=0;if(i)for(var e in i){var n=i[e].length;n>65535&&Bn(9),t+=n+4}return t},sf=function(i,t,e,n,s,r,o,a){var l=n.length,c=e.extra,h=a&&a.length,u=Yc(c);An(i,t,o!=null?33639248:67324752),t+=4,o!=null&&(i[t++]=20,i[t++]=e.os),i[t]=20,t+=2,i[t++]=e.flag<<1|(r<0&&8),i[t++]=s&&8,i[t++]=e.compression&255,i[t++]=e.compression>>8;var f=new Date(e.mtime==null?Date.now():e.mtime),m=f.getFullYear()-1980;if((m<0||m>119)&&Bn(10),An(i,t,m<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,r!=-1&&(An(i,t,e.crc),An(i,t+4,r<0?-r-2:r),An(i,t+8,e.size)),An(i,t+12,l),An(i,t+14,u),t+=16,o!=null&&(An(i,t,h),An(i,t+6,e.attrs),An(i,t+10,o),t+=14),i.set(n,t),t+=l,u)for(var v in c){var _=c[v],g=_.length;An(i,t,+v),An(i,t+2,g),i.set(_,t+4),t+=4+g}return h&&(i.set(a,t),t+=h),t},_x=function(i,t,e,n,s){An(i,t,101010256),An(i,t+8,e),An(i,t+10,e),An(i,t+12,n),An(i,t+16,s)};function Jc(i,t){t||(t={});var e={},n=[];ff(i,"",e,t);var s=0,r=0;for(var o in e){var a=e[o],l=a[0],c=a[1],h=c.level==0?0:8,u=br(o),f=u.length,m=c.comment,v=m&&br(m),_=v&&v.length,g=Yc(c.extra);f>65535&&Bn(11);var d=h?hx(l,c):l,C=d.length,T=lx();T.p(l),n.push(uf(c,{size:l.length,crc:T.d(),c:d,f:u,m:v,u:f!=o.length||v&&m.length!=_,o:s,compression:h})),s+=30+f+g+C,r+=76+2*(f+g)+(_||0)+C}for(var b=new an(r+22),z=s,P=r-s,D=0;D<n.length;++D){var u=n[D];sf(b,u.o,u,u.f,u.u,u.c.length);var F=30+u.f.length+Yc(u.extra);b.set(u.c,u.o+F),sf(b,s,u,u.f,u.u,u.c.length,u.o,u.m),s+=16+F+(u.m?u.m.length:0)}return _x(b,s,n.length,P,z),b}function df(i,t){for(var e={},n=i.length-22;_i(i,n)!=101010256;--n)(!n||i.length-n>65558)&&Bn(13);var s=Ai(i,n+8);if(!s)return{};var r=_i(i,n+16),o=r==4294967295||s==65535;if(o){var a=_i(i,n-12);o=_i(i,a)==101075792,o&&(s=_i(i,a+32),r=_i(i,a+48))}for(var l=t&&t.filter,c=0;c<s;++c){var h=gx(i,r,o),u=h[0],f=h[1],m=h[2],v=h[3],_=h[4],g=h[5],d=mx(i,g);r=_,(!l||l({name:v,size:f,originalSize:m,compression:u}))&&(u?u==8?e[v]=ux(i.subarray(d,d+f),{out:new an(m)}):Bn(14,"unknown compression type "+u):e[v]=Kr(i,d,d+f))}return e}var Kc=Mn,wa=class extends Kn{constructor(t){super(t),this.availableExtensions=[]}load(t,e,n,s){let r=this,o=new us(r.manager);o.setPath(r.path),o.setResponseType("arraybuffer"),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this,n=new aa(this.manager);function s(U){let I=null,B=null,W,et,$=[],tt=[],gt,R={},Rt={},Ct={},vt=new TextDecoder;try{I=df(new Uint8Array(U))}catch(E){if(E instanceof ReferenceError)return console.error("THREE.3MFLoader: fflate missing and file is compressed."),null}for(B in I)B.match(/\_rels\/.rels$/)?W=B:B.match(/3D\/_rels\/.*\.model\.rels$/)?et=B:B.match(/^3D\/.*\.model$/)?$.push(B):B.match(/^3D\/Textures?\/.*/)&&tt.push(B);if(W===void 0)throw new Error("THREE.ThreeMFLoader: Cannot find relationship file `rels` in 3MF archive.");let Bt=I[W],Wt=vt.decode(Bt),Pt=r(Wt);if(et){let E=I[et],y=vt.decode(E);gt=r(y)}for(let E=0;E<$.length;E++){let y=$[E],G=I[y],pt=vt.decode(G),St=new DOMParser().parseFromString(pt,"application/xml");St.documentElement.nodeName.toLowerCase()!=="model"&&console.error("THREE.3MFLoader: Error loading 3MF - no 3MF document found: ",y);let yt=St.querySelector("model"),te={};for(let Ht=0;Ht<yt.attributes.length;Ht++){let Ce=yt.attributes[Ht];Ce.name.match(/^xmlns:(.+)$/)&&(te[Ce.value]=RegExp.$1)}let kt=P(yt);kt.xml=yt,0<Object.keys(te).length&&(kt.extensions=te),R[y]=kt}for(let E=0;E<tt.length;E++){let y=tt[E];Ct[y]=I[y].buffer}return{rels:Pt,modelRels:gt,model:R,printTicket:Rt,texture:Ct}}function r(U){let I=[],W=new DOMParser().parseFromString(U,"application/xml").querySelectorAll("Relationship");for(let et=0;et<W.length;et++){let $=W[et],tt={target:$.getAttribute("Target"),id:$.getAttribute("Id"),type:$.getAttribute("Type")};I.push(tt)}return I}function o(U){let I={};for(let B=0;B<U.length;B++){let W=U[B],et=W.getAttribute("name");0<=["Title","Designer","Description","Copyright","LicenseTerms","Rating","CreationDate","ModificationDate"].indexOf(et)&&(I[et]=W.textContent)}return I}function a(U){let I={id:U.getAttribute("id"),basematerials:[]},B=U.querySelectorAll("base");for(let W=0;W<B.length;W++){let et=B[W],$=v(et);$.index=W,I.basematerials.push($)}return I}function l(U){return{id:U.getAttribute("id"),path:U.getAttribute("path"),contenttype:U.getAttribute("contenttype"),tilestyleu:U.getAttribute("tilestyleu"),tilestylev:U.getAttribute("tilestylev"),filter:U.getAttribute("filter")}}function c(U){let I={id:U.getAttribute("id"),texid:U.getAttribute("texid"),displaypropertiesid:U.getAttribute("displaypropertiesid")},B=U.querySelectorAll("tex2coord"),W=[];for(let et=0;et<B.length;et++){let $=B[et],tt=$.getAttribute("u"),gt=$.getAttribute("v");W.push(parseFloat(tt),parseFloat(gt))}return I.uvs=new Float32Array(W),I}function h(U){let I={id:U.getAttribute("id"),displaypropertiesid:U.getAttribute("displaypropertiesid")},B=U.querySelectorAll("color"),W=[],et=new de;for(let $=0;$<B.length;$++){let gt=B[$].getAttribute("color");et.setStyle(gt.substring(0,7),Kc),W.push(et.r,et.g,et.b)}return I.colors=new Float32Array(W),I}function u(U){let I=U.children,B={};for(let W=0;W<I.length;W++){let et={type:I[W].nodeName.substring(2)};for(let $=0;$<I[W].attributes.length;$++){let tt=I[W].attributes[$];tt.specified&&(et[tt.name]=tt.value)}B[I[W].getAttribute("identifier")]=et}return B}function f(U){let I={id:U.getAttribute("id"),displayname:U.getAttribute("displayname")},B=U.children,W={};for(let et=0;et<B.length;et++){let $=B[et];if($.nodeName==="i:in"||$.nodeName==="i:out")W[$.nodeName==="i:in"?"inputs":"outputs"]=u($);else{let tt=$.children,gt={op:$.nodeName.substring(2),identifier:$.getAttribute("identifier")};for(let R=0;R<tt.length;R++)gt[tt[R].nodeName.substring(2)]=u(tt[R]);W[gt.identifier]=gt}}return I.operations=W,I}function m(U){let I={id:U.getAttribute("id")},B=U.querySelectorAll("pbmetallic"),W=[];for(let et=0;et<B.length;et++){let $=B[et];W.push({name:$.getAttribute("name"),metallicness:parseFloat($.getAttribute("metallicness")),roughness:parseFloat($.getAttribute("roughness"))})}return I.data=W,I}function v(U){let I={};return I.name=U.getAttribute("name"),I.displaycolor=U.getAttribute("displaycolor"),I.displaypropertiesid=U.getAttribute("displaypropertiesid"),I}function _(U){let I={},B=[],W=U.querySelectorAll("vertices vertex");for(let gt=0;gt<W.length;gt++){let R=W[gt],Rt=R.getAttribute("x"),Ct=R.getAttribute("y"),vt=R.getAttribute("z");B.push(parseFloat(Rt),parseFloat(Ct),parseFloat(vt))}I.vertices=new Float32Array(B);let et=[],$=[],tt=U.querySelectorAll("triangles triangle");for(let gt=0;gt<tt.length;gt++){let R=tt[gt],Rt=R.getAttribute("v1"),Ct=R.getAttribute("v2"),vt=R.getAttribute("v3"),Bt=R.getAttribute("p1"),Wt=R.getAttribute("p2"),Pt=R.getAttribute("p3"),E=R.getAttribute("pid"),y={};y.v1=parseInt(Rt,10),y.v2=parseInt(Ct,10),y.v3=parseInt(vt,10),$.push(y.v1,y.v2,y.v3),Bt&&(y.p1=parseInt(Bt,10)),Wt&&(y.p2=parseInt(Wt,10)),Pt&&(y.p3=parseInt(Pt,10)),E&&(y.pid=E),0<Object.keys(y).length&&et.push(y)}return I.triangleProperties=et,I.triangles=new Uint32Array($),I}function g(U){let I=[],B=U.querySelectorAll("component");for(let W=0;W<B.length;W++){let et=B[W],$=d(et);I.push($)}return I}function d(U){let I={};I.objectId=U.getAttribute("objectid");let B=U.getAttribute("transform");return B&&(I.transform=C(B)),I}function C(U){let I=[];U.split(" ").forEach(function(W){I.push(parseFloat(W))});let B=new Qe;return B.set(I[0],I[3],I[6],I[9],I[1],I[4],I[7],I[10],I[2],I[5],I[8],I[11],0,0,0,1),B}function T(U){let I={type:U.getAttribute("type")},B=U.getAttribute("id");B&&(I.id=B);let W=U.getAttribute("pid");W&&(I.pid=W);let et=U.getAttribute("pindex");et&&(I.pindex=et);let $=U.getAttribute("thumbnail");$&&(I.thumbnail=$);let tt=U.getAttribute("partnumber");tt&&(I.partnumber=tt);let gt=U.getAttribute("name");gt&&(I.name=gt);let R=U.querySelector("mesh");R&&(I.mesh=_(R));let Rt=U.querySelector("components");return Rt&&(I.components=g(Rt)),I}function b(U){let I={};I.basematerials={};let B=U.querySelectorAll("basematerials");for(let Rt=0;Rt<B.length;Rt++){let Ct=B[Rt],vt=a(Ct);I.basematerials[vt.id]=vt}I.texture2d={};let W=U.querySelectorAll("texture2d");for(let Rt=0;Rt<W.length;Rt++){let Ct=W[Rt],vt=l(Ct);I.texture2d[vt.id]=vt}I.colorgroup={};let et=U.querySelectorAll("colorgroup");for(let Rt=0;Rt<et.length;Rt++){let Ct=et[Rt],vt=h(Ct);I.colorgroup[vt.id]=vt}let $=U.querySelectorAll("implicitfunction");$.length>0&&(I.implicitfunction={});for(let Rt=0;Rt<$.length;Rt++){let Ct=$[Rt],vt=f(Ct);I.implicitfunction[vt.id]=vt}I.pbmetallicdisplayproperties={};let tt=U.querySelectorAll("pbmetallicdisplayproperties");for(let Rt=0;Rt<tt.length;Rt++){let Ct=tt[Rt],vt=m(Ct);I.pbmetallicdisplayproperties[vt.id]=vt}I.texture2dgroup={};let gt=U.querySelectorAll("texture2dgroup");for(let Rt=0;Rt<gt.length;Rt++){let Ct=gt[Rt],vt=c(Ct);I.texture2dgroup[vt.id]=vt}I.object={};let R=U.querySelectorAll("object");for(let Rt=0;Rt<R.length;Rt++){let Ct=R[Rt],vt=T(Ct);I.object[vt.id]=vt}return I}function z(U){let I=[],B=U.querySelectorAll("item");for(let W=0;W<B.length;W++){let et=B[W],$={objectId:et.getAttribute("objectid")},tt=et.getAttribute("transform");tt&&($.transform=C(tt)),I.push($)}return I}function P(U){let I={unit:U.getAttribute("unit")||"millimeter"},B=U.querySelectorAll("metadata");B&&(I.metadata=o(B));let W=U.querySelector("resources");W&&(I.resources=b(W));let et=U.querySelector("build");return et&&(I.build=z(et)),I}function D(U,I,B,W){let et=U.texid,tt=B.resources.texture2d[et];if(tt){let gt=W[tt.path],R=tt.contenttype,Rt=new Blob([gt],{type:R}),Ct=URL.createObjectURL(Rt),vt=n.load(Ct,function(){URL.revokeObjectURL(Ct)});switch(vt.colorSpace=Kc,tt.tilestyleu){case"wrap":vt.wrapS=ls;break;case"mirror":vt.wrapS=hr;break;case"none":case"clamp":vt.wrapS=bi;break;default:vt.wrapS=ls}switch(tt.tilestylev){case"wrap":vt.wrapT=ls;break;case"mirror":vt.wrapT=hr;break;case"none":case"clamp":vt.wrapT=bi;break;default:vt.wrapT=ls}switch(tt.filter){case"auto":vt.magFilter=zn,vt.minFilter=Si;break;case"linear":vt.magFilter=zn,vt.minFilter=zn,vt.generateMipmaps=!1;break;case"nearest":vt.magFilter=Gn,vt.minFilter=Gn,vt.generateMipmaps=!1;break;default:vt.magFilter=zn,vt.minFilter=Si}return vt}else return null}function F(U,I,B,W,et,$,tt){let gt=tt.pindex,R={};for(let vt=0,Bt=I.length;vt<Bt;vt++){let Wt=I[vt],Pt=Wt.p1!==void 0?Wt.p1:gt;R[Pt]===void 0&&(R[Pt]=[]),R[Pt].push(Wt)}let Rt=Object.keys(R),Ct=[];for(let vt=0,Bt=Rt.length;vt<Bt;vt++){let Wt=Rt[vt],Pt=R[Wt],E=U.basematerials[Wt],y=ot(E,W,et,$,tt,Y),G=new Fe,pt=[],St=B.vertices;for(let te=0,kt=Pt.length;te<kt;te++){let Ht=Pt[te];pt.push(St[Ht.v1*3+0]),pt.push(St[Ht.v1*3+1]),pt.push(St[Ht.v1*3+2]),pt.push(St[Ht.v2*3+0]),pt.push(St[Ht.v2*3+1]),pt.push(St[Ht.v2*3+2]),pt.push(St[Ht.v3*3+0]),pt.push(St[Ht.v3*3+1]),pt.push(St[Ht.v3*3+2])}G.setAttribute("position",new Ue(pt,3));let yt=new Ee(G,y);Ct.push(yt)}return Ct}function x(U,I,B,W,et,$,tt){let gt=new Fe,R=[],Rt=[],Ct=B.vertices,vt=U.uvs;for(let E=0,y=I.length;E<y;E++){let G=I[E];R.push(Ct[G.v1*3+0]),R.push(Ct[G.v1*3+1]),R.push(Ct[G.v1*3+2]),R.push(Ct[G.v2*3+0]),R.push(Ct[G.v2*3+1]),R.push(Ct[G.v2*3+2]),R.push(Ct[G.v3*3+0]),R.push(Ct[G.v3*3+1]),R.push(Ct[G.v3*3+2]),Rt.push(vt[G.p1*2+0]),Rt.push(vt[G.p1*2+1]),Rt.push(vt[G.p2*2+0]),Rt.push(vt[G.p2*2+1]),Rt.push(vt[G.p3*2+0]),Rt.push(vt[G.p3*2+1])}gt.setAttribute("position",new Ue(R,3)),gt.setAttribute("uv",new Ue(Rt,2));let Bt=ot(U,W,et,$,tt,D),Wt=new Xi({map:Bt,flatShading:!0});return new Ee(gt,Wt)}function M(U,I,B,W){let et=new Fe,$=[],tt=[],gt=B.vertices,R=U.colors;for(let vt=0,Bt=I.length;vt<Bt;vt++){let Wt=I[vt],Pt=Wt.v1,E=Wt.v2,y=Wt.v3;$.push(gt[Pt*3+0]),$.push(gt[Pt*3+1]),$.push(gt[Pt*3+2]),$.push(gt[E*3+0]),$.push(gt[E*3+1]),$.push(gt[E*3+2]),$.push(gt[y*3+0]),$.push(gt[y*3+1]),$.push(gt[y*3+2]);let G=Wt.p1!==void 0?Wt.p1:W.pindex,pt=Wt.p2!==void 0?Wt.p2:G,St=Wt.p3!==void 0?Wt.p3:G;tt.push(R[G*3+0]),tt.push(R[G*3+1]),tt.push(R[G*3+2]),tt.push(R[pt*3+0]),tt.push(R[pt*3+1]),tt.push(R[pt*3+2]),tt.push(R[St*3+0]),tt.push(R[St*3+1]),tt.push(R[St*3+2])}et.setAttribute("position",new Ue($,3)),et.setAttribute("color",new Ue(tt,3));let Rt=new Xi({vertexColors:!0,flatShading:!0});return new Ee(et,Rt)}function L(U){let I=new Fe;I.setIndex(new Je(U.triangles,1)),I.setAttribute("position",new Je(U.vertices,3));let B=new Xi({name:Kn.DEFAULT_MATERIAL_NAME,color:16777215,flatShading:!0});return new Ee(I,B)}function H(U,I,B,W,et,$){let tt=Object.keys(U),gt=[];for(let R=0,Rt=tt.length;R<Rt;R++){let Ct=tt[R],vt=U[Ct];switch(j(Ct,W)){case"material":let Wt=W.resources.basematerials[Ct],Pt=F(Wt,vt,I,B,W,et,$);for(let G=0,pt=Pt.length;G<pt;G++)gt.push(Pt[G]);break;case"texture":let E=W.resources.texture2dgroup[Ct];gt.push(x(E,vt,I,B,W,et,$));break;case"vertexColors":let y=W.resources.colorgroup[Ct];gt.push(M(y,vt,I,$));break;case"default":gt.push(L(I));break;default:console.error("THREE.3MFLoader: Unsupported resource type.")}}if($.name)for(let R=0;R<gt.length;R++)gt[R].name=$.name;return gt}function j(U,I){return I.resources.texture2dgroup[U]!==void 0?"texture":I.resources.basematerials[U]!==void 0?"material":I.resources.colorgroup[U]!==void 0?"vertexColors":U==="default"?"default":void 0}function it(U,I){let B={},W=U.triangleProperties,et=I.pid;for(let $=0,tt=W.length;$<tt;$++){let gt=W[$],R=gt.pid!==void 0?gt.pid:et;R===void 0&&(R="default"),B[R]===void 0&&(B[R]=[]),B[R].push(gt)}return B}function rt(U,I,B,W,et){let $=new ii,tt=it(U,et),gt=H(tt,U,I,B,W,et);for(let R=0,Rt=gt.length;R<Rt;R++)$.add(gt[R]);return $}function J(U,I,B){if(!U)return;let W=[],et=Object.keys(U);for(let $=0;$<et.length;$++){let tt=et[$];for(let gt=0;gt<e.availableExtensions.length;gt++){let R=e.availableExtensions[gt];R.ns===tt&&W.push(R)}}for(let $=0;$<W.length;$++){let tt=W[$];tt.apply(B,U[tt.ns],I)}}function ot(U,I,B,W,et,$){return U.build!==void 0||(U.build=$(U,I,B,W,et)),U.build}function Y(U,I,B){let W,et=U.displaypropertiesid,$=B.resources.pbmetallicdisplayproperties;if(et!==null&&$[et]!==void 0){let Rt=$[et].data[U.index];W=new Ei({flatShading:!0,roughness:Rt.roughness,metalness:Rt.metallicness})}else W=new Xi({flatShading:!0});W.name=U.name;let tt=U.displaycolor,gt=tt.substring(0,7);return W.color.setStyle(gt,Kc),tt.length===9&&(W.opacity=parseInt(tt.charAt(7)+tt.charAt(8),16)/255),W}function mt(U,I,B,W){let et=new ii;for(let $=0;$<U.length;$++){let tt=U[$],gt=I[tt.objectId];gt===void 0&&(It(tt.objectId,I,B,W),gt=I[tt.objectId]);let R=gt.clone(),Rt=tt.transform;Rt&&R.applyMatrix4(Rt),et.add(R)}return et}function It(U,I,B,W){let et=B.resources.object[U];if(et.mesh){let $=et.mesh,tt=B.extensions,gt=B.xml;J(tt,$,gt),I[et.id]=ot($,I,B,W,et,rt)}else{let $=et.components;I[et.id]=ot($,I,B,W,et,mt)}et.name&&(I[et.id].name=et.name),B.resources.implicitfunction&&console.warn("THREE.ThreeMFLoader: Implicit Functions are implemented in data-only.",B.resources.implicitfunction)}function Vt(U){let I=U.model,B=U.modelRels,W={},et=Object.keys(I),$={};if(B)for(let tt=0,gt=B.length;tt<gt;tt++){let R=B[tt],Rt=R.target.substring(1);U.texture[Rt]&&($[R.target]=U.texture[Rt])}for(let tt=0;tt<et.length;tt++){let gt=et[tt],R=I[gt],Rt=Object.keys(R.resources.object);for(let Ct=0;Ct<Rt.length;Ct++){let vt=Rt[Ct];It(vt,W,R,$)}}return W}function Jt(U){for(let I=0;I<U.length;I++){let B=U[I];if(B.target.split(".").pop().toLowerCase()==="model")return B}}function ut(U,I){let B=new ii,W=Jt(I.rels),et=I.model[W.target.substring(1)].build;for(let $=0;$<et.length;$++){let tt=et[$],gt=U[tt.objectId].clone(),R=tt.transform;R&&gt.applyMatrix4(R),B.add(gt)}return B}let V=s(t),K=Vt(V);return ut(K,V)}addExtension(t){this.availableExtensions.push(t)}};var Ea=class extends mr{constructor(){super();let t=new Rs;t.deleteAttribute("uv");let e=new Ei({side:bn}),n=new Ei,s=new ha(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ee(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ee(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ee(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Ee(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ee(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Ee(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ee(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new Ee(t,Sr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let m=new Ee(t,Sr(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let v=new Ee(t,Sr(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let _=new Ee(t,Sr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new Ee(t,Sr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let d=new Ee(t,Sr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Sr(i){let t=new wi;return t.color.setScalar(i),t}var pf=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Qr=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var wr=()=>new Promise(i=>setTimeout(i,0));function Qc(i){let t=new Map,e=0;for(let s=0;s<i.length;s+=3)for(let r=0;r<3;r++){let o=i[s+r],a=i[s+(r+1)%3],l=o*4194304+a;t.has(l)?e++:t.set(l,1)}let n=0;for(let s of t.keys()){let r=Math.floor(s/4194304),o=s-r*4194304;t.has(o*4194304+r)||n++}return{open:n,nonman:e}}function mf(i){let t=[1e30,1e30,1e30],e=[-1e30,-1e30,-1e30];for(let n=0;n<i.length;n+=3)for(let s=0;s<3;s++){let r=i[n+s];r<t[s]&&(t[s]=r),r>e[s]&&(e[s]=r)}return{mn:t,mx:e}}async function gf(i,t,e,n,s){let{mn:r,mx:o}=mf(i),a=o[0]-r[0],l=o[1]-r[1],c=o[2]-r[2],h=Math.max(e,Math.cbrt(Math.max(1,a*l*c)/n)),u=3,f=Math.ceil(a/h)+2*u,m=Math.ceil(l/h)+2*u,v=Math.ceil(c/h)+2*u,_=r[0]-u*h,g=r[1]-u*h,d=r[2]-u*h,C=h*137e-6,T=h*271e-6,b=f*v,z=new Uint32Array(b+1),P=ot=>{for(let Y=0;Y<t.length;Y+=3){let mt=3*t[Y],It=3*t[Y+1],Vt=3*t[Y+2],Jt=i[mt],ut=i[mt+2],V=i[It],K=i[It+2],U=i[Vt],I=i[Vt+2],B=(V-Jt)*(I-ut)-(K-ut)*(U-Jt);if(Math.abs(B)<1e-14)continue;let W=Math.max(0,Math.ceil((Math.min(Jt,V,U)-_-C)/h-.5)),et=Math.min(f-1,Math.floor((Math.max(Jt,V,U)-_-C)/h-.5)),$=Math.max(0,Math.ceil((Math.min(ut,K,I)-d-T)/h-.5)),tt=Math.min(v-1,Math.floor((Math.max(ut,K,I)-d-T)/h-.5)),gt=B>0?1:-1;for(let R=$;R<=tt;R++){let Rt=d+(R+.5)*h+T;for(let Ct=W;Ct<=et;Ct++){let vt=_+(Ct+.5)*h+C,Bt=((U-V)*(Rt-K)-(I-K)*(vt-V))*gt,Wt=((Jt-U)*(Rt-I)-(ut-I)*(vt-U))*gt,Pt=((V-Jt)*(Rt-ut)-(K-ut)*(vt-Jt))*gt;Bt<0||Wt<0||Pt<0||ot(Ct+f*R,Bt,Wt,Pt,mt,It,Vt,B)}}}};P(ot=>z[ot]++),s&&(s("Volumen wird erfasst \u2026"),await wr());let D=new Uint32Array(b+1);for(let ot=0;ot<b;ot++)D[ot+1]=D[ot]+z[ot];let F=new Float32Array(D[b]),x=new Int8Array(D[b]),M=D.slice(0,b);P((ot,Y,mt,It,Vt,Jt,ut,V)=>{let K=Y+mt+It,U=(Y*i[Vt+1]+mt*i[Jt+1]+It*i[ut+1])/K,I=M[ot]++;F[I]=U,x[I]=V>0?1:-1});let L=f*m*v,H=new Uint8Array(L),j=0,it=0,rt=0,J=[];for(let ot=0;ot<v;ot++){for(let Y=0;Y<f;Y++){let mt=Y+f*ot,It=D[mt],Vt=D[mt+1],Jt=Vt-It;if(!Jt)continue;J.length=0;for(let K=It;K<Vt;K++)J.push(K);J.sort((K,U)=>F[K]-F[U]);let ut=0,V=0;for(let K=0;K<m;K++){let U=g+(K+.5)*h;for(;V<Jt&&F[J[V]]<U;)ut+=x[J[V]],V++;ut>0?(H[Y+f*(K+m*ot)]=1,ut>1&&j++):ut<0&&it++}for(;V<Jt;)ut+=x[J[V]],V++;ut!==0&&rt++}s&&ot%64===0&&await wr()}return{ins:H,nx:f,ny:m,nz:v,ox:_,oy:g,oz:d,v:h,overlap:j,inverted:it,openCols:rt}}function xf(i){let{ins:t,nx:e,ny:n,nz:s}=i,r=e,o=e*n,a=t.length,l=new Uint8Array(a);for(let f=1;f<s-1;f++)for(let m=1;m<n-1;m++){let v=1+e*(m+n*f);for(let _=1;_<e-1;_++,v++)t[v]&&t[v-1]&&t[v+1]&&t[v-r]&&t[v+r]&&t[v-o]&&t[v+o]&&(l[v]=1)}let c=l;for(let f=0;f<3;f++){let m=[];for(let v=1;v<s-1;v++)for(let _=1;_<n-1;_++){let g=1+e*(_+n*v);for(let d=1;d<e-1;d++,g++){if(!t[g]||c[g])continue;let C=!1;for(let T=-o;T<=o&&!C;T+=o)for(let b=-r;b<=r&&!C;b+=r)for(let z=-1;z<=1;z++)if(c[g+T+b+z]===1){C=!0;break}C&&m.push(g)}}for(let v of m)c[v]=1;if(!m.length)break}let h=new Uint8Array(a),u=0;for(let f=0;f<a;f++)t[f]&&!c[f]&&(h[f]=1,u++);return{T:h,count:u}}async function _f(i,t,e,n,s){let{nx:r,ny:o,nz:a,ox:l,oy:c,oz:h,v:u}=i,f=r,m=r*o,v=r*o*a,_=i.ins;if(t&&t.count){_=_.slice();let ut=t.T;for(let V=m;V<v-m;V++)ut[V]&&(_[V-1]=_[V+1]=_[V-f]=_[V+f]=_[V-m]=_[V+m]=1)}e&&(e("Neue H\xFClle wird berechnet \u2026"),await wr());let g=new Uint8Array(v),d=new Uint8Array(v);for(let ut=1;ut<v-1;ut++)g[ut]=_[ut-1]+_[ut]+_[ut+1];for(let ut=f;ut<v-f;ut++)d[ut]=g[ut-f]+g[ut]+g[ut+f];for(let ut=0;ut<v;ut++)g[ut]=0;for(let ut=m;ut<v-m;ut++)g[ut]=d[ut-m]+d[ut]+d[ut+m];let C=g,T=13.5,b=[],z=[],P=new Map,D=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]],F=[[0,1],[1,2],[3,2],[0,3],[4,5],[5,6],[7,6],[4,7],[0,4],[1,5],[2,6],[3,7]],x=new Float32Array(8),M=new Int32Array(12);for(let ut=0;ut<a-1;ut++){for(let V=0;V<o-1;V++)for(let K=0;K<r-1;K++){let U=0;for(let W=0;W<8;W++){let et=K+D[W][0]+r*(V+D[W][1]+o*(ut+D[W][2]));x[W]=C[et],x[W]<T&&(U|=1<<W)}let I=pf[U];if(!I)continue;for(let W=0;W<12;W++)if(I&1<<W){let[et,$]=F[W],tt=D[et],gt=D[$],R=K+tt[0],Rt=V+tt[1],Ct=ut+tt[2],vt=gt[0]-tt[0]?0:gt[1]-tt[1]?1:2,Bt=((Ct*o+Rt)*r+R)*3+vt,Wt=P.get(Bt);if(Wt===void 0){let Pt=(T-x[et])/(x[$]-x[et]);Wt=b.length/3,P.set(Bt,Wt),b.push(l+(R+.5+(gt[0]-tt[0])*Pt)*u,c+(Rt+.5+(gt[1]-tt[1])*Pt)*u,h+(Ct+.5+(gt[2]-tt[2])*Pt)*u)}M[W]=Wt}let B=U<<4;for(let W=0;Qr[B+W]!==-1;W+=3){let et=M[Qr[B+W]],$=M[Qr[B+W+1]],tt=M[Qr[B+W+2]];et!==$&&$!==tt&&et!==tt&&z.push(et,$,tt)}}e&&ut%32===0&&await wr()}let L=new Float32Array(b),H=new Uint32Array(z),j=0;for(let ut=0;ut<H.length;ut+=3){let V=3*H[ut],K=3*H[ut+1],U=3*H[ut+2];j+=L[V]*(L[K+1]*L[U+2]-L[K+2]*L[U+1])-L[V+1]*(L[K]*L[U+2]-L[K+2]*L[U])+L[V+2]*(L[K]*L[U+1]-L[K+1]*L[U])}if(j<0)for(let ut=0;ut<H.length;ut+=3){let V=H[ut+1];H[ut+1]=H[ut+2],H[ut+2]=V}e&&(e("Oberfl\xE4che wird gegl\xE4ttet \u2026"),await wr());let it=L.length/3,rt=new Uint32Array(it+1);for(let ut=0;ut<H.length;ut++)rt[H[ut]]+=2;let J=new Uint32Array(it+1);for(let ut=0;ut<it;ut++)J[ut+1]=J[ut]+rt[ut];let ot=J.slice(0,it),Y=new Uint32Array(J[it]);for(let ut=0;ut<H.length;ut+=3){let V=H[ut],K=H[ut+1],U=H[ut+2];Y[ot[V]++]=K,Y[ot[V]++]=U,Y[ot[K]++]=V,Y[ot[K]++]=U,Y[ot[U]++]=V,Y[ot[U]++]=K}let mt=L,It=new Float32Array(L.length);for(let ut=0;ut<4;ut++)for(let V of[.5,-.53]){for(let K=0;K<it;K++){let U=J[K],I=J[K+1],B=I-U,W=0,et=0,$=0;for(let gt=U;gt<I;gt++){let R=3*Y[gt];W+=mt[R],et+=mt[R+1],$+=mt[R+2]}let tt=3*K;It[tt]=mt[tt]+V*(W/B-mt[tt]),It[tt+1]=mt[tt+1]+V*(et/B-mt[tt+1]),It[tt+2]=mt[tt+2]+V*($/B-mt[tt+2])}[mt,It]=[It,mt]}if(n!==void 0){let ut=n+.8*u;for(let V=1;V<mt.length;V+=3)mt[V]<ut&&(mt[V]=n)}let Vt=0,Jt=new Uint8Array(it);if(s&&s.length){e&&(e("Gesch\xFCtzte Fl\xE4chen werden exakt \xFCbernommen \u2026"),await wr());let ut=s,V=ut.length/9,K=2*u,U=new Map,I=(et,$,tt)=>et+","+$+","+tt,B=1.6*u;for(let et=0;et<V;et++){let $=9*et,tt=1e30,gt=1e30,R=1e30,Rt=-1e30,Ct=-1e30,vt=-1e30;for(let Bt=0;Bt<3;Bt++){let Wt=ut[$+3*Bt],Pt=ut[$+3*Bt+1],E=ut[$+3*Bt+2];tt=Math.min(tt,Wt),gt=Math.min(gt,Pt),R=Math.min(R,E),Rt=Math.max(Rt,Wt),Ct=Math.max(Ct,Pt),vt=Math.max(vt,E)}for(let Bt=Math.floor((tt-B)/K);Bt<=Math.floor((Rt+B)/K);Bt++)for(let Wt=Math.floor((gt-B)/K);Wt<=Math.floor((Ct+B)/K);Wt++)for(let Pt=Math.floor((R-B)/K);Pt<=Math.floor((vt+B)/K);Pt++){let E=I(Bt,Wt,Pt),y=U.get(E);y||(y=[],U.set(E,y)),y.push(et)}}let W=[0,0,0];for(let et=0;et<it;et++){let $=3*et,tt=mt[$],gt=mt[$+1],R=mt[$+2],Rt=U.get(I(Math.floor(tt/K),Math.floor(gt/K),Math.floor(R/K)));if(!Rt)continue;let Ct=B*B,vt=0,Bt=0,Wt=0,Pt=!1;for(let E of Rt){yx(ut,9*E,tt,gt,R,W);let y=(W[0]-tt)**2+(W[1]-gt)**2+(W[2]-R)**2;y<Ct&&(Ct=y,vt=W[0],Bt=W[1],Wt=W[2],Pt=!0)}Pt&&(mt[$]=vt,mt[$+1]=Bt,mt[$+2]=Wt,Jt[et]=1,Vt++)}}return{pos:mt,idx:H,snapped:Vt,snapFlag:Jt}}function th(i,t){let{mn:e,mx:n}=mf(i),s=0,r=0,o=0;for(let a=0;a<t.length;a+=3){let l=3*t[a],c=3*t[a+1],h=3*t[a+2],u=i[c]-i[l],f=i[c+1]-i[l+1],m=i[c+2]-i[l+2],v=i[h]-i[l],_=i[h+1]-i[l+1],g=i[h+2]-i[l+2],d=f*g-m*_,C=m*v-u*g,T=u*_-f*v,b=Math.hypot(d,C,T);if(!b)continue;let z=b/2,P=(i[l+1]+i[c+1]+i[h+1])/3,D=C/b;s+=z,D<-.97&&P<e[1]+.3?o+=z:D<-.7071&&P>e[1]+.5&&(r+=z)}return{mn:e,mx:n,total:s,over:r,foot:o}}function yx(i,t,e,n,s,r){let o=i[t],a=i[t+1],l=i[t+2],c=i[t+3],h=i[t+4],u=i[t+5],f=i[t+6],m=i[t+7],v=i[t+8],_=c-o,g=h-a,d=u-l,C=f-o,T=m-a,b=v-l,z=e-o,P=n-a,D=s-l,F=_*z+g*P+d*D,x=C*z+T*P+b*D;if(F<=0&&x<=0){r[0]=o,r[1]=a,r[2]=l;return}let M=e-c,L=n-h,H=s-u,j=_*M+g*L+d*H,it=C*M+T*L+b*H;if(j>=0&&it<=j){r[0]=c,r[1]=h,r[2]=u;return}let rt=F*it-j*x;if(rt<=0&&F>=0&&j<=0){let U=F/(F-j);r[0]=o+U*_,r[1]=a+U*g,r[2]=l+U*d;return}let J=e-f,ot=n-m,Y=s-v,mt=_*J+g*ot+d*Y,It=C*J+T*ot+b*Y;if(It>=0&&mt<=It){r[0]=f,r[1]=m,r[2]=v;return}let Vt=mt*x-F*It;if(Vt<=0&&x>=0&&It<=0){let U=x/(x-It);r[0]=o+U*C,r[1]=a+U*T,r[2]=l+U*b;return}let Jt=j*It-mt*it;if(Jt<=0&&it-j>=0&&mt-It>=0){let U=(it-j)/(it-j+(mt-It));r[0]=c+U*(f-c),r[1]=h+U*(m-h),r[2]=u+U*(v-u);return}let ut=1/(Jt+Vt+rt),V=Vt*ut,K=rt*ut;r[0]=o+_*V+C*K,r[1]=a+g*V+T*K,r[2]=l+d*V+b*K}window.__od=!0;{let m=function(){let p=u.find(S=>S.id===f.id)||u[0];return p.id==="custom"?{n:o(p.n),x:+f.x||256,y:+f.y||256,z:+f.z||256}:{n:p.n,x:p.x,y:p.y,z:p.z}},F=function(){let p={};return T.forEach(S=>{p[S.id]={on:!1},S.p.forEach(A=>p[S.id][A.k]=A.v)}),p},it=function(p){return()=>{p|=0,p=p+1831565813|0;let S=Math.imul(p^p>>>15,1|p);return S=S+Math.imul(S^S>>>7,61|S)^S,((S^S>>>14)>>>0)/4294967296}},J=function(){let p=it(x.seed),S=[...Array(256).keys()];for(let A=255;A>0;A--){let N=Math.floor(p()*(A+1));[S[A],S[N]]=[S[N],S[A]]}for(let A=0;A<512;A++)H[A]=S[A&255],j[A]=H[A]%12;rt={ph1:p()*6.283,ph2:p()*6.283,wd:p()*6.283,ox:p()*100,oy:p()*100,oz:p()*100}},ot=function(p,S,A){let N=.3333333333333333,O=1/6,lt=(p+S+A)*N,_t=Math.floor(p+lt),ht=Math.floor(S+lt),dt=Math.floor(A+lt),st=(_t+ht+dt)*O,Ft=p-_t+st,wt=S-ht+st,Mt=A-dt+st,bt,Q,nt,ft,Lt,At;Ft>=wt?wt>=Mt?(bt=1,Q=0,nt=0,ft=1,Lt=1,At=0):Ft>=Mt?(bt=1,Q=0,nt=0,ft=1,Lt=0,At=1):(bt=0,Q=0,nt=1,ft=1,Lt=0,At=1):wt<Mt?(bt=0,Q=0,nt=1,ft=0,Lt=1,At=1):Ft<Mt?(bt=0,Q=1,nt=0,ft=0,Lt=1,At=1):(bt=0,Q=1,nt=0,ft=1,Lt=1,At=0);let Yt=Ft-bt+O,Dt=wt-Q+O,Ut=Mt-nt+O,Et=Ft-ft+2*O,Ot=wt-Lt+2*O,se=Mt-At+2*O,jt=Ft-1+.5,Gt=wt-1+.5,ee=Mt-1+.5,pe=_t&255,Re=ht&255,he=dt&255,Ae=0,me,we;return me=.6-Ft*Ft-wt*wt-Mt*Mt,me>0&&(we=3*j[pe+H[Re+H[he]]],me*=me,Ae+=me*me*(L[we]*Ft+L[we+1]*wt+L[we+2]*Mt)),me=.6-Yt*Yt-Dt*Dt-Ut*Ut,me>0&&(we=3*j[pe+bt+H[Re+Q+H[he+nt]]],me*=me,Ae+=me*me*(L[we]*Yt+L[we+1]*Dt+L[we+2]*Ut)),me=.6-Et*Et-Ot*Ot-se*se,me>0&&(we=3*j[pe+ft+H[Re+Lt+H[he+At]]],me*=me,Ae+=me*me*(L[we]*Et+L[we+1]*Ot+L[we+2]*se)),me=.6-jt*jt-Gt*Gt-ee*ee,me>0&&(we=3*j[pe+1+H[Re+1+H[he+1]]],me*=me,Ae+=me*me*(L[we]*jt+L[we+1]*Gt+L[we+2]*ee)),32*Ae},Y=function(p,S,A,N){let O=0,lt=1,_t=1,ht=0;for(let dt=0;dt<N;dt++)O+=lt*ot(p*_t,S*_t,A*_t),ht+=lt,lt*=.5,_t*=2.03;return O/ht},mt=function(p){let S=p.length/3,A=[1e30,1e30,1e30],N=[-1e30,-1e30,-1e30];for(let wt=0;wt<S;wt++)for(let Mt=0;Mt<3;Mt++){let bt=p[3*wt+Mt];bt<A[Mt]&&(A[Mt]=bt),bt>N[Mt]&&(N[Mt]=bt)}let O=Math.hypot(N[0]-A[0],N[1]-A[1],N[2]-A[2])||1,lt=O*1e-6,_t=new Map,ht=[],dt=new Uint32Array(S),st=0;for(let wt=0;wt<S;wt++){let Mt=Math.round(p[3*wt]/lt)+"_"+Math.round(p[3*wt+1]/lt)+"_"+Math.round(p[3*wt+2]/lt),bt=_t.get(Mt);bt===void 0&&(bt=st++,_t.set(Mt,bt),ht.push(p[3*wt],p[3*wt+1],p[3*wt+2])),dt[wt]=bt}let Ft=[];for(let wt=0;wt<S;wt+=3){let Mt=dt[wt],bt=dt[wt+1],Q=dt[wt+2];Mt!==bt&&bt!==Q&&Mt!==Q&&Ft.push(Mt,bt,Q)}return{pos:new Float32Array(ht),idx:new Uint32Array(Ft)}},It=function(p,S){let A=new Float32Array(p);S=(S%4+4)%4;for(let dt=0;dt<S;dt++)for(let st=0;st<A.length;st+=3){let Ft=A[st+1],wt=A[st+2];A[st+1]=wt,A[st+2]=-Ft}let N=[1e30,1e30,1e30],O=[-1e30,-1e30,-1e30];for(let dt=0;dt<A.length;dt+=3)for(let st=0;st<3;st++){let Ft=A[dt+st];Ft<N[st]&&(N[st]=Ft),Ft>O[st]&&(O[st]=Ft)}let lt=(N[0]+O[0])/2,_t=(N[2]+O[2])/2,ht=0;for(let dt=0;dt<A.length;dt+=3){A[dt]-=lt,A[dt+1]-=N[1],A[dt+2]-=_t;let st=Math.hypot(A[dt],A[dt+2]);st>ht&&(ht=st)}return{pos:A,H:O[1]-N[1],D:Math.hypot(O[0]-N[0],O[1]-N[1],O[2]-N[2]),R:ht}},Vt=function(p,S,A,N){let O=Array.from(p),lt=S,_t=new Uint32Array(S.length/3).map((dt,st)=>st),ht=A*A;for(let dt=0;dt<12&&!(lt.length/3>N/4);dt++){let st=new Map,Ft=!1,wt=[],Mt=[],bt=(Q,nt)=>{let ft=O[3*Q]-O[3*nt],Lt=O[3*Q+1]-O[3*nt+1],At=O[3*Q+2]-O[3*nt+2];if(ft*ft+Lt*Lt+At*At<=ht)return-1;let Yt=Q<nt?Q*4194304+nt:nt*4194304+Q,Dt=st.get(Yt);return Dt===void 0&&(Dt=O.length/3,O.push((O[3*Q]+O[3*nt])/2,(O[3*Q+1]+O[3*nt+1])/2,(O[3*Q+2]+O[3*nt+2])/2),st.set(Yt,Dt)),Dt};for(let Q=0;Q<lt.length;Q+=3){let nt=[lt[Q],lt[Q+1],lt[Q+2]],ft=[bt(nt[0],nt[1]),bt(nt[1],nt[2]),bt(nt[2],nt[0])],Lt=(ft[0]>=0)+(ft[1]>=0)+(ft[2]>=0),At=_t[Q/3];if(!Lt){wt.push(nt[0],nt[1],nt[2]),Mt.push(At);continue}if(Ft=!0,Lt===3){wt.push(nt[0],ft[0],ft[2],ft[0],nt[1],ft[1],ft[2],ft[1],nt[2],ft[0],ft[1],ft[2]),Mt.push(At,At,At,At);continue}if(Lt===1){let jt=ft[0]>=0?0:ft[1]>=0?1:2,Gt=nt[jt],ee=nt[(jt+1)%3],pe=nt[(jt+2)%3];wt.push(Gt,ft[jt],pe,ft[jt],ee,pe),Mt.push(At,At);continue}let Yt=ft[0]<0?0:ft[1]<0?1:2,Dt=nt[(Yt+1)%3],Ut=nt[(Yt+2)%3],Et=nt[Yt],Ot=ft[(Yt+1)%3],se=ft[(Yt+2)%3];wt.push(Ot,Ut,se,Dt,Ot,se,Dt,se,Et),Mt.push(At,At,At)}if(lt=new Uint32Array(wt),_t=Uint32Array.from(Mt),!Ft)break}return{pos:new Float32Array(O),idx:lt,par:_t}},Jt=function(p,S){let A=new Float32Array(p.length);for(let N=0;N<S.length;N+=3){let O=3*S[N],lt=3*S[N+1],_t=3*S[N+2],ht=p[lt]-p[O],dt=p[lt+1]-p[O+1],st=p[lt+2]-p[O+2],Ft=p[_t]-p[O],wt=p[_t+1]-p[O+1],Mt=p[_t+2]-p[O+2],bt=dt*Mt-st*wt,Q=st*Ft-ht*Mt,nt=ht*wt-dt*Ft;for(let ft of[O,lt,_t])A[ft]+=bt,A[ft+1]+=Q,A[ft+2]+=nt}for(let N=0;N<A.length;N+=3){let O=Math.hypot(A[N],A[N+1],A[N+2])||1;A[N]/=O,A[N+1]/=O,A[N+2]/=O}return A},ut=function(p,S){let A=new Uint32Array(p+1);for(let _t=0;_t<S.length;_t++)A[S[_t]]+=2;let N=new Uint32Array(p+1);for(let _t=0;_t<p;_t++)N[_t+1]=N[_t]+A[_t];let O=N.slice(0,p),lt=new Uint32Array(N[p]);for(let _t=0;_t<S.length;_t+=3){let ht=S[_t],dt=S[_t+1],st=S[_t+2];lt[O[ht]++]=dt,lt[O[ht]++]=st,lt[O[dt]++]=ht,lt[O[dt]++]=st,lt[O[st]++]=ht,lt[O[st]++]=dt}return{off:N,nb:lt}},K=function(p,S,A,N,O){return(A>0?V((p-A)/O):1)*(N>0?V((S-N-p)/O):1)},St=function(){let p=U.clientWidth,S=U.clientHeight;I.setSize(p,S,!1),$.aspect=p/S,$.updateProjectionMatrix()},te=function(p,S){tt.target.set(0,p*.5,0),$.position.set(S*1.15,p*.5+S*.6,S*1.55),$.near=S/300,$.far=S*200,$.updateProjectionMatrix(),gt.scale.setScalar(S*80),R.scale.setScalar(S*100),B.fog.near=S*3,B.fog.far=S*45,Rt.position.set(S*1.1,S*2,S*.8),Rt.target.position.set(0,p*.4,0);let A=Rt.shadow.camera;A.left=A.bottom=-S*1.1,A.right=A.top=S*1.1,A.near=S*.1,A.far=S*6,A.updateProjectionMatrix()},Ce=function(){let p=P.find(S=>S.id===x.color)||P[0];Ct.color.set(p.c),Ct.metalness=p.metal?1:0,Ct.roughness=x.gloss?p.metal?.22:.28:p.metal?.5:.82,Ct.clearcoat=x.gloss&&!p.metal?.7:0,Ct.clearcoatRoughness=.15,Ct.needsUpdate=!0},De=function(p){for(let S of e==="in"?[.05,.1,.25,.5,1,2,5,10,20]:[1,2,5,10,20,50,100,200,500])if(p/S<=30)return S;return e==="in"?50:1e3},Se=function(p,S){ce={mn:p.slice(),mx:S.slice()},ne++},$t=function(p,S,A,N,O){return We.set(p,S,A).project($),[(We.x*.5+.5)*N,(-We.y*.5+.5)*O,We.z]},Tt=function(){let p=U.clientWidth,S=U.clientHeight,A=[$.position.x,$.position.y,$.position.z,tt.target.y,p,S,ne,Qt,kt,t,e].map(he=>typeof he=="number"?he.toFixed(2):he).join("|");if(A===fe)return;if(fe=A,!Qt||kt||!_||!ce){Nt.innerHTML="";return}let N=U.getBoundingClientRect(),O=i("#view").getBoundingClientRect(),lt=i("#bar").getBoundingClientRect(),_t=getComputedStyle(i("#view")).position==="fixed",ht=_t?O.left-N.left-40:p-44,dt=_t?lt.top-N.top-40:S-36;$.getWorldDirection(X);let st=-X.z,Ft=X.x,wt=Math.hypot(st,Ft)||1;st/=wt,Ft/=wt;let Mt=Wt.attributes.position.array,bt=3*Math.max(1,Math.floor(Mt.length/3/8e4)),Q=1e30,nt=-1e30;for(let he=0;he<Mt.length;he+=bt){let Ae=Mt[he]*st+Mt[he+2]*Ft;Ae<Q&&(Q=Ae),Ae>nt&&(nt=Ae)}let{mn:ft,mx:Lt}=ce,At=(ft[0]+Lt[0])/2,Yt=(ft[1]+Lt[1])/2,Dt=(ft[2]+Lt[2])/2,Ut=At*st+Dt*Ft,Et=$t(At,ft[1],Dt,p,S),Ot=$t(At,Lt[1],Dt,p,S),se=$t(At+st*(Q-Ut),Yt,Dt+Ft*(Q-Ut),p,S),jt=$t(At+st*(nt-Ut),Yt,Dt+Ft*(nt-Ut),p,S),Gt="",ee="#2b241d",pe=Lt[1]-ft[1],Re=nt-Q;if(Et[2]<1&&Ot[2]<1&&pe>0){let he=e==="in"?25.4:1,Ae=pe/he,me=(Et[1]-Ot[1])/Ae,we=De(Ae);if(Gt+=`<line x1="${Ot[0]}" y1="${Ot[1]}" x2="${ht}" y2="${Ot[1]}" class="ext"/><line x1="${Et[0]}" y1="${Et[1]}" x2="${ht}" y2="${Et[1]}" class="ext"/>`,Gt+=`<line x1="${ht}" y1="${Ot[1]}" x2="${ht}" y2="${Et[1]}" class="ax"/>`,we*me>=4)for(let Oe=0;Oe*we<=Ae+1e-6;Oe++){let Xe=Et[1]-Oe*we*me,nn=Oe%5===0;Gt+=`<line x1="${ht}" y1="${Xe}" x2="${ht-(nn?12:6)}" y2="${Xe}" class="tk"/>`,nn&&Oe&&we*me*5>=26&&(Gt+=`<text x="${ht-15}" y="${Xe+4}" text-anchor="end" class="nm">${a(Oe*we,2)}</text>`)}Gt+=`<line x1="${ht-14}" y1="${Ot[1]}" x2="${ht+6}" y2="${Ot[1]}" class="ax"/><line x1="${ht-14}" y1="${Et[1]}" x2="${ht+6}" y2="${Et[1]}" class="ax"/>`;let He=(Ot[1]+Et[1])/2;Gt+=`<text x="${ht+19}" y="${He}" transform="rotate(-90 ${ht+19} ${He})" text-anchor="middle" class="tt">${n("H\xF6he","Height")} ${xt(pe)}</text>`}if(se[2]<1&&jt[2]<1&&Re>0){let he=Math.min(se[0],jt[0]),Ae=Math.max(se[0],jt[0]),me=e==="in"?25.4:1,we=Re/me,He=(Ae-he)/we,Oe=De(we);if(Gt+=`<line x1="${he}" y1="${Math.min(Et[1],dt)}" x2="${he}" y2="${dt}" class="ext"/><line x1="${Ae}" y1="${Math.min(Et[1],dt)}" x2="${Ae}" y2="${dt}" class="ext"/>`,Gt+=`<line x1="${he}" y1="${dt}" x2="${Ae}" y2="${dt}" class="ax"/>`,Oe*He>=4)for(let Xe=0;Xe*Oe<=we+1e-6;Xe++){let nn=he+Xe*Oe*He,Le=Xe%5===0;Gt+=`<line x1="${nn}" y1="${dt}" x2="${nn}" y2="${dt-(Le?12:6)}" class="tk"/>`,Le&&Xe&&Oe*He*5>=30&&(Gt+=`<text x="${nn}" y="${dt-16}" text-anchor="middle" class="nm">${a(Xe*Oe,2)}</text>`)}Gt+=`<line x1="${he}" y1="${dt-14}" x2="${he}" y2="${dt+6}" class="ax"/><line x1="${Ae}" y1="${dt-14}" x2="${Ae}" y2="${dt+6}" class="ax"/>`,Gt+=`<text x="${(he+Ae)/2}" y="${dt+22}" text-anchor="middle" class="tt">${n("Breite","Width")} ${xt(Re)}</text>`}Nt.setAttribute("viewBox",`0 0 ${p} ${S}`),Nt.innerHTML=Gt},_n=function(){if(!_)return;let p=Math.max(_.R*1.35,5);qt.scale.setScalar(p),xe.scale.setScalar(p),qt.position.y=Math.min(x.zb,_.H*.45),xe.position.y=_.H-Math.min(x.zt,_.H*.45),qt.visible=x.zb>0,xe.visible=x.zt>0,clearTimeout(en),en=setTimeout(()=>{qt.visible=xe.visible=!1},1800)},ds=function(){return x.prot.cyl&&oe},Ri=function(){let p=oe.H,S=x.prot.depth;return x.prot.from===0?[p-S,p+5]:[-5,S]},Pi=function(){if(!_)return null;let p=on&&on.some(Mt=>Mt),S=ds();if(!p&&!S)return null;let A=[Ci,_.id,x.prot.trans,x.prot.cyl,x.prot.dia,x.prot.depth,x.prot.from].join("|");if(cn.k===A)return cn.w;let N=_.pos,O=_.idx,lt=N.length/3,_t=new Uint8Array(lt);if(p)for(let Mt=0;Mt<O.length;Mt+=3)on[_.par[Mt/3]]&&(_t[O[Mt]]=_t[O[Mt+1]]=_t[O[Mt+2]]=1);if(S){let Mt=(x.prot.dia/2+.05)**2,[bt,Q]=Ri();for(let nt=0;nt<lt;nt++){let ft=N[3*nt+1];ft>=bt&&ft<=Q&&N[3*nt]**2+N[3*nt+2]**2<=Mt&&(_t[nt]=1)}}let ht=Math.max(.3,x.prot.trans),dt=ht,st=new Map,Ft=(Mt,bt,Q)=>Mt+","+bt+","+Q,wt=new Float32Array(lt);for(let Mt=0;Mt<lt;Mt++)if(_t[Mt]){let bt=Ft(Math.floor(N[3*Mt]/dt),Math.floor(N[3*Mt+1]/dt),Math.floor(N[3*Mt+2]/dt));(st.get(bt)||st.set(bt,[]).get(bt)).push(Mt)}for(let Mt=0;Mt<lt;Mt++){if(_t[Mt]){wt[Mt]=0;continue}let bt=Math.floor(N[3*Mt]/dt),Q=Math.floor(N[3*Mt+1]/dt),nt=Math.floor(N[3*Mt+2]/dt),ft=ht*ht;for(let Lt=-1;Lt<=1;Lt++)for(let At=-1;At<=1;At++)for(let Yt=-1;Yt<=1;Yt++){let Dt=st.get(Ft(bt+Lt,Q+At,nt+Yt));if(Dt)for(let Ut of Dt){let Et=(N[3*Mt]-N[3*Ut])**2+(N[3*Mt+1]-N[3*Ut+1])**2+(N[3*Mt+2]-N[3*Ut+2])**2;Et<ft&&(ft=Et)}}wt[Mt]=V(Math.sqrt(ft)/ht)}return cn.k=A,cn.w=wt,cn.pv=_t,wt},Yi=function(p){_={pos:p.pos,idx:p.idx,par:p.par,nrm:p.nrm||Jt(p.pos,p.idx),adj:null,H:p.H,D:p.D,R:p.R,id:Math.random()},cn.k="",g.key="",Un.k1="",Un.k2="",Wt.dispose(),Wt=new Fe,Wt.setAttribute("position",new Je(new Float32Array(p.pos),3)),Wt.setIndex(new Je(p.idx,1)),_.cr=Z(p.pos,p.idx,Math.cos(35*Math.PI/180)),E.dispose(),E=new Fe;let S=_.cr.src.length;E.setAttribute("position",new Je(new Float32Array(S*3),3)),E.setAttribute("normal",new Je(new Float32Array(S*3),3)),E.setAttribute("color",new Je(new Float32Array(S*3).fill(1),3)),E.setIndex(new Je(_.cr.corner,1)),y.geometry=E},to=function(p,S,A,N,O,lt,_t){let ht=Array.from(p),dt=S,st=A,Ft=lt*lt,wt=O,Mt=new Map,bt=(nt,ft,Lt)=>nt+","+ft+","+Lt;N.forEach(nt=>{let ft=bt(Math.floor(nt.x/wt),Math.floor(nt.y/wt),Math.floor(nt.z/wt));(Mt.get(ft)||Mt.set(ft,[]).get(ft)).push(nt)});let Q=(nt,ft,Lt)=>{let At=Math.floor(nt/wt),Yt=Math.floor(ft/wt),Dt=Math.floor(Lt/wt);for(let Ut=-1;Ut<=1;Ut++)for(let Et=-1;Et<=1;Et++)for(let Ot=-1;Ot<=1;Ot++){let se=Mt.get(bt(At+Ut,Yt+Et,Dt+Ot));if(se){for(let jt of se)if((jt.x-nt)**2+(jt.y-ft)**2+(jt.z-Lt)**2<O*O)return!0}}return!1};for(let nt=0;nt<10&&!(dt.length/3>_t/2);nt++){let ft=new Map,Lt=!1,At=[],Yt=[],Dt=(Ut,Et)=>{let Ot=ht[3*Ut]-ht[3*Et],se=ht[3*Ut+1]-ht[3*Et+1],jt=ht[3*Ut+2]-ht[3*Et+2];if(Ot*Ot+se*se+jt*jt<=Ft)return-1;let Gt=Ut<Et?Ut*4194304+Et:Et*4194304+Ut,ee=ft.get(Gt);if(ee!==void 0)return ee;let pe=(ht[3*Ut]+ht[3*Et])/2,Re=(ht[3*Ut+1]+ht[3*Et+1])/2,he=(ht[3*Ut+2]+ht[3*Et+2])/2;return!Q(pe,Re,he)&&!Q(ht[3*Ut],ht[3*Ut+1],ht[3*Ut+2])&&!Q(ht[3*Et],ht[3*Et+1],ht[3*Et+2])?(ft.set(Gt,-1),-1):(ee=ht.length/3,ht.push(pe,Re,he),ft.set(Gt,ee),ee)};for(let Ut=0;Ut<dt.length;Ut+=3){let Et=[dt[Ut],dt[Ut+1],dt[Ut+2]],Ot=[Dt(Et[0],Et[1]),Dt(Et[1],Et[2]),Dt(Et[2],Et[0])],se=(Ot[0]>=0)+(Ot[1]>=0)+(Ot[2]>=0),jt=st[Ut/3];if(!se){At.push(Et[0],Et[1],Et[2]),Yt.push(jt);continue}if(Lt=!0,se===3){At.push(Et[0],Ot[0],Ot[2],Ot[0],Et[1],Ot[1],Ot[2],Ot[1],Et[2],Ot[0],Ot[1],Ot[2]),Yt.push(jt,jt,jt,jt);continue}if(se===1){let me=Ot[0]>=0?0:Ot[1]>=0?1:2,we=Et[me],He=Et[(me+1)%3],Oe=Et[(me+2)%3];At.push(we,Ot[me],Oe,Ot[me],He,Oe),Yt.push(jt,jt);continue}let Gt=Ot[0]<0?0:Ot[1]<0?1:2,ee=Et[(Gt+1)%3],pe=Et[(Gt+2)%3],Re=Et[Gt],he=Ot[(Gt+1)%3],Ae=Ot[(Gt+2)%3];At.push(he,pe,Ae,ee,he,Ae,ee,Ae,Re),Yt.push(jt,jt,jt)}if(dt=new Uint32Array(At),st=Uint32Array.from(Yt),!Lt)break}return{pos:new Float32Array(ht),idx:dt,par:st}},Ns=function(){if(!oe)return;let p=x.fx.spikes,S=p.on&&p.len>0,A=S?"sp|"+Er():"plain";if(A!==Tn){if(!S)Yi(oe);else{let N=eo(),O=p.width/100*oe.D*.25,lt=to(oe.pos,oe.idx,oe.par,N,O*1.15,Math.max(O/(N.length>150?6:8),oe.D/700),2e6);Yi({pos:lt.pos,idx:lt.idx,par:lt.par,H:oe.H,D:oe.D,R:oe.R})}Tn=A}},Er=function(){let p=x.fx.spikes;return[p.count,p.width,x.seed,x.zb,x.zt,oe?oe.id:0,Ci,x.prot.cyl,x.prot.dia,x.prot.depth,x.prot.from].join("|")},eo=function(){let p=Er();if(ps.k===p)return ps.sites;let S=x.fx.spikes,A=oe.pos,N=oe.idx,O=oe.nrm,lt=oe.D,_t=oe.H,ht=S.width/100*lt*.25,dt=N.length/3,st=new Float64Array(dt),Ft=0;for(let Dt=0;Dt<dt;Dt++){let Ut=3*N[3*Dt],Et=3*N[3*Dt+1],Ot=3*N[3*Dt+2],se=A[Et]-A[Ut],jt=A[Et+1]-A[Ut+1],Gt=A[Et+2]-A[Ut+2],ee=A[Ot]-A[Ut],pe=A[Ot+1]-A[Ut+1],Re=A[Ot+2]-A[Ut+2];Ft+=Math.hypot(jt*Re-Gt*pe,Gt*ee-se*Re,se*pe-jt*ee),st[Dt]=Ft}let wt=it(x.seed*7+13),Mt=[],bt=Math.max(1,_t*.025),Q=ht*1.9,nt=S.count>=600,ft=nt?1e9:S.count,Lt=new Map,At=(Dt,Ut,Et)=>Math.floor(Dt/Q)+","+Math.floor(Ut/Q)+","+Math.floor(Et/Q),Yt=(Dt,Ut,Et)=>{let Ot=Math.floor(Dt/Q),se=Math.floor(Ut/Q),jt=Math.floor(Et/Q);for(let Gt=-1;Gt<=1;Gt++)for(let ee=-1;ee<=1;ee++)for(let pe=-1;pe<=1;pe++){let Re=Lt.get(Ot+Gt+","+(se+ee)+","+(jt+pe));if(Re){for(let he of Re)if((he.x-Dt)**2+(he.y-Ut)**2+(he.z-Et)**2<Q*Q)return!0}}return!1};for(let Dt=0,Ut=0;Mt.length<ft&&Dt<Math.max(S.count*60,4e3)*(nt?20:1)&&Ut<(nt?4e3:1e9);Dt++){let Et=wt()*Ft,Ot=0,se=dt-1;for(;Ot<se;){let ue=Ot+se>>1;st[ue]<Et?Ot=ue+1:se=ue}let jt=wt(),Gt=wt();jt+Gt>1&&(jt=1-jt,Gt=1-Gt);let ee=N[3*Ot],pe=N[3*Ot+1],Re=N[3*Ot+2],he=A[3*ee]+jt*(A[3*pe]-A[3*ee])+Gt*(A[3*Re]-A[3*ee]),Ae=A[3*ee+1]+jt*(A[3*pe+1]-A[3*ee+1])+Gt*(A[3*Re+1]-A[3*ee+1]),me=A[3*ee+2]+jt*(A[3*pe+2]-A[3*ee+2])+Gt*(A[3*Re+2]-A[3*ee+2]),we=wt()*6.2832,He=wt();if(K(Ae,_t,x.zb,x.zt,bt)<.6||on&&on[oe.par[Ot]])continue;if(ds()){let[ue,fn]=Ri();if(Ae>ue-ht&&Ae<fn+ht&&Math.hypot(he,me)<x.prot.dia/2+ht*1.5)continue}if(Yt(he,Ae,me)){Ut++;continue}Ut=0;let Oe=O[3*ee]+O[3*pe]+O[3*Re],Xe=O[3*ee+1]+O[3*pe+1]+O[3*Re+1],nn=O[3*ee+2]+O[3*pe+2]+O[3*Re+2],Le=Math.hypot(Oe,Xe,nn)||1;Oe/=Le,Xe/=Le,nn/=Le;let Ge=-nn,un=0,_e=Oe,pn=Math.hypot(Ge,_e);pn<.2&&(Ge=1,un=0,_e=0,pn=1),Ge/=pn,_e/=pn;let Ie=Xe*_e-nn*un,sn=nn*Ge-Oe*_e,qe=Oe*un-Xe*Ge;{let ue=At(he,Ae,me);(Lt.get(ue)||Lt.set(ue,[]).get(ue)).push({x:he,y:Ae,z:me})}Mt.push({x:he,y:Ae,z:me,nx:Oe,ny:Xe,nz:nn,rnd:He,tx:Math.cos(we)*Ge+Math.sin(we)*Ie,ty:Math.cos(we)*un+Math.sin(we)*sn,tz:Math.cos(we)*_e+Math.sin(we)*qe})}return ps={k:p,sites:Mt},Mt},w=function(){let p=x.fx.spikes;if(!p.on||!p.len||!_||!oe)return null;let S=_.pos,A=S.length/3,N=oe.D,O=p.width/100*N*.25,lt=p.len/100*N*.4,_t=Er()+"|"+A,ht=_t+"|"+[p.len,p.round,p.vary,p.curve,p.cmode].join("|");if(Un.k2===ht)return Un.D;let dt=eo();if(Un.k1!==_t){let bt=Math.max(O,.001),Q=new Map,nt=(ft,Lt,At)=>ft+","+Lt+","+At;for(let ft=0;ft<A;ft++){let Lt=nt(Math.floor(S[3*ft]/bt),Math.floor(S[3*ft+1]/bt),Math.floor(S[3*ft+2]/bt)),At=Q.get(Lt);At||(At=[],Q.set(Lt,At)),At.push(ft)}Un.lists=dt.map(ft=>{let Lt=[],At=[],Yt=Math.floor(ft.x/bt),Dt=Math.floor(ft.y/bt),Ut=Math.floor(ft.z/bt);for(let Et=-1;Et<=1;Et++)for(let Ot=-1;Ot<=1;Ot++)for(let se=-1;se<=1;se++){let jt=Q.get(nt(Yt+Et,Dt+Ot,Ut+se));if(jt)for(let Gt of jt){let ee=Math.hypot(S[3*Gt]-ft.x,S[3*Gt+1]-ft.y,S[3*Gt+2]-ft.z);ee<O&&(Lt.push(Gt),At.push(ee/O))}}return{vs:Lt,ts:At}}),Un.k1=_t}let st=new Float32Array(S.length),Ft=Math.abs(p.curve)/100,wt=p.cmode===2,Mt=p.cmode===1;return dt.forEach((bt,Q)=>{let nt=lt*(1-p.vary/100*.85*bt.rnd),{vs:ft,ts:Lt}=Un.lists[Q],At=Math.min(Math.max(p.round/100*O*.55,Math.min(.45,O*.5)),nt*.9),Yt=nt-At,Dt=Yt/Math.max(1e-6,O-At),Ut=wt?bt.tx:0,Et=wt?bt.ty:Mt?-1:1,Ot=wt?bt.tz:0;for(let se=0;se<ft.length;se++){let jt=Lt[se],Gt=jt*O,ee=Gt<At?Yt+Math.sqrt(Math.max(0,At*At-Gt*Gt)):Dt*(O-Gt);ee=Math.max(0,ee)*V((1-jt)/.3);let pe=nt>0?ee/nt:0,Re=Ft*nt*pe*pe*.6,he=3*ft[se];st[he]+=bt.nx*ee+Ut*Re,st[he+1]+=bt.ny*ee+Et*Re,st[he+2]+=bt.nz*ee+Ot*Re}}),Un.k2=ht,Un.D=st,st},Z=function(p,S,A){let N=p.length/3,O=S.length/3,lt=new Float32Array(S.length);for(let Q=0;Q<O;Q++){let nt=3*S[3*Q],ft=3*S[3*Q+1],Lt=3*S[3*Q+2],At=p[ft]-p[nt],Yt=p[ft+1]-p[nt+1],Dt=p[ft+2]-p[nt+2],Ut=p[Lt]-p[nt],Et=p[Lt+1]-p[nt+1],Ot=p[Lt+2]-p[nt+2],se=Yt*Ot-Dt*Et,jt=Dt*Ut-At*Ot,Gt=At*Et-Yt*Ut,ee=Math.hypot(se,jt,Gt)||1;lt[3*Q]=se/ee,lt[3*Q+1]=jt/ee,lt[3*Q+2]=Gt/ee}let _t=new Uint32Array(N+1);for(let Q=0;Q<S.length;Q++)_t[S[Q]]++;let ht=new Uint32Array(N+1);for(let Q=0;Q<N;Q++)ht[Q+1]=ht[Q]+_t[Q];let dt=ht.slice(0,N),st=new Uint32Array(S.length);for(let Q=0;Q<S.length;Q++)st[dt[S[Q]]++]=Q;let Ft=new Uint32Array(S.length),wt=[];for(let Q=0;Q<N;Q++){let nt=[];for(let ft=ht[Q];ft<ht[Q+1];ft++){let Lt=st[ft],At=Lt/3|0,Yt=lt[3*At],Dt=lt[3*At+1],Ut=lt[3*At+2],Et=-1;for(let Ot of nt)if(Ot[0]*Yt+Ot[1]*Dt+Ot[2]*Ut>A){Et=Ot[3];break}Et<0&&(Et=wt.length,wt.push(Q),nt.push([Yt,Dt,Ut,Et])),Ft[Lt]=Et}}let Mt=new Map,bt=[];for(let Q=0;Q<O;Q++)for(let nt=0;nt<3;nt++){let ft=S[3*Q+nt],Lt=S[3*Q+(nt+1)%3],At=Mt.get(Lt*4194304+ft);At!==void 0?(bt.push(At,Q),Mt.delete(Lt*4194304+ft)):Mt.set(ft*4194304+Lt,Q)}return{corner:Ft,src:Uint32Array.from(wt),fN:lt,pairs:Uint32Array.from(bt)}},at=function(p){let{pairs:S,fN:A}=_.cr,N=_.idx,O=N.length/3,lt=new Float32Array(N.length),_t=[],ht=0;for(let dt=0;dt<N.length;dt+=3){let st=3*N[dt],Ft=3*N[dt+1],wt=3*N[dt+2],Mt=p[Ft]-p[st],bt=p[Ft+1]-p[st+1],Q=p[Ft+2]-p[st+2],nt=p[wt]-p[st],ft=p[wt+1]-p[st+1],Lt=p[wt+2]-p[st+2],At=bt*Lt-Q*ft,Yt=Q*nt-Mt*Lt,Dt=Mt*ft-bt*nt,Ut=Math.hypot(At,Yt,Dt)||1;lt[dt]=At/Ut,lt[dt+1]=Yt/Ut,lt[dt+2]=Dt/Ut}for(let dt=0;dt<S.length;dt+=2){let st=3*S[dt],Ft=3*S[dt+1],wt=lt[st]*lt[Ft]+lt[st+1]*lt[Ft+1]+lt[st+2]*lt[Ft+2];if(wt<-.8&&wt<A[st]*A[Ft]+A[st+1]*A[Ft+1]+A[st+2]*A[Ft+2]-1){let Mt=N[Ft];(Mt===N[st]||Mt===N[st+1]||Mt===N[st+2])&&(Mt=N[Ft+1]),(Mt===N[st]||Mt===N[st+1]||Mt===N[st+2])&&(Mt=N[Ft+2]);let bt=3*N[st],Q=3*Mt;(p[Q]-p[bt])*lt[st]+(p[Q+1]-p[bt+1])*lt[st+1]+(p[Q+2]-p[bt+2])*lt[st+2]>0&&(ht++,_t.push(N[st],N[st+1],N[st+2],Mt))}}return{count:ht,verts:_t}},ct=function(p,S){let A=at(p),N=A.count;if(!N)return{before:0,after:0};let O=S.length/3;_.adj||(_.adj=ut(O,_.idx));let{off:lt,nb:_t}=_.adj,ht=_.H,dt=Math.max(1,ht*.025),st=new Uint8Array(O),Ft=[],wt=ft=>{for(let Lt of ft)st[Lt]||(st[Lt]=1,Ft.push(Lt))},Mt=ft=>{for(let Lt=0;Lt<ft;Lt++){let At=Ft.slice();for(let Yt of At)for(let Dt=lt[Yt];Dt<lt[Yt+1];Dt++){let Ut=_t[Dt];st[Ut]||(st[Ut]=1,Ft.push(Ut))}}};wt(A.verts),Mt(4);let bt=A.count,Q=p.slice(),nt=performance.now();for(let ft=0;ft<30&&A.count&&performance.now()-nt<1200;ft++){for(let Lt=0;Lt<8;Lt++)for(let At of Ft){let Yt=lt[At+1]-lt[At];if(!Yt)continue;let Dt=cn.w,Ut=K(S[3*At+1],ht,x.zb,x.zt,dt)*(Dt?Dt[At]:1);if(!Ut)continue;let Et=0,Ot=0,se=0;for(let ee=lt[At];ee<lt[At+1];ee++){let pe=3*_t[ee];Et+=p[pe]-S[pe],Ot+=p[pe+1]-S[pe+1],se+=p[pe+2]-S[pe+2]}let jt=3*At,Gt=Ut;p[jt]+=Gt*(S[jt]+Et/Yt-p[jt]),p[jt+1]+=Gt*(S[jt+1]+Ot/Yt-p[jt+1]),p[jt+2]+=Gt*(S[jt+2]+se/Yt-p[jt+2])}A=at(p),A.count<bt?(bt=A.count,Q=null):!Q&&A.count>bt&&(Q=null),A.count<=bt&&(Q=p.slice()),wt(A.verts),Mt(A.count>bt?3:2)}return Q&&A.count>bt&&(p.set(Q),A.count=bt),{before:N,after:Math.min(A.count,bt)}},ae=function(){if(!_||!E.attributes.color)return;let p=E.attributes.color.array,S=_.cr.src,A=Pi(),N=M==="protect"&&A;for(let O=0;O<S.length;O++){let lt=N?A[S[O]]:1;p[3*O]=.45+.55*lt,p[3*O+1]=.88+.12*lt,p[3*O+2]=.83+.17*lt}E.attributes.color.needsUpdate=!0},le=function(p){let{corner:S,src:A,fN:N,pairs:O}=_.cr,lt=new Float32Array(_.idx.length),_t=0,ht=E.attributes.position.array,dt=E.attributes.normal.array,st=_.idx,Ft=x.fx.smooth.on&&x.fx.smooth.amount>0;for(let Q=0;Q<A.length;Q++){let nt=3*A[Q];ht[3*Q]=p[nt],ht[3*Q+1]=p[nt+1],ht[3*Q+2]=p[nt+2]}let wt=Ft?new Float32Array(p.length):dt;wt.fill(0);for(let Q=0;Q<st.length;Q+=3){let nt=3*st[Q],ft=3*st[Q+1],Lt=3*st[Q+2],At=p[ft]-p[nt],Yt=p[ft+1]-p[nt+1],Dt=p[ft+2]-p[nt+2],Ut=p[Lt]-p[nt],Et=p[Lt+1]-p[nt+1],Ot=p[Lt+2]-p[nt+2],se=Yt*Ot-Dt*Et,jt=Dt*Ut-At*Ot,Gt=At*Et-Yt*Ut;{let ee=Math.hypot(se,jt,Gt)||1;lt[Q]=se/ee,lt[Q+1]=jt/ee,lt[Q+2]=Gt/ee}for(let ee=0;ee<3;ee++){let pe=3*(Ft?st[Q+ee]:S[Q+ee]);wt[pe]+=se,wt[pe+1]+=jt,wt[pe+2]+=Gt}}if(Ft)for(let Q=0;Q<A.length;Q++){let nt=3*A[Q];dt[3*Q]=wt[nt],dt[3*Q+1]=wt[nt+1],dt[3*Q+2]=wt[nt+2]}for(let Q=0;Q<dt.length;Q+=3){let nt=Math.hypot(dt[Q],dt[Q+1],dt[Q+2])||1;dt[Q]/=nt,dt[Q+1]/=nt,dt[Q+2]/=nt}E.attributes.position.needsUpdate=!0,E.attributes.normal.needsUpdate=!0,E.computeBoundingSphere();for(let Q=0;Q<O.length;Q+=2){let nt=3*O[Q],ft=3*O[Q+1],Lt=lt[nt]*lt[ft]+lt[nt+1]*lt[ft+1]+lt[nt+2]*lt[ft+2];if(Lt<-.8&&Lt<N[nt]*N[ft]+N[nt+1]*N[ft+1]+N[nt+2]*N[ft+2]-1){let At=st[ft];(At===st[nt]||At===st[nt+1]||At===st[nt+2])&&(At=st[ft+1]),(At===st[nt]||At===st[nt+1]||At===st[nt+2])&&(At=st[ft+2]);let Yt=3*st[nt],Dt=3*At;(p[Dt]-p[Yt])*lt[nt]+(p[Dt+1]-p[Yt+1])*lt[nt+1]+(p[Dt+2]-p[Yt+2])*lt[nt+2]>0&&_t++}}let Mt=i("#warn");_t>=5&&!(zt&&Xt)?(Mt.textContent=n(`Hinweis: ${_t.toLocaleString(s())} Stellen \xFCberschneiden sich. Beim Export werden sie automatisch zu einer geschlossenen, druckbaren Form verschmolzen.`,`Note: ${_t.toLocaleString(s())} spots intersect. On export they are merged automatically into one closed, printable shape.`),Mt.style.display="block"):Mt.style.display="none";let bt=i("#fixinfo");bt&&!Xt&&(bt.textContent=zt&&q.before?n(`${(q.before-Math.min(q.before,_t)).toLocaleString(s())} Faltstellen automatisch gegl\xE4ttet`,`${(q.before-Math.min(q.before,_t)).toLocaleString(s())} folds smoothed automatically`):"")},ve=function(){let p=x.fx.smooth.on?x.fx.smooth.amount|0:0,S=p+"|"+x.zb+"|"+x.zt+"|"+_.pos.length+"|"+cn.k;if(Pi(),g.key===S)return g.pos;if(!p)return g={key:S,pos:_.pos},_.pos;_.adj||(_.adj=ut(_.pos.length/3,_.idx));let{off:A,nb:N}=_.adj,O=_.pos.length/3,lt=_.H,_t=Math.max(1,lt*.025),ht=new Float32Array(O),dt=Pi();for(let wt=0;wt<O;wt++)ht[wt]=K(_.pos[3*wt+1],lt,x.zb,x.zt,_t)*(dt?dt[wt]:1);let st=_.pos.slice(),Ft=new Float32Array(st.length);for(let wt=0;wt<p;wt++)for(let Mt of[.5,-.53]){for(let bt=0;bt<O;bt++){let Q=A[bt],nt=A[bt+1],ft=nt-Q,Lt=Mt*ht[bt];if(!ft||!Lt){Ft[3*bt]=st[3*bt],Ft[3*bt+1]=st[3*bt+1],Ft[3*bt+2]=st[3*bt+2];continue}let At=0,Yt=0,Dt=0;for(let Ut=Q;Ut<nt;Ut++){let Et=3*N[Ut];At+=st[Et],Yt+=st[Et+1],Dt+=st[Et+2]}Ft[3*bt]=st[3*bt]+Lt*(At/ft-st[3*bt]),Ft[3*bt+1]=st[3*bt+1]+Lt*(Yt/ft-st[3*bt+1]),Ft[3*bt+2]=st[3*bt+2]+Lt*(Dt/ft-st[3*bt+2])}[st,Ft]=[Ft,st]}return g={key:S,pos:st},st},ye=function(){if(!_)return;Ns();let p=ve(),S=_.nrm,A=Wt.attributes.position.array,N=x.fx,{H:O,D:lt,R:_t}=_,ht=Math.min(x.zb,O*.45),dt=Math.min(x.zt,O*.45),st=Math.max(.001,O-ht-dt),Ft=Math.max(1,O*.025),wt=w(),Mt=N.stretch.on?N.stretch.amount/100:0,bt=N.stretch.on?N.stretch.counter/100*.8:0,Q=Math.cos(N.stretch.dir*Math.PI/180),nt=Math.sin(N.stretch.dir*Math.PI/180),ft=N.noise.sharp/100,Lt=N.noise.on&&N.noise.amp>0,At=1/(Math.max(.05,N.noise.size/100)*lt*.5),Yt=N.noise.amp/100*.1/At,Dt=N.noise.detail|0,Ut=Math.max(Ft,Yt*1.6),Et=N.twist.on?N.twist.angle*Math.PI/180:0,Ot=N.taper.on?-N.taper.taper/100:0,se=N.taper.on?N.taper.bulge/100:0,jt=N.taper.pos/100,Gt=N.melt.on?N.melt.amount/100:0,ee=1/Math.max(.001,_t*.5),pe=N.wave.on?N.wave.amp/100*Math.max(_t,O*.15)*.45:0,Re=N.wave.freq,he=rt.wd,Ae=N.lean.on?Math.tan(N.lean.angle*Math.PI/180):0,me=N.lean.dir*Math.PI/180,we=N.bend.on?N.bend.amount*Math.PI/180:0,He=Math.cos(N.bend.dir*Math.PI/180),Oe=Math.sin(N.bend.dir*Math.PI/180),Xe=st*(1-.35*Gt),nn=we?Xe/we:0,Le=[1e30,1e30,1e30],Ge=[-1e30,-1e30,-1e30];for(let _e=0,pn=p.length;_e<pn;_e+=3){let Ie=p[_e],sn=p[_e+1],qe=p[_e+2],ue=K(sn,O,ht,dt,Ft),fn=Math.min(1,Math.max(0,(sn-ht)/st));if(Lt){let ze=K(sn,O,ht,dt,Ut);if(ze>0){let tn=Yt*ze,qn=Ie*At,Nn=sn*At,ti=qe*At,Pn=Y(qn+rt.ox,Nn+rt.oy,ti+rt.oz,Dt),vi=Y(qn+rt.oy+31.7,Nn+rt.oz+17.3,ti+rt.ox+5.9,Dt),yi=Y(qn+rt.oz+71.1,Nn+rt.ox+43.9,ti+rt.oy+29.3,Dt);ft&&(Pn+=ft*((.5-Math.abs(Pn))*2-Pn),vi+=ft*((.5-Math.abs(vi))*2-vi),yi+=ft*((.5-Math.abs(yi))*2-yi)),Ie+=tn*Pn,sn+=tn*vi,qe+=tn*yi}}if(wt&&ue>0&&(Ie+=wt[_e]*ue,sn+=wt[_e+1]*ue,qe+=wt[_e+2]*ue),Mt||bt){let ze=K(p[_e+1],O,ht,dt,Math.max(Ft,O*.15)),tn=Ie*Q+qe*nt,qn=-Ie*nt+qe*Q,Nn=bt*(fn-.5)*2,ti=1+ze*(Mt+Nn),Pn=1-ze*Nn*.8,vi=tn*Math.max(.05,ti),yi=qn*Math.max(.05,Pn);Ie=vi*Q-yi*nt,qe=vi*nt+yi*Q}if(Ot||se){let ze=Math.exp(-(((fn-jt)/.3)**2)),tn=Math.max(.05,1+ue*(-Ot*fn+se*ze));Ie*=tn,qe*=tn}if(Gt){let ze=1+Gt*.7*(1-fn)**3*ue;Ie*=ze,qe*=ze;let tn=Math.max(0,ot(Ie*ee+rt.ox,qe*ee+rt.oz,rt.oy))*Gt*.12*O*fn*ue;sn-=Gt*.35*fn*st+tn}if(pe&&ue>0){let ze=pe*ue*Math.sin(6.283*Re*fn+rt.ph1),tn=pe*.6*ue*Math.sin(6.283*Re*.73*fn+rt.ph2);Ie+=ze*Math.cos(he)-tn*Math.sin(he),qe+=ze*Math.sin(he)+tn*Math.cos(he)}if(Et){let ze=Et*fn,tn=Math.cos(ze),qn=Math.sin(ze),Nn=Ie*tn-qe*qn;qe=Ie*qn+qe*tn,Ie=Nn}if(Ae){let ze=Ae*fn*st;Ie+=ze*Math.cos(me),qe+=ze*Math.sin(me)}if(we){let ze=Ie*He+qe*Oe,tn=Ie-ze*He,qn=qe-ze*Oe,Nn=Math.min(Xe,Math.max(0,sn-ht)),ti=sn-ht-Nn,Pn=Nn/nn,vi=nn-ze,yi=nn-vi*Math.cos(Pn)+ti*Math.sin(Pn);sn=ht+vi*Math.sin(Pn)+ti*Math.cos(Pn),Ie=tn+yi*He,qe=qn+yi*Oe}ht>0&&sn<0&&(sn=0),A[_e]=Ie,A[_e+1]=sn,A[_e+2]=qe,Ie<Le[0]&&(Le[0]=Ie),Ie>Ge[0]&&(Ge[0]=Ie),sn<Le[1]&&(Le[1]=sn),sn>Ge[1]&&(Ge[1]=sn),qe<Le[2]&&(Le[2]=qe),qe>Ge[2]&&(Ge[2]=qe)}let un=Pi();if(un){let _e=_.pos,pn=ds(),Ie=x.prot.dia/2,[sn,qe]=pn?Ri():[0,0];for(let ue=0,fn=0;ue<A.length;ue+=3,fn++){let ze=un[fn];if(ze<1&&(A[ue]=_e[ue]+(A[ue]-_e[ue])*ze,A[ue+1]=_e[ue+1]+(A[ue+1]-_e[ue+1])*ze,A[ue+2]=_e[ue+2]+(A[ue+2]-_e[ue+2])*ze),pn&&ze>0){let tn=A[ue+1];if(tn>sn&&tn<qe){let qn=Math.hypot(A[ue],A[ue+2]);if(qn<Ie){let Nn=A[ue],ti=A[ue+2],Pn=qn;Pn<1e-6&&(Nn=_e[ue],ti=_e[ue+2],Pn=Math.hypot(Nn,ti)||1),A[ue]=Nn/Pn*Ie,A[ue+2]=ti/Pn*Ie}}}}for(let ue=0;ue<A.length;ue+=3){let fn=A[ue],ze=A[ue+1],tn=A[ue+2];fn<Le[0]&&(Le[0]=fn),fn>Ge[0]&&(Ge[0]=fn),ze<Le[1]&&(Le[1]=ze),ze>Ge[1]&&(Ge[1]=ze),tn<Le[2]&&(Le[2]=tn),tn>Ge[2]&&(Ge[2]=tn)}}q=zt&&!Xt?ct(A,p):{before:0,after:0},le(A),ae(),Se(Le,Ge),ie={w:Ge[0]-Le[0],d:Ge[2]-Le[2],h:Ge[1]-Le[1]},Ne()},Ne=function(){if(!ie||!_){i("#meas").textContent="\u2013";return}i("#meas").innerHTML=`${n("B","W")} ${l(ie.w)} \xD7 ${n("T","D")} ${l(ie.d)} \xD7 H ${l(ie.h)}<small>${(_.idx.length/3).toLocaleString(s())} ${n("Dreiecke","triangles")}</small>`},be=function(){d||(d=!0,requestAnimationFrame(()=>{d=!1,ye()}))},Ye=function(p){p.updateMatrixWorld(!0);let S=[],A=0;p.traverse(lt=>{if(lt.isMesh&&lt.geometry&&lt.geometry.attributes.position){let _t=lt.geometry.clone();_t.applyMatrix4(lt.matrixWorld),_t.index&&(_t=_t.toNonIndexed());let ht=_t.attributes.position.array;S.push(ht),A+=ht.length}});let N=new Float32Array(A),O=0;for(let lt of S)N.set(lt,O),O+=lt.length;return N},oi=function(){return x.zb>0||x.zt>0||x.prot.cyl||on&&on.some(p=>p)},Me=function(){i("#tiles").innerHTML=T.map(p=>`<button class="tile${x.fx[p.id].on?" on":""}${M===p.id?" sel":""}" data-id="${p.id}" aria-pressed="${M===p.id}">${b[p.id]}<span>${o(p.n)}</span><i class="lamp"></i></button>`).join("")+`<button class="tile tprot${oi()?" on":""}${M==="protect"?" sel":""}" data-id="protect" aria-pressed="${M==="protect"}">${b.protect}<span>${n("Sch\xFCtzen","Protect")}</span>${x.prot.locked?`<i class="tlock">${b.lockC}</i>`:'<i class="lamp"></i>'}</button>`,Aa(),_&&ae()},ai=function(p){let S=Vn[p];return`<label class="row r2"><span>${o(S.l)}</span><input type="range" min="${S.min}" max="${S.max}" step="${S.s||1}" value="${x.prot[p]}" data-pk="${p}"><em data-o="${p}">${re(x.prot[p],S)}</em></label>`},Cn=function(p,S){let A=oe?Math.max(1,Math.round(oe.H/2)):60;return`<label class="row r2"><span>${S}</span><input type="range" min="0" max="${A}" step="0.5" value="${x[p]}" data-z="${p}"><em data-o="${p}">${re(x[p],{u:" mm"})}</em></label>`},ms=function(){let p=on?on.reduce((S,A)=>S+A,0):0;return p?n(`${p.toLocaleString(s())} Originalfl\xE4chen gesch\xFCtzt.`,`${p.toLocaleString(s())} original faces protected.`):n("Noch keine Fl\xE4che ausgew\xE4hlt.","No surface selected yet.")},Ve=function(){let p=x.prot.locked;i("#detail").innerHTML=`<div class="dh"><b>${n("Sch\xFCtzen","Protect")}</b><button class="lockb${p?" on":""}" id="lockbtn" aria-pressed="${p}" title="${p?n("Schutz entsperren","Unlock protection"):n("Schutz sperren","Lock protection")}">${p?b.lockC:b.lockO}<span>${p?n("Gesperrt","Locked"):n("Sperren","Lock")}</span></button></div><p class="hint">${p?n("Gesperrt \u2013 zum \xC4ndern das Schloss \xF6ffnen.","Locked \u2013 open the lock to make changes."):n("Gesch\xFCtzte Bereiche bleiben exakt ma\xDFhaltig.","Protected areas keep their exact dimensions.")}</p><fieldset class="pf"${p?" disabled":""}>
 <div class="sub">${n("H\xF6he","Height")}</div>${Cn("zb",n("Unten","Bottom"))}${Cn("zt",n("Oben","Top"))}
 <div class="sub">${n("Zauberstab","Magic wand")}</div>
 <div class="row r2 rseg"><span>${n("Werkzeug","Tool")}</span><div class="seg2"><button class="chip${Xn?" act":""}" id="wandbtn">${Xn?n("Aktiv","Active"):n("Zauberstab","Magic wand")}</button><button class="chip" id="wandclr">${n("L\xF6schen","Clear")}</button></div></div>
 ${ai("tol")}${ai("trans")}<p class="hint" id="wandinfo">${ms()}${Xn?n(" Klick: ausw\xE4hlen \xB7 \u21E7 hinzuf\xFCgen \xB7 \u2325 entfernen"," Click: select \xB7 \u21E7 add \xB7 \u2325 remove"):""}</p>
 <div class="sub">${n("Bohrung freihalten","Keep bore clear")} <label class="sw" style="float:right"><input type="checkbox" id="cylon"${x.prot.cyl?" checked":""}><span></span></label></div>
 ${ai("dia")}${ai("depth")}
 <div class="row r2 rseg"><span>${n("Ab","From")}</span><div class="seg2"><button class="chip${x.prot.from===0?" act":""}" data-pf="0">${n("Oben","Top")}</button><button class="chip${x.prot.from===1?" act":""}" data-pf="1">${n("Unten","Bottom")}</button></div></div></fieldset>`},vn=function(){if(M==="protect"){Ve();return}let p=T.find(A=>A.id===M),S=x.fx[M];i("#detail").innerHTML=`<div class="dh"><b>${o(p.n)}</b><label class="sw"><input type="checkbox" id="fxon"${S.on?" checked":""}><span></span><i id="fxonl" style="font-style:normal">${S.on?n("An","On"):n("Aus","Off")}</i></label></div><p class="hint">${o(p.h)}</p>`+p.p.map(A=>A.seg?`<div class="row r2 rseg"><span>${o(A.l)}</span><div class="seg2">${A.seg.map((N,O)=>`<button class="chip${S[A.k]===O?" act":""}" data-sk="${A.k}" data-sv="${O}">${o(N)}</button>`).join("")}</div></div>`:`<label class="row r2"><span>${o(A.l)}</span><input type="range" min="${A.min}" max="${A.max}" step="${A.s||1}" value="${S[A.k]}" data-k="${A.k}"><em data-o="${A.k}">${re(S[A.k],A)}</em></label>`).join("")},ji=function(){let p=i("#psel").value;i("#psel").innerHTML=`<option value="">${n("Vorlage w\xE4hlen \u2026","Choose preset \u2026")}</option>`+z.map((S,A)=>`<option value="${A}">${o(S.n)}</option>`).join(""),i("#psel").value=p},hn=function(){i("#swatches").innerHTML=P.map(p=>`<button class="swc${x.color===p.id?" act":""}" data-c="${p.id}" title="${o(p.n)}" aria-label="${o(p.n)}" style="background:${p.metal?`radial-gradient(circle at 35% 30%,#fff3c4,${p.c} 45%,#6b5320)`:p.c}"></button>`).join(""),document.querySelectorAll("#gloss .chip").forEach(p=>p.classList.toggle("act",+p.dataset.g===x.gloss)),document.querySelectorAll("#res .chip").forEach(p=>p.classList.toggle("act",+p.dataset.r===x.res)),i("#orig").classList.toggle("act",kt),i("#rul").classList.toggle("act",Qt),fe="",i("#ghost").classList.toggle("act",Ht),G.visible=kt&&!!_,y.visible=!kt,pt.visible=Ht&&!kt&&!!_},Hn=function(){Me(),vn(),hn(),Ce()},li=function(p,S){let A={dir:{bend:x.fx.bend.dir,lean:x.fx.lean.dir}};x.fx=F(),x.fx.bend.dir=A.dir.bend,x.fx.lean.dir=A.dir.lean;for(let[N,O]of Object.entries(p.fx))Object.assign(x.fx[N],O),x.fx[N].on=!0;M=Object.keys(p.fx)[0],Me(),vn(),be(),S||ln(n("Vorlage: ","Preset: ")+o(p.n))},vf=function(){let p=v.idx,S=p.length/3,A=new Map,N=new Int32Array(S*3).fill(-1),O=Pt.attributes.position.array,lt=new Float32Array(S*3);for(let _t=0;_t<S;_t++){let ht=3*p[3*_t],dt=3*p[3*_t+1],st=3*p[3*_t+2],Ft=O[dt]-O[ht],wt=O[dt+1]-O[ht+1],Mt=O[dt+2]-O[ht+2],bt=O[st]-O[ht],Q=O[st+1]-O[ht+1],nt=O[st+2]-O[ht+2],ft=wt*nt-Mt*Q,Lt=Mt*bt-Ft*nt,At=Ft*Q-wt*bt,Yt=Math.hypot(ft,Lt,At)||1;lt[3*_t]=ft/Yt,lt[3*_t+1]=Lt/Yt,lt[3*_t+2]=At/Yt;for(let Dt=0;Dt<3;Dt++){let Ut=p[3*_t+Dt],Et=p[3*_t+(Dt+1)%3],Ot=Ut<Et?Ut*4194304+Et:Et*4194304+Ut,se=A.get(Ot);se===void 0?A.set(Ot,3*_t+Dt):(N[3*_t+Dt]=se/3|0,N[se]=_t,A.delete(Ot))}}kn={nb:N,fn:lt}},yf=function(p,S){kn||vf();let{nb:A,fn:N}=kn,O=N.length/3,lt=Math.cos(x.prot.tol*Math.PI/180),_t=new Uint8Array(O),ht=[p];for(_t[p]=1;ht.length;){let st=ht.pop();for(let Ft=0;Ft<3;Ft++){let wt=A[3*st+Ft];wt<0||_t[wt]||N[3*st]*N[3*wt]+N[3*st+1]*N[3*wt+1]+N[3*st+2]*N[3*wt+2]>=lt&&(_t[wt]=1,ht.push(wt))}}(!on||S===0)&&(on=new Uint8Array(O));let dt=0;for(let st=0;st<O;st++)_t[st]&&(on[st]=S<0?0:1,dt++);Ci++,cn.k="",Ar(),Ve(),Me(),be(),ln(S<0?n(`${dt.toLocaleString(s())} Fl\xE4chen entfernt`,`${dt.toLocaleString(s())} faces removed`):n(`${dt.toLocaleString(s())} Fl\xE4chen gesch\xFCtzt`,`${dt.toLocaleString(s())} faces protected`))},nh=function(){return v?"orgdef.prot."+v.name+"."+v.idx.length/3:""},Ar=function(){if(v)try{let p="";if(on){let S=new Uint8Array(Math.ceil(on.length/8));on.forEach((A,N)=>{A&&(S[N>>3]|=1<<(N&7))});for(let A=0;A<S.length;A+=8192)p+=String.fromCharCode.apply(null,S.subarray(A,A+8192))}localStorage.setItem(nh(),JSON.stringify({f:p?btoa(p):"",p:x.prot,zb:x.zb,zt:x.zt}))}catch{}},ih=function(){if(on=null,Ci++,cn.k="",!v)return!1;try{let p=JSON.parse(localStorage.getItem(nh()));if(!p)return!1;if(p.f){let S=atob(p.f),A=v.idx.length/3;on=new Uint8Array(A);for(let N=0;N<A;N++)S.charCodeAt(N>>3)&1<<(N&7)&&(on[N]=1)}return Object.assign(x.prot,p.p||{}),p.zb!==void 0&&(x.zb=p.zb,x.zt=p.zt),!0}catch{return!1}},Aa=function(){if(!oe||!x.prot.cyl||M!=="protect"){gs.visible=!1;return}let[p,S]=Ri(),A=Math.max(p,0),N=Math.min(S,oe.H);gs.scale.set(x.prot.dia/2,Math.max(.1,N-A),x.prot.dia/2),gs.position.set(0,(A+N)/2,0),gs.visible=!0},sh=function(){v=null,_=null,oe=null,on=null,Ci++,Xn=!1,I.domElement.style.cursor="",Tn="",ps.k="",Un.k1="",Un.k2="",g={key:"",pos:null},ce=null,fe="",Nt.innerHTML="";for(let p of[Wt,E,Pt])p.dispose();Wt=new Fe,E=new Fe,Pt=new Fe,y.geometry=E,G.geometry=pt.geometry=Pt,Bt.geometry.dispose(),Bt.geometry=new Fe,x.fx=F(),x.flip=0,M="noise",kt=!1,Ht=!1,i("#psel").value="",i("#warn").style.display="none",i("#fixinfo").textContent="",i("#meas").textContent="\u2013",Fs.length=0,Os=null,Rn(),Hn(),te(100,170),i("#drop").style.display=""},Rn=function(){let p=JSON.stringify(x);p!==Os&&(Os&&Fs.push(Os),Fs.length>60&&Fs.shift(),Os=p)},Mf=function(p,S){let A=new Float32Array(p.length);for(let N=0;N<p.length;N+=3)A[N]=p[N]*S,A[N+1]=-p[N+2]*S,A[N+2]=p[N+1]*S;return A},bf=function(p,S){let A=S.length/3,N=new ArrayBuffer(84+50*A),O=new DataView(N);O.setUint32(80,A,!0);let lt=84;for(let _t=0;_t<S.length;_t+=3){let ht=3*S[_t],dt=3*S[_t+1],st=3*S[_t+2],Ft=p[dt]-p[ht],wt=p[dt+1]-p[ht+1],Mt=p[dt+2]-p[ht+2],bt=p[st]-p[ht],Q=p[st+1]-p[ht+1],nt=p[st+2]-p[ht+2],ft=wt*nt-Mt*Q,Lt=Mt*bt-Ft*nt,At=Ft*Q-wt*bt,Yt=Math.hypot(ft,Lt,At)||1;for(let Dt of[ft/Yt,Lt/Yt,At/Yt,p[ht],p[ht+1],p[ht+2],p[dt],p[dt+1],p[dt+2],p[st],p[st+1],p[st+2]])O.setFloat32(lt,Dt,!0),lt+=4;lt+=2}return new Uint8Array(N)},Sf=function(p,S){let A=O=>Math.round(O*1e4)/1e4,N=['<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="de-DE" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources><object id="1" type="model"><mesh><vertices>'];for(let O=0;O<p.length;O+=3)N.push(`<vertex x="${A(p[O])}" y="${A(p[O+1])}" z="${A(p[O+2])}"/>`);N.push("</vertices><triangles>");for(let O=0;O<S.length;O+=3)N.push(`<triangle v1="${S[O]}" v2="${S[O+1]}" v3="${S[O+2]}"/>`);return N.push('</triangles></mesh></object></resources><build><item objectid="1"/></build></model>'),Jc({"[Content_Types].xml":br('<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),"_rels/.rels":br('<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),"3D/3dmodel.model":br(N.join(""))},{level:6})},$n=function(p,S,A){return`<li class="ci ${p}"><i></i><div><b>${S}</b><span>${A}</span></div></li>`},ln=function(p){let S=i("#toast");S.textContent=p,S.classList.add("show"),clearTimeout(lh),lh=setTimeout(()=>S.classList.remove("show"),3400)},Rr=function(p){i("#busyt").textContent=p,i("#busy").style.display="grid"},io=function(){i("#busy").style.display="none"},hh=function(){document.documentElement.lang=t==="de"?"de":"en-US";let p=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),S;for(;S=p.nextNode();){let A=S.parentElement;if(!A||A.closest("script,style,#detail,#tiles,#chk,#meas,#rulers,#toast,#warn,#fixinfo,#swatches,#psel,#chksum,#busyt,#prsel,#escalel"))continue;if(S.__de===void 0){let lt=S.nodeValue.trim();if(!lt||!(ch[A.id]&&lt)&&!so[lt])continue;S.__de=S.nodeValue}let N=S.__de.trim(),O=ch[A.id]||so[N];S.nodeValue=t==="de"?S.__de:S.__de.replace(N,O)}document.querySelectorAll("[title],[aria-label]").forEach(A=>{for(let N of["title","aria-label"]){if(!A.hasAttribute(N))continue;let O="de"+N.replace("-","");if(A.dataset[O]===void 0){if(!so[A.getAttribute(N)])continue;A.dataset[O]=A.getAttribute(N)}let lt=A.dataset[O];A.setAttribute(N,t==="de"?lt:so[lt])}}),document.querySelectorAll("#lang button").forEach(A=>A.classList.toggle("act",A.dataset.lang===t))},ro=function(){i("#prsel").innerHTML=u.map(p=>{let S=p.id==="custom"?"":` (${l(p.x)} \xD7 ${l(p.y)} \xD7 ${l(p.z)})`;return`<option value="${p.id}">${o(p.n)}${S}</option>`}).join(""),i("#prsel").value=f.id,i("#prcustom").style.display=f.id==="custom"?"grid":"none",i("#prnote").textContent=n("Angaben in mm","Values in mm"),i("#prx").value=f.x,i("#pry").value=f.y,i("#prz").value=f.z,document.querySelectorAll("#unit .chip").forEach(p=>p.classList.toggle("act",p.dataset.u===e))},uh=function(){try{localStorage.setItem("orgdef.printer",JSON.stringify(f))}catch{}},i=p=>document.querySelector(p),t=(()=>{try{let p=localStorage.getItem("orgdef.lang");if(p)return p}catch{}return(navigator.language||"de").toLowerCase().startsWith("de")?"de":"en"})(),e=(()=>{try{let p=localStorage.getItem("orgdef.unit");if(p)return p}catch{}return"mm"})(),n=(p,S)=>t==="de"?p:S,s=()=>t==="de"?"de-DE":"en-US",r={Verdrehen:"Twist","Windet das Objekt um die eigene Achse.":"Twists the object around its own axis.",Winkel:"Angle",Biegen:"Bend","Kr\xFCmmt das Objekt wie einen Ast.":"Bends the object like a branch.",St\u00E4rke:"Strength",Richtung:"Direction",Schief:"Lean","Kippt das Objekt nach oben hin weg.":"Tilts the object as it rises.",Neigung:"Tilt",Form:"Shape","Oben schmaler oder breiter, dazu ein Bauch.":"Narrower or wider at the top, plus a belly.","Oben schmal \u2194 breit":"Top narrow \u2194 wide",Bauch:"Belly","Bauch-H\xF6he":"Belly height",Verzerren:"Stretch","Oval breitziehen. Gegenl\xE4ufig: oben anders als unten.":"Stretch into an oval. Counter: top differs from bottom.",Breitziehen:"Stretch",Gegenl\u00E4ufig:"Counter",Organisch:"Organic","Beulen und Dellen. Mit \u201ESpitz\u201C Grate wie bei Fels.":'Bumps and dents. "Sharp" turns them into rock-like ridges.',"Beulen\xADgr\xF6\xDFe":"Bump size","Rund \u2194 Spitz":"Round \u2194 Sharp",Detail:"Detail",Stacheln:"Spikes","Spitzen aus der Oberfl\xE4che \u2013 von Kaktus bis Horn.":"Spikes growing from the surface \u2013 from cactus to horn.",Anzahl:"Count",L\u00E4nge:"Length",Dicke:"Thickness","Spitze rund":"Round tip","Unregel\xADm\xE4\xDFig":"Irregular",Kr\u00FCmmung:"Curve",Oben:"Up",Unten:"Down",Zuf\u00E4llig:"Random",Welle:"Wave","Schwingt \xFCber die H\xF6he hin und her.":"Swings back and forth along the height.",Ausschlag:"Amplitude",Wellen:"Waves",Schmelzen:"Melt","Sackt nach unten und l\xE4uft unten breit.":"Sags down and spreads at the base.",Gl\u00E4tten:"Smooth","Rundet Kanten ab (rechnet beim Loslassen).":"Rounds off edges (computed on release).","Leicht gewachsen":"Slightly grown",Treibholz:"Driftwood",Geschmolzen:"Melted",Kaktus:"Cactus",H\u00F6rner:"Horns",Fels:"Rock","Cartoon-wackelig":"Cartoon wobble",Wei\u00DF:"White",Schwarz:"Black",Rot:"Red",Messing:"Brass",Grau:"Gray",Toleranz:"Tolerance",\u00DCbergang:"Transition","\xD8 Bohrung":"Bore \xD8",Tiefe:"Depth","Eigene Ma\xDFe":"Custom size"},o=p=>t==="de"?p:r[p]||p,a=(p,S=1)=>(+p).toLocaleString(s(),{maximumFractionDigits:S}),l=p=>e==="in"?a(p/25.4,Math.abs(p)<25.4?3:2)+" in":a(p,1)+" mm",c=p=>e==="in"?a(p/645.16,2)+" in\xB2":a(p,0)+" mm\xB2",h=p=>e==="in"?a(p/16387.064,3)+" in\xB3":a(p,1)+" mm\xB3",u=[{id:"x2d",n:"Bambu Lab X2D",x:256,y:256,z:260},{id:"h2d",n:"Bambu Lab H2D",x:325,y:320,z:325},{id:"x1",n:"Bambu Lab X1 / P1 / P2S / A1",x:256,y:256,z:256},{id:"a1m",n:"Bambu Lab A1 mini",x:180,y:180,z:180},{id:"core1",n:"Prusa CORE One",x:250,y:220,z:270},{id:"mk4",n:"Prusa MK4 / MK4S",x:250,y:210,z:220},{id:"xl",n:"Prusa XL",x:360,y:360,z:360},{id:"e3v3",n:"Creality Ender-3 V3 / V3 SE",x:220,y:220,z:250},{id:"e3v3p",n:"Creality Ender-3 V3 Plus",x:300,y:300,z:330},{id:"k2",n:"Creality K2",x:260,y:260,z:260},{id:"k2pro",n:"Creality K2 Pro",x:300,y:300,z:300},{id:"k2p",n:"Creality K2 Plus",x:350,y:350,z:350},{id:"custom",n:"Eigene Ma\xDFe",x:256,y:256,z:256}],f=(()=>{try{let p=JSON.parse(localStorage.getItem("orgdef.printer"));if(p&&p.id)return p}catch{}return{id:"x2d",x:256,y:256,z:256}})(),v=null,_=null,g={key:"",pos:null},d=!1,C=()=>new Promise(p=>setTimeout(p,40)),T=[{id:"twist",n:"Verdrehen",h:"Windet das Objekt um die eigene Achse.",p:[{k:"angle",l:"Winkel",min:-360,max:360,v:0,u:"\xB0"}]},{id:"bend",n:"Biegen",h:"Kr\xFCmmt das Objekt wie einen Ast.",p:[{k:"amount",l:"St\xE4rke",min:-180,max:180,v:0,u:"\xB0"},{k:"dir",l:"Richtung",min:0,max:360,v:0,u:"\xB0"}]},{id:"lean",n:"Schief",h:"Kippt das Objekt nach oben hin weg.",p:[{k:"angle",l:"Neigung",min:-45,max:45,v:0,u:"\xB0"},{k:"dir",l:"Richtung",min:0,max:360,v:0,u:"\xB0"}]},{id:"taper",n:"Form",h:"Oben schmaler oder breiter, dazu ein Bauch.",p:[{k:"taper",l:"Oben schmal \u2194 breit",min:-90,max:100,v:0,u:"%"},{k:"bulge",l:"Bauch",min:-60,max:100,v:0,u:"%"},{k:"pos",l:"Bauch-H\xF6he",min:5,max:95,v:50,u:"%"}]},{id:"stretch",n:"Verzerren",h:"Oval breitziehen. Gegenl\xE4ufig: oben anders als unten.",p:[{k:"amount",l:"Breitziehen",min:-60,max:150,v:0,u:"%"},{k:"counter",l:"Gegenl\xE4ufig",min:0,max:100,v:0,u:"%"},{k:"dir",l:"Richtung",min:0,max:180,v:0,u:"\xB0"}]},{id:"noise",n:"Organisch",h:"Beulen und Dellen. Mit \u201ESpitz\u201C Grate wie bei Fels.",p:[{k:"amp",l:"St\xE4rke",min:0,max:250,v:0,u:"%"},{k:"size",l:"Beulen\xADgr\xF6\xDFe",min:5,max:200,v:40,u:"%"},{k:"sharp",l:"Rund \u2194 Spitz",min:0,max:100,v:0,u:"%"},{k:"detail",l:"Detail",min:1,max:5,v:2,u:""}]},{id:"spikes",n:"Stacheln",h:"Spitzen aus der Oberfl\xE4che \u2013 von Kaktus bis Horn.",p:[{k:"count",l:"Anzahl",min:1,max:600,v:12,u:"",lazy:1,full:1},{k:"len",l:"L\xE4nge",min:0,max:100,v:0,u:"%"},{k:"width",l:"Dicke",min:2,max:40,v:12,u:"%",lazy:1},{k:"round",l:"Spitze rund",min:0,max:100,v:20,u:"%"},{k:"vary",l:"Unregel\xADm\xE4\xDFig",min:0,max:100,v:40,u:"%"},{k:"curve",l:"Kr\xFCmmung",min:0,max:100,v:0,u:"%"},{k:"cmode",l:"Richtung",seg:["Oben","Unten","Zuf\xE4llig"],v:0}]},{id:"wave",n:"Welle",h:"Schwingt \xFCber die H\xF6he hin und her.",p:[{k:"amp",l:"Ausschlag",min:0,max:100,v:0,u:"%"},{k:"freq",l:"Wellen",min:.5,max:8,s:.5,v:2,u:""}]},{id:"melt",n:"Schmelzen",h:"Sackt nach unten und l\xE4uft unten breit.",p:[{k:"amount",l:"St\xE4rke",min:0,max:100,v:0,u:"%"}]},{id:"smooth",n:"Gl\xE4tten",h:"Rundet Kanten ab (rechnet beim Loslassen).",p:[{k:"amount",l:"St\xE4rke",min:0,max:20,v:0,u:"",lazy:1}]}],b={twist:'<svg viewBox="0 0 32 32"><path d="M10 4c9 4 9 8 0 12s-9 8 0 12M22 4c-9 4-9 8 0 12s9 8 0 12"/></svg>',bend:'<svg viewBox="0 0 32 32"><path d="M9 29C9 15 15 7 27 5M15 29c0-10 5-15 13-17"/></svg>',lean:'<svg viewBox="0 0 32 32"><path d="M7 28h12l7-24H14z"/></svg>',taper:'<svg viewBox="0 0 32 32"><path d="M12 4h8c0 6 7 9 7 15s-4 9-11 9-11-3-11-9 7-9 7-15z"/></svg>',noise:'<svg viewBox="0 0 32 32"><path d="M16 4c6 0 7 5 10 8s2 9-3 12-6 5-11 3-8-6-7-11 5-12 11-12z"/></svg>',wave:'<svg viewBox="0 0 32 32"><path d="M4 16c3-8 5-8 8 0s5 8 8 0 5-8 8 0"/></svg>',melt:'<svg viewBox="0 0 32 32"><path d="M6 5h20v9c0 4-3 3-3 8 0 2-3 2-3 0 0-4-3-4-3 1 0 4-4 4-4 0v-5c0-2-3-2-3 1 0 2-3 2-3 0V14z"/></svg>',stretch:'<svg viewBox="0 0 32 32"><ellipse cx="16" cy="16" rx="12" ry="7"/><path d="M2 16h4M26 16h4"/></svg>',spikes:'<svg viewBox="0 0 32 32"><path d="M4 27h24M7 27l3-11 3 11M13 27l3-20 3 20M19 27l3-13 3 13"/></svg>',lockC:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.3"/></svg>',lockO:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',protect:'<svg viewBox="0 0 32 32"><path d="M16 4l10 4v7c0 7-5 11-10 13-5-2-10-6-10-13V8z"/><path d="M11 16l4 4 6-7"/></svg>',smooth:'<svg viewBox="0 0 32 32"><rect x="5" y="5" width="22" height="22" rx="9"/></svg>'},z=[{n:"Leicht gewachsen",fx:{noise:{amp:22,size:45,detail:2},twist:{angle:14},lean:{angle:4}}},{n:"Treibholz",fx:{twist:{angle:70},bend:{amount:28},noise:{amp:28,size:18,detail:4},smooth:{amount:3}}},{n:"Geschmolzen",fx:{melt:{amount:60},noise:{amp:14,size:55,detail:2},taper:{bulge:12}}},{n:"Kaktus",fx:{spikes:{count:600,len:18,width:7,round:25,vary:35},noise:{amp:10,size:60}}},{n:"H\xF6rner",fx:{spikes:{count:5,len:70,width:26,round:15,vary:40,curve:55},noise:{amp:20,size:60}}},{n:"Fels",fx:{noise:{amp:120,size:100,sharp:55,detail:2},taper:{taper:-15}}},{n:"Cartoon-wackelig",fx:{wave:{amp:40,freq:1.5},taper:{bulge:30,pos:45},lean:{angle:8},smooth:{amount:4}}}],P=[{id:"weiss",n:"Wei\xDF",c:"#efebe4"},{id:"schwarz",n:"Schwarz",c:"#232325"},{id:"rot",n:"Rot",c:"#c3302a"},{id:"messing",n:"Messing",c:"#c9a24a",metal:1},{id:"grau",n:"Grau",c:"#8b8f93"}],D=[45,90,150,230],x={fx:F(),seed:4711,color:"weiss",gloss:0,zb:3,zt:0,res:1,flip:0,prot:{tol:20,trans:3,cyl:!1,dia:40,depth:30,from:0,locked:!1}},M="noise",L=[1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1],H=new Uint8Array(512),j=new Uint8Array(512),rt={},V=p=>p<=0?0:p>=1?1:p*p*(3-2*p),U=i("#stage"),I;try{I=new Ko({antialias:!0})}catch(p){throw i("#toast").textContent=n("3D-Darstellung (WebGL) ist in diesem Browser ausgeschaltet. Bitte in Safari oder Chrome mit aktivierter Hardware-Beschleunigung \xF6ffnen.","3D rendering (WebGL) is turned off in this browser. Please open the app in Safari or Chrome with hardware acceleration enabled."),i("#toast").classList.add("show"),p}I.setPixelRatio(Math.min(devicePixelRatio,2)),I.shadowMap.enabled=!0,I.shadowMap.type=bc,I.toneMapping=wc,I.toneMappingExposure=1.05,U.appendChild(I.domElement);let B=new mr,W=new de("#e7c7a3");B.fog=new Qo(W,300,4e3);let et=new pr(I);B.environment=et.fromScene(new Ea,.04).texture,B.environmentIntensity=.55;let $=new Dn(38,1,.5,2e4);$.position.set(160,140,220);let tt=new _a($,I.domElement);tt.enableDamping=!0,tt.target.set(0,50,0),tt.maxPolarAngle=Math.PI*.495;let gt=new Ee(new ia(1,48,24),new si({side:bn,depthWrite:!1,fog:!1,uniforms:{top:{value:new de("#1c3768")},mid:{value:new de("#6f9cc6")},hor:{value:W}},vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,mid,hor;varying vec3 vP;void main(){float h=vP.y;vec3 c=h>0.?mix(mix(hor,mid,smoothstep(0.,.22,h)),top,smoothstep(.22,.95,h)):hor*.9;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));gt.scale.setScalar(6e3),B.add(gt);let R=new Ee(new xr(1,96),new Ei({color:"#c4a684",roughness:.95}));R.rotation.x=-Math.PI/2,R.scale.setScalar(8e3),R.receiveShadow=!0,B.add(R),B.add(new la("#bcd3ef","#8a6c4c",.9));let Rt=new ua("#ffe7c9",2.4);Rt.castShadow=!0,Rt.shadow.mapSize.set(2048,2048),Rt.shadow.bias=-4e-4,Rt.shadow.normalBias=.02,B.add(Rt,Rt.target);let Ct=new sa({color:"#efebe4",roughness:.8,vertexColors:!0}),vt=new wi({color:"#2fb5a8",transparent:!0,opacity:.22,depthWrite:!1,depthTest:!1}),Bt=new Ps(new Fe,new Wi({color:"#0f6f67",transparent:!0,opacity:.9,depthTest:!1}));Bt.renderOrder=11;let Wt=new Fe,Pt=new Fe,E=new Fe,y=new Ee(E,Ct),G=new Ee(Pt,Ct),pt=new Ee(Pt,vt);y.castShadow=G.castShadow=!0,G.visible=pt.visible=!1,pt.renderOrder=10,pt.add(Bt),B.add(y,G,pt),new ResizeObserver(St).observe(U),St(),te(100,170);let kt=!1,Ht=!1,Nt=document.createElementNS("http://www.w3.org/2000/svg","svg");Nt.id="rulers",U.appendChild(Nt);let Qt=!0,ce=null,fe="",ne=0,We=new k,X=new k,xt=l,Kt=new wi({color:"#63d2c6",transparent:!0,opacity:.32,side:ni,depthWrite:!1}),qt=new Ee(new xr(1,64),Kt),xe=new Ee(new xr(1,64),Kt);for(let p of[qt,xe])p.rotation.x=-Math.PI/2,p.visible=!1,p.renderOrder=2,B.add(p);let en;(function p(){tt.update(),I.render(B,$),Tt(),requestAnimationFrame(p)})();let oe=null,Tn="",kn=null,on=null,Ci=0,cn={k:"",w:null};async function Zi(p){Rr(n("Netz wird verfeinert \u2026","Refining mesh \u2026")),await C();try{let S=It(v.raw,(v.zUp?1:0)+x.flip);Pt.dispose(),Pt=new Fe,Pt.setAttribute("position",new Je(S.pos,3)),Pt.setIndex(new Je(v.idx,1)),Pt.computeVertexNormals(),G.geometry=pt.geometry=Pt,Bt.geometry.dispose(),Bt.geometry=new na(Pt,25);let A=Vt(S.pos,v.idx,S.D/D[x.res],15e5);oe={pos:A.pos,idx:A.idx,par:A.par,nrm:Jt(A.pos,A.idx),H:S.H,D:S.D,R:S.R,id:Math.random()},kn=null,Tn="",ps.k="",Yi(oe);let N=Math.max(1,Math.round(S.H/2));x.zb=Math.min(x.zb,N),x.zt=Math.min(x.zt,N),p&&te(S.H,S.D),i("#drop").style.display="none",ye(),hn()}catch(S){console.error(S),ln(n("Das Netz konnte nicht aufbereitet werden.","The mesh could not be prepared."))}io()}let Un={k1:"",k2:"",lists:null,D:null},ps={k:"",sites:null},q={before:0,after:0},zt=!0,Xt=!1,ie=null;async function Sn(p){let S=(p.name.split(".").pop()||"").toLowerCase();if(!["stl","obj","3mf"].includes(S)){ln(n("Bitte eine STL-, OBJ- oder 3MF-Datei w\xE4hlen.","Please choose an STL, OBJ or 3MF file."));return}Rr(n("Datei wird gelesen \u2026","Reading file \u2026")),await C();try{let A,N=!0;if(S==="stl")A=new va().parse(await p.arrayBuffer()).attributes.position.array;else if(S==="obj")A=Ye(new Ma().parse(await p.text())),N=!1;else try{A=Ye(new wa().parse(await p.arrayBuffer()))}catch{throw new Error("3mf")}if(!A||A.length<9)throw new Error(S==="3mf"?"3mf":"leer");Rr(n("Netz wird vorbereitet \u2026","Preparing mesh \u2026")),await C();let O=mt(A);v={name:p.name.replace(/\.[^.]+$/,""),raw:O.pos,idx:O.idx,zUp:N},x.flip=0,kt=!1;let lt=ih();await Zi(!0),Rn(),Me(),vn(),lt&&ln(n("Gespeicherter Schutz f\xFCr diese Datei wiederhergestellt","Saved protection restored for this file"))}catch(A){console.error(A),io(),ln(A.message==="3mf"?n("Diese 3MF-Datei lie\xDF sich nicht lesen. Tipp: in Bambu Studio als STL exportieren.","This 3MF file could not be read. Tip: export it as STL from your slicer."):n("Die Datei konnte nicht gelesen werden.","The file could not be read."))}}async function ke(){Rr(n("Beispiel wird erstellt \u2026","Creating example \u2026")),await C();let p=new Xr(30,38,130,6,1).toNonIndexed(),S=mt(p.attributes.position.array);v={name:n("Beispiel-Prisma","Example-prism"),raw:S.pos,idx:S.idx,zUp:!1},x.flip=0,ih(),await Zi(!0),Object.values(x.fx).some(A=>A.on)||li(z[0],!0),Rn()}let re=(p,S)=>S.full&&+p>=S.max?n("voll","full"):S.u===" mm"?l(+p):(+p).toLocaleString(s(),{maximumFractionDigits:1})+(S.u?S.u==="%"?" %":S.u:""),Vn={tol:{l:"Toleranz",min:2,max:60,u:"\xB0"},trans:{l:"\xDCbergang",min:0,max:20,s:.5,u:" mm"},dia:{l:"\xD8 Bohrung",min:5,max:150,s:.5,u:" mm"},depth:{l:"Tiefe",min:2,max:260,s:1,u:" mm"}};i("#tiles").addEventListener("click",p=>{let S=p.target.closest(".tile");S&&(M=S.dataset.id,Me(),vn())}),i("#detail").addEventListener("input",p=>{let S=p.target;if(M==="protect"){if(x.prot.locked)return;if(S.id==="cylon"){x.prot.cyl=S.checked,cn.k="",Me(),be(),Rn();return}if(S.dataset.z){let O=S.dataset.z;x[O]=+S.value,i(`#detail [data-o="${O}"]`).textContent=re(x[O],{u:" mm"}),_n(),Xt=!0,be();return}if(S.dataset.pk){let O=S.dataset.pk;x.prot[O]=+S.value,i(`#detail [data-o="${O}"]`).textContent=re(x.prot[O],Vn[O]),O!=="tol"&&(Aa(),Xt=!0,be());return}return}if(S.id==="fxon"){x.fx[M].on=S.checked,i("#fxonl").textContent=S.checked?n("An","On"):n("Aus","Off"),Me(),be(),Rn();return}let A=S.dataset.k;if(!A)return;let N=T.find(O=>O.id===M).p.find(O=>O.k===A);x.fx[M][A]=+S.value,i(`#detail [data-o="${A}"]`).textContent=re(S.value,N),x.fx[M].on||(x.fx[M].on=!0,i("#fxon").checked=!0,i("#fxonl").textContent=n("An","On"),Me()),N.lazy||(Xt=!0,be())}),i("#detail").addEventListener("click",p=>{if(M==="protect"){if(p.target.closest("#lockbtn")){x.prot.locked=!x.prot.locked,x.prot.locked&&(Xn=!1,I.domElement.style.cursor=""),Ar(),Ve(),Me(),ln(x.prot.locked?n("Schutz gesperrt","Protection locked"):n("Schutz entsperrt","Protection unlocked"));return}if(x.prot.locked)return;if(p.target.closest("#wandbtn")){Xn=!Xn,Ve(),I.domElement.style.cursor=Xn?"crosshair":"",Xn&&ln(n("Zauberstab: Fl\xE4che im 3D-Bild anklicken","Magic wand: click a surface in the 3D view"));return}if(p.target.closest("#wandclr")){on=null,Ci++,cn.k="",Ar(),Ve(),Me(),be();return}let N=p.target.closest("[data-pf]");N&&(x.prot.from=+N.dataset.pf,cn.k="",Ve(),Aa(),be(),Rn(),Ar());return}let S=p.target.closest("[data-sk]");if(!S)return;let A=x.fx[M];A[S.dataset.sk]=+S.dataset.sv,A.on=!0,Me(),vn(),be(),Rn()}),i("#detail").addEventListener("change",p=>{(p.target.dataset.k||p.target.dataset.z||p.target.dataset.pk)&&(Xt=!1,M==="protect"&&(Me(),(p.target.dataset.z||p.target.dataset.pk!=="tol")&&Ar()),be(),Rn())}),i("#psel").addEventListener("change",p=>{let S=p.target.value;S!==""&&(li(z[+S]),Rn())}),i("#swatches").addEventListener("click",p=>{let S=p.target.closest("[data-c]");S&&(x.color=S.dataset.c,Ce(),hn(),Rn())}),i("#gloss").addEventListener("click",p=>{let S=p.target.closest("[data-g]");S&&(x.gloss=+S.dataset.g,Ce(),hn(),Rn())}),i("#res").addEventListener("click",async p=>{let S=p.target.closest("[data-r]");!S||+S.dataset.r===x.res||(x.res=+S.dataset.r,hn(),v&&await Zi(!1),Rn())}),i("#center").addEventListener("click",()=>{if(!ce){ln(n("Zuerst eine Datei laden.","Load a file first."));return}let{mn:p,mx:S}=ce,A=(p[0]+S[0])/2,N=(p[1]+S[1])/2,O=(p[2]+S[2])/2,lt=Math.hypot(S[0]-p[0],S[1]-p[1],S[2]-p[2]),_t=$.position.clone().sub(tt.target).normalize();tt.target.set(A,N,O),$.position.set(A,N,O).addScaledVector(_t,lt*1.7),$.near=lt/300,$.far=lt*200,$.updateProjectionMatrix(),fe=""}),i("#flip").addEventListener("click",async()=>{v&&(x.flip=(x.flip+1)%4,await Zi(!0),Rn())}),i("#save").addEventListener("click",()=>{try{localStorage.setItem("orgdef.saved",JSON.stringify({fx:x.fx,zb:x.zb,zt:x.zt,color:x.color,gloss:x.gloss})),ln(n("Einstellung gemerkt","Settings remembered"))}catch{ln(n("Merken ist in diesem Browser nicht m\xF6glich.","This browser cannot remember settings."))}}),i("#restore").addEventListener("click",()=>{let p=null;try{p=JSON.parse(localStorage.getItem("orgdef.saved"))}catch{}if(!p){ln(n("Noch nichts gemerkt.","Nothing remembered yet."));return}let S=F();for(let A in S)Object.assign(S[A],p.fx&&p.fx[A]);x.prot.locked&&(p.zb=x.zb,p.zt=x.zt),Object.assign(x,p,{fx:S}),Hn(),be(),Rn(),ln(n("Gemerkte Einstellung geladen","Remembered settings loaded"))}),i("#orig").addEventListener("click",()=>{kt=!kt,hn()}),i("#ghost").addEventListener("click",()=>{Ht=!Ht,hn()}),i("#rul").addEventListener("click",()=>{Qt=!Qt,hn()}),i("#autofix").addEventListener("change",p=>{zt=p.target.checked,be()}),i("#load").addEventListener("click",()=>i("#file").click());let Xn=!1,no=null,eh=new fa;I.domElement.addEventListener("pointerdown",p=>{no={x:p.clientX,y:p.clientY}}),I.domElement.addEventListener("pointerup",p=>{if(!Xn||!no||!_||kt||x.prot.locked||Math.hypot(p.clientX-no.x,p.clientY-no.y)>5)return;let S=I.domElement.getBoundingClientRect();eh.setFromCamera(new ge((p.clientX-S.left)/S.width*2-1,-(p.clientY-S.top)/S.height*2+1),$);let A=eh.intersectObject(y,!1)[0];if(!A){ln(n("Keine Fl\xE4che getroffen","No surface hit"));return}yf(_.par[A.faceIndex],p.shiftKey?1:p.altKey?-1:0)});let gs=new Ee(new Xr(1,1,1,48,1,!0),new wi({color:"#2fb5a8",transparent:!0,opacity:.28,side:ni,depthWrite:!1,depthTest:!1}));gs.renderOrder=12,gs.visible=!1,B.add(gs),i("#new").addEventListener("click",()=>{if(!v){sh();return}i("#newd").style.display="grid"}),i("#newno").addEventListener("click",()=>i("#newd").style.display="none"),i("#newyes").addEventListener("click",()=>{i("#newd").style.display="none",sh(),ln(n("Leeres Fenster \u2013 neue Datei laden oder hineinziehen.","Empty window \u2013 open a file or drop one in."))}),i("#pick").addEventListener("click",()=>i("#file").click()),i("#demo").addEventListener("click",ke),i("#file").addEventListener("change",p=>{let S=p.target.files[0];S&&Sn(S),p.target.value=""}),i("#rand").addEventListener("click",()=>{x.seed=Math.floor(Math.random()*1e9),J(),x.fx.bend.dir=Math.round(Math.random()*360),x.fx.lean.dir=Math.round(Math.random()*360),Object.values(x.fx).some(p=>p.on)||(Object.assign(x.fx.noise,{on:!0,amp:30}),M="noise"),Me(),vn(),be(),Rn()}),addEventListener("dragover",p=>{p.preventDefault(),document.body.classList.add("dragging")}),addEventListener("dragleave",p=>{p.relatedTarget||document.body.classList.remove("dragging")}),addEventListener("drop",p=>{p.preventDefault(),document.body.classList.remove("dragging");let S=p.dataTransfer.files[0];S&&Sn(S)});let Fs=[],Os=null;async function rh(){if(!Fs.length){ln(n("Nichts mehr r\xFCckg\xE4ngig zu machen.","Nothing left to undo."));return}let p=JSON.parse(Fs.pop()),S=p.res!==x.res||p.flip!==x.flip,A=p.seed!==x.seed;x.prot.locked&&(p.prot=x.prot,p.zb=x.zb,p.zt=x.zt),x=p,Os=JSON.stringify(x),A&&J(),Hn(),S&&v?await Zi(p.flip!==x.flip):be()}i("#undo").addEventListener("click",rh),addEventListener("keydown",p=>{(p.metaKey||p.ctrlKey)&&p.key.toLowerCase()==="z"&&!p.shiftKey&&p.target.tagName!=="INPUT"&&(p.preventDefault(),rh()),p.key==="Escape"&&(i("#expd").style.display="none",i("#newd").style.display="none")});let Tr;async function oh(){if(Tr!==void 0)return Tr;try{Tr=window.claude&&window.claude.use?await window.claude.use("downloads"):null}catch{Tr=null}return Tr}oh();async function wf(p,S){let A=await oh();if(A){try{await A.save({filename:p,data:new Blob([S])}),ln(n("Gespeichert: ","Saved: ")+p)}catch(O){ln(O&&O.code==="declined"?n("Speichern abgebrochen.","Save canceled."):n("Speichern hat nicht geklappt","Saving failed")+(O&&O.message?": "+O.message:"."))}return}let N=document.createElement("a");N.href=URL.createObjectURL(new Blob([S])),N.download=p,document.body.appendChild(N),N.click(),N.remove(),ln(n("Download gestartet: ","Download started: ")+p)}let zs=null,Cr=0,Bs=p=>a(p,1);async function ah(){let p=++Cr,S=i("#chk"),A=i("#chksum"),N=i("#ego");N.disabled=!0,zs=null,i("#escale").parentElement.style.display="none";let O=He=>{p===Cr&&(A.textContent=He)},lt=Wt.attributes.position.array.slice(),_t=_.idx,ht=[],dt=He=>{S.innerHTML=ht.join("")+(He||"")};dt($n("run",n("Pr\xFCfung l\xE4uft","Checking"),n("Geometrie wird untersucht \u2026","Analyzing geometry \u2026"))),O(n("Pr\xFCfe H\xFClle \u2026","Checking shell \u2026")),await C();let st=th(lt,_t),Ft=st.mx[0]-st.mn[0],wt=st.mx[2]-st.mn[2],Mt=st.mx[1]-st.mn[1],bt=Qc(_t),Q=at(lt).count;O(n("Pr\xFCfe Volumen und \xDCberschneidungen \u2026","Checking volume and intersections \u2026")),await C();let nt=await gf(lt,_t,.4,2e7,O);if(p!==Cr)return;O(n("Pr\xFCfe Wandst\xE4rken \u2026","Checking wall thickness \u2026")),await C();let ft=xf(nt),Lt=!bt.open&&!bt.nonman&&!nt.openCols,At=!nt.overlap&&Q<5&&!nt.inverted,Yt=ft.count<30;ht.push($n(Lt?"ok":"fix",n("Geschlossene H\xFClle","Closed shell"),Lt?n("Keine L\xF6cher, keine offenen Kanten.","No holes, no open edges."):n(`${bt.open+bt.nonman+nt.openCols} offene oder doppelte Kanten gefunden.`,`${bt.open+bt.nonman+nt.openCols} open or duplicate edges found.`))),ht.push($n(At?"ok":"fix",n("Keine \xDCberschneidungen","No self-intersections"),At?n("Die Oberfl\xE4che durchdringt sich nirgends.","The surface does not intersect itself anywhere."):n(`Die Oberfl\xE4che durchdringt sich${nt.overlap?` an ${h(nt.overlap*nt.v**3)}`:""}${Q>=5?` (${Q} Faltstellen)`:""}.`,`The surface intersects itself${nt.overlap?` in ${h(nt.overlap*nt.v**3)}`:""}${Q>=5?` (${Q} folds)`:""}.`))),ht.push($n(Yt?"ok":"fix",n("Wandst\xE4rke \u2265 ","Wall thickness \u2265 ")+l(.8),Yt?n("Keine zu d\xFCnnen Stellen.","No areas that are too thin."):n(`Stellen d\xFCnner als ca. ${l(nt.v*2)} gefunden (D\xFCse 0,4 mm).`,`Areas thinner than about ${l(nt.v*2)} found (0.4 mm nozzle).`)));let Dt={pos:lt,idx:_t},Ut=!1;if(!Lt||!At||!Yt){dt($n("run",n("Automatische Reparatur","Automatic repair"),n("Das Objekt wird als saubere, geschlossene H\xFClle neu aufgebaut \u2026","Rebuilding the object as a clean, closed shell \u2026")));let He=Pi(),Oe=null;if(He){let Le=[],Ge=lt;for(let un=0;un<_t.length;un+=3)if(He[_t[un]]===0&&He[_t[un+1]]===0&&He[_t[un+2]]===0)for(let _e=0;_e<3;_e++){let pn=3*_t[un+_e];Le.push(Ge[pn],Ge[pn+1],Ge[pn+2])}Le.length&&(Oe=new Float32Array(Le))}let Xe=await _f(nt,ft,O,x.zb>0?st.mn[1]:void 0,Oe);if(p!==Cr)return;let nn=Qc(Xe.idx);if(nn.open||nn.nonman||!Xe.idx.length){ht.push($n("bad",n("Reparatur fehlgeschlagen","Repair failed"),n("Die H\xFClle lie\xDF sich nicht schlie\xDFen. Es wird keine Datei erstellt. Bitte St\xE4rke der Effekte verringern.","The shell could not be closed. No file will be created. Please reduce the effect strength."))),dt(),O(n("Nicht druckbar \u2013 keine Datei.","Not printable \u2013 no file."));return}if(x.prot.cyl&&oe){let Le=x.prot.dia/2,[Ge,un]=Ri(),_e=Xe.pos,pn=Xe.snapFlag;for(let Ie=0,sn=0;Ie<_e.length;Ie+=3,sn++){if(pn[sn])continue;let qe=_e[Ie+1];if(qe>Ge&&qe<un){let ue=Math.hypot(_e[Ie],_e[Ie+2]);ue<Le&&ue>1e-6&&(_e[Ie]*=Le/ue,_e[Ie+2]*=Le/ue)}}}Dt=Xe,Ut=!0,ht.push($n("ok",n("Repariert","Repaired"),n(`Neue geschlossene H\xFClle ohne \xDCberschneidungen, d\xFCnne Stellen verst\xE4rkt (Aufl\xF6sung ${l(nt.v)}, ${(Xe.idx.length/3).toLocaleString(s())} Dreiecke).`,`New closed shell without intersections, thin areas reinforced (resolution ${l(nt.v)}, ${(Xe.idx.length/3).toLocaleString(s())} triangles).`)))}{let He=Pi();if(He){let Oe=He.reduce((Xe,nn)=>Xe+(nn===0?1:0),0);ht.push($n("ok",n("Gesch\xFCtzte Bereiche","Protected areas"),n(`${Oe.toLocaleString(s())} Punkte exakt unver\xE4ndert${Ut&&Dt.snapped!==void 0?` (nach Reparatur ${Dt.snapped.toLocaleString(s())} Punkte auf die Originalfl\xE4che zur\xFCckgesetzt)`:""}.`,`${Oe.toLocaleString(s())} points exactly unchanged${Ut&&Dt.snapped!==void 0?` (after repair ${Dt.snapped.toLocaleString(s())} points restored to the original surface)`:""}.`)))}if(x.prot.cyl&&oe){let Oe=x.prot.dia/2-.05,[Xe,nn]=Ri(),Le=Dt.pos,Ge=Dt.snapFlag,un=0;for(let _e=0,pn=0;_e<Le.length;_e+=3,pn++){let Ie=Le[_e+1];Ie>Xe+.3&&Ie<nn-.3&&Le[_e]*Le[_e]+Le[_e+2]*Le[_e+2]<Oe*Oe&&(Ut?!(Ge&&Ge[pn]):He&&He[pn]>0)&&un++}if(un){ht.push($n("bad",n("Bohrung frei","Bore clear"),n(`In die Bohrung \xD8 ${l(x.prot.dia)} ragen ${un} Punkte hinein. Es wird keine Datei erstellt.`,`${un} points reach into the \xD8 ${l(x.prot.dia)} bore. No file will be created.`))),dt(),O(n("Bohrung nicht frei \u2013 keine Datei.","Bore not clear \u2013 no file.")),A.className="badt";return}ht.push($n("ok",n("Bohrung frei","Bore clear"),n(`\xD8 ${l(x.prot.dia)}, ${l(x.prot.depth)} tief ${x.prot.from===0?"von oben":"von unten"} \u2013 frei.`,`\xD8 ${l(x.prot.dia)}, ${l(x.prot.depth)} deep ${x.prot.from===0?"from the top":"from the bottom"} \u2013 clear.`)))}}let Et=Ut?th(Dt.pos,Dt.idx):st,Ot=Et.mx[0]-Et.mn[0],se=Et.mx[2]-Et.mn[2],jt=Et.mx[1]-Et.mn[1],Gt=m(),ee=Math.max(Gt.x,Gt.y),pe=Math.min(Gt.x,Gt.y),Re=Math.max(Ot,se)<=ee&&Math.min(Ot,se)<=pe&&jt<=Gt.z,he=Re?1:Math.min(ee/Math.max(Ot,se),pe/Math.min(Ot,se),Gt.z/jt)*.98,Ae=`${l(Gt.x)} \xD7 ${l(Gt.y)} \xD7 ${l(Gt.z)}`;ht.push($n(Re?"ok":"fix",n("Passt auf die Druckplatte","Fits the build plate"),Re?`${l(Ot)} \xD7 ${l(se)} \xD7 ${l(jt)} \u2013 ${Gt.n}: ${Ae}.`:n(`${l(Ot)} \xD7 ${l(se)} \xD7 ${l(jt)} ist zu gro\xDF f\xFCr ${Gt.n} (${Ae}).`,`${l(Ot)} \xD7 ${l(se)} \xD7 ${l(jt)} is too large for ${Gt.n} (${Ae}).`)));let me=Et.total?Et.over/Et.total*100:0;ht.push($n(me>8?"info":"ok",n("\xDCberh\xE4nge","Overhangs"),me>.5?n(`${Bs(me)} % der Oberfl\xE4che h\xE4ngen steiler als 45\xB0 \xFCber \u2013 dort braucht es St\xFCtzen.`,`${Bs(me)} % of the surface overhangs more than 45\xB0 \u2013 supports needed there.`):n("Kaum \xDCberh\xE4nge, St\xFCtzen kaum n\xF6tig.","Hardly any overhangs, few supports needed."))),ht.push($n(Et.foot<30?"info":"ok",n("Standfl\xE4che","Base contact"),Et.foot<30?n(`Nur ${c(Et.foot)} flache Auflage \u2013 Rand (Brim) oder St\xFCtzen empfohlen.`,`Only ${c(Et.foot)} of flat contact \u2013 a brim or supports are recommended.`):n(`${c(Et.foot)} flache Auflage.`,`${c(Et.foot)} of flat contact.`))),dt(),zs={mesh:Dt,sc:he},Re||(i("#escale").parentElement.style.display="flex",i("#escale").checked=!0,i("#escalel").textContent=n(`Auf Druckplatte verkleinern (${Bs(he*100)} %)`,`Scale down to fit the build plate (${Bs(he*100)} %)`));let we=()=>{let He=Re||i("#escale").checked;N.disabled=!He,A.textContent=He?Re?Ut?n("Druckbar nach automatischer Reparatur.","Printable after automatic repair."):n("Druckbar \u2013 alle Pr\xFCfungen bestanden.","Printable \u2013 all checks passed."):n(`Druckbar \u2013 wird auf ${Bs(he*100)} % verkleinert.`,`Printable \u2013 will be scaled to ${Bs(he*100)} %.`):n("Zu gro\xDF \u2013 ohne Verkleinern wird keine Datei erstellt.","Too large \u2013 no file will be created without scaling down."),A.className=He?"okt":"badt"};i("#escale").onchange=we,we()}i("#exp").addEventListener("click",()=>{if(!_){ln(n("Zuerst eine Datei laden.","Load a file first."));return}i("#ename").value=(v.name||n("objekt","object"))+n("_organisch","_organic"),i("#expd").style.display="grid",i("#chksum").className="",ah()}),i("#ecancel").addEventListener("click",()=>{Cr++,i("#expd").style.display="none"}),i("#ego").addEventListener("click",async()=>{if(!zs)return;let p=i("#estl").checked,S=i("#e3mf").checked;if(!p&&!S){ln(n("Bitte mindestens ein Format w\xE4hlen.","Please choose at least one format."));return}let A=(i("#ename").value.trim()||"objekt_organisch").replace(/[^\p{L}\p{N} ._-]/gu,"_"),N=i("#escale").parentElement.style.display!=="none"&&i("#escale").checked?zs.sc:1;i("#expd").style.display="none",Rr(n("Dateien werden erstellt \u2026","Creating files \u2026")),await C();try{let O=Mf(zs.mesh.pos,N),lt=zs.mesh.idx,_t={};p&&(_t[A+".stl"]=[bf(O,lt),{level:6}]),S&&(_t[A+".3mf"]=[Sf(O,lt),{level:0}]);let ht=Jc(_t);io(),await wf(A+".zip",ht)}catch(O){console.error(O),io(),ln(n("Export fehlgeschlagen.","Export failed."))}});let lh,so={"3D-Dateien organisch verformen":"Shape 3D files organically",Effekte:"Effects",Vorlage:"Preset",Ansicht:"View",Farbe:"Color",Oberfl\u00E4che:"Finish",Matt:"Matte",Gl\u00E4nzend:"Glossy","Feinheit des Netzes":"Mesh resolution",Grob:"Coarse",Mittel:"Medium",Fein:"Fine","Sehr fein":"Very fine",Falten:"Folds","Falten automatisch gl\xE4tten":"Smooth folds automatically",Ma\u00DFe:"Dimensions",Drucker:"Printer",Einheit:"Units","Ansicht & Lage":"View & orientation","Objekt zentrieren":"Center object","Kippen 90\xB0":"Rotate 90\xB0",Einstellungen:"Settings",Merken:"Remember","Gemerkte laden":"Load remembered",Neu:"New",Zur\u00FCck:"Undo",Original:"Original",Geist:"Ghost","Datei laden":"Open file",Zufall:"Random",Exportieren:"Export","3D-Datei hier hineinziehen":"Drop a 3D file here","STL, OBJ oder 3MF. Die Datei bleibt auf deinem Rechner, es wird nichts hochgeladen.":"STL, OBJ or 3MF. The file stays on your computer \u2013 nothing is uploaded.","Datei w\xE4hlen":"Choose file","Beispiel laden":"Load example","Moment \u2026":"One moment \u2026","Druckpr\xFCfung & Export":"Print check & export","Auf Druckplatte verkleinern":"Scale down to fit the build plate",Dateiname:"File name","3MF (f\xFCr Bambu Studio)":"3MF (for Bambu Studio and other slicers)",Abbrechen:"Cancel",Speichern:"Save","Neu anfangen?":"Start over?","Das aktuelle Objekt und alle Effekte werden entfernt. Nicht exportierte \xC4nderungen gehen verloren.":"The current object and all effects will be removed. Unexported changes will be lost.","Leeres Fenster":"Empty window","Neues, leeres Fenster":"New, empty window","R\xFCckg\xE4ngig (\u2318Z)":"Undo (\u2318Z)","Original zeigen":"Show original","Lineal ein/aus":"Rulers on/off","Original als Geisterbild":"Show original as ghost",Breite:"Width",Tiefe:"Depth",H\u00F6he:"Height"},ch={rul:"Rulers"};i("#prsel").addEventListener("change",p=>{f.id=p.target.value,uh(),ro()});for(let p of["x","y","z"])i("#pr"+p).addEventListener("change",S=>{let A=+S.target.value;A>=20&&A<=2e3?(f[p]=A,uh()):S.target.value=f[p]});i("#unit").addEventListener("click",p=>{let S=p.target.closest("[data-u]");if(S){e=S.dataset.u;try{localStorage.setItem("orgdef.unit",e)}catch{}ro(),vn(),Ne(),fe=""}}),i("#lang").addEventListener("click",p=>{let S=p.target.closest("[data-lang]");if(!(!S||S.dataset.lang===t)){t=S.dataset.lang;try{localStorage.setItem("orgdef.lang",t)}catch{}for(let A of[hh,ji,ro,Hn,Ne])try{A()}catch(N){console.error(N)}fe="",be(),i("#expd").style.display==="grid"&&_&&ah()}}),u.some(p=>p.id===f.id)||(f.id="x2d"),hh(),ro(),J(),ji(),Hn(),Rn()}})();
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

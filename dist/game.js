(()=>{var fp=0,td=1,pp=2;var xr=1,mp=2,ga=3,Zn=0,Si=1,Pe=2,vr=0,xa=1,bi=2,ed=3,id=4,Kn=5;var yr=100,gp=101,xp=102,vp=103,yp=104,_p=200,Bn=201,Mp=202,Sp=203,nd=204,kn=205,bp=206,wp=207,Ep=208,Tp=209,Ap=210,Rp=211,Cp=212,Pp=213,Ip=214,Gl=0,Wl=1,ql=2,na=3,Xl=4,Yl=5,$l=6,Zl=7,sd=0,Lp=1,Dp=2,Jn=0,rd=1,ad=2,od=3,ld=4,cd=5,hd=6,ud=7;var dd=300,fs=301,Vs=302,Lo=303,Do=304,sa=1e3,qn=1001,Kl=1002,Re=1003,bc=1004;var fd=1005;var je=1006,Np=1007;var ps=1008;var Zi=1009,pd=1010,md=1011,va=1012,wc=1013,Vi=1014,Gi=1015,ln=1016,Ec=1017,Tc=1018,_r=1020,gd=35902,xd=35899,vd=1021,yd=1022,cn=1023,Xn=1026,jn=1027,Ac=1028,Rc=1029,Gs=1030,Cc=1031;var Pc=1033,No=33776,Fo=33777,Uo=33778,Oo=33779,Ic=35840,Lc=35841,Dc=35842,Nc=35843,Fc=36196,Uc=37492,Oc=37496,Bc=37488,kc=37489,Bo=37490,zc=37491,Hc=37808,Vc=37809,Gc=37810,Wc=37811,qc=37812,Xc=37813,Yc=37814,$c=37815,Zc=37816,Kc=37817,Jc=37818,jc=37819,Qc=37820,th=37821,eh=36492,ih=36494,nh=36495,sh=36283,rh=36284,ko=36285,ah=36286;var eo=2300,Jl=2301,Hl=2302,Gu=2303,Wu=2400,qu=2401,Xu=2402;var Fp=3200;var oh=0,Up=1,ms="",zi="srgb",io="srgb-linear",no="linear",Ae="srgb";var Vl=7680;var Op=519,Bp=512,kp=513,zp=514,zo=515,Hp=516,Vp=517,_d=518,Md=519,Gp=35044,Qn=35048;var Ho="300 es",mn=2e3,ra=2001;function Lg(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Dg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dg.Float16Array=Float16Array);function Ng(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function so(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wp(){let s=so("canvas");return s.style.display="block",s}var Df={},aa=null;function Sd(...s){let t="THREE."+s.shift();aa?aa("log",t,...s):console.log(t,...s)}function qp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Zt(...s){s=qp(s);let t="THREE."+s.shift();if(aa)aa("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Xt(...s){s=qp(s);let t="THREE."+s.shift();if(aa)aa("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function gn(...s){let t=s.join(" ");t in Df||(Df[t]=!0,Zt(...s))}function Xp(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Yp={[Gl]:Gl,[ql]:$l,[Xl]:Xl,[na]:Yl,[Wl]:Wl,[$l]:ql,[Zl]:Zl,[Yl]:na},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gu=Math.PI/180,jl=180/Math.PI;function ya(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ii[s&255]+Ii[s>>8&255]+Ii[s>>16&255]+Ii[s>>24&255]+"-"+Ii[t&255]+Ii[t>>8&255]+"-"+Ii[t>>16&15|64]+Ii[t>>24&255]+"-"+Ii[e&63|128]+Ii[e>>8&255]+"-"+Ii[e>>16&255]+Ii[e>>24&255]+Ii[i&255]+Ii[i>>8&255]+Ii[i>>16&255]+Ii[i>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function Fg(s,t){return(s%t+t)%t}function xu(s,t,e){return(1-e)*s+e*t}function lh(s){return Math.pow(2,Math.floor(Math.log2(s)))}function bd(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ug(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=bd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Og(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=bd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*y;p<0&&(u=-u,f=-f,m=-m,y=-y,p=-p);let x=1-o;if(p<.9995){let _=Math.acos(p),S=Math.sin(_);x=Math.sin(x*_)/S,o=Math.sin(o*_)/S,l=l*x+u*o,c=c*x+f*o,h=h*x+m*o,d=d*x+y*o}else{l=l*x+u*o,c=c*x+f*o,h=h*x+m*o,d=d*x+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vu.copy(this).projectOnVector(t),this.sub(vu)}reflect(t){return this.sub(vu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vu=new w,Nf=new Ce,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],y=n[0],p=n[3],x=n[6],_=n[1],S=n[4],M=n[7],R=n[2],E=n[5],v=n[8];return r[0]=a*y+o*_+l*R,r[3]=a*p+o*S+l*E,r[6]=a*x+o*M+l*v,r[1]=c*y+h*_+d*R,r[4]=c*p+h*S+d*E,r[7]=c*x+h*M+d*v,r[2]=u*y+f*_+m*R,r[5]=u*p+f*S+m*E,r[8]=u*x+f*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(n*c-h*i)*y,t[2]=(o*i-n*a)*y,t[3]=u*y,t[4]=(h*e-n*l)*y,t[5]=(n*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yu.makeScale(t,e)),this}rotate(t){return gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yu.makeRotation(-t)),this}translate(t,e){return gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yu=new Yt,Ff=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){let s={enabled:!0,workingColorSpace:io,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(n.r=hs(n.r),n.g=hs(n.g),n.b=hs(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(n.r=ia(n.r),n.g=ia(n.g),n.b=ia(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ms?no:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[io]:{primaries:t,whitePoint:i,transfer:no,toXYZ:Ff,fromXYZ:Uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:zi},outputColorSpaceConfig:{drawingBufferColorSpace:zi}},[zi]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:Ff,fromXYZ:Uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:zi}}}),s}var pe=Bg();function hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ia(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Vr,Ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vr===void 0&&(Vr=so("canvas")),Vr.width=t.width,Vr.height=t.height;let n=Vr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hs(e[i]/255)*255):e[i]=hs(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kg=0,oa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ya(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(_u(n[a].image)):r.push(_u(n[a]))}else r=_u(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function _u(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ql.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var zg=0,Mu=new w,Hi=class s extends Yn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=qn,n=qn,r=je,a=ps,o=cn,l=Zi,c=s.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=ya(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mu).x}get height(){return this.source.getSize(Mu).y}get depth(){return this.source.getSize(Mu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hi.DEFAULT_IMAGE=null;Hi.DEFAULT_MAPPING=dd;Hi.DEFAULT_ANISOTROPY=1;var Se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],y=l[2],p=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,R=(x+1)/2,E=(h+u)/4,v=(d+y)/4,b=(m+p)/4;return S>M&&S>R?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=E/i,r=v/i):M>R?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=E/n,r=b/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=v/r,n=b/r),this.set(i,n,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends Yn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Hi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new oa(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends tc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ro=class extends Hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends Hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ut=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,m,y,p)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,m,y,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=m,x[11]=y,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),a=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,y=c*d;e[0]=u+y*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,y=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hg,t,Vg)}lookAt(t,e,i){let n=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Ps.crossVectors(i,nn),Ps.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Ps.crossVectors(i,nn)),Ps.normalize(),fl.crossVectors(nn,Ps),n[0]=Ps.x,n[4]=fl.x,n[8]=nn.x,n[1]=Ps.y,n[5]=fl.y,n[9]=nn.y,n[2]=Ps.z,n[6]=fl.z,n[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],y=i[6],p=i[10],x=i[14],_=i[3],S=i[7],M=i[11],R=i[15],E=n[0],v=n[4],b=n[8],L=n[12],C=n[1],I=n[5],O=n[9],N=n[13],B=n[2],k=n[6],Y=n[10],z=n[14],j=n[3],X=n[7],et=n[11],gt=n[15];return r[0]=a*E+o*C+l*B+c*j,r[4]=a*v+o*I+l*k+c*X,r[8]=a*b+o*O+l*Y+c*et,r[12]=a*L+o*N+l*z+c*gt,r[1]=h*E+d*C+u*B+f*j,r[5]=h*v+d*I+u*k+f*X,r[9]=h*b+d*O+u*Y+f*et,r[13]=h*L+d*N+u*z+f*gt,r[2]=m*E+y*C+p*B+x*j,r[6]=m*v+y*I+p*k+x*X,r[10]=m*b+y*O+p*Y+x*et,r[14]=m*L+y*N+p*z+x*gt,r[3]=_*E+S*C+M*B+R*j,r[7]=_*v+S*I+M*k+R*X,r[11]=_*b+S*O+M*Y+R*et,r[15]=_*L+S*N+M*z+R*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],y=t[7],p=t[11],x=t[15],_=l*f-c*u,S=o*f-c*d,M=o*u-l*d,R=a*f-c*h,E=a*u-l*h,v=a*d-o*h;return e*(y*_-p*S+x*M)-i*(m*_-p*R+x*E)+n*(m*S-y*R+x*v)-r*(m*M-y*E+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],y=t[13],p=t[14],x=t[15],_=e*o-i*a,S=e*l-n*a,M=e*c-r*a,R=i*l-n*o,E=i*c-r*o,v=n*c-r*l,b=h*y-d*m,L=h*p-u*m,C=h*x-f*m,I=d*p-u*y,O=d*x-f*y,N=u*x-f*p,B=_*N-S*O+M*I+R*C-E*L+v*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return t[0]=(o*N-l*O+c*I)*k,t[1]=(n*O-i*N-r*I)*k,t[2]=(y*v-p*E+x*R)*k,t[3]=(u*E-d*v-f*R)*k,t[4]=(l*C-a*N-c*L)*k,t[5]=(e*N-n*C+r*L)*k,t[6]=(p*M-m*v-x*S)*k,t[7]=(h*v-u*M+f*S)*k,t[8]=(a*O-o*C+c*b)*k,t[9]=(i*C-e*O-r*b)*k,t[10]=(m*E-y*M+x*_)*k,t[11]=(d*M-h*E-f*_)*k,t[12]=(o*L-a*I-l*b)*k,t[13]=(e*I-i*L+n*b)*k,t[14]=(y*S-m*R-p*_)*k,t[15]=(h*R-d*S+u*_)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,y=a*h,p=a*d,x=o*d,_=l*c,S=l*h,M=l*d,R=i.x,E=i.y,v=i.z;return n[0]=(1-(y+x))*R,n[1]=(f+M)*R,n[2]=(m-S)*R,n[3]=0,n[4]=(f-M)*E,n[5]=(1-(u+x))*E,n[6]=(p+_)*E,n[7]=0,n[8]=(m+S)*v,n[9]=(p-_)*v,n[10]=(1-(u+y))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Gr.set(n[0],n[1],n[2]).length(),o=Gr.set(n[4],n[5],n[6]).length(),l=Gr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/o,d=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=mn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===mn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ra)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=mn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===mn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===ra)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gr=new w,Pn=new Ut,Hg=new w(0,0,0),Vg=new w(1,1,1),Ps=new w,fl=new w,nn=new w,Of=new Ut,Bf=new Ce,Mi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Of,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gg=0,kf=new w,Wr=new Ce,rs=new Ut,pl=new w,Xa=new w,Wg=new w,qg=new Ce,zf=new w(1,0,0),Hf=new w(0,1,0),Vf=new w(0,0,1),Gf={type:"added"},Xg={type:"removed"},qr={type:"childadded",child:null},Su={type:"childremoved",child:null},bu=!0,wu=!0,Xi=class s extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new w,e=new Mi,i=new Ce,n=new w(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Yt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=bu,this.matrixWorldAutoUpdate=wu,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(Hf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return kf.copy(t).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(Hf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pl.copy(t):pl.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Xa,pl,this.up):rs.lookAt(pl,Xa,this.up),this.quaternion.setFromRotationMatrix(rs),n&&(rs.extractRotation(n.matrixWorld),Wr.setFromRotationMatrix(rs),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gf),qr.child=t,this.dispatchEvent(qr),qr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xg),Su.child=t,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gf),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,t,Wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,qg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu=t}};Xi.DEFAULT_UP=new w(0,1,0);var Xe=class extends Xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),x=this._getHandJoint(c,y);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Eu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var lt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=pe.workingColorSpace){if(t=Fg(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Eu(a,r,t+1/3),this.g=Eu(a,r,t),this.b=Eu(a,r,t-1/3)}return pe.colorSpaceToWorking(this,n),this}setStyle(t,e=zi){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zi){let i=$p[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=ia(t.r),this.g=ia(t.g),this.b=ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zi){return pe.workingToColorSpace(Li.copy(this),t),Math.round(ae(Li.r*255,0,255))*65536+Math.round(ae(Li.g*255,0,255))*256+Math.round(ae(Li.b*255,0,255))}getHexString(t=zi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Li.copy(this),e);let i=Li.r,n=Li.g,r=Li.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Li.copy(this),e),t.r=Li.r,t.g=Li.g,t.b=Li.b,t}getStyle(t=zi){pe.workingToColorSpace(Li.copy(this),t);let e=Li.r,i=Li.g,n=Li.b;return t!==zi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(ar),In.s===0&&(In.h=ar.h),ar.s===0&&(ar.h=In.h);let i=xu(In.h,ar.h,e),n=xu(In.s,ar.s,e),r=xu(In.l,ar.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Li=new lt;lt.NAMES=$p;var oo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new lt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xn=class extends Xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new w,as=new w,Tu=new w,os=new w,Xr=new w,Yr=new w,Wf=new w,Au=new w,Ru=new w,Cu=new w,Pu=new Se,Iu=new Se,Lu=new Se,lo=class s{constructor(t=new w,e=new w,i=new w){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ln.subVectors(t,e),n.cross(Ln);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ln.subVectors(n,e),as.subVectors(i,e),Tu.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(as),l=Ln.dot(Tu),c=as.dot(as),h=as.dot(Tu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(a,os.y),l.addScaledVector(o,os.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Pu.setScalar(0),Iu.setScalar(0),Lu.setScalar(0),Pu.fromBufferAttribute(t,e),Iu.fromBufferAttribute(t,i),Lu.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Pu,r.x),a.addScaledVector(Iu,r.y),a.addScaledVector(Lu,r.z),a}static isFrontFacing(t,e,i,n){return Ln.subVectors(i,e),as.subVectors(t,e),Ln.cross(as).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Ln.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Xr.subVectors(n,i),Yr.subVectors(r,i),Au.subVectors(t,i);let l=Xr.dot(Au),c=Yr.dot(Au);if(l<=0&&c<=0)return e.copy(i);Ru.subVectors(t,n);let h=Xr.dot(Ru),d=Yr.dot(Ru);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Xr,a);Cu.subVectors(t,r);let f=Xr.dot(Cu),m=Yr.dot(Cu);if(m>=0&&f<=m)return e.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Yr,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Wf.subVectors(r,n),o=(d-h)/(d-h+(f-m)),e.copy(n).addScaledVector(Wf,o);let x=1/(p+y+u);return a=y*x,o=u*x,e.copy(i).addScaledVector(Xr,a).addScaledVector(Yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ml.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ml.copy(i.boundingBox)),ml.applyMatrix4(t.matrixWorld),this.union(ml)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ya),gl.subVectors(this.max,Ya),$r.subVectors(t.a,Ya),Zr.subVectors(t.b,Ya),Kr.subVectors(t.c,Ya),!Du($g,$r,Zr,Kr,gl)))return!1;Is.subVectors(Zr,$r),Ls.subVectors(Kr,Zr),or.subVectors($r,Kr);let e=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-or.z,or.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,or.z,0,-or.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-or.y,or.x,0];return Du(e,$r,Zr,Kr,gl)?(xl.crossVectors(Is,Ls),e=[xl.x,xl.y,xl.z],Du(e,$r,Zr,Kr,gl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new w,new w,new w,new w,new w,new w,new w,new w],Dn=new w,ml=new $n,$r=new w,Zr=new w,Kr=new w,Is=new w,Ls=new w,or=new w,Ya=new w,gl=new w,xl=new w,lr=new w,$g=[1,0,0,0,1,0,0,0,1];function Du(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){lr.fromArray(s,r);let o=n.x*Math.abs(lr.x)+n.y*Math.abs(lr.y)+n.z*Math.abs(lr.z),l=t.dot(lr),c=e.dot(lr),h=i.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ri=new w,vl=new nt,Zg=0,ai=class extends Yn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gp,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=t!==void 0?bd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vl.fromBufferAttribute(this,e),vl.applyMatrix3(t),this.setXY(e,vl.x,vl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix3(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ug(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Og(t,this.array)}};var co=class extends ai{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ho=class extends ai{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pt=class extends ai{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kg=new $n,$a=new w,Nu=new w,Fn=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kg.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$a.subVectors(t,this.center);let e=$a.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector($a,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($a.copy(t.center).add(Nu)),this.expandByPoint($a.copy(t.center).sub(Nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jg=0,pn=new Ut,Fu=new Xi,Jr=new w,sn=new $n,Za=new $n,Gn=new w,yl=new w,_l=new w,ye=class s extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lg(t)?ho:co)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return Fu.lookAt(t),Fu.updateMatrix(),this.applyMatrix4(Fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(yl.addVectors(this.boundingBox.min,sn.min),_l.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(yl),this.boundingBox.expandByPoint(_l)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){let i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(yl.addVectors(sn.min,Za.min),_l.addVectors(sn.max,Za.max),sn.expandByPoint(yl),sn.expandByPoint(_l)):(sn.expandByPoint(Za.min),sn.expandByPoint(Za.max))}sn.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Gn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gn.fromBufferAttribute(o,c),l&&(Jr.fromBufferAttribute(t,c),Gn.add(Jr)),n=Math.max(n,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ai(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new w,l[L]=new w;let h=new w,d=new w,u=new w,f=new nt,m=new nt,y=new nt,p=new w,x=new w;function _(L,C,I){c[L]=c[C]=c[I]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,I),f.fromBufferAttribute(r,L),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,I),d.sub(h),u.sub(h),m.sub(f),y.sub(f);let O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(O),x.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(O),o[L].add(p),o[C].add(p),o[I].add(p),l[L].add(x),l[C].add(x),l[I].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,C=S.length;L<C;++L){let I=S[L],O=I.start,N=I.count;for(let B=O,k=Math.min(t.count,O+N);B<k;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new w,R=new w,E=new w,v=new w;function b(L){E.fromBufferAttribute(n,L),v.copy(E);let C=o[L];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),R.crossVectors(v,C);let O=R.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,O)}for(let L=0,C=i.count;L<C;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ai(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new w,r=new w,a=new w,o=new w,l=new w,c=new w,h=new w,d=new w;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let x=0;x<h;x++)u[m++]=c[f++]}return new ai(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uu=new w,jg=new w,Qg=new Yt,Nn=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Uu.subVectors(i,e).cross(jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Uu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qg.getNormalMatrix(t),n=this.coplanarPoint(Uu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tx=0,Ns=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=ya(),this.name="",this.type="Material",this.blending=xa,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=kn,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vl,this.stencilZFail=Vl,this.stencilZPass=Vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Nn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cs=new w,Ou=new w,Ml=new w,Sl=new w,ic=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ou.copy(t).add(e).multiplyScalar(.5),Ml.copy(e).sub(t).normalize(),Sl.copy(this.origin).sub(Ou);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ml),o=Sl.dot(this.direction),l=-Sl.dot(Ml),c=Sl.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ou).addScaledVector(Ml,u),f}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);let i=cs.dot(this.direction),n=cs.dot(cs)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,y=e.y-a.y,p=e.z-a.z,x=i.x-a.x,_=i.y-a.y,S=i.z-a.z,M=Math.abs(l),R=Math.abs(c),E=Math.abs(h),v,b,L,C,I,O,N,B,k,Y,z,j;if(M>=R&&M>=E?(L=l,O=d,k=m,j=x,l>=0?(v=c,b=h,C=u,I=f,N=y,B=p,Y=_,z=S):(v=h,b=c,C=f,I=u,N=p,B=y,Y=S,z=_)):R>=E?(L=c,O=u,k=y,j=_,c>=0?(v=h,b=l,C=f,I=d,N=p,B=m,Y=S,z=x):(v=l,b=h,C=d,I=f,N=m,B=p,Y=x,z=S)):(L=h,O=f,k=p,j=S,h>=0?(v=l,b=c,C=d,I=u,N=m,B=y,Y=x,z=_):(v=c,b=l,C=u,I=d,N=y,B=m,Y=_,z=x)),L===0)return null;let X=v/L,et=b/L,gt=1/L,Rt=C-X*O,Qt=I-et*O,Z=N-X*k,St=B-et*k,Lt=Y-X*j,Ht=z-et*j,bt=Lt*St-Ht*Z,Vt=Rt*Ht-Qt*Lt,Be=Z*Qt-St*Rt;if(n){if(bt<0||Vt<0||Be<0)return null}else if((bt<0||Vt<0||Be<0)&&(bt>0||Vt>0||Be>0))return null;let Wt=bt+Vt+Be;if(Wt===0)return null;let oe=gt*(bt*O+Vt*k+Be*j);return(Wt>0?oe<0:oe>0)?null:this.at(oe/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qf=new Ut,cr=new ic,bl=new Fn,Xf=new w,wl=new w,El=new w,Tl=new w,Yf=new w,$f=new w,Zf=new w,Al=new nt,Rl=new nt,Cl=new nt,Bu=new Se,Pl=new Se,Kf=new w,Il=new w,mt=class extends Xi{constructor(t=new ye,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Pl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Bu.fromBufferAttribute(a[c],e),o?Pl.addScaledVector(Bu,d):Pl.addScaledVector(Bu.sub(i),d))}i.add(Pl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(bl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(bl,Xf)===null||cr.origin.distanceToSquared(Xf)>(t.far-t.near)**2))&&(qf.copy(r).invert(),cr.copy(t.ray).applyMatrix4(qf),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let p=u[m],x=a[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,R=S;M<R;M+=3){let E=o.getX(M),v=o.getX(M+1),b=o.getX(M+2);n=Ll(this,x,t,i,c,h,d,E,v,b),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=m,x=y;p<x;p+=3){let _=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);n=Ll(this,a,t,i,c,h,d,_,S,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let p=u[m],x=a[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,R=S;M<R;M+=3){let E=M,v=M+1,b=M+2;n=Ll(this,x,t,i,c,h,d,E,v,b),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,x=y;p<x;p+=3){let _=p,S=p+1,M=p+2;n=Ll(this,a,t,i,c,h,d,_,S,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function ex(s,t,e,i,n,r,a,o){let l;if(t.side===Si?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Zn,o),l===null)return null;Il.copy(o),Il.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Il);return c<e.near||c>e.far?null:{distance:c,point:Il.clone(),object:s}}function Ll(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,wl),s.getVertexAttribute("position",l,El),s.getVertexAttribute("position",c,Tl);let h=ex(s,t,e,i,wl,El,Tl,Kf);if(h){let d=new w;lo.getBarycoord(Kf,wl,El,Tl,d),n&&(s.getVertexAttribute("uv",o,Al),s.getVertexAttribute("uv",l,Rl),s.getVertexAttribute("uv",c,Cl),h.uv=new nt().addScaledVector(Al,d.x).addScaledVector(Rl,d.y).addScaledVector(Cl,d.z)),r&&(s.getVertexAttribute("uv1",o,Al),s.getVertexAttribute("uv1",l,Rl),s.getVertexAttribute("uv1",c,Cl),h.uv1=new nt().addScaledVector(Al,d.x).addScaledVector(Rl,d.y).addScaledVector(Cl,d.z)),a&&(s.getVertexAttribute("normal",o,Yf),s.getVertexAttribute("normal",l,$f),s.getVertexAttribute("normal",c,Zf),h.normal=new w().addScaledVector(Yf,d.x).addScaledVector($f,d.y).addScaledVector(Zf,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new w,materialIndex:0};lo.getNormal(wl,El,Tl,u.normal),h.face=u,h.barycoord=d}return h}var dr=class extends Hi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Re,h=Re,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class extends ai{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new Ut,Jf=new Ut,Dl=[],jf=new $n,ix=new Ut,Ka=new mt,Ja=new Fn,ui=class extends mt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ye(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ix)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),jf.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),Ja.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Ja)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(i),t.ray.intersectsSphere(Ja)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,jr),Jf.multiplyMatrices(i,jr),Ka.matrixWorld=Jf,Ka.raycast(t,Dl);for(let a=0,o=Dl.length;a<o;a++){let l=Dl[a];l.instanceId=r,l.object=this,e.push(l)}Dl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ye(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(n*this.count),n,this.count,Ac,Gi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hr=new Fn,nx=new nt(.5,.5),Nl=new w,Fs=class{constructor(t=new Nn,e=new Nn,i=new Nn,n=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mn,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],y=r[9],p=r[10],x=r[11],_=r[12],S=r[13],M=r[14],R=r[15];if(n[0].setComponents(c-a,f-h,x-m,R-_).normalize(),n[1].setComponents(c+a,f+h,x+m,R+_).normalize(),n[2].setComponents(c+o,f+d,x+y,R+S).normalize(),n[3].setComponents(c-o,f-d,x-y,R-S).normalize(),i)n[4].setComponents(l,u,p,M).normalize(),n[5].setComponents(c-l,f-u,x-p,R-M).normalize();else if(n[4].setComponents(c-l,f-u,x-p,R-M).normalize(),e===mn)n[5].setComponents(c+l,f+u,x+p,R+M).normalize();else if(e===ra)n[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=nx.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Nl.x=n.normal.x>0?t.max.x:t.min.x,Nl.y=n.normal.y>0?t.max.y:t.min.y,Nl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new Ut,nc=class s{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Fs),i[n].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Fs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var uo=class extends Hi{constructor(t=[],e=fs,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ca=class extends Hi{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rn=class extends Hi{constructor(t,e,i=Vi,n,r,a,o=Re,l=Re,c,h=Xn,d=1){if(h!==Xn&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fo=class extends rn{constructor(t,e=Vi,i=fs,n,r,a=Re,o=Re,l,c=Xn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},po=class extends Hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Us=class s extends ye{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2));function m(y,p,x,_,S,M,R,E,v,b,L){let C=M/v,I=R/b,O=M/2,N=R/2,B=E/2,k=v+1,Y=b+1,z=0,j=0,X=new w;for(let et=0;et<Y;et++){let gt=et*I-N;for(let Rt=0;Rt<k;Rt++){let Qt=Rt*C-O;X[y]=Qt*_,X[p]=gt*S,X[x]=B,c.push(X.x,X.y,X.z),X[y]=0,X[p]=0,X[x]=E>0?1:-1,h.push(X.x,X.y,X.z),d.push(Rt/v),d.push(1-et/b),z+=1}}for(let et=0;et<b;et++)for(let gt=0;gt<v;gt++){let Rt=u+gt+k*et,Qt=u+gt+k*(et+1),Z=u+(gt+1)+k*(et+1),St=u+(gt+1)+k*et;l.push(Rt,Qt,St),l.push(Qt,Z,St),j+=6}o.addGroup(f,j,L),f+=j,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yi=class s extends ye{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,y=[],p=i/2,x=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(f,2));function _(){let M=new w,R=new w,E=0,v=(e-t)/i;for(let b=0;b<=r;b++){let L=[],C=b/r,I=C*(e-t)+t;for(let O=0;O<=n;O++){let N=O/n,B=N*l+o,k=Math.sin(B),Y=Math.cos(B);R.x=I*k,R.y=-C*i+p,R.z=I*Y,d.push(R.x,R.y,R.z),M.set(k,v,Y).normalize(),u.push(M.x,M.y,M.z),f.push(N,1-C),L.push(m++)}y.push(L)}for(let b=0;b<n;b++)for(let L=0;L<r;L++){let C=y[L][b],I=y[L+1][b],O=y[L+1][b+1],N=y[L][b+1];(t>0||L!==0)&&(h.push(C,I,N),E+=3),(e>0||L!==r-1)&&(h.push(I,O,N),E+=3)}c.addGroup(x,E,0),x+=E}function S(M){let R=m,E=new nt,v=new w,b=0,L=M===!0?t:e,C=M===!0?1:-1;for(let O=1;O<=n;O++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),m++;let I=m;for(let O=0;O<=n;O++){let B=O/n*l+o,k=Math.cos(B),Y=Math.sin(B);v.x=L*Y,v.y=p*C,v.z=L*k,d.push(v.x,v.y,v.z),u.push(0,C,0),E.x=k*.5+.5,E.y=Y*.5*C+.5,f.push(E.x,E.y),m++}for(let O=0;O<n;O++){let N=R+O,B=I+O;M===!0?h.push(B,B+1,N):h.push(B+1,B,N),b+=3}c.addGroup(x,b,M===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class s extends Yi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class s extends ye{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new w,M=new w,R=new w;for(let E=0;E<e.length;E+=3)f(e[E+0],S),f(e[E+1],M),f(e[E+2],R),l(S,M,R,_)}function l(_,S,M,R){let E=R+1,v=[];for(let b=0;b<=E;b++){v[b]=[];let L=_.clone().lerp(M,b/E),C=S.clone().lerp(M,b/E),I=E-b;for(let O=0;O<=I;O++)O===0&&b===E?v[b][O]=L:v[b][O]=L.clone().lerp(C,O/I)}for(let b=0;b<E;b++)for(let L=0;L<2*(E-b)-1;L++){let C=Math.floor(L/2);L%2===0?(u(v[b][C+1]),u(v[b+1][C]),u(v[b][C])):(u(v[b][C+1]),u(v[b+1][C+1]),u(v[b+1][C]))}}function c(_){let S=new w;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(_),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let _=new w;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let M=p(_)/2/Math.PI+.5,R=x(_)/Math.PI+.5;a.push(M,1-R)}m(),d()}function d(){for(let _=0;_<a.length;_+=6){let S=a[_+0],M=a[_+2],R=a[_+4],E=Math.max(S,M,R),v=Math.min(S,M,R);E>.9&&v<.1&&(S<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,S){let M=_*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function m(){let _=new w,S=new w,M=new w,R=new w,E=new nt,v=new nt,b=new nt;for(let L=0,C=0;L<r.length;L+=9,C+=6){_.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),E.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),R.copy(_).add(S).add(M).divideScalar(3);let I=p(R);y(E,C+0,_,I),y(v,C+2,S,I),y(b,C+4,M,I)}}function y(_,S,M,R){R<0&&_.x===1&&(a[S]=_.x-1),M.x===0&&M.z===0&&(a[S]=R/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],u=i[n+1]-h,f=(a-h)/u;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new nt:new w);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new w,n=[],r=[],a=[],o=new w,l=new Ut;for(let f=0;f<=t;f++){let m=f/t;n[f]=this.getTangentAt(m,new w)}r[0]=new w,a[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ae(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ua=class extends an{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sc=class extends ua{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wd(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,n(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var tp=new w,ep=new w,ku=new wd,zu=new wd,Hu=new wd,Os=class extends an{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new w){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(ep.subVectors(n[0],n[1]).add(n[0]),c=ep);let d=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(tp.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=tp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),ku.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,y,p),zu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,y,p),Hu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),zu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Hu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(ku.calc(l),zu.calc(l),Hu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new w().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ip(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function sx(s,t){let e=1-s;return e*e*t}function rx(s,t){return 2*(1-s)*s*t}function ax(s,t){return s*s*t}function Qa(s,t,e,i){return sx(s,t)+rx(s,e)+ax(s,i)}function ox(s,t){let e=1-s;return e*e*e*t}function lx(s,t){let e=1-s;return 3*e*e*s*t}function cx(s,t){return 3*(1-s)*s*s*t}function hx(s,t){return s*s*s*t}function to(s,t,e,i,n){return ox(s,t)+lx(s,e)+cx(s,i)+hx(s,n)}var mo=class extends an{constructor(t=new nt,e=new nt,i=new nt,n=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new nt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(to(t,n.x,r.x,a.x,o.x),to(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rc=class extends an{constructor(t=new w,e=new w,i=new w,n=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new w){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(to(t,n.x,r.x,a.x,o.x),to(t,n.y,r.y,a.y,o.y),to(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends an{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends an{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends an{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Qa(t,n.x,r.x,a.x),Qa(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends an{constructor(t=new w,e=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new w){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Qa(t,n.x,r.x,a.x),Qa(t,n.y,r.y,a.y),Qa(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(ip(o,l.x,c.x,h.x,d.x),ip(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new nt().fromArray(n))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:Os,CubicBezierCurve:mo,CubicBezierCurve3:rc,EllipseCurve:ua,LineCurve:go,LineCurve3:ac,QuadraticBezierCurve:xo,QuadraticBezierCurve3:vo,SplineCurve:yo}),lc=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new oc[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},_o=class extends lc{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new go(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new xo(this.currentPoint.clone(),new nt(t,e),new nt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new mo(this.currentPoint.clone(),new nt(t,e),new nt(i,n),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new yo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new ua(t,e,i,n,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},da=class extends _o{constructor(t){super(t),this.uuid=ya(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new _o().fromJSON(n))}return this}};function ux(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Zp(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=gx(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let u=e;u<n;u+=e){let f=s[u],m=s[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Mo(r,a,e,o,l,c,0),a}function Zp(s,t,e,i,n){let r;if(n===Ax(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=np(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=np(a/i|0,s[a],s[a+1],r);return r&&fa(r,r.next)&&(bo(r),r=r.next),r}function fr(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(fa(e,e.next)||qe(e.prev,e,e.next)===0)){if(bo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Mo(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Mx(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?fx(s,i,n,r):dx(s)){t.push(l.i,s.i,c.i),bo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=px(fr(s),t),Mo(s,t,e,i,n,r,2)):a===2&&mx(s,t,e,i,n,r):Mo(fr(s),t,e,i,n,r,1);break}}}function dx(s){let t=s.prev,e=s,i=s.next;if(qe(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),d=Math.min(o,l,c),u=Math.max(n,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&ja(n,o,r,l,a,c,m.x,m.y)&&qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fx(s,t,e,i){let n=s.prev,r=s,a=s.next;if(qe(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),y=Math.max(o,l,c),p=Math.max(h,d,u),x=Yu(f,m,t,e,i),_=Yu(y,p,t,e,i),S=s.prevZ,M=s.nextZ;for(;S&&S.z>=x&&M&&M.z<=_;){if(S.x>=f&&S.x<=y&&S.y>=m&&S.y<=p&&S!==n&&S!==a&&ja(o,h,l,d,c,u,S.x,S.y)&&qe(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=y&&M.y>=m&&M.y<=p&&M!==n&&M!==a&&ja(o,h,l,d,c,u,M.x,M.y)&&qe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=f&&S.x<=y&&S.y>=m&&S.y<=p&&S!==n&&S!==a&&ja(o,h,l,d,c,u,S.x,S.y)&&qe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=p&&M!==n&&M!==a&&ja(o,h,l,d,c,u,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function px(s,t){let e=s;do{let i=e.prev,n=e.next.next;!fa(i,n)&&Jp(i,e,e.next,n)&&So(i,n)&&So(n,i)&&(t.push(i.i,e.i,n.i),bo(e),bo(e.next),e=s=n),e=e.next}while(e!==s);return fr(e)}function mx(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wx(a,o)){let l=jp(a,o);a=fr(a,a.next),l=fr(l,l.next),Mo(a,t,e,i,n,r,0),Mo(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function gx(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=Zp(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(bx(c))}n.sort(xx);for(let r=0;r<n.length;r++)e=vx(n[r],e);return e}function xx(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function vx(s,t){let e=yx(s,t);if(!e)return t;let i=jp(e,s);return fr(i,i.next),fr(e,e.next)}function yx(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(fa(s,e))return e;do{if(fa(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let d=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Kp(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let d=Math.abs(n-e.y)/(i-e.x);So(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&_x(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function _x(s,t){return qe(s.prev,s,t.prev)<0&&qe(t.next,s,s.next)<0}function Mx(s,t,e,i){let n=s;do n.z===0&&(n.z=Yu(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Sx(n)}function Sx(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Yu(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function bx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Kp(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function ja(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Kp(s,t,e,i,n,r,a,o)}function wx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ex(s,t)&&(So(s,t)&&So(t,s)&&Tx(s,t)&&(qe(s.prev,s,t.prev)||qe(s,t.prev,t))||fa(s,t)&&qe(s.prev,s,s.next)>0&&qe(t.prev,t,t.next)>0)}function qe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function fa(s,t){return s.x===t.x&&s.y===t.y}function Jp(s,t,e,i){let n=Ul(qe(s,t,e)),r=Ul(qe(s,t,i)),a=Ul(qe(e,i,s)),o=Ul(qe(e,i,t));return!!(n!==r&&a!==o||n===0&&Fl(s,e,t)||r===0&&Fl(s,i,t)||a===0&&Fl(e,s,i)||o===0&&Fl(e,t,i))}function Fl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ul(s){return s>0?1:s<0?-1:0}function Ex(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Jp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function So(s,t){return qe(s.prev,s,s.next)<0?qe(s,t,s.next)>=0&&qe(s,s.prev,t)>=0:qe(s,t,s.prev)<0||qe(s,s.next,t)<0}function Tx(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function jp(s,t){let e=$u(s.i,s.x,s.y),i=$u(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function np(s,t,e,i){let n=$u(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function bo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function $u(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ax(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Zu=class{static triangulate(t,e,i=2){return ux(t,e,i)}},ur=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];sp(t),rp(i,t);let a=t.length;e.forEach(sp);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,rp(i,e[l]);let o=Zu.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function sp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function rp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var wo=class s extends ye{constructor(t=new da([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Pt(n,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Rx,S,M=!1,R,E,v,b;if(x){S=x.getSpacedPoints(h),M=!0,u=!1;let tt=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(h,tt),E=new w,v=new w,b=new w}u||(p=0,f=0,m=0,y=0);let L=o.extractPoints(c),C=L.shape,I=L.holes;!ur.isClockWise(C)&&(C=C.reverse());for(let tt=0,ft=I.length;tt<ft;tt++){let ht=I[tt];ur.isClockWise(ht)&&(I[tt]=ht.reverse())}function N(tt){let ht=10000000000000001e-36,It=tt[0];for(let _t=1;_t<=tt.length;_t++){let ee=_t%tt.length,kt=tt[ee],le=kt.x-It.x,de=kt.y-It.y,be=le*le+de*de,U=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(It.x),Math.abs(It.y)),ni=ht*U*U;if(be<=ni){tt.splice(ee,1),_t--;continue}It=kt}}N(C),I.forEach(N);let B=I.length,k=C;for(let tt=0;tt<B;tt++){let ft=I[tt];C=C.concat(ft)}function Y(tt,ft,ht){return ft||Xt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ft,ht)}let z=C.length;function j(tt,ft,ht){let It,_t,ee,kt=tt.x-ft.x,le=tt.y-ft.y,de=ht.x-tt.x,be=ht.y-tt.y,U=kt*kt+le*le,ni=kt*be-le*de;if(Math.abs(ni)>Number.EPSILON){let ce=Math.sqrt(U),Ne=Math.sqrt(de*de+be*be),ut=ft.x-le/ce,Ke=ft.y+kt/ce,qt=ht.x-be/Ne,jt=ht.y+de/Ne,P=((qt-ut)*be-(jt-Ke)*de)/(kt*be-le*de);It=ut+kt*P-tt.x,_t=Ke+le*P-tt.y;let T=It*It+_t*_t;if(T<=2)return new nt(It,_t);ee=Math.sqrt(T/2)}else{let ce=!1;kt>Number.EPSILON?de>Number.EPSILON&&(ce=!0):kt<-Number.EPSILON?de<-Number.EPSILON&&(ce=!0):Math.sign(le)===Math.sign(be)&&(ce=!0),ce?(It=-le,_t=kt,ee=Math.sqrt(U)):(It=kt,_t=le,ee=Math.sqrt(U/2))}return new nt(It/ee,_t/ee)}let X=[];for(let tt=0,ft=k.length,ht=ft-1,It=tt+1;tt<ft;tt++,ht++,It++)ht===ft&&(ht=0),It===ft&&(It=0),X[tt]=j(k[tt],k[ht],k[It]);let et=[],gt,Rt=X.concat();for(let tt=0,ft=B;tt<ft;tt++){let ht=I[tt];gt=[];for(let It=0,_t=ht.length,ee=_t-1,kt=It+1;It<_t;It++,ee++,kt++)ee===_t&&(ee=0),kt===_t&&(kt=0),gt[It]=j(ht[It],ht[ee],ht[kt]);et.push(gt),Rt=Rt.concat(gt)}let Qt;if(p===0)Qt=ur.triangulateShape(k,I);else{let tt=[],ft=[];for(let ht=0;ht<p;ht++){let It=ht/p,_t=f*Math.cos(It*Math.PI/2),ee=m*Math.sin(It*Math.PI/2)+y;for(let kt=0,le=k.length;kt<le;kt++){let de=Y(k[kt],X[kt],ee);Vt(de.x,de.y,-_t),It===0&&tt.push(de)}for(let kt=0,le=B;kt<le;kt++){let de=I[kt];gt=et[kt];let be=[];for(let U=0,ni=de.length;U<ni;U++){let ce=Y(de[U],gt[U],ee);Vt(ce.x,ce.y,-_t),It===0&&be.push(ce)}It===0&&ft.push(be)}}Qt=ur.triangulateShape(tt,ft)}let Z=Qt.length,St=m+y;for(let tt=0;tt<z;tt++){let ft=u?Y(C[tt],Rt[tt],St):C[tt];M?(v.copy(R.normals[0]).multiplyScalar(ft.x),E.copy(R.binormals[0]).multiplyScalar(ft.y),b.copy(S[0]).add(v).add(E),Vt(b.x,b.y,b.z)):Vt(ft.x,ft.y,0)}for(let tt=1;tt<=h;tt++)for(let ft=0;ft<z;ft++){let ht=u?Y(C[ft],Rt[ft],St):C[ft];M?(v.copy(R.normals[tt]).multiplyScalar(ht.x),E.copy(R.binormals[tt]).multiplyScalar(ht.y),b.copy(S[tt]).add(v).add(E),Vt(b.x,b.y,b.z)):Vt(ht.x,ht.y,d/h*tt)}for(let tt=p-1;tt>=0;tt--){let ft=tt/p,ht=f*Math.cos(ft*Math.PI/2),It=m*Math.sin(ft*Math.PI/2)+y;for(let _t=0,ee=k.length;_t<ee;_t++){let kt=Y(k[_t],X[_t],It);Vt(kt.x,kt.y,d+ht)}for(let _t=0,ee=I.length;_t<ee;_t++){let kt=I[_t];gt=et[_t];for(let le=0,de=kt.length;le<de;le++){let be=Y(kt[le],gt[le],It);M?Vt(be.x,be.y+S[h-1].y,S[h-1].x+ht):Vt(be.x,be.y,d+ht)}}}Lt(),Ht();function Lt(){let tt=n.length/3;if(u){let ft=0,ht=z*ft;for(let It=0;It<Z;It++){let _t=Qt[It];Be(_t[2]+ht,_t[1]+ht,_t[0]+ht)}ft=h+p*2,ht=z*ft;for(let It=0;It<Z;It++){let _t=Qt[It];Be(_t[0]+ht,_t[1]+ht,_t[2]+ht)}}else{for(let ft=0;ft<Z;ft++){let ht=Qt[ft];Be(ht[2],ht[1],ht[0])}for(let ft=0;ft<Z;ft++){let ht=Qt[ft];Be(ht[0]+z*h,ht[1]+z*h,ht[2]+z*h)}}i.addGroup(tt,n.length/3-tt,0)}function Ht(){let tt=n.length/3,ft=0;bt(k,ft),ft+=k.length;for(let ht=0,It=I.length;ht<It;ht++){let _t=I[ht];bt(_t,ft),ft+=_t.length}i.addGroup(tt,n.length/3-tt,1)}function bt(tt,ft){let ht=tt.length;for(;--ht>=0;){let It=ht,_t=ht-1;_t<0&&(_t=tt.length-1);for(let ee=0,kt=h+p*2;ee<kt;ee++){let le=z*ee,de=z*(ee+1),be=ft+It+le,U=ft+_t+le,ni=ft+_t+de,ce=ft+It+de;Wt(be,U,ni,ce)}}}function Vt(tt,ft,ht){l.push(tt),l.push(ft),l.push(ht)}function Be(tt,ft,ht){oe(tt),oe(ft),oe(ht);let It=n.length/3,_t=_.generateTopUV(i,n,It-3,It-2,It-1);ve(_t[0]),ve(_t[1]),ve(_t[2])}function Wt(tt,ft,ht,It){oe(tt),oe(ft),oe(It),oe(ft),oe(ht),oe(It);let _t=n.length/3,ee=_.generateSideWallUV(i,n,_t-6,_t-3,_t-2,_t-1);ve(ee[0]),ve(ee[1]),ve(ee[3]),ve(ee[1]),ve(ee[2]),ve(ee[3])}function oe(tt){n.push(l[tt*3+0]),n.push(l[tt*3+1]),n.push(l[tt*3+2])}function ve(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Cx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new oc[n.type]().fromJSON(n)),new s(i,t.options)}},Rx={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[n*3],f=t[n*3+1],m=t[n*3+2],y=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-d),new nt(u,1-m),new nt(y,1-x)]:[new nt(o,1-l),new nt(h,1-d),new nt(f,1-m),new nt(p,1-x)]}};function Cx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var us=class s extends ha{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Eo=class s extends ye{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ae(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new w,u=new nt,f=new w,m=new w,y=new w,p=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,f.x=x*1,f.y=-p,f.z=x*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,f.x=x*1,f.y=-p,f.z=x*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(m)}for(let _=0;_<=e;_++){let S=i+_*h*n,M=Math.sin(S),R=Math.cos(S);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*M,d.y=t[E].y,d.z=t[E].x*R,a.push(d.x,d.y,d.z),u.x=_/e,u.y=E/(t.length-1),o.push(u.x,u.y);let v=l[3*E+0]*M,b=l[3*E+1],L=l[3*E+0]*R;c.push(v,b,L)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let M=S+_*t.length,R=M,E=M+t.length,v=M+t.length+1,b=M+1;r.push(R,E,b),r.push(v,b,E)}this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("uv",new Pt(o,2)),this.setAttribute("normal",new Pt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},To=class s extends ha{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Un=class s extends ye{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],y=[],p=[];for(let x=0;x<h;x++){let _=x*u-a;for(let S=0;S<c;S++){let M=S*d-r;m.push(M,-_,0),y.push(0,0,1),p.push(S/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let S=_+c*x,M=_+c*(x+1),R=_+1+c*(x+1),E=_+1+c*x;f.push(S,M,E),f.push(M,R,E)}this.setIndex(f),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(y,3)),this.setAttribute("uv",new Pt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Di=class s extends ye{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new w,u=new w,f=[],m=[],y=[],p=[];for(let x=0;x<=i;x++){let _=[],S=x/i,M=a+S*o,R=t*Math.cos(M),E=Math.sqrt(t*t-R*R),v=0;x===0&&a===0?v=.5/e:x===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let L=b/e,C=n+L*r;d.x=-E*Math.cos(C),d.y=R,d.z=E*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(L+v,1-S),_.push(c++)}h.push(_)}for(let x=0;x<i;x++)for(let _=0;_<e;_++){let S=h[x][_+1],M=h[x][_],R=h[x+1][_],E=h[x+1][_+1];(x!==0||a>0)&&f.push(S,M,E),(x!==i-1||l<Math.PI)&&f.push(M,R,E)}this.setIndex(f),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(y,3)),this.setAttribute("uv",new Pt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ao=class s extends ha{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},yn=class s extends ye{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new w,f=new w,m=new w;for(let y=0;y<=i;y++){let p=a+y/i*o;for(let x=0;x<=n;x++){let _=x/n*r;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(x/n),d.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=n;p++){let x=(n+1)*y+p-1,_=(n+1)*(y-1)+p-1,S=(n+1)*(y-1)+p,M=(n+1)*y+p;l.push(x,_,M),l.push(_,S,M)}this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ro=class s extends ye{constructor(t=new vo(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new w,l=new w,c=new nt,h=new w,d=[],u=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(f,2));function y(){for(let S=0;S<e;S++)p(S);p(r===!1?e:0),_(),x()}function p(S){h=t.getPointAt(S/e,h);let M=a.normals[S],R=a.binormals[S];for(let E=0;E<=n;E++){let v=E/n*Math.PI*2,b=Math.sin(v),L=-Math.cos(v);l.x=L*M.x+b*R.x,l.y=L*M.y+b*R.y,l.z=L*M.z+b*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let S=1;S<=e;S++)for(let M=1;M<=n;M++){let R=(n+1)*(S-1)+(M-1),E=(n+1)*S+(M-1),v=(n+1)*S+M,b=(n+1)*(S-1)+M;m.push(R,E,b),m.push(E,v,b)}}function _(){for(let S=0;S<=e;S++)for(let M=0;M<=n;M++)c.x=S/e,c.y=M/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new oc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Mr(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(ap(n))n.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(ap(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ni(s){let t={};for(let e=0;e<s.length;e++){let i=Mr(s[e]);for(let n in i)t[n]=i[n]}return t}function ap(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Px(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ed(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Qp={clone:Mr,merge:Ni},Ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,se=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ix,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=Px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new lt().setHex(n.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new w().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Se().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cc=class extends se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends Ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends _n{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var hc=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ol(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Bs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Bs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case qu:r=t,o=2*e-i;break;case Xu:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qu:a=t,l=2*i-e;break;case Xu:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),y=m*m,p=y*m,x=-u*p+2*u*y-u*m,_=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*m+1,S=(-1-f)*p+(1.5+f)*y+.5*m,M=f*p-f*y;for(let R=0;R!==o;++R)r[R]=x*a[h+R]+_*a[c+R]+S*a[l+R]+M*a[d+R];return r}},fc=class extends Bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},pc=class extends Bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},mc=class extends Bs{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(n-e),y=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let y=a[c+m],p=a[l+m],x=f*u+m*2,_=d[x],S=d[x+1],M=t*u+m*2,R=h[M],E=h[M+1],v=Nx(i,e,_,R,n);r[m]=t0(v,y,S,E,p)}return r}};function t0(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Dx(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Nx(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=t0(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Dx(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var on=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ol(t.settings)&&(i.settings={inTangents:Qr(t.settings.inTangents,Array),outTangents:Qr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new mc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case Hl:e=this.InterpolantFactoryMethodSmooth;break;case Gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Hl;case this.InterpolantFactoryMethodBezier:return Gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ol(this.settings)&&(op(this.settings.inTangents,t),op(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ol(this.settings)&&(lp(this.settings.inTangents,t),lp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Ng(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Hl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let y=e[d+m];if(y!==e[u+m]||y!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ol(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function op(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function lp(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Jl;var ks=class extends on{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=eo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends on{constructor(t,e,i,n){super(t,e,i,n)}};gc.prototype.ValueTypeName="color";var xc=class extends on{constructor(t,e,i,n){super(t,e,i,n)}};xc.prototype.ValueTypeName="number";var vc=class extends Bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ce.slerpFlat(r,0,a,c-o,a,c,l);return r}},Po=class extends on{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends on{constructor(t,e,i){super(t,e,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=eo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends on{constructor(t,e,i,n){super(t,e,i,n)}};yc.prototype.ValueTypeName="vector";var _c=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},e0=new _c,Mc=class{constructor(t){this.manager=t!==void 0?t:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends Xi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},pr=class extends pa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vu=new Ut,cp=new w,hp=new w,Io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Zi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(cp),hp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Vu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Vu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===ra||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bl=new w,kl=new Ce,Wn=new w,ds=class extends Xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bl,kl,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,kl,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Bl,kl,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,kl,Wn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Ds=new w,up=new nt,dp=new nt,vi=class extends ds{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jl*2*Math.atan(Math.tan(gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,up,dp),e.subVectors(dp,up)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gu*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ku=class extends Io{constructor(){super(new vi(90,1,.5,500)),this.isPointLightShadow=!0}},Hs=class extends pa{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},mr=class extends ds{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ju=class extends Io{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xi.DEFAULT_UP),this.updateMatrix(),this.target=new Xi,this.shadow=new Ju}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var On=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ta=-90,ea=1,ma=class extends Xi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new vi(ta,ea,t,e);n.layers=this.layers,this.add(n);let r=new vi(ta,ea,t,e);r.layers=this.layers,this.add(r);let a=new vi(ta,ea,t,e);a.layers=this.layers,this.add(a);let o=new vi(ta,ea,t,e);o.layers=this.layers,this.add(o);let l=new vi(ta,ea,t,e);l.layers=this.layers,this.add(l);let c=new vi(ta,ea,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Sc=class extends vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Td="\\[\\]\\.:\\/",Fx=new RegExp("["+Td+"]","g"),Ad="[^"+Td+"]",Ux="[^"+Td.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",Ad),Bx=/(WCOD+)?/.source.replace("WCOD",Ux),kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ad),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ad),Hx=new RegExp("^"+Ox+Bx+kx+zx+"$"),Vx=["material","materials","bones","map"],zl=["__proto__","constructor","prototype"],ju=class{constructor(t,e,i){let n=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(t){let e=Hx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Vx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(zl.includes(i)||zl.includes(e.objectIndex)||zl.includes(n)||zl.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=ju;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NS=new Float32Array(1);var Qu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Rd(s,t,e,i){let n=Gx(i);switch(e){case vd:return s*t;case Ac:return s*t/n.components*n.byteLength;case Rc:return s*t/n.components*n.byteLength;case Gs:return s*t*2/n.components*n.byteLength;case Cc:return s*t*2/n.components*n.byteLength;case yd:return s*t*3/n.components*n.byteLength;case cn:return s*t*4/n.components*n.byteLength;case Pc:return s*t*4/n.components*n.byteLength;case No:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Nc:return Math.max(s,16)*Math.max(t,8)/4;case Ic:case Dc:return Math.max(s,8)*Math.max(t,8)/2;case Fc:case Uc:case Bc:case kc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Oc:case Bo:case zc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case eh:case ih:case nh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case sh:case rh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ko:case ah:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gx(s){switch(s){case Zi:case pd:return{byteLength:1,components:1};case va:case md:case ln:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case Vi:case wc:case Gi:return{byteLength:4,components:1};case gd:case xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function b0(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function qx(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let m=1;m<u.length;m++){let y=u[f],p=u[m];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,y=u.length;m<y;m++){let p=u[m];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yx=`#ifdef USE_ALPHAHASH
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
#endif`,$x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tv=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,av=`#ifdef USE_BUMPMAP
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
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mv=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,gv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ov=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Gv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Wv=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ey=`#if defined( USE_POINTS_UV )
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
#endif`,iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ry=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`#ifdef USE_MORPHTARGETS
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
#endif`,ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,py=`#ifdef USE_NORMALMAP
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
#endif`,my=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,My=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,by=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Py=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,By=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ky=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xy=`uniform sampler2D t2D;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,jy=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qy=`#define DISTANCE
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
}`,t1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,c1=`#define MATCAP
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
}`,h1=`#define MATCAP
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
}`,u1=`#define NORMAL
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
}`,d1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f1=`#define PHONG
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
}`,p1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,m1=`#define STANDARD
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
}`,g1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,x1=`#define TOON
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
}`,v1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,y1=`uniform float size;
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
}`,_1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,S1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,b1=`uniform float rotation;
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
}`,w1=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Xx,alphahash_pars_fragment:Yx,alphamap_fragment:$x,alphamap_pars_fragment:Zx,alphatest_fragment:Kx,alphatest_pars_fragment:Jx,aomap_fragment:jx,aomap_pars_fragment:Qx,batching_pars_vertex:tv,batching_vertex:ev,begin_vertex:iv,beginnormal_vertex:nv,bsdfs:sv,iridescence_fragment:rv,bumpmap_pars_fragment:av,clipping_planes_fragment:ov,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:cv,clipping_planes_vertex:hv,color_fragment:uv,color_pars_fragment:dv,color_pars_vertex:fv,color_vertex:pv,common:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:xv,displacementmap_vertex:vv,emissivemap_fragment:yv,emissivemap_pars_fragment:_v,colorspace_fragment:Mv,colorspace_pars_fragment:Sv,envmap_fragment:bv,envmap_common_pars_fragment:wv,envmap_pars_fragment:Ev,envmap_pars_vertex:Tv,envmap_physical_pars_fragment:Ov,envmap_vertex:Av,fog_vertex:Rv,fog_pars_vertex:Cv,fog_fragment:Pv,fog_pars_fragment:Iv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Dv,lights_lambert_fragment:Nv,lights_lambert_pars_fragment:Fv,lights_pars_begin:Uv,lights_toon_fragment:Bv,lights_toon_pars_fragment:kv,lights_phong_fragment:zv,lights_phong_pars_fragment:Hv,lights_physical_fragment:Vv,lights_physical_pars_fragment:Gv,lights_fragment_begin:Wv,lights_fragment_maps:qv,lights_fragment_end:Xv,lightprobes_pars_fragment:Yv,logdepthbuf_fragment:$v,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:Kv,logdepthbuf_vertex:Jv,map_fragment:jv,map_pars_fragment:Qv,map_particle_fragment:ty,map_particle_pars_fragment:ey,metalnessmap_fragment:iy,metalnessmap_pars_fragment:ny,morphinstance_vertex:sy,morphcolor_vertex:ry,morphnormal_vertex:ay,morphtarget_pars_vertex:oy,morphtarget_vertex:ly,normal_fragment_begin:cy,normal_fragment_maps:hy,normal_pars_fragment:uy,normal_pars_vertex:dy,normal_vertex:fy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:my,clearcoat_normal_fragment_maps:gy,clearcoat_pars_fragment:xy,iridescence_pars_fragment:vy,opaque_fragment:yy,packing:_y,premultiplied_alpha_fragment:My,project_vertex:Sy,dithering_fragment:by,dithering_pars_fragment:wy,roughnessmap_fragment:Ey,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ay,shadowmap_pars_vertex:Ry,shadowmap_vertex:Cy,shadowmask_pars_fragment:Py,skinbase_vertex:Iy,skinning_pars_vertex:Ly,skinning_vertex:Dy,skinnormal_vertex:Ny,specularmap_fragment:Fy,specularmap_pars_fragment:Uy,tonemapping_fragment:Oy,tonemapping_pars_fragment:By,transmission_fragment:ky,transmission_pars_fragment:zy,uv_pars_fragment:Hy,uv_pars_vertex:Vy,uv_vertex:Gy,worldpos_vertex:Wy,background_vert:qy,background_frag:Xy,backgroundCube_vert:Yy,backgroundCube_frag:$y,cube_vert:Zy,cube_frag:Ky,depth_vert:Jy,depth_frag:jy,distance_vert:Qy,distance_frag:t1,equirect_vert:e1,equirect_frag:i1,linedashed_vert:n1,linedashed_frag:s1,meshbasic_vert:r1,meshbasic_frag:a1,meshlambert_vert:o1,meshlambert_frag:l1,meshmatcap_vert:c1,meshmatcap_frag:h1,meshnormal_vert:u1,meshnormal_frag:d1,meshphong_vert:f1,meshphong_frag:p1,meshphysical_vert:m1,meshphysical_frag:g1,meshtoon_vert:x1,meshtoon_frag:v1,points_vert:y1,points_frag:_1,shadow_vert:M1,shadow_frag:S1,sprite_vert:b1,sprite_frag:w1},Wo=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new uo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Us(5,5,5),r=new se({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Si,blending:vr});r.uniforms.tEquirect.value=e;let a=new mt(n,r),o=e.minFilter;return e.minFilter===ps&&(e.minFilter=je),new ma(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},uh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ma(1,10,null),this._boxMesh=new mt(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===fs||t.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dh(s,t,e){return new Wo(s,{minFilter:ps,generateMipmaps:t,type:ln,colorSpace:io,depthBuffer:e})}function Ma(s,t,e){return new se({name:s,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Si,blending:vr,depthTest:!1,depthWrite:!1})}function i0(s){return Ma(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function n0(s){return Ma(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E1=256,s0=256,T1=512,Id=class{constructor(t){this._cubeMapGenerator=new uh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(lh(6/r),16),E1),o=Math.min(2*a,s0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=dh(a,!1,!1),i.texture.minFilter=je);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===fs||t.mapping===Vs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(lh(n),s0),T1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A1(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Tt={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},es={basic:{uniforms:Ni([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ni([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ni([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ni([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ni([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new lt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ni([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ni([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ni([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ni([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ni([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ni([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Ni([Tt.common,Tt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Ni([Tt.lights,Tt.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};es.physical={uniforms:Ni([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var ch={r:0,b:0,g:0},R1=new Ut,w0=new Yt;w0.set(-1,0,0,0,1,0,0,0,1);function C1(s,t,e,i,n,r){let a=new lt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function y(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let v=E.mapping;(v===fs||v===Vs||v===Lo||v===Do)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(R):E=t.get(E)}return E}function p(R){let E=R.background,v=f.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(R,v));let b=R.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==b){let L=E.image;if(!(L&&(E.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new Id(s)),v.renderTarget=m.fromTexture(E,b,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function x(R){let E=!1,v=y(R);v===null?S(a,o):v&&v.isColor&&(S(v,1),E=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(R,E){let v=y(E);v&&v.isCubeTexture?(c===void 0&&(c=new mt(new Us(1,1,1),new se({name:"BackgroundCubeMaterial",uniforms:Mr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(w0),c.material.toneMapped=pe.getTransfer(v.colorSpace)!==Ae,(h!==v||d!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new mt(new Un(2,2),new se({name:"BackgroundMaterial",uniforms:Mr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=pe.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,E){R.getRGB(ch,Ed(s)),e.buffers.color.setClear(ch.r,ch.g,ch.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:x,addToRenderList:_,dispose:M}}function P1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(I,O,N,B,k){let Y=!1,z=d(I,B,N,O);r!==z&&(r=z,c(r.object)),Y=f(I,B,N,k),Y&&m(I,B,N,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(I,O,N,B),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,O,N,B){let k=B.wireframe===!0,Y=i[O.id];Y===void 0&&(Y={},i[O.id]=Y);let z=I.isInstancedMesh===!0?I.id:0,j=Y[z];j===void 0&&(j={},Y[z]=j);let X=j[N.id];X===void 0&&(X={},j[N.id]=X);let et=X[k];return et===void 0&&(et=u(l()),X[k]=et),et}function u(I){let O=[],N=[],B=[];for(let k=0;k<e;k++)O[k]=0,N[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:B,object:I,attributes:{},index:null}}function f(I,O,N,B){let k=r.attributes,Y=O.attributes,z=0,j=N.getAttributes();for(let X in j)if(j[X].location>=0){let gt=k[X],Rt=Y[X];if(Rt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Rt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Rt=I.instanceColor)),gt===void 0||gt.attribute!==Rt||Rt&&gt.data!==Rt.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function m(I,O,N,B){let k={},Y=O.attributes,z=0,j=N.getAttributes();for(let X in j)if(j[X].location>=0){let gt=Y[X];gt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(gt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(gt=I.instanceColor));let Rt={};Rt.attribute=gt,gt&&gt.data&&(Rt.data=gt.data),k[X]=Rt,z++}r.attributes=k,r.attributesNum=z,r.index=B}function y(){let I=r.newAttributes;for(let O=0,N=I.length;O<N;O++)I[O]=0}function p(I){x(I,0)}function x(I,O){let N=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;N[I]=1,B[I]===0&&(s.enableVertexAttribArray(I),B[I]=1),k[I]!==O&&(s.vertexAttribDivisor(I,O),k[I]=O)}function _(){let I=r.newAttributes,O=r.enabledAttributes;for(let N=0,B=O.length;N<B;N++)O[N]!==I[N]&&(s.disableVertexAttribArray(N),O[N]=0)}function S(I,O,N,B,k,Y,z){z===!0?s.vertexAttribIPointer(I,O,N,k,Y):s.vertexAttribPointer(I,O,N,B,k,Y)}function M(I,O,N,B){y();let k=B.attributes,Y=N.getAttributes(),z=O.defaultAttributeValues;for(let j in Y){let X=Y[j];if(X.location>=0){let et=k[j];if(et===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),et!==void 0){let gt=et.normalized,Rt=et.itemSize,Qt=t.get(et);if(Qt===void 0)continue;let Z=Qt.buffer,St=Qt.type,Lt=Qt.bytesPerElement,Ht=St===s.INT||St===s.UNSIGNED_INT||et.gpuType===wc;if(et.isInterleavedBufferAttribute){let bt=et.data,Vt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Be=et.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Wt=0;Wt<X.locationSize;Wt++)x(X.location+Wt,bt.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Wt=0;Wt<X.locationSize;Wt++)p(X.location+Wt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Wt=0;Wt<X.locationSize;Wt++)S(X.location+Wt,Rt/X.locationSize,St,gt,Vt*Lt,(Be+Rt/X.locationSize*Wt)*Lt,Ht)}else{if(et.isInstancedBufferAttribute){for(let bt=0;bt<X.locationSize;bt++)x(X.location+bt,et.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<X.locationSize;bt++)p(X.location+bt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let bt=0;bt<X.locationSize;bt++)S(X.location+bt,Rt/X.locationSize,St,gt,Rt*Lt,Rt/X.locationSize*bt*Lt,Ht)}}else if(z!==void 0){let gt=z[j];if(gt!==void 0)switch(gt.length){case 2:s.vertexAttrib2fv(X.location,gt);break;case 3:s.vertexAttrib3fv(X.location,gt);break;case 4:s.vertexAttrib4fv(X.location,gt);break;default:s.vertexAttrib1fv(X.location,gt)}}}}_()}function R(){L();for(let I in i){let O=i[I];for(let N in O){let B=O[N];for(let k in B){let Y=B[k];for(let z in Y)h(Y[z].object),delete Y[z];delete B[k]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let O=i[I.id];for(let N in O){let B=O[N];for(let k in B){let Y=B[k];for(let z in Y)h(Y[z].object),delete Y[z];delete B[k]}}delete i[I.id]}function v(I){for(let O in i){let N=i[O];for(let B in N){let k=N[B];if(k[I.id]===void 0)continue;let Y=k[I.id];for(let z in Y)h(Y[z].object),delete Y[z];delete k[I.id]}}}function b(I){for(let O in i){let N=i[O],B=I.isInstancedMesh===!0?I.id:0,k=N[B];if(k!==void 0){for(let Y in k){let z=k[Y];for(let j in z)h(z[j].object),delete z[j];delete k[Y]}delete N[B],Object.keys(N).length===0&&delete i[O]}}}function L(){C(),a=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function I1(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L1(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==cn&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Zi&&v!==Gi&&!b&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:E}}function D1(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Nn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,x=s.get(d);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,S=_*4,M=x.clippingState||null;l.value=M,M=h(m,u,S,f);for(let R=0;R!==S;++R)M[R]=e[R];x.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let x=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<x)&&(p=new Float32Array(x));for(let S=0,M=f;S!==y;++S,M+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var r0=256,N1=3,F1=20,E0=256,T0=16,U1=3,O1=new w,B1=new lt,fh=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=O1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(B1));let p=new ma(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(r0,lh(t))}_fromTexture(t,e){t.mapping===fs||t.mapping===Vs?this._setSize(t.image.length===0?r0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=dh(t,!1,!1),i=Math.log2(t)-N1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k1(),this._integrationMaterial=z1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/T0);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-U1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(E0*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H1());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function k1(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${E0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function z1(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H1(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function V1(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Lo||f===Do)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Wo(m.height);return y.fromEquirectangularTexture(s,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Lo||f===Do,y=f===fs||f===Vs;if(m||y){let p=e.get(u),x=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new fh(s)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return m&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new fh(s)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Lo?u.mapping=fs:f===Do&&(u.mapping=Vs),u}function l(u){let f=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function G1(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&gn("WebGLRenderer: "+i+" extension not supported."),n}}}function W1(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)t.update(y[p],s.ARRAY_BUFFER)}function d(m){let y=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let _=y!==null?y.count:p.count-1,S=p.count>=65535?ho:co,M=new S(Math.ceil(_/3)*6,1),R=M.array;if(y!==null){let v=y.array;x=y.version;for(let b=0,L=0;b<_;b+=3){let C=v[b+0],I=v[b+1],O=v[b+2];R[L++]=C,R[L++]=I,R[L++]=I,R[L++]=O,R[L++]=O,R[L++]=C}}else{x=p.version;for(let v=0,b=0;v<_;v+=3){let L=v+0,C=v+1,I=v+2;R[b++]=L,R[b++]=C,R[b++]=C,R[b++]=I,R[b++]=I,R[b++]=L}}M.version=x;let E=r.get(m);E&&t.remove(E),r.set(m,M)}function u(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in n){let y=n[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function q1(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];e.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Y1(s,t,e){let i=new WeakMap,n=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let M=o.attributes.position.count*S,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*R*4*d),v=new ro(E,M,R,d);v.type=Gi,v.needsUpdate=!0;let b=S*4;for(let C=0;C<d;C++){let I=p[C],O=x[C],N=_[C],B=M*R*4*C;for(let k=0;k<I.count;k++){let Y=k*b;f===!0&&(n.fromBufferAttribute(I,k),E[B+Y+0]=n.x,E[B+Y+1]=n.y,E[B+Y+2]=n.z,E[B+Y+3]=0),m===!0&&(n.fromBufferAttribute(O,k),E[B+Y+4]=n.x,E[B+Y+5]=n.y,E[B+Y+6]=n.z,E[B+Y+7]=0),y===!0&&(n.fromBufferAttribute(N,k),E[B+Y+8]=n.x,E[B+Y+9]=n.y,E[B+Y+10]=n.z,E[B+Y+11]=N.itemSize===4?n.w:1)}}u={count:d,texture:v,size:new nt(M,R)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function $1(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Z1={[rd]:"LINEAR_TONE_MAPPING",[ad]:"REINHARD_TONE_MAPPING",[od]:"CINEON_TONE_MAPPING",[ld]:"ACES_FILMIC_TONE_MAPPING",[hd]:"AGX_TONE_MAPPING",[ud]:"NEUTRAL_TONE_MAPPING",[cd]:"CUSTOM_TONE_MAPPING"};function K1(s,t,e,i,n,r){let a=new ei(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new mt(h,d),f=new mr(-1,1,1,-1,0,1),m=null,y=null,p=!1,x,_=null,S=[],M=!1,R=performance.now();this.setSize=function(E,v){a.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let b=0;b<S.length;b++){let L=S[b];L.setSize&&L.setSize(E,v)}},this.setEffects=function(E){S=E,M=S.length>0&&S[0].isRenderPass===!0;let v=a.width,b=a.height;S.length>0&&o===null&&(o=new ei(v,b,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new ei(v,b,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let L=n===!0&&S.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new rn(v,b),r===!0&&(c.format=jn,c.type=_r)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<S.length;C++){let I=S[C];I.setSize&&I.setSize(v,b),L&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(E,v){if(p||E.toneMapping===Jn&&S.length===0)return!1;if(_=v,v!==null){let b=v.width,L=v.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return M===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=Jn,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=x,p=!0;let v=performance.now(),b=(v-R)/1e3;R=v;let L=a,C=o;for(let I=0;I<S.length;I++){let O=S[I];O.enabled!==!1&&(O.render(E,C,L,b),O.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,d.defines={},pe.getTransfer(m)===Ae&&(d.defines.SRGB_TRANSFER="");let I=Z1[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,E.setRenderTarget(_),E.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var A0=new Hi,R0=new rn(1,1),C0=new fo(1),P0=new ro,I0=new ec,L0=new uo,a0=[],o0=[],l0=new Float32Array(16),c0=new Float32Array(9),h0=new Float32Array(4);function Sa(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=a0[n];if(r===void 0&&(r=new Float32Array(n),a0[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function di(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function fi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function mh(s,t){let e=o0[t];e===void 0&&(e=new Int32Array(t),o0[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function J1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function j1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(di(e,t))return;s.uniform2fv(this.addr,t),fi(e,t)}}function Q1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(di(e,t))return;s.uniform3fv(this.addr,t),fi(e,t)}}function t_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(di(e,t))return;s.uniform4fv(this.addr,t),fi(e,t)}}function e_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(di(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),fi(e,t)}else{if(di(e,i))return;h0.set(i),s.uniformMatrix2fv(this.addr,!1,h0),fi(e,i)}}function i_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(di(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),fi(e,t)}else{if(di(e,i))return;c0.set(i),s.uniformMatrix3fv(this.addr,!1,c0),fi(e,i)}}function n_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(di(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),fi(e,t)}else{if(di(e,i))return;l0.set(i),s.uniformMatrix4fv(this.addr,!1,l0),fi(e,i)}}function s_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function r_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(di(e,t))return;s.uniform2iv(this.addr,t),fi(e,t)}}function a_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(di(e,t))return;s.uniform3iv(this.addr,t),fi(e,t)}}function o_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(di(e,t))return;s.uniform4iv(this.addr,t),fi(e,t)}}function l_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function c_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(di(e,t))return;s.uniform2uiv(this.addr,t),fi(e,t)}}function h_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(di(e,t))return;s.uniform3uiv(this.addr,t),fi(e,t)}}function u_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(di(e,t))return;s.uniform4uiv(this.addr,t),fi(e,t)}}function gh(s){return s.version===0&&(s.compareFunction=Md,s.needsUpdate=!0),s}function d_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=gh(R0):r=A0,e.setTexture2D(t||r,n)}function f_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||I0,n)}function p_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=gh(C0):r=L0,e.setTextureCube(t||r,n)}function m_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||P0,n)}function g_(s){switch(s){case 5126:return J1;case 35664:return j1;case 35665:return Q1;case 35666:return t_;case 35674:return e_;case 35675:return i_;case 35676:return n_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(s,t){s.uniform1fv(this.addr,t)}function v_(s,t){let e=Sa(t,this.size,2);s.uniform2fv(this.addr,e)}function y_(s,t){let e=Sa(t,this.size,3);s.uniform3fv(this.addr,e)}function __(s,t){let e=Sa(t,this.size,4);s.uniform4fv(this.addr,e)}function M_(s,t){let e=Sa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function S_(s,t){let e=Sa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function b_(s,t){let e=Sa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function w_(s,t){s.uniform1iv(this.addr,t)}function E_(s,t){s.uniform2iv(this.addr,t)}function T_(s,t){s.uniform3iv(this.addr,t)}function A_(s,t){s.uniform4iv(this.addr,t)}function R_(s,t){s.uniform1uiv(this.addr,t)}function C_(s,t){s.uniform2uiv(this.addr,t)}function P_(s,t){s.uniform3uiv(this.addr,t)}function I_(s,t){s.uniform4uiv(this.addr,t)}function L_(s,t,e){let i=this.cache,n=t.length,r=mh(e,n);di(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=gh(R0):a=A0;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function D_(s,t,e){let i=this.cache,n=t.length,r=mh(e,n);di(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||I0,r[a])}function N_(s,t,e){let i=this.cache,n=t.length,r=mh(e,n);di(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=gh(C0):a=L0;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function F_(s,t,e){let i=this.cache,n=t.length,r=mh(e,n);di(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||P0,r[a])}function U_(s){switch(s){case 5126:return x_;case 35664:return v_;case 35665:return y_;case 35666:return __;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return w_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return F_}}var Ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=g_(e.type)}},Dd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U_(e.type)}},Nd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Cd=/(\w+)(\])?(\[|\.)?/g;function u0(s,t){s.seq.push(t),s.map[t.id]=t}function O_(s,t,e){let i=s.name,n=i.length;for(Cd.lastIndex=0;;){let r=Cd.exec(i),a=Cd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){u0(e,c===void 0?new Ld(o,s,t):new Dd(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Nd(o),u0(e,d)),e=d}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);O_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function d0(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var B_=37297,k_=0;function z_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var f0=new Yt;function H_(s){pe._getMatrix(f0,pe.workingColorSpace,s);let t=`mat3( ${f0.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(s)){case no:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function p0(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+z_(s.getShaderSource(t),o)}else return r}function V_(s,t){let e=H_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G_={[rd]:"Linear",[ad]:"Reinhard",[od]:"Cineon",[ld]:"ACESFilmic",[hd]:"AgX",[ud]:"Neutral",[cd]:"Custom"};function W_(s,t){let e=G_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hh=new w;function q_(){pe.getLuminanceCoefficients(hh);let s=hh.x.toFixed(4),t=hh.y.toFixed(4),e=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function Y_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Go(s){return s!==""}function m0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fd(s){return s.replace(Z_,K_)}function K_(s,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fd(e)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(s){return s.replace(J_,j_)}function j_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function v0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Q_={[xr]:"SHADOWMAP_TYPE_PCF",[ga]:"SHADOWMAP_TYPE_VSM"};function tM(s){return Q_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eM={[Vs]:"ENVMAP_MODE_REFRACTION"};function iM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":eM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nM={[sd]:"ENVMAP_BLENDING_MULTIPLY",[Lp]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};function sM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nM[s.combine]||"ENVMAP_BLENDING_NONE"}function rM(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iM(e),d=sM(e),u=X_(e),f=Y_(r),m=n.createProgram(),y,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Go).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Go).join(`
`),p.length>0&&(p+=`
`)):(y=[v0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),p=[v0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?te.tonemapping_pars_fragment:"",e.toneMapping!==Jn?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,V_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Go).join(`
`)),a=Fd(a),a=m0(a,e),a=g0(a,e),o=Fd(o),o=m0(o,e),o=g0(o,e),a=x0(a),o=x0(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+y+a,S=x+p+o,M=d0(n,n.VERTEX_SHADER,_),R=d0(n,n.FRAGMENT_SHADER,S);n.attachShader(m,M),n.attachShader(m,R),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function E(C){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(m)||"",O=n.getShaderInfoLog(M)||"",N=n.getShaderInfoLog(R)||"",B=I.trim(),k=O.trim(),Y=N.trim(),z=!0,j=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,M,R);else{let X=p0(n,M,"vertex"),et=p0(n,R,"fragment");Xt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+X+`
`+et)}else B!==""?Zt("WebGLProgram: Program Info Log:",B):(k===""||Y==="")&&(j=!1);j&&(C.diagnostics={runnable:z,programLog:B,vertexShader:{log:k,prefix:y},fragmentShader:{log:Y,prefix:p}})}n.deleteShader(M),n.deleteShader(R),v=new _a(n,m),b=$_(n,m)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(m,B_)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var aM=0,Ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Od(t),e.set(t,i)),i}},Od=class{constructor(t){this.id=aM++,this.code=t,this.usedTimes=0}};function oM(s){return s===Gs||s===Bo||s===ko}function lM(s,t,e,i,n,r){let a=new ao,o=new Ud,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,L,C,I,O){let N=C.fog,B=I.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||k,Y),j=u[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Zt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let et=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,gt=et!==void 0?et.length:0,Rt=0;B.morphAttributes.position!==void 0&&(Rt=1),B.morphAttributes.normal!==void 0&&(Rt=2),B.morphAttributes.color!==void 0&&(Rt=3);let Qt,Z,St,Lt;if(j){let Et=es[j];Qt=Et.vertexShader,Z=Et.fragmentShader}else{Qt=v.vertexShader,Z=v.fragmentShader;let Et=o.getVertexShaderStage(v),re=o.getFragmentShaderStage(v);o.update(v,Et,re),St=Et.id,Lt=re.id}let Ht=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Vt=I.isInstancedMesh===!0,Be=I.isBatchedMesh===!0,Wt=!!v.map,oe=!!v.matcap,ve=!!z,tt=ve&&z.isPMREMTexture===!0,ft=!!v.aoMap,ht=!!v.lightMap,It=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,ee=!!v.displacementMap,kt=!!v.emissiveMap,le=!!v.metalnessMap,de=!!v.roughnessMap,be=v.anisotropy>0,U=v.clearcoat>0,ni=v.diffuseRoughness>0,ce=v.dispersion>0,Ne=v.retroreflectivity>0,ut=v.iridescence>0,Ke=v.sheen>0,qt=v.transmission>0,jt=be&&!!v.anisotropyMap,P=U&&!!v.clearcoatMap,T=U&&!!v.clearcoatNormalMap,H=U&&!!v.clearcoatRoughnessMap,st=ni&&!!v.diffuseRoughnessMap,Q=ut&&!!v.iridescenceMap,dt=ut&&!!v.iridescenceThicknessMap,xt=Ke&&!!v.sheenColorMap,K=Ke&&!!v.sheenRoughnessMap,J=!!v.specularMap,pt=!!v.specularColorMap,Dt=!!v.specularIntensityMap,D=qt&&!!v.transmissionMap,$=qt&&!!v.thicknessMap,rt=!!v.gradientMap,ct=!!v.alphaMap,Mt=v.alphaTest>0,wt=!!v.alphaHash,$t=!!v.extensions,at=Jn;v.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(at=s.toneMapping);let ne=tt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Bt={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Qt,fragmentShader:Z,defines:v.defines,customVertexShaderID:St,customFragmentShaderID:Lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Be,batchingColor:Be&&I._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&I.instanceColor!==null,instancingMorph:Vt&&I.morphTexture!==null,outputColorSpace:Ht===null?s.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Wt,matcap:oe,envMap:ve,envMapMode:ve&&z.mapping,envMapPMREM:tt,envMapMaxLod:tt?ne.length-1:null,envMapSize:tt?ne[0].width:null,aoMap:ft,lightMap:ht,bumpMap:It,normalMap:_t,displacementMap:ee,emissiveMap:kt,normalMapObjectSpace:_t&&v.normalMapType===Up,normalMapTangentSpace:_t&&v.normalMapType===oh,packedNormalMap:_t&&v.normalMapType===oh&&oM(v.normalMap.format),metalnessMap:le,roughnessMap:de,anisotropy:be,anisotropyMap:jt,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:ni,diffuseRoughnessMap:st,dispersion:ce,retroreflection:Ne,iridescence:ut,iridescenceMap:Q,iridescenceThicknessMap:dt,sheen:Ke,sheenColorMap:xt,sheenRoughnessMap:K,specularMap:J,specularColorMap:pt,specularIntensityMap:Dt,transmission:qt,transmissionMap:D,thicknessMap:$,gradientMap:rt,opaque:v.transparent===!1&&v.blending===xa&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:Mt,alphaHash:wt,combine:v.combine,mapUv:Wt&&f(v.map.channel),aoMapUv:ft&&f(v.aoMap.channel),lightMapUv:ht&&f(v.lightMap.channel),bumpMapUv:It&&f(v.bumpMap.channel),normalMapUv:_t&&f(v.normalMap.channel),displacementMapUv:ee&&f(v.displacementMap.channel),emissiveMapUv:kt&&f(v.emissiveMap.channel),metalnessMapUv:le&&f(v.metalnessMap.channel),roughnessMapUv:de&&f(v.roughnessMap.channel),anisotropyMapUv:jt&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:pt&&f(v.specularColorMap.channel),specularIntensityMapUv:Dt&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:ct&&f(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_t||be),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Wt||ct),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Wt&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===Ae,decodeVideoTextureEmissive:kt&&v.emissiveMap.isVideoTexture===!0&&pe.getTransfer(v.emissiveMap.colorSpace)===Ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pe,flipSided:v.side===Si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||Be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function y(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(b,v),x(b,v)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let b=u[v.type],L;if(b){let C=es[b];L=Qp.clone(C.uniforms)}else L=v.uniforms;return L}function S(v,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new rM(s,b,v,n),c.push(L),h.set(b,L)),L}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:E}}function cM(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function hM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function y0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function _0(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,y,p,x){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:x},s[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=p,_.group=x),t++,_}function l(u,f,m,y,p,x,_){_.reversedDepth===!0&&(p=-p);let S=o(u,f,m,y,p,x);m.transmission>0?i.push(S):m.transparent===!0?n.push(S):e.push(S)}function c(u,f,m,y,p,x){let _=o(u,f,m,y,p,x);m.transmission>0?i.unshift(_):m.transparent===!0?n.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||hM),i.length>1&&i.sort(f||y0),n.length>1&&n.sort(f||y0)}function d(){for(let u=t,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function uM(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new _0,s.set(i,[a])):n>=r.length?(a=new _0,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function dM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new w,color:new lt};break;case"SpotLight":e={position:new w,direction:new w,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":e={color:new lt,position:new w,halfWidth:new w,halfHeight:new w};break}return s[t.id]=e,e}}}function fM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var pM=0;function mM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gM(s){let t=new dM,e=fM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new w,r=new Ut,a=new Ut;function o(c){let h=0,d=0,u=0,f=0,m=0,y=0,p=0,x=0,_=0,S=0,M=0,R=0,E=0,v=0,b=0,L=0;c.sort(mM);for(let I=0,O=c.length;I<O;I++){let N=c[I],B=N.color,k=N.intensity,Y=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Gs?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*k,d+=B.g*k,u+=B.b*k;else if(N.isSunLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=et,i.sunShadowMap[m]=z;let gt=X.getViewportCount();for(let Rt=0;Rt<gt;Rt++)i.sunShadowMatrix[y+Rt]=X.getMatrix(Rt),i.sunShadowCascade[y+Rt]=X._cascadeData[Rt];y+=gt,m++}i.sun[f]=j,f++}else if(N.isDirectionalLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,i.directionalShadow[p]=et,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=N.shadow.matrix,R++}i.directional[p]=j,p++}else if(N.isSpotLight){let j=t.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(B).multiplyScalar(k),j.distance=Y,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,i.spot[_]=j;let X=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,X.updateMatrices(N),N.castShadow&&L++),i.spotLightMatrix[_]=X.matrix,N.castShadow){let et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=z,v++}_++}else if(N.isRectAreaLight){let j=t.get(N);j.color.copy(B).multiplyScalar(k),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),i.rectArea[S]=j,S++}else if(N.isPointLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let X=N.shadow,et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,et.shadowCameraNear=X.camera.near,et.shadowCameraFar=X.camera.far,i.pointShadow[x]=et,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=N.shadow.matrix,E++}i.point[x]=j,x++}else if(N.isHemisphereLight){let j=t.get(N);j.skyColor.copy(N.color).multiplyScalar(k),j.groundColor.copy(N.groundColor).multiplyScalar(k),i.hemi[M]=j,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==x||C.spotLength!==_||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==R||C.numPointShadows!==E||C.numSpotShadows!==v||C.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=S,i.point.length=x,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=p,C.pointLength=x,C.spotLength=_,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=R,C.numPointShadows=E,C.numSpotShadows=v,C.numSpotMaps=b,i.version=pM++)}function l(c,h){let d=0,u=0,f=0,m=0,y=0,p=0,x=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let M=c[_];if(M.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),d++}else if(M.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(x),u++}else if(M.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let R=i.rectArea[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:i}}function M0(s){let t=new gM(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xM(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new M0(s),t.set(n,[o])):r>=a.length?(o=new M0(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var vM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_M=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],MM=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],S0=new Ut,Vo=new w,Pd=new w;function SM(s,t,e){let i=new Fs,n=new nt,r=new nt,a=new Se,o=new hc,l=new uc,c={},h=e.maxTextureSize,d={[Zn]:Si,[Si]:Zn,[Pe]:Pe},u=new se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:vM,fragmentShader:yM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ye;m.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new mt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let x=this.type;this.render=function(E,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===mp&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let L=s.getRenderTarget(),C=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),O=s.state;O.setBlending(vr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=x!==this.type;N&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=E.length;B<k;B++){let Y=E[B],z=Y.shadow;if(z===void 0){Zt("WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let j=z.getFrameExtents();n.multiply(j),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,z.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ga){if(Y.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ei(n.x,n.y,{format:Gs,type:ln,minFilter:je,magFilter:je,generateMipmaps:!1}),z.map.texture.name=Y.name+".shadowMap",z.map.depthTexture=new rn(n.x,n.y,Gi),z.map.depthTexture.name=Y.name+".shadowMapDepth",z.map.depthTexture.format=Xn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re}else Y.isPointLight?(z.map=new Wo(n.x),z.map.depthTexture=new fo(n.x,Vi)):(z.map=new ei(n.x,n.y),z.map.depthTexture=new rn(n.x,n.y,Vi)),z.map.depthTexture.name=Y.name+".shadowMap",z.map.depthTexture.format=Xn,this.type===xr?(z.map.depthTexture.compareFunction=X?_d:zo,z.map.depthTexture.minFilter=je,z.map.depthTexture.magFilter=je):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);let et=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Y.isPointLight!==!0&&z.updateMatrices(Y,b);let gt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let Rt=0;Rt<et;Rt++){let Qt=z.getCamera(Rt);if(Y.isPointLight){let Z=z.camera,St=z.matrix,Lt=Y.distance||Z.far;Lt!==Z.far&&(Z.far=Lt,Z.updateProjectionMatrix()),Vo.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(Vo),Pd.copy(Z.position),Pd.add(_M[Rt]),Z.up.copy(MM[Rt]),Z.lookAt(Pd),Z.updateMatrixWorld(),St.makeTranslation(-Vo.x,-Vo.y,-Vo.z),S0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(S0,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,Rt),s.clear();else{Rt===0&&(s.setRenderTarget(z.map),s.clear());let Z=z.getViewport(Rt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}i=z.getFrustum(Rt),M(v,b,Qt,Y,gt,this.type)}z.isPointLightShadow!==!0&&this.type===ga&&_(z,b),z.needsUpdate=!1}x=this.type,p.needsUpdate=!1,s.setRenderTarget(L,C,I)};function _(E,v){let b=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ei(n.x,n.y,{format:Gs,type:ln}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(v,null,b,u,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(v,null,b,f,y,null)}function S(E,v,b,L){let C=null,I=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)C=I;else if(C=b.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=C.uuid,N=v.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let k=B[N];k===void 0&&(k=C.clone(),B[N]=k,v.addEventListener("dispose",R)),C=k}if(C.visible=v.visible,C.wireframe=v.wireframe,L===ga?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=s.properties.get(C);O.light=b}return C}function M(E,v,b,L,C,I){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===ga)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let B=t.update(E),k=E.material;if(Array.isArray(k)){let Y=B.groups;for(let z=0,j=Y.length;z<j;z++){let X=Y[z],et=k[X.materialIndex];if(et&&et.visible){let gt=S(E,et,L,I);E.onBeforeShadow(s,E,v,b,B,gt,X),s.renderBufferDirect(b,null,B,gt,E,X),E.onAfterShadow(s,E,v,b,B,gt,X)}}}else if(k.visible){let Y=S(E,k,L,I);E.onBeforeShadow(s,E,v,b,B,Y,null),s.renderBufferDirect(b,null,B,Y,E,null),E.onAfterShadow(s,E,v,b,B,Y,null)}}let N=E.children;for(let B=0,k=N.length;B<k;B++)M(N[B],v,b,L,C,I)}function R(E){E.target.removeEventListener("dispose",R);for(let b in c){let L=c[b],C=E.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function bM(s,t){function e(){let D=!1,$=new Se,rt=null,ct=new Se(0,0,0,0);return{setMask:function(Mt){rt!==Mt&&!D&&(s.colorMask(Mt,Mt,Mt,Mt),rt=Mt)},setLocked:function(Mt){D=Mt},setClear:function(Mt,wt,$t,at,ne){ne===!0&&(Mt*=at,wt*=at,$t*=at),$.set(Mt,wt,$t,at),ct.equals($)===!1&&(s.clearColor(Mt,wt,$t,at),ct.copy($))},reset:function(){D=!1,rt=null,ct.set(-1,0,0,0)}}}function i(){let D=!1,$=!1,rt=null,ct=null,Mt=null;return{setReversed:function(wt){if($!==wt){let $t=t.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),$=wt;let at=Mt;Mt=null,this.setClear(at)}},getReversed:function(){return $},setTest:function(wt){wt?bt(s.DEPTH_TEST):Vt(s.DEPTH_TEST)},setMask:function(wt){rt!==wt&&!D&&(s.depthMask(wt),rt=wt)},setFunc:function(wt){if($&&(wt=Yp[wt]),ct!==wt){switch(wt){case Gl:s.depthFunc(s.NEVER);break;case Wl:s.depthFunc(s.ALWAYS);break;case ql:s.depthFunc(s.LESS);break;case na:s.depthFunc(s.LEQUAL);break;case Xl:s.depthFunc(s.EQUAL);break;case Yl:s.depthFunc(s.GEQUAL);break;case $l:s.depthFunc(s.GREATER);break;case Zl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=wt}},setLocked:function(wt){D=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,$&&(wt=1-wt),s.clearDepth(wt))},reset:function(){D=!1,rt=null,ct=null,Mt=null,$=!1}}}function n(){let D=!1,$=null,rt=null,ct=null,Mt=null,wt=null,$t=null,at=null,ne=null;return{setTest:function(Bt){D||(Bt?bt(s.STENCIL_TEST):Vt(s.STENCIL_TEST))},setMask:function(Bt){$!==Bt&&!D&&(s.stencilMask(Bt),$=Bt)},setFunc:function(Bt,Et,re){(rt!==Bt||ct!==Et||Mt!==re)&&(s.stencilFunc(Bt,Et,re),rt=Bt,ct=Et,Mt=re)},setOp:function(Bt,Et,re){(wt!==Bt||$t!==Et||at!==re)&&(s.stencilOp(Bt,Et,re),wt=Bt,$t=Et,at=re)},setLocked:function(Bt){D=Bt},setClear:function(Bt){ne!==Bt&&(s.clearStencil(Bt),ne=Bt)},reset:function(){D=!1,$=null,rt=null,ct=null,Mt=null,wt=null,$t=null,at=null,ne=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],y=null,p=!1,x=null,_=null,S=null,M=null,R=null,E=null,v=null,b=new lt(0,0,0),L=0,C=!1,I=null,O=null,N=null,B=null,k=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=j>=2);let et=null,gt={},Rt=s.getParameter(s.SCISSOR_BOX),Qt=s.getParameter(s.VIEWPORT),Z=new Se().fromArray(Rt),St=new Se().fromArray(Qt);function Lt(D,$,rt,ct){let Mt=new Uint8Array(4),wt=s.createTexture();s.bindTexture(D,wt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<rt;$t++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D($+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return wt}let Ht={};Ht[s.TEXTURE_2D]=Lt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ht[s.TEXTURE_CUBE_MAP]=Lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[s.TEXTURE_2D_ARRAY]=Lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ht[s.TEXTURE_3D]=Lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(s.DEPTH_TEST),a.setFunc(na),_t(!1),ee(td),bt(s.CULL_FACE),ht(vr);function bt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Vt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Be(D,$){return D===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===$&&u[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),u[s.DRAW_FRAMEBUFFER]=$,u[s.READ_FRAMEBUFFER]=$,!0):u[D]===$?!1:(s.bindFramebuffer(D,$),u[D]=$,!0)}function Wt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),u[D]||null}function oe(D,$){let rt=m,ct=!1;if(D){rt=f.get($),rt===void 0&&(rt=[],f.set($,rt));let Mt=D.textures;if(rt.length!==Mt.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,$t=Mt.length;wt<$t;wt++)rt[wt]=s.COLOR_ATTACHMENT0+wt;rt.length=Mt.length,ct=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,ct=!0);ct&&s.drawBuffers(rt)}function ve(D){return y!==D?(s.useProgram(D),y=D,!0):!1}let tt={[yr]:s.FUNC_ADD,[gp]:s.FUNC_SUBTRACT,[xp]:s.FUNC_REVERSE_SUBTRACT};tt[vp]=s.MIN,tt[yp]=s.MAX;let ft={[_p]:s.ZERO,[Bn]:s.ONE,[Mp]:s.SRC_COLOR,[nd]:s.SRC_ALPHA,[Ap]:s.SRC_ALPHA_SATURATE,[Ep]:s.DST_COLOR,[bp]:s.DST_ALPHA,[Sp]:s.ONE_MINUS_SRC_COLOR,[kn]:s.ONE_MINUS_SRC_ALPHA,[Tp]:s.ONE_MINUS_DST_COLOR,[wp]:s.ONE_MINUS_DST_ALPHA,[Rp]:s.CONSTANT_COLOR,[Cp]:s.ONE_MINUS_CONSTANT_COLOR,[Pp]:s.CONSTANT_ALPHA,[Ip]:s.ONE_MINUS_CONSTANT_ALPHA};function ht(D,$,rt,ct,Mt,wt,$t,at,ne,Bt){if(D===vr){p===!0&&(Vt(s.BLEND),p=!1);return}if(p===!1&&(bt(s.BLEND),p=!0),D!==Kn){if(D!==x||Bt!==C){if((_!==yr||R!==yr)&&(s.blendEquation(s.FUNC_ADD),_=yr,R=yr),Bt)switch(D){case xa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bi:s.blendFunc(s.ONE,s.ONE);break;case ed:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case id:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xt("WebGLState: Invalid blending: ",D);break}else switch(D){case xa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ed:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case id:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",D);break}S=null,M=null,E=null,v=null,b.set(0,0,0),L=0,x=D,C=Bt}return}Mt=Mt||$,wt=wt||rt,$t=$t||ct,($!==_||Mt!==R)&&(s.blendEquationSeparate(tt[$],tt[Mt]),_=$,R=Mt),(rt!==S||ct!==M||wt!==E||$t!==v)&&(s.blendFuncSeparate(ft[rt],ft[ct],ft[wt],ft[$t]),S=rt,M=ct,E=wt,v=$t),(at.equals(b)===!1||ne!==L)&&(s.blendColor(at.r,at.g,at.b,ne),b.copy(at),L=ne),x=D,C=!1}function It(D,$){D.side===Pe?Vt(s.CULL_FACE):bt(s.CULL_FACE);let rt=D.side===Si;$&&(rt=!rt),_t(rt),D.blending===xa&&D.transparent===!1?ht(vr):ht(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ct=D.stencilWrite;o.setTest(ct),ct&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?bt(s.SAMPLE_ALPHA_TO_COVERAGE):Vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function ee(D){D!==fp?(bt(s.CULL_FACE),D!==O&&(D===td?s.cullFace(s.BACK):D===pp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Vt(s.CULL_FACE),O=D}function kt(D){D!==N&&(z&&s.lineWidth(D),N=D)}function le(D,$,rt){D?(bt(s.POLYGON_OFFSET_FILL),(B!==$||k!==rt)&&(B=$,k=rt,a.getReversed()&&($=-$,rt=-rt),s.polygonOffset($,rt))):Vt(s.POLYGON_OFFSET_FILL)}function de(D){D?bt(s.SCISSOR_TEST):Vt(s.SCISSOR_TEST)}function be(D){D===void 0&&(D=s.TEXTURE0+Y-1),et!==D&&(s.activeTexture(D),et=D)}function U(D,$,rt){rt===void 0&&(et===null?rt=s.TEXTURE0+Y-1:rt=et);let ct=gt[rt];ct===void 0&&(ct={type:void 0,texture:void 0},gt[rt]=ct),(ct.type!==D||ct.texture!==$)&&(et!==rt&&(s.activeTexture(rt),et=rt),s.bindTexture(D,$||Ht[D]),ct.type=D,ct.texture=$)}function ni(){let D=gt[et];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ce(){try{s.compressedTexImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Ne(){try{s.compressedTexImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function ut(){try{s.texSubImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Ke(){try{s.texSubImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function qt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function jt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function P(){try{s.texStorage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function H(){try{s.texImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function st(){try{s.texImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Q(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function dt(D,$){d[D]!==$&&(s.pixelStorei(D,$),d[D]=$)}function xt(D){Z.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function K(D){St.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),St.copy(D))}function J(D,$){let rt=c.get($);rt===void 0&&(rt=new WeakMap,c.set($,rt));let ct=rt.get(D);ct===void 0&&(ct=s.getUniformBlockIndex($,D.name),s.uniformBlockBinding($,ct,ct),rt.set(D,ct))}function pt(D,$,rt){let Mt=c.get($).get(D);l[Mt]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt)}function Dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,gt={},u={},l={},f=new WeakMap,m=[],y=null,p=!1,x=null,_=null,S=null,M=null,R=null,E=null,v=null,b=new lt(0,0,0),L=0,C=!1,I=null,O=null,N=null,B=null,k=null,Z.set(0,0,s.canvas.width,s.canvas.height),St.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Vt,bindFramebuffer:Be,getBoundFramebuffer:Wt,drawBuffers:oe,useProgram:ve,setBlending:ht,setMaterial:It,setFlipSided:_t,setCullFace:ee,setLineWidth:kt,setPolygonOffset:le,setScissorTest:de,activeTexture:be,bindTexture:U,unbindTexture:ni,compressedTexImage2D:ce,compressedTexImage3D:Ne,texImage2D:H,texImage3D:st,pixelStorei:dt,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:pt,texStorage2D:P,texStorage3D:T,texSubImage2D:ut,texSubImage3D:Ke,compressedTexSubImage2D:qt,compressedTexSubImage3D:jt,scissor:xt,viewport:K,reset:Dt}}function wM(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return p?new OffscreenCanvas(P,T):so("canvas")}function _(P,T,H){let st=1,Q=jt(P);if((Q.width>H||Q.height>H)&&(st=H/Math.max(Q.width,Q.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let dt=Math.floor(st*Q.width),xt=Math.floor(st*Q.height);u===void 0&&(u=x(dt,xt));let K=T?x(dt,xt):u;return K.width=dt,K.height=xt,K.getContext("2d").drawImage(P,0,0,dt,xt),Zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+dt+"x"+xt+")."),K}else return"data"in P&&Zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function S(P){return P.type===Gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(P,T,H,st,Q,dt=!1){if(P!==null){if(s[P]!==void 0)return s[P];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===s.RED&&(H===s.FLOAT&&(K=s.R32F),H===s.HALF_FLOAT&&(K=s.R16F),H===s.UNSIGNED_BYTE&&(K=s.R8),H===s.UNSIGNED_SHORT&&xt&&(K=xt.R16_EXT),H===s.SHORT&&xt&&(K=xt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.R8UI),H===s.UNSIGNED_SHORT&&(K=s.R16UI),H===s.UNSIGNED_INT&&(K=s.R32UI),H===s.BYTE&&(K=s.R8I),H===s.SHORT&&(K=s.R16I),H===s.INT&&(K=s.R32I)),T===s.RG&&(H===s.FLOAT&&(K=s.RG32F),H===s.HALF_FLOAT&&(K=s.RG16F),H===s.UNSIGNED_BYTE&&(K=s.RG8),H===s.UNSIGNED_SHORT&&xt&&(K=xt.RG16_EXT),H===s.SHORT&&xt&&(K=xt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RG8UI),H===s.UNSIGNED_SHORT&&(K=s.RG16UI),H===s.UNSIGNED_INT&&(K=s.RG32UI),H===s.BYTE&&(K=s.RG8I),H===s.SHORT&&(K=s.RG16I),H===s.INT&&(K=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGB8UI),H===s.UNSIGNED_SHORT&&(K=s.RGB16UI),H===s.UNSIGNED_INT&&(K=s.RGB32UI),H===s.BYTE&&(K=s.RGB8I),H===s.SHORT&&(K=s.RGB16I),H===s.INT&&(K=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),H===s.UNSIGNED_INT&&(K=s.RGBA32UI),H===s.BYTE&&(K=s.RGBA8I),H===s.SHORT&&(K=s.RGBA16I),H===s.INT&&(K=s.RGBA32I)),T===s.RGB&&(H===s.UNSIGNED_SHORT&&xt&&(K=xt.RGB16_EXT),H===s.SHORT&&xt&&(K=xt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),T===s.RGBA){let J=dt?no:pe.getTransfer(Q);H===s.FLOAT&&(K=s.RGBA32F),H===s.HALF_FLOAT&&(K=s.RGBA16F),H===s.UNSIGNED_BYTE&&(K=J===Ae?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&xt&&(K=xt.RGBA16_EXT),H===s.SHORT&&xt&&(K=xt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(P,T){let H;return P?T===null||T===Vi||T===_r?H=s.DEPTH24_STENCIL8:T===Gi?H=s.DEPTH32F_STENCIL8:T===va&&(H=s.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===_r?H=s.DEPTH_COMPONENT24:T===Gi?H=s.DEPTH_COMPONENT32F:T===va&&(H=s.DEPTH_COMPONENT16),H}function b(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Re&&P.minFilter!==je?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){let T=new WeakRef(P);i.get(P).__ref=T,m.add(T),y.register(P,T,T)}function C(P){let T=i.get(P).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function I(P){N(P.target)}function O(P){B(P.target)}function N(P){P.removeEventListener("dispose",I),C(P),Y(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function B(P){P.removeEventListener("dispose",O),C(P),j(P)}function k(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):N(T))}m.clear(),d.clear()}function Y(P){let T=i.get(P);if(T.__webglInit===void 0)return;let H=P.source,st=f.get(H);if(st){let Q=st[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(P),Object.keys(st).length===0&&f.delete(H)}i.remove(P)}function z(P){let T=i.get(P);s.deleteTexture(T.__webglTexture);let H=P.source,st=f.get(H);delete st[T.__cacheKey],a.memory.textures--}function j(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&N(H),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let dt=0;dt<T.__webglFramebuffer[Q].length;dt++)s.deleteFramebuffer(T.__webglFramebuffer[Q][dt]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=P.textures;for(let Q=0,dt=st.length;Q<dt;Q++){let xt=i.get(st[Q]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(st[Q])}i.remove(P)}let X=0;function et(){X=0}function gt(){return X}function Rt(P){X=P}function Qt(){let P=X;return P>=n.maxTextures&&Zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,P}function Z(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function St(P,T){let H=i.get(P);if(P.isVideoTexture&&Ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let st=P.image;if(st===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function Lt(P,T){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ht(H,P,T);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function Ht(P,T){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ht(H,P,T);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function bt(P,T){let H=i.get(P);if(P.version>0&&H.__version!==P.version){It(H,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}let Vt={[sa]:s.REPEAT,[qn]:s.CLAMP_TO_EDGE,[Kl]:s.MIRRORED_REPEAT},Be={[Re]:s.NEAREST,[bc]:s.NEAREST_MIPMAP_NEAREST,[fd]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[Np]:s.LINEAR_MIPMAP_NEAREST,[ps]:s.LINEAR_MIPMAP_LINEAR},Wt={[Bp]:s.NEVER,[Md]:s.ALWAYS,[kp]:s.LESS,[zo]:s.LEQUAL,[zp]:s.EQUAL,[_d]:s.GEQUAL,[Hp]:s.GREATER,[Vp]:s.NOTEQUAL};function oe(P,T){let H=T.magFilter,st=T.minFilter;if(T.type===Gi&&T.format!==Xn&&T.format!==jn&&t.has("OES_texture_float_linear")===!1&&((H!==Re||st!==Re&&st!==bc)&&gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Re,st=st!==Re&&st!==je&&T.mipmaps.length>0?bc:Re),s.texParameteri(P,s.TEXTURE_WRAP_S,Vt[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Vt[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Vt[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Be[H]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Be[st]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Re||T.minFilter!==fd&&T.minFilter!==ps||T.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ve(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),L(T));let st=T.source,Q=f.get(st);Q===void 0&&(Q={},f.set(st,Q));let dt=Z(T);if(dt!==P.__cacheKey){Q[dt]===void 0&&(Q[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[dt].usedTimes++;let xt=Q[P.__cacheKey];xt!==void 0&&(Q[P.__cacheKey].usedTimes--,xt.usedTimes===0&&z(T)),P.__cacheKey=dt,P.__webglTexture=Q[dt].texture}return H}function tt(P,T,H){return Math.floor(Math.floor(P/H)/T)}function ft(P,T,H,st){let dt=P.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,st,T.data);else{dt.sort((Dt,D)=>Dt.start-D.start);let xt=0;for(let Dt=1;Dt<dt.length;Dt++){let D=dt[xt],$=dt[Dt],rt=D.start+D.count,ct=tt($.start,T.width,4),Mt=tt(D.start,T.width,4);$.start<=rt+1&&ct===Mt&&tt($.start+$.count-1,T.width,4)===ct?D.count=Math.max(D.count,$.start+$.count-D.start):(++xt,dt[xt]=$)}dt.length=xt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Dt=0,D=dt.length;Dt<D;Dt++){let $=dt[Dt],rt=Math.floor($.start/4),ct=Math.ceil($.count/4),Mt=rt%T.width,wt=Math.floor(rt/T.width),$t=ct,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(s.TEXTURE_2D,0,Mt,wt,$t,at,H,st,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt)}}function ht(P,T,H){let st=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=s.TEXTURE_3D);let Q=ve(P,T),dt=T.source;e.bindTexture(st,P.__webglTexture,s.TEXTURE0+H);let xt=i.get(dt);if(dt.version!==xt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let at=pe.getPrimaries(pe.workingColorSpace),ne=T.colorSpace===ms?null:pe.getPrimaries(T.colorSpace),Bt=T.colorSpace===ms||at===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let J=_(T.image,!1,n.maxTextureSize);J=qt(T,J);let pt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),D=E(T.internalFormat,pt,Dt,T.normalized,T.colorSpace,T.isVideoTexture);oe(st,T);let $,rt=T.mipmaps,ct=T.isVideoTexture!==!0,Mt=xt.__version===void 0||Q===!0,wt=dt.dataReady,$t=b(T,J);if(T.isDepthTexture)D=v(T.format===jn,T.type),Mt&&(ct?e.texStorage2D(s.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,D,J.width,J.height,0,pt,Dt,null));else if(T.isDataTexture)if(rt.length>0){ct&&Mt&&e.texStorage2D(s.TEXTURE_2D,$t,D,rt[0].width,rt[0].height);for(let at=0,ne=rt.length;at<ne;at++)$=rt[at],ct?wt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,$.width,$.height,pt,Dt,$.data):e.texImage2D(s.TEXTURE_2D,at,D,$.width,$.height,0,pt,Dt,$.data);T.generateMipmaps=!1}else ct?(Mt&&e.texStorage2D(s.TEXTURE_2D,$t,D,J.width,J.height),wt&&ft(T,J,pt,Dt)):e.texImage2D(s.TEXTURE_2D,0,D,J.width,J.height,0,pt,Dt,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,D,rt[0].width,rt[0].height,J.depth);for(let at=0,ne=rt.length;at<ne;at++)if($=rt[at],T.format!==cn)if(pt!==null)if(ct){if(wt)if(T.layerUpdates.size>0){let Bt=Rd($.width,$.height,T.format,T.type);for(let Et of T.layerUpdates){let re=$.data.subarray(Et*Bt/$.data.BYTES_PER_ELEMENT,(Et+1)*Bt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,Et,$.width,$.height,1,pt,re)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,J.depth,pt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,D,$.width,$.height,J.depth,0,$.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?wt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,J.depth,pt,Dt,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,D,$.width,$.height,J.depth,0,pt,Dt,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ct&&Mt&&e.texStorage2D(s.TEXTURE_2D,$t,D,rt[0].width,rt[0].height);for(let at=0,ne=rt.length;at<ne;at++)$=rt[at],T.format!==cn?pt!==null?ct?wt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,$.width,$.height,pt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,at,D,$.width,$.height,0,$.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?wt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,$.width,$.height,pt,Dt,$.data):e.texImage2D(s.TEXTURE_2D,at,D,$.width,$.height,0,pt,Dt,$.data)}else if(T.isDataArrayTexture)if(ct){if(Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,D,J.width,J.height,J.depth),wt)if(T.layerUpdates.size>0){let at=Rd(J.width,J.height,T.format,T.type);for(let ne of T.layerUpdates){let Bt=J.data.subarray(ne*at/J.data.BYTES_PER_ELEMENT,(ne+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,J.width,J.height,1,pt,Dt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pt,Dt,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,pt,Dt,J.data);else if(T.isData3DTexture)ct?(Mt&&e.texStorage3D(s.TEXTURE_3D,$t,D,J.width,J.height,J.depth),wt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pt,Dt,J.data)):e.texImage3D(s.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,pt,Dt,J.data);else if(T.isFramebufferTexture){if(Mt)if(ct)e.texStorage2D(s.TEXTURE_2D,$t,D,J.width,J.height);else{let at=J.width,ne=J.height;for(let Bt=0;Bt<$t;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,D,at,ne,0,pt,Dt,null),at>>=1,ne>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let at=s.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==at){at.appendChild(J),d.add(T),at.onpaint=re=>{let si=re.changedElements;for(let Rn of d)si.includes(Rn.image)&&(Rn.needsUpdate=!0)},at.requestPaint();return}let ne;try{ne=at.getElementImageDefaultSize(J)}catch(re){if(re.name!=="InvalidStateError")throw re;at.requestPaint();return}let Bt=Math.ceil(ne.width),Et=Math.ceil(ne.height);if(Bt===0||Et===0)return;(Mt||P.__width!==Bt||P.__height!==Et)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Bt,Et,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Bt,P.__height=Et),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Bt,height:Et}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&Mt){let at=jt(rt[0]);e.texStorage2D(s.TEXTURE_2D,$t,D,at.width,at.height)}for(let at=0,ne=rt.length;at<ne;at++)$=rt[at],ct?wt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,pt,Dt,$):e.texImage2D(s.TEXTURE_2D,at,D,pt,Dt,$);T.generateMipmaps=!1}else if(ct){if(Mt){let at=jt(J);e.texStorage2D(s.TEXTURE_2D,$t,D,at.width,at.height)}wt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,Dt,J)}else e.texImage2D(s.TEXTURE_2D,0,D,pt,Dt,J);S(T)&&T.mipmapsAutoUpdate===!0&&M(st),xt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function It(P,T,H){if(T.image.length!==6)return;let st=ve(P,T),Q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);let dt=i.get(Q);if(Q.version!==dt.__version||st===!0){e.activeTexture(s.TEXTURE0+H);let xt=pe.getPrimaries(pe.workingColorSpace),K=T.colorSpace===ms?null:pe.getPrimaries(T.colorSpace),J=T.colorSpace===ms||xt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Dt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Et=0;Et<6;Et++)!pt&&!Dt?D[Et]=_(T.image[Et],!0,n.maxCubemapSize):D[Et]=Dt?T.image[Et].image:T.image[Et],D[Et]=qt(T,D[Et]);let $=D[0],rt=r.convert(T.format,T.colorSpace),ct=r.convert(T.type),Mt=E(T.internalFormat,rt,ct,T.normalized,T.colorSpace),wt=T.isVideoTexture!==!0,$t=dt.__version===void 0||st===!0,at=Q.dataReady,ne=b(T,$);oe(s.TEXTURE_CUBE_MAP,T);let Bt;if(T.isDepthTexture){if(Mt=v(T.format===jn,T.type),$t)if(wt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Mt,$.width,$.height);else for(let Et=0;Et<6;Et++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Mt,$.width,$.height,0,rt,ct,null)}else if(pt){wt&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ne,Mt,$.width,$.height);for(let Et=0;Et<6;Et++){Bt=D[Et].mipmaps;for(let re=0;re<Bt.length;re++){let si=Bt[re];T.format!==cn?rt!==null?wt?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,0,0,si.width,si.height,rt,si.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,Mt,si.width,si.height,0,si.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,0,0,si.width,si.height,rt,ct,si.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,Mt,si.width,si.height,0,rt,ct,si.data)}}}else{if(Bt=T.mipmaps,wt&&$t){Bt.length>0&&ne++;let Et=jt(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ne,Mt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Dt){wt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,D[Et].width,D[Et].height,rt,ct,D[Et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Mt,D[Et].width,D[Et].height,0,rt,ct,D[Et].data);for(let re=0;re<Bt.length;re++){let Rn=Bt[re].image[Et].image;wt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,0,0,Rn.width,Rn.height,rt,ct,Rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,Mt,Rn.width,Rn.height,0,rt,ct,Rn.data)}}else{wt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,rt,ct,D[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Mt,rt,ct,D[Et]);for(let re=0;re<Bt.length;re++){let si=Bt[re];wt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,0,0,rt,ct,si.image[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,Mt,rt,ct,si.image[Et])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),dt.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _t(P,T,H,st,Q,dt){let xt=r.convert(H.format,H.colorSpace),K=r.convert(H.type),J=E(H.internalFormat,xt,K,H.normalized,H.colorSpace),pt=i.get(T),Dt=i.get(H);if(Dt.__renderTarget=T,!pt.__hasExternalTextures){let D=Math.max(1,T.width>>dt),$=Math.max(1,T.height>>dt);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,dt,J,D,$,T.depth,0,xt,K,null):e.texImage2D(Q,dt,J,D,$,0,xt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ut(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Q,Dt.__webglTexture,0,Ne(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,Q,Dt.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(P,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let st=T.depthTexture,Q=st&&st.isDepthTexture?st.type:null,dt=v(T.stencilBuffer,Q),xt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne(T),dt,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne(T),dt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,dt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,P)}else{let st=T.textures;for(let Q=0;Q<st.length;Q++){let dt=st[Q],xt=r.convert(dt.format,dt.colorSpace),K=r.convert(dt.type),J=E(dt.internalFormat,xt,K,dt.normalized,dt.colorSpace);ut(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne(T),J,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne(T),J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(P,T,H){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(T.depthTexture);Q.__renderTarget=T;let dt=st?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||dt.width!==T.width||dt.height!==T.height)&&(dt.width=T.width,dt.height=T.height,T.depthTexture.needsUpdate=!0),st?bt(T.depthTexture,0):St(T.depthTexture,0);let xt=Q.__webglTexture,K=Ne(T),J=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,pt=T.depthTexture.format===jn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xn)ut(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,J,xt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,pt,J,xt,0);else if(T.depthTexture.format===jn)ut(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,J,xt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,pt,J,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(P){let T=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",Q)};st.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=st}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)kt(T.__webglFramebuffer[st],P,st);else P.texture.mipmaps.length>0?kt(T.__webglFramebuffer[0],P,0):kt(T.__webglFramebuffer,P,0);else if(H){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=s.createRenderbuffer(),ee(T.__webglDepthbuffer[st],P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,dt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ee(T.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function de(P,T,H){let st=i.get(P);T!==void 0&&_t(st.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&le(P)}function be(P){let T=P.texture,H=i.get(P),st=i.get(T);P.addEventListener("dispose",O),L(P);let Q=P.textures,dt=P.isWebGLCubeRenderTarget===!0,xt=Q.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=T.version,a.memory.textures++),dt){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let J=0;J<T.mipmaps.length;J++)H.__webglFramebuffer[K][J]=s.createFramebuffer()}else H.__webglFramebuffer[K]=s.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)H.__webglFramebuffer[K]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(xt)for(let K=0,J=Q.length;K<J;K++){let pt=i.get(Q[K]);pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&ut(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let J=Q[K];H.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let pt=r.convert(J.format,J.colorSpace),Dt=r.convert(J.type),D=E(J.internalFormat,pt,Dt,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),$=Ne(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,D,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,H.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ee(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),oe(s.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)_t(H.__webglFramebuffer[K][J],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else _t(H.__webglFramebuffer[K],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(T)?M(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let K=0,J=Q.length;K<J;K++){let pt=Q[K],Dt=i.get(pt),D=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Dt.__webglTexture),oe(D,pt),_t(H.__webglFramebuffer,P,pt,s.COLOR_ATTACHMENT0+K,D,0),S(pt)&&M(D)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),oe(K,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)_t(H.__webglFramebuffer[J],P,T,s.COLOR_ATTACHMENT0,K,J);else _t(H.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,K,0);S(T)?M(K):T.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&le(P)}function U(P){let T=P.textures;for(let H=0,st=T.length;H<st;H++){let Q=T[H];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let dt=R(P),xt=i.get(Q).__webglTexture;e.bindTexture(dt,xt),M(dt),e.unbindTexture()}}}let ni=[];function ce(P){if(P.samples>0){if(ut(P)===!1){let T=P.textures,H=P.width,st=P.height,Q=s.COLOR_BUFFER_BIT,dt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(P),K=T.length>1;if(K)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let Dt=i.get(T[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Dt,0)}s.blitFramebuffer(0,0,H,st,0,0,H,st,Q,s.NEAREST),l===!0&&(ni.length=0,ni.push(s.COLOR_ATTACHMENT0+pt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ni.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ni))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let Dt=i.get(T[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Dt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ne(P){return Math.min(n.maxSamples,P.samples)}function ut(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function qt(P,T){let H=P.colorSpace,st=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==io&&H!==ms&&(pe.getTransfer(H)===Ae?(st!==cn||Q!==Zi)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",H)),T}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=et,this.getTextureUnits=gt,this.setTextureUnits=Rt,this.setTexture2D=St,this.setTexture2DArray=Lt,this.setTexture3D=Ht,this.setTextureCube=bt,this.rebindTextures=de,this.setupRenderTarget=be,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ut,this.dispose=k}function EM(s,t){function e(i,n=ms){let r,a=pe.getTransfer(n);if(i===Zi)return s.UNSIGNED_BYTE;if(i===Ec)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Tc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===gd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===xd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===pd)return s.BYTE;if(i===md)return s.SHORT;if(i===va)return s.UNSIGNED_SHORT;if(i===wc)return s.INT;if(i===Vi)return s.UNSIGNED_INT;if(i===Gi)return s.FLOAT;if(i===ln)return s.HALF_FLOAT;if(i===vd)return s.ALPHA;if(i===yd)return s.RGB;if(i===cn)return s.RGBA;if(i===Xn)return s.DEPTH_COMPONENT;if(i===jn)return s.DEPTH_STENCIL;if(i===Ac)return s.RED;if(i===Rc)return s.RED_INTEGER;if(i===Gs)return s.RG;if(i===Cc)return s.RG_INTEGER;if(i===Pc)return s.RGBA_INTEGER;if(i===No||i===Fo||i===Uo||i===Oo)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ic||i===Lc||i===Dc||i===Nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===Uc||i===Oc||i===Bc||i===kc||i===Bo||i===zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fc||i===Uc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return r.COMPRESSED_R11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Bo)return r.COMPRESSED_RG11_EAC;if(i===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hc||i===Vc||i===Gc||i===Wc||i===qc||i===Xc||i===Yc||i===$c||i===Zc||i===Kc||i===Jc||i===jc||i===Qc||i===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eh||i===ih||i===nh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===eh)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===rh||i===ko||i===ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var TM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AM=`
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

}`,Bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new se({vertexShader:TM,fragmentShader:AM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends Yn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,y=typeof XRWebGLBinding<"u",p=new Bd,x={},_=e.getContextAttributes(),S=null,M=null,R=[],E=[],v=new nt,b=null,L=null,C=new vi;C.viewport=new Se;let I=new vi;I.viewport=new Se;let O=[C,I],N=new Sc,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let St=R[Z];return St===void 0&&(St=new la,R[Z]=St),St.getTargetRaySpace()},this.getControllerGrip=function(Z){let St=R[Z];return St===void 0&&(St=new la,R[Z]=St),St.getGripSpace()},this.getHand=function(Z){let St=R[Z];return St===void 0&&(St=new la,R[Z]=St),St.getHandSpace()};function Y(Z){let St=E.indexOf(Z.inputSource);if(St===-1)return;let Lt=R[St];Lt!==void 0&&(Lt.update(Z.inputSource,Z.frame,c||a),Lt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){n.removeEventListener("select",Y),n.removeEventListener("selectstart",Y),n.removeEventListener("selectend",Y),n.removeEventListener("squeeze",Y),n.removeEventListener("squeezestart",Y),n.removeEventListener("squeezeend",Y),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",j);for(let Z=0;Z<R.length;Z++){let St=E[Z];St!==null&&(E[Z]=null,R[Z].disconnect(St))}B=null,k=null,p.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(S),f=null,u=null,d=null,n=null,M=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",Y),n.addEventListener("selectstart",Y),n.addEventListener("selectend",Y),n.addEventListener("squeeze",Y),n.addEventListener("squeezestart",Y),n.addEventListener("squeezeend",Y),n.addEventListener("end",z),n.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Ht=null,bt=null;_.depth&&(bt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=_.stencil?jn:Xn,Ht=_.stencil?_r:Vi);let Vt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Vt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ei(u.textureWidth,u.textureHeight,{format:cn,type:Zi,depthTexture:new rn(u.textureWidth,u.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Lt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ei(f.framebufferWidth,f.framebufferHeight,{format:cn,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Qt.setContext(n),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(Z){for(let St=0;St<Z.removed.length;St++){let Lt=Z.removed[St],Ht=E.indexOf(Lt);Ht>=0&&(E[Ht]=null,R[Ht].disconnect(Lt))}for(let St=0;St<Z.added.length;St++){let Lt=Z.added[St],Ht=E.indexOf(Lt);if(Ht===-1){for(let Vt=0;Vt<R.length;Vt++)if(Vt>=E.length){E.push(Lt),Ht=Vt;break}else if(E[Vt]===null){E[Vt]=Lt,Ht=Vt;break}if(Ht===-1)break}let bt=R[Ht];bt&&bt.connect(Lt)}}function X(Z,St){St===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(St.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let St=Z.near,Lt=Z.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(Lt=p.depthFar)),N.near=I.near=C.near=St,N.far=I.far=C.far=Lt,(B!==N.near||k!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,k=N.far),N.layers.mask=Z.layers.mask|6,C.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let Ht=Z.parent,bt=N.cameras;X(N,Ht);for(let Vt=0;Vt<bt.length;Vt++)X(bt[Vt],Ht);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),et(Z,N,Ht)};function et(Z,St,Lt){Lt===null?Z.matrix.copy(St.matrixWorld):(Z.matrix.copy(Lt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(St.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(St.projectionMatrix),Z.projectionMatrixInverse.copy(St.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=jl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Z){return x[Z]};let gt=null;function Rt(Z,St){if(h=St.getViewerPose(c||a),m=St,h!==null){let Lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ht=!1;Lt.length!==N.cameras.length&&(N.cameras.length=0,Ht=!0);for(let Wt=0;Wt<Lt.length;Wt++){let oe=Lt[Wt],ve=null;if(f!==null)ve=f.getViewport(oe);else{let ft=d.getViewSubImage(u,oe);ve=ft.viewport,Wt===0&&(t.setRenderTargetTextures(M,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(M))}let tt=O[Wt];tt===void 0&&(tt=new vi,tt.layers.enable(Wt),tt.viewport=new Se,O[Wt]=tt),tt.matrix.fromArray(oe.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(oe.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ve.x,ve.y,ve.width,ve.height),Wt===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ht===!0&&N.cameras.push(tt)}let bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Wt=d.getDepthInformation(Lt[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,n.renderState)}if(bt&&bt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Wt=0;Wt<Lt.length;Wt++){let oe=Lt[Wt].camera;if(oe){let ve=x[oe];ve||(ve=new po,x[oe]=ve);let tt=d.getCameraImage(oe);ve.sourceTexture=tt}}}}for(let Lt=0;Lt<R.length;Lt++){let Ht=E[Lt],bt=R[Lt];Ht!==null&&bt!==void 0&&bt.update(Ht,St,c||a)}gt&&gt(Z,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),m=null}let Qt=new b0;Qt.setAnimationLoop(Rt),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},RM=new Ut,D0=new Yt;D0.set(-1,0,0,0,1,0,0,0,1);function CM(s,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function i(p,x){x.color.getRGB(p.fogColor.value,Ed(s)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function n(p,x,_,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),d(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),u(p,x),x.isMeshPhysicalMaterial&&f(p,x,M)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),y(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,_,S):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Si&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Si&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let _=t.get(x),S=_.envMap,M=_.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(RM.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(D0),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,_,S){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*_,p.scale.value=S*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function d(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function u(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,_){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Si&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function y(p,x){let _=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function PM(s,t,e,i){let n={},r={};function a(_,S){let M=S.program;i.uniformBlockBinding(_,M,n[_.id])}function o(_,S){let M=n[_.id];M===void 0&&(m(_),M=l(_),n[_.id]=M,_.addEventListener("dispose",p));let R=S.program;i.updateUBOMapping(_,R);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let S=s.createBuffer(),M=_.__size,R=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,R),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(_){let S=n[_.id],M=_.uniforms,R=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,v=M.length;E<v;E++){let b=M[E];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)h(b[L],E,L,R);else h(b,E,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,S,M,R){if(u(_,S,M,R)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let L=0;L<v.length;L++){let C=v[L],I=y(C,!0);d(C,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,_.__data)}}function d(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function u(_,S,M,R){let E=_.value,v=S+"_"+M;if(Array.isArray(E)){R[v]===void 0&&(R[v]=[]);let b=R[v],L=!1;for(let C=0;C<E.length;C++)f(E[C],b,C)===!0&&(L=!0);return L}return f(E,R,v)}function f(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let R=S[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(_){let S=_.uniforms,M=0,R=16;for(let v=0,b=S.length;v<b;v++){let L=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,I=L.length;C<I;C++){let O=L[C],N=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(S[v])||Array.isArray(O.value),k=M;for(let z=0,j=N.length;z<j;z++){let X=N[z],et=y(X,B),gt=M%R,Rt=gt%et.boundary,Qt=gt+Rt;M+=Rt,Qt!==0&&R-Qt<et.storage&&(M+=R-Qt),z===0&&(k=M),M+=et.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((M-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let E=M%R;return E>0&&(M+=R-E),_.__size=M,_.__cache={},this}function y(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let S=_.target;S.removeEventListener("dispose",p),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function x(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:x}}var IM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function LM(){return ts===null&&(ts=new dr(IM,16,16,Gs,ln),ts.name="DFG_LUT",ts.minFilter=je,ts.magFilter=je,ts.wrapS=qn,ts.wrapT=qn,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var ph=class{constructor(t={}){let{canvas:e=Wp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=f,p=new Set([Pc,Cc,Rc]),x=new Set([Zi,Vi,va,_r,Ec,Tc]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,v=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,O=null,N=null,B=null,k=null;this._outputColorSpace=zi;let Y=0,z=0,j=null,X=-1,et=null,gt=new Se,Rt=new Se,Qt=null,Z=new lt(0),St=0,Lt=e.width,Ht=e.height,bt=1,Vt=null,Be=null,Wt=new Se(0,0,Lt,Ht),oe=new Se(0,0,Lt,Ht),ve=!1,tt=new Fs,ft=new nc,ht=!1,It=!1,_t=new Ut,ee=new w,kt=new Se,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function be(){return j===null?bt:1}let U=i;function ni(A,F){return e.getContext(A,F)}let ce,Ne,ut,Ke,qt,jt,P,T,H,st,Q,dt,xt,K,J,pt,Dt,D,$,rt,ct,Mt,wt;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),U===null){let F="webgl2";if(U=ni(F,A),U===null)throw ni(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(A){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Xt("WebGLRenderer: "+A.message),A}function $t(){ce=new G1(U),ce.init(),ct=new EM(U,ce),Ne=new L1(U,ce,t,ct),ut=new bM(U,ce),Ne.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),N=U.createFramebuffer(),B=U.createFramebuffer(),k=U.createFramebuffer(),Ke=new X1(U),qt=new cM,jt=new wM(U,ce,ut,qt,Ne,ct,Ke),P=new V1(C),T=new qx(U),Mt=new P1(U,T),H=new W1(U,T,Ke,Mt),st=new $1(U,H,T,Mt,Ke),D=new Y1(U,Ne,jt),J=new D1(qt),Q=new lM(C,P,ce,Ne,Mt,J),dt=new CM(C,qt),xt=new uM,K=new xM(ce),Dt=new C1(C,P,ut,st,m,l),pt=new SM(C,st,Ne),wt=new PM(U,Ke,Ne,ut),$=new I1(U,ce,Ke),rt=new q1(U,ce,Ke),Ke.programs=Q.programs,C.capabilities=Ne,C.extensions=ce,C.properties=qt,C.renderLists=xt,C.shadowMap=pt,C.state=ut,C.info=Ke}y!==Zi&&(L=new K1(y,e.width,e.height,o,n,r));let at=new kd(C,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(A){A===void 0||A===bt||(bt=A,this.setSize(Lt,Ht,!1))},this.getSize=function(A){return A.set(Lt,Ht)},this.setSize=function(A,F,q=!0){if(at.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=A,Ht=F,e.width=Math.floor(A*bt),e.height=Math.floor(F*bt),q===!0&&(e.style.width=A+"px",e.style.height=F+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Lt*bt,Ht*bt).floor()},this.setDrawingBufferSize=function(A,F,q){Lt=A,Ht=F,bt=q,e.width=Math.floor(A*q),e.height=Math.floor(F*q),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(y===Zi){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(gt)},this.getViewport=function(A){return A.copy(Wt)},this.setViewport=function(A,F,q,V){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,F,q,V),ut.viewport(gt.copy(Wt).multiplyScalar(be()).round())},this.getScissor=function(A){return A.copy(oe)},this.setScissor=function(A,F,q,V){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,F,q,V),ut.scissor(Rt.copy(oe).multiplyScalar(be()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(A){ut.setScissorTest(ve=A)},this.setOpaqueSort=function(A){Vt=A},this.setTransparentSort=function(A){Be=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,q=!0){let V=0;if(A){let G=!1;if(j!==null){let vt=j.texture.format;G=p.has(vt)}if(G){let vt=j.texture.type,Nt=x.has(vt),yt=Dt.getClearColor(),At=Dt.getClearAlpha(),zt=yt.r,Jt=yt.g,fe=yt.b;Nt?(_[0]=zt,_[1]=Jt,_[2]=fe,_[3]=At,U.clearBufferuiv(U.COLOR,0,_)):(S[0]=zt,S[1]=Jt,S[2]=fe,S[3]=At,U.clearBufferiv(U.COLOR,0,S))}else V|=U.COLOR_BUFFER_BIT}F&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),L!==null&&L.dispose(),Dt.dispose(),xt.dispose(),K.dispose(),jt.dispose(),qt.dispose(),P.dispose(),st.dispose(),H.dispose(),Mt.dispose(),wt.dispose(),Q.dispose(),at.dispose(),at.removeEventListener("sessionstart",bf),at.removeEventListener("sessionend",wf),nr.stop()};function ne(A){A.preventDefault(),Sd("WebGLRenderer: Context Lost."),I=!0}function Bt(){Sd("WebGLRenderer: Context Restored."),I=!1;let A=Ke.autoReset,F=pt.enabled,q=pt.autoUpdate,V=pt.needsUpdate,G=pt.type;$t(),Ke.autoReset=A,pt.enabled=F,pt.autoUpdate=q,pt.needsUpdate=V,pt.type=G}function Et(A){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){let F=A.target;F.removeEventListener("dispose",re),si(F)}function si(A){Rn(A),qt.remove(A)}function Rn(A){let F=qt.get(A).programs;F!==void 0&&(F.forEach(function(q){Q.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,q,V,G,vt){F===null&&(F=le);let Nt=G.isMesh&&G.matrixWorld.determinantAffine()<0,yt=Cg(A,F,q,V,G);ut.setMaterial(V,Nt);let At=q.index,zt=1;if(V.wireframe===!0){if(At=H.getWireframeAttribute(q),At===void 0)return;zt=2}let Jt=q.drawRange,fe=q.attributes.position,Ot=Jt.start*zt,he=(Jt.start+Jt.count)*zt;vt!==null&&(Ot=Math.max(Ot,vt.start*zt),he=Math.min(he,(vt.start+vt.count)*zt)),At!==null?(Ot=Math.max(Ot,0),he=Math.min(he,At.count)):fe!=null&&(Ot=Math.max(Ot,0),he=Math.min(he,fe.count));let Je=he-Ot;if(Je<0||Je===1/0)return;Mt.setup(G,V,yt,q,At);let Ue,Fe=$;if(At!==null&&(Ue=T.get(At),Fe=rt,Fe.setIndex(Ue)),G.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*be()),Fe.setMode(U.LINES)):Fe.setMode(U.TRIANGLES);else if(G.isLine){let Ci=V.linewidth;Ci===void 0&&(Ci=1),ut.setLineWidth(Ci*be()),G.isLineSegments?Fe.setMode(U.LINES):G.isLineLoop?Fe.setMode(U.LINE_LOOP):Fe.setMode(U.LINE_STRIP)}else G.isPoints?Fe.setMode(U.POINTS):G.isSprite&&Fe.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Fe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ci=G._multiDrawStarts,Ft=G._multiDrawCounts,ki=G._multiDrawCount,Ee=At?T.get(At).bytesPerElement:1,sr=qt.get(V).currentProgram.getUniforms();for(let Pi=0;Pi<ki;Pi++)sr.setValue(U,"_gl_DrawID",Pi),Fe.render(Ci[Pi]/Ee,Ft[Pi])}else if(G.isInstancedMesh)Fe.renderInstances(Ot,Je,G.count);else if(q.isInstancedBufferGeometry){let Ci=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ft=Math.min(q.instanceCount,Ci);Fe.renderInstances(Ot,Je,Ft)}else Fe.render(Ot,Je)};function Sf(A,F,q,V){O!==null&&A.isNodeMaterial&&O.setObject(V,A),ht===!0&&J.setState(A,q,!1),A.transparent===!0&&A.side===Pe&&A.forceSinglePass===!1?(A.side=Si,A.needsUpdate=!0,qa(A,F,V),A.side=Zn,A.needsUpdate=!0,qa(A,F,V),A.side=Pe):qa(A,F,V)}this.compile=function(A,F,q=null){q===null&&(q=A),O!==null&&O.renderStart(A,F,q),E=K.get(q),E.init(F),b.push(E),q.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),A!==q&&A.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),It=this.localClippingEnabled,ht=J.init(this.clippingPlanes,It),ht===!0&&J.setGlobalState(this.clippingPlanes,F),O!==null&&pt.render(E.state.shadowsArray,q,F);let V=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let vt=G.material;if(vt)if(Array.isArray(vt))for(let Nt=0;Nt<vt.length;Nt++){let yt=vt[Nt];Sf(yt,q,F,G),V.add(yt)}else Sf(vt,q,F,G),V.add(vt)}),E=b.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(A,F,q=null){let V=this.compile(A,F,q);return new Promise(G=>{function vt(){if(V.forEach(function(Nt){let At=qt.get(Nt).currentProgram;(At===void 0||At.isReady())&&V.delete(Nt)}),V.size===0){G(A);return}setTimeout(vt,10)}ce.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let pu=null;function Ag(A){pu&&pu(A)}function bf(){nr.stop()}function wf(){nr.start()}let nr=new b0;nr.setAnimationLoop(Ag),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(A){pu=A,at.setAnimationLoop(A),A===null?nr.stop():nr.start()},at.addEventListener("sessionstart",bf),at.addEventListener("sessionend",wf),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(A,F);let q=at.enabled===!0&&at.isPresenting===!0,V=L!==null&&(j===null||q)&&L.begin(C,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(F),F=at.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,F,j),E=K.get(A,b.length),E.init(F),E.state.textureUnits=jt.getTextureUnits(),b.push(E),_t.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ft.setFromArrayCamera(F):tt.setFromProjectionMatrix(_t,mn,F.reversedDepth),It=this.localClippingEnabled,ht=J.init(this.clippingPlanes,It),R=xt.get(A,v.length),R.init(),v.push(R),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();Nt!==null&&mu(Nt,F,-1/0,C.sortObjects)}mu(A,F,0,C.sortObjects),R.finish(),O!==null&&O.updateLights(E.state.lightsArray),C.sortObjects===!0&&R.sort(Vt,Be),de=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,de&&Dt.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),ht===!0&&J.beginShadows();let G=E.state.shadowsArray;if(pt.render(G,A,F),ht===!0&&J.endShadows(),(V&&L.hasRenderPass())===!1){let Nt=R.opaque,yt=R.transmissive;if(E.setupLights(),F.isArrayCamera){let At=F.cameras;if(yt.length>0)for(let zt=0,Jt=At.length;zt<Jt;zt++){let fe=At[zt];Tf(Nt,yt,A,fe)}de&&Dt.render(A);for(let zt=0,Jt=At.length;zt<Jt;zt++){let fe=At[zt];Ef(R,A,fe,fe.viewport)}}else yt.length>0&&Tf(Nt,yt,A,F),de&&Dt.render(A),Ef(R,A,F)}j!==null&&z===0&&(jt.updateMultisampleRenderTarget(j),jt.updateRenderTargetMipmap(j)),V&&L.end(C),A.isScene===!0&&A.onAfterRender(C,A,F),Mt.resetDefaultState(),X=-1,et=null,b.pop(),b.length>0?(E=b[b.length-1],jt.setTextureUnits(E.state.textureUnits),ht===!0&&J.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,O!==null&&O.renderEnd()};function mu(A,F,q,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Nt=F.isArrayCamera?ft:tt;if(!A.frustumCulled||A.intersectsFrustum(Nt)){V&&kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_t);let yt=st.update(A),At=A.material;At.visible&&R.push(A,yt,At,q,kt.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Nt=F.isArrayCamera?ft:tt;if(!A.frustumCulled||A.intersectsFrustum(Nt)){let yt=st.update(A),At=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kt.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),kt.copy(yt.boundingSphere.center)),kt.applyMatrix4(A.matrixWorld).applyMatrix4(_t)),Array.isArray(At)){let zt=yt.groups;for(let Jt=0,fe=zt.length;Jt<fe;Jt++){let Ot=zt[Jt],he=At[Ot.materialIndex];he&&he.visible&&R.push(A,yt,he,q,kt.z,Ot,F)}}else At.visible&&R.push(A,yt,At,q,kt.z,null,F)}}}let vt=A.children;for(let Nt=0,yt=vt.length;Nt<yt;Nt++)mu(vt[Nt],F,q,V)}function Ef(A,F,q,V){let{opaque:G,transmissive:vt,transparent:Nt}=A;E.setupLightsView(q),ht===!0&&J.setGlobalState(C.clippingPlanes,q),V&&ut.viewport(gt.copy(V)),G.length>0&&ul(G,F,q),vt.length>0&&ul(vt,F,q),Nt.length>0&&ul(Nt,F,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Tf(A,F,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Ot=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new ei(1,1,{generateMipmaps:!0,type:Ot?ln:Zi,minFilter:ps,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let vt=E.state.transmissionRenderTarget[V.id],Nt=V.viewport||gt;vt.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),At=C.getActiveCubeFace(),zt=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(Z),St=C.getClearAlpha(),St<1&&C.setClearColor(16777215,.5),C.clear(),de&&Dt.render(q);let Jt=C.toneMapping;C.toneMapping=Jn;let fe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),ht===!0&&J.setGlobalState(C.clippingPlanes,V),ul(A,q,V),jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let he=0,Je=F.length;he<Je;he++){let Ue=F[he],{object:Fe,geometry:Ci,material:Ft,group:ki}=Ue;if(Ft.side===Pe&&Fe.layers.test(V.layers)){let Ee=Ft.side;Ft.side=Si,Ft.needsUpdate=!0,Af(Fe,q,V,Ci,Ft,ki),Ft.side=Ee,Ft.needsUpdate=!0,Ot=!0}}Ot===!0&&(jt.updateMultisampleRenderTarget(vt),jt.updateRenderTargetMipmap(vt))}C.setRenderTarget(yt,At,zt),C.setClearColor(Z,St),fe!==void 0&&(V.viewport=fe),C.toneMapping=Jt}function ul(A,F,q){let V=F.isScene===!0?F.overrideMaterial:null;for(let G=0,vt=A.length;G<vt;G++){let Nt=A[G],{object:yt,geometry:At,group:zt}=Nt,Jt=Nt.material;Jt.allowOverride===!0&&V!==null&&(Jt=V),yt.layers.test(q.layers)&&Af(yt,F,q,At,Jt,zt)}}function Af(A,F,q,V,G,vt){O!==null&&G.isNodeMaterial&&O.setObject(A,G),A.onBeforeRender(C,F,q,V,G,vt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(C,F,q,V,A,vt),G.transparent===!0&&G.side===Pe&&G.forceSinglePass===!1?(G.side=Si,G.needsUpdate=!0,C.renderBufferDirect(q,F,V,G,A,vt),G.side=Zn,G.needsUpdate=!0,C.renderBufferDirect(q,F,V,G,A,vt),G.side=Pe):C.renderBufferDirect(q,F,V,G,A,vt),A.onAfterRender(C,F,q,V,G,vt)}function Rf(A){let F=0;for(let q of A)q.texture!==null&&F++;return F}function qa(A,F,q){F.isScene!==!0&&(F=le);let V=qt.get(A),G=E.state.lights,vt=E.state.shadowsArray,Nt=G.state.version,yt=Q.getParameters(A,G.state,vt,F,q,E.state.lightProbeGridArray),At=Q.getProgramCacheKey(yt),zt=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=P.get(A.envMap||V.environment,Jt),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",re),zt=new Map,V.programs=zt,V.programVariants=new Map);let fe=zt.get(At);if(fe!==void 0){if(V.currentProgram===fe&&V.lightsStateVersion===Nt)return Pf(A,yt),fe}else yt.uniforms=Q.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,q,yt),A.onBeforeCompile(yt,C),fe=Q.acquireProgram(yt,At),zt.set(At,fe),V.uniforms=yt.uniforms;let Ot=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=J.uniform),Pf(A,yt),V.needsLights=Ig(A),V.lightsStateVersion=Nt,V.needsLights&&(Ot.ambientLightColor.value=G.state.ambient,Ot.sunLights.value=G.state.sun,Ot.sunLightShadows.value=G.state.sunShadow,Ot.directionalLights.value=G.state.directional,Ot.directionalLightShadows.value=G.state.directionalShadow,Ot.spotLights.value=G.state.spot,Ot.spotLightShadows.value=G.state.spotShadow,Ot.rectAreaLights.value=G.state.rectArea,Ot.ltc_1.value=G.state.rectAreaLTC1,Ot.ltc_2.value=G.state.rectAreaLTC2,Ot.pointLights.value=G.state.point,Ot.pointLightShadows.value=G.state.pointShadow,Ot.hemisphereLights.value=G.state.hemi,Ot.sunShadowMatrix.value=G.state.sunShadowMatrix,Ot.sunShadowCascade.value=G.state.sunShadowCascade,Ot.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ot.spotLightMatrix.value=G.state.spotLightMatrix,Ot.spotLightMap.value=G.state.spotLightMap,Ot.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Rf(E.state.lightProbeGridArray),V.currentProgram=fe,V.uniformsList=null,fe}function Rg(A,F,q,V,G){let vt=qt.get(A),Nt=vt.currentProgram.id+","+V+","+G,yt=vt.programVariants.get(Nt);return yt===void 0?(yt=qa(A,F,q),vt.programVariants.set(Nt,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=V,vt.toneMapping=G),yt}function Cf(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=_a.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Pf(A,F){let q=qt.get(A);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Cg(A,F,q,V,G){F.isScene!==!0&&(F=le),jt.resetTextureUnits();let vt=F.fog,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,yt=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pe.workingColorSpace,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,zt=P.get(V.envMap||Nt,At),Jt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,fe=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ot=!!q.morphAttributes.position,he=!!q.morphAttributes.normal,Je=!!q.morphAttributes.color,Ue=Jn;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ue=C.toneMapping);let Fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ci=Fe!==void 0?Fe.length:0,Ft=qt.get(V),ki=E.state.lights;if(ht===!0&&(It===!0||A!==et)){let ke=A===et&&V.id===X;J.setState(V,A,ke)}let Ee=!1,sr=!1;V.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==ki.state.version||G.isBatchedMesh&&Ft.batching===!1||!G.isBatchedMesh&&Ft.batching===!0||G.isBatchedMesh&&Ft.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ft.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ft.instancing===!1||!G.isInstancedMesh&&Ft.instancing===!0||G.isSkinnedMesh&&Ft.skinning===!1||!G.isSkinnedMesh&&Ft.skinning===!0||G.isInstancedMesh&&Ft.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ft.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ft.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ft.instancingMorph===!1&&G.morphTexture!==null||Ft.envMap!==zt||V.fog===!0&&Ft.fog!==vt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==J.numPlanes||Ft.numIntersection!==J.numIntersection)||Ft.vertexAlphas!==Jt||Ft.vertexTangents!==fe||Ft.morphTargets!==Ot||Ft.morphNormals!==he||Ft.morphColors!==Je||Ft.morphTargetsCount!==Ci||Ft.numLightProbeGrids!==Rf(E.state.lightProbeGridArray)?Ee=!0:(Ft.outputColorSpace!==yt||Ft.toneMapping!==Ue)&&(sr=!0):(Ee=!0,Ft.__version=V.version);let Pi=Ft.currentProgram;(Ee===!0||sr===!0)&&(Pi=sr===!0?Rg(V,F,G,yt,Ue):qa(V,F,G),O&&V.isNodeMaterial&&O.onUpdateProgram(V,Pi,Ft));let dl=!1,Cs=!1,rr=!1,Me=Pi.getUniforms(),xi=Ft.uniforms;if(ut.useProgram(Pi.program)&&(dl=!0,Cs=!0,rr=!0),V.id!==X&&(X=V.id,Cs=!0),dl||et!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Me.setValue(U,"projectionMatrix",A.projectionMatrix),Me.setValue(U,"viewMatrix",A.matrixWorldInverse);let hi=Me.map.cameraPosition;hi!==void 0&&hi.setValue(U,ee.setFromMatrixPosition(A.matrixWorld)),Ne.logarithmicDepthBuffer&&Me.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Me.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,Cs=!0,rr=!0)}if(Ft.needsLights&&(ki.state.sunShadowMap.length>0&&Me.setValue(U,"sunShadowMap",ki.state.sunShadowMap,jt),ki.state.directionalShadowMap.length>0&&Me.setValue(U,"directionalShadowMap",ki.state.directionalShadowMap,jt),ki.state.spotShadowMap.length>0&&Me.setValue(U,"spotShadowMap",ki.state.spotShadowMap,jt),ki.state.pointShadowMap.length>0&&Me.setValue(U,"pointShadowMap",ki.state.pointShadowMap,jt)),G.isSkinnedMesh){Me.setOptional(U,G,"bindMatrix"),Me.setOptional(U,G,"bindMatrixInverse");let ke=G.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Me.setValue(U,"boneTexture",ke.boneTexture,jt))}G.isBatchedMesh&&(Me.setOptional(U,G,"batchingTexture"),Me.setValue(U,"batchingTexture",G._matricesTexture,jt),Me.setOptional(U,G,"batchingIdTexture"),Me.setValue(U,"batchingIdTexture",G._indirectTexture,jt),Me.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Me.setValue(U,"batchingColorTexture",G._colorsTexture,jt));let Cn=q.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&D.update(G,q,Pi),(Cs||Ft.receiveShadow!==G.receiveShadow)&&(Ft.receiveShadow=G.receiveShadow,Me.setValue(U,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(xi.envMapIntensity.value=F.environmentIntensity),xi.dfgLUT!==void 0&&(xi.dfgLUT.value=LM()),Cs){if(Me.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ft.needsLights&&Pg(xi,rr),vt&&V.fog===!0&&dt.refreshFogUniforms(xi,vt),dt.refreshMaterialUniforms(xi,V,bt,Ht,E.state.transmissionRenderTarget[A.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let ke=M,hi=0;for(let Vn of E.state.lightProbeGridArray)Vn.texture!==null&&(ke.textures[hi]=Vn.texture,ke.min[hi]=Vn.boundingBox.min,ke.max[hi]=Vn.boundingBox.max,ke.resolution[hi]=Vn.resolution,ke.intensity[hi]=Vn.intensity,hi++);for(let Vn in ke)ke[Vn].length=hi;xi.probesSH.value=ke.textures,xi.probesMin.value=ke.min,xi.probesMax.value=ke.max,xi.probesResolution.value=ke.resolution,xi.probesIntensity.value=ke.intensity}_a.upload(U,Cf(Ft),xi,jt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(_a.upload(U,Cf(Ft),xi,jt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Me.setValue(U,"center",G.center),Me.setValue(U,"modelViewMatrix",G.modelViewMatrix),Me.setValue(U,"normalMatrix",G.normalMatrix),Me.setValue(U,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let ke=V.uniformsGroups;for(let hi=0,Vn=ke.length;hi<Vn;hi++){let Lf=ke[hi];wt.update(Lf,Pi),wt.bind(Lf,Pi)}}return Pi}function Pg(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Ig(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,F,q){let V=qt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),qt.get(A.texture).__webglTexture=F,qt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let q=qt.get(A);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,q=0){j=A,Y=F,z=q;let V=null,G=!1,vt=!1;if(A){let yt=qt.get(A);if(yt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(U.FRAMEBUFFER,yt.__webglFramebuffer),gt.copy(A.viewport),Rt.copy(A.scissor),Qt=A.scissorTest,ut.viewport(gt),ut.scissor(Rt),ut.setScissorTest(Qt),X=-1;return}else if(yt.__webglFramebuffer===void 0)jt.setupRenderTarget(A);else if(yt.__hasExternalTextures)jt.rebindTextures(A,qt.get(A.texture).__webglTexture,qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Jt=A.depthTexture;if(yt.__boundDepthTexture!==Jt){if(Jt!==null&&qt.has(Jt)&&(A.width!==Jt.image.width||A.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let zt=qt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?V=zt[F][q]:V=zt[F],G=!0):A.samples>0&&jt.useMultisampledRTT(A)===!1?V=qt.get(A).__webglMultisampledFramebuffer:Array.isArray(zt)?V=zt[q]:V=zt,gt.copy(A.viewport),Rt.copy(A.scissor),Qt=A.scissorTest}else gt.copy(Wt).multiplyScalar(bt).round(),Rt.copy(oe).multiplyScalar(bt).round(),Qt=ve;if(q!==0&&(V=N),ut.bindFramebuffer(U.FRAMEBUFFER,V)&&ut.drawBuffers(A,V),ut.viewport(gt),ut.scissor(Rt),ut.setScissorTest(Qt),G){let yt=qt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,q)}else if(vt){let yt=F;for(let At=0;At<A.textures.length;At++){let zt=qt.get(A.textures[At]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+At,zt.__webglTexture,q,yt)}}else if(A!==null&&q!==0){let yt=qt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,q)}X=-1};function If(A){let F=qt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Ne.textureFormatReadable(A.format),F.__typeReadable=Ne.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,q,V,G,vt,Nt,yt=0){if(!(A&&A.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&(At=At[Nt]),Array.isArray(At)&&(At=At[0]),At){let zt=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,At);try{let Jt=A.textures[yt],fe=Jt.format,Ot=Jt.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let he=If(Jt);if(he.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&q>=0&&q<=A.height-G&&U.readPixels(F,q,V,G,ct.convert(fe),ct.convert(Ot),vt)}finally{ut.bindFramebuffer(U.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(A,F,q,V,G,vt,Nt,yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&(At=At[Nt]),Array.isArray(At)&&(At=At[0]),At)if(F>=0&&F<=A.width-V&&q>=0&&q<=A.height-G){let zt=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,At);let Jt=A.textures[yt],fe=Jt.format,Ot=Jt.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let he=If(Jt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Je),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),U.readPixels(F,q,V,G,ct.convert(fe),ct.convert(Ot),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(U.READ_FRAMEBUFFER,zt);let Ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xp(U,Ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Je),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Je),U.deleteSync(Ue),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,q=0){let V=Math.pow(2,-q),G=Math.floor(A.image.width*V),vt=Math.floor(A.image.height*V),Nt=F!==null?F.x:0,yt=F!==null?F.y:0;jt.setTexture2D(A,0),ut.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Nt,yt,G,vt),ut.unbindTexture()},this.copyTextureToTexture=function(A,F,q=null,V=null,G=0,vt=0){let Nt,yt,At,zt,Jt,fe,Ot,he,Je,Ue=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(q!==null)Nt=q.max.x-q.min.x,yt=q.max.y-q.min.y,At=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Jt=q.min.y,fe=q.isBox3?q.min.z:0;else{let Me=Math.pow(2,-G);Nt=Math.floor(A.width*Me),yt=Math.floor(A.height*Me),A.isDataArrayTexture?At=Ue.depth:A.isData3DTexture?At=Math.floor(Ue.depth*Me):At=1,zt=0,Jt=0,fe=0}V!==null?(Ot=V.x,he=V.y,Je=V.z):(Ot=0,he=0,Je=0);let Fe=ct.convert(F.format),Ci=ct.convert(F.type),Ft;F.isData3DTexture?(jt.setTexture3D(F,0),Ft=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(jt.setTexture2DArray(F,0),Ft=U.TEXTURE_2D_ARRAY):(jt.setTexture2D(F,0),Ft=U.TEXTURE_2D),ut.activeTexture(U.TEXTURE0),ut.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),ut.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ut.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let ki=ut.getParameter(U.UNPACK_ROW_LENGTH),Ee=ut.getParameter(U.UNPACK_IMAGE_HEIGHT),sr=ut.getParameter(U.UNPACK_SKIP_PIXELS),Pi=ut.getParameter(U.UNPACK_SKIP_ROWS),dl=ut.getParameter(U.UNPACK_SKIP_IMAGES);ut.pixelStorei(U.UNPACK_ROW_LENGTH,Ue.width),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue.height),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),ut.pixelStorei(U.UNPACK_SKIP_ROWS,Jt),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,fe);let Cs=A.isDataArrayTexture||A.isData3DTexture,rr=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let Me=qt.get(A),xi=qt.get(F),Cn=qt.get(Me.__renderTarget),ke=qt.get(xi.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let hi=0;hi<At;hi++)Cs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.get(A).__webglTexture,G,fe+hi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.get(F).__webglTexture,vt,Je+hi)),U.blitFramebuffer(zt,Jt,zt+Nt,Jt+yt,Ot,he,Ot+Nt,he+yt,U.DEPTH_BUFFER_BIT,U.NEAREST);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||qt.has(A)){let Me=qt.get(A),xi=qt.get(F);ut.bindFramebuffer(U.READ_FRAMEBUFFER,B),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Cn=0;Cn<At;Cn++)Cs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,G,fe+Cn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Me.__webglTexture,G),rr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xi.__webglTexture,vt,Je+Cn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xi.__webglTexture,vt),G!==0?U.blitFramebuffer(zt,Jt,zt+Nt,Jt+yt,Ot,he,Ot+Nt,he+yt,U.COLOR_BUFFER_BIT,U.NEAREST):rr?U.copyTexSubImage3D(Ft,vt,Ot,he,Je+Cn,zt,Jt,Nt,yt):U.copyTexSubImage2D(Ft,vt,Ot,he,zt,Jt,Nt,yt);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else rr?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ft,vt,Ot,he,Je,Nt,yt,At,Fe,Ci,Ue.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,vt,Ot,he,Je,Ue.width,Ue.height,At,Fe,Ue.data):U.texSubImage3D(Ft,vt,Ot,he,Je,Nt,yt,At,Fe,Ci,Ue):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,vt,Ot,he,Nt,yt,Fe,Ci,Ue.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,vt,Ot,he,Ue.width,Ue.height,Fe,Ue.data):U.texSubImage2D(U.TEXTURE_2D,vt,Ot,he,Nt,yt,Fe,Ci,Ue);ut.pixelStorei(U.UNPACK_ROW_LENGTH,ki),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,sr),ut.pixelStorei(U.UNPACK_SKIP_ROWS,Pi),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,dl),vt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Ft),ut.unbindTexture()},this.initRenderTarget=function(A){qt.get(A).__webglFramebuffer===void 0&&jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?jt.setTextureCube(A,0):A.isData3DTexture?jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?jt.setTexture2DArray(A,0):jt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){Y=0,z=0,j=null,ut.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var g={time:0,state:"load",settings:null};var ot=Math.PI*2,Ct=(s,t,e)=>s<t?t:s>e?e:s,$e=s=>Ct(s,0,1),ue=(s,t,e)=>s+(t-s)*e,ii=(s,t,e)=>{let i=$e((e-s)/(t-s));return i*i*(3-2*i)},ie=(s,t,e,i)=>ue(s,t,1-Math.exp(-e*i)),xh=s=>(s=(s+Math.PI)%ot,s<0?s+Math.PI:s-Math.PI),it=(s=1,t)=>t===void 0?Math.random()*s:s+Math.random()*(t-s),Ws=(s,t=Math.random)=>s[Math.floor(t()*s.length)];function Te(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function qs(s,t,e=0){let i=Math.imul(s|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e+101|0,1442695041);return i=Math.imul(i^i>>>13,1274126177),(i^i>>>16)>>>0}var xs=new Uint8Array(512);{let s=Te(90210),t=Array.from({length:256},(e,i)=>i);for(let e=255;e>0;e--){let i=Math.floor(s()*(e+1));[t[e],t[i]]=[t[i],t[e]]}for(let e=0;e<512;e++)xs[e]=t[e&255]}var O0=new Float32Array(16),B0=new Float32Array(16);for(let s=0;s<16;s++)O0[s]=Math.cos(s/16*ot),B0[s]=Math.sin(s/16*ot);function Sr(s,t,e=256){let i=Math.floor(s),n=Math.floor(t),r=s-i,a=t-n,o=S=>(S%e+e)%e&255,l=o(i),c=o(i+1),h=o(n),d=o(n+1),u=r*r*r*(r*(r*6-15)+10),f=a*a*a*(a*(a*6-15)+10),m=(S,M,R)=>O0[S&15]*M+B0[S&15]*R,y=m(xs[xs[l]+h],r,a),p=m(xs[xs[c]+h],r-1,a),x=m(xs[xs[l]+d],r,a-1),_=m(xs[xs[c]+d],r-1,a-1);return 1.5*ue(ue(y,p,u),ue(x,_,u),f)}function zn(s,t,e=4,i=256){let n=0,r=.5,a=1;for(let o=0;o<e;o++)n+=r*Sr(s*a,t*a,i*a),r*=.5,a*=2;return n}function vh(s,t,e=4,i=256){let n=0,r=.5,a=1;for(let o=0;o<e;o++)n+=r*(1-Math.abs(Sr(s*a,t*a,i*a))),r*=.5,a*=2;return $e((n-.45)/.5)}function k0(s=256){let t=new Uint8Array(s*s*4),e=(n,r,a,o)=>{let l=Math.floor(n),c=Math.floor(r),h=9;for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++){let f=l+u,m=c+d,y=qs((f%a+a)%a,(m%a+a)%a,o),p=f+(y&1023)/1023-n,x=m+(y>>>10&1023)/1023-r;h=Math.min(h,p*p+x*x)}return Math.sqrt(h)};for(let n=0;n<s;n++)for(let r=0;r<s;r++){let a=r/s,o=n/s,l=(n*s+r)*4;t[l]=255*$e(zn(a*4,o*4,5,4)*.75+.5),t[l+1]=255*$e(1-(e(a*5,o*5,5,1)*.62+e(a*11,o*11,11,2)*.28+e(a*23,o*23,23,3)*.16)),t[l+2]=255*vh(a*6,o*6,4,6),t[l+3]=255*$e(zn(a*24,o*24,3,24)*.8+.5)}let i=new dr(t,s,s,cn);return i.wrapS=i.wrapT=sa,i.magFilter=je,i.minFilter=ps,i.anisotropy=4,i.generateMipmaps=!0,i.needsUpdate=!0,i}var qo=new Ut,N0=new Yt,DM=new Ce,F0=new Mi,is=new w,ns=new w,gs=new w,Mn=new w,U0=new WeakMap,NM=s=>{let t=U0.get(s);return t||(t=s.index?s.toNonIndexed():s,U0.set(s,t)),t},Gt=class{constructor(){this.p=[],this.n=[],this.c=[],this.g=[],this.col=new lt}add(t,e={}){let i=NM(t),n=i.attributes.position,r=i.attributes.normal,a=e.s===void 0?[1,1,1]:typeof e.s=="number"?[e.s,e.s,e.s]:e.s;F0.set(...e.r||[0,0,0]),e.m?qo.copy(e.m):qo.compose(is.set(...e.p||[0,0,0]),DM.setFromEuler(F0),ns.set(...a));let o=qo.determinant()<0;N0.getNormalMatrix(qo),this.col.set(e.c??16777215);let{r:l,g:c,b:h}=this.col,d=e.g||0,u=[is,ns,gs];for(let f=0;f<n.count;f+=3){for(let m=0;m<3;m++){let y=f+(o?2-m:m);u[m].fromBufferAttribute(n,y),e.f&&e.f(u[m])}if(e.paint){let m=f/3,y=m<(t.userData.quads||0);if(!y||m%2===0){let p=(is.x+ns.x+gs.x)/3,x=(is.y+ns.y+gs.y)/3,_=(is.z+ns.z+gs.z)/3;y&&(Mn.fromBufferAttribute(n,f+4),p=(is.x+ns.x+gs.x+Mn.x)/4,x=(is.y+ns.y+gs.y+Mn.y)/4,_=(is.z+ns.z+gs.z+Mn.z)/4);let S=e.paint(p,x,_);this.col.set(Array.isArray(S)?S[0]:S),{r:l,g:c,b:h}=this.col,d=Array.isArray(S)?S[1]:e.g||0}}for(let m=0;m<3;m++)u[m].applyMatrix4(qo),this.p.push(u[m].x,u[m].y,u[m].z);if(e.smooth&&r)for(let m=0;m<3;m++){let y=f+(o?2-m:m);Mn.fromBufferAttribute(r,y).applyMatrix3(N0).normalize(),this.n.push(Mn.x,Mn.y,Mn.z)}else{gs.sub(is),ns.sub(is),Mn.crossVectors(ns,gs).normalize();for(let m=0;m<3;m++)this.n.push(Mn.x,Mn.y,Mn.z)}for(let m=0;m<3;m++)this.c.push(l,c,h),this.g.push(d)}return this}pair(t,e){this.add(t,e);let i=e.s===void 0?[1,1,1]:typeof e.s=="number"?[e.s,e.s,e.s]:[...e.s],n=e.p||[0,0,0],r=e.r||[0,0,0];return this.add(t,{...e,p:[-n[0],n[1],n[2]],r:[r[0],-r[1],-r[2]],s:[-i[0],i[1],i[2]]})}done(){let t=new ye;return t.setAttribute("position",new Pt(this.p,3)),t.setAttribute("normal",new Pt(this.n,3)),t.setAttribute("color",new Pt(this.c,3)),t.setAttribute("aGlow",new Pt(this.g,1)),t.computeBoundingSphere(),t}},W={box:new Us(1,1,1),ico0:new us(1,0),ico1:new us(1,1),ico2:new us(1,2),octa:new To(1,0),cyl6:new Yi(1,1,1,6),cyl12:new Yi(1,1,1,12),cyl20:new Yi(1,1,1,20),cone5:new $i(1,1,5),cone6:new $i(1,1,6),cone4:new $i(1,1,4),cone12:new $i(1,1,12),torus:new yn(1,.08,6,32),torusHex:new yn(1,.07,4,6)};var Xs=-620,FM=1100,Kt={uSunDir:{value:new w(0,1,0)},uSunCol:{value:new lt},uZenith:{value:new lt},uHorizon:{value:new lt},uHaze:{value:new lt},uFogDen:{value:26e-5},uTime:{value:0},uNight:{value:0},uNoise:{value:null}},vs={uSunMap:{value:null},uSunMat:{value:new Ut},uSunOn:{value:0}},Yo={uSlope:{value:new w(1,1,1)},uOffset:{value:new w},uPower:{value:new w(1,1,1)},uSat:{value:1},uCon:{value:1}},hn=`
uniform vec3 uSunDir, uSunCol, uZenith, uHorizon, uHaze;
uniform float uFogDen, uTime, uNight;
uniform sampler2D uNoise;
vec3 atmoColor(vec3 d){
  float s = max(dot(d, uSunDir), 0.0);
  float s2 = s*s, s6 = s2*s2*s2;
  vec3 c = mix(uHorizon, uZenith, pow(smoothstep(-0.03, 0.8, d.y), 0.62));
  c = mix(c, uHaze, smoothstep(0.02, -0.3, d.y));
  float s48 = s6*s6; s48 *= s48; s48 *= s48;
  return c + uSunCol * (0.16*s6 + 0.3*s48) * smoothstep(-0.5, 0.05, d.y);
}
float atmoFog(float dist){ float x = dist*uFogDen; return 1.0 - exp(-x*x); }
// Image-based light without an image: the sky above, pre-blurred by roughness r.
vec3 atmoEnv(vec3 d, float r){
  vec3 c = mix(uHorizon, uZenith, pow(smoothstep(-0.03 - 0.55*r, 0.8 + 0.3*r, d.y), 0.62));
  c = mix(c, uHaze*0.82, smoothstep(0.02 + 0.5*r, -0.3 - 0.4*r, d.y));
  return c + uSunCol*0.16*pow(max(dot(d, uSunDir), 0.0), mix(7.0, 1.5, r));
}
// Karis' fit of the split-sum GGX table: scale and bias for F0.
vec2 envBRDF(float r, float nv){
  vec4 q = r*vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04);
  float a = min(q.x*q.x, exp2(-9.28*nv))*q.x + q.y; return vec2(-1.04, 1.04)*a + q.zw;
}
vec3 envSpec(vec3 v, vec3 n, vec3 f0, float r){
  float nv = max(dot(-v, n), 0.0); vec2 ab = envBRDF(r, nv); return atmoEnv(reflect(v, n), r)*(f0*ab.x + ab.y);
}
`,ba=(s,t)=>`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
{ float am = ${s};
  if (am > 0.001) {
    vec3 sL = directionalLights[0].direction, sC = directionalLights[0].color;
    float sSh = clamp(directLight.color.g/max(sC.g, 1e-4), 0.0, 1.0), nl = dot(normal, sL);
    float through = pow(clamp(dot(geometryViewDir, -normalize(sL + normal*0.35)), 0.0, 1.0), 3.0)*1.5 + max(0.0, -nl)*0.5;
    float wrap = max(0.0, (nl + 0.55)/1.55) - max(0.0, nl);
    reflectedLight.directDiffuse += sC*RECIPROCAL_PI*pow(diffuseColor.rgb, vec3(0.75))*(${t})*am*(through*mix(0.45, 1.0, sSh) + wrap*0.6*mix(0.3, 1.0, sSh));
  } }
#endif`,_h=`
vec2 dHdxy(float h, float k){ return vec2(dFdx(h), dFdy(h))*k; }
vec3 bumpN(vec3 p, vec3 n, vec2 dH, float fd){
  vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy,n), r2 = cross(n,sx);
  float det = dot(sx,r1)*fd; vec3 g = sign(det)*(dH.x*r1 + dH.y*r2);
  return normalize(abs(det)*n - g);
}`;te.fog_pars_vertex=`
#ifdef USE_FOG
varying vec3 vFogVec;
#endif`;te.fog_vertex=`
#ifdef USE_FOG
vFogVec = (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz;
#endif`;te.fog_pars_fragment=`
#ifdef USE_FOG
varying vec3 vFogVec;
${hn}
#endif`;te.fog_fragment=`
#ifdef USE_FOG
{ float fd = length(vFogVec); gl_FragColor.rgb = mix(gl_FragColor.rgb, atmoColor(vFogVec/fd), atmoFog(fd)); }
#endif`;function Ys(s,t="",e){return s.onBeforeCompile=i=>{Object.assign(i.uniforms,Kt),e?.(i)},s.customProgramCacheKey=()=>"w:"+t,s}var z0=new w(-.42,.3,-.86).normalize(),xe=s=>new lt(s),Xo=[{e:-.24,g:[[1.5,1.6,1.72],[.001,.002,.006],[1,1,.98],.88,1],zen:xe("#070c22"),hor:xe("#22356b"),haze:xe("#18244d"),sun:xe("#000000"),key:xe("#7f9be8"),ki:1.5,sky:xe("#4a66b4"),gnd:xe("#26356a"),hi:1.7,night:1},{e:-.06,g:[[1,.99,1.02],[.002,.001,.008],[1,1,.98],.9,1.03],zen:xe("#19245c"),hor:xe("#c86a7e"),haze:xe("#6d4f86"),sun:xe("#ff6a4a"),key:xe("#ff8a70"),ki:.35,sky:xe("#6a62a8"),gnd:xe("#6b4a78"),hi:1.3,night:.8},{e:.1,g:[[1.09,1,.9],[0,.001,.007],[.98,1,1.03],1.06,1.06],zen:xe("#3160a8"),hor:xe("#ffbe8c"),haze:xe("#e9a695"),sun:xe("#ffa860"),key:xe("#ffb477"),ki:3.3,sky:xe("#8fa6dc"),gnd:xe("#c98f86"),hi:1.35,night:.12},{e:.34,g:[[1.03,1,.97],[-.001,.001,.005],[1,1,1],1.14,1.08],zen:xe("#3b80c4"),hor:xe("#bfe0ea"),haze:xe("#d3e4e6"),sun:xe("#ffe2b0"),key:xe("#ffe7c4"),ki:3.9,sky:xe("#9cc6ee"),gnd:xe("#a8b4b0"),hi:1.45,night:0},{e:.9,g:[[1.01,1,.99],[-.001,.001,.004],[1,1,1],1.14,1.08],zen:xe("#3277c2"),hor:xe("#b4dcf0"),haze:xe("#d6e8ee"),sun:xe("#fff2d8"),key:xe("#fff4e0"),ki:4.1,sky:xe("#a4d0f4"),gnd:xe("#acbcb8"),hi:1.5,night:0}],yh=class{constructor(t){Kt.uNoise.value=k0(),this.t=.315,this.scene=t,t.fog=new oo(16777215,2e-4),this.sun=new gr(16777215,3),this.hemi=new pr(16777215,8947848,1),t.add(this.sun,this.sun.target,this.hemi);let e=this.sun.shadow;e.mapSize.set(1536,1536),Object.assign(e.camera,{left:-520,right:520,top:520,bottom:-520,near:10,far:3200}),e.bias=-6e-4,e.normalBias=2.2,this.lightDir=new w(0,1,0),this.dome=new mt(new Di(1,32,20),new se({uniforms:{...Kt,uPlanet:{value:z0}},side:Si,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
varying vec3 vD;
uniform vec3 uPlanet;
${hn}
float h31(vec3 p){ p = fract(p*vec3(443.897,441.423,437.195)); p += dot(p, p.yzx+19.19); return fract((p.x+p.y)*p.z); }
void main(){
  vec3 d = normalize(vD);
  vec3 c = atmoColor(d);
  float up = smoothstep(0.0, 0.25, d.y);

  // stars
  if (uNight > 0.05) {
    vec3 q = d*170.0; vec3 id = floor(q); float h = h31(id);
    if (h > 0.985) {
      vec3 f = fract(q)-0.5;
      float tw = 0.65 + 0.35*sin(uTime*2.0 + h*900.0);
      c += uNight*up*tw*smoothstep(0.32, 0.0, length(f))*mix(vec3(1.0,0.8,0.65), vec3(0.7,0.85,1.0), fract(h*777.0))*1.6;
    }
    float milky = exp(-pow(dot(d, normalize(vec3(0.5,0.35,-0.6)))*3.2, 2.0));
    c += uNight*up*milky*vec3(0.10,0.11,0.2)*texture2D(uNoise, d.xz*0.9 + d.y*0.5).g;
  }

  // ringed planet
  {
    const float R = 0.19;
    float b = dot(d, uPlanet);
    vec3 N = normalize(vec3(0.34, 0.86, 0.38));
    float disc = b*b - (1.0 - R*R);
    float tS = 1e9;
    vec4 pl = vec4(0.0);
    if (b > 0.0 && disc > 0.0) {
      tS = b - sqrt(disc);
      vec3 n = (d*tS - uPlanet)/R;
      float lat = dot(n, N);
      float w = texture2D(uNoise, vec2(atan(n.x,n.z)*0.12, lat*0.7)).r;
      float band = texture2D(uNoise, vec2(0.37, lat*0.75 + w*0.05)).r;
      vec3 pc = mix(vec3(0.86,0.52,0.38), vec3(1.0,0.86,0.68), smoothstep(0.35,0.65,band));
      pc = mix(pc, vec3(0.55,0.36,0.46), smoothstep(0.5, 1.0, abs(lat)));
      float lit = smoothstep(-0.15, 0.55, dot(n, normalize(uSunDir + vec3(0.25,0.35,0.5))));
      float limb = pow(1.0 - max(dot(n,-d),0.0), 3.0);
      pl = vec4(pc*lit*1.05 + limb*uHorizon*0.25, smoothstep(0.0, 0.0016, disc));
    }
    float tR = dot(uPlanet, N)/dot(d, N);
    vec4 rg = vec4(0.0);
    if (tR > 0.0) {
      vec3 p = d*tR - uPlanet; float rr = length(p)/R;
      float a = smoothstep(1.32,1.38,rr)*smoothstep(2.25,2.15,rr);
      a *= 0.25 + 0.75*smoothstep(0.3,0.62, texture2D(uNoise, vec2(rr*0.55, 0.11)).r);
      a *= 1.0 - 0.85*smoothstep(0.03,0.0,abs(rr-1.83));
      rg = vec4(vec3(1.0,0.84,0.68)*0.95, a*0.85);
    }
    vec4 o = tR < tS ? vec4(mix(pl.rgb, rg.rgb, rg.a), max(pl.a, rg.a)) : vec4(mix(rg.rgb, pl.rgb, pl.a), max(pl.a, rg.a));
    float vis = mix(0.42, 0.95, uNight)*smoothstep(-0.02, 0.16, d.y);
    c = mix(c, o.rgb*mix(1.0, 0.8, uNight) + c*0.25, o.a*vis);
  }

  // high, thin cloud
  if (d.y > 0.02) {
    vec2 uv = d.xz/(d.y+0.12);
    float n = texture2D(uNoise, uv*vec2(0.10,0.045) + uTime*0.0004).r*0.65 + texture2D(uNoise, uv*vec2(0.33,0.13) - uTime*0.0006).b*0.35;
    float a = smoothstep(0.52, 0.86, n)*smoothstep(0.03,0.3,d.y)*0.55;
    c = mix(c, uHorizon*1.05 + uSunCol*0.22*(0.4+pow(max(dot(d,uSunDir),0.0),4.0)), a*(1.0-0.7*uNight));
  }

  // sun
  float s = dot(d, uSunDir);
  c += uSunCol*(smoothstep(0.99935, 0.9996, s)*26.0 + pow(max(s,0.0), 900.0)*1.6);
  gl_FragColor = vec4(c, 1.0);
}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.add(this.dome),this.a={...Xo[3]},this.cur={key:new lt,sky:new lt,gnd:new lt}}get elevation(){return Math.sin((this.t-.25)*ot)}get clock(){let t=Math.floor(this.t*1440);return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}update(t,e,i){this.t=(this.t+t/FM)%1;let n=(this.t-.25)*ot,r=Math.sin(n);Kt.uSunDir.value.set(Math.cos(n)*.88,r,.42+.1*Math.cos(n)).normalize(),Kt.uTime.value+=t;let a=0;for(;a<Xo.length-2&&r>Xo[a+1].e;)a++;let o=Xo[a],l=Xo[a+1],c=ii(o.e,l.e,r);Kt.uZenith.value.lerpColors(o.zen,l.zen,c),Kt.uHorizon.value.lerpColors(o.hor,l.hor,c),Kt.uHaze.value.lerpColors(o.haze,l.haze,c),Kt.uSunCol.value.lerpColors(o.sun,l.sun,c),Kt.uNight.value=ue(o.night,l.night,c),this.cur.key.lerpColors(o.key,l.key,c),this.cur.sky.lerpColors(o.sky,l.sky,c),this.cur.gnd.lerpColors(o.gnd,l.gnd,c);let h=o.g,d=l.g;["uSlope","uOffset","uPower"].forEach((x,_)=>Yo[x].value.set(...[0,1,2].map(S=>ue(h[_][S],d[_][S],c)))),Yo.uSat.value=ue(h[3],d[3],c),Yo.uCon.value=ue(h[4],d[4],c);let u=r<-.1;this.lightDir.copy(u?z0:Kt.uSunDir.value),u?this.lightDir.y+=.45:this.lightDir.y=Math.max(this.lightDir.y,.1),this.lightDir.normalize();let f=u?ii(-.1,-.2,r):ii(-.1,.06,r);this.sun.color.copy(this.cur.key),this.sun.intensity=ue(o.ki,l.ki,c)*f,this.hemi.color.copy(this.cur.sky),this.hemi.groundColor.copy(this.cur.gnd),this.hemi.intensity=ue(o.hi,l.hi,c);let m=this.under=ii(Xs+70,Xs-90,i);Kt.uFogDen.value=ue(26e-5,.0042,m*m),m>0&&(Kt.uZenith.value.lerp(Kt.uHaze.value,m*.9).multiplyScalar(1-m*.45),Kt.uHorizon.value.lerp(Kt.uHaze.value,m).multiplyScalar(1-m*.45),Kt.uHaze.value.multiplyScalar(1-m*.6));let y=1040/this.sun.shadow.mapSize.x,p=this.sun.target.position;p.set(Math.round(e.x/y)*y,Math.round(e.y/y)*y,Math.round(e.z/y)*y),this.sun.position.copy(p).addScaledVector(this.lightDir,1600)}};var $o=2400,Zo=1024,H0=14,$s=8,ys=2,Mh=class{constructor(){let t=new rn(Zo,Zo,Vi);t.compareFunction=zo,t.minFilter=t.magFilter=je,this.rt=new ei(Zo,Zo,{depthTexture:t,generateMipmaps:!1}),this.cam=new mr(-$o,$o,$o,-$o,50,9e3),this.cam.layers.set(ys),this.mat=new se({side:Pe,vertexShader:"void main(){ gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"void main(){ gl_FragColor = vec4(1.0); }"}),this.n=0,vs.uSunMap.value=t}update(t,e,i,n){if(this.n++%3)return;let r=this.cam,a=$o*2/Zo*8;r.up.set(0,0,-1),r.position.set(Math.round(i.x/a)*a,Math.round(i.y/a)*a,Math.round(i.z/a)*a).addScaledVector(n,4500),r.lookAt(r.position.x-n.x,r.position.y-n.y,r.position.z-n.z),r.updateMatrixWorld(),vs.uSunMat.value.makeTranslation(.5,.5,.5).scale(new w(.5,.5,.5)).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),vs.uSunOn.value=1;let o=e.matrixWorldAutoUpdate,l=e.overrideMaterial;e.matrixWorldAutoUpdate=!1,e.overrideMaterial=this.mat,t.setRenderTarget(this.rt),t.clear(),t.render(e,r),e.overrideMaterial=l,e.matrixWorldAutoUpdate=o}},zd=`
uniform highp sampler2DShadow uSunMap; uniform mat4 uSunMat; uniform float uSunOn;
float sunShade(vec3 p){
  if (uSunOn < 0.5) return 1.0;
  vec3 q = (uSunMat*vec4(p, 1.0)).xyz; vec2 e = abs(q.xy - 0.5); float m = max(e.x, e.y);
  return m > 0.5 ? 1.0 : mix(texture(uSunMap, vec3(q.xy, q.z - 0.0012)), 1.0, smoothstep(0.42, 0.5, m));
}`,br=`
uniform sampler2D tDepth; uniform vec3 uEye, uF, uX, uY; uniform vec2 uNF;
float linZ(float d){ return uNF.x*uNF.y/(uNF.y - d*(uNF.y - uNF.x)); }
vec3 ray(vec2 uv){ return uF + uX*(uv.x*2.0-1.0) + uY*(uv.y*2.0-1.0); }`,wr=()=>({tDepth:{value:null},uEye:{value:new w},uF:{value:new w},uX:{value:new w},uY:{value:new w},uNF:{value:new nt(1,1e3)}});function Er(s,t){let e=t.matrixWorld.elements,i=Math.tan(t.fov*Math.PI/360);s.uEye.value.setFromMatrixPosition(t.matrixWorld),s.uF.value.set(-e[8],-e[9],-e[10]),s.uX.value.set(e[0],e[1],e[2]).multiplyScalar(i*t.aspect),s.uY.value.set(e[4],e[5],e[6]).multiplyScalar(i),s.uNF.value.set(t.near,t.far)}var wa={...Kt,...vs,...wr(),uKey:{value:new lt},uKeyDir:{value:new w(0,1,0)},uThin:{value:1},uFrame:{value:0},uBp:{value:Array.from({length:$s},()=>new Se)},uBd:{value:Array.from({length:$s},()=>new Se(0,1,0,.03))},uBc:{value:Array.from({length:$s},()=>new w)},uBn:{value:0}},Tr={n:0,clear(){this.n=0},add(s,t,e,i,n,r,a){let o=this.n;o>=$s||(this.n++,wa.uBp.value[o].set(s.x,s.y,s.z,e),wa.uBd.value[o].set(t.x,t.y,t.z,i),wa.uBc.value[o].set(n,r,a))}},V0=`
varying vec2 vUv;
${hn}${zd}${br}
uniform vec3 uKey, uKeyDir; uniform float uThin, uFrame, uBn; uniform vec4 uBp[${$s}], uBd[${$s}]; uniform vec3 uBc[${$s}];
void main(){
  vec3 dir = ray(vUv); float len = length(dir), z = linZ(texture2D(tDepth, vUv).r), zMax = min(z, 3400.0);
  float j = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))), T = 1.0, lit = 0.0, t0 = 0.0; vec3 rd = dir/len;
  for (int i = 0; i < ${H0}; i++) {
    float t = zMax*pow((float(i) + j)/${H0}.0, 1.5), ds = (t - t0)*len; t0 = t; vec3 p = uEye + dir*t;
    float n = textureLod(uNoise, p.xz*0.00042 + p.y*0.0003 + uTime*0.0008, 1.0).g;
    float s = 0.00012*uThin*exp(-max(p.y + 300.0, 0.0)*0.0011)*(0.35 + 1.3*n), a = exp(-s*ds);
    lit += T*(1.0 - a)*sunShade(p); T *= a;
  }
  float c = dot(rd, uKeyDir), g = 0.72, hg = (1.0 - g*g)/pow(1.0 + g*g - 2.0*g*c, 1.5);
  vec3 col = uKey*lit*(0.12 + 0.26*hg) + mix(uHaze, uHorizon, 0.5)*0.7*(1.0 - T);
  for (int i = 0; i < ${$s}; i++) {
    if (float(i) >= uBn) break;
    vec3 w = uEye - uBp[i].xyz, b = uBd[i].xyz; float a = dot(rd, b), d = dot(rd, w), e = dot(b, w), k = max(1.0 - a*a, 1e-3);
    float s = clamp((e - a*d)/k, 0.0, uBp[i].w), t = clamp(dot(b*s - w, rd), 0.0, z*len); s = clamp(dot(w + rd*t, b), 0.0, uBp[i].w);
    float r = length(w + rd*t - b*s), R = 1.5 + s*uBd[i].w, q = 1.0 - s/uBp[i].w;
    col += uBc[i]*exp(-r*r/(R*R))*q*q*6.0/(6.0 + R)/max(sqrt(k), 0.16);
  }
  gl_FragColor = vec4(col, T);
}`;var UM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Vd=new ye;Vd.setAttribute("position",new Pt([-1,-1,0,3,-1,0,-1,3,0],3));Vd.setAttribute("uv",new Pt([0,0,2,0,0,2],2));var _s=(s,t,e)=>new se({vertexShader:UM,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,...e}),Ko=16,Hd=class{constructor(t){this.root=t,this.scene=new xn,this.scene.matrixWorldAutoUpdate=!1,this.list=[],this.pvp=new Ut;let e=this.u={uCur:{value:new Ut},uPrev:{value:new Ut},tDepth:{value:null},uNF:{value:new nt},uPx:{value:new nt},uShut:{value:1},uLim:{value:.03},uAsp:{value:1.7}},i=n=>new se({uniforms:e,side:Pe,vertexShader:`uniform mat4 uCur, uPrev; varying vec4 vA, vB; ${n?"attribute mat4 aPrev;":""}
void main(){ vec4 p = vec4(position, 1.0), q = p; ${n?"p = instanceMatrix*p; q = dot(aPrev[0].xyz, aPrev[0].xyz) < 1e-8 ? p : aPrev*q;":""} vA = uCur*p; vB = uPrev*q; gl_Position = vA; }`,fragmentShader:`varying vec4 vA, vB; uniform sampler2D tDepth; uniform vec2 uNF, uPx; uniform float uShut, uLim, uAsp;
void main(){ float z = vA.w, s = uNF.x*uNF.y/(uNF.y - texture2D(tDepth, gl_FragCoord.xy*uPx).r*(uNF.y - uNF.x)); if (z > s*1.01 + 0.4) discard;
  vec2 v = (vA.xy/vA.w - vB.xy/max(vB.w, 0.1))*0.5*uShut; float l = length(v*vec2(uAsp, 1.0)); gl_FragColor = vec4(v*min(1.0, uLim/max(l, 1e-6)), z, 1.0); }`});this.mat=i(!1),this.imat=i(!0)}add(...t){for(let e of t){let i;e.isInstancedMesh?(i=new ui(e.geometry,this.imat,1),i.instanceMatrix=e.instanceMatrix,e.geometry.setAttribute("aPrev",i.prevI=new Ye(e.instanceMatrix.array.slice(),16).setUsage(Qn))):i=new mt(e.geometry,this.mat),i.src=e,i.prev=new Ut().copy(e.matrixWorld),i.fresh=!0,i.matrixAutoUpdate=!1,i.matrixWorld=e.matrixWorld,i.frustumCulled=e.frustumCulled,i.onBeforeRender=(n,r,a,o,l)=>{this.u.uCur.value.multiplyMatrices(this.vp,e.matrixWorld),this.u.uPrev.value.multiplyMatrices(this.pvp,i.prev),l.uniformsNeedUpdate=!0},this.scene.add(i),this.list.push(i)}return t[0]}sync(t){this.vp=t;let e=!1;for(let i of this.list){let n=i.src,r=!0;for(;n&&n!==this.root;)r&&=n.visible,n=n.parent;i.dead=!n,e||=i.dead,i.visible=r&&!i.dead,i.fresh&&(i.prev.copy(i.matrixWorld),i.fresh=!1),i.prevI&&(i.count=i.src.count)}if(e){for(let i of this.list)i.dead&&this.scene.remove(i);this.list=this.list.filter(i=>!i.dead)}}commit(){for(let t of this.list)t.prev.copy(t.matrixWorld),t.prevI&&(t.prevI.array.set(t.src.instanceMatrix.array),t.prevI.needsUpdate=!0);this.pvp.copy(this.vp)}},Sh=class{constructor(t,e){this.r=t,this.scene=new xn,this.cam=new ds,this.quad=new mt(Vd),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.mips=[],this.sun=new Mh,this.movers=new Hd(e),this.vp=new Ut,this.cut=!0,this.vol=_s(V0,wa),this.volBlur=_s(`varying vec2 vUv; uniform sampler2D tVol; uniform vec2 uPx; ${br}
      void main(){ float z = linZ(texture2D(tDepth, vUv).r); vec4 s = vec4(0.0); float w = 0.0;
        for (int x = 0; x < 4; x++) for (int y = 0; y < 4; y++) { vec2 q = vUv + (vec2(x, y) - 1.5)*uPx; float k = 1.0/(0.02 + abs(linZ(texture2D(tDepth, q).r) - z)/z); s += texture2D(tVol, q)*k; w += k; }
        gl_FragColor = s/w; }`,{...wr(),tVol:{value:null},uPx:{value:new nt}}),this.camVel=_s(`varying vec2 vUv; ${br} uniform mat4 uPvp; uniform float uShut, uLim, uAsp;
      void main(){ float z = linZ(texture2D(tDepth, vUv).r); vec4 p = uPvp*vec4(uEye + ray(vUv)*z, 1.0);
        vec2 v = (vUv - (p.xy/max(p.w, 0.1)*0.5 + 0.5))*uShut; float l = length(v*vec2(uAsp, 1.0)); gl_FragColor = vec4(v*min(1.0, uLim/max(l, 1e-6)), z, 1.0); }`,{...wr(),uPvp:{value:this.movers.pvp},uShut:this.movers.u.uShut,uLim:this.movers.u.uLim,uAsp:this.movers.u.uAsp});let i=(n,r)=>`varying vec2 vUv; uniform sampler2D t; uniform vec2 uPx;
      void main(){ vec2 b = vec2(0.0); float m = -1.0; for (int x = 0; x < ${n}; x++) for (int y = 0; y < ${n}; y++) { vec2 v = texture2D(t, vUv + (vec2(x, y) - ${((n-1)/2).toFixed(1)})*uPx*${r}).xy; float l = dot(v, v); if (l > m) { m = l; b = v; } } gl_FragColor = vec4(b, 0.0, 1.0); }`;this.tileMax=_s(i(8,"2.0"),{t:{value:null},uPx:{value:new nt}}),this.nearMax=_s(i(3,"1.0"),{t:{value:null},uPx:{value:new nt}}),this.join=_s(`
      varying vec2 vUv; ${br} uniform sampler2D tScene, tVol, tVel, tNear; uniform vec2 uRes, uVp; uniform float uMB, uVolOn, uT;
      float cone(float t, float v){ return clamp(1.0 - t/v, 0.0, 1.0); }
      float cyl(float t, float v){ return 1.0 - smoothstep(0.95*v, 1.05*v, t); }
      void main(){
        vec3 c = texture2D(tScene, vUv).rgb; float ign = fract(52.9829189*fract(dot(gl_FragCoord.xy + uT*5.588, vec2(0.06711056, 0.00583715))));
        if (uMB > 0.5) {
          vec2 n = texture2D(tNear, vUv + (ign - 0.5)*${Ko.toFixed(1)}/uRes).xy; float L = length(n*uRes);
          if (L > 0.75) {
            vec4 v0 = texture2D(tVel, vUv); float l0 = max(length(v0.xy*uRes), 0.5), w = 1.0/l0, ext = 0.6 + v0.z*0.04; vec3 s = c*w;
            for (int i = 0; i < 7; i++) {
              float k = mix(-1.0, 1.0, (float(i) + ign + 0.5)/8.0), T = abs(k)*L; vec2 q = vUv + n*k; vec4 v = texture2D(tVel, q); float l = max(length(v.xy*uRes), 0.5);
              float f = clamp(1.0 - (v.z - v0.z)/ext, 0.0, 1.0), b = clamp(1.0 - (v0.z - v.z)/ext, 0.0, 1.0);
              float a = f*cone(T, l) + b*cone(T, l0) + cyl(T, l)*cyl(T, l0)*2.0; s += min(texture2D(tScene, q).rgb, 24.0)*a; w += a;
            }
            c = s/w;
          }
        }
        if (uVolOn > 0.5) { // depth-aware upsample from quarter size
          float z = linZ(texture2D(tDepth, vUv).r); vec2 p = vUv*uVp - 0.5, f = fract(p), b = (floor(p) + 0.5)/uVp; vec4 s = vec4(0.0); float w = 0.0;
          for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1), q = b + o/uVp, g = mix(1.0 - f, f, o); float k = (g.x*g.y + 0.001)/(0.01 + abs(linZ(texture2D(tDepth, q).r) - z)/z); s += texture2D(tVol, q)*k; w += k; }
          s /= w; c = c*s.a + s.rgb;
        }
        gl_FragColor = vec4(c, 1.0);
      }`,{...wr(),tScene:{value:null},tVol:{value:null},tVel:{value:null},tNear:{value:null},uRes:{value:new nt},uVp:{value:new nt},uMB:{value:0},uVolOn:{value:0},uT:{value:0}}),this.down=_s(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = texture2D(t, vUv+o*px).rgb;
        if (first > 0.5) { float m = max(c.r,max(c.g,c.b)); c = min(c, 30.0)*smoothstep(1.1, 2.1, m); }
        return c; }
      void main(){ gl_FragColor = vec4(s(vec2(0.0))*0.5 + (s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*0.125, 1.0); }`,{t:{value:null},px:{value:new nt},first:{value:0}}),this.up=_s(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px;
      vec3 s(float x, float y){ return texture2D(t, vUv+vec2(x,y)*px).rgb; }
      void main(){ gl_FragColor = vec4((s(-2.,0.)+s(2.,0.)+s(0.,2.)+s(0.,-2.)+2.*(s(-1.,1.)+s(1.,1.)+s(1.,-1.)+s(-1.,-1.)))/12.0*0.72, 1.0); }`,{t:{value:null},px:{value:new nt}},{blending:bi,transparent:!0}),this.u={tScene:{value:null},tBloom:{value:null},uPx:{value:new nt},...Yo,uHurt:{value:0},uShield:{value:0},uLow:{value:0},uFade:{value:0},uFadeCol:{value:new lt(0,0,0)},uT:{value:0},uAspect:{value:1},uExposure:{value:1.2},uFxaa:{value:1}},this.final=_s(`
      varying vec2 vUv;
      uniform sampler2D tScene, tBloom; uniform vec2 uPx;
      uniform float uHurt, uShield, uLow, uFade, uT, uAspect, uExposure, uFxaa, uSat, uCon; uniform vec3 uFadeCol, uSlope, uOffset, uPower;
      float luma(vec3 c){ c = c/(1.0+c); return dot(c, vec3(0.299,0.587,0.114)); }
      vec3 fxaa(vec2 uv){
        vec3 m = texture2D(tScene, uv).rgb;
        if (uFxaa < 0.5) return m;
        float nw = luma(texture2D(tScene, uv+vec2(-1.,-1.)*uPx).rgb), ne = luma(texture2D(tScene, uv+vec2(1.,-1.)*uPx).rgb);
        float sw = luma(texture2D(tScene, uv+vec2(-1.,1.)*uPx).rgb), se = luma(texture2D(tScene, uv+vec2(1.,1.)*uPx).rgb);
        float lm = luma(m), mn = min(lm,min(min(nw,ne),min(sw,se))), mx = max(lm,max(max(nw,ne),max(sw,se)));
        if (mx-mn < max(0.02, mx*0.11)) return m;
        vec2 d = vec2(-((nw+ne)-(sw+se)), (nw+sw)-(ne+se));
        float r = 1.0/(min(abs(d.x),abs(d.y)) + max((nw+ne+sw+se)*0.03125, 0.0078));
        d = clamp(d*r, -6.0, 6.0)*uPx;
        vec3 a = 0.5*(texture2D(tScene, uv-d*0.1667).rgb + texture2D(tScene, uv+d*0.1667).rgb);
        vec3 b = a*0.5 + 0.25*(texture2D(tScene, uv-d*0.5).rgb + texture2D(tScene, uv+d*0.5).rgb);
        float lb = luma(b);
        return (lb < mn || lb > mx) ? a : b;
      }
      // Grade in ACEScg, then Stephen Hill's fit of the ACES RRT and sRGB ODT.
      const mat3 TO_AP1 = mat3(0.613097,0.070194,0.020616, 0.339523,0.916354,0.109570, 0.047379,0.013452,0.869815);
      const mat3 RRT_SAT = mat3(0.970889,0.0108892,0.0108892, 0.0269633,0.986963,0.0269633, 0.00214758,0.00214758,0.96215);
      const mat3 ODT = mat3(1.60475,-0.10208,-0.00327, -0.53108,1.10813,-0.07276, -0.07367,-0.00605,1.07602);
      vec3 aces(vec3 c){
        c = TO_AP1*c;
        c = pow(max(c*uSlope + uOffset, 0.0), uPower);                            // CDL: slope, offset, power
        c = exp2((log2(max(c, 1e-6)) + 2.4739)*uCon - 2.4739);                    // contrast round middle grey, in stops
        c = max(mix(vec3(dot(c, vec3(0.272229,0.674082,0.053690))), c, uSat*(1.0 - uLow*0.55)), 0.0);
        c = RRT_SAT*c; c = (c*(c + 0.0245786) - 0.000090537)/(c*(0.983729*c + 0.432951) + 0.238081);
        return clamp(ODT*c, 0.0, 1.0);
      }
      void main(){
        vec2 q = vUv-0.5; float r2 = dot(q*vec2(uAspect,1.0), q*vec2(uAspect,1.0));
        vec3 c = fxaa(vUv) + texture2D(tBloom, vUv).rgb*0.2;
        c = aces(c*uExposure*(1.0 - 0.32*smoothstep(0.18, 0.95, r2)));
        float edge = smoothstep(0.16, 0.9, r2);
        c = mix(c, vec3(0.95,0.16,0.10), edge*min(0.6, uHurt*0.62 + uLow*(0.2+0.1*sin(uT*5.0))));
        c = mix(c, vec3(0.35,0.9,0.95), edge*uShield*0.5);
        c = mix(c, uFadeCol, uFade);
        c = mix(c*12.92, 1.055*pow(max(c,0.0), vec3(1.0/2.4))-0.055, step(0.0031308, c));
        gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453)-0.5)/255.0, 1.0);
      }`,this.u)}setSize(t,e,i){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),this.w===t&&this.h===e&&this.samples===i)return;Object.assign(this,{w:t,h:e,samples:i});for(let d of[this.rt,this.rt2,this.volA,this.volB,this.vel,this.tile,this.near,...this.mips])d?.depthTexture?.dispose(),d?.dispose();let n={type:ln,minFilter:je,magFilter:je,generateMipmaps:!1},r={...n,minFilter:Re,magFilter:Re},a=(d,u,f=n)=>new ei(Math.max(2,Math.ceil(d)),Math.max(2,Math.ceil(u)),{...f,depthBuffer:!!f.depthBuffer}),o=new rn(t,e,Vi);o.minFilter=o.magFilter=Re,this.rt=new ei(t,e,{...n,samples:i,depthBuffer:!0,depthTexture:o}),this.rt2=new ei(t,e,{...n,samples:i,depthBuffer:!0}),this.volA=a(t/4,e/4),this.volB=a(t/4,e/4),this.vel=a(t/2,e/2,{...r,depthBuffer:!0}),this.tile=a(t/2/Ko,e/2/Ko,r),this.near=a(t/2/Ko,e/2/Ko,r),this.mips=[];let l=t,c=e;for(let d=0;d<6;d++)l=Math.max(2,l>>1),c=Math.max(2,c>>1),this.mips.push(a(l,c));for(let d of[this.vol,this.volBlur,this.camVel,this.join])d.uniforms.tDepth.value=o;this.movers.u.tDepth.value=o,this.volBlur.uniforms.tVol.value=this.volA.texture,this.volBlur.uniforms.uPx.value.set(1/this.volA.width,1/this.volA.height),this.tileMax.uniforms.t.value=this.vel.texture,this.tileMax.uniforms.uPx.value.set(1/this.vel.width,1/this.vel.height),this.nearMax.uniforms.t.value=this.tile.texture,this.nearMax.uniforms.uPx.value.set(1/this.tile.width,1/this.tile.height),this.movers.u.uPx.value.set(1/this.vel.width,1/this.vel.height),this.movers.u.uAsp.value=t/e;let h=this.join.uniforms;h.tScene.value=this.rt.texture,h.tVol.value=this.volB.texture,h.tVel.value=this.vel.texture,h.tNear.value=this.near.texture,h.uRes.value.set(t,e),h.uVp.value.set(this.volA.width,this.volA.height),this.u.uPx.value.set(1/t,1/e),this.u.uAspect.value=t/e,this.u.uFxaa.value=i?0:1,this.cut=!0}blit(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t){let e=this.r,{cam:i}=t;e.autoClear=!1,t.vol&&this.sun.update(e,t.scene,t.focus,t.atm.lightDir),e.setRenderTarget(this.rt),e.clear(),e.render(t.scene,i),this.vp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);let n=this.join.uniforms;if(n.uVolOn.value=t.vol?1:0,Er(n,i),t.vol){let l=wa;Er(l,i),Er(this.volBlur.uniforms,i),l.uBn.value=Tr.n,l.uKeyDir.value.copy(t.atm.lightDir),l.uKey.value.copy(t.atm.sun.color).multiplyScalar(t.atm.sun.intensity*.3),l.uThin.value=1-(t.atm.under||0),this.blit(this.vol,this.volA),this.blit(this.volBlur,this.volB)}let r=this.movers,a=t.blur&&!this.cut&&t.dt>0;r.sync(this.vp),n.uMB.value=a?1:0,n.uT.value=(n.uT.value+1)%64,a&&(r.u.uShut.value=.5*(1/75)/t.dt,r.u.uNF.value.set(i.near,i.far),Er(this.camVel.uniforms,i),e.setRenderTarget(this.vel),e.clearDepth(),this.blit(this.camVel,this.vel),e.render(r.scene,i),this.blit(this.tileMax,this.tile),this.blit(this.nearMax,this.near)),(t.dt>0||this.cut)&&r.commit(),this.cut=!1,e.setRenderTarget(this.rt2),e.clearDepth(),this.blit(this.join,this.rt2),t.over&&(e.clearDepth(),e.render(...t.over));let o=this.rt2;for(let l=0;l<this.mips.length;l++){let c=this.down.uniforms;c.t.value=o.texture,c.px.value.set(1/o.width,1/o.height),c.first.value=l?0:1,this.blit(this.down,this.mips[l]),o=this.mips[l]}for(let l=this.mips.length-1;l>0;l--){let c=this.up.uniforms;c.t.value=this.mips[l].texture,c.px.value.set(1/this.mips[l].width,1/this.mips[l].height),this.blit(this.up,this.mips[l-1])}this.u.tScene.value=this.rt2.texture,this.u.tBloom.value=this.mips[0].texture,this.blit(this.final,null)}};var bh=class{constructor(t){let n=[],r=[];for(let o=0;o<=84;o++){let l=o===0?0:30*Math.pow(500,(o-1)/83);for(let c=0;c<120;c++){let h=c/120*ot;n.push(Math.cos(h)*l,0,Math.sin(h)*l)}}for(let o=0;o<84;o++)for(let l=0;l<120;l++){let c=o*120+l,h=o*120+(l+1)%120,d=c+120,u=h+120;r.push(c,h,d,h,u,d)}let a=new ye;a.setAttribute("position",new Pt(n,3)),a.setIndex(r),this.mesh=new mt(a,new se({uniforms:{...Kt,...vs,uC:{value:new nt}},side:Pe,vertexShader:`
uniform vec2 uC; uniform float uTime; uniform sampler2D uNoise;
varying vec3 vW; varying float vH;
void main(){
  vec2 w = position.xz + uC;
  vec2 q = w + vec2(uTime*5.0, uTime*2.0);
  float h = textureLod(uNoise, q*0.00006, 0.0).g*0.65 + textureLod(uNoise, q*0.00021+0.3, 1.0).g*0.35;
  vH = h;
  vW = vec3(w.x, ${Xs.toFixed(1)} + (h-0.62)*420.0, w.y);
  gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0);
}`,fragmentShader:`
varying vec3 vW; varying float vH;
${hn}${zd}
float hh(vec2 q){ return texture2D(uNoise, q*0.00021+0.3).g*0.55 + texture2D(uNoise, q*0.0008).g*0.3 + texture2D(uNoise, q*0.0027).r*0.15; }
void main(){
  vec3 v = vW - cameraPosition; float dist = length(v); vec3 d = v/dist;
  vec2 q = vW.xz + vec2(uTime*5.0, uTime*2.0);
  float h = hh(q), e = 46.0;
  vec3 n = normalize(vec3(h-hh(q+vec2(e,0.0)), 0.13, h-hh(q+vec2(0.0,e))));
  float l = clamp(dot(n, normalize(uSunDir+vec3(0.0,0.25,0.0)))*0.75+0.3, 0.0, 1.0);
  float crest = smoothstep(0.42, 0.86, h*0.6+vH*0.4);
  vec3 shade = mix(uHaze*0.62, uZenith*0.75+uHaze*0.25, 0.45);
  vec3 lit = uHaze*0.55 + uSunCol*0.62 + uHorizon*0.12;
  float sh = sunShade(vW); // islands lay long shadows across the deck
  vec3 c = mix(shade, lit, l*(0.35+0.65*crest)*(0.25+0.75*sh));
  c += uSunCol*0.25*pow(max(dot(d,uSunDir),0.0), 5.0)*crest*sh;
  // lightning under the deck, most visible at night
  float cellT = floor(uTime*1.7); vec2 lc = floor(vW.xz/2600.0);
  float fl = fract(sin(dot(lc+cellT, vec2(12.98,78.23)))*43758.5);
  c += vec3(0.5,0.62,1.0)*step(0.985, fl)*(1.0-crest)*(0.35+uNight)*fract(-uTime*1.7)*smoothstep(1500.0,300.0,length(fract(vW.xz/2600.0)-0.5)*2600.0);
  float f = atmoFog(dist*0.86);
  gl_FragColor = vec4(mix(c, atmoColor(d), f), 1.0);
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,t.add(this.mesh)}update(t){this.mesh.material.uniforms.uC.value.set(t.x,t.z)}},Gd=3400,Jo=class{constructor(t){this.cells=new Map,this.list=[];let e=new On;e.setAttribute("position",new Pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.aP=new Ye(new Float32Array(Gd*4),4).setUsage(Qn),this.aD=new Ye(new Float32Array(Gd*3),3).setUsage(Qn),e.setAttribute("aP",this.aP),e.setAttribute("aD",this.aD),this.geo=e,this.mesh=new mt(e,new se({uniforms:{...Kt},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:Kn,blendSrc:Bn,blendDst:kn,vertexShader:`
attribute vec4 aP; attribute vec3 aD;
varying vec2 vQ; varying vec3 vV; varying vec3 vI; varying vec3 vSun; uniform vec3 uSunDir;
void main(){
  vec4 mv = viewMatrix*vec4(aP.xyz, 1.0);
  float c = cos(aD.x), s = sin(aD.x);
  vec2 q = position.xy; vec2 o = vec2(c*q.x - s*q.y, (s*q.x + c*q.y));
  mv.xy += o*aP.w*vec2(1.0,0.82);
  vQ = q; vI = aD; vV = (vec4(mv.xyz,0.0)*viewMatrix).xyz;
  vec3 sv = mat3(viewMatrix)*uSunDir;
  vSun = vec3(c*sv.x + s*sv.y, -s*sv.x + c*sv.y, sv.z);
  gl_Position = projectionMatrix*mv;
}`,fragmentShader:`
varying vec2 vQ; varying vec3 vV; varying vec3 vI; varying vec3 vSun;
${hn}
void main(){
  float r2 = dot(vQ,vQ); if (r2 > 1.0) discard;
  float dist = length(vV); vec3 d = vV/dist;
  vec4 nz = texture2D(uNoise, vQ*0.21 + vI.x*3.7);
  float n = nz.g*0.75 + texture2D(uNoise, vQ*0.55 + vI.x*1.3).r*0.25;
  float body = (1.0-r2);
  float a = smoothstep(0.16, 0.72, body*0.95 + (n-0.55)*1.05);
  a *= vI.z*smoothstep(25.0, 210.0, dist);
  if (a < 0.006) discard;
  vec3 nn = normalize(vec3(vQ*0.95, sqrt(1.0-r2)*0.75) + vec3(nz.r-0.5, nz.g-0.5, 0.0)*1.1);
  float l = clamp(dot(nn, vSun)*0.55+0.5, 0.0, 1.0);
  l = mix(l, 1.0, vI.y*0.35)*(0.42+0.58*vI.y);
  vec3 shade = mix(uZenith*0.8+uHaze*0.22, uHaze*0.7, 0.45);
  vec3 lit = uSunCol*0.74 + uHaze*0.38 + uHorizon*0.1;
  vec3 c = mix(shade, lit, l);
  float fw = max(dot(d,uSunDir),0.0); fw *= fw; fw *= fw;
  c += uSunCol*fw*(1.0-a)*0.9;
  c = mix(c, atmoColor(d), atmoFog(dist));
  gl_FragColor = vec4(c*a, a);
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,t.add(this.mesh),this.tick=0}static make(t,e,i,n,r){let a=Te(r),o=[],l=Math.round(13+n*11),c=230*n,h=95*n,d=.7+a()*.8;for(let u=0;u<l;u++){let f=a()*ot,m=Math.sqrt(a()),y=Math.cos(f)*m*c*d,p=Math.sin(f)*m*c,x=(1-m*m)*a();o.push({x:t+y,y:e+x*h*1.7,z:i+p,s:(78+78*(1-m)+a()*42)*(.62+n*.38),r:a()*ot,h:.3+.7*x+a()*.1,a:.92})}return o}add(t,e){this.cells.set(t,e),this.dirty=!0}remove(t){this.cells.delete(t)&&(this.dirty=!0)}update(t){if(this.dirty){this.list=[];for(let o of this.cells.values())this.list.push(...o);this.dirty=!1,this.tick=0}if(this.tick-- >0)return;this.tick=7;let e=this.list;for(let o of e){let l=o.x-t.x,c=o.y-t.y,h=o.z-t.z;o.d=l*l+c*c+h*h}e.sort((o,l)=>l.d-o.d);let i=Math.max(0,e.length-Gd),n=e.length-i,r=this.aP.array,a=this.aD.array;for(let o=0;o<n;o++){let l=e[o+i];r[o*4]=l.x,r[o*4+1]=l.y,r[o*4+2]=l.z,r[o*4+3]=l.s,a[o*3]=l.r,a[o*3+1]=Math.min(1,l.h),a[o*3+2]=l.a}this.geo.instanceCount=n;for(let o of[this.aP,this.aD])o.clearUpdateRanges(),o.addUpdateRange(0,n*o.itemSize),o.needsUpdate=!0}density(t){let e=0;for(let i of this.list){if(Math.abs(i.x-t.x)>i.s)continue;let n=Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z)/i.s;n<1&&(e+=(1-n)*.8)}return Math.min(1,e)}};var OM=(s,t,e,i,n)=>.5*(2*t+(e-s)*n+(2*s-5*t+4*e-i)*n*n+(3*t-s-3*e+i)*n*n*n);function q0(s,t){let e=s.length-1,i=Ct(t,0,1)*e,n=Math.min(e-1,Math.floor(i)),r=i-n,a=o=>s[Ct(o,0,e)];return s[0].map((o,l)=>OM(a(n-1)[l],a(n)[l],a(n+1)[l],a(n+2)[l],r))}function $d(s,t,e,i,n){let r=[],a=[],o=(u,f)=>u*t+f%t;for(let u=0;u<s;u++)for(let f=0;f<t;f++)r.push(...e(u,f));for(let u=0;u<s-1;u++)for(let f=0;f<t;f++){let m=o(u,f),y=o(u,f+1),p=o(u+1,f),x=o(u+1,f+1);a.push(m,y,p,y,x,p)}let l=new ye;l.setAttribute("position",new Pt(r,3)),l.setIndex(a),l.computeVertexNormals();let c=[...l.attributes.normal.array],h=(u,f)=>{let m=Array.from({length:t},(M,R)=>e(u,R)),y=[0,1,2].map(M=>m.reduce((R,E)=>R+E[M],0)/t),p=r.length/3,x=new w(...m[0]).sub(new w(...y)),_=new w(...m[Math.floor(t/4)]).sub(new w(...y)),S=x.cross(_).normalize().multiplyScalar(f?-1:1);for(let M of[y,...m])r.push(...M),c.push(S.x,S.y,S.z);for(let M=0;M<t;M++){let R=p+1+M,E=p+1+(M+1)%t;f?a.push(p,E,R):a.push(p,R,E)}};i&&h(0,!0),n&&h(s-1,!1);let d=new ye;return d.setAttribute("position",new Pt(r,3)),d.setAttribute("normal",new Pt(c,3)),d.setIndex(a),d.userData.quads=(s-1)*t*2,d}function me(s,{seg:t=20,steps:e=4,capA:i=!0,capB:n=!0}={}){s=s.map(l=>[l[0],l[1],l[2],l[3]??0,l[4]??2.2,l[5]??0,l[6]??0]);let r=(l,c)=>{let[h,d,u,f,m,y,p]=q0(s,l),x=c*ot,_=Math.cos(x),S=Math.sin(x),M=2/Math.max(1.2,m),R=Math.max(.001,d)*Math.sign(_)*Math.abs(_)**M,E=Math.max(.001,u)*Math.sign(S)*Math.abs(S)**M,v=Math.cos(p),b=Math.sin(p);return[y+R*v-E*b,f+R*b+E*v,h]},a=(s.length-1)*e+1,o=$d(a,t,(l,c)=>r(l/(a-1),c/t),i,n);return o.userData.at=r,o}function Sn(s,{m:t=7,steps:e=3}={}){let i=[],n=o=>5*(.2969*Math.sqrt(o)-.126*o-.3516*o*o+.2843*o**3-.1036*o**4);for(let o=0;o<=t;o++){let l=(1-Math.cos(o/t*Math.PI))/2;i.push([l,n(l)])}for(let o=t-1;o>0;o--){let l=(1-Math.cos(o/t*Math.PI))/2;i.push([l,-n(l)])}let r=(s.length-1)*e+1,a=Array.from({length:r},(o,l)=>q0(s,l/(r-1)));return $d(r,i.length,(o,l)=>{let[c,h,d,u,f]=a[o],m=a[Math.max(0,o-1)],y=a[Math.min(r-1,o+1)],p=y[0]-m[0],x=y[1]-m[1],_=Math.hypot(p,x)||1,S=i[l][1]*f*u;return[c-x/_*S,h+p/_*S,d+(i[l][0]-.5)*u]},!0,!0)}function pi(s,t,e,{seg:i=8,rows:n=14,flat:r=1}={}){let a=new Os(s.map(c=>new w(...c))),o=a.computeFrenetFrames(n-1),l=a.getPoints(n-1);return $d(n,i,(c,h)=>{let d=h/i*ot,u=ue(t,e,c/(n-1)),f=o.normals[c],m=o.binormals[c],y=Math.cos(d)*u,p=Math.sin(d)*u*r;return[l[c].x+f.x*y+m.x*p,l[c].y+f.y*y+m.y*p,l[c].z+f.z*y+m.z*p]},!0,!0)}var ge=(s,t=18)=>new Eo(s.map(([e,i])=>new nt(Math.max(.001,e),i)),t).rotateX(Math.PI/2);function Fi(s,{size:t=1.6,seed:e=1,vary:i=.1,rule:n}={}){let r=new lt;return(a,o,l)=>{let c=n?.(a,o,l);if(c!=null)return c;let h=qs(Math.floor(l/t),Math.floor(Math.atan2(o,a)/ot*9),e),d=(h&1023)/1023;return r.set(s[(h>>>12)%s.length]).multiplyScalar(1-i/2+d*i).getHex()}}var Ea=new w,Wd=new w,G0=new w,wh=new w,qd=new w,Xd=new w,Yd=new Ut,W0=new Ut;function Ki(s,t,e,{n:i=40,u:n=[.15,.9],v:r=[0,1],size:a=1,cols:o=[3817036,5593707],lights:l=0,light:c=16726570,off:h=[0,0,0]}={}){let d=t.userData.at;for(let u=0;u<i;u++){let f=ue(...n,e()),m=ue(...r,e());if(Ea.fromArray(d(f,m)),Wd.fromArray(d(Math.min(1,f+.01),m)).sub(Ea),G0.fromArray(d(f,m+.01)).sub(Ea),wh.crossVectors(G0,Wd).normalize(),Xd.copy(Wd).normalize(),qd.crossVectors(wh,Xd).normalize(),!isFinite(qd.x)||wh.lengthSq()<.5)continue;Yd.makeBasis(qd,wh,Xd).setPosition(Ea.x+h[0],Ea.y+h[1],Ea.z+h[2]);let y=e(),p=a*(.5+e()),x=(S,M,R,E,v,b=0)=>s.add(S,{m:Yd.clone().multiply(W0.makeScale(M,R,E)),c:v,g:b}),_=o[Math.floor(e()*o.length)];if(u<l)x(W.box,p*.35,p*.25,p*1.1,c,2);else if(y<.45)x(W.box,p*(.5+e()),p*.34,p*(.8+e()*1.6),_);else if(y<.7)x(W.cyl6,p*.35,p*.7,p*.35,_);else{x(W.box,p*1.1,p*.22,p*1.5,_);for(let S=-1;S<=1;S++)s.add(W.box,{m:Yd.clone().multiply(W0.makeScale(1,1,1).setPosition(0,p*.14,S*p*.42)).multiply(new Ut().makeScale(p*.85,p*.12,p*.16)),c:1316381})}}}function Y0(s,{grass:t=!1}={}){let e=new _n({vertexColors:!0,roughness:.78,metalness:0,side:t?Pe:Zn});return Ys(e,s,i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; varying float vLeaf; varying vec3 vOP; uniform float uTime;`).replace("#include <color_vertex>",`vColor = vec4(color, 1.0);
#ifdef USE_INSTANCING_COLOR
vColor.rgb = mix(color, instanceColor*color, aGlow);
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLeaf = aGlow; vec3 at = instanceMatrix[3].xyz; vOP = position + at;
float gust = sin(uTime*1.3 + at.x*0.021 + at.z*0.017)*0.6 + sin(uTime*3.1 + at.x*0.09 + position.y*0.6)*0.25;
transformed.xz += vec2(0.8, 0.45)*gust*position.y*${t?"0.16":"0.012"};
${t?"transformed *= 1.0 - smoothstep(230.0, 360.0, distance(cameraPosition, (modelMatrix*vec4(at, 1.0)).xyz));":""}`),i.fragmentShader=i.fragmentShader.replace("#include <fog_pars_fragment>","").replace("#include <common>",`#include <common>
#include <fog_pars_fragment>
varying float vLeaf; varying vec3 vOP;${_h}`).replace("#include <color_fragment>",`#include <color_fragment>
float lf = texture2D(uNoise, vOP.xy*0.052 + vOP.z*0.037).g; float lf2 = texture2D(uNoise, vOP.zy*0.083 + vOP.x*0.061).g; ${t?"":"diffuseColor.rgb *= mix(1.0, 0.25 + 0.7*lf + 0.75*lf2, vLeaf);"}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
${t?"normal = normalize(mix(normal, normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz), 0.75));":"if (vLeaf > 0.2) normal = bumpN(-vViewPosition, normal, dHdxy(lf + lf2*0.8, 1.1), faceDirection);"}`).replace("#include <lights_fragment_end>",ba(t?"0.9*vLeaf":"vLeaf","vec3(1.25, 1.2, 0.62)"))})}var BM=Y0("tree"),kM=Y0("grass",{grass:!0}),X0=s=>t=>{let e=1+.42*zn(t.x*2.1+s*3.7,t.y*2.1+t.z*1.7+s,3);t.multiplyScalar(e)},zM=(s,t)=>(e,i)=>{let n=s+(t-s)*Math.min(1,Math.max(0,i*.5+.5));return new lt(n,n,n).getHex()},$0={};function HM(s,t,e){return $0[s+t+e]??=(()=>{let i=new Gt,n=Te(700+t*31+s.length),r=(a,o)=>i.add(a,{...o,g:o.g??1,smooth:!0});if(s==="pine"){i.add(ge([[.7,-3],[.55,1],[.1,15]],7),{r:[-Math.PI/2,0,0],c:e,smooth:!0});let a=5;for(let o=0;o<a;o++){let l=o/(a-1),c=4.5*(1-l*.74)*(.9+n()*.2),h=3.6+o*2.75,d=new $i(1,1,9,2,!0);r(d,{p:[(n()-.5)*.3,h+2,(n()-.5)*.3],s:[c,4.7,c],r:[(n()-.5)*.12,n()*ot,(n()-.5)*.12],g:1-l*.42-n()*.1,c:15923195,f:u=>{let f=Math.atan2(u.z,u.x),m=Math.hypot(u.x,u.z);u.y-=m*m*(.14+.1*Math.sin(f*4.5+o))}})}}else if(s==="spike"){i.add(pi([[0,-1,0],[.5,5,.3],[-.5,10,-.2],[.6,15,.4]],.95,.06,{seg:6,rows:8}),{c:e,smooth:!0});for(let a=0;a<3+t;a++){let o=n()*ot,l=4+n()*6,c=3+n()*2.5;i.add(pi([[0,l,0],[Math.cos(o)*c*.6,l+1,Math.sin(o)*c*.6],[Math.cos(o)*c,l+3.4,Math.sin(o)*c]],.36,.04,{seg:5,rows:6}),{c:e,smooth:!0}),n()<.75&&r(W.ico1,{p:[Math.cos(o)*c,l+3.2,Math.sin(o)*c],s:[1.5,.9,1.5],c:16777215,f:X0(a)})}}else{let a=(n()-.5)*1.6;i.add(pi([[0,-1,0],[a*.3,3,.2],[a,7.5,0]],.72,.34,{seg:7,rows:6}),{c:e,smooth:!0});let o=5;for(let l=0;l<o;l++){let c=l/(o-1)*ot+n(),h=l?2.9+n()*.8:0,d=l?2.5+n()*.8:3.9,u=l?6.6+n()*2.2:10.2,f=a+Math.cos(c)*h,m=Math.sin(c)*h;l&&i.add(pi([[a*.4,4.2,0],[f*.6,5.6,m*.6],[f,u,m]],.24,.1,{seg:5,rows:4}),{c:e,smooth:!0}),r(W.ico1,{p:[f,u,m],s:[d,d*.82,d],r:[0,c,0],c:16777215,paint:zM(.62,1),f:X0(l+t*7)})}}return i.done()})()}var VM=()=>$0.tuft??=(()=>{let s=Te(4),t=[],e=[],i=[],n=[];for(let a=0;a<7;a++){let o=s()*ot,l=s()*.55,c=Math.cos(o)*l,h=Math.sin(o)*l,d=.7+s()*.6,u=.075,f=Math.cos(o)*.45*d,m=Math.sin(o)*.45*d,y=-Math.sin(o)*u,p=Math.cos(o)*u,x=[c-y,0,h-p],_=[c+y,0,h+p],S=[c-y*.7+f*.35,d*.6,h-p*.7+m*.35],M=[c+y*.7+f*.35,d*.6,h+p*.7+m*.35],R=[c+f,d,h+m];for(let[E,v]of[[x,.45],[_,.45],[S,.85],[_,.45],[M,.85],[S,.85],[S,.85],[M,.85],[R,1.1]])t.push(...E),e.push(Math.cos(o)*.5,.8,Math.sin(o)*.5),i.push(v,v,v),n.push(1)}let r=new ye;return r.setAttribute("position",new Pt(t,3)),r.setAttribute("normal",new Pt(e,3)),r.setAttribute("color",new Pt(i,3)),r.setAttribute("aGlow",new Pt(n,1)),r.computeBoundingSphere(),r})(),GM=new Ce,WM=new Mi,qM=new Ut,XM=new w,YM=new w;function Z0(s,t,e,i){let n=new Ye(new Float32Array(e.length*16),16),r=new Ye(new Float32Array(e.length*3),3);return e.forEach((a,o)=>{qM.compose(XM.set(a.x,a.y,a.z),GM.setFromEuler(WM.set(a.rx||0,a.ry,a.rz||0)),YM.set(a.s,a.s*(a.h||1),a.s)).toArray(n.array,o*16),r.setXYZ(o,a.c.r,a.c.g,a.c.b)}),{geo:s,mat:t,M:n,C:r,n:e.length,sphere:i}}function K0(s,t,e){let i=new Fn(new w(0,40,0),e+90);return[0,1].map(n=>Z0(HM(s.tree,n,s.trunk),BM,t.filter((r,a)=>a%2===n),i)).filter(n=>n.n)}var J0=(s,t)=>Z0(VM(),kM,s,new Fn(new w(0,40,0),t+60));function j0(s){let t=new ui(s.geo,s.mat,1);return t.instanceMatrix=s.M,t.instanceColor=s.C,t.count=s.n,t.boundingSphere=s.sphere,t}var Ui=[{id:"verdant",name:"Verdant Reach",g1:7319103,g2:4164170,dirt:10254924,r1:9273464,r2:6116704,leaf:[3112262,4954693,8106058],trunk:7031348,tree:"round",trees:190,hill:44,peak:46,map:"#6aa84f"},{id:"amber",name:"Amber Shelf",g1:13673034,g2:12156986,dirt:11037250,r1:11565146,r2:7620954,leaf:[14181167,15242294,12075066],trunk:5913652,tree:"round",trees:170,hill:40,peak:74,map:"#d08a3c"},{id:"frost",name:"Pale Teeth",g1:15331831,g2:12966120,dirt:9347250,r1:7833756,r2:4675440,leaf:[3038302,4158577,2642010],trunk:4931656,tree:"pine",trees:150,hill:46,peak:150,map:"#c9dcea",snow:!0},{id:"blossom",name:"Petal Drift",g1:9421930,g2:6269043,dirt:11768426,r1:10128280,r2:6707832,leaf:[15833780,16235723,14577816],trunk:6242633,tree:"round",trees:180,hill:40,peak:60,map:"#ec9ab2"},{id:"ember",name:"Cinder Reef",g1:5720914,g2:4405311,dirt:3484208,r1:4207675,r2:2563881,leaf:[9059119,7024432,4139566],trunk:2891811,tree:"spike",trees:70,hill:38,peak:118,map:"#a8443a",lava:!0}],$M=240,jo=class{constructor(t,e,i={}){let n=Te(t);this.seed=t,this.biome=e;let r=Ui[e];this.o={sx:n()*90+20,sz:n()*90+20,f:.0068+n()*.0035,hill:r.hill*(.75+n()*.6),peak:r.peak*(.5+n()*.9),depth:150+n()*150,plat:46+n()*26,platH:17+n()*9,terrace:9+n()*8,river:!r.lava&&n()<.62,ra:n()*ot,riverH:7,...i},this.o.rc=Math.cos(this.o.ra),this.o.rs=Math.sin(this.o.ra),this.maxR=0,this.maxH=0,this.maxD=0;for(let a=0;a<64;a++)this.maxR=Math.max(this.maxR,this.edge(Math.cos(a/64*ot),Math.sin(a/64*ot)))}edge(t,e){let{sx:i,sz:n}=this.o;return $M*(.86+.34*Sr(t*1.15+i,e*1.15+n)+.11*Sr(t*4.2+n,e*4.2+i))}k(t,e){let i=Math.hypot(t,e);return i<.001?0:i/this.edge(t/i,e/i)}top(t,e){let i=this.o,n=Math.hypot(t,e),r=this.k(t,e);if(r>=1)return 0;let a=Math.pow($e(zn(t*i.f+i.sx,e*i.f+i.sz,5)*.9+.5),1.35)*i.hill,o=vh(t*i.f*.9+i.sz,e*i.f*.9+i.sx,4);a+=o*o*i.peak*(1-ii(.3,.92,r));let l=a/i.terrace,c=Math.floor(l);if(a=ue(a,(c+ii(.45,1,l-c))*i.terrace,.72)+5,a=ue(a,i.platH,1-ii(i.plat,i.plat*1.75,n)),i.river){let h=t*i.rc+e*i.rs,d=Math.abs(-t*i.rs+e*i.rc+Math.sin(h*.035)*9);h>i.plat*.9&&(a=Math.min(a,ue(i.riverH,a,ii(8,30,d))))}return a*=1-.55*ii(.82,1,r),a*(1-ii(.96,1,r))}bot(t,e){let i=this.o,n=this.k(t,e);if(n>=1)return 0;let r=Math.pow(1-Math.pow(n,1.55),.92),a=vh(t*.0095+i.sx,e*.0095+i.sz,4),o=Sr(t*.021+i.sz,e*.021+i.sx);return r*i.depth*(.42+.78*a)+r*Math.max(0,o)*70+9*(1-ii(.9,1,n))}topNormal(t,e,i,n=2.5){return i.set(this.top(t-n,e)-this.top(t+n,e),2*n,this.top(t,e-n)-this.top(t,e+n)).normalize()}};function tm(s){let t=new _n({vertexColors:!0,roughness:.9,metalness:0}),e=!!Ui[s].lava,i=!!Ui[s].snow;return Ys(t,"terrain"+(e?"L":"")+(i?"S":""),n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; varying float vGlow; varying vec3 vLP; varying vec3 vLN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = aGlow; vLP = position; vLN = normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; varying vec3 vLP; varying vec3 vLN;${_h}`).replace("#include <color_fragment>",`#include <color_fragment>
float ground = step(vGlow, -0.5); float rockiness = 0.0; float detail = 0.5; float relief = 0.5; float camD = length(vViewPosition);
if (ground > 0.5) {
  vec3 w = abs(vLN); w = w*w*w; w /= (w.x+w.y+w.z);
  vec3 p = vLP*0.021;
  vec4 a = texture2D(uNoise, p.zy*vec2(1.0,1.7))*w.x + texture2D(uNoise, p.xz)*w.y + texture2D(uNoise, p.xy*vec2(1.0,1.7))*w.z;
  vec3 p2 = vLP*0.083 + 0.37;
  vec4 b = texture2D(uNoise, p2.zy)*w.x + texture2D(uNoise, p2.xz)*w.y + texture2D(uNoise, p2.xy)*w.z;
  rockiness = 1.0 - smoothstep(0.55, 0.9, vLN.y);
  float nearK = 1.0 - smoothstep(900.0, 2600.0, camD);
  float strata = sin(vLP.y*0.42 + a.r*9.0)*0.5+0.5;
  detail = mix(a.a*0.5+b.a*0.5, a.b*0.42 + b.g*0.4 + strata*0.18, rockiness);
  relief = mix(a.a, a.b*0.6 + a.g*0.6 + b.g*0.25*nearK, rockiness);
  diffuseColor.rgb *= mix(1.0, mix(0.72+0.56*detail, 0.58+0.8*detail, rockiness), 0.35+0.65*nearK);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(1.12,1.05,0.8), (1.0-rockiness)*smoothstep(0.45,0.7,a.r)*0.55);
}`).replace("#include <roughnessmap_fragment>",`float icy = ${i?"smoothstep(0.55, 0.85, min(vColor.r, vColor.b))*ground":"0.0"};
float roughnessFactor = ground > 0.5 ? mix(mix(0.96 - 0.1*detail, 0.86 - 0.3*detail, rockiness), 0.5 + 0.3*detail, ${e?"0.8":"icy"}) : 0.72;`).replace("#include <lights_fragment_end>",i?ba("icy*0.55","vec3(0.5, 0.85, 1.3)"):"#include <lights_fragment_end>").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
if (ground > 0.5 && camD < 2200.0) normal = bumpN(-vViewPosition, normal, dHdxy(relief, mix(0.9, 5.5, rockiness)*(1.0-camD/2200.0)), faceDirection);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (vGlow > 0.0) totalEmissiveRadiance += vColor.rgb*vGlow*(vGlow < 1.0 ? uNight*6.0 : 1.0);
{ vec3 vd = normalize(vFogVec), nw = normalize((vec4(normal, 0.0)*viewMatrix).xyz); totalEmissiveRadiance += envSpec(vd, nw, vec3(0.04), roughnessFactor)*(0.55 + 0.45*nw.y)*0.8; }
${e?`if (ground > 0.5) {
  float cr = abs(texture2D(uNoise, (vLP.xz + vLP.y*0.6)*0.0062).r - 0.5) + 0.05*abs(texture2D(uNoise, vLP.xz*0.03+vLP.y*0.02).r-0.5);
  float lv = smoothstep(0.026, 0.0, cr)*(0.65+0.35*sin(uTime*0.8+vLP.x*0.02));
  totalEmissiveRadiance += vec3(3.4,0.72,0.12)*lv*lv;
}`:""}`),n.fragmentShader=n.fragmentShader.replace("#include <fog_pars_fragment>","").replace("#include <common>",`#include <common>
#include <fog_pars_fragment>`)})}var em=new se({uniforms:Kt,transparent:!0,depthWrite:!1,side:Pe,vertexShader:"attribute vec3 aF; varying vec3 vF; varying vec3 vV; void main(){ vF = aF; vec4 mv = modelViewMatrix*vec4(position,1.0); vV = (vec4(mv.xyz,0.0)*viewMatrix).xyz; gl_Position = projectionMatrix*mv; }",fragmentShader:`varying vec3 vF; varying vec3 vV;
${hn}
void main(){
  float fall = vF.z, x = vF.x*2.0-1.0;
  float s = texture2D(uNoise, vec2(vF.x*0.35, vF.y*0.0042 - uTime*mix(0.06,0.34,min(fall*6.0,1.0)))).r;
  float s2 = texture2D(uNoise, vec2(vF.x*1.1+0.4, vF.y*0.011 - uTime*mix(0.1,0.52,min(fall*6.0,1.0)))).b;
  float foam = smoothstep(0.42, 0.75, s*0.55+s2*0.5);
  float white = mix(foam*0.55, 0.45+0.55*foam, min(fall*8.0,1.0));
  vec3 water = mix(uZenith*0.35+vec3(0.02,0.14,0.16), uHorizon*0.9, 0.25);
  vec3 c = mix(water, uHaze*0.55+uSunCol*0.5+uHorizon*0.2, white);
  float a = mix(0.94, 0.35+0.6*foam, min(fall*5.0,1.0))*smoothstep(1.0, 0.72, abs(x)+(s-0.5)*0.35*min(fall*9.0,1.0))*(1.0-smoothstep(0.35,1.0,fall));
  float fd = length(vV);
  gl_FragColor = vec4(mix(c, atmoColor(vV/fd), atmoFog(fd)), a);
}`}),un=new lt,Zs=new lt,Ta=new lt,Ar=new w;function Q0(s,t,e,i){let n=Ui[s.biome],r=[],a=[],o=[],l=[],c=[],h=new lt(n.g1),d=new lt(n.g2),u=new lt(n.dirt),f=new lt(n.r1),m=new lt(n.r2),y=(x,_,S,M,R)=>{r.push(x,_,S),a.push(M.x,M.y,M.z),o.push(R.r,R.g,R.b),l.push(-1)},p=(x,_)=>{let S=r.length/3;for(let M=0;M<=x;M++){let R=Math.pow(M/x,_?.86:.72);for(let E=0;E<e;E++){let v=E/e*ot,b=Math.cos(v),L=Math.sin(v),C=R*s.edge(b,L),I=b*C,O=L*C;if(_){let N=s.top(I,O);s.topNormal(R>.97?I*.97:I,R>.97?O*.97:O,Ar,3);let B=zn(I*.02+7,O*.02+3,3);un.lerpColors(h,d,$e(.5+B*1.3)),Zs.lerpColors(f,m,$e(.35+B));let k=ii(.9,.62,Ar.y+B*.08);un.lerp(u,ii(.86,1,R)*.8),un.lerp(Zs,k),n.snow&&un.lerp(Ta.set(16054783),ii(50,90,N)*ii(.5,.75,Ar.y)),s.maxH=Math.max(s.maxH,N),y(I,N,O,Ar,un)}else{let N=-s.bot(I,O),B=4,k=Math.min(1,.985/Math.max(R,.01)),Y=I*k,z=O*k;Ar.set(s.bot(Y-B,z)-s.bot(Y+B,z),-2*B,s.bot(Y,z-B)-s.bot(Y,z+B)),Ar.normalize();let j=$e(-N/(s.o.depth*.9)),X=Sr(I*.03,N*.06+O*.03);un.lerpColors(f,m,$e(j*1.1+X*.35)),un.lerp(Zs.lerpColors(d,u,.4),ii(18,3,-N)*.75),s.maxD=Math.max(s.maxD,-N),y(I,N,O,Ar,un)}}}for(let M=0;M<x;M++)for(let R=0;R<e;R++){let E=S+M*e+R,v=S+M*e+(R+1)%e,b=E+e,L=v+e;_?c.push(E,v,b,v,L,b):c.push(E,b,v,v,b,L)}};return p(t,!0),p(i,!1),{pos:r,nor:a,col:o,glow:l,idx:c}}function Zd(s,t){let e=s.pos.length/3,i=new ye,n=(a,o)=>{let l=new Float32Array(a.length+o.length);return l.set(a),l.set(o,a.length),l},r=new Uint32Array(s.idx.length+t.p.length/3);r.set(s.idx);for(let a=0;a<t.p.length/3;a++)r[s.idx.length+a]=e+a;return i.setAttribute("position",new ai(n(s.pos,t.p),3)),i.setAttribute("normal",new ai(n(s.nor,t.n),3)),i.setAttribute("color",new ai(n(s.col,t.c),3)),i.setAttribute("aGlow",new ai(n(s.glow,t.g),1)),i.setIndex(new ai(r,1)),i.computeBoundingSphere(),i}function im(s,t,e,i,n,r,a,o){let l=new lt(Ws(t.leaf,e)).offsetHSL((e()-.5)*.02,0,(e()-.5)*.07),c=e()*ot;if(o){s.add(t.tree==="round"?W.octa:W.cone4,{p:[i,n+a*(t.tree==="round"?8:9),r],s:t.tree==="round"?[a*5.5,a*6.5,a*5.5]:[a*4,a*18,a*4],r:[0,c,0],c:l,smooth:!0});return}if(t.tree==="pine"){s.add(W.cyl6,{p:[i,n+a*2,r],s:[a*.55,a*5,a*.55],c:t.trunk});for(let h=0;h<3;h++)s.add(W.cone6,{p:[i,n+a*(6.5+h*4.6),r],s:[a*(4.3-h*1.15),a*7.2,a*(4.3-h*1.15)],r:[0,c+h,0],c:Ta.copy(l).lerp(Zs.set(15923195),h*.24+e()*.1),smooth:!0})}else if(t.tree==="spike")s.add(W.cone5,{p:[i,n+a*6,r],s:[a*1.1,a*15,a*1.1],r:[(e()-.5)*.5,c,(e()-.5)*.5],c:t.trunk}),e()<.5&&s.add(W.ico0,{p:[i,n+a*10,r],s:[a*3,a*1.6,a*3],r:[0,c,0],c:l,smooth:!0});else{s.add(W.cyl6,{p:[i,n+a*3,r],s:[a*.7,a*7,a*.7],c:t.trunk});for(let h=0;h<3;h++){let d=c+h*2.1,u=h?a*2.7:0,f=a*(h?3.1:4.4);s.add(W.ico0,{p:[i+Math.cos(d)*u,n+a*(h?7+e()*2:10),r+Math.sin(d)*u],s:[f,f*.85,f],r:[e(),d,0],c:h?Ta.copy(l).multiplyScalar(.86):l,smooth:!0})}}}function Kd(s,t,e,i,n,r,a=1,o=1){let l=Ws([15852748,15258288,14541791,15981768],t),c=Ws([13194303,12077119,4161414,13994556],t),h=(7+t()*4)*a,d=(8+t()*5)*a,u=(6+t()*4)*a*o,f=Math.cos(r),m=Math.sin(r),y=(p,x,_)=>[e+p*f+_*m,i+x,n-p*m+_*f];s.add(W.box,{p:y(0,u/2-2,0),s:[h,u+4,d],r:[0,r,0],c:l}),s.add(W.cone4,{p:y(0,u+2.4*a,0),s:[h*.82,5*a,d*.82],r:[0,r+Math.PI/4,0],c});for(let p of[-1,1])for(let x=0;x<o;x++)for(let _ of[-.25,.25])s.add(W.box,{p:y(h*_,(x+.5)*(u/o),p*d/2),s:[1.5*a,2*a,.4],r:[0,r,0],c:16763001,g:.5}),s.add(W.box,{p:y(p*h/2,(x+.5)*(u/o),d*_),s:[.4,2*a,1.5*a],r:[0,r,0],c:16763001,g:.5})}function Jd(s,{village:t=0,dress:e}={}){let i=Ui[s.biome],n=Te(s.seed+77),r=new w,a=new Gt,o=new Gt,l=s.o,c=(m,y)=>{let p=n()*ot,x=Math.cos(p),_=Math.sin(p),S=ue(m,y,Math.sqrt(n()))*s.edge(x,_);return[x*S,_*S]},h=0,d=[],u=[];for(let m=0;m<i.trees*4&&h<i.trees;m++){let[y,p]=c(.05,.93);if(Math.hypot(y,p)<l.plat*1.15||zn(y*.013+40,p*.013+11,3)<-.05&&n()<.8)continue;if(l.river){let S=y*l.rc+p*l.rs,M=Math.abs(-y*l.rs+p*l.rc+Math.sin(S*.035)*9);if(S>l.plat*.7&&M<22)continue}if(s.topNormal(y,p,r),r.y<.8)continue;let x=s.top(y,p),_=.75+n()*.75;d.push({x:y,y:x-.6,z:p,s:_,h:.9+n()*.3,ry:n()*ot,rx:(n()-.5)*.12,rz:(n()-.5)*.12,c:new lt(Ws(i.leaf,n)).offsetHSL((n()-.5)*.025,0,(n()-.5)*.08)}),h%2===0&&im(o,i,n,y,x-1,p,_*1.3,1),h++}for(let m=0;m<26;m++){let[y,p]=c(.2,.95),x=2+n()*6;a.add(W.ico1,{p:[y,s.top(y,p)+x*.1,p],s:[x,x*(.6+n()*.5),x*(.8+n()*.4)],r:[n()*3,n()*3,0],c:Ta.set(i.r1).lerp(Zs.set(i.r2),n()*.6)})}if(i.snow||i.lava)for(let m=0;m<8;m++){let[y,p]=c(.3,.92),x=s.top(y,p),_=.7+n();for(let S=0;S<4;S++){let M={p:[y+(n()-.5)*9*_,x+5*_,p+(n()-.5)*9*_],s:[1.7*_,(9+n()*9)*_,1.7*_],r:[(n()-.5)*.7,n()*3,(n()-.5)*.7],c:i.lava?16738864:7330034,g:i.lava?1.6:1.1};a.add(W.octa,M),S<2&&o.add(W.octa,M)}}for(let m=0,y=0;m<t&&y<300;y++){let p=n()*ot,x=l.plat*(.35+n()*1.15),_=Math.cos(p)*x,S=Math.sin(p)*x;s.topNormal(_,S,r,5),!(r.y<.86)&&(Kd(a,n,_,s.top(_,S),S,n()*ot,1.1,n()<.25?2:1),m++)}if(e?.(a,o,s,n),!i.lava)for(let m=0;m<9e3&&u.length<2400;m++){let[y,p]=c(.04,.94);if(zn(y*.021+9,p*.021+4,2)<-.04||t&&Math.hypot(y,p)<l.plat*.9)continue;let x=s.top(y,p);l.river&&x<l.riverH+1.5||Math.abs(s.top(y+2,p)-x)+Math.abs(s.top(y,p+2)-x)>1.5||u.push({x:y,y:x-.1,z:p,s:1.3+n()*1.3,h:.8+n()*.5,ry:n()*ot,c:Ta.set(i.g1).lerp(Zs.set(i.g2),n()).multiplyScalar(i.snow?.8:1.15).clone()})}let f={shape:s,hi:Zd(Q0(s,46,132,24),a),lo:Zd(Q0(s,15,48,9),o),water:null,veg:K0(i,d,s.maxR),grass:u.length?J0(u,s.maxR):null};if(l.river){let m=[],p=0;for(let b=l.plat*.92;;b+=6){let L=-Math.sin(b*.035)*9,C=b*l.rc-L*l.rs,I=b*l.rs+L*l.rc;if(s.k(C,I)>.985)break;p=Math.max(s.top(C,I)+.9,1.5),m.push([C,p,I,0])}let x=m[m.length-1],_=250+n()*130;if(x)for(let b=1;b<=22;b++){let L=b/22,C=Math.pow(L,.55)*26;m.push([x[0]+l.rc*C,x[1]+.5-L*L*_*.55-L*_*.45+(b<2?4:0),x[2]+l.rs*C,L])}let S=[],M=[],R=[],E=0;m.forEach((b,L)=>{L&&(E+=Math.hypot(b[0]-m[L-1][0],b[1]-m[L-1][1],b[2]-m[L-1][2]));let C=11*(1+b[3]*1.3);if(S.push(b[0]+l.rs*C,b[1],b[2]-l.rc*C,b[0]-l.rs*C,b[1],b[2]+l.rc*C),M.push(0,E,b[3],1,E,b[3]),L){let I=L*2;R.push(I-2,I-1,I,I-1,I+1,I)}});let v=new ye;v.setAttribute("position",new Pt(S,3)),v.setAttribute("aF",new Pt(M,3)),v.setIndex(R),v.computeBoundingSphere(),f.water=v}return f}function nm(s,t){let e=Ui[t],i=Te(s),n=new Gt,r=new yn(120,26,14,56),a=r.attributes.position,o=new w,l=i()*50;for(let h=0;h<a.count;h++){o.fromBufferAttribute(a,h);let d=Math.atan2(o.y,o.x),u=Math.cos(d)*120,f=Math.sin(d)*120,m=1+.55*zn(Math.cos(d)*2.4+l+o.z*.02,Math.sin(d)*2.4+Math.hypot(o.x-u,o.y-f)*.02,4)+.25*Math.max(0,-Math.sin(d));a.setXYZ(h,u+(o.x-u)*m,f+(o.y-f)*m,o.z*m)}r.computeVertexNormals();let c={pos:[...a.array],nor:[...r.attributes.normal.array],col:[],glow:[],idx:[...r.index.array]};for(let h=0;h<a.count;h++){let d=r.attributes.normal.getY(h);un.lerpColors(Zs.set(e.r1),Ta.set(e.r2),$e(.4+zn(a.getX(h)*.03,a.getY(h)*.03,2))),un.lerp(Zs.set(e.g1),ii(.55,.85,d)),c.col.push(un.r,un.g,un.b),c.glow.push(-1)}for(let h=0;h<16;h++){let d=.5+i()*2.1,u=146;im(n,e,i,Math.cos(d)*u,Math.sin(d)*u-4,(i()-.5)*24,.7+i()*.4,0)}return Zd(c,n)}var jd=(s=1,t=0)=>`float glass = step(vGlow, -0.5), mxC = max(vColor.r, max(vColor.g, vColor.b)), mnC = min(vColor.r, min(vColor.g, vColor.b));
float bare = (1.0 - smoothstep(0.5, 0.72, (mxC - mnC)/max(mxC, 1e-3)))*(1.0 - smoothstep(0.34, 0.6, mxC))*(1.0 - glass)*${s.toFixed(2)};
float grime = texture2D(uNoise, vOP.xz*0.11 + vOP.y*0.07).b, fine = texture2D(uNoise, vOP.zy*0.43 + vOP.x*0.31).a;
float roughnessFactor = mix(mix(0.46, 0.44, bare) + 0.24*(grime - 0.4) + 0.16*(fine - 0.5) + ${t.toFixed(2)}, 0.05, glass);
diffuseColor.rgb = mix(diffuseColor.rgb*(1.0 - 0.16*grime), diffuseColor.rgb*1.7 + 0.03, bare); bare *= 0.85;`;function li({anim:s="",coat:t=0,sss:e="",metal:i=1,dull:n=0}={}){let r={value:0},a={value:new lt(1,1,1)},o=t?new Co({vertexColors:!0,roughness:.5,metalness:0,clearcoat:t,clearcoatRoughness:.12}):new _n({vertexColors:!0,roughness:.5,metalness:0});return Ys(o,"hull"+s+e+(t?"C":"")+i+n,l=>{l.uniforms.uFlash=r,l.uniforms.uTint=a,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; varying float vGlow; varying vec3 vOP; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = aGlow; vOP = position;${s}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; varying vec3 vOP; uniform float uFlash; uniform vec3 uTint;
#include <fog_pars_fragment>`).replace(/#include <fog_pars_fragment>(?![\s\S]*#include <fog_pars_fragment>)/,"").replace("#include <roughnessmap_fragment>",jd(i,n)).replace("#include <metalnessmap_fragment>","float metalnessFactor = bare;").replace("#include <lights_fragment_end>",e?ba(e,"vec3(0.6, 1.0, 1.25)"):"#include <lights_fragment_end>").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ vec3 vd = normalize(vFogVec), nw = normalize((vec4(normal, 0.0)*viewMatrix).xyz);
  vec3 f0 = mix(vec3(glass > 0.5 ? 0.07 : 0.04), diffuseColor.rgb, metalnessFactor);
  vec3 es = envSpec(vd, nw, f0, roughnessFactor); totalEmissiveRadiance += mix(es, vec3(dot(es, vec3(0.3, 0.5, 0.2))), 0.55*metalnessFactor)*(glass > 0.5 ? 1.5 : 1.0);
  ${t?`float cv = max(dot(-vd, nw), 0.0); totalEmissiveRadiance += atmoEnv(reflect(vd, nw), 0.08)*(0.04 + 0.96*pow(1.0 - cv, 5.0))*${t.toFixed(2)};`:""} }
totalEmissiveRadiance += vColor.rgb*uTint*max(vGlow,0.0)*((vGlow > 0.0 && vGlow < 1.0) ? uNight*6.0 : 1.0) + vec3(1.0,0.62,0.42)*uFlash*uFlash*0.5;`)}),o.userData={flash:r,tint:a},o}var Ms=li(),Wi=2895676,oi=4672348,wi=9187130,Ji=16726570,Eh=15722194,ZM=3137743,sm=16755514,rm=(s,t=s)=>e=>{let i=.5-e.z;e.x*=1-i*(1-s),e.y*=1-i*(1-t)},KM={},ji=(s,t)=>KM[s]??=t(),Th=()=>ji("wasp",()=>{let s=new Gt,t=me([[-3.6,.5,.45],[-2.6,1.35,1.2],[-1.2,1.5,1.35],[-.5,1.05,.95],[.5,1.75,1.55],[2.2,1.5,1.35],[3.8,.85,.8],[4.8,.5,.5]],{seg:16,steps:4});s.add(t,{smooth:!0,paint:(i,n,r)=>r>.2&&Math.floor(r*1.7)%2===0?wi:r<-3?1513762:Wi}),s.add(W.ico1,{p:[0,.1,-3.2],s:[.95,.8,.95],c:Ji,g:3.2,smooth:!0}),s.add(ge([[.86,-3.5],[1.16,-3.2],[1.2,-2.5]],16),{c:oi,smooth:!0});let e=Sn([[1.1,0,.6,2.4,.16],[2.7,0,1.5,2,.13],[4.3,0,1.2,1.7,.11],[5.5,0,-.4,1.2,.1],[6,0,-2.6,.4,.1]],{m:5,steps:3});for(let i=0;i<3;i++){let n=i/3*ot+Math.PI/2;s.add(e,{r:[0,0,n],smooth:!0,paint:r=>r>4.6?wi:oi}),s.add(W.ico0,{p:[Math.cos(n)*3.1,Math.sin(n)*3.1,2],s:[.3,.3,.8],c:Ji,g:2.4})}for(let i of[-1,1])s.add(pi([[i*.7,-.7,-3],[i*1.3,-1.3,-4.3],[i*.6,-1.2,-5.5]],.24,.04,{seg:6}),{c:9211804,smooth:!0});return s.add(ge([[.5,4.4],[.8,4.7],[.9,5.5],[.7,5.4],[.5,4.8]],14),{c:1513762,smooth:!0}),s.add(W.cyl12,{p:[0,0,5],r:[Math.PI/2,0,0],s:[.66,.1,.66],c:Ji,g:4}),s.done()}),Ah=()=>ji("talon",()=>{let s=new Gt,t=me([[-10.5,.06,.06,-.2],[-8.5,.36,.3,-.15],[-5,.86,.72,0],[-1,1.3,1,.1,2.8],[3,1.75,1.05,.1,3.4],[6.6,1.5,.9,.1,3]],{seg:20,steps:4});return s.add(t,{smooth:!0,paint:Fi([Wi,Wi,3422278],{size:1.3,seed:3,vary:.22,rule:(e,i,n)=>n<-8.9||i>.55&&Math.abs(e)<.3?wi:void 0})}),Ki(s,t,Te(8),{n:16,u:[.45,.95],v:[.05,.45],size:.36,cols:[oi,1513762]}),s.add(me([[-5.4,.05,.05,.5],[-3.9,.44,.52,.68],[-2,.5,.62,.8],[.4,.14,.16,1]],{seg:14}),{smooth:!0,c:Ji,g:1.9}),s.pair(Sn([[1.5,0,3.2,5.4,.1],[4.4,-.1,2,3.7,.09],[7.4,-.05,.1,2.3,.08],[9.3,.5,-2,1.5,.08],[9.7,1.7,-3.7,.7,.08]],{m:7,steps:4}),{smooth:!0,paint:(e,i)=>e>8.4||i>.45?wi:e>5.6&&e<6.1?Ji:e>3&&e<3.3?1513762:oi}),s.pair(Sn([[1.5,.7,5,3,.09],[2.5,2.2,6.5,2,.08],[3,3.7,8.2,.8,.08]]),{smooth:!0,c:wi}),s.pair(me([[.4,.72,.62,0,3.4],[2,.95,.85,0,3],[6.4,.95,.9,0,2.3],[8,.78,.78]],{seg:16,capA:!1}),{p:[2.35,-.25,0],smooth:!0,c:Wi}),s.pair(ge([[.02,1.3],[.7,.42]],14),{p:[2.35,-.25,0],c:790035}),s.pair(ge([[.76,7.8],[.98,8.3],[.9,9.3],[.76,9.2],[.6,8.2]],16),{p:[2.35,-.25,0],c:1513762,smooth:!0}),s.pair(W.cyl12,{p:[2.35,-.25,8.4],r:[Math.PI/2,0,0],s:[.66,.1,.66],c:Ji,g:4.4}),s.pair(ge([[.16,-4.3],[.24,-4.2],[.24,-3.4],[.14,-3.3],[.14,0]],8),{p:[3.5,-.65,1],c:9211804,smooth:!0}),s.done()}),Rh=()=>ji("mauler",()=>{let s=new Gt,t=Te(31),e=me([[-17,1.6,1.3,-1,3.5],[-14,3.6,2.8,-.6,4],[-7,5.2,3.8,0,5],[4,6,4.4,.2,5.5],[12,5.2,4,.4,4.5],[16,3.6,3,.6,3.5]],{seg:28,steps:4});s.add(e,{smooth:!0,paint:Fi([Wi,3422278,2500916],{size:2.3,seed:6,vary:.26,rule:(n,r,a)=>a<-12.6||a>-5.4&&a<-4.4?wi:void 0})}),Ki(s,e,t,{n:70,u:[.18,.95],size:.95,lights:14,cols:[oi,2303535,5988466]}),s.add(me([[-7.5,1,.3,4],[-5,2.3,1.5,4.8,4],[2,2.6,2,5,4],[9,1.7,1.2,4.8,3.5]],{seg:18}),{smooth:!0,paint:Fi([oi,3948624],{size:1.8,seed:2,vary:.2,rule:(n,r,a)=>a<-5&&r>4.8?[Ji,3]:void 0})});let i=ge([[2.5,-9.6],[3.1,-9.9],[3.7,-9],[3.5,-7.4],[3.9,-6.8],[3.9,2],[3.5,2.8],[3.7,8.5],[2.9,11],[2.7,11],[2.3,9.6]],22);s.pair(i,{p:[10.6,-.6,2.4],smooth:!0,paint:Fi([oi,3948624],{size:2.6,seed:5,vary:.22,rule:(n,r,a)=>a<-8.6?wi:a>2&&a<3.2?1513762:void 0})}),s.pair(ge([[.02,-6.5],[2.55,-7]],18),{p:[10.6,-.6,2.4],c:790035});for(let n=0;n<8;n++)s.pair(W.box,{p:[10.6,-.6,-5.2],r:[0,0,n/8*Math.PI],s:[4.9,.22,.7],c:6975618});s.pair(W.cyl20,{p:[10.6,-.6,12.2],r:[Math.PI/2,0,0],s:[2.35,.2,2.35],c:Ji,g:3.6}),s.pair(Sn([[5,.4,3,10,.2],[8.2,0,3,8,.2]]),{smooth:!0,c:wi});for(let n of[-3,1,5])s.pair(pi([[5.4,2.6,n],[7.6,3.5,n+.5],[9.4,2.6,n+.6]],.42,.34,{seg:7}),{c:6975618,smooth:!0});return s.add(ge([[.02,-3.2],[1.6,-2.9],[2.9,-1.6],[3.1,0],[2.9,1.4]],18),{p:[0,-4.6,-4],r:[-Math.PI/2,0,0],c:oi,smooth:!0}),s.pair(ge([[.34,-9.5],[.5,-9.5],[.5,-8.4],[.32,-8.3],[.32,-2]],10),{p:[1,-6.2,-2.4],c:1316381,smooth:!0}),s.pair(me([[-2.6,1,.9,0,5],[2.6,1,.9,0,5]],{seg:16,steps:1}),{p:[3.4,5,4],r:[-.5,0,0],c:3422278,smooth:!0}),s.done()}),am=()=>ji("tbase",()=>{let s=new Gt;return s.add(W.cyl6,{p:[0,-2,0],s:[8,12,8],c:Wi}),s.add(W.cyl6,{p:[0,4.6,0],s:[6,1.6,6],c:wi}),s.add(W.cyl12,{p:[0,6.4,0],s:[3,3,3],c:oi}),s.done()}),om=()=>ji("thead",()=>{let s=new Gt,t=me([[-4,1.5,1,.3,4],[-1.6,3,2,.1,4.5],[2.4,3.6,2.5,.2,4.5],[4.8,2.4,1.6,.3,4]],{seg:20,steps:3});return s.add(t,{smooth:!0,paint:Fi([oi,3948624],{size:1.6,seed:7,vary:.2})}),Ki(s,t,Te(3),{n:14,v:[.05,.45],u:[.4,.95],size:.6,cols:[Wi,6975618]}),s.add(W.box,{p:[0,1.1,-3.3],s:[2.3,.7,.9],c:Ji,g:3.4}),s.pair(ge([[.5,-11.8],[.85,-11.8],[.85,-10.2],[.55,-10],[.55,-6.4],[.8,-6.2],[.8,-3]],12),{p:[2.3,-.3,0],c:1316381,smooth:!0}),s.pair(me([[-2,.5,2.3,0,4],[3,.7,2.9,0,4]],{seg:14,steps:2}),{p:[4.2,.4,.6],smooth:!0,c:wi}),s.done()}),lm=()=>ji("spire",()=>{let s=new Gt,t={r:[-Math.PI/2,0,0]},e=me(Array.from({length:9},(i,n)=>{let r=n/8,a=ue(15,4.6,Math.pow(r,.72));return[8+r*118,a,a,0,1.55,0,r*2.7]}),{seg:24,steps:7});s.add(e,{...t,smooth:!0,paint:Fi([Wi,oi,3553865],{size:5,seed:12,vary:.24})}),Ki(s,{userData:{at:(i,n)=>{let r=e.userData.at(i,n);return[r[0],r[2],-r[1]]}}},Te(14),{n:46,u:[.03,.7],size:1.6,cols:[oi,Wi,5988466]}),s.add(ge([[36,-4],[35,4],[28,7],[27,10],[20,12],[14,18]],6),{...t,paint:Fi([Wi,3553865],{size:4,seed:3,vary:.2})});for(let i=0;i<6;i++){let n=i/6*ot,r=Math.cos(n),a=Math.sin(n);s.add(pi([[r*31,4,a*31],[r*27,24,a*27],[r*17,38,a*17],[r*9,46,a*9]],4.2,1.2,{seg:7}),{c:i%2?Wi:oi,smooth:!0})}for(let i=0;i<6;i++){let n=(16+i*16)/118,r=ue(15,4.6,Math.pow(n,.72));s.add(ge([[r*.8,-.9],[r*1.13,-.7],[r*1.13,.7],[r*.8,.9]],24),{p:[0,24+i*16,0],...t,c:16777215,g:2.3})}for(let i=0;i<4;i++){let n=i/4*ot,r=Math.cos(n),a=Math.sin(n);s.add(pi([[r*4,118,a*4],[r*18,128,a*18],[r*21,146,a*21],[r*9,168,a*9]],2.6,.3,{seg:7,rows:18}),{c:Wi,smooth:!0})}return s.done()}),Qd=()=>ji("core",()=>new Gt().add(W.ico1,{s:11,c:16777215,g:2.2}).done()),Qo=()=>ji("pylon",()=>{let s=new Gt;s.add(W.octa,{s:[5,15,5],c:Ji,g:2});for(let t=0;t<3;t++){let e=t/3*ot;s.add(W.box,{p:[Math.cos(e)*8,0,Math.sin(e)*8],r:[0,-e,0],s:[2.5,26,6],c:Wi,f:i=>{i.x+=Math.abs(i.y)*-1.6}})}return s.add(W.cyl6,{p:[0,15,0],s:[4,3,4],c:oi}),s.add(W.cyl6,{p:[0,-15,0],s:[4,3,4],c:oi}),s.done()}),cm=()=>ji("dock",()=>{let s=new Gt;s.add(W.torusHex,{s:[44,44,60],c:Eh}),s.add(W.torusHex,{s:[40.5,40.5,24],c:ZM,g:2.4});for(let t=0;t<6;t++){let e=t/6*ot;s.add(W.box,{p:[Math.cos(e)*46,Math.sin(e)*46,0],r:[0,0,e],s:[9,13,13],c:t%2?14252106:Eh})}return s.add(W.box,{p:[0,-49,0],s:[52,4,60],c:13221542}),s.add(W.cone6,{p:[0,-62,0],r:[Math.PI,0,0],s:[24,22,24],c:9207928}),s.pair(W.box,{p:[17,-43,14],s:[9,9,20],c:14252106}),s.pair(W.box,{p:[17,-43,3.8],s:[5,3,.5],c:16763001,g:.5}),s.done()}),hm=()=>ji("gate",()=>{let s=new Gt;s.add(new yn(30,1.6,6,28),{c:16777215,g:2.2});for(let t=0;t<4;t++){let e=t/4*ot+.785;s.add(W.box,{p:[Math.cos(e)*33,Math.sin(e)*33,0],r:[0,0,e],s:[7,5,5],c:Eh})}return s.done()}),um=()=>ji("cache",()=>{let s=new Gt;return s.add(W.box,{s:[7,5,10],c:14263361}),s.add(W.box,{s:[7.6,1,10.6],c:5523519}),s.pair(W.box,{p:[0,0,3],s:[7.8,5.6,1],c:5523519}),s.add(W.box,{p:[0,0,-5.2],s:[2.6,1.8,.5],c:sm,g:3}),s.add(W.box,{p:[0,0,5.2],s:[2.6,1.8,.5],c:sm,g:3}),s.done()}),Ch=()=>ji("airship",()=>{let s=new Gt;s.add(W.ico2,{s:[13,13,36],c:Eh,smooth:!0});for(let t=0;t<5;t++){let e=-22+t*11,i=Math.sqrt(1-(e/36)**2)*13.25;s.add(W.cyl20,{p:[0,0,e],r:[Math.PI/2,0,0],s:[i,1.3,i],c:t===2?14245951:4165522})}for(let t=0;t<4;t++){let e=t/4*ot;s.add(W.box,{p:[Math.cos(e)*11,Math.sin(e)*11,30],r:[0,0,e],s:[13,.8,12],c:14245951,f:i=>{i.z+=i.x*.5}})}return s.add(W.box,{p:[0,-16,-2],s:[6,5,22],c:8016184,f:rm(.6,.8)}),s.pair(W.box,{p:[3,-15.6,-1],s:[.5,1.6,15],c:16763001,g:1}),s.pair(W.cyl12,{p:[9,-13,12],r:[Math.PI/2,0,0],s:[2,6,2],c:5523519}),s.done()}),dm=()=>ji("whale",()=>{let s=new Gt,t=new Di(1,26,18);s.add(t,{s:1,c:3496060,smooth:!0,f:e=>{let i=(e.z+1)/2,n=Math.pow(Math.sin(Math.PI*Math.pow(i,.62)),.8),r=Math.hypot(e.x,e.y)||1;e.x=e.x/r*n*13*Math.min(1,r*4),e.y=e.y/r*n*(e.y<0?12.5:10)*Math.min(1,r*4)+i*i*3,e.z*=48}});for(let e=0;e<s.p.length/3;e++)s.n[e*3+1]<-.35&&s.p[e*3+2]<18&&(s.c[e*3]=.72,s.c[e*3+1]=.78,s.c[e*3+2]=.8);s.pair(W.box,{p:[19,-5,-14],r:[.1,.5,-.3],s:[26,1.3,9],c:2902634,f:e=>{let i=e.x+.5;e.z=e.z*(1-i*.7)+i*.5}}),s.pair(W.box,{p:[8.5,3.6,50],r:[0,-.35,.05],s:[18,1.2,9],c:2902634,f:e=>{let i=e.x+.5;e.z=e.z*(1-i*.6)+i*.5}}),s.pair(W.ico1,{p:[9.6,-.8,-33],s:.9,c:10479871,g:1.5});for(let e=0;e<7;e++)s.pair(W.ico0,{p:[9-e*.5,5.6-e*.1,-18+e*7],s:.7,c:8382207,g:2});return s.done()}),fm=li({anim:"float wz = position.z/50.0 + 0.6; transformed.y += sin(uTime*1.1 - wz*2.2)*wz*wz*3.2; transformed.y -= step(13.5,abs(position.x))*sin(uTime*1.1)*(abs(position.x)-13.5)*0.28;",sss:"vGlow > 0.0 ? 0.0 : 0.3 + 0.7*smoothstep(12.0, 17.0, abs(vOP.x))"});function pm(){return ji("dread",()=>{let s=new Gt,t=Te(77),e=(o,l)=>Fi([Wi,3422278,2500916,3817038],{size:11,seed:o,vary:.28,rule:l}),i=me([[-206,1.5,1.5,-2,3],[-172,8,6.5,-1,3.5],[-132,15,11,0,4.5],[-80,22,15,0,5],[0,29,19,0,5.5],[80,32,20.5,0,5.5],[130,31,19,0,5],[152,25,15,0,4]],{seg:36,steps:6});s.add(i,{smooth:!0,paint:e(1,(o,l,c)=>c<-182||c>-62&&c<-55?wi:void 0)}),Ki(s,i,t,{n:300,u:[.3,.96],size:3,lights:70,cols:[oi,2106156,5988466,3422278]});let n=me([[-62,8,2,17,4],[-40,13,6,22,5],[30,19,8,24,6],[100,20,8.5,24,6],[118,15,5,22,5]],{seg:26,steps:5});s.add(n,{smooth:!0,paint:e(2)}),Ki(s,n,t,{n:90,v:[.05,.45],size:2.4,lights:16,cols:[oi,5988466,2106156]});for(let o=0;o<7;o++)s.pair(pi([[22+o,14,-34+o*19],[29+o*.5,22,-32+o*19],[19,29,-30+o*19]],1.5,1,{seg:7}),{c:6975618,smooth:!0});s.add(W.box,{p:[0,46,74],s:[26,34,42],c:Wi,f:rm(.7)}),s.add(W.box,{p:[0,60,52.6],s:[19,3,1],c:Ji,g:3}),s.add(W.box,{p:[0,72,84],s:[5,30,12],c:wi}),s.pair(Sn([[22,2,46,112,.13],[50,0,56,78,.12],[78,-5,64,58,.14],[94,-8,68,52,.14]],{m:9,steps:4}),{smooth:!0,paint:(o,l,c)=>e(4)(o*.4,l,c)});let r=me([[8,2,3,0,3],[24,6,9,0,4],[64,8,12.5,0,4.5],[104,7.5,11,0,4],[122,5,6,0,3]],{seg:24,steps:5});s.pair(r,{p:[94,-8,0],smooth:!0,paint:e(5,(o,l)=>Math.abs(l)<1.3?wi:void 0)}),Ki(s,r,t,{n:50,size:2,lights:10,off:[94,-8,0],cols:[oi,5988466]}),Ki(s,r,t,{n:50,size:2,lights:10,off:[-94,-8,0],cols:[oi,5988466]}),s.pair(ge([[5,119],[8.5,121],[8,129],[6.8,128],[5.6,122]],20),{p:[94,-8,0],c:1513762,smooth:!0}),s.pair(W.cyl20,{p:[94,-8,123],r:[Math.PI/2,0,0],s:[6,.6,6],c:Ji,g:3});for(let o of[-18,0,18])s.add(ge([[6,148],[9.5,150],[9,160],[7.8,159],[6.4,152]],20),{p:[o,o?-5:6,0],c:1513762,smooth:!0}),s.add(W.cyl20,{p:[o,o?-5:6,153],r:[Math.PI/2,0,0],s:[7,.6,7],c:Ji,g:3});let a=me([[-90,5,3,-16,4],[-50,11,6,-21,5],[60,14,8,-25,5],[124,10,5,-22,4]],{seg:22,steps:5});s.add(a,{smooth:!0,paint:e(6)}),Ki(s,a,t,{n:60,v:[.55,.95],size:2.4,lights:10,cols:[oi,2106156]}),s.add(pi([[0,62,84],[0,80,90],[0,104,96]],1.1,.2),{c:wi,smooth:!0}),s.pair(pi([[6,62,80],[9,74,84],[10,88,88]],.8,.15),{c:6975618,smooth:!0});for(let o=0;o<12;o++)s.pair(W.box,{p:[24.5+o*.68,4,-84+o*18],s:[2,1.6,7],c:Ji,g:1.6});return{geo:s.done(),turrets:[[0,22,-96],[0,36,-20],[26,24,110],[-26,24,110],[62,6,40],[-62,6,40],[0,-36,-40,1],[0,-36,70,1]],reactors:[[94,12,74],[-94,12,74],[0,-40,128]],core:[0,0,-138],boxes:[[0,0,20,30,20,130],[0,0,-130,18,12,70],[0,30,40,20,14,74],[0,50,74,13,24,22],[60,-3,55,40,7,40],[-60,-3,55,40,7,40],[94,-8,66,9,13,52],[-94,-8,66,9,13,52]]}})}function mm(s,t,e){let i=e.o.platH;for(let r of[s,t]){r.add(W.cyl12,{p:[0,i+2,0],s:[30,8,30],c:13615782}),r.add(W.cyl12,{p:[0,i+46,0],s:[1,84,1],c:15919056,f:a=>{let o=11.5-(a.y+.5)*4.6;a.x*=o,a.z*=o}});for(let a of[18,42,66])r.add(W.cyl12,{p:[0,i+a,0],s:[11.6-a*.056,5,11.6-a*.056],c:14245951});r.add(W.cyl12,{p:[0,i+90,0],s:[11,2.4,11],c:5523519}),r.add(W.cyl12,{p:[0,i+95.5,0],s:[6,9,6],c:16765578,g:2.4}),r.add(W.cone12,{p:[0,i+104,0],s:[9.5,9,9.5],c:3112838})}let n=Te(5);for(let r=0;r<16;r++){let a=r/16*ot+.1,o=47+r%2*19;Kd(s,n,Math.cos(a)*o,i,Math.sin(a)*o,-a,1.15,r%5===0?2:1)}for(let r=0;r<22;r++){let a=r/22*ot;s.add(W.cyl6,{p:[Math.cos(a)*36,i+3,Math.sin(a)*36],s:[.3,7,.3],c:5523519}),s.add(W.ico0,{p:[Math.cos(a)*36,i+7,Math.sin(a)*36],s:.9,c:16763001,g:1.4})}}function gm(s,t=90){let e=new On;e.setAttribute("position",new Pt([0,0,-1.4,3.6,0,.5,0,0,.9,0,0,-1.4,0,0,.9,-3.6,0,.5],3));let i=new Float32Array(t*4);for(let a=0;a<t*4;a++)i[a]=Math.random();e.setAttribute("aR",new Ye(i,4)),e.instanceCount=t;let n={...Kt,uA:{value:new w(0,-9999,0)}},r=new mt(e,new se({uniforms:n,side:Pe,vertexShader:`attribute vec4 aR; uniform float uTime; uniform vec3 uA; void main(){
      float a = aR.x*0.9 + uTime*(0.10+0.02*aR.y); float R = 190.0 + aR.z*70.0;
      vec3 c = uA + vec3(cos(a)*R, sin(a*2.0+aR.w*2.0)*14.0 + aR.w*34.0, sin(a)*R);
      vec3 p = position; p.y += abs(p.x)*(0.15+0.55*sin(uTime*(7.0+aR.y*3.0)+aR.z*40.0));
      float h = -a; p = vec3(cos(h)*p.x + sin(h)*p.z, p.y, -sin(h)*p.x + cos(h)*p.z);
      gl_Position = projectionMatrix*viewMatrix*vec4(c+p, 1.0); }`,fragmentShader:"uniform vec3 uHaze, uZenith; void main(){ gl_FragColor = vec4(mix(uHaze, uZenith*0.4, 0.55), 1.0); }"}));return r.frustumCulled=!1,s.add(r),n.uA.value}var Oi=new w,Ei=new w,Rr=new w,xm=new Ce,Aa=new Ut,vm=new w,ym=new w(0,0,-1),Cr=new Ut().makeScale(0,0,0),Pr=420,tl=44,Ra=130,Ir=0;function Ph(s,t,e){let i=t.lengthSq()||1e-6;Ir=Ct(((e.x-s.x)*t.x+(e.y-s.y)*t.y+(e.z-s.z)*t.z)/i,0,1);let n=s.x+t.x*Ir-e.x,r=s.y+t.y*Ir-e.y,a=s.z+t.z*Ir-e.z;return n*n+r*r+a*a}function Lr(s,t,e){let i=t.lengthSq()-e*e,n=2*s.dot(t),r=s.lengthSq();if(Math.abs(i)<1)return r/Math.max(1,-n);let a=n*n-4*i*r;if(a<0)return s.length()/e;let o=(-n-Math.sqrt(a))/(2*i),l=(-n+Math.sqrt(a))/(2*i),c=Math.min(o>0?o:1e9,l>0?l:1e9);return c>1e8?s.length()/e:c}var Ih=class{constructor(t){this.targets=new Set,this.allies=new Set,this.blocks=new Set;let e=new Yi(.5,.5,1,5,1).rotateX(Math.PI/2);this.bm=new ui(e,Ys(new vn({color:16777215}),"bolt"),Pr),this.bm.instanceColor=new Ye(new Float32Array(Pr*3),3),this.b=Array.from({length:Pr},()=>({on:!1,p:new w,v:new w,life:0,dmg:0,foe:!1,len:1,wd:1,q:new Ce})),this.bi=0;let i=new Gt().add(W.cyl6,{r:[Math.PI/2,0,0],s:[.45,3.6,.45],c:15722194}).add(W.cone6,{p:[0,0,-2.4],r:[-Math.PI/2,0,0],s:[.45,1.3,.45],c:14245951});for(let n=0;n<4;n++)i.add(W.box,{p:[Math.cos(n*ot/4)*.8,Math.sin(n*ot/4)*.8,1.4],r:[0,0,n*ot/4],s:[1,.1,1],c:5523519});this.mm=new ui(i.done(),g.hull,tl),this.m=Array.from({length:tl},()=>({on:!1,pos:new w,vel:new w,dir:new w,r:9,rib:null})),this.sm=new ui(new Gt().add(W.octa,{s:[1,1.5,1],c:16758336,g:2.6}).done(),g.hull,Ra),this.s=Array.from({length:Ra},()=>({on:!1,p:new w,v:new w,life:0,val:0,t:0})),this.si=0;for(let[n,r]of[[this.bm,Pr],[this.mm,tl],[this.sm,Ra]]){n.frustumCulled=!1;for(let a=0;a<r;a++)n.setMatrixAt(a,Cr);t.add(n)}g.movers.add(this.mm,this.sm)}clear(){for(let t of this.b)t.on=!1;for(let t of this.m)t.on&&this.killMissile(t,!1);for(let t of this.s)t.on=!1;for(let[t,e]of[[this.bm,Pr],[this.mm,tl],[this.sm,Ra]])for(let i=0;i<e;i++)t.setMatrixAt(i,Cr)}fire(t,e,i,n,r,{inherit:a,life:o=1.2,color:l=r?[9,1.7,.9]:[2.2,7.5,6.8],len:c=r?13:24,wd:h=r?1.5:.75,src:d}={}){let u=this.bi=(this.bi+1)%Pr,f=this.b[u];f.on=!0,f.p.copy(t),f.v.copy(e).multiplyScalar(i),a&&f.v.add(a),f.life=o,f.dmg=n,f.foe=r,f.len=c,f.wd=h,f.src=d,f.age=0,f.q.setFromUnitVectors(ym,Rr.copy(f.v).normalize()),this.bm.instanceColor.setXYZ(u,...l),this.bm.instanceColor.needsUpdate=!0}launch(t,e,i,n,r,{dmg:a=70,speed:o=430,turn:l=2.6,life:c=6}={}){let h=this.m.find(d=>!d.on);return h?(Object.assign(h,{on:!0,target:n,foe:r,dmg:a,max:o,speed:i.length()+40,turn:l,life:c,age:0,hp:1,alive:!0,lost:!1,name:"Missile",isMissile:!0}),h.pos.copy(t),h.dir.copy(e).normalize(),h.vel.copy(i),h.rib=g.fx.rib.take(r?16733491:12580095,1.2),r&&(h.hit=()=>this.killMissile(h,!0),this.targets.add(h)),h):null}killMissile(t,e){t.on&&(t.on=!1,t.alive=!1,g.fx.rib.free(t.rib),t.rib=null,this.targets.delete(t),e&&(g.fx.explode(t.pos,7),g.audio.boom(t.pos,.5)))}drop(t,e,i=5){for(let n=0;n<i;n++){let r=this.s[this.si=(this.si+1)%Ra];Object.assign(r,{on:!0,life:26,val:Math.max(1,Math.round(e/i)),t:it(9)}),r.p.copy(t),r.v.set(it(-1,1),it(-.2,1),it(-1,1)).multiplyScalar(46)}}blast(t,e,i,n){for(let r of[...this.targets]){let a=r.pos.distanceTo(t)-r.r;a<e&&r.alive&&r.hit(i*(1-.5*Math.max(0,a)/e),r.pos,n)}}update(t){let e=g.player,i=g.world;for(let r=0;r<Pr;r++){let a=this.b[r];if(!a.on)continue;a.life-=t,a.age+=t,Rr.copy(a.v).multiplyScalar(t);let o=a.life<=0;if(!o&&!a.foe){let c=2,h=null;for(let d of this.targets){let u=d.r*(d.r<16?1.35:1)+1.5;Math.abs(d.pos.x-a.p.x)>u+60||(Ei.copy(Rr),d.vel&&Ei.addScaledVector(d.vel,-t),Ph(a.p,Ei,d.pos)<u*u&&Ir<c&&(c=Ir,h=d))}h&&(Oi.copy(a.p).addScaledVector(Rr,c),g.fx.spark(Oi,Ei.copy(a.v).normalize().negate(),h.shielded?.()?[1.5,4,7]:[6,3.4,1.2],6),h.hit(a.dmg,Oi,Ei,!0),o=!0)}else if(!o){e.alive&&(Ei.copy(Rr).addScaledVector(e.vel,-t),Ph(a.p,Ei,e.pos)<30?(o=!0,e.rolling?g.hud.note("Evaded"):e.hurt(a.dmg,a.v)):!a.near&&Ir<1&&Ph(a.p,Ei,e.pos)<900&&(a.near=!0,g.audio.whizz()));for(let c of this.allies)!o&&Ph(a.p,Rr,c.pos)<c.r*c.r&&(c.hit(a.dmg),g.fx.spark(a.p,Ei.copy(a.v).normalize().negate(),[6,3,1],4),o=!0)}if(!o){a.p.add(Rr);for(let c of this.blocks)if(a.src!==c&&c.test(a.p,0)){o=!0,g.fx.spark(a.p,Ei.copy(a.v).normalize().negate(),[3,2,1.2],4,60);break}!o&&i.solid(a.p)&&(o=!0,g.fx.spark(a.p,Ei.set(0,1,0),a.foe?[5,1.5,.7]:[2,4,3.6],5,60),g.fx.puff(a.p,Ei.set(0,10,0),2.5,.8,.5,.5))}if(o){a.on=!1,a.near=!1,this.bm.setMatrixAt(r,Cr);continue}let l=Math.min(a.len,a.age*a.v.length()+1);Aa.compose(a.p,a.q,vm.set(a.wd,a.wd,l)),this.bm.setMatrixAt(r,Aa)}this.bm.instanceMatrix.needsUpdate=!0;let n=1e9;for(let r=0;r<tl;r++){let a=this.m[r];if(!a.on){this.mm.setMatrixAt(r,Cr);continue}a.life-=t,a.age+=t;let o=a.target;if(o&&o.alive===!1&&(a.target=a.foe?null:this.nearest(a.pos,700)),a.target&&!a.lost&&a.age>.22){Oi.subVectors(a.target.pos,a.pos);let c=Oi.length();a.target.vel&&Oi.addScaledVector(a.target.vel,Math.min(1.2,c/a.speed)*.85),Oi.normalize();let h=a.dir.angleTo(Oi);h>.001&&a.dir.lerp(Oi,Math.min(1,a.turn*t/h)).normalize(),a.foe&&a.target===e&&(n=Math.min(n,c),e.rolling&&c<330&&(a.lost=!0,g.hud.note("Missile shaken")))}a.speed=Math.min(a.max,a.speed+420*t),a.vel.copy(a.dir).multiplyScalar(a.speed),a.pos.addScaledVector(a.vel,t),Ei.copy(a.dir).multiplyScalar(-2.4).add(a.pos),g.fx.rib.push(a.rib,Ei,t),Math.random()<t*46&&g.fx.puff(Ei,Oi.copy(a.vel).multiplyScalar(.12),1.6,1.1,.95,.42),g.fx.glow(Ei,Oi.copy(a.vel).multiplyScalar(.8),2.6,.08,a.foe?[7,2,.8]:[3,5,6]);let l=a.life<=0||i.solid(a.pos);if(!l)for(let c of this.blocks)a.age>.5&&c.test(a.pos,1)&&(l=!0);if(a.foe)e.alive&&a.pos.distanceTo(e.pos)<11&&(e.rolling||e.hurt(a.dmg,a.vel),l=!0);else for(let c of this.targets)if(c.alive&&a.pos.distanceTo(c.pos)<c.r+9){l=!0;break}if(l){this.killMissile(a,!0),a.foe||this.blast(a.pos,26,a.dmg,a.dir),this.mm.setMatrixAt(r,Cr);continue}Aa.compose(a.pos,xm.setFromUnitVectors(ym,a.dir),vm.setScalar(1.4)),this.mm.setMatrixAt(r,Aa)}this.mm.instanceMatrix.needsUpdate=!0,this.incoming=n;for(let r=0;r<Ra;r++){let a=this.s[r];if(!a.on)continue;a.life-=t,a.t+=t,Oi.subVectors(e.pos,a.p);let o=Oi.length();if(e.alive&&o<14){a.on=!1,this.sm.setMatrixAt(r,Cr),g.save.salvage+=a.val,g.hud.gain(a.val),g.audio.pickup();continue}if(e.alive&&o<520&&a.life<25.5?(Oi.multiplyScalar((e.vel.length()+260)/o),a.v.lerp(Oi,1-Math.exp(-t*4.5))):a.v.multiplyScalar(Math.exp(-t*1.4)),a.p.addScaledVector(a.v,t),a.life<=0){a.on=!1,this.sm.setMatrixAt(r,Cr);continue}Aa.compose(a.p,xm.setFromAxisAngle(Ei.set(0,1,0),a.t*3),Oi.setScalar(2.1*Math.min(1,a.life))),this.sm.setMatrixAt(r,Aa)}this.sm.instanceMatrix.needsUpdate=!0}nearest(t,e){let i=null,n=e;for(let r of this.targets){if(!r.alive||r.isMissile||r.shielded?.())continue;let a=r.pos.distanceTo(t);a<n&&(n=a,i=r)}return i}};var Dr=new w,bn=new w,JM=new Ce,jM=new w(0,0,-1),Nr=class{constructor(t,e,{scale:i=1.5,hp:n=110,flip:r=!1,range:a=1250,src:o=null,name:l="Turret"}={}){this.root=new Xe,this.root.position.copy(e),this.root.scale.set(i,r?-i:i,i),this.mat=li(),this.base=new mt(am(),this.mat),this.head=new mt(om(),this.mat),this.head.position.y=10,this.base.castShadow=this.head.castShadow=!0,this.root.add(this.base,this.head),t.add(this.root),Object.assign(this,{parent:t,hp:n,max:n,r:9*i,range:a,src:o,name:l,alive:!0,pos:new w,vel:new w,val:18,cool:it(1,3),burst:0,gap:0,see:!1,seeT:it(.5),aim:new w(0,0,-1),scale:i}),this.flash=this.mat.userData.flash,this.place(),g.combat.targets.add(this),g.movers.add(this.head)}place(){this.root.updateWorldMatrix(!0,!1),this.pos.setFromMatrixPosition(this.root.matrixWorld),this.pos.y+=Math.sign(this.root.scale.y)*10*this.scale}hit(t,e,i,n){this.alive&&(this.hp-=t,this.flash.value=1,n&&g.hud.hit(this.hp<=0),this.hp<=0&&this.die(!0))}die(t){this.alive=!1,g.combat.targets.delete(this),g.fx.explode(this.pos,16,this.vel),g.audio.boom(this.pos,.9),this.head.visible=!1,this.mat.color.setScalar(.25),t&&(g.combat.drop(this.pos,this.val,4),g.player.kill(this)),this.onDie?.()}update(t,e){if(this.flash.value=Math.max(0,this.flash.value-t*7),e&&this.place(),!this.alive){Math.random()<t*5&&g.fx.puff(this.pos,Dr.set(it(-4,4),18,it(-4,4)),5,2.4,.16,.6);return}let i=g.player;bn.subVectors(i.pos,this.pos);let n=bn.length();if(n>this.range*1.3||!i.alive){this.burst=0;return}let r=Lr(bn,Dr.subVectors(i.vel,this.vel),460);bn.addScaledVector(Dr,r*.92).normalize();let a=this.aim.angleTo(bn);this.aim.lerp(bn,Math.min(1,1.3*t/(a+1e-4))).normalize(),this.head.quaternion.setFromUnitVectors(jM,Dr.copy(this.aim).applyQuaternion(this.parent.getWorldQuaternion(JM).invert()).multiply(bn.set(1,Math.sign(this.root.scale.y),1))),(this.seeT-=t)<0&&(this.seeT=.5,this.see=n<this.range&&(this.src?!0:g.world.clear(Dr.copy(this.pos).addScaledVector(this.aim,16).clone(),i.pos))),this.burst>0?(this.gap-=t)<0&&(this.gap=.15,this.burst--,Dr.copy(this.aim).add(bn.set(it(-1,1),it(-1,1),it(-1,1)).multiplyScalar(.016)).normalize(),bn.copy(this.pos).addScaledVector(this.aim,12*this.scale*.7),g.combat.fire(bn,Dr,460,8,!0,{life:3.2,src:this.src}),g.fx.glow(bn,this.vel,7,.08,[7,2,.8]),g.audio.shot(bn,!0)):(this.cool-=t)<0&&this.see&&a<.12&&(this.burst=3,this.cool=it(2,3.4))}};var Ss=new w,Pa=new w,Ca=new w,_m=new w,Lh=new w,Mm=new Ut;function Fr(s,t,e,i,n,r,a){Ss.subVectors(t,s);let o=Math.min(Math.max(Ss.length(),Math.abs(i-n)+.001),(i+n)*.9995);Ss.normalize();let l=(i*i-n*n+o*o)/(2*o),c=Math.sqrt(Math.max(0,i*i-l*l));return Pa.copy(e).addScaledVector(Ss,-e.dot(Ss)),Pa.lengthSq()<1e-8&&Pa.set(Ss.y,-Ss.x,0),Pa.normalize(),r.copy(s).addScaledVector(Ss,l).addScaledVector(Pa,c),a.copy(s).addScaledVector(Ss,o),a}function Ia(s,t,e,i,n=1){return Lh.subVectors(e,t).normalize(),Ca.crossVectors(i,Lh),Ca.lengthSq()<1e-8&&Ca.set(1,0,0),Ca.normalize(),_m.crossVectors(Lh,Ca),s.makeBasis(Ca,_m,Lh).scale(Pa.setScalar(n)).setPosition(t)}function La(s,t,e,i){Ia(Mm,t,e,i),s.position.copy(t),s.quaternion.setFromRotationMatrix(Mm)}var Fh=13,tf=17,Sm=13,bm=15,Fa=5.2,wm=.34,Em=2895676,Tm=4672348,Am=9187130,Da=6975618,Ie=new w,Rm=new w,el=new w,Na=new w,Dh=new w,Ks=new w,Nh=new w,il=new Ut,Cm=new Ce,bs=new w(0,1,0),QM=null,tS=()=>QM??=(()=>{let s=new Gt,t=me([[-6.5,1.6,1,0,4],[-4,4.2,2.2,.2,4.5],[3,4.6,2.6,.3,4.5],[6.4,2.6,1.6,.4,4]],{seg:20,steps:3});s.add(t,{smooth:!0,paint:Fi([Em,3422278],{size:1.8,seed:11,vary:.24,rule:(r,a,o)=>o<-5?Am:void 0})}),Ki(s,t,Te(9),{n:26,size:.9,lights:5,cols:[Tm,Da,1711397]});for(let r=0;r<4;r++){let a=(r+.5)*(ot/4);s.add(W.ico1,{p:[Math.sin(a)*Fa,0,Math.cos(a)*Fa],s:1.9,c:Da,smooth:!0})}let e=new Gt().add(me([[0,1.1,1.1,0,3],[2,1.5,1.3,0,4],[9,1,1,0,4],[Fh,.8,.8,0,2.4]],{seg:12,steps:3}),{smooth:!0,c:Tm}).add(me([[2.4,1.1,.5,1.4,4],[8.6,.8,.4,1,4]],{seg:10,steps:1}),{smooth:!0,c:Am}).add(W.ico1,{p:[0,0,Fh],s:1.25,c:Da,smooth:!0}).add(W.cyl6,{p:[0,-1.5,6],r:[Math.PI/2,0,0],s:[.28,9,.28],c:Da}).done(),i=new Gt().add(me([[0,.8,.8,0,2.6],[3,1.15,1,0,4],[11,.62,.62,0,3],[tf,.3,.3]],{seg:12,steps:3}),{smooth:!0,c:Em}).add(ge([[.36,3.2],[.36,10]],8),{p:[0,1.1,0],c:Da,smooth:!0}).done(),n=new Gt().add(ge([[2.3,0],[2.1,.5],[.9,1.4],[.5,2.4]],8),{r:[-Math.PI/2,0,0],c:Da}).done();return{body:s.done(),up:e,lo:i,ft:n}})(),Uh=class extends Nr{constructor(t,e,i){let n=new Xe;t.scene.add(n),super(n,Ie.set(0,-5.4,0),{scale:.95,hp:190,name:"Strider",range:1150}),Object.assign(this,{spire:t,body:n,a:e,radius:i,sp:7,val:34,r:11,h:e,t:0,dirn:1}),this.base.visible=!1;let r=tS();this.shell=new mt(r.body,this.mat),this.shell.castShadow=!0,n.add(this.shell),this.legs=[r.up,r.lo,r.ft].map(a=>{let o=new ui(a.clone(),this.mat,4);return o.frustumCulled=!1,o.castShadow=!0,t.scene.add(o),o}),this.feet=Array.from({length:4},(a,o)=>({p:new w,from:new w,to:new w,k:1,ang:(o+.5)*(ot/4)})),this.walk(0);for(let a of this.feet)this.home(a,a.p,0),a.from.copy(a.p),a.to.copy(a.p);this.walk(0),this.pose(0),g.movers.add(this.shell,this.head,...this.legs)}ground(t,e){let i=this.spire.isle,n=t-i.pos.x,r=e-i.pos.z;return i.pos.y+i.shape.top((n*i.c-r*i.s)/i.scale,(n*i.s+r*i.c)/i.scale)*i.scale}home(t,e,i){let n=t.ang+this.h;return e.set(this.body.position.x+Math.sin(n)*bm,0,this.body.position.z+Math.cos(n)*bm),e.x+=-Math.sin(this.h)*i,e.z+=-Math.cos(this.h)*i,e.y=this.ground(e.x,e.z),e}walk(t){let e=this.spire.isle,i=this.body.position;this.a+=this.dirn*this.sp*t/this.radius,Ie.set(e.pos.x+Math.cos(this.a)*this.radius,0,e.pos.z+Math.sin(this.a)*this.radius),this.h=Math.atan2(Math.sin(this.a)*this.dirn,-Math.cos(this.a)*this.dirn);let n=this.feet?this.feet.reduce((a,o)=>a+o.p.y,0)/4:this.ground(Ie.x,Ie.z),r=this.ground(Ie.x,Ie.z)+Sm*.55;Ie.y=Math.max(n+Sm,r),i.x=Ie.x,i.z=Ie.z,i.y=t?ie(i.y,Ie.y,5,t):Ie.y,t&&Math.abs(this.ground(Ie.x-Math.sin(this.h)*26,Ie.z-Math.cos(this.h)*26)-this.ground(Ie.x,Ie.z))>24&&(this.turnT=(this.turnT||0)-t)<0&&(this.dirn*=-1,this.turnT=6)}pose(t){let e=this.feet,i=this.body;this.t+=t;for(let n=0;n<4;n++){let r=e[n];if(r.k<1){r.k=Math.min(1,r.k+t/wm);let a=r.k*r.k*(3-2*r.k);r.p.lerpVectors(r.from,r.to,a),r.p.y+=Math.sin(a*Math.PI)*5,r.k===1&&i.position.distanceTo(g.player.pos)<700&&g.fx.puff(r.p,Ie.set(0,3,0),2,.9,.5,.35);continue}e[(n+1)%4].k<1||e[(n+3)%4].k<1||(this.home(r,Ie,0),Math.hypot(Ie.x-r.p.x,Ie.z-r.p.z)>5.5&&(r.from.copy(r.p),this.home(r,r.to,this.sp*wm+5),r.k=0))}Ie.subVectors(e[0].p,e[2].p),Rm.subVectors(e[1].p,e[3].p),el.crossVectors(Ie,Rm).normalize(),el.y<0&&el.negate(),el.lerp(bs,.45).normalize(),Cm.setFromUnitVectors(bs,el).multiply(eS.setFromAxisAngle(bs,this.h)),i.quaternion.slerp(Cm,t?1-Math.exp(-t*4):1),i.updateMatrixWorld(!0);for(let n=0;n<4;n++){let r=e[n];Ks.set(Math.sin(r.ang)*Fa,0,Math.cos(r.ang)*Fa).applyMatrix4(i.matrixWorld),Ie.copy(r.p),Ie.y+=1.2,Nh.subVectors(Ks,i.position).normalize().addScaledVector(bs,1.5),Fr(Ks,Ie,Nh,Fh,tf,Na,Dh),this.legs[0].setMatrixAt(n,Ia(il,Ks,Na,bs)),this.legs[1].setMatrixAt(n,Ia(il,Na,Dh,bs)),this.legs[2].setMatrixAt(n,il.makeTranslation(r.p.x,r.p.y,r.p.z))}for(let n of this.legs)n.instanceMatrix.needsUpdate=!0}update(t){let e=this.body.position.distanceTo(g.player.pos)>2600;if(this.alive)e||(Ie.copy(this.body.position),this.walk(t),t>0&&this.vel.subVectors(this.body.position,Ie).divideScalar(t),this.pose(t));else if(this.drop>0){this.drop-=t,this.body.position.y=Math.max(this.body.position.y-26*t,this.ground(this.body.position.x,this.body.position.z)+2.4),this.body.rotateZ(t*.35);for(let i of this.feet)i.k=1;this.pose2()}super.update(t,!0)}pose2(){let t=this.body;t.updateMatrixWorld(!0);for(let e=0;e<4;e++){let i=this.feet[e];Ks.set(Math.sin(i.ang)*Fa,0,Math.cos(i.ang)*Fa).applyMatrix4(t.matrixWorld),Ie.copy(i.p),Ie.y+=1.2,Nh.subVectors(Ks,t.position).normalize().addScaledVector(bs,1.5),Fr(Ks,Ie,Nh,Fh,tf,Na,Dh),this.legs[0].setMatrixAt(e,Ia(il,Ks,Na,bs)),this.legs[1].setMatrixAt(e,Ia(il,Na,Dh,bs))}for(let e of this.legs)e.instanceMatrix.needsUpdate=!0}die(t){super.die(t),this.drop=1.1,this.vel.set(0,0,0)}dispose(){this.spire.scene.remove(this.body,...this.legs),this.legs.forEach(e=>e.dispose()),this.mat.dispose()}},eS=new Ce;var ci=new w,nl=new w,Im=new lt(1,.13,.07),Pm=new lt(.1,.85,.75),Lm=s=>new se({uniforms:{uC:{value:new lt(...s)},uHit:{value:0},uT:{value:0}},transparent:!0,depthWrite:!1,blending:bi,side:Pe,vertexShader:"varying vec3 vN, vP, vO; void main(){ vO = position; vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalMatrix*normal; vP = mv.xyz; gl_Position = projectionMatrix*mv; }",fragmentShader:"varying vec3 vN, vP, vO; uniform vec3 uC; uniform float uHit, uT; void main(){ float f = pow(1.0-abs(dot(normalize(vN), normalize(vP))), 2.5); float l = smoothstep(0.9,1.0,sin(vO.y*26.0+uT*2.0)); gl_FragColor = vec4(uC*(f*(0.6+uHit*2.0)+l*0.07+uHit*0.16), 1.0); }"}),Oh=class{constructor(t,e,i){Object.assign(this,{world:t,isle:e,free:i,info:e.info,scene:t.scene});let n=1.2,r=e.shape.o.platH*e.scale;this.g=new Xe,this.g.position.copy(e.pos),this.g.position.y+=r,this.scene.add(this.g),this.mat=li(),this.tint=this.mat.userData.tint.value,this.tint.copy(i?Pm:Im);let a=new mt(lm(),this.mat);a.scale.setScalar(n),a.castShadow=a.receiveShadow=!0,a.layers.enable(ys),g.movers.add(a),this.coreM=new mt(Qd(),this.mat),this.coreM.position.y=142*n,this.g.add(a,this.coreM),this.g.updateWorldMatrix(!0,!0),this.pos=new w().setFromMatrixPosition(this.coreM.matrixWorld),this.turrets=[],this.pylons=[];let o=this;if(this.block={test:(m,y)=>{let p=m.y-o.g.position.y;if(p<0||p>190*n)return!1;let x=(p<40*n?28-p*.3:14-p*.045)*n+y;return(m.x-o.g.position.x)**2+(m.z-o.g.position.z)**2<x*x}},g.combat.blocks.add(this.block),i){this.addDock();return}this.shield=new mt(new Di(46,32,20),Lm([2.4,.5,.35])),this.shield.position.copy(this.coreM.position),this.shield.renderOrder=3,this.g.add(this.shield);let l=Te(e.info.seed+1),c=l()*ot;for(let m=0;m<3;m++){let y=c+m/3*ot,p=e.R*1.05+30,x=li(),_=new mt(Qo(),x);_.scale.setScalar(1.35),_.position.set(e.pos.x+Math.cos(y)*p,this.g.position.y+62+m*34,e.pos.z+Math.sin(y)*p),_.castShadow=!0,this.scene.add(_);let S=_.position.distanceTo(this.pos),M=new mt(new Yi(1,1,S,6,1,!0),new vn({color:new lt(2.6,.5,.35),transparent:!0,blending:bi,depthWrite:!1,fog:!1}));M.position.lerpVectors(_.position,this.pos,.5),M.quaternion.setFromUnitVectors(ci.set(0,1,0),nl.subVectors(this.pos,_.position).normalize()),M.renderOrder=3,this.scene.add(M);let R={m:_,beam:M,hp:170,max:170,r:19,alive:!0,pos:_.position,vel:new w,name:"Shield pylon",val:24,objective:!0,y:_.position.y};R.hit=(E,v,b,L)=>{if(!R.alive||(R.hp-=E,x.userData.flash.value=1,L&&g.hud.hit(R.hp<=0),R.hp>0))return;R.alive=!1,g.combat.targets.delete(R),g.fx.explode(R.pos,24),g.audio.boom(R.pos,1.2),this.scene.remove(_,M),g.combat.drop(R.pos,R.val,6),g.player.kill(R);let C=this.pylons.filter(I=>I.alive).length;C?g.hud.note(`Shield pylon down. ${C} left`):(this.shield.visible=!1,g.fx.wave(this.pos,130,.9,[3,.9,.6]),g.audio.shieldDown(),g.hud.note("Shield down. Destroy the core"))},this.pylons.push(R),g.combat.targets.add(R)}let h=new w,d=g.save?.tier||0,u=Math.min(6,3+Math.floor(d/2));for(let m=0,y=0;m<u&&y<200;y++){let p=c+.5+m/u*ot+(l()-.5)*.3,x=e.shape.edge(Math.cos(p),Math.sin(p)),_=x*(.5+l()*.34),S=Math.cos(p)*_,M=Math.sin(p)*_;e.shape.topNormal(S,M,h,7),!(h.y<.8&&y<160)&&(ci.set((S*e.c+M*e.s)*e.scale,e.shape.top(S,M)*e.scale-r,(-S*e.s+M*e.c)*e.scale),this.turrets.push(new Nr(this.g,ci)),m++)}for(let m=0;m<(d>2?3:2);m++)this.turrets.push(new Uh(this,c+1+m*(ot/(d>2?3:2)),e.R*(.42+.12*(m%2))));let f=this.core={hp:560,max:560,r:26,alive:!0,pos:this.pos,vel:new w,name:"Spire core",val:120,objective:!0,shielded:()=>this.pylons.some(m=>m.alive)};f.hit=(m,y,p,x)=>{if(f.alive){if(f.shielded()){this.shield.material.uniforms.uHit.value=1,x&&g.hud.hit(!1,!0);return}f.hp-=m,this.mat.userData.flash.value=.6,x&&g.hud.hit(f.hp<=0),f.hp<=0&&this.liberate()}},g.combat.targets.add(f),this.guardT=3}addDock(){let t=this.world.dockSpot(this.info.key);this.dock=new sl(this.world,ci.set(t.x,t.y,t.z),0,this.info.name,this.info.key)}liberate(){this.core.alive=!1,g.combat.targets.delete(this.core),this.free=!0,g.save.freed[this.info.key]=1,g.fx.explode(this.pos,55),g.fx.wave(this.pos,620,1.8,[.8,3,2.8]),g.audio.boom(this.pos,2),g.player.shake=1.4,g.combat.drop(this.pos,this.core.val,16),this.turrets.forEach((t,e)=>{t.alive&&this.later.push([.5+e*.28,()=>t.alive&&t.die(!0)])}),this.later.push([1.3,()=>{this.tint.copy(Pm),this.addDock(),g.fx.wave(this.dock.pos,160,1,[.8,3,2.8])}]),g.missions.liberated(this.info)}later=[];update(t,e){this.coreM.rotation.y+=t*.6,this.coreM.position.y=142*1.2+Math.sin(g.time*.9)*2;for(let a=this.later.length-1;a>=0;a--)(this.later[a][0]-=t)<=0&&this.later.splice(a,1)[0][1]();this.dock?.update(t);let i=this.mat.userData.flash;i.value=Math.max(0,i.value-t*6);for(let a of this.turrets)a.update(t);if(e.distanceTo(this.pos)<5500)for(let a=0;a<2;a++){let o=g.time*(this.free?.12:.34)*(a?-1:1)+a*2,l=this.free?.5:.12+.28*Math.sin(g.time*.23+a*3),c=.07+Kt.uNight.value*.35;nl.set(Math.cos(o)*Math.cos(l),Math.sin(l),Math.sin(o)*Math.cos(l)),Tr.add(ci.copy(this.pos).setY(this.pos.y-24),nl,1500,.02,...this.free?[.35*c,1.5*c,1.35*c]:[2*c,.42*c,.28*c])}if(this.free)return;let n=this.shield.material.uniforms;n.uHit.value=Math.max(0,n.uHit.value-t*4),n.uT.value+=t;for(let a of this.pylons)a.alive&&(a.m.rotation.y+=t*.9,a.m.material.userData.flash.value=Math.max(0,a.m.material.userData.flash.value-t*6));let r=e.distanceTo(this.pos);for(let a of this.pylons)a.beam.visible=r<3800;if(r<1700&&g.state==="play"&&g.player.alive&&(this.guardT-=t)<0&&g.enemies.list.length<4){let a=g.save.tier;this.guardT=34;let o=this.waved?["wasp","wasp",...a>1?["talon"]:["wasp"]]:["wasp","wasp","wasp","talon",...a>0?["talon"]:[],...a>1?["mauler"]:[]];this.waved=!0,g.enemies.squad(o,ci.copy(this.pos).add(nl.set(it(-250,250),90,it(-250,250))),{engage:!0})}}dispose(){this.scene.remove(this.g),g.combat.blocks.delete(this.block);for(let t of this.turrets)g.combat.targets.delete(t),t.dispose?.();for(let t of this.pylons)g.combat.targets.delete(t),this.scene.remove(t.m,t.beam);this.core&&g.combat.targets.delete(this.core),this.dock?.dispose()}},Bh=class{constructor(t,e,i=0){let n=pm();this.D=n,this.scene=t,this.c=e.clone(),this.a=0,this.name="Carrier Vesper",this.g=new Xe,t.add(this.g),this.mat=li(),this.hull=new mt(n.geo,this.mat),this.hull.castShadow=!0,this.hull.receiveShadow=!0,this.hull.layers.enable(ys),this.g.add(this.hull),g.movers.add(this.hull),this.vel=new w,this.pos=this.g.position,this.alive=!0,this.t=0,this.launchT=12,this.misT=9,this.inv=new Ut;let r=1+i*.12,a={test:(l,c)=>this.test(l,c)};this.block=a,g.combat.blocks.add(a),this.move(0),this.turrets=n.turrets.map(([l,c,h,d])=>new Nr(this.g,ci.set(l,c,h),{scale:1.5,hp:130*r,flip:!!d,range:1400,src:a})),this.reactors=n.reactors.map(([l,c,h])=>{let d=li(),u=new mt(Qo(),d);u.position.set(l,c,h),u.rotation.x=Math.PI/2,u.scale.setScalar(1.25),this.g.add(u);let f={m:u,hp:420*r,max:420*r,r:21,alive:!0,pos:new w,vel:this.vel,name:"Reactor",val:60,objective:!0};return f.hit=(m,y,p,x)=>{if(!f.alive||(f.hp-=m,d.userData.flash.value=1,x&&g.hud.hit(f.hp<=0),f.hp>0))return;f.alive=!1,u.visible=!1,g.combat.targets.delete(f),g.fx.explode(f.pos,42,this.vel),g.audio.boom(f.pos,1.8),g.player.shake=.8,g.combat.drop(f.pos,f.val,9),g.player.kill(f);let _=this.reactors.filter(S=>S.alive).length;_?g.hud.note(`Reactor destroyed. ${_} left`):(this.shield.visible=!1,g.audio.shieldDown(),g.missions.say("Ines","Her shield is gone! The core is in the bow. Put everything into it."))},g.combat.targets.add(f),f}),this.shield=new mt(new Di(40,28,18),Lm([2.4,.5,.35])),this.shield.position.set(...n.core),this.shield.renderOrder=3,this.g.add(this.shield),this.coreM=new mt(Qd(),this.mat),this.coreM.position.set(...n.core),this.coreM.scale.setScalar(1.9),this.mat.userData.tint.value.set(1,1,1),this.g.add(this.coreM),this.coreM.material=li(),this.coreM.material.userData.tint.value.copy(Im);let o=this.core={hp:1500*r,max:1500*r,r:32,alive:!0,pos:new w,vel:this.vel,name:"Vesper core",val:400,objective:!0,shielded:()=>this.reactors.some(l=>l.alive)};o.hit=(l,c,h,d)=>{if(o.alive){if(o.shielded()){this.shield.material.uniforms.uHit.value=1,d&&g.hud.hit(!1,!0);return}o.hp-=l,this.coreM.material.userData.flash.value=1,d&&g.hud.hit(o.hp<=0),o.hp<=0&&this.die()}},g.combat.targets.add(o),this.move(0)}get health(){let t=this.reactors.reduce((i,n)=>i+Math.max(0,n.hp),0),e=this.reactors.reduce((i,n)=>i+n.max,0);return(t+Math.max(0,this.core.hp))/(e+this.core.max)}test(t,e){ci.copy(t).applyMatrix4(this.inv);for(let[i,n,r,a,o,l]of this.D.boxes)if(Math.abs(ci.x-i)<a+e&&Math.abs(ci.y-n)<o+e&&Math.abs(ci.z-r)<l+e)return!0;return!1}move(t){let i=this.alive?24:12;this.a+=i/760*t,ci.copy(this.g.position),this.g.position.set(this.c.x+Math.cos(this.a)*760,this.c.y+Math.sin(this.t*.2)*14-(this.fall||0),this.c.z+Math.sin(this.a)*760),this.g.rotation.set((this.fall||0)*-9e-4,-this.a+Math.PI,(this.fall||0)*6e-4,"YXZ"),t>0&&this.vel.subVectors(this.g.position,ci).divideScalar(t),this.g.updateMatrixWorld(!0),this.inv.copy(this.g.matrixWorld).invert();for(let n of this.reactors||[])n.pos.setFromMatrixPosition(n.m.matrixWorld);this.core&&this.core.pos.setFromMatrixPosition(this.coreM.matrixWorld)}update(t){this.t+=t,this.move(t);for(let a of this.turrets)a.vel.copy(this.vel),a.update(t,!0);for(let a of this.reactors){a.m.rotation.y+=t;let o=a.m.material.userData.flash;o.value=Math.max(0,o.value-t*6)}let e=this.shield.material.uniforms;e.uHit.value=Math.max(0,e.uHit.value-t*4),e.uT.value+=t;let i=this.coreM.material.userData.flash;if(i.value=Math.max(0,i.value-t*6),this.coreM.rotation.y+=t,!this.alive){if(this.fall+=this.fallV*t,this.fallV+=9*t,(this.boomT-=t)<0){this.boomT=it(.1,.3);let a=this.D.boxes[Math.floor(it(3))];ci.set(a[0]+it(-1,1)*a[3],a[1]+it(-1,1)*a[4],a[2]+it(-1,1)*a[5]).applyMatrix4(this.g.matrixWorld),g.fx.explode(ci,it(18,44),this.vel),g.audio.boom(ci,1.2)}this.t>this.end&&(g.fx.explode(this.pos,150),g.fx.wave(this.pos,1500,2.6,[3,1.8,1]),g.audio.boom(g.player.pos,2.4),g.player.shake=2,this.dispose(),g.missions.bossDown());return}let n=g.player,r=n.pos.distanceTo(this.pos);if(!(!n.alive||r>2600||g.state!=="play")){if((this.launchT-=t)<0&&(this.launchT=24,g.enemies.list.length<5&&g.enemies.squad(this.core.shielded()?["wasp","wasp","wasp"]:["talon","talon","wasp"],ci.set(0,-60,60).applyMatrix4(this.g.matrixWorld),{engage:!0})),(this.misT-=t)<0&&r<1700){this.misT=this.core.shielded()?11:7.5;for(let a of[-1,1])for(let o=0;o<2;o++)ci.set(a*30,42,20+o*22).applyMatrix4(this.g.matrixWorld),g.combat.launch(ci,nl.set(a*.6,1,it(-.3,.3)),this.vel,n,!0,{dmg:15,speed:265,turn:1.15,life:8});g.audio.launch(this.pos)}if(Math.random()<t*8)for(let a of this.reactors)a.alive||g.fx.puff(a.pos,ci.set(0,20,0),12,2.6,.15,.7)}}die(){this.core.alive=!1,this.alive=!1,g.combat.targets.delete(this.core),this.coreM.visible=!1,this.fall=0,this.fallV=4,this.boomT=0,this.end=this.t+6.5;for(let t of this.turrets)t.alive&&t.die(!1);g.combat.drop(this.core.pos,this.core.val,30),g.fx.explode(this.core.pos,80,this.vel),g.player.kill(this.core),g.slow=1.4,g.missions.bossDying()}dispose(){if(!this.gone){this.gone=!0,this.scene.remove(this.g),g.combat.blocks.delete(this.block);for(let t of[...this.turrets,...this.reactors,this.core])g.combat.targets.delete(t)}}};var we={x:60,y:250,z:1570,L:480,W:46},Ua=3.25,Ve=we.L/2,wn=we.W/2,yi=[wn-1,84,92,Ve],Dm=()=>({x:we.x,y:we.y+Ua,z:we.z+Ve-44,yaw:0,ground:!0});function iS(){let s=new Gt,t=Te(8),e=5659491,i=5001561,n=15919832,r=14245951,a=9211800;for(let p=-Ve,x=0;p<Ve;p+=24,x++)for(let _=0;_<4;_++)s.add(W.box,{p:[-wn+(_+.5)*(we.W/4),-.6,p+12],s:[we.W/4-.14,1.2,23.86],c:new lt((x+_)%2?e:i).multiplyScalar(.92+t()*.16).getHex()});s.add(W.box,{p:[0,-2.2,0],s:[we.W-2,2.2,we.L-2],c:3093307});let o=(p,x,_,S,M=n)=>s.add(W.box,{p:[p,.02,x],s:[_,.06,S],c:M});for(let p=-Ve+62;p<Ve-60;p+=24)o(0,p,.9,12);for(let p of[-1,1]){for(let x=-5;x<=5;x++)x&&o(x*3.4,p*(Ve-20),1.7,20);o(0,p*(Ve-6),we.W-5,1.6,r);for(let x of[-9,9])o(x,p*(Ve-74),3.4,26)}for(let p of[-1,1])o(p*(wn-2),0,.5,we.L-8),s.add(W.box,{p:[p*(wn+.7),-.7,0],s:[1.6,1.8,we.L],c:r});let l=Ve-44;for(let p of[-1,1])o(p*11,l,.5,22,r),o(p*1.5,l-20,.5,6,r);o(0,l+11,22.5,.5,r);for(let p=-Ve+30,x=0;p<=Ve-30;p+=70,x++){s.add(me([[-16,1.5,.9,0,4],[-10,3,2,-1.5,4],[10,3,2,-1.5,4],[16,1.5,.9,0,4]],{seg:12,steps:2}),{p:[0,-4.4,p],r:[0,Math.PI/2,0],c:a,smooth:!0});for(let _ of[-1,1])s.add(ge([[2.4,-4],[5.4,-3],[6,2],[4.4,5],[1,6]],18),{p:[_*15,-9,p],r:[-Math.PI/2,0,0],smooth:!0,paint:Fi([a,8159371],{size:2,seed:x})}),s.add(W.cyl20,{p:[_*15,-12.6,p],s:[3.4,.5,3.4],c:4841680,g:2.6}),s.add(W.box,{p:[_*15,-4,p],s:[2,6,2],c:3093307})}let c=(yi[0]+yi[1])/2,h=(yi[2]+yi[3])/2;s.add(W.box,{p:[c,-.62,h],s:[yi[1]-yi[0],1.2,yi[3]-yi[2]],c:5988198}),s.add(W.box,{p:[c,-2.4,h],s:[yi[1]-yi[0]-3,2.4,yi[3]-yi[2]-3],c:3093307});for(let[p,x]of[[40,110],[70,110],[40,220],[70,220]])s.add(ge([[2.4,-4],[5.4,-3],[6,2],[4.4,5],[1,6]],18),{p:[p,-10,x],r:[-Math.PI/2,0,0],c:a,smooth:!0}),s.add(W.cyl20,{p:[p,-13.6,x],s:[3.4,.5,3.4],c:4841680,g:2.6});let d=new Yi(17,17,46,18,1,!0,0,Math.PI).rotateX(-Math.PI/2).rotateZ(Math.PI/2),u=58,f=196;s.add(d,{p:[u,1,f],r:[0,Math.PI/2,0],smooth:!0,paint:(p,x,_)=>Math.abs(_)>20?r:Math.floor((_+50)/6)%2?15327177:14208178}),s.add(d,{p:[u,1,f],r:[0,Math.PI/2,0],s:[-.95,.95,.99],c:4935512,smooth:!0}),s.add(W.box,{p:[u+22,7,f],s:[.8,14,30],c:12168856});for(let p=-2;p<=2;p++)s.add(W.box,{p:[u+2,15.2-Math.abs(p)*1.5,f+p*5],s:[30,.3,.8],c:16767392,g:.7});for(let p=0;p<9;p++){let x=1.6+t()*1.4;s.add(W.box,{p:[u+8+t()*11,x/2,f-11+t()*22],r:[0,t(),0],s:[x*1.3,x,x],c:[14263361,4165522,14245951,9207928][p%4]})}let m=66,y=128;s.add(ge([[5,0],[3.4,5],[3,22],[6.4,25.5],[6.8,26.2]],12),{p:[m,0,y],r:[-Math.PI/2,0,0],smooth:!0,c:15327177}),s.add(ge([[6.4,26.2],[7.2,31]],12),{p:[m,0,y],r:[-Math.PI/2,0,0],c:862003,g:-1}),s.add(ge([[7.8,31],[7.8,32.2],[1,34.4],[.2,42]],12),{p:[m,0,y],r:[-Math.PI/2,0,0],c:r}),s.add(W.ico0,{p:[m,42.5,y],s:.7,c:16730682,g:4});for(let p=0;p<3;p++)s.add(W.cyl12,{p:[m,9+p*5,y],s:[3.5,.5,3.5],c:r});return s.add(W.cyl6,{p:[-wn+1,5,Ve-90],s:[.14,10,.14],c:15327177}),s.add(new $i(.9,5,10,1,!0),{p:[-wn+3.4,9.6,Ve-90],r:[0,0,Math.PI/2-.25],c:r}),s.done()}function nS(){let s=[];for(let a=-Ve+10;a<=Ve-10;a+=20)for(let o of[-1,1])s.push([o*(wn-.6),.5,a,1,.86,.6,0,0]);for(let a=0;a<22;a++)s.push([0,.16,Ve-66-a*18,.3,1,.9,1,a/22]);for(let a=-9;a<=9;a++)s.push([a*2.3,.4,Ve-2,.2,1,.45,0,0]),s.push([a*2.3,.4,-Ve+2,1,.16,.1,0,0]);for(let a=0;a<4;a++)s.push([-wn+4+a*1.6,.8,Ve-130,1,a<2?.15:1,a<2?.1:.9,0,0]);let t=new Di(.34,8,6),e=new ui(t,new se({uniforms:{...Kt},vertexShader:"attribute vec2 aL; varying vec3 vC; uniform float uTime, uNight; void main(){ float k = aL.x > 0.5 ? 0.15 + 4.0*pow(fract(aL.y + uTime*0.9), 6.0) : 1.0; vC = instanceColor*k*mix(2.2, 5.5, uNight); vec4 w = modelMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0); float d = distance(w.xyz, cameraPosition); gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position*(1.0 + d*0.0032), 1.0); }",fragmentShader:"varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.0); }"}),s.length),i=new Ut,n=new lt,r=new Float32Array(s.length*2);return s.forEach((a,o)=>{e.setMatrixAt(o,i.makeTranslation(a[0],a[1],a[2])),e.setColorAt(o,n.setRGB(a[3],a[4],a[5])),r[o*2]=a[6],r[o*2+1]=a[7]}),t.setAttribute("aL",new Ye(r,2)),e.frustumCulled=!1,e}var sS=null,rS=null,kh=class{constructor(t){this.world=t,this.g=new Xe,this.g.position.set(we.x,we.y,we.z);let e=new mt(sS??=iS(),rS??=li({metal:.12,dull:.26}));e.castShadow=e.receiveShadow=!0,e.layers.enable(ys),this.lamps=nS(),this.g.add(e,this.lamps),t.scene.add(this.g),this.g.updateMatrixWorld(!0),this.dock={pos:new w(we.x,we.y+2,we.z+Ve-44),name:"Haven",label:"Haven runway",key:"0,0",runway:!0},t.docks.push(this.dock),t.runway=this;let i=(n,r,a,o,l,c,h)=>({deck:h,test:(d,u)=>{let f=d.x-we.x,m=d.y-we.y,y=d.z-we.z;return f>n-u&&f<r+u&&m>a-u&&m<o+u&&y>l-u&&y<c+u}});this.blocks=[i(-wn-1.5,wn+1.5,-13,0,-Ve,Ve,!0),i(wn,yi[1],-13,0,yi[2],yi[3],!0),i(41,81,0,18,172,220),i(59,73,0,36,121,135)];for(let n of this.blocks)g.combat.blocks.add(n)}deck(t){let e=t.x-we.x,i=t.z-we.z;return Math.abs(e)<wn+1.5&&Math.abs(i)<Ve||e>0&&e<yi[1]&&i>yi[2]&&i<yi[3]?we.y:null}left(t){return t.z-(we.z-Ve)}update(){}dispose(){this.world.scene.remove(this.g),this.lamps.material.dispose(),this.lamps.dispose();for(let t of this.blocks)g.combat.blocks.delete(t);this.world.docks.splice(this.world.docks.indexOf(this.dock),1),this.world.runway=null}};var Qi=1600,Oa=5,aS=7741,oS=[[0,0,0],[3,-2,1],[-4,-2,2],[1,5,4],[-3,3,3]],Nm=["3,-2","-4,-2","1,5"],Ti=new w,Js=new w,lS=new Ce,Fm=new Ut,cS=new w(0,1,0),Um=["Kor","Vel","Ash","Mir","Tal","Or","Bren","Sul","Hest","Dra","Ith","Quen","Lor","Pel","Gar","Nim"],Om=["rin","dane","mar","eth","oss","wick","une","aro","holt","ven","ial","gard"],zh=class{constructor(t){this.scene=t,this.infoCache=new Map,this.cells=new Map,this.queue=[],this.isles=[],this.arches=[],this.docks=[],this.features=new Set,this.near=[],this.nearRocks=[],this.nearArches=[],this.clouds=new Jo(t),this.key=null,this.tick=0,this.haven=new w(0,120,0)}async generate(t){this.mats=Ui.map((l,c)=>tm(c)),this.shapes=Ui.map(()=>[]);let e=Ui.length*4+1,i=0,n=async()=>{t(++i/e),await new Promise(l=>setTimeout(l,0))};for(let l=0;l<Ui.length;l++){for(let c=0;c<3;c++){let h=c===2?{plat:96,platH:24,river:!1,depth:250}:{};this.shapes[l].push(Jd(new jo(100+l*17+c*5,l,h),{village:c===0&&(l===0||l===3||l===1)?9:0})),await n()}this.shapes[l].arch=nm(300+l,l),await n()}this.havenArch=Jd(new jo(61,0,{plat:92,platH:26,river:!0,ra:1.15,depth:230,peak:92}),{village:12,dress:mm}),await n();let r=new us(1,2),a=r.attributes.position,o=[];for(let l=0;l<a.count;l++){Ti.fromBufferAttribute(a,l);let c=.75+.3*Math.sin(Ti.x*3.1+1)*Math.cos(Ti.z*2.7)+.18*Math.sin(Ti.y*6+Ti.x*4);a.setXYZ(l,Ti.x*c,Ti.y*c*(Ti.y<0?1.5:.7),Ti.z*c),o.push(.3,.27,.3)}r.setAttribute("color",new Pt(o,3)),r.setAttribute("aGlow",new Pt(new Float32Array(a.count).fill(-1),1)),r.computeVertexNormals(),this.rockMesh=new ui(r,this.mats[0],900),this.rockMesh.frustumCulled=!1,this.rockMesh.count=0,this.rockMesh.instanceColor=new Ye(new Float32Array(2700).fill(1),3),this.scene.add(this.rockMesh),this.birds=gm(this.scene)}biome(t,e){for(let[o,l,c]of oS)if(Math.hypot(t-o,e-l)<2.3)return c;let i=1e9,n=0,r=Math.floor(t/5),a=Math.floor(e/5);for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){let c=qs(r+o,a+l,55),h=(r+o+(c&255)/255)*5,d=(a+l+(c>>8&255)/255)*5,u=Math.hypot(t-h,e-d);u<i&&(i=u,n=(c>>>16)%5)}return n}biomeAt(t){let e=Math.round(t.x/Qi),i=Math.round(t.z/Qi),n=e+","+i;return this.bk!==n&&(this.bk=n,this.bb=this.biome(e,i)),this.bb}info(t,e){let i=t+","+e,n=this.infoCache.get(i);if(n)return n;let r=Te(qs(t,e,aS)),a=Math.hypot(t,e),o=this.biome(t,e);n={key:i,cx:t,cz:e,biome:o,kind:"isle",seed:qs(t,e,3),rot:r()*ot,scale:.55+r()*.85,arch:r()<.5?0:1,x:(t+(r()-.5)*.5)*Qi,z:(e+(r()-.5)*.5)*Qi,y:ue(-160,620,Math.pow(r(),1.3))};let l=r();!t&&!e?Object.assign(n,{kind:"haven",x:0,y:this.haven.y,z:0,rot:0,scale:1.15,biome:0,name:"Haven"}):Nm.includes(i)||a>5.5&&l<.075?Object.assign(n,{kind:"spire",arch:2,scale:1.3+r()*.2,y:60+r()*300,name:Um[Math.floor(r()*Um.length)]+Om[Math.floor(r()*Om.length)]+" Spire"}):l<.17?Object.assign(n,{kind:"arch",scale:.8+r()*.7,y:r()*500}):l<.25&&a>1.8?Object.assign(n,{scale:1.7+r()*.6,mega:!0}):l>.8&&(n.kind="void"),a<1.6&&a>0&&(n.scale=Math.min(n.scale,.8),n.y=Math.min(n.y,260),n.kind==="arch"&&(n.kind="isle"));let c=r();return n.cache=(n.kind==="arch"||n.kind==="isle"&&c<.24)&&a>.5,n.course=n.kind==="void"&&c<.5,n.whales=n.kind==="void"?c>.72:n.kind==="isle"&&c>.95,n.rocks=n.kind==="void"?9+Math.floor(r()*12):Math.floor(r()*9),n.r=r(),i==="0,1"&&Object.assign(n,{kind:"void",runway:!0,x:we.x,y:we.y,z:we.z,cache:!1,course:!1,whales:!1,rocks:0}),this.infoCache.set(i,n),n}update(t,e,i){Tr.clear();let n=Math.round(e.x/Qi),r=Math.round(e.z/Qi),a=n+","+r;if(a!==this.key){this.key=a;let l=[];for(let h=-Oa;h<=Oa;h++)for(let d=-Oa;d<=Oa;d++){let u=Math.hypot(h,d);u>Oa+.3||(this.cells.has(n+h+","+(r+d))||l.push([u,n+h,r+d]),u<2.3&&g.state!=="title"&&g.save&&(g.save.explored[n+h+","+(r+d)]=1))}for(let[h,d]of this.cells)Math.hypot(d.info.cx-n,d.info.cz-r)>Oa+1.2&&this.unload(h);this.queue=l.sort((h,d)=>h[0]-d[0]);let c=this.biome(n,r);g.state==="play"&&this.lastBiome!==void 0&&c!==this.lastBiome&&g.hud?.place(Ui[c].name),(this.lastBiome===void 0||g.state==="play")&&(this.lastBiome=c)}let o=i?999:1;for(;o-- >0&&this.queue.length;){let[,l,c]=this.queue.shift();this.cells.has(l+","+c)||this.load(l,c)}if(this.rocksDirty&&this.rebuildRocks(),--this.tick<=0||i){this.tick=12;let l=1e9,c=null;this.near=[];for(let h of this.isles){let d=Math.hypot(h.pos.x-e.x,h.pos.y-e.y,h.pos.z-e.z);h.dist=d;let u=d<1500+h.R*1.2;u!==h.hi&&(h.hi=u,h.mesh.geometry=u?h.arch.hi:h.arch.lo),h.mesh.castShadow=d<h.R+700;for(let f of h.veg)f.visible=u,f.castShadow=d<h.R+420;h.grass&&(h.grass.visible=g.grass!==!1&&d<h.R+380),h.water&&(h.water.visible=d<6200),d<4200&&this.near.push(h),d<l&&(l=d,c=h)}this.nearRocks=this.rocks?.filter(h=>Math.abs(h.p.x-e.x)<1500&&Math.abs(h.p.z-e.z)<1500)||[],this.nearArches=this.arches.filter(h=>h.pos.distanceTo(e)<2500),c&&c!==this.birdIsle&&(this.birdIsle=c,this.birds.copy(c.pos),this.birds.y+=90*c.scale)}for(let l of this.features)l.update(t,e)}load(t,e){let i=this.info(t,e),n={info:i,objs:[],feats:[],isle:null};this.cells.set(i.key,n);let r=Te(i.seed),a=(c,h,d,u,f,m,y)=>{let p=new mt(c,h);return p.position.set(d,u,f),p.rotation.y=m,p.scale.setScalar(y),p.updateMatrixWorld(),p.matrixAutoUpdate=!1,this.scene.add(p),n.objs.push(p),p};if(i.kind==="isle"||i.kind==="haven"||i.kind==="spire"){let c=i.kind==="haven"?this.havenArch:this.shapes[i.biome][i.arch],h=a(c.lo,this.mats[i.biome],i.x,i.y,i.z,i.rot,i.scale);h.receiveShadow=!0,h.layers.enable(ys);let d=n.isle={info:i,arch:c,shape:c.shape,mesh:h,hi:!1,pos:new w(i.x,i.y,i.z),scale:i.scale,c:Math.cos(i.rot),s:Math.sin(i.rot),R:c.shape.maxR*i.scale,T:(c.shape.maxH+4)*i.scale,B:(c.shape.maxD+4)*i.scale};c.water&&(d.water=a(c.water,em,i.x,i.y,i.z,i.rot,i.scale),d.water.renderOrder=1);let u=f=>{let m=j0(f);return m.position.copy(h.position),m.rotation.copy(h.rotation),m.scale.copy(h.scale),m.updateMatrixWorld(),m.matrixAutoUpdate=!1,m.visible=!1,m.receiveShadow=!0,this.scene.add(m),n.objs.push(m),m};d.veg=c.veg.map(u),d.grass=c.grass&&u(c.grass),this.isles.push(d),i.kind==="spire"&&n.feats.push(new Oh(this,d,!!g.save?.freed[i.key])),i.kind==="haven"&&n.feats.push(new sl(this,Ti.set(-200,62,d.R+90).add(d.pos),0,"Haven",i.key))}if(i.kind==="arch"){let c=a(this.shapes[i.biome].arch,this.mats[i.biome],i.x,i.y,i.z,i.rot,i.scale);c.receiveShadow=!0,c.castShadow=!0,c.layers.enable(ys),n.arch={pos:c.position,scale:i.scale,c:Math.cos(i.rot),s:Math.sin(i.rot)},this.arches.push(n.arch)}n.rocks=[];for(let c=0;c<i.rocks;c++){let h=r()*ot,d=(i.kind==="void"?120:330*i.scale+90)+r()*420,u={p:new w(i.x+Math.cos(h)*d,i.y+(r()-.6)*330,i.z+Math.sin(h)*d),s:8+r()*r()*52,ry:r()*ot,b:i.biome};(Math.abs(u.p.x-we.x)>210||u.p.z<560||u.p.z>2500)&&n.rocks.push(u)}this.rocksDirty=!0,i.cache&&!g.save?.caches[i.key]&&n.feats.push(new ef(this,i,n)),i.runway&&n.feats.push(new kh(this)),i.course&&n.feats.push(new rl(this,i)),i.whales&&n.feats.push(new nf(this,i));for(let c of n.feats)this.features.add(c);let o=[],l=i.kind==="haven"?0:r()<.8?1+Math.floor(r()*1.7):0;for(let c=0;c<l;c++){let h=.7+r()*r()*2,d=t*Qi-(i.x-t*Qi)*1.3+(r()-.5)*700+(c?500:0),u=e*Qi-(i.z-e*Qi)*1.3+(r()-.5)*700;Math.hypot(d,u)<1100||Math.hypot(d-we.x,u-we.z)<900||this.spireNear(t,e,d,u,620+260*h)||o.push(...Jo.make(d,ue(-380,980,r()),u,h,qs(t,e,40+c)))}this.clouds.add(i.key,o)}spireNear(t,e,i,n,r){for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let l=this.info(t+a,e+o);if(l.kind==="spire"&&Math.hypot(l.x-i,l.z-n)<r)return!0}return!1}unload(t){let e=this.cells.get(t);this.cells.delete(t);for(let i of e.objs)this.scene.remove(i);for(let i of e.feats)i.dispose(),this.features.delete(i);e.isle&&this.isles.splice(this.isles.indexOf(e.isle),1),e.arch&&this.arches.splice(this.arches.indexOf(e.arch),1),this.clouds.remove(t),this.rocksDirty=!0}rebuildRocks(){this.rocksDirty=!1,this.rocks=[];for(let i of this.cells.values())this.rocks.push(...i.rocks);let t=[[1.5,1.4,1.35],[1.9,1.35,1.15],[1.3,1.6,2],[1.75,1.55,1.75],[.75,.62,.66]],e=Math.min(900,this.rocks.length);for(let i=0;i<e;i++){let n=this.rocks[i];Fm.compose(n.p,lS.setFromAxisAngle(cS,n.ry),Ti.setScalar(n.s)),this.rockMesh.setMatrixAt(i,Fm),this.rockMesh.instanceColor.setXYZ(i,...t[n.b])}this.rockMesh.count=e,this.rockMesh.instanceMatrix.needsUpdate=!0,this.rockMesh.instanceColor.needsUpdate=!0}solid(t){for(let e of this.near){let i=t.x-e.pos.x,n=t.z-e.pos.z,r=t.y-e.pos.y;if(r>e.T||r<-e.B||i*i+n*n>e.R*e.R)continue;let a=(i*e.c-n*e.s)/e.scale,o=(i*e.s+n*e.c)/e.scale,l=r/e.scale;if(e.shape.k(a,o)<1&&l<e.shape.top(a,o)&&l>-e.shape.bot(a,o))return!0}for(let e of this.nearArches)if(this.archDist(e,t)<0)return!0;for(let e of this.nearRocks)if(e.p.distanceToSquared(t)<e.s*e.s*.8)return!0;return!1}archDist(t,e){let i=e.x-t.pos.x,n=e.z-t.pos.z,r=(i*t.c-n*t.s)/t.scale,a=(i*t.s+n*t.c)/t.scale,o=(e.y-t.pos.y)/t.scale;return(Math.hypot(Math.hypot(r,o)-120,a)-27)*t.scale}collide(t,e,i){let n=0;for(let r of this.near){let a=t.x-r.pos.x,o=t.z-r.pos.z,l=t.y-r.pos.y;if(l>r.T+e||l<-r.B-e||Math.hypot(a,o)>r.R+e)continue;let c=(a*r.c-o*r.s)/r.scale,h=(a*r.s+o*r.c)/r.scale,d=l/r.scale,u=e/r.scale,f=Math.hypot(c,h)||.001,m=r.shape.edge(c/f,h/f);if(f/m>=1)continue;let p=r.shape.top(c,h)+u-d,x=d+r.shape.bot(c,h)+u;if(p<0||x<0)continue;let _=m-f+u,S=Math.min(p,x,_)*r.scale;S<=n||(n=S,p<=x&&p<=_?(r.shape.topNormal(c,h,Js,3),i.set(Js.x*r.c+Js.z*r.s,Js.y,-Js.x*r.s+Js.z*r.c)):x<=_?i.set(a,-r.R*.9,o).normalize():i.set(a,0,o).normalize())}for(let r of this.nearArches){let a=e-this.archDist(r,t);if(a>n){n=a;let o=1.5,l=(c,h,d)=>this.archDist(r,Js.set(t.x+c,t.y+h,t.z+d));i.set(l(o,0,0)-l(-o,0,0),l(0,o,0)-l(0,-o,0),l(0,0,o)-l(0,0,-o)).normalize()}}for(let r of this.nearRocks){let a=r.s*.88+e-r.p.distanceTo(t);a>n&&(n=a,i.subVectors(t,r.p).normalize())}return n}clear(t,e,i=9){for(let n=1;n<i;n++)if(this.solid(Ti.lerpVectors(t,e,n/i)))return!1;return!0}nextSpire(t){for(let a of Nm)if(!g.save.freed[a])return this.info(...a.split(",").map(Number));let e=null,i=1e12,n=Math.round(t.x/Qi),r=Math.round(t.z/Qi);for(let a=-14;a<=14;a++)for(let o=-14;o<=14;o++){let l=this.info(n+a,r+o);if(l.kind!=="spire"||g.save.freed[l.key])continue;let c=Math.hypot(l.x-t.x,l.z-t.z);c<i&&(i=c,e=l)}return e}nearestDock(t,e=1e9,i=!1){let n=null;for(let r of this.docks){if(i&&r.runway)continue;let a=r.pos.distanceTo(t);a<e&&(e=a,n=r)}return n}dockSpot(t,e=!1){if(t==="0,0"&&!e)return Dm();let i=this.info(...t.split(",").map(Number)),n=(i.kind==="haven"?this.havenArch:this.shapes[i.biome][2]).shape.maxR*i.scale;return i.kind==="haven"?{x:-200,y:i.y+62,z:n+90,yaw:Math.PI}:{x:i.x,y:i.y+130,z:i.z+n+110,yaw:Math.PI}}},sl=class{constructor(t,e,i,n,r){this.world=t,this.pos=e.clone(),this.name=n,this.key=r,this.mesh=new mt(cm(),Ms),this.mesh.position.copy(e),this.mesh.rotation.y=i,this.mesh.castShadow=this.mesh.receiveShadow=!0,t.scene.add(this.mesh),t.docks.push(this),this.ships=[];for(let a=0;a<(r==="0,0"?3:1);a++){let o=new mt(Ch(),Ms);o.castShadow=!0,t.scene.add(o),g.movers.add(o),this.ships.push({m:o,a:it(ot),R:420+a*170,h:40+a*70,sp:(a%2?-1:1)*it(.018,.03)})}}update(t){for(let e of this.ships)e.a+=e.sp*t,e.m.position.set(this.pos.x+Math.cos(e.a)*e.R,this.pos.y+e.h+Math.sin(e.a*5)*6,this.pos.z+150+Math.sin(e.a)*e.R),e.m.rotation.y=-e.a+(e.sp>0?Math.PI:0);if(this.key==="0,0"){let e=g.time*.42,i=.05+Kt.uNight.value*1.1;for(let n of[-1,1])Tr.add(Ti.set(0,259.7,0),Js.set(Math.cos(e)*n,-.02,Math.sin(e)*n),1900,.014,.75*i,.6*i,.36*i)}}dispose(){this.world.scene.remove(this.mesh);for(let t of this.ships)this.world.scene.remove(t.m);this.world.docks.splice(this.world.docks.indexOf(this),1)}},ef=class{constructor(t,e,i){if(this.world=t,this.o=e,this.pos=new w(e.x,e.y,e.z),e.kind==="isle"){let n=i.isle,r=e.r*ot;this.pos.set(e.x+Math.cos(r)*n.R*1.12,e.y-n.B*.28,e.z+Math.sin(r)*n.R*1.12)}this.mesh=new mt(um(),Ms),this.mesh.scale.setScalar(1.5),t.scene.add(this.mesh)}update(t,e){if(this.mesh.position.set(this.pos.x,this.pos.y+Math.sin(g.time*1.3)*3,this.pos.z),this.mesh.rotation.y+=t*.7,g.state!=="play"||!g.player.alive||this.got||e.distanceTo(this.mesh.position)>42)return;this.got=!0,g.save.caches[this.o.key]=1;let i=70+Math.round(this.o.r*70);g.combat.drop(this.mesh.position,i,9),g.fx.wave(this.mesh.position,60,.5,[3,1.8,.5]),g.audio.chime(),g.hud.note("Salvage cache found"),this.world.scene.remove(this.mesh)}dispose(){this.world.scene.remove(this.mesh)}},rl=class{constructor(t,e,i){this.world=t,this.o=e,this.i=0,this.t=0;let n=Te(e.seed+9),r=n()*ot,a=0,o=new w(e.x,e.y,e.z),l=i||[];if(!i)for(let c=0;c<9;c++)l.push({p:o.clone(),yaw:r,pitch:a}),r+=(n()-.5)*1.1,a=Ct(a+(n()-.5)*.7,-.45,.45),o.add(Ti.set(-Math.sin(r)*Math.cos(a),Math.sin(a),-Math.cos(r)*Math.cos(a)).multiplyScalar(250));this.gates=l.map(c=>{let h=li(),d=new mt(hm(),h);return d.position.copy(c.p),d.rotation.set(c.pitch||0,c.yaw,0,"YXZ"),t.scene.add(d),{m:d,p:c.p,n:new w(0,0,-1).applyEuler(d.rotation),last:0}}),this.reward=i?30:110}get next(){return this.gates[this.i]}update(t,e){if(this.gates.forEach((a,o)=>{let l=a.m.material.userData.tint.value;this.done||o<this.i?l.setRGB(.05,.16,.15):o===this.i?l.setRGB(1,.62,.16).multiplyScalar(.9+.35*Math.sin(g.time*6)):l.setRGB(.14,.6,.56)}),this.done||g.state!=="play")return;this.i>0&&(this.t+=t)>14&&!this.tutorial&&(this.i=0,this.t=0,g.hud.note("Slipstream run lost"));let i=this.next,n=Ti.subVectors(e,i.p).dot(i.n),r=Ti.addScaledVector(i.n,-n).length();i.last*n<0&&Math.abs(n)<40&&Math.abs(i.last)<40&&r<36?(this.i++,this.t=0,g.player.energy=Math.min(g.player.maxEnergy,g.player.energy+30),g.player.surge=1,g.fx.wave(i.p,70,.5,[.6,2.6,2.4]),g.audio.gate(this.i),this.i>=this.gates.length?(this.done=!0,g.combat.drop(Ti.copy(e).addScaledVector(g.player.vel,.5),this.reward,9),g.hud.note("Slipstream run complete"),g.audio.chime(),this.onDone?.()):this.gates[this.i].last=0):i.last=n}dispose(){for(let t of this.gates)this.world.scene.remove(t.m),t.m.material.dispose()}},nf=class{constructor(t,e){this.world=t,this.o=e,this.a=e.r*ot,this.w=[[0,0,1.3],[-.16,46,.85],[-.27,-30,.55]].map(([i,n,r])=>{let a=new mt(dm(),fm);return a.scale.setScalar(r*1.6),a.castShadow=!0,a.frustumCulled=!1,t.scene.add(a),g.movers.add(a),{m:a,a:i,h:n,s:r}})}update(t,e){this.a+=t*.022;for(let n of this.w){let r=this.a+n.a,a=620+n.h;n.m.position.set(this.o.x+Math.cos(r)*a,this.o.y+n.h+Math.sin(r*3)*90,this.o.z+Math.sin(r)*a),n.m.rotation.set(Math.cos(r*3)*.3,-r+Math.PI,0,"YXZ")}let i=e.distanceTo(this.w[0].m.position);i<900&&!this.sang&&g.state==="play"&&(this.sang=!0,g.audio.whale(),g.save.whales||g.missions.say("Ines","Sky whales. They keep clear of the guns, so please keep the guns clear of them."),g.save.whales=(g.save.whales||0)+1),i>2500&&(this.sang=!1)}dispose(){for(let t of this.w)this.world.scene.remove(t.m)}};var mi=new w,al=new w,Bm=new Ce,Hh=new Ut,hS=new w(1,1,1),Vh=class{constructor(t,e,i){this.max=e,this.i=0,this.lo=1/0,this.hi=-1;let n=new On;n.setAttribute("position",new Pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=(a,o)=>{let l=new Ye(new Float32Array(e*a),a).setUsage(Qn);return n.setAttribute(o,l),l};this.P=r(4,"aP"),this.V=r(4,"aV"),this.T=r(4,"aT"),this.C=r(4,"aC");for(let a=0;a<e;a++)this.P.array[a*4+3]=-1e6;n.instanceCount=e,this.mesh=new mt(n,new se({uniforms:{...Kt},transparent:!0,depthWrite:!1,blending:Kn,blendSrc:Bn,blendDst:i?kn:Bn,vertexShader:`
attribute vec4 aP, aV, aT, aC; // pos+birth, vel+drag, life+size0+size1+stretch, colour+alpha
uniform float uTime; varying vec2 vQ; varying vec4 vC; varying float vK; varying vec3 vV; varying float vS;
void main(){
  float age = uTime - aP.w, k = age/aT.x;
  if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0,2.0,2.0,1.0); return; }
  vec3 p = aP.xyz + aV.xyz*(aV.w > 0.01 ? (1.0-exp(-aV.w*age))/aV.w : age);
  float s = mix(aT.y, aT.z, 1.0-(1.0-k)*(1.0-k));
  vec4 mv = viewMatrix*vec4(p, 1.0);
  vec2 o = position.xy*s;
  if (aT.w > 0.0) { // streak along the velocity
    vec3 vv = mat3(viewMatrix)*aV.xyz*exp(-aV.w*age); float L = length(vv.xy);
    vec2 d = L > 0.001 ? vv.xy/L : vec2(0.0,1.0);
    o = d*position.y*(s + L*aT.w) + vec2(d.y,-d.x)*position.x*s;
  } else { float a = aP.w*37.0 + k*1.2*sign(fract(aP.w*91.0)-0.5), c = cos(a), n = sin(a); o = vec2(c*o.x-n*o.y, n*o.x+c*o.y); }
  mv.xy += o;
  vQ = position.xy; vC = aC; vK = k; vS = fract(aP.w*13.7); vV = (vec4(mv.xyz,0.0)*viewMatrix).xyz;
  gl_Position = projectionMatrix*mv;
}`,fragmentShader:i?`
varying vec2 vQ; varying vec4 vC; varying float vK; varying vec3 vV; varying float vS;
${hn}
void main(){
  float r2 = dot(vQ,vQ); if (r2 > 1.0) discard;
  float n = texture2D(uNoise, vQ*0.24+vS).g, d = length(vV);
  float a = smoothstep(0.1+vK*0.45, 0.85, (1.0-r2)*0.8+n*0.45)*vC.a*(1.0-vK)*smoothstep(4.0,30.0,d);
  if (a < 0.004) discard;
  vec3 c = vC.rgb*(uHaze*0.5+uSunCol*(0.25+0.4*(vQ.y*0.5+0.5))+0.06);
  gl_FragColor = vec4(mix(c, atmoColor(vV/d), atmoFog(d))*a, a);
}`:`
varying vec2 vQ; varying vec4 vC; varying float vK; varying vec3 vV; varying float vS;
uniform float uFogDen;
void main(){
  float r2 = dot(vQ,vQ); if (r2 > 1.0) discard;
  float a = (1.0-r2); a *= a*(0.35+0.65*a); float x = length(vV)*uFogDen;
  gl_FragColor = vec4(vC.rgb*(a*vC.a*(1.0-vK*vK)*exp(-x*x)*smoothstep(1.5,12.0,length(vV))), 1.0);
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i?2:4,t.add(this.mesh)}emit(t,e,i,n,r,a,o,l,c,h,d){let u=this.i,f=u*4;this.i=(u+1)%this.max,this.P.array.set([t.x,t.y,t.z,Kt.uTime.value+Math.random()*.004],f),this.V.array.set([e.x,e.y,e.z,i],f),this.T.array.set([n,r,a,o],f),this.C.array.set([l,c,h,d],f),u<this.lo&&(this.lo=u),u>this.hi&&(this.hi=u)}flush(){if(!(this.hi<0)){for(let t of[this.P,this.V,this.T,this.C])t.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),t.needsUpdate=!0;this.lo=1/0,this.hi=-1}}},ws=26,sf=40,rf=class{constructor(t){let e=sf*ws*2,i=[],n=this.g=new ye;n.setAttribute("position",this.P=new ai(new Float32Array(e*3),3).setUsage(Qn)),n.setAttribute("color",this.C=new ai(new Float32Array(e*3),3).setUsage(Qn));for(let r=0;r<sf;r++)for(let a=0;a<ws-1;a++){let o=(r*ws+a)*2;i.push(o,o+1,o+2,o+1,o+3,o+2)}n.setIndex(i),this.mesh=new mt(n,new vn({vertexColors:!0,transparent:!0,blending:bi,depthWrite:!1,side:Pe,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,t.add(this.mesh),this.slots=Array.from({length:sf},()=>({on:!1,pts:[],t:0}))}take(t,e){let i=this.slots.find(n=>!n.on&&!n.pts.length);return i?(Object.assign(i,{on:!0,color:new lt(t),width:e,t:0,gain:1,near:!1}),i):null}update(t,e){let i=this.P.array,n=this.C.array;this.slots.forEach((r,a)=>{let o=a*ws*2;if(!r.on&&r.pts.length&&(r.pts.length=Math.max(0,r.pts.length-Math.ceil(t*45))),!r.pts.length){if(r.clean)return;r.clean=!0,i.fill(0,o*3,(o+ws*2)*3),n.fill(0,o*3,(o+ws*2)*3);return}r.clean=!1;for(let l=0;l<ws;l++){let c=r.pts[Math.min(l,r.pts.length-1)],h=r.pts[Math.min(l+1,r.pts.length-1)],d=r.pts[Math.max(0,Math.min(l,r.pts.length-1)-1)];mi.subVectors(d,h),al.subVectors(e,c);let u=al.length();mi.cross(al).normalize();let f=1-l/(ws-1),m=r.width*(.35+.65*f)*(1+u*9e-4),y=(o+l*2)*3;i[y]=c.x+mi.x*m,i[y+1]=c.y+mi.y*m,i[y+2]=c.z+mi.z*m,i[y+3]=c.x-mi.x*m,i[y+4]=c.y-mi.y*m,i[y+5]=c.z-mi.z*m;let p=f*f*r.gain*(l>=r.pts.length-1?0:1)*Math.exp(-((u*26e-5)**2))*(r.near?Math.min(1,Math.max(0,u-9)/14):Math.min(1,Math.max(0,u-25)/90));for(let x of[0,3])n[y+x]=r.color.r*p,n[y+x+1]=r.color.g*p,n[y+x+2]=r.color.b*p}}),this.P.needsUpdate=this.C.needsUpdate=!0}push(t,e,i){if(t)if(t.t-=i,t.t<=0||!t.pts.length){t.t=.045;let n=t.pts.length>=ws?t.pts.pop():new w;t.pts.unshift(n.copy(e))}else t.pts[0].copy(e)}free(t){t&&(t.on=!1)}},Gh=class{constructor(t){this.scene=t,this.add=new Vh(t,5e3,!1),this.smoke=new Vh(t,2200,!0),this.rib=new rf(t);let e=new Ao(1),i=e.attributes.position.count;e.setAttribute("color",new Pt(new Float32Array(i*3).fill(.12),3)),e.setAttribute("aGlow",new Pt(new Float32Array(i),1)),this.debris=new ui(e,Ms,110),this.debris.frustumCulled=!1,this.bits=Array.from({length:110},()=>({life:0,p:new w,v:new w,a:new w,t:0,s:1})),Hh.makeScale(0,0,0);for(let n=0;n<110;n++)this.debris.setMatrixAt(n,Hh);this.bi=0,t.add(this.debris),g.movers.add(this.debris),this.waves=Array.from({length:10},()=>{let n=new mt(new Di(1,28,18),new se({uniforms:{uK:{value:0},uCol:{value:new lt}},transparent:!0,depthWrite:!1,blending:bi,side:Pe,vertexShader:"varying vec3 vN, vP; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalMatrix*normal; vP = mv.xyz; gl_Position = projectionMatrix*mv; }",fragmentShader:"varying vec3 vN, vP; uniform float uK; uniform vec3 uCol; void main(){ float f = pow(1.0-abs(dot(normalize(vN), normalize(vP))), 3.5); gl_FragColor = vec4(uCol*f*(1.0-uK)*(1.0-uK), 1.0); }"}));return n.visible=!1,n.renderOrder=4,t.add(n),{m:n,t:1,dur:1,r:1}}),this.light=new Hs(16752736,0,500,1.6),t.add(this.light)}spark(t,e,i=[6,3,1],n=7,r=90){for(let a=0;a<n;a++)mi.set(it(-1,1),it(-1,1),it(-1,1)).normalize().addScaledVector(e,.7).multiplyScalar(r*it(.3,1.2)),this.add.emit(t,mi,2.5,it(.2,.55),.5,.15,.05,...i,1);this.add.emit(t,mi.set(0,0,0),0,.13,4,7,0,...i,.5)}explode(t,e=10,i=null,n=null){g.sim?.blast(t,e*4);let r=i||mi.set(0,0,0).clone(),a=n||[7,3.1,.9],o=n?[n[0]*.5,n[1]*.5,n[2]*.5]:[4.5,1.2,.3];this.add.emit(t,r,0,.17,e*1.8,e*3.2,0,a[0]*1.2,a[1]*1.5,a[2]*2,1);for(let c=0;c<16;c++)mi.set(it(-1,1),it(-1,1),it(-1,1)).multiplyScalar(e*3.4).add(r),this.add.emit(t,mi,2.6,it(.3,.75),e*it(.5,1),e*it(1.1,1.9),0,...c%2?a:o,.5);for(let c=0;c<26;c++)mi.set(it(-1,1),it(-1,1),it(-1,1)).normalize().multiplyScalar(e*it(6,17)).add(r),this.add.emit(t,mi,1.5,it(.5,1.3),e*.07+.2,.1,.045,...a,1);for(let c=0;c<11;c++){mi.set(it(-1,1),it(-.5,1),it(-1,1)).multiplyScalar(e*1.5).addScaledVector(r,.5);let h=it(.16,.42);this.smoke.emit(t,mi,1.2,it(1.3,2.8),e*.7,e*it(1.9,3.1),0,h,h*.93,h*.95,.8)}let l=Math.min(14,3+Math.floor(e/3));for(let c=0;c<l;c++){let h=this.bits[this.bi=(this.bi+1)%this.bits.length];h.life=it(1.4,2.6),h.p.copy(t),h.v.set(it(-1,1),it(-.3,1),it(-1,1)).multiplyScalar(e*4).addScaledVector(r,.7),h.a.set(it(-1,1),it(-1,1),it(-1,1)).normalize(),h.t=it(6,15),h.s=e*it(.05,.17)}this.wave(t,e*6,.45,n?[a[0]*.4,a[1]*.4,a[2]*.4]:[2.2,1.3,.7]),this.light.position.copy(t),this.light.color.setRGB(a[0]/7,a[1]/7,a[2]/7),this.light.intensity=e*2400,this.light.distance=e*50}wave(t,e,i,n){let r=this.waves.find(a=>a.t>=1)||this.waves[0];e>200&&g.sim?.blast(t,90),r.t=0,r.dur=i,r.r=e,r.m.position.copy(t),r.m.visible=!0,r.m.material.uniforms.uCol.value.setRGB(...n)}puff(t,e,i,n,r=.8,a=.5){this.smoke.emit(t,e,.9,n,i,i*3,0,r,r,r,a)}glow(t,e,i,n,r,a=1){this.add.emit(t,e,.5,n,i,i*.2,0,...r,a)}update(t,e){for(let i=0;i<this.bits.length;i++){let n=this.bits[i];if(n.life<=0)continue;n.life-=t,n.v.y-=46*t,n.p.addScaledVector(n.v,t),Bm.setFromAxisAngle(n.a,n.t*n.life);let r=n.life>0?n.s*Math.min(1,n.life*2):0;Hh.compose(n.p,Bm,mi.copy(hS).multiplyScalar(r).multiply(al.set(1,.5,1.8))),this.debris.setMatrixAt(i,Hh),r&&Math.random()<t*22&&this.smoke.emit(n.p,al.set(0,0,0),0,.9,n.s*1.4,n.s*4,0,.2,.19,.2,.5)}this.debris.instanceMatrix.needsUpdate=!0;for(let i of this.waves)if(!(i.t>=1)){if(i.t+=t/i.dur,i.t>=1){i.m.visible=!1;continue}i.m.scale.setScalar(Math.max(.01,i.r*(1-(1-i.t)**3))),i.m.material.uniforms.uK.value=i.t}this.light.intensity*=Math.exp(-t*9),this.rib.update(t,e),this.add.flush(),this.smoke.flush()}};var uS={wasp:{geo:Th,name:"Wasp",hp:34,r:8,v:125,turn:2.1,dmg:6,burst:2,gap:.16,cool:[1.8,3.2],val:12,boom:9,scale:1.35,trail:.8},talon:{geo:Ah,name:"Talon",hp:96,r:11,v:155,turn:1.5,dmg:7,burst:5,gap:.1,cool:[2,3.6],val:30,boom:14,scale:1.25,trail:1.1},mauler:{geo:Rh,name:"Mauler",hp:480,r:20,v:66,turn:.6,dmg:9,burst:5,gap:.19,cool:[2.4,4],val:95,boom:30,scale:1.3,trail:2.2,missiles:!0}},Ge=new w,_i=new w,Ai=new w,js=new w,km=new w,Wh=new w,zm=new Ut,Ur=new w(0,1,0),af=class{constructor(t,e,i,n={}){let r=uS[e],a=g.save?.tier||0;Object.assign(this,{mgr:t,type:e,S:r,name:r.name,r:r.r,alive:!0,state:n.engage?"attack":"patrol",t:it(1),cool:it(.5,2),burst:0,gap:0,mis:it(3,6),jink:0,aimed:0,probeT:it(.2),avoid:0,quarry:n.quarry||null,anchor:i.clone(),pa:it(ot)}),this.hp=this.max=r.hp*(1+a*.09),this.pos=i.clone(),this.dir=(n.dir||Ge.set(it(-1,1),0,it(-1,1))).clone().normalize(),this.vel=this.dir.clone().multiplyScalar(r.v),this.up=new w(0,1,0),this.goal=new w,this.speed=r.v,this.off=new w(it(-1,1),it(-.5,.7),it(-1,1)),this.evade=new w,this.mat=li(),this.mesh=new mt(r.geo(),this.mat),this.mesh.scale.setScalar(r.scale),this.mesh.castShadow=!0,t.scene.add(this.mesh),g.movers.add(this.mesh),this.rib=g.fx.rib.take(16726818,r.trail),g.combat.targets.add(this)}hit(t,e,i,n){this.alive&&(this.hp-=t,this.mat.userData.flash.value=1,n&&g.hud.hit(this.hp<=0),this.quarry=null,this.state==="patrol"&&this.mgr.alert(this.pos),this.type==="talon"&&this.jink<=0&&Math.random()<.2&&this.dodge(),this.hp<=0&&this.die())}dodge(){this.jink=.9,this.evade.set(it(-1,1),it(-.7,1),it(-1,1)).cross(this.dir).normalize()}die(){this.alive=!1,g.combat.targets.delete(this),g.player.kill(this),g.combat.drop(this.pos,this.S.val,this.type==="mauler"?9:4),g.fx.explode(this.pos,this.S.boom,Ge.copy(this.vel).multiplyScalar(.5)),g.audio.boom(this.pos,this.type==="mauler"?1.5:.8),this.type!=="wasp"&&Math.random()<.6?(this.dying=it(.8,1.7),this.spin=it(-6,6)):this.dispose()}dispose(){this.gone=!0,this.mgr.scene.remove(this.mesh),this.mat.dispose(),g.fx.rib.free(this.rib),g.combat.targets.delete(this),this.alive=!1}update(t){let e=this.S,i=g.player,n=this.mat.userData.flash;if(n.value=Math.max(0,n.value-t*8),this.dying){this.dying-=t,this.vel.y-=60*t,this.pos.addScaledVector(this.vel,t),this.mesh.position.copy(this.pos),this.mesh.rotateZ(this.spin*t),g.fx.puff(this.pos,Ge.set(0,6,0),4,1.5,.14,.7),g.fx.glow(this.pos,this.vel,7,.12,[6,2,.6]),(this.dying<=0||g.world.solid(this.pos))&&(g.fx.explode(this.pos,e.boom*1.2),g.audio.boom(this.pos,1),this.dispose());return}this.t-=t;let r=this.quarry?.alive?this.quarry:i;_i.subVectors(r.pos,this.pos);let a=_i.length(),o=this.state!=="patrol"&&r.alive,l=e.v;if(r.alive||(this.state="patrol"),this.state==="patrol")this.pa+=t*.25,this.goal.copy(this.anchor).add(Ge.set(Math.cos(this.pa+this.off.x)*320,this.off.y*90,Math.sin(this.pa+this.off.x)*320)),l*=.55,i.alive&&i.pos.distanceTo(this.pos)<1250&&g.state==="play"&&this.mgr.alert(this.pos);else if(this.state==="attack"){let u=Lr(_i,Ge.subVectors(r.vel,this.vel),540);this.goal.copy(r.pos).addScaledVector(Ge,u*.9),this.type==="mauler"&&this.goal.copy(r.pos).addScaledVector(Ge.copy(_i).normalize(),-520).addScaledVector(Ur,60);let f=this.type==="mauler"?0:130+e.r*3;(a<f||this.t<-7&&a<900)&&this.breakOff(r)}else this.state==="break"&&((this.pos.distanceTo(this.goal)<130||this.t<0)&&(this.state="attack",this.t=it(1)),l*=1.25);o&&a>750&&(l*=Ct(a/650,1,2.3)),this.state==="attack"&&a<420&&this.type!=="mauler"&&(l=Math.min(l,Math.max(70,r.vel.length()*.9+25))),Ge.subVectors(this.goal,this.pos).normalize(),this.type!=="mauler"&&a<900&&i.alive&&(Ai.copy(_i).negate().normalize(),this.aimed=i.aim.dot(Ai)>.9985?this.aimed+t:Math.max(0,this.aimed-t),this.aimed>(this.type==="wasp"?1.1:.65)&&this.jink<=0&&(this.aimed=-.8,this.dodge())),this.jink>0&&(this.jink-=t,Ge.addScaledVector(this.evade,1.5).normalize());for(let u of this.mgr.list)if(u!==this&&u.alive){Ai.subVectors(this.pos,u.pos);let f=Ai.length();f<62&&Ge.addScaledVector(Ai,(62-f)/62/Math.max(f,1))}if((this.probeT-=t)<0){this.probeT=.16,this.avoid=0;for(let u of[50,120,210])if(Ai.copy(this.pos).addScaledVector(this.dir,u),g.world.collide(Ai,32,js)>0){this.avoid=1,this.an=(this.an||new w).copy(js);break}if(!this.avoid)for(let u of g.combat.blocks)u.test(Ai.copy(this.pos).addScaledVector(this.dir,130),26)&&(this.avoid=1,this.an=(this.an||new w).copy(Ur))}this.avoid&&Ge.addScaledVector(this.an,2.4).addScaledVector(Ur,.5),this.pos.y<-480&&(Ge.y+=1.2),Ge.normalize();let c=this.dir.angleTo(Ge),h=e.turn*(this.avoid||this.jink>0?1.7:1),d=Math.min(1,h*t/(c+1e-4));if(Ai.copy(this.dir),this.dir.lerp(Ge,d).normalize(),Ai.subVectors(this.dir,Ai).divideScalar(Math.max(t,.001)),this.speed=ie(this.speed,l,1.6,t),this.vel.copy(this.dir).multiplyScalar(this.speed),this.jink>0&&this.vel.addScaledVector(this.evade,62),this.pos.addScaledVector(this.vel,t),!(g.world.collide(this.pos,7,js)>0&&(this.pos.addScaledVector(js,5),this.dir.addScaledVector(js,.6).normalize(),this.type==="wasp"&&this.hit(999),!this.alive))&&(Ge.copy(Ur).addScaledVector(Ai,this.type==="mauler"?.3:.85).normalize(),this.up.lerp(Ge,1-Math.exp(-t*5)).normalize(),Wh.copy(this.dir).negate(),js.crossVectors(this.up,Wh).normalize(),km.crossVectors(Wh,js),zm.makeBasis(js,km,Wh),this.mesh.quaternion.setFromRotationMatrix(zm),this.jink>0&&this.type==="talon"&&this.mesh.rotateZ(this.jink/.9*ot),this.mesh.position.copy(this.pos),Ge.copy(this.dir).multiplyScalar(-e.r*.9).add(this.pos),g.fx.rib.push(this.rib,Ge,t),this.hp<this.max*.45&&Math.random()<t*20&&g.fx.puff(this.pos,Ge.copy(this.vel).multiplyScalar(.2),3,1.1,.18,.6),!(!o||g.state!=="play"))){if(this.burst>0){if((this.gap-=t)<0){this.gap=e.gap,this.burst--;let u=Lr(_i.subVectors(r.pos,this.pos),Ge.subVectors(r.vel,this.vel),540);_i.addScaledVector(Ge,u*it(.8,1.02)).normalize(),_i.dot(this.dir)<(this.type==="mauler"?-.4:.9)&&(this.burst=0),_i.x+=it(-1,1)*.017,_i.y+=it(-1,1)*.017,_i.z+=it(-1,1)*.017,_i.normalize(),Ai.copy(this.pos).addScaledVector(_i,e.r+3),g.combat.fire(Ai,_i,540,e.dmg*(1+(g.save.tier||0)*.05),!0,{life:2,inherit:Ge.copy(this.vel).multiplyScalar(.25)}),g.fx.glow(Ai,this.vel,5,.07,[7,2,.8]),g.audio.shot(Ai,!0)}this.burst||(this.mgr.tokens=Math.max(0,this.mgr.tokens-1))}else if((this.cool-=t)<0&&a<820){let u=this.type==="mauler"?-.4:.965;if(_i.normalize().dot(this.dir)>u&&this.mgr.tokens<2+Math.min(2,g.save.tier>>1)){let f=i.fwd.dot(Ai.copy(_i).negate())>.35;this.cool=it(...e.cool)*(f?1:1.7),g.world.clear(this.pos.clone(),r.pos,6)&&(this.burst=e.burst,this.mgr.tokens++,this.mgr.tokT=1.5)}}e.missiles&&(this.mis-=t)<0&&a<1300&&r===i&&(this.mis=it(7,10),g.combat.launch(Ge.copy(this.pos).addScaledVector(Ur,8),_i.set(it(-.4,.4),1,it(-.4,.4)).addScaledVector(this.dir,1),this.vel,i,!0,{dmg:16,speed:265,turn:1.15,life:8}),g.audio.launch(this.pos))}}breakOff(t){this.state="break",this.t=it(2,3.4);let e=Math.random()<.5?-1:1;Math.random()<.78?this.goal.copy(t.pos).addScaledVector(g.player.fwd,it(480,820)).addScaledVector(g.player.right,e*it(140,420)).addScaledVector(Ur,it(-60,190)):this.goal.copy(this.pos).addScaledVector(this.dir,520).addScaledVector(Ur,it(-100,220)),t.vel&&this.goal.addScaledVector(t.vel,1.5)}},qh=class{constructor(t){this.scene=t,this.list=[],this.tokens=0,this.tokT=0}squad(t,e,i={}){return t.map((n,r)=>{let a=new af(this,n,Ge.copy(e).add(_i.set((r%2?1:-1)*Math.ceil(r/2)*46,r%3*20-20,r*24)).clone(),i);return this.list.push(a),a})}alert(t){let e=!1;for(let i of this.list)i.state==="patrol"&&i.pos.distanceTo(t)<900&&(i.state="attack",i.t=it(2),e=!0);e&&g.audio.alert()}get hot(){let t=0;for(let e of this.list)e.alive&&e.state!=="patrol"&&e.pos.distanceTo(g.player.pos)<1900&&t++;return t}clear(){for(let t of this.list)t.dispose();this.list=[],this.tokens=0}update(t){(this.tokT-=t)<0&&(this.tokens=0);for(let e of this.list)e.update(t),!e.gone&&!e.dying&&e.pos.distanceTo(g.player.pos)>5200&&e.dispose();this.list=this.list.filter(e=>!e.gone)}};var Le=new w,De=new w,We=new w,Xh=new w(0,1,0),Yh=new Mi(0,0,0,"YXZ"),Hm=1450,Vm=66,$h=class{constructor(t){this.cam=t,this.pos=new w(0,300,1300),this.vel=new w,this.fwd=new w(0,0,-1),this.right=new w(1,0,0),this.aim=new w(0,0,-1),this.acc=new w,this.r=5,this.alive=!0,this.name="You",this.locks=[],this.queue=[],this.reset()}stats(){let t=g.save.up;this.dmg=10+t.guns*3,this.heatPer=2.3-t.guns*.22,this.maxMis=6+t.missiles*2,this.maxLock=3+t.missiles,this.misReload=6.5-t.missiles*.8,this.maxShield=100+t.shield*30,this.regen=17+t.shield*5,this.maxHull=100+t.hull*30,this.cruise=150+t.engine*11,this.boostV=335+t.engine*24,this.maxEnergy=100+t.engine*18}reset(){g.save&&this.stats(),Object.assign(this,{yaw:0,pitch:0,aimYaw:0,aimPitch:0,yawV:0,pitchV:0,spin:0,braking:!1,camD:0,roll:0,rollV:0,strafe:0,throttle:.65,energy:this.maxEnergy||100,heat:0,hot:0,shield:this.maxShield||100,hull:this.maxHull||100,mis:this.maxMis||6,misT:0,pulse:0,gunT:0,gunSide:1,sinceHurt:9,rollT:0,rollDir:1,rollCd:0,shake:0,hurtFx:0,shieldFx:0,surge:0,alive:!0,lockT:0,locking:!1,boost:0,queueT:0,recoil:[0,0],combo:0,focus:null,coolDelay:0}),Object.assign(this,{grounded:!1,gear:0,sink:0,sinkV:0,airT:9,autoK:0,autoT:0,autoCd:1,pulseAt:-9}),this.auto=null,this.locks.length=0,this.queue.length=0,this.vel.set(0,0,0)}place(t){this.pos.set(t.x,t.y,t.z),this.yaw=this.aimYaw=t.yaw,this.pitch=this.aimPitch=0,this.cy=this.yaw,this.cp=0,this.vectors(),this.grounded=!!t.ground,this.gear=t.ground?1:0,this.sink=this.sinkV=0,this.auto=null,t.ground?(this.deckY=t.y-Ua,this.throttle=0,this.vel.set(0,0,0)):this.vel.copy(this.fwd).multiplyScalar(60)}refit(){this.stats(),this.shield=this.maxShield,this.hull=this.maxHull,this.mis=this.maxMis,this.energy=this.maxEnergy,this.heat=0}vectors(){this.fwd.set(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),this.right.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),this.aim.set(-Math.sin(this.aimYaw)*Math.cos(this.aimPitch),Math.sin(this.aimPitch),-Math.cos(this.aimYaw)*Math.cos(this.aimPitch))}get rolling(){return this.rollT>.18}hurt(t,e){if(!this.alive||g.god)return;this.sinceHurt=0;let i=Math.min(this.shield,t);this.shield-=i,t-=i,i>0&&(this.shieldFx=Math.min(1,this.shieldFx+.5),g.audio.shieldHit(),this.shield<=0&&(g.audio.shieldDown(),g.hud.note("Shield down",!0))),t>0&&(this.hull-=t,this.hurtFx=Math.min(1,this.hurtFx+.3+t*.025),g.audio.hullHit()),this.shake=Math.min(1.5,this.shake+.14+(i+t)*.018),e&&g.hud.hurtFrom(Le.copy(e).normalize().negate()),this.hull<=0&&this.die()}die(){this.hull=0,this.alive=!1,this.shake=2,g.fx.explode(Le.copy(this.pos).addScaledVector(this.fwd,this.chase?0:14),this.chase?16:24,this.vel),g.audio.boom(this.pos,2.2),g.onDeath()}kill(t){if(t.isMissile)return;let e=t.val||t.S?.val||10;g.save.kills++,this.pulse=Math.min(1,this.pulse+Ct(e/190,.07,.4)),g.hud.killed(t),g.audio.kill()}update(t,e){let i=g.settings;if(this.rollCd-=t,this.sinceHurt+=t,this.surge=ie(this.surge,0,1.5,t),this.hurtFx=ie(this.hurtFx,0,2.6,t),this.shieldFx=ie(this.shieldFx,0,4,t),this.shake=ie(this.shake,0,3.2,t),!this.alive)return;let n=.0019*i.sens,r=i.invert?-1:1,a=this.locking?.75:1;this.aimYaw-=e.mx*n*a+e.ax*t*1.9,this.aimPitch-=(e.my*n*a+e.ay*t*1.5)*r,this.aimYaw=this.yaw+Ct(this.aimYaw-this.yaw,-.62,.62),this.aimPitch=Ct(this.pitch+Ct(this.aimPitch-this.pitch,-.44,.44),-1.45,1.45);let o=e.boost&&this.energy>0&&!this.spent,l=e.brake,c=this.grounded?this.vel.length():0;this.grounded&&(this.aimYaw=this.yaw+Ct(this.aimYaw-this.yaw,-.3,.3),this.aimPitch=Ct(this.aimPitch,-.04,.4));let h=2*(o?.66:l?1.35:1),d=this.aimYaw-this.yaw,u=this.aimPitch-this.pitch;if(this.yawV=ie(this.yawV,Ct(d*4.4,-h,h),9,t),this.pitchV=ie(this.pitchV,Ct(u*4.4,-h*.85,h*.85),9,t),this.grounded&&(this.yawV*=1-Math.exp(-c*.06),this.yawV=Ct(this.yawV,-.55,.55),this.pitchV=Ct((c>Vm*.86?Math.max(0,this.aimPitch)*.35:0)-this.pitch,-.5,.5)*4),this.yaw+=this.yawV*t,this.pitch=Ct(this.pitch+this.pitchV*t,-1.45,1.45),Math.abs(this.yaw)>20){let p=Math.round(this.yaw/ot)*ot;this.yaw-=p,this.aimYaw-=p,this.cy-=p}e.roll&&this.rollCd<=0&&this.energy>14&&!this.grounded&&(this.rollT=.72,this.rollDir=e.roll,this.rollCd=1,this.energy-=14,g.audio.roll()),this.rollT>0&&(this.rollT-=t),this.strafe=ie(this.strafe,e.strafe,6,t);let f=this.rollT>0?-this.rollDir*ot*(1-ii(0,1,this.rollT/.72)):0;this.grounded&&(this.strafe=0),this.roll=ie(this.roll,this.grounded?0:Ct(this.yawV*.34-this.strafe*.2,-.75,.75),5,t),this.spin=f,this.braking=l,this.viewRoll=(this.roll+(i.roll?f:f*0))*(i.roll?1:.35),this.throttle=Ct(this.throttle+e.thr*t*.75,0,1),o?(this.energy-=t*21,this.boost=ie(this.boost,1,5,t),this.rest=0,this.energy<=0&&(this.energy=0,this.spent=!0)):(this.boost=ie(this.boost,0,3,t),this.rest=(this.rest||0)+t,this.rest>.7&&(this.energy=Math.min(this.maxEnergy,this.energy+t*19)),this.energy>22&&(this.spent=!1)),o&&!this.wasBoost&&g.audio.boost(),this.wasBoost=o,this.vectors();let m=ue(18,this.cruise,this.throttle);l&&(m*=.12),o&&(m=this.boostV),m*=1+this.surge*.45,Le.copy(this.vel),this.airT+=t,this.grounded?this.taxi(t,e,o,l):(De.copy(this.fwd).multiplyScalar(m).addScaledVector(this.right,this.strafe*62+(this.rollT>0?this.rollDir*175:0)),De.y+=e.lift*58,this.vel.lerp(De,1-Math.exp(-t*(l?2.6:o?3:2.3)))),this.pos.y>2300&&(this.vel.y-=(this.pos.y-2300)*.35*t*2),this.acc.subVectors(this.vel,Le).divideScalar(Math.max(t,.001)),this.pos.addScaledVector(this.vel,t),this.wheels(t);let y=g.world.collide(this.pos,7,We);y>0&&this.bounce(y);for(let p of g.combat.blocks)!p.deck&&p.test(this.pos,this.grounded?3:7)&&(We.copy(this.vel).normalize().negate(),We.lengthSq()<.5&&We.copy(Xh),this.pos.addScaledVector(this.vel,-t*1.5),this.bounce(1));this.storm=this.pos.y<Xs+30,this.storm&&(this.hurtT=(this.hurtT||0)-t,this.hurtT<=0&&(this.hurtT=.7,this.hurt(7+(Xs-this.pos.y)*.02)),this.pos.y<Xs-260&&(this.vel.y+=260*t)),this.sinceHurt>5?(this.shield<this.maxShield&&!this.regening&&(this.regening=!0,this.shield<this.maxShield*.6&&g.audio.shieldUp()),this.shield=Math.min(this.maxShield,this.shield+this.regen*t)):this.regening=!1,this.mis<this.maxMis&&(this.misT+=t,this.misT>this.misReload&&(this.misT=0,this.mis++)),this.fireGuns(t,e),this.fireMissiles(t,e),e.pulse&&this.firePulse()}taxi(t,e,i,n){De.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw));let r=Math.max(0,this.vel.dot(De)),a=this.throttle*this.cruise*.8;n?r=Math.max(0,r-44*t):i?r+=72*t:r=r<a?Math.min(a,r+(7+17*this.throttle)*t):Math.max(a,r-10*t),this.vel.copy(De).multiplyScalar(r);let o=g.world.runway,l=o?.deck(this.pos)??null,c=o?o.left(this.pos):0;r>Vm&&(this.aimPitch>.07||c<70)?this.liftOff(r):l===null&&(this.grounded=!1,this.airT=0,this.throttle=Math.max(this.throttle,.35)),r>30&&Math.random()<t*20&&(We.copy(this.pos).addScaledVector(this.fwd,-4),We.y=this.deckY+.3,g.fx.puff(We,De.set(it(-4,4),3,it(-4,4)),.8,.7,.8,.12))}liftOff(t){this.grounded=!1,this.airT=0,this.vel.y=9+t*.05,this.throttle=Math.max(this.throttle,.7),this.aimPitch=Math.max(this.aimPitch,.16),g.audio.boost(),g.hud.note("Airborne"),this.flown=!0}wheels(t){let e=g.world.runway,i=e?.deck(this.pos)??null;if(this.grounded)this.pos.y=this.deckY+Ua,this.vel.y=0;else if(i!==null&&this.airT>.8){let o=this.pos.y-i-Ua;if(o<0&&o>-9){let l=-this.vel.y;if(this.pos.y=i+Ua,l<34&&this.pitch>-.5&&this.gear>.5){this.grounded=!0,this.deckY=i,this.sinkV=Math.min(6,1.2+l*.22),this.vel.y=0,this.pitch=Math.max(0,this.pitch),this.aimPitch=Math.max(0,this.aimPitch),this.throttle=Math.min(this.throttle,Ct(this.vel.length()/(this.cruise*.8),0,1))*.5,this.shake=Math.min(1,this.shake+.25+l*.012),g.audio.scrape(20);for(let c of[-2.7,2.7])for(let h=0;h<5;h++)Le.copy(this.pos).addScaledVector(this.right,c),Le.y=i+.4,g.fx.puff(Le,We.set(it(-5,5),4,it(-5,5)),1,1.1,.85,.4)}else l>0&&(We.copy(Xh),this.bounce(.1))}else o<=-9&&o>-17&&(We.set(0,-1,0),this.pos.y=i-14,this.bounce(.1))}let n=i!==null&&this.pos.y-i<80,r=this.vel.length()<150,a=this.grounded||this.airT<1.1&&this.flown||n&&r&&this.airT>4;if(this.gear=Ct(this.gear+(a?t*1.6:-t*.9),0,1),this.grounded){let o=this.acc.dot(this.fwd);this.sinkV+=((.16+Ct(-o*.006,-.08,.2)-this.sink)*90-this.sinkV*11)*Math.min(t,.033),this.sink=Ct(this.sink+this.sinkV*Math.min(t,.033),-.1,.9)}else this.sink=ie(this.sink,0,4,t)}bounce(t){this.pos.addScaledVector(We,t+.05);let e=this.vel.dot(We);if(e>=0)return;this.vel.addScaledVector(We,-e*1.45);let i=this.fwd.dot(We);if(i<0){Le.copy(this.fwd).addScaledVector(We,-i*1.25).normalize();let r=Math.atan2(-Le.x,-Le.z),a=Math.asin(Ct(Le.y,-1,1)),o=xh(r-this.yaw),l=.35;this.yaw+=o*l,this.aimYaw+=o*l;let c=(a-this.pitch)*l;this.pitch+=c,this.aimPitch+=c}if(this.scrapeT>g.time-.25)return;this.scrapeT=g.time;let n=Math.max(0,-e-22)*.24;n>1&&this.hurt(Math.min(n,46)),this.shake=Math.min(1.4,this.shake+.25-e*.003),Le.copy(this.pos).addScaledVector(We,-5),g.fx.spark(Le,We,[6,3.5,1.5],10),g.audio.scrape(-e)}acquire(){let t=null,e=.5;this.leads=this.leads||new Map,this.leads.clear();for(let i of g.combat.targets){if(!i.alive||(De.subVectors(i.pos,this.pos),De.length()>1750))continue;let r=this.aim.angleTo(De)*(i.isMissile?1.6:1);r<e&&(e=r,t=i)}if(this.focus=t,t){De.subVectors(t.pos,this.pos);let i=Le.copy(t.vel||Le.set(0,0,0)).addScaledVector(this.vel,-.25);this.lead=(this.lead||new w).copy(t.pos).addScaledVector(i,Lr(De,i,Hm))}}fireGuns(t,e){if(this.acquire(),this.recoil[0]=ie(this.recoil[0],0,16,t),this.recoil[1]=ie(this.recoil[1],0,16,t),this.gunT-=t,this.coolDelay-=t,this.hot>0){this.hot-=t,this.heat=ie(this.heat,0,1.6,t),this.hot<=0&&(this.heat=0,g.audio.ready());return}if(this.coolDelay<0&&(this.heat=Math.max(0,this.heat-t*44)),!e.fire||this.grounded||this.gunT>0||e.boost&&this.boost>.5)return;this.gunT=.078,this.coolDelay=.22,this.heat+=this.heatPer,this.heat>=100&&(this.hot=1.7,this.heat=100,g.audio.overheat(),g.hud.note("Guns overheated",!0));let i=this.gunSide*=-1;this.recoil[i>0?1:0]=1;let n=Math.cos(this.viewRoll||0),r=Math.sin(this.viewRoll||0);this.chase?(g.ship.muzzle(i,De),g.fx.glow(De,We.copy(this.vel),1.3,.05,[2,5,4.6])):(De.copy(this.pos).addScaledVector(this.right,i*3.1*n).addScaledVector(this.fwd,9),De.y+=-1.7+i*3.1*r);let a=900;if(Le.copy(this.aim),this.focus){let o=this.focus,l=We.subVectors(this.lead,this.pos),c=l.length(),h=this.aim.angleTo(l),d=this.aim.angleTo(l.subVectors(o.pos,this.pos)),u=.026+o.r/c*.8;a=c,Math.min(h,d)<u&&Le.subVectors(this.lead,this.pos).normalize()}Le.multiplyScalar(a).add(this.pos).sub(De).normalize(),Le.x+=it(-1,1)*.0016,Le.y+=it(-1,1)*.0016,g.combat.fire(De,Le,Hm,this.dmg,!1,{inherit:We.copy(this.vel).multiplyScalar(.25),life:1.25}),this.shake=Math.max(this.shake,.07),g.audio.gun()}fireMissiles(t,e){if(this.locks=this.locks.filter(i=>i.alive),e.lock&&this.mis>0){this.locking||(this.locking=!0,this.lockT=.12);let i=Math.min(this.maxLock,this.mis);if((this.lockT-=t)<0&&this.locks.length<i){let n=null,r=.34;for(let a of g.combat.targets){if(!a.alive||a.isMissile||a.shielded?.()||this.locks.filter(c=>c===a).length>=(a.max>90?3:1)||(De.subVectors(a.pos,this.pos),De.length()>1900))continue;let l=this.aim.angleTo(De)+this.locks.filter(c=>c===a).length*.12;l<r&&(r=l,n=a)}n?(this.locks.push(n),this.lockT=.2,g.audio.lock(this.locks.length)):this.lockT=.05}}else this.locking&&(this.locking=!1,this.queue=this.locks.length?[...this.locks]:this.mis>0&&g.state==="play"?[null]:[],this.locks=[],this.queueT=0);if(this.queue.length&&(this.queueT-=t)<0){this.queueT=.085;let i=this.queue.shift();if(this.mis<=0){this.queue.length=0;return}this.launchAt(i,this.queue.length%2?1:-1)}this.autoMissiles(t,e)}launchAt(t,e){this.mis--,De.copy(this.pos).addScaledVector(this.right,e*4).addScaledVector(this.fwd,5),De.y-=2.5,Le.copy(this.aim).addScaledVector(this.right,e*it(.2,.5)).addScaledVector(Xh,it(0,.35)),t||Le.copy(this.aim),g.combat.launch(De,Le,this.vel,t,!1,{dmg:72,speed:560,turn:3.6,life:5}),g.audio.launch(null),this.shake=Math.max(this.shake,.22)}autoMissiles(t,e){this.autoCd-=t;let i=!g.settings.autoMis||e.lock||this.grounded||this.queue.length||this.mis<=0||g.state!=="play",n=(r,a)=>{if(!r.alive||r.isMissile||r.shielded?.()||r.state==="patrol"&&r.hp===r.max)return 9;De.subVectors(r.pos,this.pos);let o=De.length();if(o>1500||o<60)return 9;let l=this.aim.angleTo(De);return l<a?l+o*8e-5:9};if((i||this.auto&&n(this.auto,.42)>8)&&(this.auto=null,this.autoK=0),!i){if(!this.auto&&(this.autoT-=t)<0){this.autoT=.1;let r=new Map;for(let l of g.combat.m)l.on&&!l.foe&&l.target&&r.set(l.target,(r.get(l.target)||0)+1);let a=null,o=8;for(let l of g.combat.targets){let c=n(l,.34);c<o&&(r.get(l)||0)<Math.min(3,Math.ceil(l.hp/72))&&g.world.clear(this.pos,l.pos,7)&&(o=c,a=l)}a&&(this.auto=a,this.autoK=0,g.audio.lock(1))}this.auto&&(this.autoK=Math.min(1,this.autoK+t/.65),this.autoK>=1&&this.autoCd<=0&&(this.autoSide=-(this.autoSide||1),this.launchAt(this.auto,this.autoSide),this.autoCd=.5+1.1*(1-this.mis/this.maxMis),this.auto=null,this.autoK=0))}}firePulse(){if(this.pulse<1){(!this.nag||this.nag<g.time)&&(this.nag=g.time+1,g.hud.note(`Pulse at ${Math.floor(this.pulse*100)}%`));return}this.pulse=0,this.pulseAt=g.time,this.shake=1,g.fx.wave(this.pos,460,.9,[.9,4,3.8]),g.audio.pulse(),g.slow=.35;for(let t of g.combat.m)t.on&&t.foe&&g.combat.killMissile(t,!0);for(let t of g.combat.b)t.foe&&t.p.distanceTo(this.pos)<460&&(t.life=0);g.combat.blast(this.pos,440,150,null)}get chase(){return g.settings.view==="chase"}follow(t){let e=this.cam,i=g.time,n=(g.settings.shake?1:.15)*this.shake*this.shake*.035;this.cy=ie(this.cy??this.yaw,this.yaw+(this.aimYaw-this.yaw)*.38,7.5,t),this.cp=ie(this.cp??this.pitch,this.pitch+(this.aimPitch-this.pitch)*.38,7.5,t),Yh.set(this.cp+n*Math.sin(i*47),this.cy+n*Math.sin(i*53+2),(this.roll||0)*(g.settings.roll?.42:.12)),e.quaternion.setFromEuler(Yh),this.camB=ie(this.camB||0,this.boost*5.5+Ct(this.acc.dot(this.fwd)*.012,-2.5,3)-(this.locking?3:0),4,t),this.camG=ie(this.camG??(this.grounded?1:0),this.grounded?1:0,1.4,t);let r=22.5+this.camB-this.camG*3.5,a=6.1+this.camB*.12-this.camG*1.6;We.set(0,a,r).applyQuaternion(e.quaternion);let o=1;for(let l=3;l<=8;l++){Le.copy(this.pos).addScaledVector(We,l/8+.06);let c=g.world.solid(Le);if(!c)for(let h of g.combat.blocks)h.test(Le,1.5)&&(c=!0);if(c){o=Math.max(.34,(l-1)/8);break}}this.camK=o<(this.camK??1)?o:ie(this.camK??1,o,2.5,t),e.position.copy(this.pos).addScaledVector(We,this.camK),this.lens(g.settings.fov-8+this.boost*13+this.surge*7-(this.locking?6:0),t)}lens(t,e){let i=this.cam,n=ie(i.fov,t,6,e);Math.abs(n-i.fov)>.01&&(i.fov=n,i.updateProjectionMatrix())}orbit(t){let e=this.cam;this.oa=(this.oa||.5)+t*.14;let i=this.yaw+this.oa,n=g.settings.fov;Le.set(-3.5,0,0).applyAxisAngle(Xh,i),e.position.copy(this.pos).add(De.set(Math.sin(i)*23,6.5+Math.sin(this.oa*.7)*3.5,Math.cos(i)*23)),e.lookAt(We.copy(this.pos).sub(Le)),this.lens(Math.min(n,58),1)}view(t){if(this.chase)return this.follow(t);let e=this.cam,i=g.time,n=(g.settings.shake?1:.15)*this.shake*this.shake*.05+this.boost*.0016*(g.settings.shake?1:0);Yh.set(this.pitch+n*Math.sin(i*47)+n*.6*Math.sin(i*83),this.yaw+n*Math.sin(i*53+2),(this.viewRoll||0)+n*1.3*Math.sin(i*41+4)),e.quaternion.setFromEuler(Yh),e.position.copy(this.pos),this.lens(g.settings.fov+this.boost*11+this.surge*7-(this.locking?5:0),t)}};var Qe={ink:"#0b1a22",paper:"#f3ead8",teal:"#49e0d0",coral:"#ff5a43",amber:"#ffb648",dim:"rgba(243,234,216,.34)"},of=(s,t=600)=>`${t} ${s}px "Barlow Condensed", sans-serif`,ss=new w,ol=new Ce,$m={value:new Yt};function dS(){let s=new _n({vertexColors:!0,roughness:.6,metalness:0,fog:!1});return s.onBeforeCompile=t=>{Object.assign(t.uniforms,Kt,{uRot:$m}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; varying float vGlow; varying vec3 vOP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = aGlow; vOP = position*9.0;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; varying vec3 vOP; uniform mat3 uRot;
${hn}`).replace("#include <roughnessmap_fragment>",jd(.45,.1)).replace("#include <metalnessmap_fragment>","float metalnessFactor = bare;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vColor.rgb*max(vGlow, 0.0) + envSpec(uRot*normalize(-vViewPosition), uRot*normal, mix(vec3(0.04), diffuseColor.rgb, metalnessFactor), roughnessFactor)*0.6;`)},s}var Gm=(s,t,e=1)=>new Ro(new Os(s.map(n=>new w(...n))),30,t,8),Wm=3825506,Zm=15327177,fS=9067062,qm=.42,Xm=.39;function pS(){let s=new Gt,t={smooth:!0,c:fS};s.add(me([[-.02,.027,.03],[.01,.022,.032],[.045,.02,.046,0,3],[.085,.018,.047,0,3],[.1,.011,.04,0,3]],{seg:16,steps:4}),t);for(let e=0;e<4;e++){let i=.034-e*.0225,n=[.96,1.05,1,.84][e];s.add(pi([[.006,i,.082],[.009,i,.082+.036*n],[-.016,i,.082+.05*n],[-.046,i,.082+.03*n],[-.052,i,.072]],.0125,.0098,{seg:9,rows:16}),t),s.add(W.ico1,{p:[.013,i,.09],s:[.008,.009,.012],c:7161128,smooth:!0})}return s.add(pi([[-.008,.03,.026],[-.032,.046,.05],[-.047,.045,.082],[-.05,.036,.1]],.0165,.0115,{seg:9}),t),s.add(ge([[.03,-.055],[.0375,-.045],[.037,-.012],[.03,-.004]],16),{smooth:!0,c:Zm}),s.add(W.box,{p:[.034,0,-.028],s:[.01,.022,.016],c:14263361}),s.done()}function Ym(s,t,e,i){let n=[];for(let a=0;a<=14;a++){let o=a/14,l=ue(t,e,o)*(1+.075*Math.sin(a*2.4)*(.4+Math.abs(o-.5)*1.4));n.push([o*s,l,l*.96,.003*Math.sin(a*1.7),2.1])}let r=new Gt().add(me(n,{seg:16,steps:3}),{smooth:!0,paint:(a,o,l)=>i&&l>s-.05?Zm:i&&l>s-.066?14245951:Wm});return i||r.add(W.ico2,{p:[0,0,s],s:e*1.04,c:Wm,smooth:!0}),r.done()}var ti={up:new w(0,1,0),knee:new w,end:new w,t:new w,p:new w,w:new w},Zh=class{constructor(){this.scene=new xn,this.cam=new vi(60,1,.05,40),this.sun=new gr(16777215,3),this.hemi=new pr(16777215,5592405,1),this.glow=new Hs(4841680,.5,2.4,1.5),this.glow.position.set(0,-.3,-.75),this.flash=new Hs(9437168,0,9,1.4),this.flash.position.set(0,-.8,-3.6),this.scene.add(this.sun,this.sun.target,this.hemi,this.glow,this.flash),this.rig=new Xe,this.scene.add(this.rig);let t=dS(),e=4870496,i=2040878,n=15327177,r=14245951,a=new da;a.moveTo(-1.9,-1),a.lineTo(-1.9,-.33),a.bezierCurveTo(-1.5,-.34,-1.1,-.445,-.72,-.452),a.bezierCurveTo(-.5,-.452,-.38,-.408,-.24,-.402),a.lineTo(.24,-.402),a.bezierCurveTo(.38,-.408,.5,-.452,.72,-.452),a.bezierCurveTo(1.1,-.445,1.5,-.34,1.9,-.33),a.lineTo(1.9,-1);let o=new wo(a,{depth:.14,bevelEnabled:!0,bevelSize:.014,bevelThickness:.03,bevelSegments:2,curveSegments:14}),l=new Gt;l.add(o,{p:[0,0,-1.42],c:e,smooth:!0}),l.add(W.box,{p:[0,-.553,-1.235],r:[-.28,0,0],s:[.44,.262,.07],c:i}),l.pair(W.box,{p:[.47,-.563,-1.2],r:[-.28,-.22,0],s:[.385,.236,.07],c:i}),l.pair(W.box,{p:[.86,-.565,-1.13],r:[-.3,-.45,0],s:[.26,.2,.05],c:i});for(let C=0;C<5;C++)l.pair(W.cyl12,{p:[.8+C%3*.055,-.54-Math.floor(C/3)*.055,-1.125+C%3*.027],r:[1.2,0,0],s:[.0125,.02,.0125],c:[n,r,4841680,16758344,n][C],g:C===2||C===3?1.2:0});l.pair(W.box,{p:[.255,-.418,-1.262],s:[.01,.024,.02],c:r}),this.rig.add(new mt(l.done(),t));let c=(C,I,O,N,B,k,Y)=>{let z=document.createElement("canvas");z.width=C,z.height=I;let j=new ca(z);j.colorSpace=zi,j.anisotropy=4;let X=new mt(new Un(Y,Y*I/C),new vn({map:j,fog:!1,color:new lt(1.5,1.5,1.5)}));return X.position.set(O,N,B),X.rotation.set(-.28,k,0,"YXZ"),this.rig.add(X),{c:z.getContext("2d"),t:j,W:C,H:I}};this.mid=c(420,240,0,-.541,-1.192,0,.402),this.left=c(360,210,-.462,-.551,-1.158,.22,.334),this.rightS=c(360,210,.462,-.551,-1.158,-.22,.334),this.frame=new Xe,this.rig.add(this.frame);let h=new Gt,d=Gm([[1.34,-.5,-1.15],[1.24,-.1,-1.26],[1.03,.36,-1.22],[.66,.76,-.98],[0,.93,-.82]],.036),u=Gm([[1.3,-.5,-1.12],[1.2,-.1,-1.22],[.995,.35,-1.185],[.635,.735,-.95],[0,.9,-.79]],.014);h.pair(d,{c:e,smooth:!0}),h.pair(u,{c:n,smooth:!0});for(let C=0;C<4;C++){let I=[[1.235,-.1,-1.215],[1.15,.13,-1.22],[1.005,.36,-1.18],[.83,.57,-1.08]][C];h.pair(W.cyl6,{p:I,r:[Math.PI/2,0,0],s:[.011,.05,.011],c:9410470})}this.frame.add(new mt(h.done(),t));let f=new Gt;f.add(W.cyl12,{p:[0,-1.62,-5.2],r:[-Math.PI/2-.06,0,0],s:[1,6.4,1],c:n,smooth:!0,f:C=>{let I=ue(.84,.13,C.y+.5);C.x*=I*1.15,C.z*=I*.62}}),f.add(W.box,{p:[0,-1.24,-4.7],r:[-.1,0,0],s:[.09,.05,4.6],c:r}),f.pair(W.box,{p:[.47,-1.44,-4.6],r:[.02,.14,-.5],s:[.1,.03,2],c:r}),f.add(W.cyl6,{p:[0,-1.63,-8.9],r:[Math.PI/2,0,0],s:[.025,1.3,.025],c:9410470}),this.rig.add(this.nose=new mt(f.done(),t));let m=new Gt;m.add(W.box,{p:[0,-.02,1.1],s:[.3,.26,2],c:e}),m.add(W.cyl12,{p:[0,0,-.9],r:[Math.PI/2,0,0],s:[.085,2.4,.085],c:i});for(let C=0;C<4;C++)m.add(W.cyl12,{p:[0,0,-.2-C*.3],r:[Math.PI/2,0,0],s:[.125,.09,.125],c:C===3?r:7173509});m.add(W.cyl12,{p:[0,0,-2.1],r:[Math.PI/2,0,0],s:[.12,.34,.12],c:7173509});let y=m.done();this.guns=[-1,1].map(C=>{let I=new mt(y,t);return I.position.set(C*2.15,-1.22,-3.9),I.rotation.y=C*.035,this.rig.add(I),I});let p=new Un(1,1),x=()=>new se({transparent:!0,depthWrite:!1,blending:bi,uniforms:{k:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float k; void main(){ float r=length(u), a=atan(u.y,u.x); float f=max(0.,1.-r*(1.15+.55*sin(a*5.+k*40.))); gl_FragColor=vec4(vec3(1.5,4.2,3.7)*f*f*k,1.);}"});this.muz=this.guns.map(C=>{let I=new mt(p,x());return I.scale.setScalar(1),I.position.set(0,0,-2.5),C.add(I),I});let _=new Gt;_.pair(me([[-.8,.07,.03,0,4],[-.74,.095,.05,0,4],[-.25,.1,.05,0,4]],{seg:16,steps:2}),{p:[.5,-.45,0],c:e,smooth:!0}),_.pair(W.box,{p:[.5,-.402,-.64],s:[.12,.006,.26],c:i}),this.console=new mt(_.done(),t);let S=new Gt().add(ge([[.03,0],[.034,.012],[.014,.03],[.012,.06]],14),{r:[-Math.PI/2,0,0],c:i,smooth:!0}).add(me([[.05,.015,.018],[.08,.02,.024],[.14,.017,.022],[.172,.022,.026],[.19,.016,.02]],{seg:14,steps:3}),{r:[-Math.PI/2,0,0],c:2764600,smooth:!0}).add(W.cyl12,{p:[-.006,.193,.004],s:[.007,.01,.007],c:16734787,g:.8}).add(W.box,{p:[0,.155,-.026],r:[.25,0,0],s:[.01,.026,.01],c:r}).done(),M=new Gt().add(W.box,{p:[0,.055,0],s:[.014,.12,.03],c:7173509}).add(me([[-.036,.016,.02],[0,.021,.026],[.036,.016,.02]],{seg:12}),{p:[0,.128,0],r:[Math.PI/2,0,0],c:2764600,smooth:!0}).add(W.box,{p:[0,.172,0],s:[.024,.01,.03],c:r}).done(),R=new Gt().add(W.cyl12,{p:[0,.012,0],s:[.024,.03,.024],c:i}).add(W.cyl12,{p:[0,.032,0],s:[.017,.018,.017],c:4841680,g:.9}).done();this.pit=new Xe,this.rig.add(this.pit),this.stick=new mt(S,t),this.lever=new mt(M,t),this.button=new mt(R,t),this.stick.position.set(.5,-.4,-.68),this.button.position.set(-.43,-.402,-.76),this.pit.add(this.console,this.stick,this.lever,this.button);let E=pS(),v=Ym(qm,.07,.055,!1),b=Ym(Xm,.056,.038,!0);this.arms=[1,-1].map(C=>{let I={s:C,root:new w(C*.34,-.47,.03),up:new mt(v,t),fore:new mt(b,t),hand:new mt(E,t),t:new w(C*.44,-.3,-.56)};return I.hand.scale.x=-C,this.pit.add(I.up,I.fore,I.hand),I}),this.press=0,this.thr=0;let L=new Gt;L.add(W.cyl6,{p:[0,-.075,0],s:[.0022,.15,.0022],c:14245951}),L.add(W.ico2,{p:[0,-.175,0],s:[.019,.022,.036],c:14263361,smooth:!0}),L.pair(W.box,{p:[.013,-.163,.044],r:[0,-.5,0],s:[.026,.005,.014],c:14263361}),L.add(W.cone6,{p:[0,-.17,.034],r:[Math.PI/2,0,0],s:[.012,.03,.012],c:14263361}),this.charm=new mt(L.done(),t),this.charm.position.set(.6,.66,-1.06),this.charm.scale.setScalar(.8),this.rig.add(this.charm),this.ch={x:0,z:0,vx:0,vz:0},this.glass=new mt(new Un(2,2),new se({transparent:!0,depthWrite:!1,depthTest:!1,blending:Kn,blendSrc:Bn,blendDst:kn,uniforms:{...Kt,tCrack:{value:this.cracks()},uCrack:{value:0},uMist:{value:0},uSun:{value:new w},uA:{value:1.7}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vUv; uniform sampler2D uNoise, tCrack; uniform float uCrack, uMist, uA; uniform vec3 uSun, uSunCol, uHaze, uHorizon;
void main(){ vec2 p=(vUv-.5)*vec2(uA,1.); float s=max(0.,uSun.z); float dS=length(p-uSun.xy);
float sm=texture2D(uNoise,p*vec2(.5,1.4)+.2).b*texture2D(uNoise,p*1.9).r; vec3 c=uSunCol*(sm*.5*exp(-dS*2.6)+.05*exp(-dS*1.2))*s;
float arc=smoothstep(.012,0.,abs(length(p-vec2(-.35,-1.25))-1.62))*.05+smoothstep(.05,0.,abs(length(p-vec2(-.3,-1.25))-1.72))*.025; c+=uHorizon*arc;
float m=uMist*(.35+.5*texture2D(uNoise,p*.5+.1).g); c=mix(c,uHaze*.8,m);
float k=texture2D(tCrack,vUv).r*smoothstep(1.-uCrack,1.-uCrack+.35,texture2D(tCrack,vUv).g); c+=k*(uHorizon*.7+.12); float a=max(m,k*.55); gl_FragColor=vec4(c,a); }`})),this.glass.frustumCulled=!1,this.glass.renderOrder=-5,this.scene.add(this.glass),this.t=0,this.sway=new w}cracks(){let t=document.createElement("canvas");t.width=1024,t.height=576;let e=t.getContext("2d"),i=Te(12);e.fillStyle="#000",e.fillRect(0,0,1024,576),e.globalCompositeOperation="lighter",[[170,150,1],[880,210,.72],[300,470,.5],[760,60,.3]].forEach(([r,a,o])=>{let l=(h,d)=>{e.strokeStyle=`rgba(255,${Math.round(o*255)},0,${d})`,e.lineWidth=h},c=Array.from({length:11},(h,d)=>{let u=d/11*ot+i()*.4,f=r,m=a,y=[[r,a]];for(let p=0;p<7;p++){let x=12+i()*26;f+=Math.cos(u+(i()-.5)*.7)*x,m+=Math.sin(u+(i()-.5)*.7)*x,y.push([f,m])}return y});for(let h of c)l(1.6,.9),e.beginPath(),h.forEach((d,u)=>u?e.lineTo(...d):e.moveTo(...d)),e.stroke();for(let h of[1,2,4])l(1,.6),e.beginPath(),c.forEach((d,u)=>{if(i()<.75){let f=c[(u+1)%11];e.moveTo(...d[h]),e.lineTo(...f[h])}}),e.stroke()});let n=new ca(t);return n.generateMipmaps=!0,n}resize(t){this.cam.aspect=t,this.cam.updateProjectionMatrix(),this.frame.scale.x=Ct(t/1.72,.72,1.5),this.pit.position.x=0,this.wide=Ct(t/1.72,.7,1.15),this.glass.material.uniforms.uA.value=t}update(t,e,i,n){ol.copy(e.cam.quaternion).invert(),this.sun.position.copy(i.lightDir).applyQuaternion(ol).multiplyScalar(5),this.sun.color.copy(i.sun.color),this.sun.intensity=i.sun.intensity*.9,this.hemi.color.copy(i.hemi.color),this.hemi.groundColor.copy(i.hemi.groundColor).multiplyScalar(.5),this.hemi.intensity=i.hemi.intensity*.85,this.hemi.position.set(0,1,0).applyQuaternion(ol),this.glow.intensity=.25+Kt.uNight.value*.7;let r=this.glass.material.uniforms;ss.copy(Kt.uSunDir.value).applyQuaternion(ol);let a=.5/Math.tan(e.cam.fov*Math.PI/360);r.uSun.value.set(ss.x/Math.max(.05,-ss.z)*a,ss.y/Math.max(.05,-ss.z)*a,$e(-ss.z*1.6)*(1-Kt.uNight.value)),r.uMist.value=ie(r.uMist.value,n*.5,2,t),r.uCrack.value=ie(r.uCrack.value,e.alive?$e(1.05-e.hull/e.maxHull*1.3):1,4,t),this.sway.x=ie(this.sway.x,Ct(e.yawV*.016,-.03,.03),7,t),this.sway.y=ie(this.sway.y,Ct(e.pitchV*-.014,-.022,.022),7,t),this.sway.z=ie(this.sway.z,e.boost*.03+e.shake*.01,5,t);let o=g.time,l=e.shake*e.shake*.006*(g.settings.shake?1:.1);this.rig.position.set(this.sway.x+Math.sin(o*61)*l,this.sway.y+Math.sin(o*1.3)*.0016+Math.sin(o*73)*l,this.sway.z),this.rig.rotation.set(-this.sway.y*.5,this.sway.x*.5,this.sway.x*.6);let c=0;this.guns.forEach((m,y)=>{let p=e.recoil[y];m.position.z=-3.9+p*.32;let x=this.muz[y].material.uniforms.k;x.value=p>.55?p:0,c=Math.max(c,x.value),p>.9&&(this.muz[y].rotation.z=Math.random()*6)}),this.flash.intensity=c*5,$m.value.setFromMatrix4(e.cam.matrixWorld),this.thr=ie(this.thr,e.throttle*.8+e.boost*.3,9,t),this.press=ie(this.press,g.time-e.pulseAt<.32?1:0,15,t),this.stick.rotation.set(Ct(e.pitchV*.16,-.3,.3),0,Ct(e.yawV*.15+(e.rollT>0?-e.rollDir*.3:0),-.34,.34)),this.stick.rotation.order="ZXY",this.lever.position.set(-.5,-.4,-.6-this.thr*.11),this.lever.rotation.x=-.25+this.thr*-.3,this.button.position.y=-.402-this.press*.008;for(let m of this.arms){let y=m.s>0,p=y?this.stick:this.lever;ti.t.set(m.s*.032,y?.128:.126,.078).applyEuler(p.rotation).add(p.position),m.hand.rotation.set(0,Math.PI,0);let x=m.hand,_=p.rotation,S=_.x,M=_.z;if(!y){let R=this.press;ti.p.copy(this.button.position).add(ss.set(-.012,.075-.03*R,.13)),ti.t.lerp(ti.p,R),ti.t.y+=Math.sin(R*Math.PI)*.05,S=ue(S,-.35,R)}ti.p.set(m.s,-.45,.2),Fr(m.root,ti.t,ti.p,qm,Xm,ti.knee,ti.end),La(m.up,m.root,ti.knee,ti.up),La(m.fore,ti.knee,ti.end,ti.up),x.position.copy(ti.end),ti.w.subVectors(ti.end,ti.knee).normalize(),x.rotation.set(Math.asin(Ct(ti.w.y,-1,1))*-.25-S,Math.PI+Math.atan2(ti.w.x,-ti.w.z)*-.35,-M,"YXZ")}this.pit.scale.x=this.wide;let h=this.ch;ss.copy(e.acc).applyQuaternion(ol);let d=Ct(-ss.x*.03-e.yawV*3.2-(e.viewRoll||0)*9,-14,14),u=Ct(-ss.z*.02,-12,12),f=Math.min(t,.033);h.vx+=(d-h.x*46-h.vx*1.5)*f,h.vz+=(u-h.z*46-h.vz*1.5)*f,h.x=Ct(h.x+h.vx*f,-.9,.9),h.z=Ct(h.z+h.vz*f,-.9,.9),this.charm.rotation.set(h.z,Math.sin(o*.5)*.7,h.x,"ZXY"),(this.t-=t)<0&&(this.t=1/20,this.drawRadar(e),this.drawShip(e),this.drawArms(e))}base(t){let e=t.c;return e.fillStyle="#071218",e.fillRect(0,0,t.W,t.H),e.lineWidth=2,e.textBaseline="alphabetic",e}drawRadar(t){let e=this.mid,i=this.base(e),n=e.W/2,r=e.H*.57,a=168,o=.46,l=1900;i.strokeStyle="rgba(73,224,208,.3)";for(let f of[1,.66,.33])i.beginPath(),i.ellipse(n,r,a*f,a*o*f,0,0,ot),i.stroke();i.fillStyle="rgba(73,224,208,.1)",i.beginPath(),i.moveTo(n,r),i.ellipse(n,r,a,a*o,0,-Math.PI/2-.62,-Math.PI/2+.62),i.fill(),i.fillStyle=Qe.paper,i.beginPath(),i.moveTo(n,r-9),i.lineTo(n+7,r+6),i.lineTo(n-7,r+6),i.fill();let c=Math.sin(t.yaw),h=Math.cos(t.yaw),d=(f,m,y,p)=>{let x=f.x-t.pos.x,_=f.z-t.pos.z,S=(x*h-_*c)/l,M=(x*c+_*h)/l,R=Math.hypot(S,M);if(R>1){if(!p)return;S/=R,M/=R}let E=Ct((f.y-t.pos.y)/900,-1,1)*62,v=n+S*a,b=r+M*a*o;i.strokeStyle=i.fillStyle=m,i.globalAlpha=.5,i.beginPath(),i.moveTo(v,b),i.lineTo(v,b-E),i.stroke(),i.globalAlpha=1,i.fillRect(v-y/2,b-E-y/2,y,y)};for(let f of g.world.docks)d(f.pos,Qe.teal,9);for(let f of g.combat.targets)f.alive&&d(f.pos,f.isMissile?"#fff":f.objective?Qe.amber:Qe.coral,f.isMissile?5:f.max>300?12:8);let u=g.missions.goal;u?.pos&&d(u.pos,Qe.amber,10,!0),i.font=of(30,500),i.textAlign="left",i.fillStyle=Qe.paper,i.fillText(`${Math.round(t.pos.y+620)} m`,12,32),i.textAlign="right",i.fillText(g.atm.clock,e.W-12,32),e.t.needsUpdate=!0}bar(t,e,i,n,r,a,o,l,c){t.font=of(31,500),t.textAlign="left",t.fillStyle=Qe.paper,t.fillText(l,e,i-7),t.textAlign="right",t.fillStyle=o,t.fillText(c,e+n,i-7),t.fillStyle="rgba(243,234,216,.12)",t.fillRect(e,i,n,r),t.fillStyle=o,t.fillRect(e,i,n*$e(a),r),t.fillStyle="#071218";for(let h=1;h<10;h++)t.fillRect(e+n*h/10-1,i,2,r)}drawShip(t){let e=this.left,i=this.base(e),n=t.hull/t.maxHull<.35&&Math.sin(g.time*9)>0;this.bar(i,20,45,320,15,t.shield/t.maxShield,t.shield>0?Qe.teal:Qe.coral,"Shield",Math.ceil(t.shield)),this.bar(i,20,111,320,15,t.hull/t.maxHull,n?"#fff":t.hull/t.maxHull<.35?Qe.coral:Qe.paper,"Hull",Math.ceil(t.hull)),this.bar(i,20,177,320,15,t.energy/t.maxEnergy,t.spent?Qe.coral:Qe.amber,"Boost",t.spent?"Recharging":Math.ceil(t.energy)),e.t.needsUpdate=!0}drawArms(t){let e=this.rightS,i=this.base(e);this.bar(i,20,45,320,15,t.heat/100,t.hot>0||t.heat>75?Qe.coral:Qe.amber,"Gun heat",t.hot>0?"Cooling":Math.round(t.heat)+"%"),this.bar(i,20,177,320,15,t.pulse,t.pulse>=1&&Math.sin(g.time*7)>0?"#fff":Qe.teal,"Pulse",t.pulse>=1?"Ready":Math.floor(t.pulse*100)+"%"),i.font=of(31,500),i.textAlign="left",i.fillStyle=Qe.paper,i.fillText(g.settings.autoMis?"Missiles, auto":"Missiles",20,104),i.textAlign="right",i.fillStyle=t.mis?Qe.teal:Qe.coral,i.fillText(t.mis,340,104);let n=320/t.maxMis;for(let r=0;r<t.maxMis;r++){let a=20+r*n,o=r<t.mis;i.fillStyle=o?Qe.paper:"rgba(243,234,216,.14)",i.beginPath(),i.moveTo(a+2,127),i.lineTo(a+2,111),i.lineTo(a+n*.62,111),i.lineTo(a+n-3,119),i.lineTo(a+n*.62,127),i.fill(),!o&&r===t.mis&&(i.fillStyle=Qe.teal,i.fillRect(a+2,128,(n-5)*(t.misT/t.misReload),3))}e.t.needsUpdate=!0}};var Ba=15656141,lf=14471090,Bi=14245951,Es=3883600,Jh=1843241,Hn=9410470,mS=4841680,Or=[3.1,-.62,-6.6];function gS(){let s=new Gt,t=Te(21),e=Fi([Ba,Ba,lf],{size:1.25,seed:4,vary:.07,rule:(h,d,u)=>{if(u<-8.3||d>.35&&Math.abs(h)<.24&&u>-7||u>-6.2&&u<-5.7)return Bi;if(d<-.62)return Es}}),i=me([[-9.8,.05,.05,-.34],[-8.6,.34,.26,-.3],[-6.4,.74,.55,-.16,2.4],[-3.6,1.08,.92,0,2.6],[-.4,1.34,1.16,.08,2.9],[2.8,1.4,1.1,.12,3],[5.6,1.08,.84,.16,2.8],[7.6,.56,.46,.22,2.4]],{seg:26,steps:5});s.add(i,{smooth:!0,paint:e}),Ki(s,i,t,{n:20,u:[.5,.92],v:[.08,.42],size:.3,cols:[Es,lf,Hn]});let n=me([[-5.9,.05,.04,.34],[-5,.48,.42,.45],[-3.4,.74,.86,.62],[-1.7,.72,.9,.7],[.2,.5,.55,.85],[1.5,.16,.14,1]],{seg:20,steps:5});s.add(n,{smooth:!0,c:862003,g:-1});for(let h of[-4.5,-2.6,-.7]){let d=n.userData.at((h+5.9)/7.4,.25);s.add(new yn(1,.05,5,20,Math.PI),{p:[0,.55,h],s:[.74-Math.abs(h+2.6)*.09,Math.max(.4,d[1]-.52),1],c:Bi,smooth:!0})}s.add(me([[.3,.3,.3,1],[2.5,.4,.5,1.1,3],[5.4,.3,.34,.95],[7,.1,.1,.7]],{seg:12}),{smooth:!0,paint:(h,d,u)=>u>2&&u<2.6?Es:Bi});let r=me([[-3.1,.82,.8,0,2.8],[-1.8,.98,.96,0,2.8],[1.5,1.05,1.02,0,2.6],[4.8,.98,.98,0,2.2],[6.9,.8,.8,0,2]],{seg:20,steps:4,capA:!1});s.pair(r,{p:[2.15,-.12,0],smooth:!0,paint:Fi([lf,Ba],{size:1.4,seed:9,vary:.08,rule:(h,d,u)=>u>5.6?Hn:u>4.2&&u<4.8||u<-2.6?Bi:void 0})}),s.pair(ge([[.02,-1.6],[.5,-1.65],[.74,-2],[.8,-3.08]],20),{p:[2.15,-.12,0],c:Jh,smooth:!0}),s.pair(ge([[.02,-3],[.2,-2.5],[.3,-1.9]],12),{p:[2.15,-.12,0],c:Hn,smooth:!0});for(let h=0;h<9;h++)s.pair(W.box,{p:[2.15+Math.cos(h/9*ot)*.45,-.12+Math.sin(h/9*ot)*.45,-2],r:[0,0,h/9*ot],s:[.62,.05,.24],c:Hn});s.pair(ge([[.8,6.8],[.94,7.3],[.86,8.25],[.74,8.2],[.6,7.2],[.5,7]],20),{p:[2.15,-.12,0],c:Es,smooth:!0});for(let h=0;h<12;h++)s.pair(W.box,{p:[2.15+Math.cos(h/12*ot)*.93,-.12+Math.sin(h/12*ot)*.93,7.75],r:[0,0,h/12*ot],s:[.09,.3,1],c:Jh});s.pair(W.cyl20,{p:[2.15,-.12,7.15],r:[Math.PI/2,0,0],s:[.6,.1,.6],c:mS,g:3});let a=Sn([[2.6,-.15,1.3,6.6,.1],[4.4,.05,2.1,4.7,.09],[6.6,.28,3.3,3.1,.08],[8.3,.3,4.4,2.1,.08],[9.1,-.35,5.2,1.3,.08]],{m:8,steps:4});s.pair(a,{smooth:!0,paint:(h,d,u)=>h>8.25||h>6.3&&h<6.9?Bi:h>3.1&&h<3.3?Es:d<ue(-.15,.3,$e((h-2.6)/5))-.02?12170926:Ba}),s.add(W.ico0,{p:[9.15,-.3,4.7],s:.16,c:5308314,g:4}),s.add(W.ico0,{p:[-9.15,-.3,4.7],s:.16,c:16730682,g:4}),s.pair(Sn([[.75,-.1,-5,1.8,.1],[1.9,.06,-4.6,1.1,.09],[2.7,.12,-4.2,.6,.09]]),{smooth:!0,c:Bi}),s.pair(Sn([[2.3,.6,5.2,3.5,.09],[2.75,1.9,6.2,2.4,.08],[3.25,3.2,7.3,1.3,.08]]),{smooth:!0,paint:(h,d)=>d>2.5?Bi:d>1.3&&d<1.55?Es:Ba}),s.pair(Sn([[1.9,-.9,5,2.4,.09],[2.35,-1.8,5.9,1.1,.08]]),{smooth:!0,c:Es});let[o,l,c]=Or;s.pair(me([[-2.4,.2,.2],[-1.6,.36,.34,0,3],[1.8,.38,.36,0,3],[3,.14,.14]],{seg:12}),{p:[o,l,0],smooth:!0,c:Es}),s.pair(ge([[.1,-6],[.1,c],[.21,c],[.21,-5.8],[.13,-5.7],[.13,-5.2],[.19,-5.1],[.19,-4.7],[.13,-4.6],[.13,-2],[.02,-2]],12),{p:[o,l,0],smooth:!0,paint:(h,d,u)=>u<-5.75?Bi:Jh}),s.pair(pi([[o-.3,l+.2,1],[o-.7,l+.1,1.6],[2.4,-1,2.2]],.1,.1,{seg:6}),{c:Hn,smooth:!0}),s.pair(me([[-1.4,.3,.26,0,3],[-.8,.5,.36,0,4],[2.2,.5,.36,0,4],[3,.26,.2]],{seg:14}),{p:[1.05,-1.3,0],smooth:!0,c:Es});for(let h of[.82,1.28])s.pair(W.cyl12,{p:[h,-1.3,-1.36],r:[Math.PI/2,0,0],s:[.15,.3,.15],c:Bi});return s.add(pi([[0,-.3,-9.6],[0,-.33,-11.2]],.035,.015,{seg:5,rows:3}),{c:Hn}),s.add(W.ico0,{p:[0,1.66,2.6],s:.13,c:16777215,g:2.5}),s.done()}var ka=.46,uf=1.5,df=1.35,xS=[{hip:[0,-.5,-4.6],foot:[0,-3.25,-5.3]},{hip:[1.5,-.95,2.1],foot:[2.7,-3.25,2.9]},{hip:[-1.5,-.95,2.1],foot:[-2.7,-3.25,2.9]}].map(s=>({hip:new w(...s.hip),foot:new w(...s.foot)}));function vS(){let s=new Gt().add(me([[-.1,.17,.17],[.3,.2,.24,0,4],[1.1,.15,.17,0,4],[uf,.17,.17]],{seg:10,steps:2}),{c:Ba,smooth:!0}).add(W.cyl12,{p:[0,0,uf],r:[0,0,Math.PI/2],s:[.2,.5,.2],c:Hn,smooth:!0}).add(W.cyl6,{p:[0,.24,.75],r:[Math.PI/2,0,0],s:[.06,1.1,.06],c:Hn}).done(),t=new Gt().add(ge([[.14,0],[.14,.7],[.085,.72],[.085,df]],10),{c:Hn,smooth:!0}).add(W.box,{p:[0,.15,.3],s:[.1,.16,.5],c:Bi}).add(W.cyl12,{p:[0,0,df],r:[0,0,Math.PI/2],s:[.1,.7,.1],c:Hn}).done(),e=new Gt;for(let i of[-.24,.24])e.add(ge([[.2,-.1],[ka*.86,-.12],[ka,-.06],[ka,.06],[ka*.86,.12],[.2,.1]],18),{p:[i,0,0],r:[0,Math.PI/2,0],c:2369067,smooth:!0,g:0}),e.add(W.cyl6,{p:[i,0,0],r:[0,0,Math.PI/2],s:[.19,.26,.19],c:Hn});return[s,t,e.done()]}var yS=()=>new se({uniforms:{uP:{value:0},uB:{value:0},uTime:Kt.uTime,uNoise:Kt.uNoise},transparent:!0,depthWrite:!1,blending:bi,side:Pe,vertexShader:"varying vec3 vO, vN, vP; void main(){ vO = position; vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalMatrix*normal; vP = mv.xyz; gl_Position = projectionMatrix*mv; }",fragmentShader:`varying vec3 vO, vN, vP; uniform float uP, uB, uTime; uniform sampler2D uNoise;
void main(){ float k = vO.z; float f = abs(dot(normalize(vN), normalize(-vP))); float n = texture2D(uNoise, vec2(atan(vO.y,vO.x)*0.16, k*0.5 - uTime*2.6)).r;
float d = 0.72 + 0.5*pow(0.5+0.5*cos(k*(26.0-8.0*uB)), 3.0)*(1.0-k); float a = pow(1.0-k, 1.5)*pow(f, 1.3)*(0.5+n)*d*uP;
vec3 c = mix(vec3(0.5,3.4,3.3), vec3(3.4,5.2,6.0), pow(f,3.0)*(1.0-k)); gl_FragColor = vec4(c*a, 1.0); }`}),Qs=new w,dn=new w,_S=new Ce,cf=new w,hf=new w,MS=new w(0,.1,1),Km=new w(0,1,0),Kh=new Mi(0,0,0,"YXZ"),jh=class{constructor(t){this.g=new Xe,this.g.visible=!1,t.add(this.g),this.mat=li({coat:.8}),this.flash=this.mat.userData.flash,this.hull=new mt(gS(),this.mat),this.hull.castShadow=!0,this.hull.receiveShadow=!0,this.g.add(this.hull);let e=new Gt().add(Sn([[0,0,.55,1.1,.1],[3.3,.22,.45,.8,.1]]),{smooth:!0,c:Bi}).done(),i=new Gt().add(W.box,{p:[0,0,.8],s:[.9,.08,1.6],c:Bi}).add(W.box,{p:[0,-.06,.8],s:[.7,.06,1.3],c:Jh}).done();this.ail=[1,-1].map(c=>{let h=new mt(e,this.mat),d=new Xe;return d.position.set(c*4.5,.07,4.02),d.scale.x=c,d.rotation.y=-.25*c,h.castShadow=!0,d.add(h),this.g.add(d),h}),this.brk=[1,-1].map(c=>{let h=new mt(i,this.mat);return h.position.set(c*2.15,.92,1.6),this.g.add(h),h});let[n,r,a]=vS();this.legs=xS.map(c=>{let h=[n,r,a].map(d=>{let u=new mt(d,this.mat);return u.castShadow=!0,u.visible=!1,this.g.add(u),u});return{...c,m:h,k:0}}),this.spin=0,g.movers.add(this.hull,...this.ail,...this.brk,...this.legs.flatMap(c=>c.m));let o=new $i(1,1,20,8,!0).rotateX(Math.PI/2).translate(0,0,.5);this.fl=[1,-1].map(c=>{let h=new mt(o,yS());return h.position.set(c*2.15,-.12,7.5),h.renderOrder=4,this.g.add(h),h});let l=new Un(1,1);this.muz=[-1,1].map(c=>{let h=new mt(l,new se({transparent:!0,depthWrite:!1,blending:bi,uniforms:{k:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv*2.-1.; vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.); p.xy+=position.xy*3.4; gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u; uniform float k; void main(){ float r=length(u), a=atan(u.y,u.x); float f=max(0.,1.-r*(1.2+.5*sin(a*5.+k*40.))); gl_FragColor=vec4(vec3(1.8,5.,4.6)*f*f*k,1.); }"}));return h.position.set(c*Or[0],Or[1],Or[2]-.3),h.renderOrder=4,this.g.add(h),h}),this.shell=new mt(new Di(1,30,20),new se({uniforms:{k:{value:0},uTime:Kt.uTime,uNoise:Kt.uNoise},transparent:!0,depthWrite:!1,blending:bi,vertexShader:"varying vec3 vN, vP, vO; void main(){ vO=position; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vP=mv.xyz; gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec3 vN, vP, vO; uniform float k, uTime; uniform sampler2D uNoise; void main(){ float f=pow(1.-abs(dot(normalize(vN),normalize(vP))),2.2); float n=texture2D(uNoise, vO.xy*.5+vO.z*.3+uTime*.15).b; gl_FragColor=vec4(vec3(.35,1.9,2.)*(f*.9+n*n*.5)*k,1.); }"})),this.shell.scale.set(10.6,5,11.6),this.shell.visible=!1,this.g.add(this.shell),this.roll=0,this.tilt=0,this.ribs=null,this.smokeT=0}show(t){this.g.visible!==t&&(this.g.visible=t,!t&&this.ribs&&(this.ribs.forEach(e=>g.fx.rib.free(e)),this.ribs=null))}muzzle(t,e){return e.set(t*Or[0],Or[1],Or[2]).applyQuaternion(this.g.quaternion).add(this.g.position)}pose(t,e,i,n,r=.5){this.g.position.copy(t),Kh.set(i,e,n),this.g.quaternion.setFromEuler(Kh),this.power(r,0),this.shell.visible=!1,this.ail.forEach(a=>a.rotation.x=0),this.brk.forEach(a=>a.rotation.x=0),this.muz.forEach(a=>a.material.uniforms.k.value=0),this.g.updateMatrixWorld()}stand(t,e,i,n){this.spin+=n*t/ka;for(let r of this.legs){let a=e>.02;if(r.m.forEach(o=>o.visible=a),!!a){Qs.copy(r.foot),i!==null&&(dn.copy(Qs).applyQuaternion(this.g.quaternion).add(this.g.position),dn.y=Math.max(dn.y,i+ka),Qs.copy(dn).sub(this.g.position).applyQuaternion(_S.copy(this.g.quaternion).invert())),dn.copy(r.hip),dn.y+=.2,dn.z+=2.1,Qs.lerpVectors(dn,Qs,e),Fr(r.hip,Qs,MS,uf,df,cf,hf),La(r.m[0],r.hip,cf,Km),La(r.m[1],cf,hf,Km),r.m[2].position.copy(hf),r.m[2].rotation.x=-this.spin;for(let o of r.m)o.scale.setScalar(Math.min(1,e*3))}}}power(t,e){let i=Kt.uTime.value;this.fl.forEach((n,r)=>{let a=1+.06*Math.sin(i*57+r*2);n.scale.set(.66+e*.16,.66+e*.16,(1.6+t*4+e*7)*a),n.material.uniforms.uP.value=.35+t*.65+e*.7,n.material.uniforms.uB.value=e})}update(t,e){this.roll=ie(this.roll,Ct(e.yawV*.62-e.strafe*.42,-1.15,1.15),6,t),this.tilt=ie(this.tilt,Ct(e.pitchV*.16,-.3,.3),6,t);let i=g.settings.shake?e.shake*e.shake*.05:0,n=g.time;this.g.position.copy(e.pos),this.g.position.y+=e.grounded?-e.sink:Math.sin(n*1.4)*.12,Kh.set(e.pitch+this.tilt+i*Math.sin(n*51),e.yaw+e.yawV*.07,this.roll+e.spin+i*Math.sin(n*43)),this.g.quaternion.setFromEuler(Kh),this.g.updateMatrixWorld();let r=Ct(e.vel.length()/(e.cruise||150),0,1.2);if(this.power(r,e.boost),this.stand(t,e.gear,e.grounded?e.deckY:null,e.grounded?e.vel.length():0),this.ail[0].rotation.x=Ct(-this.roll*.3+e.pitchV*.25+e.yawV*.3,-.5,.5),this.ail[1].rotation.x=Ct(this.roll*.3+e.pitchV*.25-e.yawV*.3,-.5,.5),this.open=ie(this.open||0,e.braking?1:0,8,t),this.brk.forEach(o=>o.rotation.x=-this.open*.95),this.muz.forEach((o,l)=>{let c=e.recoil[l];o.material.uniforms.k.value=c>.5?c:0}),this.shell.visible=e.shieldFx>.02,this.shell.material.uniforms.k.value=e.shieldFx,this.flash.value=e.hurtFx*.9,!this.ribs&&this.g.visible){this.ribs=[1,-1].map(()=>g.fx.rib.take(12578802,.16));for(let o of this.ribs)o&&(o.near=!0,o.gain=0)}this.ribs?.forEach((o,l)=>{o&&(dn.set(l?-9.1:9.1,-.35,5.8).applyQuaternion(this.g.quaternion).add(this.g.position),g.fx.rib.push(o,dn,t),o.gain=ie(o.gain,Ct(Math.abs(e.yawV)*.35+Math.abs(e.pitchV)*.35+e.boost*.6+(e.rollT>0?.7:0)-.18,0,.5),6,t))});let a=1-e.hull/e.maxHull;a>.5&&Math.random()<t*26*a&&(dn.set(it(-1.5,1.5),.6,4).applyQuaternion(this.g.quaternion).add(this.g.position),g.fx.puff(dn,Qs.copy(e.vel).multiplyScalar(.55),.9,.9,.16,.45),a>.75&&g.fx.glow(dn,Qs.copy(e.vel).multiplyScalar(.9),1.2,.12,[5,1.6,.5]))}};var Br="rgba(6,20,28,.62)",Ze="#fbf4e4",Ts="#5cf0e0",En="#ff6a52",tr="#ffbe55",za=new w,ff=s=>s<1e3?`${Math.round(s/10)*10} m`:`${(s/1e3).toFixed(1)} km`,Qh=class{constructor(t){this.cv=t,this.c=t.getContext("2d"),this.notes=[],this.hits=[],this.kills=[],this.radio=null,this.hm=0,this.gainV=0,this.gainT=0,this.shown=0,this.tip=null,this.placeT=0,this.boxes=new Map}resize(t,e){let i=Math.min(window.devicePixelRatio||1,1.5);this.W=t,this.H=e,this.cv.width=t*i,this.cv.height=e*i,this.c.setTransform(i,0,0,i,0,0),this.u=Ct(e/900,.72,1.5)}note(t,e){let i=this.notes.find(n=>n.text===t);if(i){i.t=0;return}this.notes.unshift({text:t,bad:e,t:0}),this.notes.length=Math.min(3,this.notes.length)}hit(t,e){this.hm=1,this.hmK=t,this.hmB=e,(!this.hs||g.time-this.hs>.05)&&(this.hs=g.time,g.audio.hitmark(t))}gain(t){this.gainV+=t,this.gainT=1.6}killed(t){this.kills.unshift({text:t.name,t:0}),this.kills.length=Math.min(4,this.kills.length)}hurtFrom(t){this.hits.push({d:t.clone(),t:1}),this.hits.length>5&&this.hits.shift()}place(t){this.placeN=t,this.placeT=4}reset(){this.notes=[],this.hits=[],this.kills=[],this.radio=null,this.boxes.clear()}text(t,e,i,n,r=Ze,a="left",o=600,l=1){let c=this.c;c.font=`${o} ${n*this.u}px "Barlow Condensed", sans-serif`,c.textAlign=a,c.textBaseline="middle",c.globalAlpha=l,c.lineJoin="round",c.lineWidth=3.5*this.u,c.strokeStyle=Br,c.strokeText(t,e,i),c.fillStyle=r,c.fillText(t,e,i),c.globalAlpha=1}line(t,e,i=2,n){let r=this.c;r.beginPath(),t.forEach((a,o)=>o?r.lineTo(a[0],a[1]):r.moveTo(a[0],a[1])),n&&r.closePath(),r.lineCap="round",r.lineJoin="round",r.strokeStyle=Br,r.lineWidth=(i+2.4)*this.u,r.stroke(),r.strokeStyle=e,r.lineWidth=i*this.u,r.stroke()}arc(t,e,i,n,r,a,o){let l=this.c;l.beginPath(),l.arc(t,e,i,n,r),l.lineCap="butt",l.strokeStyle=a,l.lineWidth=o*this.u,l.stroke()}proj(t){za.copy(t).applyMatrix4(g.camera.matrixWorldInverse);let e=za.z>-1;za.applyMatrix4(g.camera.projectionMatrix);let i=za.x,n=za.y;e&&(i=-i,n=-n);let r=e||Math.abs(i)>.97||Math.abs(n)>.95;return{x:(i*.5+.5)*this.W,y:(-n*.5+.5)*this.H,off:r,nx:i,ny:n}}edge(t,e,i=11){let n=Math.atan2(-t.ny*this.H,t.nx*this.W),r=Math.min(this.W*.4,this.H*.62),a=this.H*.33,o=this.W/2+Math.cos(n)*r,l=this.H*.45+Math.sin(n)*a,c=i*this.u,h=Math.cos(n),d=Math.sin(n);return this.c.fillStyle=e,this.line([[o+h*c*1.25,l+d*c*1.25],[o-h*c*.6-d*c*.8,l-d*c*.6+h*c*.8],[o-h*c*.15,l-d*c*.15],[o-h*c*.6+d*c*.8,l-d*c*.6-h*c*.8]],e,1.5,!0),this.c.fill(),[o,l,h,d]}diamond(t,e,i,n,r){i*=this.u,this.line([[t,e-i],[t+i,e],[t,e+i],[t-i,e]],n,2,!0),r&&(this.c.fillStyle=n,this.c.fill())}marker(t,e,i,n){let r=this.proj(t),a=t.distanceTo(g.player.pos),o=this.u;if(r.off){if(!n)return;let[h,d,u,f]=this.edge(r,i);this.text(ff(a),h-u*30*o,d-f*22*o,15,i,"center");return}let l=Math.hypot(r.x-this.ax,r.y-this.ay)<105*o,c=l?.55:1;this.c.globalAlpha=c,this.diamond(r.x,r.y,l?4:7,i,!0),this.c.globalAlpha=1,!l&&(this.text(e,r.x,r.y-24*o,17,i,"center",600,c),this.text(ff(a),r.x,r.y+20*o,15,Ze,"center",500,c))}draw(t){let e=this.c,i=g.player,n=this.W,r=this.H,a=this.u;if(e.clearRect(0,0,n,r),g.state==="title"||g.state==="load"||g.state==="dock"||g.state==="map")return;let o=g.time,l=this.proj(za.copy(i.pos).addScaledVector(i.aim,600).clone()),c=this.ax=l.x,h=this.ay=l.y,d=n/2,u=r/2;i.alive&&this.targets(t,i),i.alive&&this.reticle(t,i,c,h,d,u),this.hm=Math.max(0,this.hm-t*6);for(let I of this.hits){if(I.t-=t*1.1,I.t<=0)continue;let O=I.d.dot(i.right),N=I.d.dot(i.fwd),B=Math.atan2(-N,O);e.globalAlpha=Math.min(1,I.t*1.6),this.arc(d,u,r*.2,B-.24,B+.24,En,7*I.t+2),e.globalAlpha=1}if(this.hits=this.hits.filter(I=>I.t>0),!i.alive)return;let f=g.missions.goal;f?.pos&&this.marker(f.pos,f.label||f.text,tr,!0);for(let I of g.missions.extra)this.marker(I.pos,I.label,I.col||Ts,!0);if(g.save.waypoint){let I=this.wp||(this.wp=new w);I.set(g.save.waypoint.x,i.pos.y,g.save.waypoint.z),I.distanceTo(i.pos)<320?(g.save.waypoint=null,this.note("Waypoint reached")):this.marker(I,"Waypoint",Ze,!0)}let m=i.grounded?null:g.world.nearestDock(i.pos,2600);m&&!(f?.pos&&f.pos.distanceTo(m.pos)<60)&&this.marker(m.pos,m.label||m.name+" dock",Ts,!1),this.compass(i,f,d);let y=26*a;f&&(this.text(f.text,y,34*a,25,Ze,"left",700),this.text(f.sub||"",y,60*a,18,tr,"left",600)),this.shown=ie(this.shown,g.save.salvage,8,t),this.gainT-=t,this.gainT<=0&&(this.gainV=0);let p=n-y;this.text(Math.round(this.shown),p,34*a,29,Ze,"right",700);let x=e.measureText(Math.round(this.shown)).width;this.diamond(p-x-17*a,34*a,7,tr,!0),this.text("salvage",p,60*a,16,Ze,"right",500,.85),this.gainV&&this.text("+"+this.gainV,p-x-34*a,34*a,21,tr,"right",700,$e(this.gainT*2));let _=74*a,S=g.missions.boss;if(S?.alive){let I=460*a,O=d-I/2,N=84*a;this.text("Carrier Vesper",d,N-1,21,Ze,"center",700),e.fillStyle=Br,e.fillRect(O-3,N+15*a,I+6,13*a),e.fillStyle=En,e.fillRect(O,N+18*a,I*S.health,7*a),_=128*a}let M=this.radio;if(M)if(M.t+=t,M.t>M.dur)this.radio=null;else{let I=Math.min(1,M.t*5,(M.dur-M.t)*3),O=Math.floor(M.t*52);e.font=`600 ${22*a}px "Barlow Condensed", sans-serif`;let N=Math.min(620*a,n*.62);if(M.w!==N){M.w=N,M.lines=[];let k="";for(let Y of M.text.split(" "))e.measureText(k+Y).width>N&&(M.lines.push(k.trim()),k=""),k+=Y+" ";M.lines.push(k.trim())}this.text(M.who,d,_,18,Ts,"center",700,I);let B=O;M.lines.forEach((k,Y)=>{B>0&&this.text(k.slice(0,B),d,_+(26+Y*26)*a,22,Ze,"center",600,I),B-=k.length})}if(this.placeT>0){this.placeT-=t;let I=Math.min(1,this.placeT,(4-this.placeT)*2);this.text(this.placeN,d,r*.27,46,Ze,"center",700,I)}this.notes=this.notes.filter(I=>(I.t+=t)<2.4),this.notes.forEach((I,O)=>this.text(I.text,d,r*(i.chase?.79:.635)+O*27*a,23,I.bad?En:Ze,"center",700,Math.min(1,I.t*9,(2.4-I.t)*3))),this.kills=this.kills.filter(I=>(I.t+=t)<2),this.kills.forEach((I,O)=>this.text(I.text+" destroyed",d+118*a,u-62*a-O*23*a,19,tr,"left",700,Math.min(1,I.t*9,(2-I.t)*2)));let R=Math.sin(o*12)>-.2,E=r*.3;i.storm&&R&&(this.text("Static storm. Climb",d,E,30,En,"center",700),E+=34*a),g.combat.incoming<1200&&R&&(this.text("Missile",d,E,30,En,"center",700),this.keys([["Q",""],["E","roll"]],d,E+32*a)),i.chase&&this.instruments(n,r,a);let v=r*(i.chase?.9:.715),b=i.vel.length(),L=g.world.runway?.dock,C=i.grounded?b<9?L:null:g.world.nearestDock(i.pos,210,!0);if(this.canDock=C,i.grounded){let I=b>60;this.keys(I?[["Mouse","pull up"]]:i.throttle>.9&&b>12?[["Shift","catapult"]]:[["W","hold to take off"],...C&&g.save.stage?[["F","dock"]]:[]],d,v)}else C&&!g.enemies.hot?this.keys([["F",`Dock at ${C.name}`]],d,v):this.tip&&this.keys(this.tip,d,v)}instruments(t,e,i){let n=this.c,r=g.cockpit,a=20*i,o=Math.min(232*i,t*.24),l=(h,d,u)=>{let f=u*h.H/h.W,m=e-a-f;n.save(),n.globalAlpha=.84,n.beginPath(),n.roundRect(d,m,u,f,7*i),n.clip(),n.drawImage(h.c.canvas,d,m,u,f),n.restore()};l(r.left,a,o),l(r.rightS,t-a-o,o);let c=o*1.0208;l(r.mid,t-a-o-c-10*i,c)}keys(t,e,i){let n=this.c,r=this.u;n.font=`600 ${20*r}px "Barlow Condensed", sans-serif`;let a=t.map(([l,c])=>[Math.max(26*r,n.measureText(l).width+15*r),c?n.measureText(c).width+24*r:6*r]),o=e-a.reduce((l,c)=>l+c[0]+c[1],0)/2;t.forEach(([l,c],h)=>{let[d,u]=a[h];n.fillStyle=Ze,n.beginPath(),n.roundRect(o,i-14*r,d,28*r,5*r),n.fill(),n.fillStyle="#10212b",n.textAlign="center",n.textBaseline="middle",n.font=`700 ${19*r}px "Barlow Condensed", sans-serif`,n.fillText(l,o+d/2,i+1),c&&this.text(c,o+d+8*r,i,20),o+=d+u})}reticle(t,e,i,n,r,a){let o=this.c,l=this.u,c=17*l,h=e.focus&&e.lead,d=e.hot>0;Math.hypot(i-r,n-a)>26*l&&(o.globalAlpha=.5,this.line([[r-8*l,a],[r-3*l,a]],Ze,1.5),this.line([[r+3*l,a],[r+8*l,a]],Ze,1.5),o.globalAlpha=1);let f=c+(e.recoil[0]+e.recoil[1])*5*l,m=d?En:Ze;for(let _=0;_<4;_++){let S=_*ot/4,M=Math.cos(S),R=Math.sin(S);this.line([[i+M*f*.62,n+R*f*.62],[i+M*f*1.05,n+R*f*1.05]],m,2)}o.fillStyle=m,o.beginPath(),o.arc(i,n,1.8*l,0,ot),o.fill();let y=46*l,p=.95,x=(_,S,M,R=.3)=>{let E=_>0?0:Math.PI;if(o.globalAlpha=R,this.arc(i,n,y,E-p/2,E+p/2,Br,6),this.arc(i,n,y,E-p/2,E+p/2,Ze,2),o.globalAlpha=1,S>.005){let v=E+(_>0?p/2:-p/2);this.arc(i,n,y,_>0?v-p*S:v,_>0?v:v+p*S,M,4)}};if(x(1,$e(e.heat/100),d||e.heat>75?En:tr),x(-1,$e(e.energy/e.maxEnergy),e.spent?En:Ts),e.locking&&this.arc(i,n,.3*this.H*.5/Math.tan(g.camera.fov*Math.PI/360)*1.1,0,ot,"rgba(92,240,224,.35)",1.5),this.text(Math.round(e.vel.length()*3.6),i-62*l,n+44*l,19,Ze,"right",600,.9),this.text("km/h",i-58*l,n+45*l,13,Ze,"left",500,.7),this.hm>0){let _=this.hmK?1.5:1,S=9*l*_,M=(16+(1-this.hm)*5)*l*_,R=this.hmB?"#8fd4ff":this.hmK?En:"#fff";o.globalAlpha=this.hm;for(let[E,v]of[[1,1],[-1,1],[1,-1],[-1,-1]])this.line([[i+E*S,n+v*S],[i+E*M,n+v*M]],R,this.hmK?3.4:2.4);o.globalAlpha=1}}targets(t,e){let i=this.u,n=this.c,r=new Map;for(let o of e.locks)r.set(o,(r.get(o)||0)+1);for(let o of g.combat.targets){if(!o.alive)continue;let l=o.pos.distanceTo(e.pos);if(l>2700)continue;let c=this.proj(o.pos),h=o===e.focus;if(c.off){(o.state&&o.state!=="patrol"&&l<1500||o.isMissile&&o.target===e)&&this.edge(c,o.isMissile?"#fff":En,o.isMissile?8:10);continue}let d=o.isMissile?"#ffd0c4":o.objective?tr:En,u=Ct(o.r*1.25/l*this.H*.5/Math.tan(g.camera.fov*Math.PI/360),9*i,150*i),f=u*.42,m=h?1:l>1500?.5:.8;n.globalAlpha=m;for(let[p,x]of[[1,1],[-1,1],[1,-1],[-1,-1]])this.line([[c.x+p*u,c.y+x*(u-f)],[c.x+p*u,c.y+x*u],[c.x+p*(u-f),c.y+x*u]],d,h?2.2:1.5);if(n.globalAlpha=1,h&&!o.isMissile){let p=58*i,x=c.y-u-12*i,_=o.shielded?.();n.fillStyle=Br,n.fillRect(c.x-p/2-2,x-2,p+4,5*i+4),n.fillStyle=_?"#8fd4ff":d,n.fillRect(c.x-p/2,x,p*(_?1:$e(o.hp/o.max)),5*i),this.text(_?`${o.name}, shielded`:o.name,c.x,x-13*i,17,Ze,"center",600),this.text(ff(l),c.x,c.y+u+15*i,16,Ze,"center",500)}let y=r.get(o);if(y){let p=u+9*i+Math.sin(g.time*14)*1.5;this.line([[c.x,c.y-p],[c.x+p,c.y],[c.x,c.y+p],[c.x-p,c.y]],Ts,2.4,!0),y>1&&this.text("\xD7"+y,c.x+p+10*i,c.y,18,Ts,"left",700)}}if(e.auto?.alive){let o=e.auto,l=this.proj(o.pos);if(!l.off){let c=e.autoK,h=1-(1-c)**3,d=ue(74,21,h)*i,u=(1-h)*1.6,f=c>=1;for(let m=0;m<4;m++){let y=u+m*ot/4;this.arc(l.x,l.y,d,y-.42,y+.42,Br,5.5),this.arc(l.x,l.y,d,y-.42,y+.42,f?Ze:Ts,2.6)}this.text(f?"Locked":"Locking",l.x+d+9*i,l.y,16,Ts,"left",600)}}let a=e.focus;if(a&&!a.isMissile&&a.pos.distanceTo(e.pos)<1500&&(a.vel?.lengthSq()||0)>1){let o=this.proj(a.pos),l=this.proj(e.lead);!l.off&&!o.off&&(n.setLineDash([3,5]),n.beginPath(),n.moveTo(o.x,o.y),n.lineTo(l.x,l.y),n.strokeStyle="rgba(251,244,228,.55)",n.lineWidth=1.4*i,n.stroke(),n.setLineDash([]),n.beginPath(),n.arc(l.x,l.y,7*i,0,ot),n.strokeStyle=Br,n.lineWidth=4.5*i,n.stroke(),n.strokeStyle=Ze,n.lineWidth=2*i,n.stroke())}}compass(t,e,i){let n=this.c,r=this.u,a=210*r,o=30*r,l=1.15,c=-t.yaw,h=u=>{let f=xh(u-c);return Math.abs(f)<l?[i+f/l*a,1-Math.abs(f/l)**3]:null};for(let u=0;u<24;u++){let f=h(u*ot/24);f&&(n.globalAlpha=f[1],u%6===0?this.text("NESW"[u/6],f[0],o,21,Ze,"center",700,f[1]):this.line([[f[0],o-(u%3?3:6)*r],[f[0],o+(u%3?3:6)*r]],Ze,1.4),n.globalAlpha=1)}let d=(u,f,m)=>{let y=h(Math.atan2(u.x-t.pos.x,-(u.z-t.pos.z)));y&&(n.globalAlpha=y[1],this.diamond(y[0],o+19*r,m,f,!0),n.globalAlpha=1)};for(let u of g.world.docks)d(u.pos,Ts,4);for(let u of g.enemies.list)u.alive&&d(u.pos,En,3.4);e?.pos&&d(e.pos,tr,5.5)}};var qi=s=>440*2**((s-69)/12),tu=class{start(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createDynamicsCompressor(),this.master.threshold.value=-14,this.master.ratio.value=5,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.mus=e.createGain(),this.mus.connect(this.master);let i=this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate),n=i.getChannelData(0);for(let l=0;l<n.length;l++)n[l]=Math.random()*2-1;let r=e.createBuffer(2,e.sampleRate*2.6,e.sampleRate);for(let l=0;l<2;l++){let c=r.getChannelData(l);for(let h=0;h<c.length;h++)c[h]=(Math.random()*2-1)*(1-h/c.length)**2.6}this.rev=e.createConvolver(),this.rev.buffer=r;let a=e.createGain();a.gain.value=.5,this.rev.connect(a),a.connect(this.master);let o=(l,c,h)=>{let d=e.createBufferSource();d.buffer=i,d.loop=!0;let u=e.createBiquadFilter();u.type=l,u.frequency.value=c,u.Q.value=h;let f=e.createGain();return f.gain.value=0,d.connect(u),u.connect(f),f.connect(this.sfx),d.start(0,Math.random()),{fl:u,g:f}};this.wind=o("bandpass",500,.6),this.rumble=o("lowpass",140,.8),this.rush=o("highpass",2600,.4),this.eng=[0,7.02,12.04].map((l,c)=>{let h=e.createOscillator();h.type=c===1?"triangle":"sawtooth";let d=e.createGain();d.gain.value=0;let u=e.createBiquadFilter();return u.type="lowpass",u.frequency.value=300,h.connect(u),u.connect(d),d.connect(this.sfx),h.start(),{o:h,g:d,f:u,s:l}}),this.vol(),this.step=0,this.next=e.currentTime+.2,this.heat=0}vol(){this.ctx&&(this.sfx.gain.value=g.settings.sfx**1.5*.9,this.mus.gain.value=g.settings.music**1.5*.62)}get on(){return this.ctx&&this.ctx.state==="running"}tone(t,e,i,{type:n="sine",g:r=.2,at:a=0,out:o,a:l=.004,rev:c=0}={}){if(!this.on)return;let h=this.ctx,d=h.currentTime+a,u=h.createOscillator(),f=h.createGain();if(u.type=n,u.frequency.setValueAtTime(t,d),u.frequency.exponentialRampToValueAtTime(Math.max(12,e),d+i),f.gain.setValueAtTime(1e-4,d),f.gain.linearRampToValueAtTime(r,d+l),f.gain.exponentialRampToValueAtTime(1e-4,d+i),u.connect(f),f.connect(o||this.sfx),c){let m=h.createGain();m.gain.value=c,f.connect(m),m.connect(this.rev)}u.start(d),u.stop(d+i+.05)}hiss(t,e,i,{type:n="lowpass",g:r=.3,q:a=.7,at:o=0,pan:l=0,out:c,rev:h=0}={}){if(!this.on)return;let d=this.ctx,u=d.currentTime+o,f=d.createBufferSource(),m=d.createBiquadFilter(),y=d.createGain(),p=d.createStereoPanner();if(f.buffer=this.noise,f.playbackRate.value=it(.8,1.2),m.type=n,m.Q.value=a,m.frequency.setValueAtTime(t,u),m.frequency.exponentialRampToValueAtTime(Math.max(20,e),u+i),y.gain.setValueAtTime(r,u),y.gain.exponentialRampToValueAtTime(1e-4,u+i),p.pan.value=l,f.connect(m),m.connect(y),y.connect(p),p.connect(c||this.sfx),h){let x=d.createGain();x.gain.value=h,p.connect(x),x.connect(this.rev)}f.start(u,Math.random()),f.stop(u+i+.05)}at(t){if(!t)return[1,0];let e=g.player,i=t.x-e.pos.x,n=t.y-e.pos.y,r=t.z-e.pos.z,a=Math.hypot(i,n,r);return[1/(1+(a/260)**1.4),a<8?0:Ct((i*e.right.x+r*e.right.z)/a*.8,-.8,.8)]}gun(){let t=it(.94,1.06);this.hiss(5200*t,500,.085,{g:.2,type:"bandpass",q:.8}),this.tone(620*t,130,.075,{type:"square",g:.055}),this.tone(170*t,52,.1,{g:.24})}shot(t){let[e,i]=this.at(t);e<.05||this.lastShot>this.ctx?.currentTime-.05||(this.lastShot=this.ctx?.currentTime,this.hiss(2400,260,.14,{g:.24*e,pan:i}),this.tone(330,90,.12,{type:"sawtooth",g:.07*e}))}boom(t,e=1){let[i,n]=this.at(t),r=Math.min(1,i*(.7+e*.4));r<.03||(this.hiss(1700,60,.5+e*.6,{g:.62*r,pan:n,rev:.35*r}),this.tone(120,26,.35+e*.35,{g:.55*r}),this.hiss(5e3,900,.12,{type:"highpass",g:.16*r,pan:n}))}launch(t){let[e,i]=this.at(t);this.hiss(500,3800,.5,{type:"bandpass",g:.3*e,pan:i,q:1.2}),this.tone(190,70,.22,{g:.2*e})}whizz(){this.lastW>g.time-.12||(this.lastW=g.time,this.hiss(3600,800,.16,{type:"bandpass",g:.13,q:3,pan:it(-.8,.8)}))}hitmark(t){this.tone(t?1250:1900,t?620:1500,t?.14:.035,{type:"triangle",g:t?.13:.06})}kill(){this.tone(540,1080,.13,{type:"triangle",g:.09,at:.05})}lock(t){this.tone(880*2**(Math.min(t,9)/12),880*2**(Math.min(t,9)/12),.09,{type:"square",g:.05})}shieldHit(){this.tone(900,260,.16,{type:"triangle",g:.14}),this.hiss(5e3,1600,.12,{type:"bandpass",g:.1})}hullHit(){this.hiss(1100,110,.24,{g:.48}),this.tone(145,46,.2,{type:"square",g:.15})}scrape(t){this.hiss(900,200,.35,{g:Ct(.15+t*.003,0,.55),type:"bandpass",q:1.5}),this.tone(90,40,.25,{g:.3})}shieldDown(){this.tone(720,90,.6,{type:"sawtooth",g:.12}),this.tone(1440,180,.5,{g:.1})}shieldUp(){[0,4,7].forEach((t,e)=>this.tone(qi(64+t),qi(64+t),.24,{type:"triangle",g:.07,at:e*.07}))}overheat(){this.hiss(5e3,1200,.9,{type:"highpass",g:.2}),this.tone(300,120,.3,{type:"square",g:.07})}ready(){this.tone(660,990,.1,{type:"triangle",g:.07})}roll(){this.hiss(400,2600,.42,{type:"bandpass",g:.36,q:.9})}boost(){this.hiss(240,2200,.7,{type:"bandpass",g:.42}),this.tone(60,135,.5,{type:"sawtooth",g:.11})}pulse(){this.tone(70,640,.25,{type:"sawtooth",g:.18}),this.tone(220,28,1.2,{g:.7,at:.1}),this.hiss(4200,90,1.3,{g:.55,at:.1,rev:.5})}pickup(){let t=this.pk=g.time-(this.pkT||0)<.5?Math.min(12,(this.pk||0)+1):0;this.pkT=g.time;let e=[0,2,4,7,9,12,14,16,19,21,24,26,28][t];this.tone(qi(76+e),qi(76+e),.13,{type:"triangle",g:.07})}gate(t){[0,7].forEach((e,i)=>this.tone(qi(67+t*2+e),qi(67+t*2+e),.3,{type:"triangle",g:.09,at:i*.05,rev:.4})),this.hiss(700,3e3,.4,{type:"bandpass",g:.2})}chime(){[0,4,7,11,14].forEach((t,e)=>this.tone(qi(69+t),qi(69+t),.6,{type:"triangle",g:.08,at:e*.075,rev:.5}))}alert(){[0,.16].forEach(t=>this.tone(740,560,.13,{type:"square",g:.055,at:t}))}warn(){this.tone(1180,1180,.07,{type:"square",g:.055})}low(){this.tone(520,430,.2,{type:"square",g:.05})}radio(){this.hiss(2600,1900,.09,{type:"bandpass",g:.11,q:4}),this.tone(1320,1320,.05,{type:"square",g:.02,at:.05})}ui(t=0){this.tone(t?880:620,t?1180:620,.07,{type:"triangle",g:.08})}buy(){[0,5,12].forEach((t,e)=>this.tone(qi(64+t),qi(64+t),.2,{type:"triangle",g:.1,at:e*.06,rev:.3}))}whale(){for(let t=0;t<3;t++)this.tone(110+t*24,210-t*36,2.4,{g:.15,at:t*1.7,a:.7,rev:.9}),this.tone(223+t*48,418-t*72,2.2,{g:.05,at:t*1.7+.05,a:.8,rev:.9})}update(t){if(!this.on)return;let e=g.player,i=g.state==="play"&&e.alive,n=i?e.vel.length()/150:0,r=i?e.boost:0,a=this.ctx.currentTime,o=(l,c)=>l.setTargetAtTime(c,a,.07);if(o(this.wind.g.gain,i?.03+Math.min(.17,n*.075):g.state==="title"?.05:0),o(this.wind.fl.frequency,320+n*430),o(this.rumble.g.gain,i?.07+r*.26:0),o(this.rush.g.gain,r*.055),this.eng.forEach((l,c)=>{let h=(38+n*24+r*12)*2**(l.s/12);o(l.o.frequency,h),o(l.f.frequency,170+n*250+r*620),o(l.g.gain,i?[.085,.06,.028][c]*(.6+n*.35+r*.4):0)}),i){let l=g.combat.incoming;l<1200&&(this.wt=(this.wt||0)-t)<0&&(this.wt=Ct(l/1500,.07,.6),this.warn()),e.hull/e.maxHull<.3&&(this.lt=(this.lt||0)-t)<0&&(this.lt=1.1,this.low())}for(this.heat=ie(this.heat,i&&(g.enemies.hot||g.missions.boss)?1:0,i&&g.enemies.hot?1.2:.35,t);this.next<a+.15;)this.beat(this.next),this.next+=60/104/4}beat(t){let e=this.step++,i=Math.floor(e/16),n=e%16,r=Math.max(0,t-this.ctx.currentTime),a=this.heat,o=g.missions?.boss,l=o?[[45,52,57,60],[41,48,53,60],[43,50,55,59],[40,47,56,59]]:[[45,57,60,64],[41,53,57,64],[48,55,60,64],[43,55,59,62]],c=l[Math.floor(i/2)%4],h=this.mus;n===0&&i%2===0&&c.forEach((u,f)=>{this.pad(qi(u+0),r,4.846153846153846,f?.042:.07)});let d=[0,2,1,3,2,1,3,2];if(n%2===0&&(a>.25||i%8>3&&n%4===0)){let u=c[d[n/2%8]]+12+(n%6===0?12:0);this.tone(qi(u),qi(u),.3,{type:"triangle",g:.032+a*.022,at:r,out:h,rev:.35})}a>.3&&((n%8===0||o&&n===6)&&this.tone(125,38,.2,{g:.44*a,at:r,out:h}),n%8===4&&this.hiss(2100,700,.15,{type:"bandpass",g:.24*a,at:r,out:h,rev:.2}),n%2===0&&this.hiss(8e3,6e3,.035,{type:"highpass",g:(n%4===2?.11:.05)*a,at:r,out:h}),[0,3,6,8,11,14].includes(n)&&this.tone(qi(c[0]-12+(n===11?12:0)),qi(c[0]-12+(n===11?12:0)),.17,{type:"sawtooth",g:.115*a,at:r,out:h}))}pad(t,e,i,n){let r=this.ctx,a=r.currentTime+e,o=r.createGain(),l=r.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(380,a),l.frequency.linearRampToValueAtTime(1100+this.heat*900,a+i*.5),l.frequency.linearRampToValueAtTime(380,a+i),o.gain.setValueAtTime(1e-4,a),o.gain.linearRampToValueAtTime(n,a+1.1),o.gain.linearRampToValueAtTime(1e-4,a+i),l.connect(o),o.connect(this.mus),o.connect(this.rev);for(let c of[-5,6]){let h=r.createOscillator();h.type="sawtooth",h.frequency.value=t,h.detune.value=c,h.connect(l),h.start(a),h.stop(a+i+.1)}}};var As=new w,Jm=new w,SS=new w(0,1,0),eu=class{constructor(){this.extra=[],this.goal=null,this.queue=[],this.boss=null,this.course=null,this.timer=30,this.tips=[],this.tipT=0}get freed(){return Object.keys(g.save.freed).length}say(t,e){this.queue[this.queue.length-1]?.text!==e&&this.queue.push({who:t,text:e,t:0,dur:2+e.length*.055})}begin(){this.stop(),this.timer=26;let t=g.save.stage;t===0?this.gates():t===1?this.firstFight():t===3&&this.spawnBoss()}stop(){this.queue=[],this.extra=[],this.goal=null,this.tip(null),this.seen=!1,this.up=!1,this.course&&(g.world.features.delete(this.course),this.course.dispose(),this.course=null),this.boss&&(this.boss.dispose(),this.boss=null),this.ship&&this.endEscort(),this.wave=null}tip(t){g.hud.tip=t}gates(){let t=[[62,318,960],[200,292,640],[480,244,420],[640,250,20],[440,300,-470]].map(n=>new w(...n)),e=t.map((n,r)=>{let a=t[Math.max(0,r-1)],o=t[Math.min(t.length-1,r+1)],l=new w().subVectors(o,a).normalize();return{p:n,yaw:Math.atan2(-l.x,-l.z),pitch:Math.asin(l.y)}}),i=this.course=new rl(g.world,{seed:1,x:0,y:0,z:0},e);i.tutorial=!0,i.onDone=()=>{g.save.stage=1,g.persist(),this.firstFight()},g.world.features.add(i),this.say("Ines","Haven Tower to Kestrel. Morning. The runway is yours. Full throttle, then pull up before you run out of it.")}firstFight(){this.say("Ines","Wasps, three of them, coming out of the cloud. Guns free, Kestrel.");let t=g.player;this.delay=[3.2,()=>{As.copy(t.pos).addScaledVector(t.fwd,1250).addScaledVector(SS,90),this.wave=g.enemies.squad(["wasp","wasp","wasp"],As,{engage:!0}),g.audio.alert()}]}liberated(t){let e=this.freed;g.save.tier=Math.min(12,e),g.save.dock=t.key,g.persist();let i=3*(g.save.carriers+1);e>=i?(this.say("Ines",g.save.carriers?"Another carrier is coming to answer for that spire. Dock first if you need to.":"That is the third one, and it got her attention. Carrier Vesper is under way. Dock first if you need to."),g.save.stage=3,this.delay=[9,()=>this.spawnBoss()]):e===1?this.say("Ines",`${t.name} is ours. They are opening a dock for you, so you can repair and refit there.`):this.say("Ines",`${t.name} is ours. ${i-e} to go.`)}spawnBoss(){if(this.boss)return;let t=g.player,e=Math.atan2(t.pos.z,t.pos.x)+.6;this.boss=new Bh(g.scene,As.set(t.pos.x+Math.cos(e)*2900,1060,t.pos.z+Math.sin(e)*2900),g.save.carriers),this.boss.a=e+2.4,this.seen=!1}bossDying(){this.queue=[],g.hud.radio&&(g.hud.radio=null),this.say("Ines","She is breaking up! Get clear, Kestrel!")}bossDown(){this.boss=null,g.save.carriers++,g.save.stage=2,g.persist();let t=g.save.carriers===1;this.say("Ines",t?"Vesper is down. The whole town is out on the terraces. Come home when you like, there is supper.":"That is another carrier in the clouds. Good flying, Kestrel."),t&&(this.delay=[7,()=>g.onWin()])}encounter(){let t=g.player,e=g.save.tier;As.copy(t.vel).setY(0),As.lengthSq()<1&&As.copy(t.fwd),As.normalize();let i=new w().copy(t.pos).addScaledVector(As,1900).addScaledVector(t.right,it(-700,700));i.y=Ct(t.pos.y+it(-80,200),60,1100);for(let r=0;r<8&&g.world.collide(i,90,Jm)>0;r++)i.y+=130;if(Math.random()<.34)return this.escort(i);let n=[["wasp","wasp","wasp"],["wasp","wasp","wasp","wasp"],["talon","talon"]];e>0&&n.push(["talon","wasp","wasp","wasp"],["mauler","wasp","wasp"]),e>2&&n.push(["talon","talon","talon"],["mauler","talon","talon"]),e>4&&n.push(["mauler","mauler","talon"],["talon","talon","talon","talon"]),g.enemies.squad(Ws(n),i)}escort(t){let e=new mt(Ch(),li());e.castShadow=!0,g.scene.add(e),g.movers.add(e);let i=it(ot),n=["Marigold","Old Tamsin","Second Breakfast","Patient Ox","Lark of Haven"],r=this.ship={mesh:e,pos:t.clone(),vel:new w(-Math.sin(i),0,-Math.cos(i)).multiplyScalar(17),r:24,hp:300,max:300,alive:!0,name:Ws(n),yaw:i};r.hit=a=>{r.alive&&(r.hp-=a*.7,e.material.userData.flash.value=.7,r.hp<=0&&(r.alive=!1,g.fx.explode(r.pos,40),g.audio.boom(r.pos,1.6),this.say("Ines",`We lost the ${r.name}. Make them pay for it.`),this.endEscort()))},g.combat.allies.add(r),r.foes=g.enemies.squad(g.save.tier>1?["talon","talon","wasp","wasp"]:["wasp","wasp","wasp","wasp"],As.copy(t).add(Jm.set(260,60,260)),{engage:!0,quarry:r}),this.say(r.name,"Mayday, any pilot. We have raiders on us and no guns aboard.")}endEscort(){g.combat.allies.delete(this.ship),g.scene.remove(this.ship.mesh),this.ship=null}update(t){let e=g.player,i=g.save;if(i.time+=t,!g.hud.radio&&this.queue.length&&e.alive&&(g.hud.radio=this.queue.shift(),g.audio.radio()),this.delay&&(this.delay[0]-=t)<=0){let n=this.delay[1];this.delay=null,n()}if(this.boss?.update(t),this.extra.length=0,this.ship){let n=this.ship;n.pos.addScaledVector(n.vel,t),n.mesh.position.copy(n.pos),n.mesh.rotation.y=n.yaw;let r=n.mesh.material.userData.flash;r.value=Math.max(0,r.value-t*5),n.safe||this.extra.push({pos:n.pos,label:`${n.name}, ${Math.ceil(n.hp/n.max*100)}%`}),!n.safe&&n.foes.every(a=>!a.alive)&&(n.safe=!0,g.combat.allies.delete(n),this.say(n.name,"You are a welcome sight. We are sending over what we can spare."),g.combat.drop(n.pos,130,12),g.audio.chime()),n.pos.distanceTo(e.pos)>4600&&this.endEscort()}if(e.grounded&&i.stage===0)this.goal={text:"Take off",sub:`${Math.round(e.vel.length()*3.6)} km/h`},this.tip(null);else if(i.stage===0&&this.course){let n=this.course.next;this.up||(this.up=!0,this.say("Ines","Clean lift. Take her round the gates while the engine warms up.")),this.goal=n?{text:"Fly through the gates",sub:`${this.course.i} of ${this.course.gates.length}`,pos:n.p,label:"Gate"}:null,this.tip(this.course.i===0?[["Mouse","steer"],["W",""],["S","speed"]]:this.course.i===1?[["Shift","boost"],["A",""],["D","slide"]]:this.course.i===2?[["V",g.player.chase?"back to the cockpit":"see your ship from outside"]]:[["Q",""],["E","barrel roll"],["Space","brake"]])}else if(i.stage===1){let n=this.wave?.filter(a=>a.alive).length;this.goal={text:"Shoot down the wasps",sub:this.wave?`${n} left`:"Inbound"};let r=g.settings.autoMis;this.tip(e.locking?[["Right mouse","release to launch"]]:n>2||!this.wave?[["Left mouse","fire at the circle ahead of them"]]:r?[["T","missiles launch themselves, press for manual"]]:[["Right mouse","hold to lock missiles"]]),this.wave&&!n&&(this.wave=null,i.stage=2,this.tip(null),g.persist(),this.timer=40,this.say("Ines","Clean work. They fly from Vesper, a carrier, and she keeps three spires around here."),this.say("Ines","Break the spires and the islands come back to us. I have marked the nearest. Press M for your chart."))}else if(i.stage===3)this.goal=this.boss?{text:"Bring down Carrier Vesper",sub:this.boss.core.shielded()?`Reactors: ${this.boss.reactors.filter(n=>n.alive).length} left`:"Destroy the core in the bow",pos:this.boss.core.shielded()?this.boss.pos:this.boss.core.pos,label:"Vesper"}:{text:"Vesper is coming",sub:"Repair and refit while you can"},this.boss&&!this.seen&&this.boss.pos.distanceTo(e.pos)<2100&&(this.seen=!0,this.say("Ines","There she is. Three reactors hold her shield up: one on each wing, one under the stern."));else{(!this.sp||this.spN!==this.freed||(this.spT-=t)<0)&&(this.spN=this.freed,this.spT=6,this.sp=g.world.nextSpire(e.pos),this.spV=this.sp&&new w(this.sp.x,this.sp.y+240,this.sp.z));let n=this.sp,r=[...g.world.features].find(l=>l.core&&l.info===n),a=3*(i.carriers+1),o=`${Math.max(0,this.freed-3*i.carriers)} of 3 taken`;if(r&&!r.free&&r.pos.distanceTo(e.pos)<2200){let l=r.pylons.filter(c=>c.alive);o=l.length?`Shield pylons: ${l.length} left`:"Destroy the core at the top",!this.taught&&this.freed===0&&(this.taught=!0,this.say("Ines","See the beams? Three pylons feed that shield. Take them first, then the core at the top.")),i.pulseTip!==1&&e.pulse>=1&&(i.pulseTip=1)}this.goal=n?{text:`Take ${n.name}`,sub:o,pos:r&&!r.free?r.pos:this.spV,label:n.name}:null,this.tip(e.pulse>=1&&!i.pulsed?[["R","release the pulse"]]:null),e.pulse<.05&&i.pulseTip&&(i.pulsed=1)}i.stage===2&&e.alive&&!g.enemies.list.length&&!this.ship&&!(e.pos.length()<2300||g.world.nearestDock(e.pos,1e3)||this.spV&&this.spV.distanceTo(e.pos)<2400)&&(this.timer-=t)<0&&(this.timer=it(38,70),this.encounter())}};var Ha=78,bS={verdant:[16053184,13624730,.05,.25,1.5,0,1.5,0],amber:[14711340,12140328,.17,2.1,1.3,0,0,1],frost:[16777215,14478591,.085,2.6,1.7,0,.15,0],blossom:[16762070,16093106,.15,1.5,1.4,0,0,1],ember:[16747066,16734754,.065,-2.2,1.2,2.2,4,0]},wS=`
precision highp sampler2D;
layout(location = 0) out vec4 oP; layout(location = 1) out vec4 oV;
uniform sampler2D tP, tV; uniform float uDt, uT, uInit, uHit; uniform vec3 uC, uShip, uShipV; uniform vec4 uPhys, uBl[4]; uniform mat4 uVP;
${br.replace("texture2D","texture")}
vec3 h3(vec2 p){ vec3 q = fract(vec3(p.xyx)*vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz)*q.zyx); }
vec3 curl(vec3 p){ return vec3(sin(p.z) + cos(p.y), sin(p.x) + cos(p.z), sin(p.y) + cos(p.x)); } // ABC flow: swirls, never piles up
vec3 at(vec2 uv){ return uEye + ray(uv)*linZ(texture(tDepth, uv).r); }
void main(){
  ivec2 i = ivec2(gl_FragCoord.xy);
  if (uInit > 0.5) { vec3 h = h3(gl_FragCoord.xy); oP = vec4(uC + (h - 0.5)*${(Ha*2).toFixed(1)}, h3(gl_FragCoord.yx + 7.0).x); oV = vec4(0.0); return; }
  vec4 P = texelFetch(tP, i, 0), V = texelFetch(tV, i, 0); vec3 p = P.xyz, v = V.xyz;
  vec3 air = vec3(5.5, 0.0, 2.6) + curl(p*0.023 + uT*0.13)*3.0 + curl(p.yzx*0.071 - uT*0.33)*1.5;
  // wake: air dragged along behind the ship and wound up by its engines, pushed aside at the nose
  vec3 r = p - uShip; float sp = length(uShipV); vec3 f = uShipV/max(sp, 1.0); float back = -dot(r, f); vec3 rad = r + f*back; float rr = max(length(rad), 0.4);
  float wk = smoothstep(-6.0, 5.0, back)*exp(-max(back, 0.0)*0.016)*exp(-rr*rr/110.0)*min(sp/120.0, 2.4);
  air += wk*(f*sp*0.4 + cross(f, rad/rr)*24.0) + rad/rr*exp(-dot(r, r)/80.0)*sp*0.22;
  for (int k = 0; k < 4; k++) { vec3 d = p - uBl[k].xyz; float q = dot(d, d); v += d/sqrt(q + 4.0)*uBl[k].w*exp(-q/1600.0); }
  v += (air - v)*(1.0 - exp(-uPhys.y*uDt)); v.y -= uPhys.x*uPhys.y*(0.6 + 0.8*P.w)*uDt;
  vec3 n = p + v*uDt;
  if (uHit > 0.5) { // bounce off what was drawn last frame
    vec4 c = uVP*vec4(n, 1.0); vec2 uv = c.xy/c.w*0.5 + 0.5;
    if (c.w > 2.0 && all(greaterThan(uv, vec2(0.01))) && all(lessThan(uv, vec2(0.99)))) {
      float z = linZ(texture(tDepth, uv).r);
      if (c.w > z && c.w < z + 5.0) { vec2 e = vec2(0.004, 0.0); vec3 a = at(uv), N = normalize(cross(at(uv + e) - a, at(uv + e.yx) - a)); if (dot(N, uEye - a) < 0.0) N = -N; if (dot(v, N) < 0.0) v = reflect(v, N)*0.4; n = a + N*0.25; }
    }
  }
  n = uC + mod(n - uC + ${Ha}.0, ${Ha*2}.0) - ${Ha}.0;
  oP = vec4(n, P.w); oV = vec4(v, 0.0);
}`,ES=`
precision highp sampler2D;
uniform sampler2D tP, tV; uniform int uN; uniform vec3 uCamV, uA, uB, uSunDir, uSunCol, uHaze; uniform vec4 uLook; uniform float uShut, uT, uNight, uAspect; varying vec2 vQ; varying vec4 vC;
void main(){
  ivec2 i = ivec2(gl_InstanceID % uN, gl_InstanceID/uN); vec4 P = texelFetch(tP, i, 0); vec3 v = texelFetch(tV, i, 0).xyz;
  vec3 to = P.xyz - cameraPosition; float d = length(to);
  vec3 a = (viewMatrix*vec4(P.xyz, 1.0)).xyz, b = a - mat3(viewMatrix)*(v - uCamV)*uShut; // where it was when the shutter opened
  if (a.z > -1.0 || b.z > -0.6) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float s = uLook.x*(0.55 + 0.9*P.w), w = s*mix(1.0, 0.35 + 0.65*abs(cos(uT*(2.0 + 3.0*P.w) + P.w*40.0)), uLook.w);
  vec4 A = projectionMatrix*vec4(a, 1.0), B = projectionMatrix*vec4(b, 1.0); vec2 D = (B.xy/B.w - A.xy/A.w)*vec2(uAspect, 1.0); float L = length(D), S = s*projectionMatrix[1][1]/A.w; vec2 u = L > 1e-5 ? D/L : vec2(0.0, 1.0);
  float k = position.y*0.5 + 0.5; gl_Position = mix(A, B, k); gl_Position.xy += (u*position.y*s + vec2(u.y, -u.x)*position.x*w)*projectionMatrix[1][1]/vec2(uAspect, 1.0);
  vec3 col = mix(uA, uB, fract(P.w*7.3)); float glow = mix(uLook.y, uLook.z*(0.25 + 0.75*pow(0.5 + 0.5*sin(uT*(0.8 + P.w*2.0) + P.w*60.0), 3.0)), uNight);
  float through = pow(max(dot(to/d, uSunDir), 0.0), 3.0); // thin things light up against the sun
  vec3 lit = col*(uHaze*0.55 + uSunCol*(0.35 + 1.1*through)) + col*glow;
  float al = smoothstep(2.0, 7.0, d)*smoothstep(${Ha}.0, ${(Ha*.6).toFixed(1)}, d)*(0.14 + 0.66*S/(S + L*0.5));
  vQ = position.xy; vC = vec4(lit*al, al*(1.0 - min(glow, 1.0)));
}`,su=class{constructor(t){this.scene=t,this.n=0,this.blasts=[],this.bi=0,this.on=!1,this.camP=new w,this.camV=new w,this.biome=-1,this.k=[0,0,0,0,0,0],this.sc=new xn,this.cam=new ds;let e=new ye;e.setAttribute("position",new Pt([-1,-1,0,3,-1,0,-1,3,0],3)),this.u={...wr(),tP:{value:null},tV:{value:null},uDt:{value:0},uT:{value:0},uInit:{value:1},uHit:{value:0},uC:{value:new w},uShip:{value:new w(0,-1e4,0)},uShipV:{value:new w},uPhys:{value:new Se},uVP:{value:new Ut},uBl:{value:Array.from({length:4},()=>new Se)}};let i=new mt(e,new se({glslVersion:Ho,uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:wS}));i.frustumCulled=!1,this.sc.add(i);let n=new On;n.setAttribute("position",new Pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.g=n,this.du={...Kt,tP:this.u.tP,tV:this.u.tV,uN:{value:1},uCamV:{value:this.camV},uA:{value:new lt},uB:{value:new lt},uLook:{value:new Se(.06,0,0,0)},uShut:{value:1/90},uT:this.u.uT,uAspect:{value:1.7}},this.mesh=new mt(n,new se({uniforms:this.du,transparent:!0,depthWrite:!1,blending:Kn,blendSrc:Bn,blendDst:kn,vertexShader:ES,fragmentShader:"varying vec2 vQ; varying vec4 vC; void main(){ float r = dot(vQ, vQ); if (r > 1.0) discard; gl_FragColor = vC*smoothstep(1.0, 0.25, r); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1,t.add(this.mesh)}size(t){if(t===this.n||(this.n=t,this.a?.dispose(),this.b?.dispose(),this.a=this.b=null,!t))return;let e=()=>new ei(t,t,{count:2,type:Gi,minFilter:Re,magFilter:Re,generateMipmaps:!1,depthBuffer:!1});this.a=e(),this.b=e(),this.du.uN.value=t,this.g.instanceCount=t*t,this.u.uInit.value=1}blast(t,e){let i=this.blasts[this.bi=(this.bi+1)%4]||(this.blasts[this.bi]={p:new w,w:0});i.p.copy(t),i.w=e}update(t,e,i,n,r,a,o){if(this.mesh.visible=!!this.n&&o,!this.n||!o)return;let l=bS[Ui[a].id],c=this.u,h=this.du,d=this.biome<0?1:1-Math.exp(-n*.8);if(this.biome=a,this.k=this.k.map((u,f)=>u+(l[f+2]-u)*d),h.uA.value.lerp(jm.set(l[0]),d),h.uB.value.lerp(jm.set(l[1]),d),h.uLook.value.set(this.k[0],this.k[3],this.k[4],this.k[5]),c.uPhys.value.set(this.k[1],this.k[2],0,0),h.uAspect.value=i.aspect,iu.setFromMatrixPosition(i.matrixWorld),n>0&&(nu.subVectors(iu,this.camP).divideScalar(n),nu.length()>1500&&nu.set(0,0,0),this.camV.copy(nu)),this.camP.copy(iu),!(n<=0)){c.uC.value.copy(iu),c.uDt.value=Math.min(n,.05),c.uT.value=(c.uT.value+n)%1e3,c.uShip.value.copy(r.pos),c.uShipV.value.copy(r.vel);for(let u=0;u<4;u++){let f=this.blasts[u],m=c.uBl.value[u];f?.w?(m.set(f.p.x,f.p.y,f.p.z,f.w),f.w=0):m.w=0}c.uHit.value=e.rt?.depthTexture&&this.ready?1:0,c.tDepth.value=e.rt?.depthTexture,c.tP.value=this.a.textures[0],c.tV.value=this.a.textures[1],t.setRenderTarget(this.b),t.render(this.sc,this.cam),[this.a,this.b]=[this.b,this.a],c.tP.value=this.a.textures[0],c.tV.value=this.a.textures[1],c.uInit.value=0}}seen(t,e){Er(this.u,e),this.u.uVP.value.copy(t.vp),this.ready=!0}},jm=new lt,iu=new w,nu=new w;var ru=class{constructor(t){this.root=t,this.cv=t.querySelector("canvas"),this.c=this.cv.getContext("2d"),this.info=t.querySelector(".info"),this.go=t.querySelector(".go"),this.x=this.z=0,this.k=.055;let e=null,i=0;this.cv.addEventListener("pointerdown",n=>{e=[n.clientX,n.clientY],i=0,this.cv.setPointerCapture(n.pointerId)}),this.cv.addEventListener("pointermove",n=>{if(!e)return;let r=n.clientX-e[0],a=n.clientY-e[1];i+=Math.abs(r)+Math.abs(a),e=[n.clientX,n.clientY],this.x-=r/this.k,this.z-=a/this.k,this.draw()}),this.cv.addEventListener("pointerup",n=>{e=null,i<6&&this.click(n)}),this.cv.addEventListener("wheel",n=>{n.preventDefault(),this.k=Ct(this.k*Math.exp(-n.deltaY*.0012),.012,.16),this.draw()},{passive:!1}),this.go.addEventListener("click",()=>this.sel&&g.travel(this.sel))}open(){this.x=g.player.pos.x,this.z=g.player.pos.z,this.sel=null,this.size(),this.pickInfo(),this.draw()}size(){let t=Math.min(devicePixelRatio||1,2),e=this.cv.getBoundingClientRect();this.W=e.width,this.H=e.height,this.cv.width=e.width*t,this.cv.height=e.height*t,this.c.setTransform(t,0,0,t,0,0)}at(t,e){return[(t-this.x)*this.k+this.W/2,(e-this.z)*this.k+this.H/2]}docks(){return["0,0",...Object.keys(g.save.freed)].map(t=>g.world.info(...t.split(",").map(Number)))}click(t){let e=this.cv.getBoundingClientRect(),i=t.clientX-e.left,n=t.clientY-e.top;this.sel=null;for(let r of this.docks()){let[a,o]=this.at(r.x,r.z);Math.hypot(a-i,o-n)<24&&(this.sel=r.key)}if(!this.sel){let r={x:this.x+(i-this.W/2)/this.k,z:this.z+(n-this.H/2)/this.k},a=g.save.waypoint;g.save.waypoint=a&&Math.hypot(a.x-r.x,a.z-r.z)*this.k<16?null:r}g.audio.ui(),this.pickInfo(),this.draw()}pickInfo(){let t=this.sel&&g.world.info(...this.sel.split(",").map(Number)),e=g.enemies.hot>0;this.info.textContent=t?e?`${t.name}. You cannot travel while enemies are close.`:t.name:"Click open sky to set a waypoint, or a dock to travel there. Drag to move, scroll to zoom.",this.go.hidden=!t||e}draw(){let t=this.c,{W:e,H:i,k:n}=this;t.fillStyle="#efe2c6",t.fillRect(0,0,e,i),t.textAlign="center",t.textBaseline="middle",t.strokeStyle="rgba(64,92,104,.16)",t.lineWidth=1;let r=Qi*2;for(let d=Math.floor((this.x-e/2/n)/r)*r;d<this.x+e/2/n;d+=r){let[u]=this.at(d,0);t.beginPath(),t.moveTo(u,0),t.lineTo(u,i),t.stroke()}for(let d=Math.floor((this.z-i/2/n)/r)*r;d<this.z+i/2/n;d+=r){let[,u]=this.at(0,d);t.beginPath(),t.moveTo(0,u),t.lineTo(e,u),t.stroke()}for(let d in g.save.explored){let u=g.world.info(...d.split(",").map(Number)),[f,m]=this.at(u.x,u.z);if(f<-60||m<-60||f>e+60||m>i+60)continue;if(u.runway){t.fillStyle="#4c5159",t.strokeStyle="#fffaf0",t.lineWidth=1.5;let p=Math.max(5,46*n),x=Math.max(20,480*n);t.fillRect(f-p/2,m-x/2,p,x),t.strokeRect(f-p/2,m-x/2,p,x);continue}if(u.kind==="void"){t.fillStyle="rgba(64,92,104,.35)";for(let p=0;p<4;p++)t.beginPath(),t.arc(f+Math.cos(p*2+u.r*6)*260*n,m+Math.sin(p*2.6+u.r*6)*260*n,Math.max(1,34*n),0,ot),t.fill();continue}if(u.kind==="arch"){t.strokeStyle="#6b5a50",t.lineWidth=Math.max(2,46*n),t.beginPath(),t.arc(f,m,Math.max(3,120*u.scale*n),0,ot),t.stroke();continue}let y=(u.kind==="haven"?g.world.havenArch:g.world.shapes[u.biome][u.arch]).shape;t.beginPath();for(let p=0;p<=28;p++){let x=p/28*ot,_=y.edge(Math.cos(x),Math.sin(x))*u.scale*n,S=x-u.rot;t.lineTo(f+Math.cos(S)*_,m+Math.sin(S)*_)}t.fillStyle=Ui[u.biome].map,t.fill(),t.strokeStyle="#3c4a50",t.lineWidth=1.5,t.stroke()}let a=(d,u,f,m,y)=>{t.fillStyle=f,t.strokeStyle="#fffaf0",t.lineWidth=2.5,t.beginPath(),t.moveTo(d,u-m),t.lineTo(d+m,u),t.lineTo(d,u+m),t.lineTo(d-m,u),t.closePath(),t.stroke(),t.fill(),y&&(t.font='700 17px "Barlow Condensed", sans-serif',t.lineWidth=4,t.strokeStyle="#efe2c6",t.strokeText(y,d,u-m-12),t.fillStyle="#1d2f38",t.fillText(y,d,u-m-12))},o=g.missions.sp;o&&g.save.stage===2&&a(...this.at(o.x,o.z),"#cf3a28",9,o.name);for(let d of this.docks()){let u=this.at(d.x,d.z);this.sel===d.key&&(t.strokeStyle="#1d2f38",t.lineWidth=2,t.beginPath(),t.arc(...u,19,0,ot),t.stroke()),a(...u,"#0f8f88",9,d.name)}g.missions.boss&&a(...this.at(g.missions.boss.pos.x,g.missions.boss.pos.z),"#cf3a28",12,"Carrier Vesper");let l=g.save.waypoint;if(l){let[d,u]=this.at(l.x,l.z);t.strokeStyle="#1d2f38",t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.moveTo(...this.at(g.player.pos.x,g.player.pos.z)),t.lineTo(d,u),t.stroke(),t.setLineDash([]),a(d,u,"#1d2f38",7,"Waypoint")}let[c,h]=this.at(g.player.pos.x,g.player.pos.z);t.save(),t.translate(c,h),t.rotate(-g.player.yaw),t.fillStyle="#e0562f",t.strokeStyle="#fffaf0",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,-14),t.lineTo(9,10),t.lineTo(0,5),t.lineTo(-9,10),t.closePath(),t.stroke(),t.fill(),t.restore()}};var ll=new Set,au=new Set,ou=0,lu=0,tg=0,eg=0,cl=!1,hl=!1,Qm=[],er={locked:!1,free:!1};function ig(s,t){addEventListener("keydown",e=>{e.target.matches?.("input,select")||(["Space","Tab","ArrowUp","ArrowDown"].includes(e.code)&&g.state==="play"&&e.preventDefault(),e.repeat||(ll.add(e.code),au.add(e.code),t(e.code)))}),addEventListener("keyup",e=>ll.delete(e.code)),addEventListener("blur",()=>{ll.clear(),cl=hl=!1}),addEventListener("mousemove",e=>{er.locked&&(ou+=Ct(e.movementX,-250,250),lu+=Ct(e.movementY,-250,250)),tg=e.clientX/innerWidth*2-1,eg=e.clientY/innerHeight*2-1}),addEventListener("mousedown",e=>{g.state==="play"&&(e.button===0&&(cl=!0),e.button===2&&(hl=!0))}),addEventListener("mouseup",e=>{e.button===0&&(cl=!1),e.button===2&&(hl=!1)}),addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{er.locked=document.pointerLockElement===s})}var pf=()=>{ll.clear(),au.clear(),cl=hl=!1,ou=lu=0},Va=s=>Math.abs(s)<.14?0:Math.sign(s)*((Math.abs(s)-.14)/.86)**1.6;function ng(s){let t=(...r)=>r.some(a=>ll.has(a)),e=(...r)=>r.some(a=>au.has(a)),i={mx:ou,my:lu,ax:0,ay:0,thr:(t("KeyW")?1:0)-(t("KeyS")?1:0),strafe:(t("KeyD")?1:0)-(t("KeyA")?1:0),lift:0,boost:t("ShiftLeft","ShiftRight"),brake:t("Space"),fire:cl||t("Enter"),lock:hl||t("KeyX"),roll:(e("KeyE")?1:0)-(e("KeyQ")?1:0),pulse:e("KeyR")};i.ax+=(t("ArrowRight")?1:0)-(t("ArrowLeft")?1:0),i.ay+=(t("ArrowDown")?1:0)-(t("ArrowUp")?1:0),er.free&&!i.ax&&!i.ay&&(i.ax=Va(tg)*1.5,i.ay=Va(eg)*1.5);let n=navigator.getGamepads?.()?.find?.(r=>r?.connected&&r.mapping==="standard");if(n){let r=n.buttons.map(o=>o.pressed),a=o=>r[o]&&!Qm[o];i.ax+=Va(n.axes[2])*1.35,i.ay+=Va(n.axes[3])*1.35,i.strafe=Ct(i.strafe+Va(n.axes[0]),-1,1),i.thr=Ct(i.thr-Va(n.axes[1]),-1,1),i.fire||=r[7],i.lock||=r[6],i.boost||=r[0],i.brake||=r[1],a(4)&&(i.roll=-1),a(5)&&(i.roll=1),i.pulse||=a(3),a(2)&&s("KeyF"),a(8)&&s("KeyM"),a(11)&&s("KeyV"),a(12)&&s("KeyT"),a(9)&&s("Escape"),Qm=r}return ou=lu=0,au.clear(),i}var sg="windshear.save.v1",rg="windshear.settings.v1",ag=s=>{try{return JSON.parse(localStorage.getItem(s))||null}catch{return null}},og=(s,t)=>{try{localStorage.setItem(s,JSON.stringify(t))}catch{}},kr=()=>({stage:0,salvage:0,up:{guns:0,missiles:0,shield:0,hull:0,engine:0},freed:{},caches:{},explored:{},dock:"0,0",kills:0,carriers:0,whales:0,tier:0,time:0,day:.315,waypoint:null}),lg=()=>{let s=ag(sg);return s?{...kr(),...s,up:{...kr().up,...s.up}}:null},cg=s=>og(sg,s),mf=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,TS={ver:2,sens:1,invert:!1,sfx:.8,music:.55,quality:"auto",view:"chase",autoMis:!0,mblur:!mf,roll:!mf,shake:!mf,fov:78},hg=()=>{let s=ag(rg)||{};return s.ver>=2||(delete s.view,s.ver=2),{...TS,...s}},cu=s=>og(rg,s),gf={guns:{name:"Cannons",text:["Harder hits, cooler barrels"],cost:[120,260,480,800],stat:s=>`${10+s*3} damage`},missiles:{name:"Missiles",text:["More tubes, more locks"],cost:[110,240,440,760],stat:s=>`${6+s*2} tubes, ${3+s} locks`},shield:{name:"Shield",text:["Stronger, faster to recover"],cost:[110,250,460,780],stat:s=>`${100+s*30} shield`},hull:{name:"Hull",text:["Thicker plating"],cost:[90,210,400,700],stat:s=>`${100+s*30} hull`},engine:{name:"Engine",text:["Higher speed, longer boost"],cost:[100,230,430,740],stat:s=>`${Math.round((150+s*11)*3.6)} km/h cruise`}};var Ri=s=>document.querySelector(s),Wa=Ri("#gl"),Mf=document.body,AS=new URLSearchParams(location.search);g.settings=hg();var Tn,en,tn,Oe,Ga,An,uu,mg,zr=lg(),xf=0,vf="title",fn=1,Rs=0,ug=1.2,gg=0,fu=s=>{Mf.dataset.screen=s},gi=(s,t=s)=>{g.state=s,fu(t);let e=document.querySelector(`#${t} .main`);e&&!e.hidden?e.focus({preventScroll:!0}):document.activeElement?.blur?.()},yf={low:{px:.62,shadow:0,msaa:0,vol:!1,sim:64,grass:!1},medium:{px:.85,shadow:1024,msaa:0,vol:!0,sim:128,grass:!0},high:{px:1.25,shadow:2048,msaa:4,vol:!0,sim:224,grass:!0},auto:{px:1,shadow:1024,msaa:0,vol:!0,sim:160,grass:!0}},xg=yf.auto,_e={k:.8,cap:1,hold:2,wait:0,calm:0,bad:0,late:0,all:0,t:0};function du(){let s=xg=yf[g.settings.quality]||yf.auto,t=innerWidth,e=innerHeight,i=Math.min(devicePixelRatio||1,s.px>1?1.5:1)*s.px;g.settings.quality==="auto"&&(i*=_e.k),Tn.setSize(t,e,!1),en.setSize(t*i,e*i,s.msaa),g.sim.size(s.sim),g.grass=s.grass,s.vol||(vs.uSunOn.value=0);let n=g.atm.sun;n.castShadow!==!!s.shadow&&(n.castShadow=!!s.shadow),s.shadow&&n.shadow.mapSize.x!==s.shadow&&(n.shadow.mapSize.set(s.shadow,s.shadow),n.shadow.map?.dispose(),n.shadow.map=null)}function RS(s){if(g.settings.quality!=="auto"||document.hidden||(_e.all++,s>.0215&&_e.late++,_e.t+=s,_e.t<1))return;let t=_e.late/_e.all,e=_e.k;_e.t=_e.late=_e.all=0,_e.wait-=1,!(_e.hold-- >0)&&(t>.1?(_e.calm=0,(++_e.bad>1||t>.3)&&(_e.cap=Math.max(.5,e*.96),_e.wait=30,_e.k=Math.max(.5,e*(t>.3?.84:.91)),_e.bad=0)):(_e.bad=0,_e.wait<=0&&(_e.cap=Math.min(1,_e.cap*1.08),_e.wait=30),t<.03&&++_e.calm>2&&(_e.calm=0,_e.k=Math.min(_e.cap,e*1.07))),Math.abs(_e.k-e)>.015?(_e.hold=1,du()):_e.k=e)}function dg(){let s=innerWidth,t=innerHeight;Wa.width=s,Wa.height=t,Oe.aspect=s/t,Oe.updateProjectionMatrix(),Ga.resize(s/t),An.resize(s,t),du(),g.state==="map"&&(uu.size(),uu.draw())}function ir(){if(er.free)return;let s;try{s=Wa.requestPointerLock({unadjustedMovement:!0})}catch{s=null}let t=()=>{if(g.state==="play"){if(++gg>3){er.free=!0;return}gi("pause","click")}};s?.catch?.(e=>{e?.name==="NotSupportedError"?Wa.requestPointerLock()?.catch?.(t):t()})}var Hr=()=>{document.pointerLockElement&&document.exitPointerLock()};g.persist=()=>{g.save.day=g.atm.t,cg(g.save),zr=g.save};function hu(s,t){g.save=s,g.audio.start(),g.time=0,g.combat.clear(),g.enemies.clear(),An.reset(),An.shown=s.salvage,g.missions.stop();for(let e of[...g.world.cells.keys()])g.world.unload(e);g.world.key=null,g.world.lastBiome=void 0,g.atm.t=s.day,g.state="play",g.player.reset(),g.player.place(g.world.dockSpot(s.stage===0?"0,0":s.dock)),en.cut=!0,g.world.update(0,g.player.pos,!0),fn=1,Rs=0,gi("play"),g.missions.begin(),ir(),t&&An.place("Haven"),g.persist()}function CS(){g.combat.clear(),g.enemies.clear(),g.missions.stop(),An.reset(),gi("title"),vg(),g.world.update(0,new w(0,200,0),!0),fn=1,Rs=0}function vg(){let s=Ri("[data-do=continue]"),t=Ri("[data-do=new]");s.hidden=!zr,t.classList.toggle("main",!zr),Ri("#title .ask").hidden=!0}g.onDeath=()=>{let s=Math.floor(g.save.salvage*.2);g.save.salvage-=s,g.persist(),g.state="dead",Ri("#dead p").textContent=(s?`${s} salvage went down with her. `:"")+`Ines has another hull waiting at ${g.world.info(...g.save.dock.split(",").map(Number)).name}.`,setTimeout(()=>{g.state==="dead"&&(Hr(),gi("dead"))},1500)};function yg(){g.combat.clear(),g.enemies.clear(),g.missions.stop(),An.reset(),g.player.reset(),g.player.place(g.world.dockSpot(g.save.stage===0?"0,0":g.save.dock)),en.cut=!0;for(let s of[...g.world.cells.keys()])g.world.unload(s);g.world.key=null,g.world.update(0,g.player.pos,!0),fn=1,Rs=0,gi("play"),ir(),g.missions.begin()}g.onWin=()=>{if(g.state!=="play")return;let s=g.save,t=Math.round(s.time/60);Ri(".tally").innerHTML=[["Enemies destroyed",s.kills],["Spires taken",Object.keys(s.freed).length],["Flight time",`${t} min`]].map(([e,i])=>`<li>${e}<b>${i}</b></li>`).join(""),Hr(),gi("pause","win"),g.audio.chime()};g.travel=s=>{fn=1,Rs=0,g.save.dock=s,g.player.place(g.world.dockSpot(s)),en.cut=!0,g.combat.clear(),g.enemies.clear(),g.world.update(0,g.player.pos,!0),gi("play"),ir()};function _g(s){g.save.dock=s.key,g.player.refit(),g.combat.clear(),g.player.place(g.world.dockSpot(s.key,!s.runway)),en.cut=!0,g.player.vel.set(0,0,0),g.persist(),g.audio.chime(),Hr(),fn=.9,Rs=0,Ri("#dock h2").textContent=s.name+" dock",Ri("#dock .say").textContent="Repaired and rearmed. Your flight is saved.",Mg(),gi("dock")}function Mg(){let s=g.save;Ri(".purse b").textContent=s.salvage,Ri(".shop").innerHTML=Object.entries(gf).map(([t,e])=>{let i=s.up[t],n=i>=4,r=e.cost[i];return`<li><span><b>${e.name}</b><span class="pips">${[0,1,2,3].map(a=>`<i class="${a<i?"on":""}"></i>`).join("")}</span></span><small>${e.stat(i)}${n?"":` \u2192 ${e.stat(i+1)}`}</small><button data-up="${t}" ${n||s.salvage<r?"disabled":""} aria-label="Upgrade ${e.name}${n?", complete":` for ${r} salvage`}">${n?"Complete":r}</button></li>`}).join("")}var Sg={continue:()=>zr&&hu(zr),new:()=>{zr?Ri("#title .ask").hidden=!1:hu(kr(),!0)},"new-yes":()=>hu(kr(),!0),"new-no":()=>{Ri("#title .ask").hidden=!0},settings:()=>{vf=Mf.dataset.screen,PS()},"settings-done":()=>{cu(g.settings),fu(vf),document.querySelector(`#${vf} .main`)?.focus()},resume:()=>{gi("play"),ir()},quit:()=>{g.persist(),Hr(),CS()},undock:()=>{g.player.refit(),en.cut=!0,g.player.grounded||(g.player.vel.copy(g.player.fwd).multiplyScalar(90),g.player.throttle=.7),g.audio.boost(),gi("play"),ir()},respawn:yg,"map-close":()=>_f(),"win-close":()=>{gi("play"),ir()}};function PS(){let s=g.settings;for(let t of document.querySelectorAll("#settings [id]"))t.type==="checkbox"?t.checked=s[t.id]:t.value=s[t.id],bg(t);fu("settings")}var bg=s=>{let t=s.parentElement.querySelector("output");t&&(t.textContent={sens:e=>e.toFixed(2)+"\xD7",fov:e=>e+"\xB0",sfx:e=>Math.round(e*100)+"%",music:e=>Math.round(e*100)+"%"}[s.id](+s.value))};function IS(){g.state==="play"&&(gi("map"),Hr(),uu.open(),g.audio.ui(1))}function _f(){gi("play"),ir(),g.audio.ui()}function wg(s){if(s==="KeyM")g.state==="map"?_f():IS();else if(s==="KeyF")g.state==="play"&&An.canDock&&g.player.alive?g.enemies.hot?An.note("Cannot dock while enemies are close",!0):_g(An.canDock):g.state==="dock"&&Sg.undock();else if(s==="KeyV")g.state==="play"&&g.player.alive&&(g.settings.view=g.player.chase?"cockpit":"chase",cu(g.settings),g.player.cy=g.player.yaw,g.player.cp=g.player.pitch,g.player.camK=1,en.cut=!0,fn=.45,Rs=0,g.audio.ui(1));else if(s==="KeyT"){if(g.state==="play"){let t=g.settings.autoMis=!g.settings.autoMis;cu(g.settings),An.note(t?"Automatic missiles on":"Missiles on manual"),g.audio.ui(t?1:0)}}else(s==="Escape"||s==="KeyP")&&(g.state==="map"?_f():g.state==="play"&&(Hr(),gi("pause")))}async function LS(){let s=()=>fu("fail");if(!document.createElement("canvas").getContext("webgl2"))return s();try{Tn=new ph({canvas:Wa,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"})}catch{return s()}Tn.shadowMap.enabled=!0,Tn.shadowMap.type=xr,Tn.setPixelRatio(1),Tn.info.autoReset=!1,tn=g.scene=new xn,Oe=g.camera=new vi(g.settings.fov,innerWidth/innerHeight,1.5,16e3),Oe.rotation.order="YXZ",g.hull=Ms,g.atm=new yh(tn),en=new Sh(Tn,tn),g.movers=en.movers,g.sim=new su(tn),g.fx=new Gh(tn),g.combat=new Ih(tn),g.world=new zh(tn),g.enemies=new qh(tn),g.audio=new tu,g.missions=new eu,g.save=zr||kr(),g.player=new $h(Oe),An=g.hud=new Qh(Ri("#hud")),Ga=g.cockpit=new Zh,g.ship=new jh(tn),mg=new bh(tn),uu=new ru(Ri("#map")),await Promise.all([500,600,700].map(e=>document.fonts.load(`${e} 20px "Barlow Condensed"`)).concat(document.fonts.load('italic 800 90px "Barlow Condensed"'))).catch(()=>{}),await new Promise(e=>requestAnimationFrame(e)),await g.world.generate(e=>{Ri("#load i").style.width=e*100+"%"}),g.world.update(0,new w(0,200,0),!0),dg(),addEventListener("resize",dg),g.atm.update(0,Oe.position,300);let t=[Th,Ah,Rh,Qo].map(e=>{let i=new mt(e(),Ms);return i.position.set(0,-400,0),i.castShadow=!0,tn.add(i),i});Tn.compile(tn,Oe),t.forEach(e=>tn.remove(e)),ig(Wa,wg),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement?gg=0:g.state==="play"&&!er.free&&gi("pause")}),document.addEventListener("click",e=>{let i=e.target.closest("[data-do],[data-up]");if(Mf.dataset.screen==="click"){gi("play"),ir();return}if(i){if(g.audio.start(),i.dataset.up){let n=i.dataset.up,r=gf[n],a=r.cost[g.save.up[n]];g.save.salvage>=a&&(g.save.salvage-=a,g.save.up[n]++,g.player.refit(),g.persist(),g.audio.buy(),Mg(),Ri(`[data-up=${n}]`).focus());return}g.audio.ui(1),Sg[i.dataset.do]?.()}}),Ri("#settings").addEventListener("input",e=>{let i=e.target,n=g.settings;n[i.id]=i.type==="checkbox"?i.checked:i.type==="range"?+i.value:i.value,bg(i),g.audio.vol(),i.id==="quality"&&(_e.k=.8,_e.cap=1,du())}),addEventListener("beforeunload",()=>{g.state!=="title"&&g.persist()}),document.addEventListener("visibilitychange",()=>{document.hidden&&g.state==="play"&&(Hr(),gi("pause"))}),gi("title"),vg(),requestAnimationFrame(Eg),AS.has("debug")&&(window.G=Object.assign(g,{renderer:Tn,post:en,cockpit:Ga,inputState:er,begin:hu,newSave:kr,auto:_e,dockAt:_g,step:Tg,setState:gi,respawn:yg,applyQuality:du}))}var fg=0;function Eg(s){requestAnimationFrame(Eg);let t=Math.min(.1,(s-fg)/1e3||.016);fg=s,!g.manual&&(RS(t),Tg(t))}function Tg(s){let t=Math.min(s,.05),e=g.player,i=g.state;g.slow>0?(g.slow-=s,t*=.35):g.slow=0;let n=i==="play"||i==="dead";fn=fn>Rs?Math.max(Rs,fn-s*ug):Math.min(Rs,fn+s*ug);let r=e.pos;if(n){g.time+=t;let d=ng(wg);g.bot&&Object.assign(d,g.bot(t)),e.update(t,d),g.world.update(t,e.pos),g.enemies.update(t),(g.state==="play"||i==="dead")&&(g.combat.update(t),g.missions.update(t)),e.view(t),e.alive&&g.ship.update(t,e),g.fx.update(t,Oe.position)}else if(i==="title"){g.time+=t;let d=performance.now()*25e-6+.9;Oe.position.set(Math.sin(d)*900,330+Math.sin(d*3)*60,Math.cos(d)*900),Oe.fov=55,Oe.updateProjectionMatrix(),Oe.lookAt(-120*Math.cos(d),150,120*Math.sin(d)),r=Oe.position.clone().multiplyScalar(.3),g.world.update(t,r),Oe.updateMatrixWorld();let u=performance.now()*.001;g.ship.stand(t,0,null,0),g.ship.pose(pg.set(7+Math.sin(u*.35)*1.2,4.6+Math.sin(u*.6)*.5,-31).applyMatrix4(Oe.matrixWorld),Math.atan2(-Math.cos(d),Math.sin(d))-.5,.05+Math.sin(u*.6)*.03,-.3+Math.sin(u*.45)*.1,.9),g.fx.update(t,Oe.position),pf()}else pf(),i==="dock"&&(e.orbit(t),e.shake=0,g.time+=t,g.world.update(t,e.pos));let a=i!=="title"&&i!=="dock"&&!e.chase;g.ship.show(i==="title"||(i==="dock"||e.chase)&&e.alive),Oe.updateMatrixWorld();let o=i==="pause"||i==="map";o||(g.atm.update(i==="title"?t*.3:t,pg.copy(r).addScaledVector(e.fwd,i==="title"?0:260),Oe.position.y),g.world.clouds.update(Oe.position),mg.update(Oe.position),xf=ie(xf,i==="title"?0:g.world.clouds.density(Oe.position),3,t)),g.audio.update(s);let l=en.u;l.uT.value=g.time%100;let c=i!=="title";if(c&&!o&&Ga.update(t,e,g.atm,xf),i==="dock"&&(e.grounded?(g.ship.pose(e.pos,e.yaw,0,0,0),g.ship.stand(t,1,e.deckY,0)):(g.ship.pose(e.pos,e.yaw,0,Math.sin(g.time*.8)*.02,.12),g.ship.stand(t,0,null,0))),l.uHurt.value=c?e.hurtFx:0,l.uShield.value=c?e.shieldFx:0,l.uLow.value=c&&e.alive?Ct((.34-e.hull/e.maxHull)*3,0,1):i==="dead"?1:0,l.uFade.value=i==="dead"?Math.min(.55,fn+.35):fn*fn,l.uFadeCol.value.set(i==="dead"?2755592:15984335),g.norender)return;Tn.info.reset(),Tn.shadowMap.enabled&&(g.atm.sun.shadow.autoUpdate=!o);let h=o?0:t;g.sim.update(Tn,en,Oe,h,i==="title"?DS:e,g.world.biomeAt(Oe.position),Oe.position.y>-560),en.render({scene:tn,cam:Oe,over:a&&e.alive?[Ga.scene,Ga.cam]:null,dt:h,vol:xg.vol,blur:g.settings.mblur,atm:g.atm,focus:r}),g.sim.seen(en,Oe),An.draw(s)}var pg=new w,DS={pos:new w(0,-1e4,0),vel:new w};LS();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const va="180",Ol=0,Wa=1,Bl=2,nl=1,kl=2,bn=3,Hn=0,Ut=1,bt=2,On=0,Di=1,ii=2,Xa=3,Ya=4,Hl=5,ti=100,Gl=101,Vl=102,Wl=103,Xl=104,Yl=200,ql=201,$l=202,Kl=203,Pr=204,Lr=205,Zl=206,jl=207,Jl=208,Ql=209,ec=210,tc=211,nc=212,ic=213,sc=214,Ir=0,Dr=1,Ur=2,zi=3,zr=4,Nr=5,Fr=6,Or=7,il=0,rc=1,ac=2,Bn=0,oc=1,lc=2,cc=3,sl=4,hc=5,dc=6,fc=7,rl=300,Ni=301,Fi=302,Br=303,kr=304,Ys=306,ai=1e3,fn=1001,Hr=1002,Yt=1003,uc=1004,ds=1005,un=1006,Zs=1007,si=1008,gn=1009,al=1010,ol=1011,es=1012,ya=1013,oi=1014,pn=1015,rs=1016,Sa=1017,wa=1018,ts=1020,ll=35902,cl=35899,hl=1021,dl=1022,rn=1023,ns=1026,is=1027,ba=1028,Ea=1029,fl=1030,Ta=1031,Aa=1033,Ns=33776,Fs=33777,Os=33778,Bs=33779,Gr=35840,Vr=35841,Wr=35842,Xr=35843,Yr=36196,qr=37492,$r=37496,Kr=37808,Zr=37809,jr=37810,Jr=37811,Qr=37812,ea=37813,ta=37814,na=37815,ia=37816,sa=37817,ra=37818,aa=37819,oa=37820,la=37821,ca=36492,ha=36494,da=36495,fa=36283,ua=36284,pa=36285,ma=36286,pc=3200,mc=3201,ul=0,gc=1,Nn="",Ot="srgb",Oi="srgb-linear",Vs="linear",it="srgb",di=7680,qa=519,xc=512,_c=513,Mc=514,pl=515,vc=516,yc=517,Sc=518,wc=519,$a=35044,Ka=35048,Za="300 es",mn=2e3,Ws=2001;class ki{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],js=Math.PI/180,ga=180/Math.PI;function as(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[a&255]+Tt[a>>8&255]+Tt[a>>16&255]+Tt[a>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function Xe(a,e,t){return Math.max(e,Math.min(t,a))}function bc(a,e){return(a%e+e)%e}function Js(a,e,t){return(1-t)*a+t*e}function Vi(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ft(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[r+0],f=s[r+1],m=s[r+2],x=s[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-o;const p=l*u+c*f+h*m+d*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,p*M);g=Math.sin(g*A)/T,o=Math.sin(o*A)/T}const v=o*M;if(l=l*g+u*v,c=c*g+f*v,h=h*g+m*v,d=d*g+x*v,g===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r],u=s[r+1],f=s[r+2],m=s[r+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),f=l(i/2),m=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,r=this._w;let o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ja.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ja.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),h=2*(o*t-s*i),d=2*(s*n-r*t);return this.x=t+l*c+r*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qs.copy(this).projectOnVector(e),this.sub(Qs)}reflect(e){return this.sub(Qs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qs=new U,ja=new Vn;class Fe{constructor(e,t,n,i,s,r,o,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,l,c)}set(e,t,n,i,s,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],M=i[1],y=i[4],v=i[7],T=i[2],A=i[5],E=i[8];return s[0]=r*x+o*M+l*T,s[3]=r*g+o*y+l*A,s[6]=r*p+o*v+l*E,s[1]=c*x+h*M+d*T,s[4]=c*g+h*y+d*A,s[7]=c*p+h*v+d*E,s[2]=u*x+f*M+m*T,s[5]=u*g+f*y+m*A,s[8]=u*p+f*v+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,u=o*l-h*s,f=c*s-r*l,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*r)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(er.makeScale(e,t)),this}rotate(e){return this.premultiply(er.makeRotation(-e)),this}translate(e,t){return this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const er=new Fe;function ml(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Xs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Ec(){const a=Xs("canvas");return a.style.display="block",a}const Ja={};function ss(a){a in Ja||(Ja[a]=!0,console.warn(a))}function Tc(a,e,t){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Qa=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eo=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ac(){const a={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===it&&(i.r=Rn(i.r),i.g=Rn(i.g),i.b=Rn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===it&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?Vs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[Oi]:{primaries:e,whitePoint:n,transfer:Vs,toXYZ:Qa,fromXYZ:eo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Qa,fromXYZ:eo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),a}const je=Ac();function Rn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ui(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let fi;class Rc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fi===void 0&&(fi=Xs("canvas")),fi.width=e.width,fi.height=e.height;const i=fi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Rn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cc=0;class Ra{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(tr(i[r].image)):s.push(tr(i[r]))}else s=tr(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function tr(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Rc.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pc=0;const nr=new U;class Rt extends ki{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=fn,i=fn,s=un,r=si,o=rn,l=gn,c=Rt.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pc++}),this.uuid=as(),this.name="",this.source=new Ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=rl;Rt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,i=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,v=(f+1)/2,T=(p+1)/2,A=(h+u)/4,E=(d+x)/4,P=(m+g)/4;return y>v&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=E/n):v>T?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=A/i,s=P/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=E/s,i=P/s),this.set(n,i,s,t),this}let M=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lc extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const i={width:e,height:t,depth:n.depth},s=new Rt(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ra(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends Lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gl extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ic extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ci{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,en):en.fromBufferAttribute(s,r),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fs.copy(n.boundingBox)),fs.applyMatrix4(e.matrixWorld),this.union(fs)}const i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wi),us.subVectors(this.max,Wi),ui.subVectors(e.a,Wi),pi.subVectors(e.b,Wi),mi.subVectors(e.c,Wi),Cn.subVectors(pi,ui),Pn.subVectors(mi,pi),Yn.subVectors(ui,mi);let t=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Yn.z,Yn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Yn.z,0,-Yn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Yn.y,Yn.x,0];return!ir(t,ui,pi,mi,us)||(t=[1,0,0,0,1,0,0,0,1],!ir(t,ui,pi,mi,us))?!1:(ps.crossVectors(Cn,Pn),t=[ps.x,ps.y,ps.z],ir(t,ui,pi,mi,us))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _n=[new U,new U,new U,new U,new U,new U,new U,new U],en=new U,fs=new ci,ui=new U,pi=new U,mi=new U,Cn=new U,Pn=new U,Yn=new U,Wi=new U,us=new U,ps=new U,qn=new U;function ir(a,e,t,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){qn.fromArray(a,s);const o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Dc=new ci,Xi=new U,sr=new U;class os{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dc.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xi.subVectors(e,this.center);const t=Xi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Xi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xi.copy(e.center).add(sr)),this.expandByPoint(Xi.copy(e.center).sub(sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Mn=new U,rr=new U,ms=new U,Ln=new U,ar=new U,gs=new U,or=new U;class Uc{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){rr.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(rr);const s=e.distanceTo(t)*.5,r=-this.direction.dot(ms),o=Ln.dot(this.direction),l=-Ln.dot(ms),c=Ln.lengthSq(),h=Math.abs(1-r*r);let d,u,f,m;if(h>0)if(d=r*l-o,u=r*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-r*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(r*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(rr).addScaledVector(ms,u),f}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);const n=Mn.dot(this.direction),i=Mn.dot(Mn)-n*n,s=e.radius*e.radius;if(i>s)return null;const r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,i,s){ar.subVectors(t,e),gs.subVectors(n,e),or.crossVectors(ar,gs);let r=this.direction.dot(or),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ln.subVectors(this.origin,e);const l=o*this.direction.dot(gs.crossVectors(Ln,gs));if(l<0)return null;const c=o*this.direction.dot(ar.cross(Ln));if(c<0||l+c>r)return null;const h=-o*Ln.dot(or);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,i,s,r,o,l,c,h,d,u,f,m,x,g){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,l,c,h,d,u,f,m,x,g)}set(e,t,n,i,s,r,o,l,c,h,d,u,f,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/gi.setFromMatrixColumn(e,0).length(),s=1/gi.setFromMatrixColumn(e,1).length(),r=1/gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=r*h,f=r*d,m=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*o,t[4]=m*o-f,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=f*o-m,t[6]=x+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*o,t[4]=-r*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=r*h,t[9]=x-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,f=r*d,m=o*h,x=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,f=r*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){const u=r*l,f=r*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=r*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zc,e,Nc)}lookAt(e,t,n){const i=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),In.crossVectors(n,Vt),In.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),In.crossVectors(n,Vt)),In.normalize(),xs.crossVectors(Vt,In),i[0]=In.x,i[4]=xs.x,i[8]=Vt.x,i[1]=In.y,i[5]=xs.y,i[9]=Vt.y,i[2]=In.z,i[6]=xs.z,i[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],y=n[7],v=n[11],T=n[15],A=i[0],E=i[4],P=i[8],S=i[12],_=i[1],C=i[5],I=i[9],z=i[13],V=i[2],X=i[6],k=i[10],q=i[14],H=i[3],Q=i[7],he=i[11],Se=i[15];return s[0]=r*A+o*_+l*V+c*H,s[4]=r*E+o*C+l*X+c*Q,s[8]=r*P+o*I+l*k+c*he,s[12]=r*S+o*z+l*q+c*Se,s[1]=h*A+d*_+u*V+f*H,s[5]=h*E+d*C+u*X+f*Q,s[9]=h*P+d*I+u*k+f*he,s[13]=h*S+d*z+u*q+f*Se,s[2]=m*A+x*_+g*V+p*H,s[6]=m*E+x*C+g*X+p*Q,s[10]=m*P+x*I+g*k+p*he,s[14]=m*S+x*z+g*q+p*Se,s[3]=M*A+y*_+v*V+T*H,s[7]=M*E+y*C+v*X+T*Q,s[11]=M*P+y*I+v*k+T*he,s[15]=M*S+y*z+v*q+T*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*f-n*l*f)+x*(+t*l*f-t*c*u+s*r*u-i*r*f+i*c*h-s*l*h)+g*(+t*c*d-t*o*f-s*r*d+n*r*f+s*o*h-n*c*h)+p*(-i*o*h-t*l*d+t*o*u+i*r*d-n*r*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],M=d*g*c-x*u*c+x*l*f-o*g*f-d*l*p+o*u*p,y=m*u*c-h*g*c-m*l*f+r*g*f+h*l*p-r*u*p,v=h*x*c-m*d*c+m*o*f-r*x*f-h*o*p+r*d*p,T=m*d*l-h*x*l-m*o*u+r*x*u+h*o*g-r*d*g,A=t*M+n*y+i*v+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return e[0]=M*E,e[1]=(x*u*s-d*g*s-x*i*f+n*g*f+d*i*p-n*u*p)*E,e[2]=(o*g*s-x*l*s+x*i*c-n*g*c-o*i*p+n*l*p)*E,e[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*f-n*l*f)*E,e[4]=y*E,e[5]=(h*g*s-m*u*s+m*i*f-t*g*f-h*i*p+t*u*p)*E,e[6]=(m*l*s-r*g*s-m*i*c+t*g*c+r*i*p-t*l*p)*E,e[7]=(r*u*s-h*l*s+h*i*c-t*u*c-r*i*f+t*l*f)*E,e[8]=v*E,e[9]=(m*d*s-h*x*s-m*n*f+t*x*f+h*n*p-t*d*p)*E,e[10]=(r*x*s-m*o*s+m*n*c-t*x*c-r*n*p+t*o*p)*E,e[11]=(h*o*s-r*d*s-h*n*c+t*d*c+r*n*f-t*o*f)*E,e[12]=T*E,e[13]=(h*x*i-m*d*i+m*n*u-t*x*u-h*n*g+t*d*g)*E,e[14]=(m*o*i-r*x*i-m*n*l+t*x*l+r*n*g-t*o*g)*E,e[15]=(r*d*i-h*o*i+h*n*l-t*d*l-r*n*u+t*o*u)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,h=r+r,d=o+o,u=s*c,f=s*h,m=s*d,x=r*h,g=r*d,p=o*d,M=l*c,y=l*h,v=l*d,T=n.x,A=n.y,E=n.z;return i[0]=(1-(x+p))*T,i[1]=(f+v)*T,i[2]=(m-y)*T,i[3]=0,i[4]=(f-v)*A,i[5]=(1-(u+p))*A,i[6]=(g+M)*A,i[7]=0,i[8]=(m+y)*E,i[9]=(g-M)*E,i[10]=(1-(u+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=gi.set(i[0],i[1],i[2]).length();const r=gi.set(i[4],i[5],i[6]).length(),o=gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],tn.copy(this);const c=1/s,h=1/r,d=1/o;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=d,tn.elements[9]*=d,tn.elements[10]*=d,t.setFromRotationMatrix(tn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=mn,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let m,x;if(l)m=s/(r-s),x=r*s/(r-s);else if(o===mn)m=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===Ws)m=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=mn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let m,x;if(l)m=1/(r-s),x=r/(r-s);else if(o===mn)m=-2/(r-s),x=-(r+s)/(r-s);else if(o===Ws)m=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gi=new U,tn=new tt,zc=new U(0,0,0),Nc=new U(1,1,1),In=new U,xs=new U,Vt=new U,to=new tt,no=new Vn;class Qt{constructor(e=0,t=0,n=0,i=Qt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return to.makeRotationFromQuaternion(e),this.setFromRotationMatrix(to,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return no.setFromEuler(this),this.setFromQuaternion(no,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qt.DEFAULT_ORDER="XYZ";class xl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fc=0;const io=new U,xi=new Vn,vn=new tt,_s=new U,Yi=new U,Oc=new U,Bc=new Vn,so=new U(1,0,0),ro=new U(0,1,0),ao=new U(0,0,1),oo={type:"added"},kc={type:"removed"},_i={type:"childadded",child:null},lr={type:"childremoved",child:null};class xt extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new U,t=new Qt,n=new Vn,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tt},normalMatrix:{value:new Fe}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.multiply(xi),this}rotateOnWorldAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.premultiply(xi),this}rotateX(e){return this.rotateOnAxis(so,e)}rotateY(e){return this.rotateOnAxis(ro,e)}rotateZ(e){return this.rotateOnAxis(ao,e)}translateOnAxis(e,t){return io.copy(e).applyQuaternion(this.quaternion),this.position.add(io.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(so,e)}translateY(e){return this.translateOnAxis(ro,e)}translateZ(e){return this.translateOnAxis(ao,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_s.copy(e):_s.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Yi,_s,this.up):vn.lookAt(_s,Yi,this.up),this.quaternion.setFromRotationMatrix(vn),i&&(vn.extractRotation(i.matrixWorld),xi.setFromRotationMatrix(vn),this.quaternion.premultiply(xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oo),_i.child=e,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kc),lr.child=e,this.dispatchEvent(lr),lr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oo),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,e,Oc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Bc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),f=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}xt.DEFAULT_UP=new U(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const nn=new U,yn=new U,cr=new U,Sn=new U,Mi=new U,vi=new U,lo=new U,hr=new U,dr=new U,fr=new U,ur=new mt,pr=new mt,mr=new mt;class sn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),nn.subVectors(e,t),i.cross(nn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){nn.subVectors(i,t),yn.subVectors(n,t),cr.subVectors(e,t);const r=nn.dot(nn),o=nn.dot(yn),l=nn.dot(cr),c=yn.dot(yn),h=yn.dot(cr),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(r*h-o*l)*u;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,i,s,r,o,l){return this.getBarycoord(e,t,n,i,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Sn.x),l.addScaledVector(r,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,r){return ur.setScalar(0),pr.setScalar(0),mr.setScalar(0),ur.fromBufferAttribute(e,t),pr.fromBufferAttribute(e,n),mr.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ur,s.x),r.addScaledVector(pr,s.y),r.addScaledVector(mr,s.z),r}static isFrontFacing(e,t,n,i){return nn.subVectors(n,t),yn.subVectors(e,t),nn.cross(yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),nn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return sn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let r,o;Mi.subVectors(i,n),vi.subVectors(s,n),hr.subVectors(e,n);const l=Mi.dot(hr),c=vi.dot(hr);if(l<=0&&c<=0)return t.copy(n);dr.subVectors(e,i);const h=Mi.dot(dr),d=vi.dot(dr);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Mi,r);fr.subVectors(e,s);const f=Mi.dot(fr),m=vi.dot(fr);if(m>=0&&f<=m)return t.copy(s);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(vi,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return lo.subVectors(s,i),o=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(lo,o);const p=1/(g+x+u);return r=x*p,o=u*p,t.copy(n).addScaledVector(Mi,r).addScaledVector(vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function gr(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=je.workingColorSpace){if(e=bc(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=gr(r,s,e+1/3),this.g=gr(r,s,e),this.b=gr(r,s,e-1/3)}return je.colorSpaceToWorking(this,i),this}setStyle(e,t=Ot){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=_l[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return je.workingToColorSpace(At.copy(this),e),Math.round(Xe(At.r*255,0,255))*65536+Math.round(Xe(At.g*255,0,255))*256+Math.round(Xe(At.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(At.copy(this),t);const n=At.r,i=At.g,s=At.b,r=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Ot){je.workingToColorSpace(At.copy(this),e);const t=At.r,n=At.g,i=At.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Ms);const n=Js(Dn.h,Ms.h,t),i=Js(Dn.s,Ms.s,t),s=Js(Dn.l,Ms.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new Ge;Ge.NAMES=_l;let Hc=0;class ls extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Di,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pr,this.blendDst=Lr,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pr&&(n.blendSrc=this.blendSrc),this.blendDst!==Lr&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ke extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new U,vs=new Ve;let Gc=0;class qt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gc++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$a,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vs.fromBufferAttribute(this,t),vs.applyMatrix3(e),this.setXY(t,vs.x,vs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$a&&(e.usage=this.usage),e}}class Ml extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vl extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Vc=0;const Zt=new tt,xr=new xt,yi=new U,Wt=new ci,qi=new ci,St=new U;class zt extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vc++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ml(e)?vl:Ml)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return xr.lookAt(e),xr.updateMatrix(),this.applyMatrix4(xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];qi.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Wt.min,qi.min),Wt.expandByPoint(St),St.addVectors(Wt.max,qi.max),Wt.expandByPoint(St)):(Wt.expandByPoint(qi.min),Wt.expandByPoint(qi.max))}Wt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)St.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(St));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)St.fromBufferAttribute(o,c),l&&(yi.fromBufferAttribute(e,c),St.add(yi)),i=Math.max(i,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;const c=new U,h=new U,d=new U,u=new Ve,f=new Ve,m=new Ve,x=new U,g=new U;function p(P,S,_){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,_),u.fromBufferAttribute(s,P),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,_),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(C),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[P].add(x),o[S].add(x),o[_].add(x),l[P].add(g),l[S].add(g),l[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,S=M.length;P<S;++P){const _=M[P],C=_.start,I=_.count;for(let z=C,V=C+I;z<V;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const y=new U,v=new U,T=new U,A=new U;function E(P){T.fromBufferAttribute(i,P),A.copy(T);const S=o[P];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(A,S);const C=v.dot(l[P])<0?-1:1;r.setXYZW(P,y.x,y.y,y.z,C)}for(let P=0,S=M.length;P<S;++P){const _=M[P],C=_.start,I=_.count;for(let z=C,V=C+I;z<V;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new U,s=new U,r=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new qt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const co=new tt,$n=new Uc,ys=new os,ho=new U,Ss=new U,ws=new U,bs=new U,_r=new U,Es=new U,fo=new U,Ts=new U;class B extends xt{constructor(e=new zt,t=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){Es.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(_r.fromBufferAttribute(d,e),r?Es.addScaledVector(_r,h):Es.addScaledVector(_r.sub(t),h))}t.add(Es)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(s),$n.copy(e.ray).recast(e.near),!(ys.containsPoint($n.origin)===!1&&($n.intersectSphere(ys,ho)===null||$n.origin.distanceToSquared(ho)>(e.far-e.near)**2))&&(co.copy(s).invert(),$n.copy(e.ray).applyMatrix4(co),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,n){let i;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=r[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,T=y;v<T;v+=3){const A=o.getX(v),E=o.getX(v+1),P=o.getX(v+2);i=As(this,p,e,n,c,h,d,A,E,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const M=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);i=As(this,r,e,n,c,h,d,M,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=r[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,T=y;v<T;v+=3){const A=v,E=v+1,P=v+2;i=As(this,p,e,n,c,h,d,A,E,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const M=g,y=g+1,v=g+2;i=As(this,r,e,n,c,h,d,M,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Wc(a,e,t,n,i,s,r,o){let l;if(e.side===Ut?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Hn,o),l===null)return null;Ts.copy(o),Ts.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(Ts);return c<t.near||c>t.far?null:{distance:c,point:Ts.clone(),object:a}}function As(a,e,t,n,i,s,r,o,l,c){a.getVertexPosition(o,Ss),a.getVertexPosition(l,ws),a.getVertexPosition(c,bs);const h=Wc(a,e,t,n,Ss,ws,bs,fo);if(h){const d=new U;sn.getBarycoord(fo,Ss,ws,bs,d),i&&(h.uv=sn.getInterpolatedAttribute(i,o,l,c,d,new Ve)),s&&(h.uv1=sn.getInterpolatedAttribute(s,o,l,c,d,new Ve)),r&&(h.normal=sn.getInterpolatedAttribute(r,o,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new U,materialIndex:0};sn.getNormal(Ss,ws,bs,u.normal),h.face=u,h.barycoord=d}return h}class oe extends zt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function m(x,g,p,M,y,v,T,A,E,P,S){const _=v/E,C=T/P,I=v/2,z=T/2,V=A/2,X=E+1,k=P+1;let q=0,H=0;const Q=new U;for(let he=0;he<k;he++){const Se=he*C-z;for(let He=0;He<X;He++){const at=He*_-I;Q[x]=at*M,Q[g]=Se*y,Q[p]=V,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(He/E),d.push(1-he/P),q+=1}}for(let he=0;he<P;he++)for(let Se=0;Se<E;Se++){const He=u+Se+X*he,at=u+Se+X*(he+1),ct=u+(Se+1)+X*(he+1),Je=u+(Se+1)+X*he;l.push(He,at,Je),l.push(at,ct,Je),H+=6}o.addGroup(f,H,S),f+=H,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Bi(a){const e={};for(const t in a){e[t]={};for(const n in a[t]){const i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function It(a){const e={};for(let t=0;t<a.length;t++){const n=Bi(a[t]);for(const i in n)e[i]=n[i]}return e}function Xc(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function yl(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const Yc={clone:Bi,merge:It};var qc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$c=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qc,this.fragmentShader=$c,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bi(e.uniforms),this.uniformsGroups=Xc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Sl extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Un=new U,uo=new Ve,po=new Ve;class Jt extends Sl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,uo,po),t.subVectors(po,uo)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Si=-90,wi=1;class Kc extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Jt(Si,wi,e,t);i.layers=this.layers,this.add(i);const s=new Jt(Si,wi,e,t);s.layers=this.layers,this.add(s);const r=new Jt(Si,wi,e,t);r.layers=this.layers,this.add(r);const o=new Jt(Si,wi,e,t);o.layers=this.layers,this.add(o);const l=new Jt(Si,wi,e,t);l.layers=this.layers,this.add(l);const c=new Jt(Si,wi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class wl extends Rt{constructor(e=[],t=Ni,n,i,s,r,o,l,c,h){super(e,t,n,i,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zc extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new oe(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:On});s.uniforms.tEquirect.value=t;const r=new B(i,s),o=t.minFilter;return t.minFilter===si&&(t.minFilter=un),new Kc(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class wt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jc={type:"move"};class Mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jc)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ca{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new Ca(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jc extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Qc extends Rt{constructor(e=null,t=1,n=1,i,s,r,o,l,c=Yt,h=Yt,d,u){super(null,r,o,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mo extends qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bi=new tt,go=new tt,Rs=[],xo=new ci,eh=new tt,$i=new B,Ki=new os;class En extends B{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,eh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),xo.copy(e.boundingBox).applyMatrix4(bi),this.boundingBox.union(xo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),Ki.copy(e.boundingSphere).applyMatrix4(bi),this.boundingSphere.union(Ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if($i.geometry=this.geometry,$i.material=this.material,$i.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ki.copy(this.boundingSphere),Ki.applyMatrix4(n),e.ray.intersectsSphere(Ki)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,bi),go.multiplyMatrices(n,bi),$i.matrixWorld=go,$i.raycast(e,Rs);for(let r=0,o=Rs.length;r<o;r++){const l=Rs[r];l.instanceId=s,l.object=this,t.push(l)}Rs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qc(new Float32Array(i*this.count),i,this.count,ba,pn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vr=new U,th=new U,nh=new Fe;class Qn{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=vr.subVectors(n,t).cross(th.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(vr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||nh.getNormalMatrix(e),i=this.coplanarPoint(vr).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new os,ih=new Ve(.5,.5),Cs=new U;class Pa{constructor(e=new Qn,t=new Qn,n=new Qn,i=new Qn,s=new Qn,r=new Qn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){const i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],M=s[12],y=s[13],v=s[14],T=s[15];if(i[0].setComponents(c-r,f-h,p-m,T-M).normalize(),i[1].setComponents(c+r,f+h,p+m,T+M).normalize(),i[2].setComponents(c+o,f+d,p+x,T+y).normalize(),i[3].setComponents(c-o,f-d,p-x,T-y).normalize(),n)i[4].setComponents(l,u,g,v).normalize(),i[5].setComponents(c-l,f-u,p-g,T-v).normalize();else if(i[4].setComponents(c-l,f-u,p-g,T-v).normalize(),t===mn)i[5].setComponents(c+l,f+u,p+g,T+v).normalize();else if(t===Ws)i[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){Kn.center.set(0,0,0);const t=ih.distanceTo(e.center);return Kn.radius=.7071067811865476+t,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Cs.x=i.normal.x>0?e.max.x:e.min.x,Cs.y=i.normal.y>0?e.max.y:e.min.y,Cs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Cs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sh extends Rt{constructor(e,t,n,i,s,r,o,l,c){super(e,t,n,i,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bl extends Rt{constructor(e,t,n=oi,i,s,r,o=Yt,l=Yt,c,h=ns,d=1){if(h!==ns&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,s,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class El extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kn extends zt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const r=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,m=n*2+s,x=i+1,g=new U,p=new U;for(let M=0;M<=m;M++){let y=0,v=0,T=0,A=0;if(M<=n){const S=M/n,_=S*Math.PI/2;v=-h-e*Math.cos(_),T=e*Math.sin(_),A=-e*Math.cos(_),y=S*d}else if(M<=n+s){const S=(M-n)/s;v=-h+S*t,T=e,A=0,y=d+S*u}else{const S=(M-n-s)/n,_=S*Math.PI/2;v=h+e*Math.sin(_),T=e*Math.cos(_),A=e*Math.sin(_),y=d+u+S*d}const E=Math.max(0,Math.min(1,y/f));let P=0;M===0?P=.5/i:M===m&&(P=-.5/i);for(let S=0;S<=i;S++){const _=S/i,C=_*Math.PI*2,I=Math.sin(C),z=Math.cos(C);p.x=-T*z,p.y=v,p.z=T*I,o.push(p.x,p.y,p.z),g.set(-T*z,A,T*I),g.normalize(),l.push(g.x,g.y,g.z),c.push(_+P,E)}if(M>0){const S=(M-1)*x;for(let _=0;_<i;_++){const C=S+_,I=S+_+1,z=M*x+_,V=M*x+_+1;r.push(C,I,z),r.push(I,V,z)}}}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Gn extends zt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],r=[],o=[],l=[],c=new U,h=new Ve;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class et extends zt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let m=0;const x=[],g=n/2;let p=0;M(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function M(){const v=new U,T=new U;let A=0;const E=(t-e)/n;for(let P=0;P<=s;P++){const S=[],_=P/s,C=_*(t-e)+e;for(let I=0;I<=i;I++){const z=I/i,V=z*l+o,X=Math.sin(V),k=Math.cos(V);T.x=C*X,T.y=-_*n+g,T.z=C*k,d.push(T.x,T.y,T.z),v.set(X,E,k).normalize(),u.push(v.x,v.y,v.z),f.push(z,1-_),S.push(m++)}x.push(S)}for(let P=0;P<i;P++)for(let S=0;S<s;S++){const _=x[S][P],C=x[S+1][P],I=x[S+1][P+1],z=x[S][P+1];(e>0||S!==0)&&(h.push(_,C,z),A+=3),(t>0||S!==s-1)&&(h.push(C,I,z),A+=3)}c.addGroup(p,A,0),p+=A}function y(v){const T=m,A=new Ve,E=new U;let P=0;const S=v===!0?e:t,_=v===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),m++;const C=m;for(let I=0;I<=i;I++){const V=I/i*l+o,X=Math.cos(V),k=Math.sin(V);E.x=S*k,E.y=g*_,E.z=S*X,d.push(E.x,E.y,E.z),u.push(0,_,0),A.x=X*.5+.5,A.y=k*.5*_+.5,f.push(A.x,A.y),m++}for(let I=0;I<i;I++){const z=T+I,V=C+I;v===!0?h.push(V,V+1,z):h.push(V+1,V,z),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qi extends et{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Qi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class La extends zt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],r=[];o(i),c(n),h(),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(s.slice(),3)),this.setAttribute("uv",new st(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new U,v=new U,T=new U;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],v),f(t[A+2],T),l(y,v,T,M)}function l(M,y,v,T){const A=T+1,E=[];for(let P=0;P<=A;P++){E[P]=[];const S=M.clone().lerp(v,P/A),_=y.clone().lerp(v,P/A),C=A-P;for(let I=0;I<=C;I++)I===0&&P===A?E[P][I]=S:E[P][I]=S.clone().lerp(_,I/C)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){const _=Math.floor(S/2);S%2===0?(u(E[P][_+1]),u(E[P+1][_]),u(E[P][_])):(u(E[P][_+1]),u(E[P+1][_+1]),u(E[P+1][_]))}}function c(M){const y=new U;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(M),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){const M=new U;for(let y=0;y<s.length;y+=3){M.x=s[y+0],M.y=s[y+1],M.z=s[y+2];const v=g(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;r.push(v,1-T)}m(),d()}function d(){for(let M=0;M<r.length;M+=6){const y=r[M+0],v=r[M+2],T=r[M+4],A=Math.max(y,v,T),E=Math.min(y,v,T);A>.9&&E<.1&&(y<.2&&(r[M+0]+=1),v<.2&&(r[M+2]+=1),T<.2&&(r[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function f(M,y){const v=M*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function m(){const M=new U,y=new U,v=new U,T=new U,A=new Ve,E=new Ve,P=new Ve;for(let S=0,_=0;S<s.length;S+=9,_+=6){M.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),A.set(r[_+0],r[_+1]),E.set(r[_+2],r[_+3]),P.set(r[_+4],r[_+5]),T.copy(M).add(y).add(v).divideScalar(3);const C=g(T);x(A,_+0,M,C),x(E,_+2,y,C),x(P,_+4,v,C)}}function x(M,y,v,T){T<0&&M.x===1&&(r[y]=M.x-1),v.x===0&&v.z===0&&(r[y]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.vertices,e.indices,e.radius,e.details)}}class Ia extends La{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ia(e.radius,e.detail)}}class Be extends zt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const M=p*u-r;for(let y=0;y<c;y++){const v=y*d-s;m.push(v,-M,0),x.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const y=M+c*p,v=M+c*(p+1),T=M+1+c*(p+1),A=M+1+c*p;f.push(y,v,A),f.push(v,T,A)}this.setIndex(f),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Be(e.width,e.height,e.widthSegments,e.heightSegments)}}class Da extends zt{constructor(e=.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new U,m=new Ve;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const p=s+g/n*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<i;x++){const g=x*(n+1);for(let p=0;p<n;p++){const M=p+g,y=M,v=M+n+1,T=M+n+2,A=M+1;o.push(y,v,A),o.push(v,T,A)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kt extends zt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new U,u=new U,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let v=0;p===0&&r===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const A=T/t;d.x=-e*Math.cos(i+A*s)*Math.sin(r+y*o),d.y=e*Math.cos(r+y*o),d.z=e*Math.sin(i+A*s)*Math.sin(r+y*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(A+v,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const y=h[p][M+1],v=h[p][M],T=h[p+1][M],A=h[p+1][M+1];(p!==0||r>0)&&f.push(y,v,A),(p!==n-1||l<Math.PI)&&f.push(v,T,A)}this.setIndex(f),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tn extends zt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],h=new U,d=new U,u=new U;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const x=m/i*s,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,M=(i+1)*f+m;r.push(x,g,M),r.push(g,p,M)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class re extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rh extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ah extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ua extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class oh extends Ua{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const yr=new tt,_o=new U,Mo=new U;class lh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;_o.setFromMatrixPosition(e.matrixWorld),t.position.copy(_o),Mo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mo),t.updateMatrixWorld(),yr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Tl extends Sl{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ch extends lh{constructor(){super(new Tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vo extends Ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new ch}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hh extends Ua{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class dh extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function yo(a,e,t,n){const i=fh(n);switch(t){case hl:return a*e;case ba:return a*e/i.components*i.byteLength;case Ea:return a*e/i.components*i.byteLength;case fl:return a*e*2/i.components*i.byteLength;case Ta:return a*e*2/i.components*i.byteLength;case dl:return a*e*3/i.components*i.byteLength;case rn:return a*e*4/i.components*i.byteLength;case Aa:return a*e*4/i.components*i.byteLength;case Ns:case Fs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Os:case Bs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Vr:case Xr:return Math.max(a,16)*Math.max(e,8)/4;case Gr:case Wr:return Math.max(a,8)*Math.max(e,8)/2;case Yr:case qr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case $r:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Kr:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Zr:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case jr:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Jr:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case ea:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case ta:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case na:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case ia:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case sa:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case ra:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case aa:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case oa:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case la:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case ca:case ha:case da:return Math.ceil(a/4)*Math.ceil(e/4)*16;case fa:case ua:return Math.ceil(a/4)*Math.ceil(e/4)*8;case pa:case ma:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fh(a){switch(a){case gn:case al:return{byteLength:1,components:1};case es:case ol:case rs:return{byteLength:2,components:1};case Sa:case wa:return{byteLength:2,components:4};case oi:case ya:case pn:return{byteLength:4,components:1};case ll:case cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=va);function Al(){let a=null,e=!1,t=null,n=null;function i(s,r){t(s,r),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function uh(a){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=a.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(a.bindBuffer(c,o),d.length===0)a.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];a.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(a.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:r}}var ph=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mh=`#ifdef USE_ALPHAHASH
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
#endif`,gh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_h=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vh=`#ifdef USE_AOMAP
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
#endif`,yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sh=`#ifdef USE_BATCHING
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
#endif`,wh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Th=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ah=`#ifdef USE_IRIDESCENCE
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
#endif`,Rh=`#ifdef USE_BUMPMAP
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
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ih=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fh=`#define PI 3.141592653589793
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
} // validated`,Oh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bh=`vec3 transformedNormal = objectNormal;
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
#endif`,kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yh=`#ifdef USE_ENVMAP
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
#endif`,qh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$h=`#ifdef USE_ENVMAP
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
#endif`,Kh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zh=`#ifdef USE_ENVMAP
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
#endif`,jh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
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
}`,nd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rd=`uniform bool receiveShadow;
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
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dd=`PhysicalMaterial material;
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
#endif`,fd=`struct PhysicalMaterial {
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
}`,ud=`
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wd=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ed=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Td=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ad=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`#ifdef USE_MORPHTARGETS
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
#endif`,Pd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Id=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nd=`#ifdef USE_NORMALMAP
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
#endif`,Fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$d=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jd=`float getShadowMask() {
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
}`,Qd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ef=`#ifdef USE_SKINNING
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
#endif`,tf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mf=`uniform sampler2D t2D;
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vf=`#include <common>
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
}`,yf=`#if DEPTH_PACKING == 3200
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
}`,Sf=`#define DISTANCE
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
}`,wf=`#define DISTANCE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ef=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`uniform float scale;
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
}`,Af=`uniform vec3 diffuse;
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
}`,Rf=`#include <common>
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Pf=`#define LAMBERT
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
}`,Lf=`#define LAMBERT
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
}`,If=`#define MATCAP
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
}`,Df=`#define MATCAP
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
}`,Uf=`#define NORMAL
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
}`,zf=`#define NORMAL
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
}`,Nf=`#define PHONG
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
}`,Ff=`#define PHONG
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
}`,Of=`#define STANDARD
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
}`,Bf=`#define STANDARD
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
}`,kf=`#define TOON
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
}`,Hf=`#define TOON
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
}`,Gf=`uniform float size;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,Xf=`uniform vec3 color;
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
}`,Yf=`uniform float rotation;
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
}`,qf=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:ph,alphahash_pars_fragment:mh,alphamap_fragment:gh,alphamap_pars_fragment:xh,alphatest_fragment:_h,alphatest_pars_fragment:Mh,aomap_fragment:vh,aomap_pars_fragment:yh,batching_pars_vertex:Sh,batching_vertex:wh,begin_vertex:bh,beginnormal_vertex:Eh,bsdfs:Th,iridescence_fragment:Ah,bumpmap_pars_fragment:Rh,clipping_planes_fragment:Ch,clipping_planes_pars_fragment:Ph,clipping_planes_pars_vertex:Lh,clipping_planes_vertex:Ih,color_fragment:Dh,color_pars_fragment:Uh,color_pars_vertex:zh,color_vertex:Nh,common:Fh,cube_uv_reflection_fragment:Oh,defaultnormal_vertex:Bh,displacementmap_pars_vertex:kh,displacementmap_vertex:Hh,emissivemap_fragment:Gh,emissivemap_pars_fragment:Vh,colorspace_fragment:Wh,colorspace_pars_fragment:Xh,envmap_fragment:Yh,envmap_common_pars_fragment:qh,envmap_pars_fragment:$h,envmap_pars_vertex:Kh,envmap_physical_pars_fragment:ad,envmap_vertex:Zh,fog_vertex:jh,fog_pars_vertex:Jh,fog_fragment:Qh,fog_pars_fragment:ed,gradientmap_pars_fragment:td,lightmap_pars_fragment:nd,lights_lambert_fragment:id,lights_lambert_pars_fragment:sd,lights_pars_begin:rd,lights_toon_fragment:od,lights_toon_pars_fragment:ld,lights_phong_fragment:cd,lights_phong_pars_fragment:hd,lights_physical_fragment:dd,lights_physical_pars_fragment:fd,lights_fragment_begin:ud,lights_fragment_maps:pd,lights_fragment_end:md,logdepthbuf_fragment:gd,logdepthbuf_pars_fragment:xd,logdepthbuf_pars_vertex:_d,logdepthbuf_vertex:Md,map_fragment:vd,map_pars_fragment:yd,map_particle_fragment:Sd,map_particle_pars_fragment:wd,metalnessmap_fragment:bd,metalnessmap_pars_fragment:Ed,morphinstance_vertex:Td,morphcolor_vertex:Ad,morphnormal_vertex:Rd,morphtarget_pars_vertex:Cd,morphtarget_vertex:Pd,normal_fragment_begin:Ld,normal_fragment_maps:Id,normal_pars_fragment:Dd,normal_pars_vertex:Ud,normal_vertex:zd,normalmap_pars_fragment:Nd,clearcoat_normal_fragment_begin:Fd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:Bd,iridescence_pars_fragment:kd,opaque_fragment:Hd,packing:Gd,premultiplied_alpha_fragment:Vd,project_vertex:Wd,dithering_fragment:Xd,dithering_pars_fragment:Yd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:$d,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:Zd,shadowmap_vertex:jd,shadowmask_pars_fragment:Jd,skinbase_vertex:Qd,skinning_pars_vertex:ef,skinning_vertex:tf,skinnormal_vertex:nf,specularmap_fragment:sf,specularmap_pars_fragment:rf,tonemapping_fragment:af,tonemapping_pars_fragment:of,transmission_fragment:lf,transmission_pars_fragment:cf,uv_pars_fragment:hf,uv_pars_vertex:df,uv_vertex:ff,worldpos_vertex:uf,background_vert:pf,background_frag:mf,backgroundCube_vert:gf,backgroundCube_frag:xf,cube_vert:_f,cube_frag:Mf,depth_vert:vf,depth_frag:yf,distanceRGBA_vert:Sf,distanceRGBA_frag:wf,equirect_vert:bf,equirect_frag:Ef,linedashed_vert:Tf,linedashed_frag:Af,meshbasic_vert:Rf,meshbasic_frag:Cf,meshlambert_vert:Pf,meshlambert_frag:Lf,meshmatcap_vert:If,meshmatcap_frag:Df,meshnormal_vert:Uf,meshnormal_frag:zf,meshphong_vert:Nf,meshphong_frag:Ff,meshphysical_vert:Of,meshphysical_frag:Bf,meshtoon_vert:kf,meshtoon_frag:Hf,points_vert:Gf,points_frag:Vf,shadow_vert:Wf,shadow_frag:Xf,sprite_vert:Yf,sprite_frag:qf},le={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},hn={basic:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:It([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:It([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:It([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:It([le.points,le.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:It([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:It([le.common,le.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:It([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:It([le.sprite,le.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:It([le.common,le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:It([le.lights,le.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};hn.physical={uniforms:It([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Ps={r:0,b:0,g:0},Zn=new Qt,$f=new tt;function Kf(a,e,t,n,i,s,r){const o=new Ge(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1;const T=m(y);T===null?p(o,l):T&&T.isColor&&(p(T,1),v=!0);const A=a.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function g(y,v){const T=m(v);T&&(T.isCubeTexture||T.mapping===Ys)?(h===void 0&&(h=new B(new oe(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Bi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Zn.copy(v.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($f.makeRotationFromEuler(Zn)),h.material.toneMapped=je.getTransfer(T.colorSpace)!==it,(d!==T||u!==T.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,d=T,u=T.version,f=a.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new B(new Be(2,2),new an({name:"BackgroundMaterial",uniforms:Bi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=je.getTransfer(T.colorSpace)!==it,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||u!==T.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=T,u=T.version,f=a.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Ps,yl(a)),n.buffers.color.setClear(Ps.r,Ps.g,Ps.b,v,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:g,dispose:M}}function Zf(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,r=!1;function o(_,C,I,z,V){let X=!1;const k=d(z,I,C);s!==k&&(s=k,c(s.object)),X=f(_,z,I,V),X&&m(_,z,I,V),V!==null&&e.update(V,a.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,v(_,C,I,z),V!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return a.createVertexArray()}function c(_){return a.bindVertexArray(_)}function h(_){return a.deleteVertexArray(_)}function d(_,C,I){const z=I.wireframe===!0;let V=n[_.id];V===void 0&&(V={},n[_.id]=V);let X=V[C.id];X===void 0&&(X={},V[C.id]=X);let k=X[z];return k===void 0&&(k=u(l()),X[z]=k),k}function u(_){const C=[],I=[],z=[];for(let V=0;V<t;V++)C[V]=0,I[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:z,object:_,attributes:{},index:null}}function f(_,C,I,z){const V=s.attributes,X=C.attributes;let k=0;const q=I.getAttributes();for(const H in q)if(q[H].location>=0){const he=V[H];let Se=X[H];if(Se===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Se=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Se=_.instanceColor)),he===void 0||he.attribute!==Se||Se&&he.data!==Se.data)return!0;k++}return s.attributesNum!==k||s.index!==z}function m(_,C,I,z){const V={},X=C.attributes;let k=0;const q=I.getAttributes();for(const H in q)if(q[H].location>=0){let he=X[H];he===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(he=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(he=_.instanceColor));const Se={};Se.attribute=he,he&&he.data&&(Se.data=he.data),V[H]=Se,k++}s.attributes=V,s.attributesNum=k,s.index=z}function x(){const _=s.newAttributes;for(let C=0,I=_.length;C<I;C++)_[C]=0}function g(_){p(_,0)}function p(_,C){const I=s.newAttributes,z=s.enabledAttributes,V=s.attributeDivisors;I[_]=1,z[_]===0&&(a.enableVertexAttribArray(_),z[_]=1),V[_]!==C&&(a.vertexAttribDivisor(_,C),V[_]=C)}function M(){const _=s.newAttributes,C=s.enabledAttributes;for(let I=0,z=C.length;I<z;I++)C[I]!==_[I]&&(a.disableVertexAttribArray(I),C[I]=0)}function y(_,C,I,z,V,X,k){k===!0?a.vertexAttribIPointer(_,C,I,V,X):a.vertexAttribPointer(_,C,I,z,V,X)}function v(_,C,I,z){x();const V=z.attributes,X=I.getAttributes(),k=C.defaultAttributeValues;for(const q in X){const H=X[q];if(H.location>=0){let Q=V[q];if(Q===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){const he=Q.normalized,Se=Q.itemSize,He=e.get(Q);if(He===void 0)continue;const at=He.buffer,ct=He.type,Je=He.bytesPerElement,K=ct===a.INT||ct===a.UNSIGNED_INT||Q.gpuType===ya;if(Q.isInterleavedBufferAttribute){const J=Q.data,me=J.stride,De=Q.offset;if(J.isInstancedInterleavedBuffer){for(let Te=0;Te<H.locationSize;Te++)p(H.location+Te,J.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Te=0;Te<H.locationSize;Te++)g(H.location+Te);a.bindBuffer(a.ARRAY_BUFFER,at);for(let Te=0;Te<H.locationSize;Te++)y(H.location+Te,Se/H.locationSize,ct,he,me*Je,(De+Se/H.locationSize*Te)*Je,K)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)p(H.location+J,Q.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<H.locationSize;J++)g(H.location+J);a.bindBuffer(a.ARRAY_BUFFER,at);for(let J=0;J<H.locationSize;J++)y(H.location+J,Se/H.locationSize,ct,he,Se*Je,Se/H.locationSize*J*Je,K)}}else if(k!==void 0){const he=k[q];if(he!==void 0)switch(he.length){case 2:a.vertexAttrib2fv(H.location,he);break;case 3:a.vertexAttrib3fv(H.location,he);break;case 4:a.vertexAttrib4fv(H.location,he);break;default:a.vertexAttrib1fv(H.location,he)}}}}M()}function T(){P();for(const _ in n){const C=n[_];for(const I in C){const z=C[I];for(const V in z)h(z[V].object),delete z[V];delete C[I]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const I in C){const z=C[I];for(const V in z)h(z[V].object),delete z[V];delete C[I]}delete n[_.id]}function E(_){for(const C in n){const I=n[C];if(I[_.id]===void 0)continue;const z=I[_.id];for(const V in z)h(z[V].object),delete z[V];delete I[_.id]}}function P(){S(),r=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function jf(a,e,t){let n;function i(c){n=c}function s(c,h){a.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,d){d!==0&&(a.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jf(a,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==rn&&n.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const P=E===rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==gn&&n.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==pn&&!P)}function l(E){if(E==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),m=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),g=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),M=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),y=a.getParameter(a.MAX_VARYING_VECTORS),v=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function Qf(a){const e=this;let t=null,n=0,i=!1,s=!1;const r=new Qn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=a.get(d);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const M=s?0:n,y=M*4;let v=p.clippingState||null;l.value=v,v=h(m,u,y,f);for(let T=0;T!==y;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)r.copy(d[y]).applyMatrix4(M,o),r.normal.toArray(g,v),g[v+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function eu(a){let e=new WeakMap;function t(r,o){return o===Br?r.mapping=Ni:o===kr&&(r.mapping=Fi),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Br||o===kr)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Zc(l.height);return c.fromEquirectangularTexture(a,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Ii=4,So=[.125,.215,.35,.446,.526,.582],ni=20,Sr=new Tl,wo=new Ge;let wr=null,br=0,Er=0,Tr=!1;const ei=(1+Math.sqrt(5))/2,Ei=1/ei,bo=[new U(-ei,Ei,0),new U(ei,Ei,0),new U(-Ei,0,ei),new U(Ei,0,ei),new U(0,ei,-Ei),new U(0,ei,Ei),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],tu=new U;class Eo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:r=256,position:o=tu}=s;wr=this._renderer.getRenderTarget(),br=this._renderer.getActiveCubeFace(),Er=this._renderer.getActiveMipmapLevel(),Tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ro(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ao(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wr,br,Er),this._renderer.xr.enabled=Tr,e.scissorTest=!1,Ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ni||e.mapping===Fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wr=this._renderer.getRenderTarget(),br=this._renderer.getActiveCubeFace(),Er=this._renderer.getActiveMipmapLevel(),Tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:rs,format:rn,colorSpace:Oi,depthBuffer:!1},i=To(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=To(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nu(s)),this._blurMaterial=iu(s,e,t)}return i}_compileMaterial(e){const t=new B(this._lodPlanes[0],e);this._renderer.compile(t,Sr)}_sceneToCubeUV(e,t,n,i,s){const l=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(wo),d.toneMapping=Bn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const x=new Ke({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),g=new B(new oe,x);let p=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(wo),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const T=this._cubeSize;Ls(i,v*T,y>2?T:0,T,T),d.setRenderTarget(i),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ni||e.mapping===Fi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ro()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ao());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new B(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Ls(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Sr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bo[(i-s-1)%bo.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new B(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ni-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):ni;g>ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ni}`);const p=[];let M=0;for(let E=0;E<ni;++E){const P=E/x,S=Math.exp(-P*P/2);p.push(S),E===0?M+=S:E<g&&(M+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const v=this._sizeLods[i],T=3*v*(i>y-Ii?i-y+Ii:0),A=4*(this._cubeSize-v);Ls(t,T,A,3*v,2*v),l.setRenderTarget(t),l.render(d,Sr)}}function nu(a){const e=[],t=[],n=[];let i=a;const s=a-Ii+1+So.length;for(let r=0;r<s;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>a-Ii?l=So[r-a+Ii-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let A=0;A<f;A++){const E=A%3*2/3-1,P=A>2?0:-1,S=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];M.set(S,x*m*A),y.set(u,g*m*A);const _=[A,A,A,A,A,A];v.set(_,p*m*A)}const T=new zt;T.setAttribute("position",new qt(M,x)),T.setAttribute("uv",new qt(y,g)),T.setAttribute("faceIndex",new qt(v,p)),e.push(T),i>Ii&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function To(a,e,t){const n=new li(a,e,t);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ls(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function iu(a,e,t){const n=new Float32Array(ni),i=new U(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:za(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Ao(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:za(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Ro(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function za(){return`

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
	`}function su(a){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Br||l===kr,h=l===Ni||l===Fi;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Eo(a)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Eo(a)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function ru(a){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ss("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function au(a,e,t,n){const i={},s=new WeakMap;function r(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete i[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],a.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let y=0,v=M.length;y<v;y+=3){const T=M[y+0],A=M[y+1],E=M[y+2];u.push(T,A,A,E,E,T)}}else if(m!==void 0){const M=m.array;x=m.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const T=y+0,A=y+1,E=y+2;u.push(T,A,A,E,E,T)}}else return;const g=new(ml(u)?vl:Ml)(u,1);g.version=x;const p=s.get(d);p&&e.remove(p),s.set(d,g)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function ou(a,e,t){let n;function i(u){n=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,f){a.drawElements(n,f,s,u*r),t.update(f,n,1)}function c(u,f,m){m!==0&&(a.drawElementsInstanced(n,f,s,u*r,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function lu(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=o*(s/3);break;case a.LINES:t.lines+=o*(s/2);break;case a.LINE_STRIP:t.lines+=o*(s-1);break;case a.LINE_LOOP:t.lines+=o*s;break;case a.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function cu(a,e,t){const n=new WeakMap,i=new mt;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let _=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var f=_;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let T=o.attributes.position.count*v,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const E=new Float32Array(T*A*4*d),P=new gl(E,T,A,d);P.type=pn,P.needsUpdate=!0;const S=v*4;for(let C=0;C<d;C++){const I=p[C],z=M[C],V=y[C],X=T*A*4*C;for(let k=0;k<I.count;k++){const q=k*S;m===!0&&(i.fromBufferAttribute(I,k),E[X+q+0]=i.x,E[X+q+1]=i.y,E[X+q+2]=i.z,E[X+q+3]=0),x===!0&&(i.fromBufferAttribute(z,k),E[X+q+4]=i.x,E[X+q+5]=i.y,E[X+q+6]=i.z,E[X+q+7]=0),g===!0&&(i.fromBufferAttribute(V,k),E[X+q+8]=i.x,E[X+q+9]=i.y,E[X+q+10]=i.z,E[X+q+11]=V.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new Ve(T,A)},n.set(o,u),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(a,"morphTargetBaseInfluence",x),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function hu(a,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const Rl=new Rt,Co=new bl(1,1),Cl=new gl,Pl=new Ic,Ll=new wl,Po=[],Lo=[],Io=new Float32Array(16),Do=new Float32Array(9),Uo=new Float32Array(4);function Hi(a,e,t){const n=a[0];if(n<=0||n>0)return a;const i=e*t;let s=Po[i];if(s===void 0&&(s=new Float32Array(i),Po[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,a[r].toArray(s,o)}return s}function Mt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function vt(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function qs(a,e){let t=Lo[e];t===void 0&&(t=new Int32Array(e),Lo[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function du(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function fu(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;a.uniform2fv(this.addr,e),vt(t,e)}}function uu(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;a.uniform3fv(this.addr,e),vt(t,e)}}function pu(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;a.uniform4fv(this.addr,e),vt(t,e)}}function mu(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(Mt(t,n))return;Uo.set(n),a.uniformMatrix2fv(this.addr,!1,Uo),vt(t,n)}}function gu(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(Mt(t,n))return;Do.set(n),a.uniformMatrix3fv(this.addr,!1,Do),vt(t,n)}}function xu(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(Mt(t,n))return;Io.set(n),a.uniformMatrix4fv(this.addr,!1,Io),vt(t,n)}}function _u(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function Mu(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;a.uniform2iv(this.addr,e),vt(t,e)}}function vu(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;a.uniform3iv(this.addr,e),vt(t,e)}}function yu(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;a.uniform4iv(this.addr,e),vt(t,e)}}function Su(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function wu(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;a.uniform2uiv(this.addr,e),vt(t,e)}}function bu(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;a.uniform3uiv(this.addr,e),vt(t,e)}}function Eu(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;a.uniform4uiv(this.addr,e),vt(t,e)}}function Tu(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(Co.compareFunction=pl,s=Co):s=Rl,t.setTexture2D(e||s,i)}function Au(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Pl,i)}function Ru(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ll,i)}function Cu(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Cl,i)}function Pu(a){switch(a){case 5126:return du;case 35664:return fu;case 35665:return uu;case 35666:return pu;case 35674:return mu;case 35675:return gu;case 35676:return xu;case 5124:case 35670:return _u;case 35667:case 35671:return Mu;case 35668:case 35672:return vu;case 35669:case 35673:return yu;case 5125:return Su;case 36294:return wu;case 36295:return bu;case 36296:return Eu;case 35678:case 36198:case 36298:case 36306:case 35682:return Tu;case 35679:case 36299:case 36307:return Au;case 35680:case 36300:case 36308:case 36293:return Ru;case 36289:case 36303:case 36311:case 36292:return Cu}}function Lu(a,e){a.uniform1fv(this.addr,e)}function Iu(a,e){const t=Hi(e,this.size,2);a.uniform2fv(this.addr,t)}function Du(a,e){const t=Hi(e,this.size,3);a.uniform3fv(this.addr,t)}function Uu(a,e){const t=Hi(e,this.size,4);a.uniform4fv(this.addr,t)}function zu(a,e){const t=Hi(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function Nu(a,e){const t=Hi(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function Fu(a,e){const t=Hi(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function Ou(a,e){a.uniform1iv(this.addr,e)}function Bu(a,e){a.uniform2iv(this.addr,e)}function ku(a,e){a.uniform3iv(this.addr,e)}function Hu(a,e){a.uniform4iv(this.addr,e)}function Gu(a,e){a.uniform1uiv(this.addr,e)}function Vu(a,e){a.uniform2uiv(this.addr,e)}function Wu(a,e){a.uniform3uiv(this.addr,e)}function Xu(a,e){a.uniform4uiv(this.addr,e)}function Yu(a,e,t){const n=this.cache,i=e.length,s=qs(t,i);Mt(n,s)||(a.uniform1iv(this.addr,s),vt(n,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||Rl,s[r])}function qu(a,e,t){const n=this.cache,i=e.length,s=qs(t,i);Mt(n,s)||(a.uniform1iv(this.addr,s),vt(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Pl,s[r])}function $u(a,e,t){const n=this.cache,i=e.length,s=qs(t,i);Mt(n,s)||(a.uniform1iv(this.addr,s),vt(n,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Ll,s[r])}function Ku(a,e,t){const n=this.cache,i=e.length,s=qs(t,i);Mt(n,s)||(a.uniform1iv(this.addr,s),vt(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Cl,s[r])}function Zu(a){switch(a){case 5126:return Lu;case 35664:return Iu;case 35665:return Du;case 35666:return Uu;case 35674:return zu;case 35675:return Nu;case 35676:return Fu;case 5124:case 35670:return Ou;case 35667:case 35671:return Bu;case 35668:case 35672:return ku;case 35669:case 35673:return Hu;case 5125:return Gu;case 36294:return Vu;case 36295:return Wu;case 36296:return Xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Yu;case 35679:case 36299:case 36307:return qu;case 35680:case 36300:case 36308:case 36293:return $u;case 36289:case 36303:case 36311:case 36292:return Ku}}class ju{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pu(t.type)}}class Ju{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zu(t.type)}}class Qu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const Ar=/(\w+)(\])?(\[|\.)?/g;function zo(a,e){a.seq.push(e),a.map[e.id]=e}function ep(a,e,t){const n=a.name,i=n.length;for(Ar.lastIndex=0;;){const s=Ar.exec(n),r=Ar.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){zo(t,c===void 0?new ju(o,a,e):new Ju(o,a,e));break}else{let d=t.map[o];d===void 0&&(d=new Qu(o),zo(t,d)),t=d}}}class ks{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);ep(s,r,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function No(a,e,t){const n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}const tp=37297;let np=0;function ip(a,e){const t=a.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Fo=new Fe;function sp(a){je._getMatrix(Fo,je.workingColorSpace,a);const e=`mat3( ${Fo.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(a)){case Vs:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function Oo(a,e,t){const n=a.getShaderParameter(e,a.COMPILE_STATUS),s=(a.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ip(a.getShaderSource(e),o)}else return s}function rp(a,e){const t=sp(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ap(a,e){let t;switch(e){case oc:t="Linear";break;case lc:t="Reinhard";break;case cc:t="Cineon";break;case sl:t="ACESFilmic";break;case dc:t="AgX";break;case fc:t="Neutral";break;case hc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Is=new U;function op(){je.getLuminanceCoefficients(Is);const a=Is.x.toFixed(4),e=Is.y.toFixed(4),t=Is.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lp(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ji).join(`
`)}function cp(a){const e=[];for(const t in a){const n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hp(a,e){const t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=a.getActiveAttrib(e,i),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:a.getAttribLocation(e,r),locationSize:o}}return t}function Ji(a){return a!==""}function Bo(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ko(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dp=/^[ \t]*#include +<([\w\d./]+)>/gm;function xa(a){return a.replace(dp,up)}const fp=new Map;function up(a,e){let t=ke[e];if(t===void 0){const n=fp.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xa(t)}const pp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ho(a){return a.replace(pp,mp)}function mp(a,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Go(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gp(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===nl?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===kl?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function xp(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Ni:case Fi:e="ENVMAP_TYPE_CUBE";break;case Ys:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _p(a){let e="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===Fi&&(e="ENVMAP_MODE_REFRACTION"),e}function Mp(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case il:e="ENVMAP_BLENDING_MULTIPLY";break;case rc:e="ENVMAP_BLENDING_MIX";break;case ac:e="ENVMAP_BLENDING_ADD";break}return e}function vp(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yp(a,e,t,n){const i=a.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=gp(t),c=xp(t),h=_p(t),d=Mp(t),u=vp(t),f=lp(t),m=cp(s),x=i.createProgram();let g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ji).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ji).join(`
`),p.length>0&&(p+=`
`)):(g=[Go(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),p=[Go(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Bn?ap("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,rp("linearToOutputTexel",t.outputColorSpace),op(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ji).join(`
`)),r=xa(r),r=Bo(r,t),r=ko(r,t),o=xa(o),o=Bo(o,t),o=ko(o,t),r=Ho(r),o=Ho(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Za?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+g+r,v=M+p+o,T=No(i,i.VERTEX_SHADER,y),A=No(i,i.FRAGMENT_SHADER,v);i.attachShader(x,T),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(C){if(a.debug.checkShaderErrors){const I=i.getProgramInfoLog(x)||"",z=i.getShaderInfoLog(T)||"",V=i.getShaderInfoLog(A)||"",X=I.trim(),k=z.trim(),q=V.trim();let H=!0,Q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,x,T,A);else{const he=Oo(i,T,"vertex"),Se=Oo(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+he+`
`+Se)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(k===""||q==="")&&(Q=!1);Q&&(C.diagnostics={runnable:H,programLog:X,vertexShader:{log:k,prefix:g},fragmentShader:{log:q,prefix:p}})}i.deleteShader(T),i.deleteShader(A),P=new ks(i,x),S=hp(i,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,tp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=np++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}let Sp=0;class wp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new bp(e),t.set(e,n)),n}}class bp{constructor(e){this.id=Sp++,this.code=e,this.usedTimes=0}}function Ep(a,e,t,n,i,s,r){const o=new xl,l=new wp,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,_,C,I,z){const V=I.fog,X=z.geometry,k=S.isMeshStandardMaterial?I.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),H=q&&q.mapping===Ys?q.image.height:null,Q=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Se=he!==void 0?he.length:0;let He=0;X.morphAttributes.position!==void 0&&(He=1),X.morphAttributes.normal!==void 0&&(He=2),X.morphAttributes.color!==void 0&&(He=3);let at,ct,Je,K;if(Q){const Qe=hn[Q];at=Qe.vertexShader,ct=Qe.fragmentShader}else at=S.vertexShader,ct=S.fragmentShader,l.update(S),Je=l.getVertexShaderID(S),K=l.getFragmentShaderID(S);const J=a.getRenderTarget(),me=a.state.buffers.depth.getReversed(),De=z.isInstancedMesh===!0,Te=z.isBatchedMesh===!0,Ye=!!S.map,Et=!!S.matcap,L=!!q,ht=!!S.aoMap,ze=!!S.lightMap,Le=!!S.bumpMap,Me=!!S.normalMap,dt=!!S.displacementMap,ve=!!S.emissiveMap,Oe=!!S.metalnessMap,yt=!!S.roughnessMap,gt=S.anisotropy>0,R=S.clearcoat>0,w=S.dispersion>0,O=S.iridescence>0,$=S.sheen>0,j=S.transmission>0,Y=gt&&!!S.anisotropyMap,Ee=R&&!!S.clearcoatMap,se=R&&!!S.clearcoatNormalMap,ye=R&&!!S.clearcoatRoughnessMap,we=O&&!!S.iridescenceMap,ne=O&&!!S.iridescenceThicknessMap,fe=$&&!!S.sheenColorMap,Pe=$&&!!S.sheenRoughnessMap,be=!!S.specularMap,ce=!!S.specularColorMap,Ne=!!S.specularIntensityMap,D=j&&!!S.transmissionMap,ie=j&&!!S.thicknessMap,ae=!!S.gradientMap,pe=!!S.alphaMap,ee=S.alphaTest>0,Z=!!S.alphaHash,xe=!!S.extensions;let Ue=Bn;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ue=a.toneMapping);const ot={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:at,fragmentShader:ct,defines:S.defines,customVertexShaderID:Je,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Te,batchingColor:Te&&z._colorsTexture!==null,instancing:De,instancingColor:De&&z.instanceColor!==null,instancingMorph:De&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?a.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Oi,alphaToCoverage:!!S.alphaToCoverage,map:Ye,matcap:Et,envMap:L,envMapMode:L&&q.mapping,envMapCubeUVHeight:H,aoMap:ht,lightMap:ze,bumpMap:Le,normalMap:Me,displacementMap:u&&dt,emissiveMap:ve,normalMapObjectSpace:Me&&S.normalMapType===gc,normalMapTangentSpace:Me&&S.normalMapType===ul,metalnessMap:Oe,roughnessMap:yt,anisotropy:gt,anisotropyMap:Y,clearcoat:R,clearcoatMap:Ee,clearcoatNormalMap:se,clearcoatRoughnessMap:ye,dispersion:w,iridescence:O,iridescenceMap:we,iridescenceThicknessMap:ne,sheen:$,sheenColorMap:fe,sheenRoughnessMap:Pe,specularMap:be,specularColorMap:ce,specularIntensityMap:Ne,transmission:j,transmissionMap:D,thicknessMap:ie,gradientMap:ae,opaque:S.transparent===!1&&S.blending===Di&&S.alphaToCoverage===!1,alphaMap:pe,alphaTest:ee,alphaHash:Z,combine:S.combine,mapUv:Ye&&x(S.map.channel),aoMapUv:ht&&x(S.aoMap.channel),lightMapUv:ze&&x(S.lightMap.channel),bumpMapUv:Le&&x(S.bumpMap.channel),normalMapUv:Me&&x(S.normalMap.channel),displacementMapUv:dt&&x(S.displacementMap.channel),emissiveMapUv:ve&&x(S.emissiveMap.channel),metalnessMapUv:Oe&&x(S.metalnessMap.channel),roughnessMapUv:yt&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:Ee&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(S.sheenRoughnessMap.channel),specularMapUv:be&&x(S.specularMap.channel),specularColorMapUv:ce&&x(S.specularColorMap.channel),specularIntensityMapUv:Ne&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:ie&&x(S.thicknessMap.channel),alphaMapUv:pe&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Me||gt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Ye||pe),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:He,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:a.shadowMap.enabled&&C.length>0,shadowMapType:a.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ye&&S.map.isVideoTexture===!0&&je.getTransfer(S.map.colorSpace)===it,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&je.getTransfer(S.emissiveMap.colorSpace)===it,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===bt,flipSided:S.side===Ut,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&S.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function p(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)_.push(C),_.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(_,S),y(_,S),_.push(a.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function M(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function y(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const _=m[S.type];let C;if(_){const I=hn[_];C=Yc.clone(I.uniforms)}else C=S.uniforms;return C}function T(S,_){let C;for(let I=0,z=h.length;I<z;I++){const V=h[I];if(V.cacheKey===_){C=V,++C.usedTimes;break}}return C===void 0&&(C=new yp(a,_,S,s),h.push(C)),C}function A(S){if(--S.usedTimes===0){const _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:P}}function Tp(){let a=new WeakMap;function e(r){return a.has(r)}function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Ap(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function Vo(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Wo(){const a=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(d,u,f,m,x,g){let p=a[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},a[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function o(d,u,f,m,x,g){const p=r(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,m,x,g){const p=r(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||Ap),n.length>1&&n.sort(u||Vo),i.length>1&&i.sort(u||Vo)}function h(){for(let d=e,u=a.length;d<u;d++){const f=a[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function Rp(){let a=new WeakMap;function e(n,i){const s=a.get(n);let r;return s===void 0?(r=new Wo,a.set(n,[r])):i>=s.length?(r=new Wo,s.push(r)):r=s[i],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function Cp(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ge};break;case"SpotLight":t={position:new U,direction:new U,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new U,halfWidth:new U,halfHeight:new U};break}return a[e.id]=t,t}}}function Pp(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let Lp=0;function Ip(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function Dp(a){const e=new Cp,t=Pp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,s=new tt,r=new tt;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,M=0,y=0,v=0,T=0,A=0,E=0;c.sort(Ip);for(let S=0,_=c.length;S<_;S++){const C=c[S],I=C.color,z=C.intensity,V=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*z,d+=I.g*z,u+=I.b*z;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],z);E++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,H=t.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=k,f++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(I).multiplyScalar(z),k.distance=V,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[x]=k;const q=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,q.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=q.matrix,C.castShadow){const H=t.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=X,v++}x++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(I).multiplyScalar(z),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=k,g++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const q=C.shadow,H=t.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=k,m++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(z),k.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[p]=k,p++}}g>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==T||P.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,P.directionalLength=f,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=T,P.numLightProbes=E,n.version=Lp++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),r.identity(),s.copy(y.matrixWorld),s.premultiply(g),r.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Xo(a){const e=new Dp(a),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function r(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function Up(a){let e=new WeakMap;function t(i,s=0){const r=e.get(i);let o;return r===void 0?(o=new Xo(a),e.set(i,[o])):s>=r.length?(o=new Xo(a),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const zp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Np=`uniform sampler2D shadow_pass;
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
}`;function Fp(a,e,t){let n=new Pa;const i=new Ve,s=new Ve,r=new mt,o=new rh({depthPacking:mc}),l=new ah,c={},h=t.maxTextureSize,d={[Hn]:Ut,[Ut]:Hn,[bt]:bt},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:zp,fragmentShader:Np}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new zt;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new B(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let p=this.type;this.render=function(A,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const S=a.getRenderTarget(),_=a.getActiveCubeFace(),C=a.getActiveMipmapLevel(),I=a.state;I.setBlending(On),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=p!==bn&&this.type===bn,V=p===bn&&this.type!==bn;for(let X=0,k=A.length;X<k;X++){const q=A[X],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const Q=H.getFrameExtents();if(i.multiply(Q),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Q.x),i.x=s.x*Q.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Q.y),i.y=s.y*Q.y,H.mapSize.y=s.y)),H.map===null||z===!0||V===!0){const Se=this.type!==bn?{minFilter:Yt,magFilter:Yt}:{};H.map!==null&&H.map.dispose(),H.map=new li(i.x,i.y,Se),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}a.setRenderTarget(H.map),a.clear();const he=H.getViewportCount();for(let Se=0;Se<he;Se++){const He=H.getViewport(Se);r.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),I.viewport(r),H.updateMatrices(q,Se),n=H.getFrustum(),v(E,P,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===bn&&M(H,P),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,a.setRenderTarget(S,_,C)};function M(A,E){const P=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new li(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,a.setRenderTarget(A.mapPass),a.clear(),a.renderBufferDirect(E,null,P,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,a.setRenderTarget(A.map),a.clear(),a.renderBufferDirect(E,null,P,f,x,null)}function y(A,E,P,S){let _=null;const C=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)_=C;else if(_=P.isPointLight===!0?l:o,a.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const I=_.uuid,z=E.uuid;let V=c[I];V===void 0&&(V={},c[I]=V);let X=V[z];X===void 0&&(X=_.clone(),V[z]=X,E.addEventListener("dispose",T)),_=X}if(_.visible=E.visible,_.wireframe=E.wireframe,S===bn?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:d[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=a.properties.get(_);I.light=P}return _}function v(A,E,P,S,_){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===bn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const z=e.update(A),V=A.material;if(Array.isArray(V)){const X=z.groups;for(let k=0,q=X.length;k<q;k++){const H=X[k],Q=V[H.materialIndex];if(Q&&Q.visible){const he=y(A,Q,S,_);A.onBeforeShadow(a,A,E,P,z,he,H),a.renderBufferDirect(P,null,z,he,A,H),A.onAfterShadow(a,A,E,P,z,he,H)}}}else if(V.visible){const X=y(A,V,S,_);A.onBeforeShadow(a,A,E,P,z,X,null),a.renderBufferDirect(P,null,z,X,A,null),A.onAfterShadow(a,A,E,P,z,X,null)}}const I=A.children;for(let z=0,V=I.length;z<V;z++)v(I[z],E,P,S,_)}function T(A){A.target.removeEventListener("dispose",T);for(const P in c){const S=c[P],_=A.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const Op={[Ir]:Dr,[Ur]:Fr,[zr]:Or,[zi]:Nr,[Dr]:Ir,[Fr]:Ur,[Or]:zr,[Nr]:zi};function Bp(a,e){function t(){let D=!1;const ie=new mt;let ae=null;const pe=new mt(0,0,0,0);return{setMask:function(ee){ae!==ee&&!D&&(a.colorMask(ee,ee,ee,ee),ae=ee)},setLocked:function(ee){D=ee},setClear:function(ee,Z,xe,Ue,ot){ot===!0&&(ee*=Ue,Z*=Ue,xe*=Ue),ie.set(ee,Z,xe,Ue),pe.equals(ie)===!1&&(a.clearColor(ee,Z,xe,Ue),pe.copy(ie))},reset:function(){D=!1,ae=null,pe.set(-1,0,0,0)}}}function n(){let D=!1,ie=!1,ae=null,pe=null,ee=null;return{setReversed:function(Z){if(ie!==Z){const xe=e.get("EXT_clip_control");Z?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),ie=Z;const Ue=ee;ee=null,this.setClear(Ue)}},getReversed:function(){return ie},setTest:function(Z){Z?J(a.DEPTH_TEST):me(a.DEPTH_TEST)},setMask:function(Z){ae!==Z&&!D&&(a.depthMask(Z),ae=Z)},setFunc:function(Z){if(ie&&(Z=Op[Z]),pe!==Z){switch(Z){case Ir:a.depthFunc(a.NEVER);break;case Dr:a.depthFunc(a.ALWAYS);break;case Ur:a.depthFunc(a.LESS);break;case zi:a.depthFunc(a.LEQUAL);break;case zr:a.depthFunc(a.EQUAL);break;case Nr:a.depthFunc(a.GEQUAL);break;case Fr:a.depthFunc(a.GREATER);break;case Or:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}pe=Z}},setLocked:function(Z){D=Z},setClear:function(Z){ee!==Z&&(ie&&(Z=1-Z),a.clearDepth(Z),ee=Z)},reset:function(){D=!1,ae=null,pe=null,ee=null,ie=!1}}}function i(){let D=!1,ie=null,ae=null,pe=null,ee=null,Z=null,xe=null,Ue=null,ot=null;return{setTest:function(Qe){D||(Qe?J(a.STENCIL_TEST):me(a.STENCIL_TEST))},setMask:function(Qe){ie!==Qe&&!D&&(a.stencilMask(Qe),ie=Qe)},setFunc:function(Qe,xn,on){(ae!==Qe||pe!==xn||ee!==on)&&(a.stencilFunc(Qe,xn,on),ae=Qe,pe=xn,ee=on)},setOp:function(Qe,xn,on){(Z!==Qe||xe!==xn||Ue!==on)&&(a.stencilOp(Qe,xn,on),Z=Qe,xe=xn,Ue=on)},setLocked:function(Qe){D=Qe},setClear:function(Qe){ot!==Qe&&(a.clearStencil(Qe),ot=Qe)},reset:function(){D=!1,ie=null,ae=null,pe=null,ee=null,Z=null,xe=null,Ue=null,ot=null}}}const s=new t,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,y=null,v=null,T=null,A=null,E=new Ge(0,0,0),P=0,S=!1,_=null,C=null,I=null,z=null,V=null;const X=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,q=0;const H=a.getParameter(a.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=q>=2);let Q=null,he={};const Se=a.getParameter(a.SCISSOR_BOX),He=a.getParameter(a.VIEWPORT),at=new mt().fromArray(Se),ct=new mt().fromArray(He);function Je(D,ie,ae,pe){const ee=new Uint8Array(4),Z=a.createTexture();a.bindTexture(D,Z),a.texParameteri(D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(D,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let xe=0;xe<ae;xe++)D===a.TEXTURE_3D||D===a.TEXTURE_2D_ARRAY?a.texImage3D(ie,0,a.RGBA,1,1,pe,0,a.RGBA,a.UNSIGNED_BYTE,ee):a.texImage2D(ie+xe,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ee);return Z}const K={};K[a.TEXTURE_2D]=Je(a.TEXTURE_2D,a.TEXTURE_2D,1),K[a.TEXTURE_CUBE_MAP]=Je(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[a.TEXTURE_2D_ARRAY]=Je(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),K[a.TEXTURE_3D]=Je(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),J(a.DEPTH_TEST),r.setFunc(zi),Le(!1),Me(Wa),J(a.CULL_FACE),ht(On);function J(D){h[D]!==!0&&(a.enable(D),h[D]=!0)}function me(D){h[D]!==!1&&(a.disable(D),h[D]=!1)}function De(D,ie){return d[D]!==ie?(a.bindFramebuffer(D,ie),d[D]=ie,D===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=ie),D===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=ie),!0):!1}function Te(D,ie){let ae=f,pe=!1;if(D){ae=u.get(ie),ae===void 0&&(ae=[],u.set(ie,ae));const ee=D.textures;if(ae.length!==ee.length||ae[0]!==a.COLOR_ATTACHMENT0){for(let Z=0,xe=ee.length;Z<xe;Z++)ae[Z]=a.COLOR_ATTACHMENT0+Z;ae.length=ee.length,pe=!0}}else ae[0]!==a.BACK&&(ae[0]=a.BACK,pe=!0);pe&&a.drawBuffers(ae)}function Ye(D){return m!==D?(a.useProgram(D),m=D,!0):!1}const Et={[ti]:a.FUNC_ADD,[Gl]:a.FUNC_SUBTRACT,[Vl]:a.FUNC_REVERSE_SUBTRACT};Et[Wl]=a.MIN,Et[Xl]=a.MAX;const L={[Yl]:a.ZERO,[ql]:a.ONE,[$l]:a.SRC_COLOR,[Pr]:a.SRC_ALPHA,[ec]:a.SRC_ALPHA_SATURATE,[Jl]:a.DST_COLOR,[Zl]:a.DST_ALPHA,[Kl]:a.ONE_MINUS_SRC_COLOR,[Lr]:a.ONE_MINUS_SRC_ALPHA,[Ql]:a.ONE_MINUS_DST_COLOR,[jl]:a.ONE_MINUS_DST_ALPHA,[tc]:a.CONSTANT_COLOR,[nc]:a.ONE_MINUS_CONSTANT_COLOR,[ic]:a.CONSTANT_ALPHA,[sc]:a.ONE_MINUS_CONSTANT_ALPHA};function ht(D,ie,ae,pe,ee,Z,xe,Ue,ot,Qe){if(D===On){x===!0&&(me(a.BLEND),x=!1);return}if(x===!1&&(J(a.BLEND),x=!0),D!==Hl){if(D!==g||Qe!==S){if((p!==ti||v!==ti)&&(a.blendEquation(a.FUNC_ADD),p=ti,v=ti),Qe)switch(D){case Di:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case ii:a.blendFunc(a.ONE,a.ONE);break;case Xa:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Ya:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Di:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case ii:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Xa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ya:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,y=null,T=null,A=null,E.set(0,0,0),P=0,g=D,S=Qe}return}ee=ee||ie,Z=Z||ae,xe=xe||pe,(ie!==p||ee!==v)&&(a.blendEquationSeparate(Et[ie],Et[ee]),p=ie,v=ee),(ae!==M||pe!==y||Z!==T||xe!==A)&&(a.blendFuncSeparate(L[ae],L[pe],L[Z],L[xe]),M=ae,y=pe,T=Z,A=xe),(Ue.equals(E)===!1||ot!==P)&&(a.blendColor(Ue.r,Ue.g,Ue.b,ot),E.copy(Ue),P=ot),g=D,S=!1}function ze(D,ie){D.side===bt?me(a.CULL_FACE):J(a.CULL_FACE);let ae=D.side===Ut;ie&&(ae=!ae),Le(ae),D.blending===Di&&D.transparent===!1?ht(On):ht(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);const pe=D.stencilWrite;o.setTest(pe),pe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ve(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(a.SAMPLE_ALPHA_TO_COVERAGE):me(a.SAMPLE_ALPHA_TO_COVERAGE)}function Le(D){_!==D&&(D?a.frontFace(a.CW):a.frontFace(a.CCW),_=D)}function Me(D){D!==Ol?(J(a.CULL_FACE),D!==C&&(D===Wa?a.cullFace(a.BACK):D===Bl?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):me(a.CULL_FACE),C=D}function dt(D){D!==I&&(k&&a.lineWidth(D),I=D)}function ve(D,ie,ae){D?(J(a.POLYGON_OFFSET_FILL),(z!==ie||V!==ae)&&(a.polygonOffset(ie,ae),z=ie,V=ae)):me(a.POLYGON_OFFSET_FILL)}function Oe(D){D?J(a.SCISSOR_TEST):me(a.SCISSOR_TEST)}function yt(D){D===void 0&&(D=a.TEXTURE0+X-1),Q!==D&&(a.activeTexture(D),Q=D)}function gt(D,ie,ae){ae===void 0&&(Q===null?ae=a.TEXTURE0+X-1:ae=Q);let pe=he[ae];pe===void 0&&(pe={type:void 0,texture:void 0},he[ae]=pe),(pe.type!==D||pe.texture!==ie)&&(Q!==ae&&(a.activeTexture(ae),Q=ae),a.bindTexture(D,ie||K[D]),pe.type=D,pe.texture=ie)}function R(){const D=he[Q];D!==void 0&&D.type!==void 0&&(a.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function w(){try{a.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{a.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{a.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{a.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{a.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{a.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{a.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{a.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{a.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{a.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(D){at.equals(D)===!1&&(a.scissor(D.x,D.y,D.z,D.w),at.copy(D))}function Pe(D){ct.equals(D)===!1&&(a.viewport(D.x,D.y,D.z,D.w),ct.copy(D))}function be(D,ie){let ae=c.get(ie);ae===void 0&&(ae=new WeakMap,c.set(ie,ae));let pe=ae.get(D);pe===void 0&&(pe=a.getUniformBlockIndex(ie,D.name),ae.set(D,pe))}function ce(D,ie){const pe=c.get(ie).get(D);l.get(ie)!==pe&&(a.uniformBlockBinding(ie,pe,D.__bindingPointIndex),l.set(ie,pe))}function Ne(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},Q=null,he={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,y=null,v=null,T=null,A=null,E=new Ge(0,0,0),P=0,S=!1,_=null,C=null,I=null,z=null,V=null,at.set(0,0,a.canvas.width,a.canvas.height),ct.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:J,disable:me,bindFramebuffer:De,drawBuffers:Te,useProgram:Ye,setBlending:ht,setMaterial:ze,setFlipSided:Le,setCullFace:Me,setLineWidth:dt,setPolygonOffset:ve,setScissorTest:Oe,activeTexture:yt,bindTexture:gt,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:O,texImage2D:we,texImage3D:ne,updateUBOMapping:be,uniformBlockBinding:ce,texStorage2D:se,texStorage3D:ye,texSubImage2D:$,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ee,scissor:fe,viewport:Pe,reset:Ne}}function kp(a,e,t,n,i,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return f?new OffscreenCanvas(R,w):Xs("canvas")}function x(R,w,O){let $=1;const j=gt(R);if((j.width>O||j.height>O)&&($=O/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor($*j.width),Ee=Math.floor($*j.height);d===void 0&&(d=m(Y,Ee));const se=w?m(Y,Ee):d;return se.width=Y,se.height=Ee,se.getContext("2d").drawImage(R,0,0,Y,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Ee+")."),se}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){a.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?a.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function y(R,w,O,$,j=!1){if(R!==null){if(a[R]!==void 0)return a[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=w;if(w===a.RED&&(O===a.FLOAT&&(Y=a.R32F),O===a.HALF_FLOAT&&(Y=a.R16F),O===a.UNSIGNED_BYTE&&(Y=a.R8)),w===a.RED_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.R8UI),O===a.UNSIGNED_SHORT&&(Y=a.R16UI),O===a.UNSIGNED_INT&&(Y=a.R32UI),O===a.BYTE&&(Y=a.R8I),O===a.SHORT&&(Y=a.R16I),O===a.INT&&(Y=a.R32I)),w===a.RG&&(O===a.FLOAT&&(Y=a.RG32F),O===a.HALF_FLOAT&&(Y=a.RG16F),O===a.UNSIGNED_BYTE&&(Y=a.RG8)),w===a.RG_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.RG8UI),O===a.UNSIGNED_SHORT&&(Y=a.RG16UI),O===a.UNSIGNED_INT&&(Y=a.RG32UI),O===a.BYTE&&(Y=a.RG8I),O===a.SHORT&&(Y=a.RG16I),O===a.INT&&(Y=a.RG32I)),w===a.RGB_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.RGB8UI),O===a.UNSIGNED_SHORT&&(Y=a.RGB16UI),O===a.UNSIGNED_INT&&(Y=a.RGB32UI),O===a.BYTE&&(Y=a.RGB8I),O===a.SHORT&&(Y=a.RGB16I),O===a.INT&&(Y=a.RGB32I)),w===a.RGBA_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.RGBA8UI),O===a.UNSIGNED_SHORT&&(Y=a.RGBA16UI),O===a.UNSIGNED_INT&&(Y=a.RGBA32UI),O===a.BYTE&&(Y=a.RGBA8I),O===a.SHORT&&(Y=a.RGBA16I),O===a.INT&&(Y=a.RGBA32I)),w===a.RGB&&(O===a.UNSIGNED_INT_5_9_9_9_REV&&(Y=a.RGB9_E5),O===a.UNSIGNED_INT_10F_11F_11F_REV&&(Y=a.R11F_G11F_B10F)),w===a.RGBA){const Ee=j?Vs:je.getTransfer($);O===a.FLOAT&&(Y=a.RGBA32F),O===a.HALF_FLOAT&&(Y=a.RGBA16F),O===a.UNSIGNED_BYTE&&(Y=Ee===it?a.SRGB8_ALPHA8:a.RGBA8),O===a.UNSIGNED_SHORT_4_4_4_4&&(Y=a.RGBA4),O===a.UNSIGNED_SHORT_5_5_5_1&&(Y=a.RGB5_A1)}return(Y===a.R16F||Y===a.R32F||Y===a.RG16F||Y===a.RG32F||Y===a.RGBA16F||Y===a.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(R,w){let O;return R?w===null||w===oi||w===ts?O=a.DEPTH24_STENCIL8:w===pn?O=a.DEPTH32F_STENCIL8:w===es&&(O=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===oi||w===ts?O=a.DEPTH_COMPONENT24:w===pn?O=a.DEPTH_COMPONENT32F:w===es&&(O=a.DEPTH_COMPONENT16),O}function T(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Yt&&R.minFilter!==un?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function A(R){const w=R.target;w.removeEventListener("dispose",A),P(w),w.isVideoTexture&&h.delete(w)}function E(R){const w=R.target;w.removeEventListener("dispose",E),_(w)}function P(R){const w=n.get(R);if(w.__webglInit===void 0)return;const O=R.source,$=u.get(O);if($){const j=$[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(R),Object.keys($).length===0&&u.delete(O)}n.remove(R)}function S(R){const w=n.get(R);a.deleteTexture(w.__webglTexture);const O=R.source,$=u.get(O);delete $[w.__cacheKey],r.memory.textures--}function _(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let j=0;j<w.__webglFramebuffer[$].length;j++)a.deleteFramebuffer(w.__webglFramebuffer[$][j]);else a.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)a.deleteFramebuffer(w.__webglFramebuffer[$]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const O=R.textures;for(let $=0,j=O.length;$<j;$++){const Y=n.get(O[$]);Y.__webglTexture&&(a.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(O[$])}n.remove(R)}let C=0;function I(){C=0}function z(){const R=C;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),C+=1,R}function V(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function X(R,w){const O=n.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,R,w);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,O.__webglTexture,a.TEXTURE0+w)}function k(R,w){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){K(O,R,w);return}t.bindTexture(a.TEXTURE_2D_ARRAY,O.__webglTexture,a.TEXTURE0+w)}function q(R,w){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){K(O,R,w);return}t.bindTexture(a.TEXTURE_3D,O.__webglTexture,a.TEXTURE0+w)}function H(R,w){const O=n.get(R);if(R.version>0&&O.__version!==R.version){J(O,R,w);return}t.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+w)}const Q={[ai]:a.REPEAT,[fn]:a.CLAMP_TO_EDGE,[Hr]:a.MIRRORED_REPEAT},he={[Yt]:a.NEAREST,[uc]:a.NEAREST_MIPMAP_NEAREST,[ds]:a.NEAREST_MIPMAP_LINEAR,[un]:a.LINEAR,[Zs]:a.LINEAR_MIPMAP_NEAREST,[si]:a.LINEAR_MIPMAP_LINEAR},Se={[xc]:a.NEVER,[wc]:a.ALWAYS,[_c]:a.LESS,[pl]:a.LEQUAL,[Mc]:a.EQUAL,[Sc]:a.GEQUAL,[vc]:a.GREATER,[yc]:a.NOTEQUAL};function He(R,w){if(w.type===pn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===un||w.magFilter===Zs||w.magFilter===ds||w.magFilter===si||w.minFilter===un||w.minFilter===Zs||w.minFilter===ds||w.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(R,a.TEXTURE_WRAP_S,Q[w.wrapS]),a.texParameteri(R,a.TEXTURE_WRAP_T,Q[w.wrapT]),(R===a.TEXTURE_3D||R===a.TEXTURE_2D_ARRAY)&&a.texParameteri(R,a.TEXTURE_WRAP_R,Q[w.wrapR]),a.texParameteri(R,a.TEXTURE_MAG_FILTER,he[w.magFilter]),a.texParameteri(R,a.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(a.texParameteri(R,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(R,a.TEXTURE_COMPARE_FUNC,Se[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Yt||w.minFilter!==ds&&w.minFilter!==si||w.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");a.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function at(R,w){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",A));const $=w.source;let j=u.get($);j===void 0&&(j={},u.set($,j));const Y=V(w);if(Y!==R.__cacheKey){j[Y]===void 0&&(j[Y]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,O=!0),j[Y].usedTimes++;const Ee=j[R.__cacheKey];Ee!==void 0&&(j[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(w)),R.__cacheKey=Y,R.__webglTexture=j[Y].texture}return O}function ct(R,w,O){return Math.floor(Math.floor(R/O)/w)}function Je(R,w,O,$){const Y=R.updateRanges;if(Y.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,w.width,w.height,O,$,w.data);else{Y.sort((ne,fe)=>ne.start-fe.start);let Ee=0;for(let ne=1;ne<Y.length;ne++){const fe=Y[Ee],Pe=Y[ne],be=fe.start+fe.count,ce=ct(Pe.start,w.width,4),Ne=ct(fe.start,w.width,4);Pe.start<=be+1&&ce===Ne&&ct(Pe.start+Pe.count-1,w.width,4)===ce?fe.count=Math.max(fe.count,Pe.start+Pe.count-fe.start):(++Ee,Y[Ee]=Pe)}Y.length=Ee+1;const se=a.getParameter(a.UNPACK_ROW_LENGTH),ye=a.getParameter(a.UNPACK_SKIP_PIXELS),we=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,w.width);for(let ne=0,fe=Y.length;ne<fe;ne++){const Pe=Y[ne],be=Math.floor(Pe.start/4),ce=Math.ceil(Pe.count/4),Ne=be%w.width,D=Math.floor(be/w.width),ie=ce,ae=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,Ne),a.pixelStorei(a.UNPACK_SKIP_ROWS,D),t.texSubImage2D(a.TEXTURE_2D,0,Ne,D,ie,ae,O,$,w.data)}R.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,se),a.pixelStorei(a.UNPACK_SKIP_PIXELS,ye),a.pixelStorei(a.UNPACK_SKIP_ROWS,we)}}function K(R,w,O){let $=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=a.TEXTURE_3D);const j=at(R,w),Y=w.source;t.bindTexture($,R.__webglTexture,a.TEXTURE0+O);const Ee=n.get(Y);if(Y.version!==Ee.__version||j===!0){t.activeTexture(a.TEXTURE0+O);const se=je.getPrimaries(je.workingColorSpace),ye=w.colorSpace===Nn?null:je.getPrimaries(w.colorSpace),we=w.colorSpace===Nn||se===ye?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ne=x(w.image,!1,i.maxTextureSize);ne=yt(w,ne);const fe=s.convert(w.format,w.colorSpace),Pe=s.convert(w.type);let be=y(w.internalFormat,fe,Pe,w.colorSpace,w.isVideoTexture);He($,w);let ce;const Ne=w.mipmaps,D=w.isVideoTexture!==!0,ie=Ee.__version===void 0||j===!0,ae=Y.dataReady,pe=T(w,ne);if(w.isDepthTexture)be=v(w.format===is,w.type),ie&&(D?t.texStorage2D(a.TEXTURE_2D,1,be,ne.width,ne.height):t.texImage2D(a.TEXTURE_2D,0,be,ne.width,ne.height,0,fe,Pe,null));else if(w.isDataTexture)if(Ne.length>0){D&&ie&&t.texStorage2D(a.TEXTURE_2D,pe,be,Ne[0].width,Ne[0].height);for(let ee=0,Z=Ne.length;ee<Z;ee++)ce=Ne[ee],D?ae&&t.texSubImage2D(a.TEXTURE_2D,ee,0,0,ce.width,ce.height,fe,Pe,ce.data):t.texImage2D(a.TEXTURE_2D,ee,be,ce.width,ce.height,0,fe,Pe,ce.data);w.generateMipmaps=!1}else D?(ie&&t.texStorage2D(a.TEXTURE_2D,pe,be,ne.width,ne.height),ae&&Je(w,ne,fe,Pe)):t.texImage2D(a.TEXTURE_2D,0,be,ne.width,ne.height,0,fe,Pe,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){D&&ie&&t.texStorage3D(a.TEXTURE_2D_ARRAY,pe,be,Ne[0].width,Ne[0].height,ne.depth);for(let ee=0,Z=Ne.length;ee<Z;ee++)if(ce=Ne[ee],w.format!==rn)if(fe!==null)if(D){if(ae)if(w.layerUpdates.size>0){const xe=yo(ce.width,ce.height,w.format,w.type);for(const Ue of w.layerUpdates){const ot=ce.data.subarray(Ue*xe/ce.data.BYTES_PER_ELEMENT,(Ue+1)*xe/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ee,0,0,Ue,ce.width,ce.height,1,fe,ot)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,ne.depth,fe,ce.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,ee,be,ce.width,ce.height,ne.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ae&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,ne.depth,fe,Pe,ce.data):t.texImage3D(a.TEXTURE_2D_ARRAY,ee,be,ce.width,ce.height,ne.depth,0,fe,Pe,ce.data)}else{D&&ie&&t.texStorage2D(a.TEXTURE_2D,pe,be,Ne[0].width,Ne[0].height);for(let ee=0,Z=Ne.length;ee<Z;ee++)ce=Ne[ee],w.format!==rn?fe!==null?D?ae&&t.compressedTexSubImage2D(a.TEXTURE_2D,ee,0,0,ce.width,ce.height,fe,ce.data):t.compressedTexImage2D(a.TEXTURE_2D,ee,be,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ae&&t.texSubImage2D(a.TEXTURE_2D,ee,0,0,ce.width,ce.height,fe,Pe,ce.data):t.texImage2D(a.TEXTURE_2D,ee,be,ce.width,ce.height,0,fe,Pe,ce.data)}else if(w.isDataArrayTexture)if(D){if(ie&&t.texStorage3D(a.TEXTURE_2D_ARRAY,pe,be,ne.width,ne.height,ne.depth),ae)if(w.layerUpdates.size>0){const ee=yo(ne.width,ne.height,w.format,w.type);for(const Z of w.layerUpdates){const xe=ne.data.subarray(Z*ee/ne.data.BYTES_PER_ELEMENT,(Z+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,fe,Pe,xe)}w.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,fe,Pe,ne.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,be,ne.width,ne.height,ne.depth,0,fe,Pe,ne.data);else if(w.isData3DTexture)D?(ie&&t.texStorage3D(a.TEXTURE_3D,pe,be,ne.width,ne.height,ne.depth),ae&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,fe,Pe,ne.data)):t.texImage3D(a.TEXTURE_3D,0,be,ne.width,ne.height,ne.depth,0,fe,Pe,ne.data);else if(w.isFramebufferTexture){if(ie)if(D)t.texStorage2D(a.TEXTURE_2D,pe,be,ne.width,ne.height);else{let ee=ne.width,Z=ne.height;for(let xe=0;xe<pe;xe++)t.texImage2D(a.TEXTURE_2D,xe,be,ee,Z,0,fe,Pe,null),ee>>=1,Z>>=1}}else if(Ne.length>0){if(D&&ie){const ee=gt(Ne[0]);t.texStorage2D(a.TEXTURE_2D,pe,be,ee.width,ee.height)}for(let ee=0,Z=Ne.length;ee<Z;ee++)ce=Ne[ee],D?ae&&t.texSubImage2D(a.TEXTURE_2D,ee,0,0,fe,Pe,ce):t.texImage2D(a.TEXTURE_2D,ee,be,fe,Pe,ce);w.generateMipmaps=!1}else if(D){if(ie){const ee=gt(ne);t.texStorage2D(a.TEXTURE_2D,pe,be,ee.width,ee.height)}ae&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,fe,Pe,ne)}else t.texImage2D(a.TEXTURE_2D,0,be,fe,Pe,ne);g(w)&&p($),Ee.__version=Y.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function J(R,w,O){if(w.image.length!==6)return;const $=at(R,w),j=w.source;t.bindTexture(a.TEXTURE_CUBE_MAP,R.__webglTexture,a.TEXTURE0+O);const Y=n.get(j);if(j.version!==Y.__version||$===!0){t.activeTexture(a.TEXTURE0+O);const Ee=je.getPrimaries(je.workingColorSpace),se=w.colorSpace===Nn?null:je.getPrimaries(w.colorSpace),ye=w.colorSpace===Nn||Ee===se?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const we=w.isCompressedTexture||w.image[0].isCompressedTexture,ne=w.image[0]&&w.image[0].isDataTexture,fe=[];for(let Z=0;Z<6;Z++)!we&&!ne?fe[Z]=x(w.image[Z],!0,i.maxCubemapSize):fe[Z]=ne?w.image[Z].image:w.image[Z],fe[Z]=yt(w,fe[Z]);const Pe=fe[0],be=s.convert(w.format,w.colorSpace),ce=s.convert(w.type),Ne=y(w.internalFormat,be,ce,w.colorSpace),D=w.isVideoTexture!==!0,ie=Y.__version===void 0||$===!0,ae=j.dataReady;let pe=T(w,Pe);He(a.TEXTURE_CUBE_MAP,w);let ee;if(we){D&&ie&&t.texStorage2D(a.TEXTURE_CUBE_MAP,pe,Ne,Pe.width,Pe.height);for(let Z=0;Z<6;Z++){ee=fe[Z].mipmaps;for(let xe=0;xe<ee.length;xe++){const Ue=ee[xe];w.format!==rn?be!==null?D?ae&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,0,0,Ue.width,Ue.height,be,Ue.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,Ne,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ae&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,0,0,Ue.width,Ue.height,be,ce,Ue.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,Ne,Ue.width,Ue.height,0,be,ce,Ue.data)}}}else{if(ee=w.mipmaps,D&&ie){ee.length>0&&pe++;const Z=gt(fe[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,pe,Ne,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){D?ae&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,fe[Z].width,fe[Z].height,be,ce,fe[Z].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ne,fe[Z].width,fe[Z].height,0,be,ce,fe[Z].data);for(let xe=0;xe<ee.length;xe++){const ot=ee[xe].image[Z].image;D?ae&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,0,0,ot.width,ot.height,be,ce,ot.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,Ne,ot.width,ot.height,0,be,ce,ot.data)}}else{D?ae&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,be,ce,fe[Z]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ne,be,ce,fe[Z]);for(let xe=0;xe<ee.length;xe++){const Ue=ee[xe];D?ae&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,0,0,be,ce,Ue.image[Z]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,Ne,be,ce,Ue.image[Z])}}}g(w)&&p(a.TEXTURE_CUBE_MAP),Y.__version=j.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function me(R,w,O,$,j,Y){const Ee=s.convert(O.format,O.colorSpace),se=s.convert(O.type),ye=y(O.internalFormat,Ee,se,O.colorSpace),we=n.get(w),ne=n.get(O);if(ne.__renderTarget=w,!we.__hasExternalTextures){const fe=Math.max(1,w.width>>Y),Pe=Math.max(1,w.height>>Y);j===a.TEXTURE_3D||j===a.TEXTURE_2D_ARRAY?t.texImage3D(j,Y,ye,fe,Pe,w.depth,0,Ee,se,null):t.texImage2D(j,Y,ye,fe,Pe,0,Ee,se,null)}t.bindFramebuffer(a.FRAMEBUFFER,R),ve(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,$,j,ne.__webglTexture,0,dt(w)):(j===a.TEXTURE_2D||j>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,$,j,ne.__webglTexture,Y),t.bindFramebuffer(a.FRAMEBUFFER,null)}function De(R,w,O){if(a.bindRenderbuffer(a.RENDERBUFFER,R),w.depthBuffer){const $=w.depthTexture,j=$&&$.isDepthTexture?$.type:null,Y=v(w.stencilBuffer,j),Ee=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,se=dt(w);ve(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,se,Y,w.width,w.height):O?a.renderbufferStorageMultisample(a.RENDERBUFFER,se,Y,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,Y,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ee,a.RENDERBUFFER,R)}else{const $=w.textures;for(let j=0;j<$.length;j++){const Y=$[j],Ee=s.convert(Y.format,Y.colorSpace),se=s.convert(Y.type),ye=y(Y.internalFormat,Ee,se,Y.colorSpace),we=dt(w);O&&ve(w)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,we,ye,w.width,w.height):ve(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,we,ye,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,ye,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Te(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);const j=$.__webglTexture,Y=dt(w);if(w.depthTexture.format===ns)ve(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,j,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,j,0);else if(w.depthTexture.format===is)ve(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,j,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ye(R){const w=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const $=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=$}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const $=R.texture.mipmaps;$&&$.length>0?Te(w.__webglFramebuffer[0],R):Te(w.__webglFramebuffer,R)}else if(O){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=a.createRenderbuffer(),De(w.__webglDepthbuffer[$],R,!1);else{const j=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[$];a.bindRenderbuffer(a.RENDERBUFFER,Y),a.framebufferRenderbuffer(a.FRAMEBUFFER,j,a.RENDERBUFFER,Y)}}else{const $=R.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),De(w.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Y),a.framebufferRenderbuffer(a.FRAMEBUFFER,j,a.RENDERBUFFER,Y)}}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Et(R,w,O){const $=n.get(R);w!==void 0&&me($.__webglFramebuffer,R,R.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),O!==void 0&&Ye(R)}function L(R){const w=R.texture,O=n.get(R),$=n.get(w);R.addEventListener("dispose",E);const j=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Ee=j.length>1;if(Ee||($.__webglTexture===void 0&&($.__webglTexture=a.createTexture()),$.__version=w.version,r.memory.textures++),Y){O.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[se]=[];for(let ye=0;ye<w.mipmaps.length;ye++)O.__webglFramebuffer[se][ye]=a.createFramebuffer()}else O.__webglFramebuffer[se]=a.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)O.__webglFramebuffer[se]=a.createFramebuffer()}else O.__webglFramebuffer=a.createFramebuffer();if(Ee)for(let se=0,ye=j.length;se<ye;se++){const we=n.get(j[se]);we.__webglTexture===void 0&&(we.__webglTexture=a.createTexture(),r.memory.textures++)}if(R.samples>0&&ve(R)===!1){O.__webglMultisampledFramebuffer=a.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let se=0;se<j.length;se++){const ye=j[se];O.__webglColorRenderbuffer[se]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,O.__webglColorRenderbuffer[se]);const we=s.convert(ye.format,ye.colorSpace),ne=s.convert(ye.type),fe=y(ye.internalFormat,we,ne,ye.colorSpace,R.isXRRenderTarget===!0),Pe=dt(R);a.renderbufferStorageMultisample(a.RENDERBUFFER,Pe,fe,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+se,a.RENDERBUFFER,O.__webglColorRenderbuffer[se])}a.bindRenderbuffer(a.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=a.createRenderbuffer(),De(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Y){t.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture),He(a.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps&&w.mipmaps.length>0)for(let ye=0;ye<w.mipmaps.length;ye++)me(O.__webglFramebuffer[se][ye],R,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye);else me(O.__webglFramebuffer[se],R,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(w)&&p(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let se=0,ye=j.length;se<ye;se++){const we=j[se],ne=n.get(we);let fe=a.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(fe,ne.__webglTexture),He(fe,we),me(O.__webglFramebuffer,R,we,a.COLOR_ATTACHMENT0+se,fe,0),g(we)&&p(fe)}t.unbindTexture()}else{let se=a.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(se,$.__webglTexture),He(se,w),w.mipmaps&&w.mipmaps.length>0)for(let ye=0;ye<w.mipmaps.length;ye++)me(O.__webglFramebuffer[ye],R,w,a.COLOR_ATTACHMENT0,se,ye);else me(O.__webglFramebuffer,R,w,a.COLOR_ATTACHMENT0,se,0);g(w)&&p(se),t.unbindTexture()}R.depthBuffer&&Ye(R)}function ht(R){const w=R.textures;for(let O=0,$=w.length;O<$;O++){const j=w[O];if(g(j)){const Y=M(R),Ee=n.get(j).__webglTexture;t.bindTexture(Y,Ee),p(Y),t.unbindTexture()}}}const ze=[],Le=[];function Me(R){if(R.samples>0){if(ve(R)===!1){const w=R.textures,O=R.width,$=R.height;let j=a.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ee=n.get(R),se=w.length>1;if(se)for(let we=0;we<w.length;we++)t.bindFramebuffer(a.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Ee.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const ye=R.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let we=0;we<w.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=a.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=a.STENCIL_BUFFER_BIT)),se){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);const ne=n.get(w[we]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,ne,0)}a.blitFramebuffer(0,0,O,$,0,0,O,$,j,a.NEAREST),l===!0&&(ze.length=0,Le.length=0,ze.push(a.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ze.push(Y),Le.push(Y),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Le)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),se)for(let we=0;we<w.length;we++){t.bindFramebuffer(a.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);const ne=n.get(w[we]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Ee.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.TEXTURE_2D,ne,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function dt(R){return Math.min(i.maxSamples,R.samples)}function ve(R){const w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Oe(R){const w=r.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function yt(R,w){const O=R.colorSpace,$=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Oi&&O!==Nn&&(je.getTransfer(O)===it?($!==rn||j!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=I,this.setTexture2D=X,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Et,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ve}function Hp(a,e){function t(n,i=Nn){let s;const r=je.getTransfer(i);if(n===gn)return a.UNSIGNED_BYTE;if(n===Sa)return a.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return a.UNSIGNED_SHORT_5_5_5_1;if(n===ll)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===al)return a.BYTE;if(n===ol)return a.SHORT;if(n===es)return a.UNSIGNED_SHORT;if(n===ya)return a.INT;if(n===oi)return a.UNSIGNED_INT;if(n===pn)return a.FLOAT;if(n===rs)return a.HALF_FLOAT;if(n===hl)return a.ALPHA;if(n===dl)return a.RGB;if(n===rn)return a.RGBA;if(n===ns)return a.DEPTH_COMPONENT;if(n===is)return a.DEPTH_STENCIL;if(n===ba)return a.RED;if(n===Ea)return a.RED_INTEGER;if(n===fl)return a.RG;if(n===Ta)return a.RG_INTEGER;if(n===Aa)return a.RGBA_INTEGER;if(n===Ns||n===Fs||n===Os||n===Bs)if(r===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ns)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ns)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gr||n===Vr||n===Wr||n===Xr)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Gr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yr||n===qr||n===$r)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Yr||n===qr)return r===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$r)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kr||n===Zr||n===jr||n===Jr||n===Qr||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Kr)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zr)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jr)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jr)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qr)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ea)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===na)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ia)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sa)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ra)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oa)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===la)return r===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===ha||n===da)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ca)return r===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ha)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===da)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fa||n===ua||n===pa||n===ma)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===fa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ua)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ma)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}const Gp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vp=`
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

}`;class Wp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new El(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new an({vertexShader:Gp,fragmentShader:Vp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xp extends ki{constructor(e,t){super();const n=this;let i=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new Wp,p={},M=t.getContextAttributes();let y=null,v=null;const T=[],A=[],E=new Ve;let P=null;const S=new Jt;S.viewport=new mt;const _=new Jt;_.viewport=new mt;const C=[S,_],I=new dh;let z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=T[K];return J===void 0&&(J=new Mr,T[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=T[K];return J===void 0&&(J=new Mr,T[K]=J),J.getGripSpace()},this.getHand=function(K){let J=T[K];return J===void 0&&(J=new Mr,T[K]=J),J.getHandSpace()};function X(K){const J=A.indexOf(K.inputSource);if(J===-1)return;const me=T[J];me!==void 0&&(me.update(K.inputSource,K.frame,c||r),me.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",q);for(let K=0;K<T.length;K++){const J=A[K];J!==null&&(A[K]=null,T[K].disconnect(J))}z=null,V=null,g.reset();for(const K in p)delete p[K];e.setRenderTarget(y),f=null,u=null,d=null,i=null,v=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",k),i.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,De=null,Te=null;M.depth&&(Te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?is:ns,De=M.stencil?ts:oi);const Ye={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ye),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new li(u.textureWidth,u.textureHeight,{format:rn,type:gn,depthTexture:new bl(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new li(f.framebufferWidth,f.framebufferHeight,{format:rn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Je.setContext(i),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(K){for(let J=0;J<K.removed.length;J++){const me=K.removed[J],De=A.indexOf(me);De>=0&&(A[De]=null,T[De].disconnect(me))}for(let J=0;J<K.added.length;J++){const me=K.added[J];let De=A.indexOf(me);if(De===-1){for(let Ye=0;Ye<T.length;Ye++)if(Ye>=A.length){A.push(me),De=Ye;break}else if(A[Ye]===null){A[Ye]=me,De=Ye;break}if(De===-1)break}const Te=T[De];Te&&Te.connect(me)}}const H=new U,Q=new U;function he(K,J,me){H.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(me.matrixWorld);const De=H.distanceTo(Q),Te=J.projectionMatrix.elements,Ye=me.projectionMatrix.elements,Et=Te[14]/(Te[10]-1),L=Te[14]/(Te[10]+1),ht=(Te[9]+1)/Te[5],ze=(Te[9]-1)/Te[5],Le=(Te[8]-1)/Te[0],Me=(Ye[8]+1)/Ye[0],dt=Et*Le,ve=Et*Me,Oe=De/(-Le+Me),yt=Oe*-Le;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(yt),K.translateZ(Oe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Te[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const gt=Et+Oe,R=L+Oe,w=dt-yt,O=ve+(De-yt),$=ht*L/R*gt,j=ze*L/R*gt;K.projectionMatrix.makePerspective(w,O,$,j,gt,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Se(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let J=K.near,me=K.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(me=g.depthFar)),I.near=_.near=S.near=J,I.far=_.far=S.far=me,(z!==I.near||V!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,V=I.far),I.layers.mask=K.layers.mask|6,S.layers.mask=I.layers.mask&3,_.layers.mask=I.layers.mask&5;const De=K.parent,Te=I.cameras;Se(I,De);for(let Ye=0;Ye<Te.length;Ye++)Se(Te[Ye],De);Te.length===2?he(I,S,_):I.projectionMatrix.copy(S.projectionMatrix),He(K,I,De)};function He(K,J,me){me===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ga*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(K){return p[K]};let at=null;function ct(K,J){if(h=J.getViewerPose(c||r),m=J,h!==null){const me=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let De=!1;me.length!==I.cameras.length&&(I.cameras.length=0,De=!0);for(let L=0;L<me.length;L++){const ht=me[L];let ze=null;if(f!==null)ze=f.getViewport(ht);else{const Me=d.getViewSubImage(u,ht);ze=Me.viewport,L===0&&(e.setRenderTargetTextures(v,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(v))}let Le=C[L];Le===void 0&&(Le=new Jt,Le.layers.enable(L),Le.viewport=new mt,C[L]=Le),Le.matrix.fromArray(ht.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(ht.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ze.x,ze.y,ze.width,ze.height),L===0&&(I.matrix.copy(Le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),De===!0&&I.cameras.push(Le)}const Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const L=d.getDepthInformation(me[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let L=0;L<me.length;L++){const ht=me[L].camera;if(ht){let ze=p[ht];ze||(ze=new El,p[ht]=ze);const Le=d.getCameraImage(ht);ze.sourceTexture=Le}}}}for(let me=0;me<T.length;me++){const De=A[me],Te=T[me];De!==null&&Te!==void 0&&Te.update(De,J,c||r)}at&&at(K,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const Je=new Al;Je.setAnimationLoop(ct),this.setAnimationLoop=function(K){at=K},this.dispose=function(){}}}const jn=new Qt,Yp=new tt;function qp(a,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yl(a)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ut&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ut&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=e.get(p),y=M.envMap,v=M.envMapRotation;y&&(g.envMap.value=y,jn.copy(v),jn.x*=-1,jn.y*=-1,jn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),g.envMapRotation.value.setFromMatrix4(Yp.makeRotationFromEuler(jn)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $p(a,e,t,n){let i={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const v=y.program;n.uniformBlockBinding(M,v)}function c(M,y){let v=i[M.id];v===void 0&&(m(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",g));const T=y.program;n.updateUBOMapping(M,T);const A=e.render.frame;s[M.id]!==A&&(u(M),s[M.id]=A)}function h(M){const y=d();M.__bindingPointIndex=y;const v=a.createBuffer(),T=M.__size,A=M.usage;return a.bindBuffer(a.UNIFORM_BUFFER,v),a.bufferData(a.UNIFORM_BUFFER,T,A),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,y,v),v}function d(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const y=i[M.id],v=M.uniforms,T=M.__cache;a.bindBuffer(a.UNIFORM_BUFFER,y);for(let A=0,E=v.length;A<E;A++){const P=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,_=P.length;S<_;S++){const C=P[S];if(f(C,A,S,T)===!0){const I=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let X=0;X<z.length;X++){const k=z[X],q=x(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,a.bufferSubData(a.UNIFORM_BUFFER,I+V,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,I,C.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(M,y,v,T){const A=M.value,E=y+"_"+v;if(T[E]===void 0)return typeof A=="number"||typeof A=="boolean"?T[E]=A:T[E]=A.clone(),!0;{const P=T[E];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[E]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(M){const y=M.uniforms;let v=0;const T=16;for(let E=0,P=y.length;E<P;E++){const S=Array.isArray(y[E])?y[E]:[y[E]];for(let _=0,C=S.length;_<C;_++){const I=S[_],z=Array.isArray(I.value)?I.value:[I.value];for(let V=0,X=z.length;V<X;V++){const k=z[V],q=x(k),H=v%T,Q=H%q.boundary,he=H+Q;v+=Q,he!==0&&T-he<q.storage&&(v+=T-he),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=q.storage}}}const A=v%T;return A>0&&(v+=T-A),M.__size=v,M.__cache={},this}function x(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const v=r.indexOf(y.__bindingPointIndex);r.splice(v,1),a.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const M in i)a.deleteBuffer(i[M]);r=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Kp{constructor(e={}){const{canvas:t=Ec(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=Ot;let A=0,E=0,P=null,S=-1,_=null;const C=new mt,I=new mt;let z=null;const V=new Ge(0);let X=0,k=t.width,q=t.height,H=1,Q=null,he=null;const Se=new mt(0,0,k,q),He=new mt(0,0,k,q);let at=!1;const ct=new Pa;let Je=!1,K=!1;const J=new tt,me=new U,De=new mt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function Et(){return P===null?H:1}let L=n;function ht(b,N){return t.getContext(b,N)}try{const b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${va}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ee,!1),L===null){const N="webgl2";if(L=ht(N,b),L===null)throw ht(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ze,Le,Me,dt,ve,Oe,yt,gt,R,w,O,$,j,Y,Ee,se,ye,we,ne,fe,Pe,be,ce,Ne;function D(){ze=new ru(L),ze.init(),be=new Hp(L,ze),Le=new Jf(L,ze,e,be),Me=new Bp(L,ze),Le.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),dt=new lu(L),ve=new Tp,Oe=new kp(L,ze,Me,ve,Le,be,dt),yt=new eu(v),gt=new su(v),R=new uh(L),ce=new Zf(L,R),w=new au(L,R,dt,ce),O=new hu(L,w,R,dt),ne=new cu(L,Le,Oe),se=new Qf(ve),$=new Ep(v,yt,gt,ze,Le,ce,se),j=new qp(v,ve),Y=new Rp,Ee=new Up(ze),we=new Kf(v,yt,gt,Me,O,f,l),ye=new Fp(v,O,Le),Ne=new $p(L,dt,Le,Me),fe=new jf(L,ze,dt),Pe=new ou(L,ze,dt),dt.programs=$.programs,v.capabilities=Le,v.extensions=ze,v.properties=ve,v.renderLists=Y,v.shadowMap=ye,v.state=Me,v.info=dt}D();const ie=new Xp(v,L);this.xr=ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=ze.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ze.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(k,q,!1))},this.getSize=function(b){return b.set(k,q)},this.setSize=function(b,N,G=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,q=N,t.width=Math.floor(b*H),t.height=Math.floor(N*H),G===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(k*H,q*H).floor()},this.setDrawingBufferSize=function(b,N,G){k=b,q=N,H=G,t.width=Math.floor(b*G),t.height=Math.floor(N*G),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,N,G,W){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,N,G,W),Me.viewport(C.copy(Se).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(He)},this.setScissor=function(b,N,G,W){b.isVector4?He.set(b.x,b.y,b.z,b.w):He.set(b,N,G,W),Me.scissor(I.copy(He).multiplyScalar(H).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(b){Me.setScissorTest(at=b)},this.setOpaqueSort=function(b){Q=b},this.setTransparentSort=function(b){he=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,G=!0){let W=0;if(b){let F=!1;if(P!==null){const te=P.texture.format;F=te===Aa||te===Ta||te===Ea}if(F){const te=P.texture.type,de=te===gn||te===oi||te===es||te===ts||te===Sa||te===wa,ge=we.getClearColor(),ue=we.getClearAlpha(),Ce=ge.r,Ie=ge.g,Ae=ge.b;de?(m[0]=Ce,m[1]=Ie,m[2]=Ae,m[3]=ue,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Ce,x[1]=Ie,x[2]=Ae,x[3]=ue,L.clearBufferiv(L.COLOR,0,x))}else W|=L.COLOR_BUFFER_BIT}N&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),we.dispose(),Y.dispose(),Ee.dispose(),ve.dispose(),yt.dispose(),gt.dispose(),O.dispose(),ce.dispose(),Ne.dispose(),$.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",on),ie.removeEventListener("sessionend",Oa),Wn.stop()};function ae(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const b=dt.autoReset,N=ye.enabled,G=ye.autoUpdate,W=ye.needsUpdate,F=ye.type;D(),dt.autoReset=b,ye.enabled=N,ye.autoUpdate=G,ye.needsUpdate=W,ye.type=F}function ee(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Z(b){const N=b.target;N.removeEventListener("dispose",Z),xe(N)}function xe(b){Ue(b),ve.remove(b)}function Ue(b){const N=ve.get(b).programs;N!==void 0&&(N.forEach(function(G){$.releaseProgram(G)}),b.isShaderMaterial&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,G,W,F,te){N===null&&(N=Te);const de=F.isMesh&&F.matrixWorld.determinant()<0,ge=Il(b,N,G,W,F);Me.setMaterial(W,de);let ue=G.index,Ce=1;if(W.wireframe===!0){if(ue=w.getWireframeAttribute(G),ue===void 0)return;Ce=2}const Ie=G.drawRange,Ae=G.attributes.position;let We=Ie.start*Ce,nt=(Ie.start+Ie.count)*Ce;te!==null&&(We=Math.max(We,te.start*Ce),nt=Math.min(nt,(te.start+te.count)*Ce)),ue!==null?(We=Math.max(We,0),nt=Math.min(nt,ue.count)):Ae!=null&&(We=Math.max(We,0),nt=Math.min(nt,Ae.count));const pt=nt-We;if(pt<0||pt===1/0)return;ce.setup(F,W,ge,G,ue);let lt,rt=fe;if(ue!==null&&(lt=R.get(ue),rt=Pe,rt.setIndex(lt)),F.isMesh)W.wireframe===!0?(Me.setLineWidth(W.wireframeLinewidth*Et()),rt.setMode(L.LINES)):rt.setMode(L.TRIANGLES);else if(F.isLine){let Re=W.linewidth;Re===void 0&&(Re=1),Me.setLineWidth(Re*Et()),F.isLineSegments?rt.setMode(L.LINES):F.isLineLoop?rt.setMode(L.LINE_LOOP):rt.setMode(L.LINE_STRIP)}else F.isPoints?rt.setMode(L.POINTS):F.isSprite&&rt.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))rt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Re=F._multiDrawStarts,ft=F._multiDrawCounts,Ze=F._multiDrawCount,Ht=ue?R.get(ue).bytesPerElement:1,hi=ve.get(W).currentProgram.getUniforms();for(let Gt=0;Gt<Ze;Gt++)hi.setValue(L,"_gl_DrawID",Gt),rt.render(Re[Gt]/Ht,ft[Gt])}else if(F.isInstancedMesh)rt.renderInstances(We,pt,F.count);else if(G.isInstancedBufferGeometry){const Re=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ft=Math.min(G.instanceCount,Re);rt.renderInstances(We,pt,ft)}else rt.render(We,pt)};function ot(b,N,G){b.transparent===!0&&b.side===bt&&b.forceSinglePass===!1?(b.side=Ut,b.needsUpdate=!0,hs(b,N,G),b.side=Hn,b.needsUpdate=!0,hs(b,N,G),b.side=bt):hs(b,N,G)}this.compile=function(b,N,G=null){G===null&&(G=b),p=Ee.get(G),p.init(N),y.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==G&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const W=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const te=F.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){const ge=te[de];ot(ge,G,F),W.add(ge)}else ot(te,G,F),W.add(te)}),p=y.pop(),W},this.compileAsync=function(b,N,G=null){const W=this.compile(b,N,G);return new Promise(F=>{function te(){if(W.forEach(function(de){ve.get(de).currentProgram.isReady()&&W.delete(de)}),W.size===0){F(b);return}setTimeout(te,10)}ze.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Qe=null;function xn(b){Qe&&Qe(b)}function on(){Wn.stop()}function Oa(){Wn.start()}const Wn=new Al;Wn.setAnimationLoop(xn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(b){Qe=b,ie.setAnimationLoop(b),b===null?Wn.stop():Wn.start()},ie.addEventListener("sessionstart",on),ie.addEventListener("sessionend",Oa),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,P),p=Ee.get(b,y.length),p.init(N),y.push(p),J.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ct.setFromProjectionMatrix(J,mn,N.reversedDepth),K=this.localClippingEnabled,Je=se.init(this.clippingPlanes,K),g=Y.get(b,M.length),g.init(),M.push(g),ie.enabled===!0&&ie.isPresenting===!0){const te=v.xr.getDepthSensingMesh();te!==null&&$s(te,N,-1/0,v.sortObjects)}$s(b,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Q,he),Ye=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ye&&we.addToRenderList(g,b),this.info.render.frame++,Je===!0&&se.beginShadows();const G=p.state.shadowsArray;ye.render(G,b,N),Je===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,F=g.transmissive;if(p.setupLights(),N.isArrayCamera){const te=N.cameras;if(F.length>0)for(let de=0,ge=te.length;de<ge;de++){const ue=te[de];ka(W,F,b,ue)}Ye&&we.render(b);for(let de=0,ge=te.length;de<ge;de++){const ue=te[de];Ba(g,b,ue,ue.viewport)}}else F.length>0&&ka(W,F,b,N),Ye&&we.render(b),Ba(g,b,N);P!==null&&E===0&&(Oe.updateMultisampleRenderTarget(P),Oe.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(v,b,N),ce.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],Je===!0&&se.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function $s(b,N,G,W){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ct.intersectsSprite(b)){W&&De.setFromMatrixPosition(b.matrixWorld).applyMatrix4(J);const de=O.update(b),ge=b.material;ge.visible&&g.push(b,de,ge,G,De.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ct.intersectsObject(b))){const de=O.update(b),ge=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),De.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),De.copy(de.boundingSphere.center)),De.applyMatrix4(b.matrixWorld).applyMatrix4(J)),Array.isArray(ge)){const ue=de.groups;for(let Ce=0,Ie=ue.length;Ce<Ie;Ce++){const Ae=ue[Ce],We=ge[Ae.materialIndex];We&&We.visible&&g.push(b,de,We,G,De.z,Ae)}}else ge.visible&&g.push(b,de,ge,G,De.z,null)}}const te=b.children;for(let de=0,ge=te.length;de<ge;de++)$s(te[de],N,G,W)}function Ba(b,N,G,W){const F=b.opaque,te=b.transmissive,de=b.transparent;p.setupLightsView(G),Je===!0&&se.setGlobalState(v.clippingPlanes,G),W&&Me.viewport(C.copy(W)),F.length>0&&cs(F,N,G),te.length>0&&cs(te,N,G),de.length>0&&cs(de,N,G),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ka(b,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new li(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?rs:gn,minFilter:si,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));const te=p.state.transmissionRenderTarget[W.id],de=W.viewport||C;te.setSize(de.z*v.transmissionResolutionScale,de.w*v.transmissionResolutionScale);const ge=v.getRenderTarget(),ue=v.getActiveCubeFace(),Ce=v.getActiveMipmapLevel();v.setRenderTarget(te),v.getClearColor(V),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Ye&&we.render(G);const Ie=v.toneMapping;v.toneMapping=Bn;const Ae=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Je===!0&&se.setGlobalState(v.clippingPlanes,W),cs(b,G,W),Oe.updateMultisampleRenderTarget(te),Oe.updateRenderTargetMipmap(te),ze.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let nt=0,pt=N.length;nt<pt;nt++){const lt=N[nt],rt=lt.object,Re=lt.geometry,ft=lt.material,Ze=lt.group;if(ft.side===bt&&rt.layers.test(W.layers)){const Ht=ft.side;ft.side=Ut,ft.needsUpdate=!0,Ha(rt,G,W,Re,ft,Ze),ft.side=Ht,ft.needsUpdate=!0,We=!0}}We===!0&&(Oe.updateMultisampleRenderTarget(te),Oe.updateRenderTargetMipmap(te))}v.setRenderTarget(ge,ue,Ce),v.setClearColor(V,X),Ae!==void 0&&(W.viewport=Ae),v.toneMapping=Ie}function cs(b,N,G){const W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,te=b.length;F<te;F++){const de=b[F],ge=de.object,ue=de.geometry,Ce=de.group;let Ie=de.material;Ie.allowOverride===!0&&W!==null&&(Ie=W),ge.layers.test(G.layers)&&Ha(ge,N,G,ue,Ie,Ce)}}function Ha(b,N,G,W,F,te){b.onBeforeRender(v,N,G,W,F,te),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(v,N,G,W,b,te),F.transparent===!0&&F.side===bt&&F.forceSinglePass===!1?(F.side=Ut,F.needsUpdate=!0,v.renderBufferDirect(G,N,W,F,b,te),F.side=Hn,F.needsUpdate=!0,v.renderBufferDirect(G,N,W,F,b,te),F.side=bt):v.renderBufferDirect(G,N,W,F,b,te),b.onAfterRender(v,N,G,W,F,te)}function hs(b,N,G){N.isScene!==!0&&(N=Te);const W=ve.get(b),F=p.state.lights,te=p.state.shadowsArray,de=F.state.version,ge=$.getParameters(b,F.state,te,N,G),ue=$.getProgramCacheKey(ge);let Ce=W.programs;W.environment=b.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(b.isMeshStandardMaterial?gt:yt).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ce===void 0&&(b.addEventListener("dispose",Z),Ce=new Map,W.programs=Ce);let Ie=Ce.get(ue);if(Ie!==void 0){if(W.currentProgram===Ie&&W.lightsStateVersion===de)return Va(b,ge),Ie}else ge.uniforms=$.getUniforms(b),b.onBeforeCompile(ge,v),Ie=$.acquireProgram(ge,ue),Ce.set(ue,Ie),W.uniforms=ge.uniforms;const Ae=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ae.clippingPlanes=se.uniform),Va(b,ge),W.needsLights=Ul(b),W.lightsStateVersion=de,W.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.lightProbe.value=F.state.probe,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.directionalShadowMap.value=F.state.directionalShadowMap,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotShadowMap.value=F.state.spotShadowMap,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMap.value=F.state.pointShadowMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Ie,W.uniformsList=null,Ie}function Ga(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=ks.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Va(b,N){const G=ve.get(b);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Il(b,N,G,W,F){N.isScene!==!0&&(N=Te),Oe.resetTextureUnits();const te=N.fog,de=W.isMeshStandardMaterial?N.environment:null,ge=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Oi,ue=(W.isMeshStandardMaterial?gt:yt).get(W.envMap||de),Ce=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ie=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ae=!!G.morphAttributes.position,We=!!G.morphAttributes.normal,nt=!!G.morphAttributes.color;let pt=Bn;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(pt=v.toneMapping);const lt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=lt!==void 0?lt.length:0,Re=ve.get(W),ft=p.state.lights;if(Je===!0&&(K===!0||b!==_)){const Ct=b===_&&W.id===S;se.setState(W,b,Ct)}let Ze=!1;W.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==ft.state.version||Re.outputColorSpace!==ge||F.isBatchedMesh&&Re.batching===!1||!F.isBatchedMesh&&Re.batching===!0||F.isBatchedMesh&&Re.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Re.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Re.instancing===!1||!F.isInstancedMesh&&Re.instancing===!0||F.isSkinnedMesh&&Re.skinning===!1||!F.isSkinnedMesh&&Re.skinning===!0||F.isInstancedMesh&&Re.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Re.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Re.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Re.instancingMorph===!1&&F.morphTexture!==null||Re.envMap!==ue||W.fog===!0&&Re.fog!==te||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==se.numPlanes||Re.numIntersection!==se.numIntersection)||Re.vertexAlphas!==Ce||Re.vertexTangents!==Ie||Re.morphTargets!==Ae||Re.morphNormals!==We||Re.morphColors!==nt||Re.toneMapping!==pt||Re.morphTargetsCount!==rt)&&(Ze=!0):(Ze=!0,Re.__version=W.version);let Ht=Re.currentProgram;Ze===!0&&(Ht=hs(W,N,F));let hi=!1,Gt=!1,Gi=!1;const ut=Ht.getUniforms(),$t=Re.uniforms;if(Me.useProgram(Ht.program)&&(hi=!0,Gt=!0,Gi=!0),W.id!==S&&(S=W.id,Gt=!0),hi||_!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ut.setValue(L,"projectionMatrix",b.projectionMatrix),ut.setValue(L,"viewMatrix",b.matrixWorldInverse);const Nt=ut.map.cameraPosition;Nt!==void 0&&Nt.setValue(L,me.setFromMatrixPosition(b.matrixWorld)),Le.logarithmicDepthBuffer&&ut.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ut.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,Gt=!0,Gi=!0)}if(F.isSkinnedMesh){ut.setOptional(L,F,"bindMatrix"),ut.setOptional(L,F,"bindMatrixInverse");const Ct=F.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),ut.setValue(L,"boneTexture",Ct.boneTexture,Oe))}F.isBatchedMesh&&(ut.setOptional(L,F,"batchingTexture"),ut.setValue(L,"batchingTexture",F._matricesTexture,Oe),ut.setOptional(L,F,"batchingIdTexture"),ut.setValue(L,"batchingIdTexture",F._indirectTexture,Oe),ut.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&ut.setValue(L,"batchingColorTexture",F._colorsTexture,Oe));const Kt=G.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&ne.update(F,G,Ht),(Gt||Re.receiveShadow!==F.receiveShadow)&&(Re.receiveShadow=F.receiveShadow,ut.setValue(L,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&($t.envMap.value=ue,$t.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&($t.envMapIntensity.value=N.environmentIntensity),Gt&&(ut.setValue(L,"toneMappingExposure",v.toneMappingExposure),Re.needsLights&&Dl($t,Gi),te&&W.fog===!0&&j.refreshFogUniforms($t,te),j.refreshMaterialUniforms($t,W,H,q,p.state.transmissionRenderTarget[b.id]),ks.upload(L,Ga(Re),$t,Oe)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ks.upload(L,Ga(Re),$t,Oe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ut.setValue(L,"center",F.center),ut.setValue(L,"modelViewMatrix",F.modelViewMatrix),ut.setValue(L,"normalMatrix",F.normalMatrix),ut.setValue(L,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ct=W.uniformsGroups;for(let Nt=0,Ks=Ct.length;Nt<Ks;Nt++){const Xn=Ct[Nt];Ne.update(Xn,Ht),Ne.bind(Xn,Ht)}}return Ht}function Dl(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Ul(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,N,G){const W=ve.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ve.get(b.texture).__webglTexture=N,ve.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const G=ve.get(b);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};const zl=L.createFramebuffer();this.setRenderTarget=function(b,N=0,G=0){P=b,A=N,E=G;let W=!0,F=null,te=!1,de=!1;if(b){const ue=ve.get(b);if(ue.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(ue.__webglFramebuffer===void 0)Oe.setupRenderTarget(b);else if(ue.__hasExternalTextures)Oe.rebindTextures(b,ve.get(b.texture).__webglTexture,ve.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ae=b.depthTexture;if(ue.__boundDepthTexture!==Ae){if(Ae!==null&&ve.has(Ae)&&(b.width!==Ae.image.width||b.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(b)}}const Ce=b.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(de=!0);const Ie=ve.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ie[N])?F=Ie[N][G]:F=Ie[N],te=!0):b.samples>0&&Oe.useMultisampledRTT(b)===!1?F=ve.get(b).__webglMultisampledFramebuffer:Array.isArray(Ie)?F=Ie[G]:F=Ie,C.copy(b.viewport),I.copy(b.scissor),z=b.scissorTest}else C.copy(Se).multiplyScalar(H).floor(),I.copy(He).multiplyScalar(H).floor(),z=at;if(G!==0&&(F=zl),Me.bindFramebuffer(L.FRAMEBUFFER,F)&&W&&Me.drawBuffers(b,F),Me.viewport(C),Me.scissor(I),Me.setScissorTest(z),te){const ue=ve.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,ue.__webglTexture,G)}else if(de){const ue=N;for(let Ce=0;Ce<b.textures.length;Ce++){const Ie=ve.get(b.textures[Ce]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ce,Ie.__webglTexture,G,ue)}}else if(b!==null&&G!==0){const ue=ve.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ue.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(b,N,G,W,F,te,de,ge=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(ue=ue[de]),ue){Me.bindFramebuffer(L.FRAMEBUFFER,ue);try{const Ce=b.textures[ge],Ie=Ce.format,Ae=Ce.type;if(!Le.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-W&&G>=0&&G<=b.height-F&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ge),L.readPixels(N,G,W,F,be.convert(Ie),be.convert(Ae),te))}finally{const Ce=P!==null?ve.get(P).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(b,N,G,W,F,te,de,ge=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(ue=ue[de]),ue)if(N>=0&&N<=b.width-W&&G>=0&&G<=b.height-F){Me.bindFramebuffer(L.FRAMEBUFFER,ue);const Ce=b.textures[ge],Ie=Ce.format,Ae=Ce.type;if(!Le.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,We),L.bufferData(L.PIXEL_PACK_BUFFER,te.byteLength,L.STREAM_READ),b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ge),L.readPixels(N,G,W,F,be.convert(Ie),be.convert(Ae),0);const nt=P!==null?ve.get(P).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,nt);const pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Tc(L,pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,We),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,te),L.deleteBuffer(We),L.deleteSync(pt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,G=0){const W=Math.pow(2,-G),F=Math.floor(b.image.width*W),te=Math.floor(b.image.height*W),de=N!==null?N.x:0,ge=N!==null?N.y:0;Oe.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,de,ge,F,te),Me.unbindTexture()};const Nl=L.createFramebuffer(),Fl=L.createFramebuffer();this.copyTextureToTexture=function(b,N,G=null,W=null,F=0,te=null){te===null&&(F!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=F,F=0):te=0);let de,ge,ue,Ce,Ie,Ae,We,nt,pt;const lt=b.isCompressedTexture?b.mipmaps[te]:b.image;if(G!==null)de=G.max.x-G.min.x,ge=G.max.y-G.min.y,ue=G.isBox3?G.max.z-G.min.z:1,Ce=G.min.x,Ie=G.min.y,Ae=G.isBox3?G.min.z:0;else{const Kt=Math.pow(2,-F);de=Math.floor(lt.width*Kt),ge=Math.floor(lt.height*Kt),b.isDataArrayTexture?ue=lt.depth:b.isData3DTexture?ue=Math.floor(lt.depth*Kt):ue=1,Ce=0,Ie=0,Ae=0}W!==null?(We=W.x,nt=W.y,pt=W.z):(We=0,nt=0,pt=0);const rt=be.convert(N.format),Re=be.convert(N.type);let ft;N.isData3DTexture?(Oe.setTexture3D(N,0),ft=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Oe.setTexture2DArray(N,0),ft=L.TEXTURE_2D_ARRAY):(Oe.setTexture2D(N,0),ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const Ze=L.getParameter(L.UNPACK_ROW_LENGTH),Ht=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hi=L.getParameter(L.UNPACK_SKIP_PIXELS),Gt=L.getParameter(L.UNPACK_SKIP_ROWS),Gi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,lt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,lt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ce),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ie),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ae);const ut=b.isDataArrayTexture||b.isData3DTexture,$t=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const Kt=ve.get(b),Ct=ve.get(N),Nt=ve.get(Kt.__renderTarget),Ks=ve.get(Ct.__renderTarget);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Nt.__webglFramebuffer),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ks.__webglFramebuffer);for(let Xn=0;Xn<ue;Xn++)ut&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(b).__webglTexture,F,Ae+Xn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(N).__webglTexture,te,pt+Xn)),L.blitFramebuffer(Ce,Ie,de,ge,We,nt,de,ge,L.DEPTH_BUFFER_BIT,L.NEAREST);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||ve.has(b)){const Kt=ve.get(b),Ct=ve.get(N);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Nl),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Fl);for(let Nt=0;Nt<ue;Nt++)ut?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Kt.__webglTexture,F,Ae+Nt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Kt.__webglTexture,F),$t?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.__webglTexture,te,pt+Nt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,te),F!==0?L.blitFramebuffer(Ce,Ie,de,ge,We,nt,de,ge,L.COLOR_BUFFER_BIT,L.NEAREST):$t?L.copyTexSubImage3D(ft,te,We,nt,pt+Nt,Ce,Ie,de,ge):L.copyTexSubImage2D(ft,te,We,nt,Ce,Ie,de,ge);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else $t?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(ft,te,We,nt,pt,de,ge,ue,rt,Re,lt.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(ft,te,We,nt,pt,de,ge,ue,rt,lt.data):L.texSubImage3D(ft,te,We,nt,pt,de,ge,ue,rt,Re,lt):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,te,We,nt,de,ge,rt,Re,lt.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,te,We,nt,lt.width,lt.height,rt,lt.data):L.texSubImage2D(L.TEXTURE_2D,te,We,nt,de,ge,rt,Re,lt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ze),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gi),te===0&&N.generateMipmaps&&L.generateMipmap(ft),Me.unbindTexture()},this.initRenderTarget=function(b){ve.get(b).__webglFramebuffer===void 0&&Oe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Oe.setTextureCube(b,0):b.isData3DTexture?Oe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Oe.setTexture2DArray(b,0):Oe.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){A=0,E=0,P=null,Me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}function dn(a,e=!1){const t=a[0].index!==null,n=new Set(Object.keys(a[0].attributes)),i=new Set(Object.keys(a[0].morphAttributes)),s={},r={},o=a[0].morphTargetsRelative,l=new zt;let c=0;for(let h=0;h<a.length;++h){const d=a[h];let u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const d=[];for(let u=0;u<a.length;++u){const f=a[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=a[u].attributes.position.count}l.setIndex(d)}for(const h in s){const d=Yo(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][u]);const m=Yo(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Yo(a){let e,t,n,i=-1,s=0;for(let c=0;c<a.length;++c){const h=a[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const r=new e(s),o=new qt(r,t,n);let l=0;for(let c=0;c<a.length;++c){const h=a[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){const x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else r.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}const $e={ROAD_HALF:7.6,LANE:3.5,PARK_OFFSET:5.75,SIDEWALK_OFFSET:9.25,ZS:[-520,-400,-280,-160,-40,80,200,320,440,560],MAIN_X:[-590,-480,-370,-260,-150],EAST_X:[190,305,420,535,625]},Ti=[{id:"main",xMin:-650,xMax:-110,zMin:-590,zMax:610,xs:$e.MAIN_X,zs:$e.ZS},{id:"east",xMin:130,xMax:705,zMin:-590,zMax:610,xs:$e.EAST_X,zs:$e.ZS},{id:"sunset",xMin:-92,xMax:92,zMin:-520,zMax:-280,xs:[-48,48],zs:[-480,-400,-320]},{id:"starfish",xMin:-92,xMax:92,zMin:-130,zMax:90,xs:[-44,44],zs:[-100,-40,50]}],_a=[{xMin:-650,xMax:-110,zMin:-590,zMax:610,id:"main"},{xMin:130,xMax:705,zMin:-590,zMax:610,id:"east"},{xMin:-92,xMax:92,zMin:-520,zMax:-280,id:"sunset"},{xMin:-92,xMax:92,zMin:-130,zMax:90,id:"starfish"},{xMin:698,xMax:850,zMin:382,zMax:402,id:"pier"}],Zp=[{x1:-150,z1:-400,x2:-48,z2:-400,name:"SUNSET CAUSEWAY WEST"},{x1:48,z1:-400,x2:190,z2:-400,name:"SUNSET CAUSEWAY EAST"},{x1:-150,z1:-40,x2:-44,z2:-40,name:"STARFISH BRIDGE WEST"},{x1:44,z1:-40,x2:190,z2:-40,name:"STARFISH BRIDGE EAST"}],wn={port:{name:"港务区",en:"THE DOCKS",sub:"集装箱、夜班工人和没人问的问题"},downtown:{name:"市中心",en:"DOWNTOWN",sub:"玻璃幕墙映着一整座城市的野心"},littleHavana:{name:"小哈瓦那",en:"LITTLE HAVANA",sub:"音乐从每扇窗里漏出来"},art:{name:"艺术区",en:"ART DISTRICT",sub:"旧仓库、新钞票、彻夜不灭的霓虹"},starfish:{name:"海星岛",en:"STARFISH ISLAND",sub:"通往有钱人的桥，从来都不便宜"},sunset:{name:"落日岛",en:"SUNSET KEY",sub:"游艇、鸡尾酒与体面的谎言"},vicePoint:{name:"霓虹角",en:"VICE POINT",sub:"白天的度假胜地，夜晚的欲望橱窗"},washington:{name:"华盛顿海滩",en:"WASHINGTON BEACH",sub:"装饰艺术酒店与永不停歇的派对"},oceanBeach:{name:"海洋海滩",en:"OCEAN BEACH",sub:"沿着海风一直开，直到路灯熄灭"}};function jp(a,e){return a>130?e<-180?wn.vicePoint:e<190?wn.washington:wn.oceanBeach:a>-110&&e<-280?wn.sunset:a>-110?wn.starfish:a>-365?wn.downtown:e>130?wn.littleHavana:e<-200?wn.port:wn.art}function An(a,e){for(const t of _a)if(a>=t.xMin&&a<=t.xMax&&e>=t.zMin&&e<=t.zMax)return!0;return!1}function Dt(a,e,t){let n=(e-a+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),a+n*t}function Jp(a,e,t,n){const i=a-t,s=e-n;return i*i+s*s}function Na(a){let e=a>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ln(a,e){return e[Math.floor(a()*e.length)]}function qe(a,e,t){return e+a()*(t-e)}function Bt(a,e,t){const n=document.createElement("canvas");n.width=a,n.height=e;const i=n.getContext("2d");t(i,a,e);const s=new sh(n);return s.colorSpace=Ot,s.wrapS=s.wrapT=ai,s.anisotropy=8,s}const Fn=[{wall:"#f3a9c3",dark:"#b95485",trim:"#fff1e8",accent:"#20bcb6",window:"#173b4a",lit:"#ffd182"},{wall:"#f2dcb6",dark:"#b38661",trim:"#fff8e7",accent:"#20a7a5",window:"#1a3845",lit:"#ffd48c"},{wall:"#9edbd8",dark:"#4c9aa3",trim:"#f6f3dd",accent:"#ee668f",window:"#153443",lit:"#ffe0a0"},{wall:"#c9b0e7",dark:"#7e66aa",trim:"#fbf0ff",accent:"#5fe5d2",window:"#1b2f4b",lit:"#ffd091"},{wall:"#f5bb8c",dark:"#c68258",trim:"#fff2df",accent:"#219e9d",window:"#1d3841",lit:"#ffe1a5"},{wall:"#ece7db",dark:"#aaa69d",trim:"#ffffff",accent:"#ea6e9a",window:"#1c3d4c",lit:"#ffdc97"},{wall:"#ee8b70",dark:"#a64f47",trim:"#ffe9d5",accent:"#27bbae",window:"#1a313c",lit:"#ffd996"},{wall:"#88b8e6",dark:"#4d78ad",trim:"#eef6ff",accent:"#ff7ca8",window:"#172d4a",lit:"#ffe1a0"},{wall:"#e8d17c",dark:"#ad8b3d",trim:"#fff8d8",accent:"#d95f83",window:"#213941",lit:"#ffe7a6"}];function Qp(a,e){return Bt(256,512,(t,n,i)=>{const s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,a.wall),s.addColorStop(1,a.wall),t.fillStyle=s,t.fillRect(0,0,n,i);for(let h=0;h<350;h++)t.fillStyle=`rgba(${e%2?"255,255,255":"20,20,40"},${.025+Math.random()*.035})`,t.fillRect(Math.random()*n,Math.random()*i,2+Math.random()*24,1+Math.random()*2);t.fillStyle=a.trim,t.globalAlpha=.26;for(let h=0;h<n;h+=16)t.fillRect(h,0,2,i);t.globalAlpha=1;const r=4,o=6,l=n/r,c=i/o;for(let h=0;h<o;h++){const d=h*c;t.fillStyle="rgba(40,25,55,.12)",t.fillRect(0,d+c-7,n,7),t.fillStyle=a.trim,t.globalAlpha=.72,t.fillRect(0,d+c-12,n,4),t.globalAlpha=1,t.fillStyle=a.dark,t.globalAlpha=.24,t.fillRect(0,d,n,3),t.globalAlpha=1}t.fillStyle=a.trim,t.globalAlpha=.34,t.fillRect(n/2-13,0,26,i),t.globalAlpha=1,t.fillStyle=a.accent,t.globalAlpha=.55,t.fillRect(n/2-16,0,3,i),t.fillRect(n/2+13,0,3,i),t.globalAlpha=1;for(let h=0;h<o;h++)for(let d=0;d<r;d++){const u=d*l+15,f=h*c+25,m=l-30,x=c-56;t.fillStyle=a.trim,t.fillRect(u-4,f-4,m+8,x+8),t.fillStyle="#213541",t.fillRect(u-1,f-1,m+2,x+2);const g=t.createLinearGradient(u,f,u+m,f+x);if(g.addColorStop(0,"#4b8fa3"),g.addColorStop(.45,"#1a3a4b"),g.addColorStop(1,"#122738"),t.fillStyle=g,t.fillRect(u+1,f+1,m-2,x-2),(h*7+d*13+e*5)%11<3){const M=t.createLinearGradient(u,f,u,f+x);M.addColorStop(0,a.lit),M.addColorStop(1,"#c77c50"),t.globalAlpha=.88,t.fillStyle=M,t.fillRect(u+1,f+1,m-2,x-2),t.globalAlpha=1,t.fillStyle="rgba(30,25,45,.28)",t.fillRect(u+m*.48,f+1,2,x-2),t.fillStyle="rgba(30,25,45,.35)",t.fillRect(u+1,f+x*.42,m-2,2)}if(t.fillStyle=a.dark,t.fillRect(u-6,f-9,m+12,4),t.fillStyle=a.accent,t.fillRect(u+m*.25,f-11,m*.5,3),(h+e)%3===0){t.fillStyle=a.trim,t.fillRect(u-7,f+x+4,m+14,4);for(let M=u-5;M<u+m+5;M+=7)t.fillStyle=a.dark,t.globalAlpha=.8,t.fillRect(M,f+x-2,2,14);t.globalAlpha=1}}t.strokeStyle=a.trim,t.lineWidth=4,t.globalAlpha=.75;for(let h=0;h<3;h++)t.beginPath(),t.moveTo(45+h*16,16+h*5),t.lineTo(n-45-h*16,16+h*5),t.stroke();t.globalAlpha=1})}function em(a,e){return Bt(256,512,(t,n,i)=>{const s=t.createLinearGradient(0,0,n,i);s.addColorStop(0,"#2a4e6d"),s.addColorStop(.4,"#14273f"),s.addColorStop(1,"#3c315e"),t.fillStyle=s,t.fillRect(0,0,n,i);const r=4,o=8,l=n/r,c=i/o;for(let d=0;d<o;d++)for(let u=0;u<r;u++){const f=u*l+4,m=d*c+4,x=l-8,g=c-8,p=(d*31+u*17+e*23)%17,M=["#183854","#214f6c","#2e6880","#192f50","#3c4e7d","#203d5e"];t.fillStyle=M[p%M.length],t.fillRect(f,m,x,g),t.fillStyle="rgba(255,145,166,.12)",t.beginPath(),t.moveTo(f,m+g*.55),t.lineTo(f+x,m),t.lineTo(f+x,m+g*.3),t.lineTo(f,m+g),t.fill(),p===2||p===9?(t.fillStyle=a.lit,t.globalAlpha=.72,t.fillRect(f+2,m+2,x-4,g-4),t.globalAlpha=1):p===5&&(t.fillStyle="#5ad3da",t.globalAlpha=.36,t.fillRect(f+2,m+2,x-4,g-4),t.globalAlpha=1)}t.strokeStyle="rgba(147,201,222,.32)",t.lineWidth=3;for(let d=0;d<=r;d++)t.beginPath(),t.moveTo(d*l,0),t.lineTo(d*l,i),t.stroke();for(let d=0;d<=o;d++)t.beginPath(),t.moveTo(0,d*c),t.lineTo(n,d*c),t.stroke();const h=t.createLinearGradient(0,i*.3,n,i*.7);h.addColorStop(0,"rgba(255,140,125,0)"),h.addColorStop(.5,"rgba(255,150,131,.24)"),h.addColorStop(1,"rgba(255,110,170,0)"),t.fillStyle=h,t.fillRect(0,0,n,i)})}function tm(a,e){return Bt(256,512,(t,n,i)=>{t.fillStyle=a.wall,t.fillRect(0,0,n,i);for(let c=0;c<550;c++){t.fillStyle=`rgba(${e%2?"255,255,255":"40,20,30"},${.025+Math.random()*.04})`;const h=Math.random()*n,d=Math.random()*i;t.fillRect(h,d,3+Math.random()*16,2+Math.random()*3)}const s=4,r=4,o=n/s,l=i/r;for(let c=0;c<r;c++){t.fillStyle=a.dark,t.globalAlpha=.25,t.fillRect(0,c*l+l-10,n,4),t.globalAlpha=1,t.fillStyle=a.trim,t.globalAlpha=.35,t.fillRect(0,c*l+l-5,n,2),t.globalAlpha=1;for(let h=0;h<s;h++){const d=h*o+22,u=c*l+40,f=o-44,m=l-92;t.fillStyle=a.trim,t.fillRect(d-5,u-5,f+10,m+10),t.fillStyle=a.window,t.fillRect(d,u,f,m),t.fillStyle="#42768a",t.fillRect(d+3,u+3,f-6,m*.36),(c+h+e)%5===0&&(t.fillStyle=a.lit,t.globalAlpha=.8,t.fillRect(d+2,u+2,f-4,m-4),t.globalAlpha=1),t.fillStyle="rgba(15,25,40,.5)",t.fillRect(d+f/2-1,u,2,m),t.fillRect(d,u+m/2-1,f,2),t.fillStyle=a.dark,t.fillRect(d-14,u,10,m),t.fillRect(d+f+4,u,10,m);for(let x=u+3;x<u+m;x+=6)t.fillStyle="rgba(255,255,255,.18)",t.fillRect(d-13,x,8,2),t.fillRect(d+f+5,x,8,2);t.fillStyle=a.trim,t.beginPath(),t.ellipse(d+f/2,u-5,f/2+6,11,0,Math.PI,0),t.fill(),t.fillStyle=a.window,t.beginPath(),t.ellipse(d+f/2,u-4,f/2-1,7,0,Math.PI,0),t.fill(),t.fillStyle=a.dark,t.fillRect(d-7,u+m+4,f+14,6),t.fillStyle=a.accent;for(let x=0;x<4;x++)t.beginPath(),t.arc(d+8+x*(f-12)/3,u+m+1,4,0,Math.PI*2),t.fill()}}})}function nm(a,e){return Bt(256,256,(t,n,i)=>{t.fillStyle=a.wall,t.fillRect(0,0,n,i);for(let s=0;s<n;s+=12)t.fillStyle="rgba(15,20,35,.2)",t.fillRect(s,0,2,i),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(s+2,0,2,i);t.fillStyle="rgba(20,25,35,.34)",t.fillRect(0,26,n,4),t.fillRect(0,i-28,n,4),t.fillStyle="#142a38",t.fillRect(24,46,n-48,34),t.fillStyle=a.window,t.fillRect(28,50,n-56,26);for(let s=28;s<n-30;s+=26)t.fillStyle="rgba(255,214,146,.58)",t.fillRect(s+2,52,10,22),t.fillStyle="#0e1b29",t.fillRect(s+22,50,3,26);t.fillStyle=a.dark,t.globalAlpha=.65,t.fillRect(0,96,n,20),t.globalAlpha=1,t.fillStyle=a.trim,t.font='bold 25px "Bebas Neue", sans-serif',t.textAlign="center",t.fillText(e%2?"HARBOR FREIGHT CO.":"ATLANTIC COLD STORAGE",n/2,113),t.fillStyle="rgba(20,25,35,.3)",t.fillRect(28,146,86,92),t.fillRect(142,146,86,92);for(let s=150;s<236;s+=7)t.fillStyle="rgba(255,255,255,.1)",t.fillRect(30,s,82,2),t.fillRect(144,s,82,2)})}function im(a,e){return Bt(256,256,(t,n,i)=>{t.fillStyle=a.wall,t.fillRect(0,0,n,i);for(let c=0;c<260;c++)t.fillStyle=`rgba(70,45,40,${.02+Math.random()*.04})`,t.fillRect(Math.random()*n,Math.random()*i,3+Math.random()*18,2);const s=3,r=2,o=n/s,l=i/r;for(let c=0;c<r;c++){for(let h=0;h<s;h++){const d=h*o+34,u=c*l+36,f=o-68,m=l-64;t.fillStyle=a.dark,t.fillRect(d-5,u-5,f+10,m+10),t.fillStyle="#1e3640",t.fillRect(d,u,f,m),t.fillStyle="#4b8592",t.fillRect(d+2,u+2,f-4,m*.3),(c+h+e)%4===0&&(t.fillStyle=a.lit,t.globalAlpha=.82,t.fillRect(d+2,u+2,f-4,m-4),t.globalAlpha=1),t.fillStyle=a.trim,t.fillRect(d+f/2-2,u,4,m),t.fillRect(d,u+m/2-2,f,4),t.fillStyle=a.dark,t.fillRect(d-15,u,11,m),t.fillRect(d+f+4,u,11,m)}t.fillStyle="rgba(40,25,35,.18)",t.fillRect(0,c*l+l-20,n,4)}})}const qo={artdeco:{make:Qp,rowsPerTile:6,colsPerTile:4,h:512,w:256},glass:{make:em,rowsPerTile:8,colsPerTile:4,h:512,w:256},stucco:{make:tm,rowsPerTile:4,colsPerTile:4,h:512,w:256},warehouse:{make:nm,rowsPerTile:1,colsPerTile:1,h:256,w:256},villa:{make:im,rowsPerTile:2,colsPerTile:3,h:256,w:256}},$o={oceanBeach:["EL SOL","LA FLOR","CORAL","TROPICANA","NEON PALMS","HOTEL MIRAMAR","FLAMINGO","SEA BREEZE","OCEAN CLUB","CASA ROSA"],washington:["THE WAVE","STARLITE","PELICANO","MOONLIGHT","PARADISO","HOTEL LUNA","SUNSET ARMS","BLUE DAISY","VICE MUTUAL","DREAMER"],vicePoint:["ATLANTIS","THE PALMS","HORIZON","AQUAMARINE","HOTEL MIRAGE","COCONUT","RIVIERA","COPPERTONE","HARBOR VIEW","ELECTRIC AVENUE"],downtown:["MERIDIAN BANK","HELIOS","ORION","KRAKEN COLA","VICE MUTUAL","METROPOL","SUNSET TOWER","HARBOR NEWS","LUCKY 7","NEON FM"],littleHavana:["CAFÉ CUBANO","EL BOHIO","SALSA","LA LUNA","TABACO","MERCADO","CASA RICO","FLOR DE MAYO","MÚSICA","BARBERÍA"],art:["GALLERY 86","HOTEL EDISON","THE PRINT ROOM","VINYL","STUDIO 9","ODDITIES","NIGHT OWL","PAPER MOON","ECHO","THE ANNEX"],port:["HARBOR FREIGHT","OSPREY LINES","TIDE & IRON","PORT CAFE","SALTY DOG","COLD STORAGE"],sunset:["VILLA DEL MAR","CASA SOL","THE YACHT CLUB","LAGOON","HOTEL CORALIA","MARIPOSA","CAPRI","MIRAMAR"],starfish:["VILLA MIRAMAR","CASA DEL SOL","LAS PALMAS","THE ORCHID","VILLA ROSA","MIRADOR"]},Ko=[{title:"NEON FM 98.6",sub:"ALL NIGHT FEVER · 霓虹调频",bg:["#271145","#e7338f"],ink:"#fff0f6",accent:"#3af2d4"},{title:"KRAKEN COLA",sub:"TASTE THE STORM · 释放海怪",bg:["#062e38","#0b7d86"],ink:"#fff4d6",accent:"#ffd25a"},{title:"LUCKY PALMS",sub:"YOUR LUCK STARTS TONIGHT",bg:["#511029","#f57c46"],ink:"#fff3e1",accent:"#4ff2d3"},{title:"VICE MUTUAL",sub:"BORROW AGAINST TOMORROW",bg:["#161a3b","#384ba5"],ink:"#fff3dd",accent:"#ff7da9"},{title:"WAVE 106.2",sub:"THE SOUND OF THE COAST",bg:["#0d354d","#30b9be"],ink:"#fff6dd",accent:"#ffdc77"},{title:"OCEAN PIER",sub:"RIDES · FOOD · SUNSETS",bg:["#341559","#e94f8a"],ink:"#fff5e6",accent:"#52ebd0"}];class sm{constructor(){this.cache=new Map,this.facades=new Map,this.materials=new Map,this.palettes=Object.values(Fn);for(const[e,t]of Object.entries(qo)){this.facades.set(e,[]);for(let n=0;n<Fn.length;n++)this.facades.get(e).push([t.make(Fn[n],0),t.make(Fn[n],1)])}}facadeMaterial(e,t,n,i,s,r="#ffffff"){const o=`${e}|${t}|${n}|${i}|${s}|${r}`;if(this.materials.has(o))return this.materials.get(o);const l=qo[e],h=this.facades.get(e)[t%Fn.length][n%2].clone();h.needsUpdate=!0,h.wrapS=h.wrapT=ai,e==="warehouse"?h.repeat.set(Math.max(1,Math.round(i/8)),Math.max(1,Math.round(s*3.5/13))):h.repeat.set(Math.max(.5,i/l.colsPerTile),Math.max(.5,s/l.rowsPerTile));const d=new re({map:h,color:r,roughness:e==="glass"?.28:.74,metalness:e==="glass"?.5:.04,emissive:16777215,emissiveMap:h,emissiveIntensity:e==="glass"?.36:.18});return this.materials.set(o,d),d}neon(e,t={}){const n=`neon|${e}|${JSON.stringify(t)}`;if(this.cache.has(n))return this.cache.get(n);const i=!!t.vertical,s=i?160:t.w||640,r=i?t.h||560:t.h||160,o=t.color||"#ff65a7",l=t.glow||"#ff2a84",c=t.core||"#fff3f4",h=Bt(s,r,f=>{if(f.clearRect(0,0,s,r),t.bg!==!1){f.fillStyle=t.plate||"rgba(11,10,31,.88)";const v=i?26:22;f.beginPath(),f.roundRect(5,5,s-10,r-10,v),f.fill(),f.strokeStyle=o,f.lineWidth=5,f.shadowColor=l,f.shadowBlur=14,f.stroke(),f.strokeStyle=t.accent||"#52ead3",f.lineWidth=2,f.shadowBlur=6,f.beginPath(),f.roundRect(15,15,s-30,r-30,v-9),f.stroke()}f.textAlign="center",f.textBaseline="middle";const m=t.lines||(i?e.split(" "):[e]);let x=i?Math.min(68,(r-70)/Math.max(2,m.length)*.82):Math.min(112,r*.62);f.font=`${t.italic===!1?"":"italic "}${t.weight||400} ${x}px "Bebas Neue", "Arial Narrow", sans-serif`;let g=0;for(const v of m)g=Math.max(g,f.measureText(v).width);const p=Math.min(1,(s-58)/g);x*=p,f.font=`${t.italic===!1?"":"italic "}${t.weight||400} ${x}px "Bebas Neue", "Arial Narrow", sans-serif`;const M=x*.9,y=r/2-(m.length-1)*M/2+(i?0:1);f.shadowColor=l,f.shadowBlur=24;for(const[v,T]of m.entries()){const A=y+v*M;f.strokeStyle=l,f.lineWidth=7,f.strokeText(T,s/2,A),f.fillStyle=o,f.fillText(T,s/2,A),f.shadowBlur=5,f.fillStyle=c,f.globalAlpha=.47,f.fillText(T,s/2,A-1),f.globalAlpha=1,f.shadowBlur=24}});h.wrapS=h.wrapT=fn;const d=new Ke({map:h,transparent:!0,depthWrite:!1,toneMapped:!1,side:bt}),u={tex:h,mat:d};return this.cache.set(n,u),u}billboard(e,t){const n=`bb|${t}`;if(this.cache.has(n))return this.cache.get(n);const i=Bt(1024,448,(o,l,c)=>{const h=o.createLinearGradient(0,0,l,c);h.addColorStop(0,e.bg[0]),h.addColorStop(1,e.bg[1]),o.fillStyle=h,o.fillRect(0,0,l,c),o.fillStyle=e.accent,o.globalAlpha=.16;for(let d=0;d<8;d++)o.save(),o.translate(l*.82,c*.45),o.rotate(-.42+d*.07),o.fillRect(-500,-14-d*22,1100,8),o.restore();o.globalAlpha=1,o.fillStyle=e.accent,o.globalAlpha=.85,o.beginPath(),o.arc(l*.81,c*.46,108,Math.PI,0),o.fill(),o.globalAlpha=1;for(let d=0;d<5;d++)o.fillStyle=e.bg[0],o.fillRect(l*.81-112,c*.46+16+d*18,224,5);o.strokeStyle=e.accent,o.lineWidth=5,o.strokeRect(22,22,l-44,c-44),o.fillStyle=e.ink,o.textAlign="left",o.textBaseline="middle",o.font='italic 400 166px "Bebas Neue", sans-serif',o.fillText(e.title,52,c*.43),o.fillStyle=e.accent,o.font='400 44px "Bebas Neue", "Microsoft YaHei", sans-serif',o.fillText(e.sub,58,c*.77),o.fillStyle=e.ink,o.globalAlpha=.65,o.fillRect(58,c*.66,390,3),o.globalAlpha=1});i.wrapS=i.wrapT=fn;const s=new re({map:i,roughness:.45,metalness:.1,emissive:16777215,emissiveMap:i,emissiveIntensity:.6}),r={tex:i,mat:s};return this.cache.set(n,r),r}}class rm{constructor(e){this.scene=e,this.rnd=Na(19860816),this.lab=new sm,this.colliders=[],this.buildings=[],this.signMats=[],this.anim=[],this.nodes=new Map,this.edges=[],this.adj=new Map,this.landmarks={},this.specialBlocks=new Map,this.palms=[],this.streetLights=[],this.billboardSpots=[],this.batches=new Map,this.pier={xMin:698,xMax:850,zMin:382,zMax:402},this._buildGraph(),this._buildAll()}nodeId(e,t){return`${Math.round(e)},${Math.round(t)}`}addNode(e,t){const n=this.nodeId(e,t);if(!this.nodes.has(n)){const i={id:n,x:e,z:t,edges:[]};this.nodes.set(n,i),this.adj.set(n,[])}return this.nodes.get(n)}addEdge(e,t,n,i,s=!1){const r=this.addNode(e,t),o=this.addNode(n,i),l={id:this.edges.length,a:r.id,b:o.id,x1:e,z1:t,x2:n,z2:i,bridge:s,length:Math.hypot(n-e,i-t)};return l.dx=(n-e)/l.length,l.dz=(i-t)/l.length,this.edges.push(l),r.edges.push(l),o.edges.push(l),this.adj.get(r.id).push(l),this.adj.get(o.id).push(l),l}_buildGraph(){for(const e of Ti){const{xs:t,zs:n}=e;for(const i of t)for(let s=0;s<n.length;s++)this.addNode(i,n[s]);for(const i of n)for(const s of t)this.addNode(s,i);for(const i of t)for(let s=0;s<n.length-1;s++)this.addEdge(i,n[s],i,n[s+1],!1);for(const i of n)for(let s=0;s<t.length-1;s++)this.addEdge(t[s],i,t[s+1],i,!1)}for(const e of Zp)e.edge=this.addEdge(e.x1,e.z1,e.x2,e.z2,!0),e.edge.bridgeName=e.name,this.bridgeEdges=this.bridgeEdges||[],this.bridgeEdges.push(e.edge);for(const e of this.edges)e.isBridge=!!e.bridge}otherNode(e,t){return e.a===t?e.b:e.a}nodeOf(e){return this.nodes.get(e)}edgeDirFrom(e,t){const n=this.otherNode(e,t),i=this.nodes.get(t),s=this.nodes.get(n);return{from:t,to:n,dx:(s.x-i.x)/e.length,dz:(s.z-i.z)/e.length}}dirsAt(e){const t=this.nodes.get(e);return this.adj.get(e).map(n=>{const i=this.otherNode(n,e),s=this.nodes.get(i);return{edge:n,to:i,dx:(s.x-t.x)/n.length,dz:(s.z-t.z)/n.length,bridge:n.bridge}})}lanePoint(e,t,n,i=$e.LANE){const s=t>0?e.x1:e.x2,r=t>0?e.z1:e.z2,o=e.dx*t,l=e.dz*t,c=-l,h=o;return{x:s+o*n+c*i,z:r+l*n+h*i,dx:o,dz:l}}nearestEdgePoint(e,t,n=null){let i=null,s=1/0;for(const r of this.edges){if(n&&!n(r))continue;const o=e-r.x1,l=t-r.z1;let c=(o*r.dx+l*r.dz)/r.length;c=Math.max(0,Math.min(1,c));const h=r.x1+r.dx*r.length*c,d=r.z1+r.dz*r.length*c,u=Jp(e,t,h,d);u<s&&(s=u,i={edge:r,t:c,x:h,z:d,dx:r.dx,dz:r.dz,dist:Math.sqrt(u)})}return i}_buildAll(){this._buildSky(),this._buildWater(),this._buildGround(),this._buildRoads(),this._registerSpecialBlocks(),this._buildBlocks(),this._buildSpecialPlaces(),this._buildPierAndBeach(),this._buildProps(),this._buildPalms(),this._buildStreetLights(),this._buildCrosswalks(),this._flushBatches()}_buildSky(){const e=new U(-.58,.18,.6).normalize();this.sunDir=e;const t=new an({side:Ut,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSunDir:{value:e}},vertexShader:`
        varying vec3 vDir;
        void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,fragmentShader:`
        precision highp float;
        varying vec3 vDir; uniform float uTime; uniform vec3 uSunDir;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }
        float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*noise(p); p=p*2.03+vec2(3.1,1.7); a*=.5; } return v; }
        void main(){
          vec3 d=normalize(vDir);
          float h=clamp(d.y,0.,1.);
          vec3 zen=vec3(.035,.035,.145), mid=vec3(.24,.105,.34), hor=vec3(1.03,.39,.29);
          vec3 col=mix(hor,mid,smoothstep(0.,.26,h));
          col=mix(col,zen,smoothstep(.18,.82,h));
          float sd=max(dot(d,normalize(uSunDir)),0.);
          col+=vec3(1.0,.34,.18)*pow(sd,9.)*.38;
          col+=vec3(1.0,.0,.34)*pow(sd,32.)*.24;
          col+=vec3(1.0,.83,.53)*smoothstep(.9990,.99945,sd)*1.65;
          col+=vec3(1.0,.42,.30)*smoothstep(.997,.9992,sd)*.52;
          // stretched clouds near horizon
          vec2 uv=d.xz/(d.y+.35)*1.8;
          float n=fbm(uv*1.15+vec2(uTime*.008,0.));
          float band=smoothstep(.005,.12,h)*smoothstep(.62,.17,h);
          float cloud=smoothstep(.5,.74,n)*band;
          vec3 cc=mix(vec3(.98,.36,.52),vec3(1.0,.69,.5),pow(sd,3.));
          col=mix(col,cc,cloud*.62);
          // thin high streaks
          float n2=fbm(uv*vec2(.6,2.6)+vec2(-uTime*.004,4.));
          col=mix(col,vec3(.84,.46,.68),smoothstep(.56,.8,n2)*smoothstep(.18,.3,h)*smoothstep(.65,.3,h)*.34);
          // sea haze
          col=mix(col,vec3(.96,.51,.47),pow(1.-h,12.)*.45);
          gl_FragColor=vec4(col,1.);
        }
      `});this.skyMat=t,this.sky=new B(new kt(2600,40,24),t),this.sky.frustumCulled=!1,this.sky.renderOrder=-20,this.scene.add(this.sky),this.hemi=new oh(10129128,15766652,1.35),this.scene.add(this.hemi),this.ambient=new hh(5918602,.72),this.scene.add(this.ambient);const n=new vo(16759179,3.25);n.position.copy(e).multiplyScalar(500),n.target.position.set(0,0,0),this.scene.add(n),this.scene.add(n.target),this.sunLight=n;const i=new vo(7527640,.32);i.position.set(280,150,-320),this.scene.add(i),this.scene.fog=new Ca(14256281,95e-5)}_buildWater(){const e=new an({uniforms:{uTime:{value:0}},vertexShader:`
        varying vec3 vWorld;
        void main(){ vec4 wp=modelMatrix*vec4(position,1.0); vWorld=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }
      `,fragmentShader:`
        precision highp float;
        varying vec3 vWorld; uniform float uTime;
        float hash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
        float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }
        void main(){
          vec2 p=vWorld.xz*.09;
          float t=uTime;
          float w=sin(p.x*1.6+t*.7)+sin(p.y*2.2-t*.54)+sin((p.x+p.y)*1.1+t*.31)*.8+sin((p.x-p.y)*2.7+t*.83)*.35;
          vec3 deep=vec3(.018,.095,.185), teal=vec3(.035,.31,.37), rose=vec3(.74,.32,.42);
          vec3 col=mix(deep,teal,.44+.17*w);
          float rip=smoothstep(.75,1.55,w);
          col=mix(col,vec3(.48,.78,.81),rip*.25);
          // warm sky glints, denser toward the horizon/sun
          float sp=smoothstep(.86,.99,noise(p*vec2(7.5,23.)+vec2(t*.22,-t*.14)))*smoothstep(.2,1.4,w);
          col+=vec3(1.0,.54,.36)*sp*.38;
          vec3 v=normalize(cameraPosition-vWorld);
          float fres=pow(1.-clamp(v.y,0.,1.),3.2);
          col=mix(col,mix(rose,vec3(.98,.58,.43),.35),fres*.72);
          float dist=length(cameraPosition.xz-vWorld.xz);
          col=mix(col,vec3(.82,.43,.49),smoothstep(450.,1750.,dist)*.66);
          gl_FragColor=vec4(col,1.0);
        }
      `});this.waterMat=e;const t=new Be(6e3,6e3,1,1);t.rotateX(-Math.PI/2),this.water=new B(t,e),this.water.position.set(0,-.55,0),this.water.renderOrder=-2,this.scene.add(this.water);const n=new an({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        precision highp float; varying vec2 vUv; uniform float uTime;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
        void main(){
          float n=noise(vec2(vUv.x*18.0+uTime*.12,vUv.y*5.0));
          float wave=sin(vUv.x*34.0+uTime*.55)*.5+.5;
          float foam=smoothstep(.42,.72,n*.65+wave*.4)*smoothstep(0.,.21,vUv.y)*smoothstep(.58,.26,vUv.y);
          gl_FragColor=vec4(vec3(1.,.89,.82),foam*.6);
        }
      `});this.foamMat=n;const i=new B(new Be(1200,8,1,1),n);i.rotation.x=-Math.PI/2,i.position.set(0,-.51,706),this.scene.add(i),this._foam=i}_buildGround(){const e=new re({color:12035999,roughness:.92,metalness:0});this.baseMat=e;for(const h of Ti){const d=h.xMax-h.xMin,u=h.zMax-h.zMin,f=new B(new oe(d,.5,u),e);f.position.set((h.xMin+h.xMax)/2,-.25,(h.zMin+h.zMax)/2),this.scene.add(f)}const t=new re({color:4082264,roughness:.9});for(const h of Ti){const d=h.xMax-h.xMin,u=h.zMax-h.zMin,f=(h.xMin+h.xMax)/2,m=(h.zMin+h.zMax)/2,x=(g,p,M,y)=>{const v=new B(new oe(g,.9,p),t);v.position.set(M,-.18,y),this.scene.add(v)};x(d+1.2,.7,f,h.zMin-.2),x(d+1.2,.7,f,h.zMax+.2),x(.7,u+1.2,h.xMin-.2,m),x(.7,u+1.2,h.xMax+.2,m)}const n=Bt(256,256,(h,d,u)=>{h.fillStyle="#b7a8a5",h.fillRect(0,0,d,u);for(let f=0;f<500;f++)h.fillStyle=`rgba(${Math.random()>.5?"255,240,225":"40,35,55"},${.025+Math.random()*.035})`,h.fillRect(Math.random()*d,Math.random()*u,2+Math.random()*10,2+Math.random()*4);h.strokeStyle="rgba(75,62,78,.32)",h.lineWidth=3;for(let f=0;f<=2;f++)h.beginPath(),h.moveTo(f*d/2,0),h.lineTo(f*d/2,u),h.stroke(),h.beginPath(),h.moveTo(0,f*u/2),h.lineTo(d,f*u/2),h.stroke();h.fillStyle="rgba(255,220,205,.13)";for(let f=0;f<4;f++)h.fillRect(0,f*64+4,d,2)});this.sidewalkMat=new re({map:n,roughness:.84,metalness:.02}),this.sidewalkMat.map.repeat.set(1,1);for(const h of Ti){const d=(p,M,y,v)=>{const T=M-p,A=v-y;if(T<=0||A<=0)return;const E=new Be(T,A);E.rotateX(-Math.PI/2);const P=E.attributes.uv;for(let _=0;_<P.count;_++)P.setXY(_,P.getX(_)*T/4.2,P.getY(_)*A/4.2);const S=new B(E,this.sidewalkMat);S.position.set((p+M)/2,.045,(y+v)/2),S.receiveShadow=!0,this.scene.add(S)},u=h.xs[0],f=h.xs[h.xs.length-1],m=h.zs[0],x=h.zs[h.zs.length-1];d(h.xMin,h.xMax,h.zMin,m-$e.ROAD_HALF),d(h.xMin,h.xMax,x+$e.ROAD_HALF,h.zMax),d(h.xMin,u-$e.ROAD_HALF,m-$e.ROAD_HALF,x+$e.ROAD_HALF),d(f+$e.ROAD_HALF,h.xMax,m-$e.ROAD_HALF,x+$e.ROAD_HALF);const g=new re({color:3504744,roughness:.96});if(h.id==="main"||h.id==="east"){const p=new Be(12,h.zMax-h.zMin-20);p.rotateX(-Math.PI/2);const M=h.id==="main"?h.xMin+24:h.xMin+20,y=new B(p,g);y.position.set(M,.055,(h.zMin+h.zMax)/2),this.scene.add(y)}}const i=Bt(256,256,(h,d,u)=>{const f=h.createLinearGradient(0,0,d,0);f.addColorStop(0,"#e6c393"),f.addColorStop(.7,"#f0d3a7"),f.addColorStop(1,"#e4c08d"),h.fillStyle=f,h.fillRect(0,0,d,u);for(let m=0;m<1300;m++)h.fillStyle=`rgba(${Math.random()>.5?"255,246,222":"100,71,48"},${.04+Math.random()*.08})`,h.fillRect(Math.random()*d,Math.random()*u,2,2)}),s=new re({map:i,roughness:.94});s.map.repeat.set(1,1);const r=new Be(66,1190);r.rotateX(-Math.PI/2);const o=r.attributes.uv;for(let h=0;h<o.count;h++)o.setXY(h,o.getX(h)*66/9,o.getY(h)*1190/9);const l=new B(r,s);l.position.set(669,.062,10),this.scene.add(l);const c=new B(new Be(18,1190),new re({color:11636338,roughness:.46,metalness:.12}));c.rotation.x=-Math.PI/2,c.position.set(693,.064,10),this.scene.add(c)}_roadPlane(e,t,n,i,s,r=.03,o=0){const l=new Be(e,t);l.rotateX(-Math.PI/2);const c=new B(l,n);return c.position.set(i,r,s),c.rotation.y=o,c.receiveShadow=!0,this.scene.add(c),c}_buildRoads(){const e=Bt(256,256,(o,l,c)=>{o.fillStyle="#292b3c",o.fillRect(0,0,l,c);for(let h=0;h<1900;h++){o.fillStyle=`rgba(${Math.random()>.5?"190,205,230":"5,8,20"},${.025+Math.random()*.055})`;const d=1+Math.random()*2;o.fillRect(Math.random()*l,Math.random()*c,d,d)}for(let h=0;h<5;h++)o.fillStyle="rgba(10,12,25,.08)",o.beginPath(),o.ellipse(Math.random()*l,Math.random()*c,24+Math.random()*38,8+Math.random()*15,Math.random()*3,0,7),o.fill()});e.anisotropy=8,this.asphaltMat=new re({map:e,roughness:.72,metalness:.06,color:16777215}),this._roadPlane(5e3,5e3,new re({color:2237236,roughness:.8}),0,0,-.005);const t=Bt(512,128,(o,l,c)=>{o.drawImage(e.image,0,0,256,256,0,0,l,c),o.fillStyle="rgba(238,226,203,.8)",o.fillRect(0,8,l,3),o.fillRect(0,c-11,l,3),o.fillStyle="rgba(249,200,92,.86)",o.fillRect(0,c/2-4,l*.48,2.5),o.fillRect(l*.56,c/2-4,l*.44,2.5),o.fillRect(0,c/2+2,l*.48,2.5),o.fillRect(l*.56,c/2+2,l*.44,2.5),o.fillStyle="rgba(240,232,212,.34)";for(let h=12;h<l;h+=54)o.fillRect(h,c*.25-1.5,22,2.5),o.fillRect(h,c*.75-1.5,22,2.5)});t.wrapS=t.wrapT=ai,this.roadLineMat=new re({map:t,roughness:.68,metalness:.07,color:16777215}),this.roadPlainGeo=new Be(1,1),this.roadPlainGeo.rotateX(-Math.PI/2);const n=[],i=[];for(const o of this.edges){const l=new Be(o.length,$e.ROAD_HALF*2);l.rotateX(-Math.PI/2);const c=l.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,c.getX(h)*o.length/16,c.getY(h));l.applyMatrix4(new tt().makeRotationY(Math.atan2(-o.dz,o.dx)).setPosition((o.x1+o.x2)/2,.036,(o.z1+o.z2)/2)),n.push(l),o.bridge&&this._buildBridge(o)}const s=new B(dn(n,!1),this.roadLineMat);this.scene.add(s);for(const o of this.nodes.values()){const l=new Be($e.ROAD_HALF*2+.05,$e.ROAD_HALF*2+.05);l.rotateX(-Math.PI/2);const c=l.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,c.getX(h)*2.2,c.getY(h)*2.2);l.translate(o.x,.04,o.z),i.push(l)}const r=new B(dn(i,!1),this.asphaltMat);this.scene.add(r)}_buildBridge(e){const t=(e.x1+e.x2)/2,n=(e.z1+e.z2)/2,i=Math.atan2(-e.dz,e.dx),s=new re({color:8743794,roughness:.56,metalness:.35}),r=new Ke({color:8189922,toneMapped:!1}),o=$e.ROAD_HALF+.9;for(const h of[-1,1]){const d=new B(new oe(e.length,1.15,.45),s);d.position.set(t-e.dz*o*h,.6,n+e.dx*o*h),d.rotation.y=i,this.scene.add(d);const u=new B(new oe(e.length,.13,.18),r);u.position.set(t-e.dz*o*h,1.2,n+e.dx*o*h),u.rotation.y=i,this.scene.add(u);const f=Math.ceil(e.length/10);for(let m=0;m<f;m++){const x=(m+.5)/f,g=e.x1+(e.x2-e.x1)*x-e.dz*o*h,p=e.z1+(e.z2-e.z1)*x+e.dx*o*h,M=e.length/f/2,y=.25,v=Math.abs(e.dx)*M+Math.abs(e.dz)*y,T=Math.abs(e.dz)*M+Math.abs(e.dx)*y;this.colliders.push({minX:g-v,maxX:g+v,minZ:p-T,maxZ:p+T,kind:"rail"})}}const l=new re({color:13679536,roughness:.82});for(const h of[.22,.5,.78])for(const d of[-1,1]){const u=e.x1+(e.x2-e.x1)*h-e.dz*(o+.8)*d,f=e.z1+(e.z2-e.z1)*h+e.dx*(o+.8)*d,m=new B(new oe(.9,4.6,.9),l);m.position.set(u,.4,f),this.scene.add(m);const x=new B(new kt(.26,10,8),new Ke({color:d>0?16767115:16739753,toneMapped:!1}));x.position.set(u,2.9,f),this.scene.add(x)}const c=new B(new oe(e.length+2,.55,$e.ROAD_HALF*2+3.2),new re({color:7299440,roughness:.82}));c.position.set(t,-.33,n),c.rotation.y=i,this.scene.add(c)}_buildCrosswalks(){const e=Bt(128,128,(o,l,c)=>{o.clearRect(0,0,l,c),o.fillStyle="rgba(244,232,210,.72)";for(let h=6;h<l;h+=25)o.fillRect(h,4,13,c-8)}),t=new Ke({map:e,transparent:!0,depthWrite:!1,opacity:.8}),n=new Be(3,$e.ROAD_HALF*2-2);n.rotateX(-Math.PI/2);const i=[];for(const o of this.nodes.values())for(let l=0;l<4;l++)i.push({x:o.x,z:o.z,k:l,rot:l%2===0?0:Math.PI/2,off:(l<2?-1:1)*($e.ROAD_HALF+1.7),sign:l%2===0?1:-1});const s=new En(n,t,i.length),r=new xt;i.forEach((o,l)=>{o.k%2===0?r.position.set(o.x+o.off,.048,o.z):r.position.set(o.x,.048,o.z+o.off),r.rotation.set(0,o.k%2===0?0:Math.PI/2,0),r.updateMatrix(),s.setMatrixAt(l,r.matrix)}),s.instanceMatrix.needsUpdate=!0,this.scene.add(s)}addCollider(e,t,n,i,s="building"){this.colliders.push({minX:e,maxX:t,minZ:n,maxZ:i,kind:s})}_addBatch(e,t,n,i,s,r,o,l,c=0,h=0,d=0){let u=this.batches.get(e);u||(u={items:[]},this.batches.set(e,u));const f=new tt().compose(new U(t,n,i),new Vn().setFromEuler(new Qt(c,h,d,"XYZ")),new U(s,r,o));u.items.push({m:f,c:new Ge(l)})}_flushBatches(){const e={roof:{geo:new oe(1,1,1),mat:new re({color:16777215,roughness:.74,metalness:.12})},trim:{geo:new oe(1,1,1),mat:new re({color:16777215,roughness:.7,metalness:.08})},plinth:{geo:new oe(1,1,1),mat:new re({color:16777215,roughness:.68,metalness:.08})},awning:{geo:new oe(1,1,1),mat:new re({color:16777215,roughness:.64})},windows:{geo:new oe(1,1,1),mat:new Ke({color:16777215})},tank:{geo:new et(1.6,1.6,2.8,10),mat:new re({color:9272465,roughness:.85})},mast:{geo:new et(.14,.3,12,6),mat:new re({color:12368075,metalness:.7,roughness:.3})},beacon:{geo:new kt(.33,8,6),mat:new Ke({color:16735619,toneMapped:!1})},metal:{geo:new oe(1,1,1),mat:new re({color:16777215,roughness:.56,metalness:.35})},neonBar:{geo:new oe(1,1,1),mat:new Ke({color:16777215,toneMapped:!1})}};for(const[t,n]of this.batches){const i=e[t];if(!i)continue;const s=new En(i.geo,i.mat,n.items.length),r=t!=="tank"&&t!=="mast"&&t!=="beacon";n.items.forEach((o,l)=>{s.setMatrixAt(l,o.m),r&&s.setColorAt(l,o.c)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.frustumCulled=!1,this.scene.add(s)}this.batches.clear()}_registerSpecialBlocks(){const e=this.specialBlocks;e.set("-480,200",{type:"safehouse"}),e.set("535,320",{type:"club"}),e.set("-44,-100",{type:"mansion"}),e.set("-370,80",{type:"park",name:"PALM COURT"}),e.set("305,80",{type:"park",name:"LUNA GARDENS"}),e.set("-590,-280",{type:"portYard"}),e.set("420,440",{type:"parking"})}_districtKey(e,t,n){return e.id==="starfish"?"starfish":e.id==="sunset"?"sunset":e.id==="east"?n<-180?"vicePoint":n<190?"washington":"oceanBeach":t>-365?"downtown":n>130?"littleHavana":n<-200?"port":"art"}_buildBlocks(){this.rnd;const e=[];for(const t of Ti){const{xs:n,zs:i}=t;for(let s=0;s<n.length-1;s++)for(let r=0;r<i.length-1;r++){const o=n[s],l=n[s+1],c=i[r],h=i[r+1],d=(o+l)/2,u=(c+h)/2,f=`${o},${c}`,m=o+$e.ROAD_HALF,x=l-$e.ROAD_HALF,g=c+$e.ROAD_HALF,p=h-$e.ROAD_HALF,M=x-m,y=p-g,v=new Be(M,y);v.rotateX(-Math.PI/2);const T=v.attributes.uv;for(let E=0;E<T.count;E++)T.setXY(E,T.getX(E)*M/4.2,T.getY(E)*y/4.2);if(v.translate(d,.065,u),e.push(v),this.specialBlocks.has(f))continue;const A=this._districtKey(t,d,u);this._populateBlock(t,{x0:o,x1:l,z0:c,z1:h,sx0:m,sx1:x,sz0:g,sz1:p,cx:d,cz:u,key:f,dkey:A})}}this.scene.add(new B(dn(e,!1),this.sidewalkMat))}_populateBlock(e,t){const n=this.rnd,i=t.dkey,s=t.sx0+2.9,r=t.sx1-2.9,o=t.sz0+2.9,l=t.sz1-2.9,c=r-s,h=l-o;let d=2,u=2;i==="downtown"?(d=n()<.52?1:2,u=n()<.55?1:2):i==="port"?(d=2,u=1+(n()<.35?1:0)):i==="starfish"||i==="sunset"?(d=n()<.45?1:2,u=1+(n()<.35?1:0)):(i==="vicePoint"||i==="washington"||i==="oceanBeach"||i==="littleHavana")&&(d=2,u=2);const f=1.7,m=(c-f*(d-1))/d,x=(h-f*(u-1))/u;for(let g=0;g<u;g++)for(let p=0;p<d;p++){if(d*u>2&&n()<.07)continue;const M=s+p*(m+f),y=o+g*(x+f),v={x0:M,x1:M+m,z0:y,z1:y+x};this._makeBuilding(v,i,t,n)}}_makeBuilding(e,t,n,i){const s=(e.x0+e.x1)/2,r=(e.z0+e.z1)/2,o=e.x1-e.x0,l=e.z1-e.z0;let c,h,d,u,f,m=!0;const x=()=>Math.floor(i()*Fn.length);t==="downtown"?(c=i()<.58?"glass":"artdeco",h=c==="glass"?[6,7,2,3][Math.floor(i()*4)]:x(),d=ln(i,[42,54,66,78,92,108])+qe(i,-4,5),u=Math.max(4,Math.round(Math.min(o,l)/5.2)),f=Math.round(d/3.7),m=!0):t==="port"?(c="warehouse",h=x(),d=Math.round(qe(i,9,15)),u=Math.round(o/5),f=3,m=!1):t==="starfish"||t==="sunset"?(c=i()<.54?"villa":"artdeco",h=i()<.5?x():[0,1,2,5][Math.floor(i()*4)],d=Math.round(c==="villa"?qe(i,7.5,11):qe(i,13,23)),u=c==="villa"?3:Math.round(o/5),f=c==="villa"?2:Math.round(d/3.6),m=c!=="villa"):t==="vicePoint"?(c=i()<.35?"glass":"artdeco",h=x(),d=Math.round(qe(i,25,49)),u=Math.round(o/5),f=Math.round(d/3.7),m=!0):t==="washington"?(c="artdeco",h=x(),d=Math.round(qe(i,17,35)),u=Math.round(o/5),f=Math.round(d/3.7),m=!0):t==="oceanBeach"?(c="artdeco",h=x(),d=Math.round(qe(i,12,25)),u=Math.round(o/5),f=Math.round(d/3.6),m=!0):t==="littleHavana"?(c=i()<.12?"artdeco":"stucco",h=x(),d=Math.round(c==="artdeco"?qe(i,13,21):qe(i,7.5,15)),u=Math.round(o/4.6),f=Math.round(d/3.4),m=!0):t==="art"?(c=i()<.38?"warehouse":i()<.45?"artdeco":"stucco",h=x(),d=Math.round(c==="warehouse"?qe(i,10,15):qe(i,12,26)),u=Math.round(o/5),f=Math.max(2,Math.round(d/3.5)),m=c!=="warehouse"):(c="artdeco",h=x(),d=20,u=Math.round(o/5),f=5);const g=t==="downtown"&&c==="glass"?1.4:1.1+i()*1.4,p=Math.max(8,o-g*2),M=Math.max(8,l-g*2),y={x:s,z:r,w:p,d:M,h:d,style:c,palette:h,bays:u,floors:f,district:t,block:n};this._addBuilding(y,i,m)}_frontOf(e,t){const n=e.x-e.w/2,i=e.x+e.w/2,s=e.z-e.d/2,r=e.z+e.d/2,o=[{side:"w",dist:n-t.sx0,x:n,z:e.z,rot:-Math.PI/2},{side:"e",dist:t.sx1-i,x:i,z:e.z,rot:Math.PI/2},{side:"n",dist:s-t.sz0,x:e.x,z:s,rot:Math.PI},{side:"s",dist:t.sz1-r,x:e.x,z:r,rot:0}];return t.__frontSide==="n"?{side:"n",dist:0,x:e.x,z:s,rot:Math.PI}:t.__frontSide==="s"?{side:"s",dist:0,x:e.x,z:r,rot:0}:(o.sort((l,c)=>l.dist-c.dist),o[0])}_addBuilding(e,t,n){const i=this.lab,s=_=>(this.scene.add(_),_),{x:r,z:o,w:l,d:c,h,style:d,palette:u}=e,f=$o[e.district]||$o.downtown,m=e.name||ln(t,f);e.name=m;const g=d==="warehouse"?i.facadeMaterial(d,u,0,Math.round(l/3.5),3):i.facadeMaterial(d,u,Math.floor(t()*2),e.bays,Math.max(2,e.floors),"#ffffff"),p=Fn[u%Fn.length],M=d==="villa"?10902359:4340306,y=this._trimMat(p),v=n?4.1:0,T=Math.max(2,h-v);if(s(new B(new oe(l,T,c),g)).position.set(r,v+T/2+.06,o),v>0&&this._addBatch("plinth",r,v/2+.06,o,l+.45,v,c+.45,new Ge(p.wall).multiplyScalar(.72)),this._addBatch("roof",r,h+.16,o,l+.55,.28,c+.55,M),this._addBatch("trim",r,h-.12,o,l+.85,.42,c+.85,p.trim),(d==="glass"||d==="artdeco"&&h>35)&&h>30){const _=h*.16,C=l*.58,I=c*.58,z=d==="glass"?i.facadeMaterial("glass",3,0,Math.round(C/5),Math.round(_/3.8)):g;s(new B(new oe(C,_,I),z)).position.set(r,h+_/2+.1,o),this._addBatch("roof",r,h+_+.18,o,C+.5,.35,I+.5,M),h>55&&t()<.7&&(this._addBatch("mast",r,h+_+6.3,o,1,1,1,16777215),this._addBatch("beacon",r,h+_+12.4,o,1,1,1,16777215))}const E=this._frontOf(e,e.block),P=E.side==="w"?-1:E.side==="e"?1:0,S=E.side==="n"?-1:E.side==="s"?1:0;if(n)this._addShopfront(e,E,p,y,m,t);else if(d==="warehouse")for(const _ of[-l*.23,l*.23])E.side==="w"||E.side==="e"?this._addBatch("trim",E.x+P*.12,2.45,o+_,.2,4.8,5.2,4077639):this._addBatch("trim",r+_,2.45,E.z+S*.12,5.2,4.8,.2,4077639);if(h<40&&t()<.5&&d!=="villa"&&this._addBatch("tank",r+qe(t,-l*.25,l*.25),h+1.8,o+qe(t,-c*.25,c*.25),1,1,1,16777215),(d==="glass"||d==="artdeco"&&h>24)&&t()<.3&&this.billboardSpots.length<12&&this.billboardSpots.push({...E,bld:e,nx:P,nz:S,height:h}),n||d==="villa"&&t()<.45){const _=i.neon(m,{color:t()<.5?"#ff6aa8":"#5df4de",glow:t()<.5?"#ff237e":"#13d9c2",lines:void 0}),C=Math.min(l*.6,11),I=C*.24,z=s(new B(new Be(C,I),_.mat));if(z.position.set(E.x+P*.3,n?4.6:h+1.25,E.z+S*.3),z.rotation.y=E.rot,this.signMats.push({mat:_.mat,phase:t()*10}),(e.district==="oceanBeach"||e.district==="washington"||e.district==="vicePoint")&&h>15){const V=i.neon(m,{vertical:!0,color:t()<.5?"#ffdd7e":"#63f5e0",glow:t()<.5?"#ff8d27":"#13c9bd"}),X=Math.min(8.6,h*.42),k=X*.29,q=s(new B(new Be(k,X),V.mat)),H=l*.36;E.side==="w"||E.side==="e"?q.position.set(E.x+P*.34,Math.max(9.4,h*.62),o-H):q.position.set(r-H,Math.max(9.4,h*.62),E.z+S*.34),q.rotation.y=E.rot,this.signMats.push({mat:V.mat,phase:t()*10})}}if((e.district==="oceanBeach"||e.district==="washington"||e.district==="vicePoint"||e.district==="downtown")&&t()<.34){const _=ln(t,[6747617,16742835,16765806,10135039]),C=E.side==="w"||E.side==="e"?{x:E.x+P*.31,z:o-c*.46}:{x:r-l*.46,z:E.z+S*.31};this._addBatch("neonBar",C.x,4.5+h*.36,C.z,E.side==="w"||E.side==="e"?.11:.5,h*.72,E.side==="w"||E.side==="e"?.5:.11,_)}return this.addCollider(r-l/2,r+l/2,o-c/2,o+c/2,"building"),e.front=E,e.shop=n,this.buildings.push(e),e}_trimMat(e){const t=`trim|${e.wall}`;return this._trimCache||(this._trimCache=new Map),this._trimCache.has(t)||this._trimCache.set(t,new re({color:e.trim,roughness:.7,metalness:.08})),this._trimCache.get(t)}_addShopfront(e,t,n,i,s,r){const{x:o,z:l,w:c,d:h}=e,d=t.side==="w"?-1:t.side==="e"?1:0,u=t.side==="n"?-1:t.side==="s"?1:0,f=t.side==="w"||t.side==="e"?h:c,x=ln(r,[14964601,2932148,15840078,7494353,15694926]),g=t.side==="w"||t.side==="e",p=Math.max(3,Math.round(f/3.6));for(let T=0;T<p;T++){const A=-f*.44+(T+.5)*(f*.88/p),E=T%2?x:n.trim;g?this._addBatch("awning",t.x+d*.75,3.3,l+A,1.25,.15,f*.88/p-.13,E,0,0,d*-.28):this._addBatch("awning",o+A,3.3,t.z+u*.75,f*.88/p-.13,.15,1.25,E,u*.28,0,0)}const M=[13933912,15121016,12291158,13211732],y=[4100245,5284518,3571335],v=Math.max(2,Math.floor(f/5.4));for(let T=0;T<v;T++){const A=-f*.4+(T+.5)*(f*.8/v),E=T===Math.floor(v/2),P=E?791846:r()<.56?ln(r,M):ln(r,y),S=E?1.8:f*.8/v-1.5,_=E?2.8:2.2;g?this._addBatch("windows",t.x+d*.268,E?1.45:1.95,l+A,.08,_,S,P,0,0,0):this._addBatch("windows",o+A,E?1.45:1.95,t.z+u*.268,S,_,.08,P,0,0,0)}}_buildSpecialPlaces(){this._buildSafehouse(),this._buildClub(),this._buildMansion(),this._buildPark("-370,80","PALM COURT",2850415),this._buildPark("305,80","LUNA GARDENS",4486750),this._buildParking("420,440"),this._buildPortYard(),this._buildBillboards()}_blockArea(e){const[t,n]=e.split(",").map(Number);for(const i of Ti){const s=i.xs.indexOf(t),r=i.zs.indexOf(n);if(s>=0&&s<i.xs.length-1&&r>=0&&r<i.zs.length-1){const o=i.xs[s+1],l=i.zs[r+1];return{x0:t,x1:o,z0:n,z1:l,sx0:t+$e.ROAD_HALF,sx1:o-$e.ROAD_HALF,sz0:n+$e.ROAD_HALF,sz1:l-$e.ROAD_HALF,cx:(t+o)/2,cz:(n+l)/2}}}return null}_buildSafehouse(){const e=this._blockArea("-480,200");e.__frontSide="n";const t={x:-415,z:265,w:54,d:70,h:17,style:"artdeco",palette:0,bays:9,floors:5,district:"littleHavana",block:e,name:"CASA RICO"};this._addBuilding(t,this.rnd,!0);const n=new B(new Be(34,72),new re({color:12888466,roughness:.88}));n.rotation.x=-Math.PI/2,n.position.set(-459,.075,260),this.scene.add(n);const i=this.lab.neon("CASA RICO",{w:760,h:190,color:"#fff4cd",glow:"#ffb537",accent:"#ff5f9b"}),s=new B(new Be(18,4.5),i.mat);s.position.set(-415,20.5,230.2),s.rotation.y=Math.PI,this.scene.add(s),this.signMats.push({mat:i.mat,phase:2});const r=new re({color:16770788,roughness:.62});for(const o of[5,8.7,12.4]){const l=new B(new oe(30,.28,2.4),r);l.position.set(-415,o,229.2),this.scene.add(l)}this.landmarks.safehouse={x:-460,z:222,building:t}}_buildClub(){this._blockArea("535,320");const e=578,t=390,n=new re({color:2497350,roughness:.42,metalness:.35,emissive:1839416,emissiveIntensity:.42}),i=new B(new oe(70,14,62),n);i.position.set(e,7.1,t+5),this.scene.add(i);const s=new B(new oe(49,3.4,40),new re({color:3811428,roughness:.4,metalness:.3,emissive:2364229,emissiveIntensity:.4}));s.position.set(e,15.8,t+5),this.scene.add(s),this.addCollider(e-35,e+35,t-26,t+36,"building");const r=[6551008,16734885,16765806,9274367];for(let g=0;g<5;g++){const p=new B(new oe(1.05,14,1.05),new Ke({color:r[g%r.length],toneMapped:!1}));p.position.set(e-29+g*14.5,7.1,t-26.4),this.scene.add(p),this.signMats.push({mat:p.material,phase:g*1.7,isBasic:!0,base:1})}for(const g of[5.2,9.4,13.2]){const p=new B(new oe(70.4,.2,.22),new Ke({color:g>10?16734885:6157533,toneMapped:!1}));p.position.set(e,g,t-26.2),this.scene.add(p)}const o=this.lab.neon("AFTERGLOW",{w:1024,h:250,color:"#ffe7f4",glow:"#ff268a",accent:"#55f5e2",plate:"rgba(9,6,25,.96)"}),l=new B(new Be(26,6.4),o.mat);l.position.set(e,10.2,t-26.62),l.rotation.y=Math.PI,this.scene.add(l),this.signMats.push({mat:o.mat,phase:1});const c=new B(new Be(23,5.6),o.mat);c.position.set(e,18.4,t-12),c.rotation.y=Math.PI,this.scene.add(c);const h=new B(new oe(12,.35,5.5),new re({color:2693436,metalness:.4,roughness:.4}));h.position.set(e,4.1,t-28.4),this.scene.add(h);const d=new B(new Be(4.2,3.6),new Ke({color:592667}));d.position.set(e,1.9,t-26.1),d.rotation.y=Math.PI,this.scene.add(d);const u=new re({color:15251807,metalness:.7,roughness:.25});for(const g of[-4.5,-2.2,2.2,4.5]){const p=new B(new et(.1,.16,1.1,8),u);p.position.set(e+g,.62,t-30.6-(Math.abs(g)>3?2:0)),this.scene.add(p)}const f=new B(new et(.06,.06,2.4,6),new re({color:13908080,roughness:.5}));f.rotation.z=Math.PI/2,f.position.set(e-3.35,.95,t-30.6),this.scene.add(f);const m=f.clone();m.position.x=e+3.35,this.scene.add(m);const x=new B(new Be(28,10),new re({color:2433855,roughness:.42,metalness:.5,emissive:16726669,emissiveIntensity:.045}));x.rotation.x=-Math.PI/2,x.position.set(e,.085,t-32),this.scene.add(x),this.landmarks.club={x:e,z:t-34,building:{x:e,z:t+5,w:70,d:62,h:16}}}_buildMansion(){const n=new re({color:15985116,roughness:.7});new re({color:15837629,roughness:.7});const i=new re({color:11886169,roughness:.82}),s=new B(new oe(39,9.2,25),this.lab.facadeMaterial("villa",5,0,4,2));s.position.set(0,4.68,-83),this.scene.add(s);const r=new B(new oe(12,5.5,17),n);r.position.set(0-23.5,2.85,-85),this.scene.add(r);const o=new B(new oe(12,5.5,17),n);o.position.set(0+23.5,2.85,-85),this.scene.add(o);const l=new B(new oe(41,.75,27),i);l.position.set(0,9.55,-83),this.scene.add(l);const c=new B(new oe(13,.6,18),i);c.position.set(0-23.5,5.9,-85),this.scene.add(c);const h=c.clone();h.position.x=0+23.5,this.scene.add(h),this.addCollider(0-19.5,0+19.5,-80-15.5,-80+9.5,"building"),this.addCollider(0-29.5,0-17.5,-80-13.5,-80+3.5,"building"),this.addCollider(0+17.5,0+29.5,-80-13.5,-80+3.5,"building");for(let S=0;S<6;S++){const _=new B(new et(.38,.44,5.8,10),n);_.position.set(-10+S*4,2.98,-80+10.7),this.scene.add(_)}const d=new B(new oe(22.8,.8,2.6),n);d.position.set(0,6.3,-80+10.7),this.scene.add(d);const u=new B(new oe(23.6,.45,3.2),i);u.position.set(0,6.92,-80+10.7),this.scene.add(u);const f=new B(new Be(3.1,4.2),new re({color:4795448,roughness:.5,metalness:.2,emissive:16758132,emissiveIntensity:.22}));f.position.set(0,2.2,-80+9.56),this.scene.add(f);const m=new B(new Be(18,8),new re({color:2408403,roughness:.12,metalness:.45,emissive:3004896,emissiveIntensity:.55}));m.rotation.x=-Math.PI/2,m.position.set(24,.09,-68),this.scene.add(m);const x=new B(new Be(21,11),new re({color:15125940,roughness:.86}));x.rotation.x=-Math.PI/2,x.position.set(24,.08,-68),this.scene.add(x);const g=new B(new Be(8.2,19),new re({color:14071978,roughness:.86}));g.rotation.x=-Math.PI/2,g.position.set(0,.079,-58.7),this.scene.add(g);const p=new B(new et(2.1,2.35,.55,20),new re({color:15655894,roughness:.65}));p.position.set(-12.5,.36,-57.5),this.scene.add(p);const M=new B(new Gn(1.8,24),new re({color:3001304,emissive:3658461,emissiveIntensity:.45,roughness:.15}));M.rotation.x=-Math.PI/2,M.position.set(-12.5,.66,-57.5),this.scene.add(M);const y=new B(new et(.13,.25,1.8,10),n);y.position.set(-12.5,1.35,-57.5),this.scene.add(y),this.addCollider(-14.8,-10.2,-59.8,-55.2,"prop");const v=new re({color:1994588,roughness:.95});for(const S of[-35,35]){const _=new B(new oe(3,1.5,36),v);_.position.set(S,.8,-73),this.scene.add(_),this.addCollider(S-1.5,S+1.5,-91,-55,"prop")}const T=new B(new oe(15.8,.5,.45),n);T.position.set(0,5.5,-49.7),this.scene.add(T);for(const S of[-7.9,7.9]){const _=new B(new oe(.9,6,.9),n);_.position.set(S,3,-49.7),this.scene.add(_),this.addCollider(S-.5,S+.5,-50.2,-49.2,"prop")}const A=this.lab.neon("VILLA MIRAMAR",{w:800,h:130,color:"#fff3d1",glow:"#ffc052",bg:!1,accent:"#57f3df"}),E=new B(new Be(12,1.95),A.mat);E.position.set(0,5.65,-50.05),E.rotation.y=Math.PI,this.scene.add(E);const P=new B(new Be(12,1.95),A.mat);P.position.set(0,5.65,-49.35),this.scene.add(P),this.signMats.push({mat:A.mat,phase:.7}),this.landmarks.mansion={x:0,z:-54,building:{x:0,z:-80,w:39,d:25}}}_buildPark(e,t,n){const i=this._blockArea(e);if(!i)return;const s=i.sx1-i.sx0-5,r=i.sz1-i.sz0-5,o=new B(new Be(s,r),new re({color:n,roughness:.96}));o.rotation.x=-Math.PI/2,o.position.set(i.cx,.08,i.cz),this.scene.add(o);const l=new re({color:14469042,roughness:.88}),c=new B(new Be(s,4.4),l);c.rotation.x=-Math.PI/2,c.position.set(i.cx,.09,i.cz),this.scene.add(c);const h=new B(new Be(4.4,r),l);h.rotation.x=-Math.PI/2,h.position.set(i.cx,.091,i.cz),this.scene.add(h);const d=new B(new et(4.2,4.8,.75,20),new re({color:14273987,roughness:.7}));d.position.set(i.cx,.45,i.cz),this.scene.add(d);const u=new B(new Gn(3.7,24),new re({color:2078405,emissive:5103839,emissiveIntensity:.35,roughness:.18}));u.rotation.x=-Math.PI/2,u.position.set(i.cx,.84,i.cz),this.scene.add(u),this.addCollider(i.cx-4.5,i.cx+4.5,i.cz-4.5,i.cz+4.5,"prop");const f=this.lab.neon(t,{w:800,h:150,color:"#ffe4a8",glow:"#ff8c42",accent:"#59f3df"}),m=new re({color:5983079,roughness:.6,metalness:.3});for(const y of[i.cx-12,i.cx+12]){const v=new B(new oe(.55,7,.55),m);v.position.set(y,3.5,i.sz0+1.1),this.scene.add(v)}const x=new B(new oe(24.5,.55,.65),m);x.position.set(i.cx,6.4,i.sz0+1.1),this.scene.add(x);const g=new B(new Be(13.5,2.5),f.mat);g.position.set(i.cx,7.8,i.sz0+1.1),g.rotation.y=Math.PI,this.scene.add(g);const p=g.clone();p.rotation.y=0,p.position.z+=.05,this.scene.add(p),this.signMats.push({mat:f.mat,phase:3});const M=new re({color:8279888,roughness:.8});for(const y of[-1,1])for(const v of[-.3,.3]){const T=new B(new oe(2.8,.5,.8),M);T.position.set(i.cx+y*15,.45,i.cz+v*r),this.scene.add(T);const A=new B(new kt(.25,10,8),new Ke({color:16768923,toneMapped:!1}));A.position.set(i.cx+y*20,3.4,i.cz+v*r-y*4),this.scene.add(A);const E=new B(new et(.08,.12,3.4,6),m);E.position.set(i.cx+y*20,1.7,i.cz+v*r-y*4),this.scene.add(E)}for(let y=0;y<10;y++){const v=y/10*Math.PI*2;this.palms.push({x:i.cx+Math.cos(v)*(s*.36),z:i.cz+Math.sin(v)*(r*.36),s:.85+y%3*.12,rot:y*1.3})}this.landmarks[e]={x:i.cx,z:i.cz}}_buildParking(e){const t=this._blockArea(e);if(!t)return;const n=new B(new Be(t.sx1-t.sx0-2,t.sz1-t.sz0-2),this.asphaltMat);n.rotation.x=-Math.PI/2,n.position.set(t.cx,.075,t.cz),this.scene.add(n);const i=new Ke({color:15916978,transparent:!0,opacity:.55});for(let s=0;s<7;s++)for(const r of[-1,1]){const o=new B(new Be(.14,14),i);o.rotation.x=-Math.PI/2,o.position.set(t.sx0+11+s*12,.085,t.cz+r*17),this.scene.add(o)}this.landmarks.parking={x:t.cx,z:t.cz}}_buildPortYard(){const e=[15625573,2925736,14856269,5925841,14978638,5217911],t=this.rnd;for(let f=0;f<16;f++){const m=-620+f%6*15+qe(t,-2,2),x=-565+Math.floor(f/6)*15+qe(t,-2,2),g=1+Math.floor(t()*3);for(let p=0;p<g;p++){const M=new B(new oe(11.8,2.55,2.45),new re({color:ln(t,e),roughness:.72,metalness:.2}));M.position.set(m,1.33+p*2.6,x+(p%2?1.2:0)),this.scene.add(M)}this.addCollider(m-5.9,m+5.9,x-1.4,x+1.4,"prop")}const n=new re({color:14965347,roughness:.56,metalness:.28}),i=new re({color:3817046,roughness:.6,metalness:.3}),s=-570,r=-570;for(const f of[-11,11])for(const m of[-7,7]){const x=new B(new oe(1.2,28,1.2),n);x.position.set(s+f,14,r+m),this.scene.add(x)}for(const f of[-7,7]){const m=new B(new oe(24,1.3,1.3),n);m.position.set(s,28,r+f),this.scene.add(m)}for(const f of[-11,11]){const m=new B(new oe(1.3,24,1.3),n);m.position.set(s+f,28,r),this.scene.add(m)}const o=new B(new oe(52,1.8,2.2),n);o.position.set(s+17,30.5,r),o.rotation.y=.18,this.scene.add(o);const l=new B(new oe(5,3.4,4),i);l.position.set(s,26.9,r),this.scene.add(l);const c=[[-570,-188,0,2],[-572,-247,0,1],[-500,-189,Math.PI/2,2],[-499,-247,Math.PI/2,1],[-557,-205,Math.PI/2,1]];for(const[f,m,x,g]of c){for(let p=0;p<g;p++)this._addBatch("metal",f,1.33+p*2.6,m+(p%2?1.15:0),x?2.45:11.8,2.55,x?11.8:2.45,ln(t,e),0,0,0);x?this.addCollider(f-1.45,f+1.45,m-5.95,m+5.95,"prop"):this.addCollider(f-5.95,f+5.95,m-1.45,m+1.45,"prop")}const h=this.lab.neon("PIER 7",{w:720,h:170,color:"#ffe2a2",glow:"#ff8f3f",accent:"#5cf3df"});for(const f of[-538,-526]){const m=new B(new oe(.4,7,.4),i);m.position.set(f,3.5,-204),this.scene.add(m),this.addCollider(f-.25,f+.25,-204.25,-203.75,"prop")}const d=new B(new Be(9.4,2.25),h.mat);d.position.set(-532,8,-203.75),this.scene.add(d);const u=new B(new oe(13,.5,.55),n);u.position.set(-532,6.75,-204),this.scene.add(u),this.signMats.push({mat:h.mat,phase:1.3})}_buildBillboards(){const e=n=>(this.scene.add(n),n),t=new re({color:4406613,roughness:.56,metalness:.4});this.billboardSpots.slice(0,Ko.length).forEach((n,i)=>{const s=Ko[i],r=this.lab.billboard(s,i),o=14,l=6.1,c=n.height+6;n.rot+(Math.cos(n.rot)>.5||n.rot<-1?0:Math.PI);const h=n.x+n.nx*3.4,d=n.z+n.nz*3.4,u=e(new B(new Be(o,l),r.mat));u.position.set(h,c,d),u.rotation.y=n.rot;const f=e(new B(new oe(o+.6,l+.6,.35),t));f.position.set(h-n.nx*.3,c,d-n.nz*.3),f.rotation.y=n.rot;for(const m of[-o*.32,o*.32]){const x=e(new B(new oe(.32,5.6,.32),t));n.side==="w"||n.side==="e"?x.position.set(n.x-n.nx*1.4,n.height+2.6,n.z+m):x.position.set(n.x+m,n.height+2.6,n.z-n.nz*1.4)}})}_buildPierAndBeach(){const e=this.pier,t=this.rnd,n=Bt(256,256,(_,C,I)=>{_.fillStyle="#8d6650",_.fillRect(0,0,C,I);for(let z=0;z<I;z+=16)_.fillStyle="rgba(40,22,25,.32)",_.fillRect(0,z,C,2),_.fillStyle="rgba(255,220,180,.09)",_.fillRect(0,z+2,C,2);for(let z=0;z<50;z++)_.fillStyle="rgba(30,15,20,.15)",_.fillRect(Math.random()*C,Math.random()*I,2,14)});n.wrapS=n.wrapT=ai;const i=new re({map:n,roughness:.8}),s=e.xMax-e.xMin,r=e.zMax-e.zMin,o=new oe(s,.55,r),l=new B(o,i);l.position.set((e.xMin+e.xMax)/2,-.15,(e.zMin+e.zMax)/2),this.scene.add(l);const c=new re({color:5324363,roughness:.85});for(let _=e.xMin+8;_<=e.xMax;_+=16)for(const C of[-1,1]){const I=new B(new et(.35,.42,5.2,6),c);I.position.set(_,-2.5,(C<0?e.zMin:e.zMax)+.6),this.scene.add(I)}for(const _ of[e.zMin,e.zMax]){const C=new B(new oe(s,.9,.28),new re({color:15128527,roughness:.7}));C.position.set((e.xMin+e.xMax)/2,.8,_),this.scene.add(C)}const h=this.lab.neon("OCEAN PIER",{w:800,h:170,color:"#ffedc3",glow:"#ff4e9c",accent:"#51efd8"}),d=new re({color:5653095,roughness:.5,metalness:.4});for(const _ of[e.zMin-2,e.zMax+2]){const C=new B(new oe(.75,9.5,.75),d);C.position.set(699,4.75,_),this.scene.add(C)}const u=new B(new oe(.8,.75,26),d);u.position.set(699,9.5,392),this.scene.add(u);const f=new B(new Be(16,3.4),h.mat);f.position.set(698.5,11.7,392),f.rotation.y=-Math.PI/2,this.scene.add(f),this.signMats.push({mat:h.mat,phase:.4}),this._buildFerrisWheel(816,392);const m=[15694237,4377022,15777888,9139669];for(let _=0;_<4;_++){const C=714+_*15,I=_%2?1:-1,z=new B(new oe(7,3.2,5.5),new re({color:m[_],roughness:.75}));z.position.set(C,1.7,392+I*4.1),this.scene.add(z);const V=new B(new oe(8,.32,7),new re({color:16773855,roughness:.65}));V.position.set(C,3.5,392+I*4.1),V.rotation.z=.08,this.scene.add(V)}for(const _ of[-380,-120,140,470])this._lifeguard(665,_,_%2?16096692:7132624);const x=[16739997,16765286,5232845,16091224,9272287,16181974],g=new re({color:15852234,roughness:.6}),p=new Qi(2.2,.8,10,1,!0);for(let _=0;_<38;_++){const C=qe(t,647,688),I=qe(t,-550,570),z=new B(new et(.055,.07,2.6,6),g);z.position.set(C,1.33,I),this.scene.add(z);const V=new B(p,new re({color:ln(t,x),roughness:.67,side:bt}));if(V.position.set(C,2.6,I),V.rotation.z=qe(t,-.15,.15),this.scene.add(V),_%2===0){const X=new B(new oe(1,.05,2.7),new re({color:ln(t,x),roughness:.9}));X.position.set(C+1.4,.13,I+1.8),X.rotation.y=qe(t,-.6,.6),this.scene.add(X)}}for(let _=0;_<46;_++)this.palms.push({x:qe(t,638,652),z:qe(t,-570,590),s:qe(t,.9,1.35),rot:t()*6.28});const M=new wt;M.position.set(678,.06,565);const y=new re({color:15984344,roughness:.7}),v=new re({color:15501734,roughness:.7}),T=new re({color:10455955,roughness:.8}),A=new B(new et(3.2,3.8,2,12),T);A.position.y=1,M.add(A);for(let _=0;_<5;_++){const C=2.75-_*.24,I=2.52-_*.24,z=new B(new et(C,I,3.3,12),_%2?y:v);z.position.y=3.65+_*3.3,M.add(z)}const E=new B(new et(2.05,2.05,.35,12),T);E.position.y=20,M.add(E);const P=new B(new et(1.25,1.25,2.3,10),new Ke({color:16769700,toneMapped:!1}));P.position.y=21.35,M.add(P);const S=new B(new Qi(1.65,2,10),new re({color:11884385,roughness:.6}));S.position.y=23.5,M.add(S),this.scene.add(M),this.addCollider(674.4,681.6,561.4,568.6,"prop"),this.lighthouse=M}_lifeguard(e,t,n){const i=new wt;i.position.set(e,.07,t);const s=new re({color:15918545,roughness:.76}),r=new re({color:n,roughness:.7}),o=new re({color:14579818,roughness:.75});for(const f of[-1.2,1.2])for(const m of[-1.2,1.2]){const x=new B(new oe(.25,2.9,.25),s);x.position.set(f,1.45,m),i.add(x)}const l=new B(new oe(3.4,2.5,3.4),r);l.position.y=4.15,i.add(l);const c=new B(new oe(3.46,.55,3.46),s);c.position.y=4.15,i.add(c);const h=new B(new Qi(3.2,1.45,4),o);h.rotation.y=Math.PI/4,h.position.y=6.1,i.add(h);const d=new B(new oe(5,.25,4.8),s);d.position.set(0,2.95,2.1),i.add(d);const u=new B(new oe(1.5,.18,4.6),s);u.position.set(0,1.55,4.9),u.rotation.x=.56,i.add(u),this.scene.add(i)}_buildFerrisWheel(e,t){const n=new wt;n.position.set(e,.6,t);const i=new re({color:16050402,roughness:.48,metalness:.25}),s=new re({color:15754650,roughness:.45,metalness:.2,emissive:16728459,emissiveIntensity:.35}),r=new re({color:4577488,roughness:.45,metalness:.2,emissive:2144692,emissiveIntensity:.4}),o=14.5,l=new wt;l.position.y=17.5;for(const u of[-1.2,1.2]){const f=new B(new Tn(o,.23,8,48),u>0?s:r);f.rotation.y=Math.PI/2,f.position.x=u,l.add(f);const m=new B(new Tn(o*.62,.12,6,36),i);m.rotation.y=Math.PI/2,m.position.x=u,l.add(m)}const c=new B(new et(1.15,1.15,3.2,12),i);c.rotation.z=Math.PI/2,l.add(c);const h=[16773578,16282527,6152658,16765290,9667823,16424039];for(let u=0;u<16;u++){const f=u/16*Math.PI*2,m=Math.cos(f)*o,x=Math.sin(f)*o,g=new B(new et(.075,.075,o,5),u%2?i:s);g.position.set(0,m/2,x/2),g.rotation.x=f,l.add(g);const p=new B(new oe(2.1,1.65,1.7),new re({color:h[u%h.length],roughness:.45,metalness:.15,emissive:h[u%h.length],emissiveIntensity:.22}));p.position.set(0,m-1.2,x),p.rotation.x=-f,l.add(p)}n.add(l);for(const u of[-2.7,2.7])for(const f of[-5,5]){const m=new B(new et(.26,.36,21,6),i);m.position.set(u,9.5,f*.5),m.rotation.x=f>0?.25:-.25,n.add(m)}for(const u of[-2.7,2.7]){const f=new B(new et(.22,.3,17.5,6),i);f.position.set(u,8.7,0),n.add(f)}const d=new B(new oe(8,.8,8),new re({color:7691639,roughness:.8}));d.position.y=.25,n.add(d),this.scene.add(n),this.anim.push(u=>{l.rotation.x=u*.075}),this.ferris=n}_buildProps(){const e=this.rnd,t=new et(.32,.28,.9,8),n=new re({color:4477030,roughness:.55,metalness:.35}),i=new En(t,n,46),s=new xt;for(let r=0;r<46;r++){const o=this.edges[Math.floor(e()*this.edges.length)],l=e(),c=(e()<.5?1:-1)*($e.SIDEWALK_OFFSET+.8);s.position.set(o.x1+(o.x2-o.x1)*l-o.dz*c,.5,o.z1+(o.z2-o.z1)*l+o.dx*c),s.rotation.y=e()*6,s.updateMatrix(),i.setMatrixAt(r,s.matrix)}this.scene.add(i)}_buildPalms(){const e=this.rnd;for(const f of this.edges){if(f.bridge)continue;const m=Math.max(1,Math.floor(f.length/34));for(let x=0;x<m;x++){if(e()<.25)continue;const g=(x+.5)/m+qe(e,-.14,.14),p=(e()<.5?1:-1)*($e.SIDEWALK_OFFSET-.7);this.palms.push({x:f.x1+(f.x2-f.x1)*g-f.dz*p,z:f.z1+(f.z2-f.z1)*g+f.dx*p,s:qe(e,.72,1.18),rot:e()*6.28})}}for(let f=0;f<46;f++)this.palms.push({x:qe(e,-642,-622),z:qe(e,-560,560),s:qe(e,.85,1.25),rot:e()*6});for(let f=0;f<30;f++)this.palms.push({x:qe(e,138,158),z:qe(e,-560,560),s:qe(e,.8,1.15),rot:e()*6});for(const[f,m]of[[0,-300],[0,-500],[0,-110],[0,70],[-70,-460],[70,-340],[-70,-100],[70,40]])for(let x=0;x<3;x++)this.palms.push({x:f+qe(e,-12,12),z:m+qe(e,-12,12),s:qe(e,.85,1.3),rot:e()*6});const t=new et(.17,.32,7.2,6,4),n=t.attributes.position;for(let f=0;f<n.count;f++){const m=n.getY(f)+3.6,x=Math.pow(m/7.2,2)*.55;n.setX(f,n.getX(f)+x)}t.computeVertexNormals();const i=new re({color:9397583,roughness:.94}),s=new En(t,i,this.palms.length),r=Bt(128,512,(f,m,x)=>{f.clearRect(0,0,m,x);const g=f.createLinearGradient(0,0,0,x);g.addColorStop(0,"#22694f"),g.addColorStop(.45,"#2b8760"),g.addColorStop(1,"#4e9f6c"),f.fillStyle=g,f.beginPath(),f.moveTo(m*.5,0);for(let p=0;p<=x;p+=12){const M=p/x,y=m*(.1+.4*Math.sin(Math.PI*Math.min(1,M*1.08)));f.lineTo(m*.5+y,p),f.lineTo(m*.5+y*.62,p+11)}for(let p=x;p>=0;p-=12){const M=p/x,y=m*(.1+.4*Math.sin(Math.PI*Math.min(1,M*1.08)));f.lineTo(m*.5-y*.62,p+9),f.lineTo(m*.5-y,p)}f.closePath(),f.fill(),f.strokeStyle="#a0b46c",f.globalAlpha=.55,f.lineWidth=3,f.beginPath(),f.moveTo(m*.5,0),f.lineTo(m*.5,x),f.stroke(),f.globalAlpha=1,f.strokeStyle="rgba(10,45,35,.22)",f.lineWidth=2;for(let p=25;p<x;p+=18)f.beginPath(),f.moveTo(m/2,p),f.lineTo(m*.95,p+25),f.stroke(),f.beginPath(),f.moveTo(m/2,p),f.lineTo(m*.05,p+25),f.stroke()});r.wrapS=r.wrapT=fn;const o=new re({map:r,alphaTest:.38,side:bt,roughness:.88,color:16777215}),l=[],c=8;for(let f=0;f<c;f++){const m=new Be(1.35,4.8,1,6);m.translate(0,2.4,0);const x=m.attributes.position;for(let g=0;g<x.count;g++){const p=x.getY(g),M=Math.max(0,Math.min(1,p/4.8));x.setZ(g,-Math.pow(M,1.65)*2.4),x.setX(g,x.getX(g)*(1-M*.5))}m.rotateZ(-Math.PI/2),m.rotateY(f/c*Math.PI*2+f%2*.22),m.translate(.16,0,0),m.computeVertexNormals(),l.push(m)}const h=dn(l,!1),d=new En(h,o,this.palms.length),u=new xt;this.palms.forEach((f,m)=>{const x=f.x>630?.08:.07;u.position.set(f.x,x,f.z),u.rotation.set(0,f.rot,0),u.scale.setScalar(f.s),u.updateMatrix(),s.setMatrixAt(m,u.matrix),u.position.set(f.x+.55*f.s*Math.cos(f.rot),x+7.1*f.s,f.z-.55*f.s*Math.sin(f.rot)),u.rotation.set(0,f.rot,.12),u.scale.set(f.s*.95,f.s,f.s*.95),u.updateMatrix(),d.setMatrixAt(m,u.matrix)}),s.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,this.scene.add(s),this.scene.add(d)}_buildStreetLights(){const e=[];for(const d of this.edges){const u=Math.max(1,Math.floor(d.length/48));for(let f=0;f<u;f++){const m=(f+.5)/u,x=(f+d.id)%2?1:-1,g=x*($e.ROAD_HALF+1.25);e.push({x:d.x1+(d.x2-d.x1)*m-d.dz*g,z:d.z1+(d.z2-d.z1)*m+d.dx*g,rot:Math.atan2(d.dx,d.dz)+(x>0?0:Math.PI)})}}const t=new re({color:3225163,roughness:.45,metalness:.5}),n=new et(.075,.13,5.8,6);n.translate(0,2.9,0);const i=new oe(.13,.13,2);i.translate(0,5.72,1.05);const s=dn([n,i],!1),r=new En(s,t,e.length),o=new kt(.25,8,6),l=new Ke({color:16767129,toneMapped:!1}),c=new En(o,l,e.length),h=new xt;e.forEach((d,u)=>{h.position.set(d.x,.06,d.z),h.rotation.set(0,d.rot,0),h.scale.setScalar(1),h.updateMatrix(),r.setMatrixAt(u,h.matrix),h.position.set(d.x+Math.sin(d.rot)*2,5.72,d.z+Math.cos(d.rot)*2),h.rotation.set(0,0,0),h.updateMatrix(),c.setMatrixAt(u,h.matrix)}),r.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,this.scene.add(r),this.scene.add(c),this.streetLights=e}randomSidewalkPoint(e,t,n,i,s=Math.random,r=null){const o=[],l=$e.SIDEWALK_OFFSET-.15;for(const h of this.edges){if(h.bridge||r&&!r(h))continue;const d=(h.x1+h.x2)/2,u=(h.z1+h.z2)/2;if(!(Math.hypot(d-e,u-t)>i+h.length*.5+14))for(let f=0;f<13;f++){const m=.06+f*.88/12;for(const x of[-1,1]){const g=x*l,p=h.x1+(h.x2-h.x1)*m-h.dz*g,M=h.z1+(h.z2-h.z1)*m+h.dx*g,y=Math.hypot(p-e,M-t);y>=n&&y<=i&&o.push({x:p,z:M,edge:h,side:x,t:m})}}}if(!o.length)return null;const c=o[Math.floor(s()*o.length)];return{...c,dx:c.edge.dx*(s()<.5?1:-1),dz:c.edge.dz*(s()<.5?1:-1)}}update(e,t){this.skyMat.uniforms.uTime.value=e,this.waterMat.uniforms.uTime.value=e,this.foamMat.uniforms.uTime.value=e,t&&this.sky.position.copy(t.position);for(const n of this.anim)n(e);for(let n=0;n<this.signMats.length;n++){const i=this.signMats[n];if(i.base!==void 0){const s=.86+.1*Math.sin(e*2.1+i.phase)+.04*Math.sin(e*13.7+i.phase*3);i.mat.opacity=1,i.mat.color.setScalar(s)}else{const s=.92+.08*Math.sin(e*3+i.phase)+(Math.sin(e*29.2+i.phase*7)>.985?-.35:0);i.mat.opacity=s}}}}function ri(a,e,t){let n=!1,i=0,s=0,r=0;for(let o=0;o<a.length;o++){const l=a[o];if(e.x+t<l.minX||e.x-t>l.maxX||e.z+t<l.minZ||e.z-t>l.maxZ)continue;const c=Math.max(l.minX,Math.min(e.x,l.maxX)),h=Math.max(l.minZ,Math.min(e.z,l.maxZ));let d=e.x-c,u=e.z-h,f=d*d+u*u;if(f>=t*t)continue;let m=Math.sqrt(f);if(m<1e-4){const x=e.x-l.minX+t,g=l.maxX-e.x+t,p=e.z-l.minZ+t,M=l.maxZ-e.z+t,y=Math.min(x,g,p,M);y===x?(d=-1,u=0,m=0,e.x=l.minX-t):y===g?(d=1,u=0,m=0,e.x=l.maxX+t):y===p?(d=0,u=-1,m=0,e.z=l.minZ-t):(d=0,u=1,m=0,e.z=l.maxZ+t),n=!0,i=d,s=u,r=Math.max(r,y)}else{const x=d/m,g=u/m,p=t-m;e.x+=x*p,e.z+=g*p,n=!0,p>r&&(r=p,i=x,s=g)}}return n?{hit:n,nx:i,nz:s,penetration:r}:null}const _e=a=>document.getElementById(a);class am{constructor(){this.game=null,this.subQueue=[],this.subActive=null,this.subTimer=0,this.subGap=0,this.cashShown=-1,this.wantedShown=-1,this.lastPromptSig="",this.lastDistrict="",this.lastHp=-1,this.lastAr=-1,this.lastAmmo=-1,this.lastMissionSig="",this.lastEventsSig="",this.infoTimer=0,this.radarTimer=0,this.districtBannerCooldown=0,this.bannerTimer=null,this.doneTimer=null,this.damageTimer=null,this.cashBumpTimer=null,this.startBtn=_e("start-btn"),this.startBtnLabel=_e("start-btn-label"),this.continueBtn=_e("continue-btn"),this.startScreen=_e("start-screen"),this.hud=_e("hud"),this.pauseScreen=_e("pause-screen"),this.radar=_e("radar"),this.rctx=this.radar.getContext("2d"),this.cashEl=_e("cash"),this.starsEl=_e("stars"),this.el={districtEn:_e("district-en"),districtName:_e("district-name"),district:_e("district"),missionCard:_e("mission-card"),mcStep:_e("mc-step"),mcTitle:_e("mc-title"),mcEn:_e("mc-en"),mcObjective:_e("mc-objective"),mcDetail:_e("mc-detail"),mcProgress:_e("mc-progress"),mcDistance:_e("mc-distance"),eventsPanel:_e("events-panel"),phone:_e("phone-call"),phoneCaller:_e("phone-caller"),phoneSub:_e("phone-sub"),toasts:_e("toasts"),banner:_e("banner"),bannerKicker:_e("banner-kicker"),bannerTitle:_e("banner-title"),bannerSub:_e("banner-sub"),healthFill:_e("health-fill"),healthNum:_e("health-num"),armorFill:_e("armor-fill"),armorNum:_e("armor-num"),ammoNum:_e("ammo-num"),carHud:_e("car-hud"),carName:_e("car-name"),speedNum:_e("speed-num"),carHpFill:_e("car-hp-fill"),carHpLabel:_e("car-hp-label"),radioName:_e("radio-name"),eventTracker:_e("event-tracker"),prompt:_e("prompt"),promptKey:_e("prompt-key"),promptText:_e("prompt-text"),subtitle:_e("subtitle"),subSpeaker:_e("sub-speaker"),subText:_e("sub-text"),missionComplete:_e("mission-complete"),doneTitle:_e("done-title"),doneReward:_e("done-reward"),doneTime:_e("done-time"),doneProgress:_e("done-progress"),doneNext:_e("done-next"),wasted:_e("wasted-screen"),wastedSub:_e("wasted-sub"),damage:_e("damage-flash"),pauseSub:_e("pause-sub"),pauseMuteLabel:_e("pause-mute-label"),dragHint:_e("drag-hint")}}bindGame(e){this.game=e,this._buildRadarBackground()}setReady(e){this.startBtn.disabled=!1,this.startBtnLabel.textContent="进入霓虹港",e&&this.continueBtn.classList.remove("hidden")}hideStart(){this.startScreen.classList.add("leaving"),this.hud.classList.remove("hidden"),setTimeout(()=>{this.startScreen.style.display="none"},650)}showStart(e){this.startScreen.style.display="",this.startScreen.classList.remove("leaving"),this.hud.classList.add("hidden"),this.pauseScreen.classList.add("hidden"),this.el.wasted.classList.add("hidden"),this.el.missionComplete.classList.add("hidden"),e?this.continueBtn.classList.remove("hidden"):this.continueBtn.classList.add("hidden")}setPause(e,t=null){this.pauseScreen.classList.toggle("hidden",!e),e&&t&&(this.el.pauseSub.textContent=`已进行到「${t.title}」· 现金 $${t.money.toLocaleString("en-US")} · ${t.detail}`)}setMuteLabel(e){const t=this.el.pauseMuteLabel;t&&(t.textContent=e?"声音：关":"声音：开");const n=_e("title-mute-btn");n&&(n.textContent=e?"×":"♪",n.style.color=e?"var(--faint)":"var(--gold)")}setDragHint(e){this.el.dragHint.classList.toggle("hidden",!e)}phoneCall(e,t,n){this.el.phone.classList.toggle("hidden",!e),e&&(this.el.phoneCaller.textContent=t||"洛拉",this.el.phoneSub.textContent=n||"")}say(e,t,n=4){this.subQueue.push({speaker:e,text:t,duration:n})}toast(e,t="info",n=3600){const i=document.createElement("div");for(i.className=`toast ${t}`,i.textContent=e,this.el.toasts.appendChild(i);this.el.toasts.children.length>4;)this.el.toasts.firstElementChild.remove();setTimeout(()=>{i.classList.add("out"),setTimeout(()=>i.remove(),300)},n)}banner(e,t,n,i="",s=3600){clearTimeout(this.bannerTimer);const r=this.el.banner;r.className=i||"",this.el.bannerKicker.textContent=e||"",this.el.bannerTitle.textContent=t||"",this.el.bannerSub.textContent=n||"",r.offsetWidth,r.classList.add("show"),this.districtBannerCooldown=Math.max(this.districtBannerCooldown,s/1e3),this.bannerTimer=setTimeout(()=>r.classList.remove("show"),s)}missionComplete(e){clearTimeout(this.doneTimer),this.el.doneTitle.textContent=e.title,this.el.doneReward.textContent=`+$${e.reward.toLocaleString("en-US")}`;const t=String(Math.floor(e.time/60)).padStart(2,"0"),n=String(e.time%60).padStart(2,"0");this.el.doneTime.textContent=`${t}:${n}`,this.el.doneProgress.textContent=`${e.index} / ${e.total}`,this.el.doneNext.textContent=e.index<e.total?"洛拉稍后会再打来 · 自由探索或留意街头事件":"主线已完结 · 霓虹港现在任你驰骋";const i=this.el.missionComplete;i.classList.remove("hidden"),i.style.animation="none",i.offsetWidth,i.style.animation="",this.doneTimer=setTimeout(()=>i.classList.add("hidden"),7e3)}missionCompleteHide(){clearTimeout(this.doneTimer),this.el.missionComplete.classList.add("hidden")}showWasted(e,t){this.el.wasted.classList.toggle("hidden",!e),t&&(this.el.wastedSub.textContent=t)}damageFlash(){const e=this.el.damage;e.classList.add("hit"),clearTimeout(this.damageTimer),this.damageTimer=setTimeout(()=>e.classList.remove("hit"),85)}setPrompt(e,t){const n=e+"|"+t;if(n!==this.lastPromptSig){if(this.lastPromptSig=n,!e){this.el.prompt.classList.add("hidden");return}this.el.promptKey.textContent=e,this.el.promptText.textContent=t,this.el.prompt.classList.remove("hidden")}}setCrosshair(e){if(this.crosshairShown===e)return;this.crosshairShown=e;const t=document.getElementById("crosshair");t&&t.classList.toggle("hidden",!e)}resetDistrict(){this.lastDistrict="",this.districtBannerCooldown=0}setRadio(e){this.el.radioName.textContent=e}cashBump(){this.cashEl.classList.add("bump"),clearTimeout(this.cashBumpTimer),this.cashBumpTimer=setTimeout(()=>this.cashEl.classList.remove("bump"),240)}update(e){this._updateSubtitles(e),this.game&&(this.districtBannerCooldown>0&&(this.districtBannerCooldown-=e),!(this.game.state!=="playing"&&this.game.state!=="respawning")&&(this.hud.classList.contains("hidden")||this._updateHud(e)))}_updateSubtitles(e){this.subActive?(this.subTimer-=e,this.subTimer<=0&&(this.subActive=null,this.el.subtitle.classList.add("hidden"),this.hud.classList.remove("sub-on"),this.subGap=.22)):this.subGap>0?this.subGap-=e:this.subQueue.length&&(this.subActive=this.subQueue.shift(),this.el.subSpeaker.textContent=this.subActive.speaker,this.el.subText.textContent=this.subActive.text,this.el.subtitle.classList.remove("hidden"),this.hud.classList.add("sub-on"),this.subTimer=this.subActive.duration||4)}_updateHud(e){const t=this.game,n=this.el,i=t.player,s=t.vehicles.current,r=jp(i.x,i.z);if(r.en!==this.lastDistrict){const c=!this.lastDistrict;this.lastDistrict=r.en,n.districtEn.textContent=r.en,n.districtName.textContent=r.name,n.district.classList.add("switching"),setTimeout(()=>n.district.classList.remove("switching"),260),(c||this.districtBannerCooldown<=.1)&&this.banner(c?"WELCOME TO NEON HARBOR":"NOW ENTERING",r.name,`${r.en} · ${r.sub}`,"",c?3700:3200)}if(t.wantedLevel!==this.wantedShown){const c=t.wantedLevel;this.wantedShown=c,[...this.starsEl.children].forEach((h,d)=>h.classList.toggle("on",d<c)),this.starsEl.classList.toggle("hot",c>=3)}t.money!==this.cashShown&&(this.cashShown=t.money,this.cashEl.textContent=`$${Math.max(0,Math.round(t.money)).toLocaleString("en-US")}`);const o=Math.max(0,Math.round(i.health)),l=Math.max(0,Math.round(i.armor));if(o!==this.lastHp&&(this.lastHp=o,n.healthFill.style.width=`${Math.max(0,Math.min(100,o))}%`,n.healthNum.textContent=o),l!==this.lastAr&&(this.lastAr=l,n.armorFill.style.width=`${Math.max(0,Math.min(100,l))}%`,n.armorNum.textContent=l),t.ammo!==this.lastAmmo&&(this.lastAmmo=t.ammo,n.ammoNum.textContent=t.ammo),s){n.carHud.classList.remove("hidden"),n.carName.textContent=s.name,n.speedNum.textContent=String(Math.round(Math.abs(s.speed)*3.6));const c=Math.max(0,Math.min(100,Math.round(s.hp)));n.carHpFill.style.width=`${c}%`,n.carHpLabel.textContent=`车况 ${c}%`,n.carHpFill.style.background=c<30?"linear-gradient(90deg,#ff4d6d,#ffa378)":"linear-gradient(90deg,#59f0db,#ffd36c)"}else n.carHud.classList.add("hidden");if(this.infoTimer-=e,this.infoTimer<=0){this.infoTimer=.2;const c=t.missions.getHud();if(!c)this.lastMissionSig!==""&&(this.lastMissionSig="",n.missionCard.classList.add("hidden"));else{const f=JSON.stringify(c);f!==this.lastMissionSig&&(this.lastMissionSig=f,n.missionCard.classList.remove("hidden"),n.mcStep.textContent=`${String(c.step).padStart(2,"0")} / ${String(c.total).padStart(2,"0")}`,n.mcTitle.textContent=c.title,n.mcEn.textContent=c.en,n.mcObjective.textContent=c.label,n.mcDetail.textContent=c.detail,n.mcProgress.textContent=c.progress?`${c.progress.label} ${c.progress.current} / ${c.progress.total}`:c.target?`→ ${c.target.name}`:"",n.mcDistance.textContent=c.dist!=null?c.dist>=1e3?`${(c.dist/1e3).toFixed(1)} KM`:`${c.dist} M`:"")}const h=t.events.active.filter(f=>!f.done);let d="";for(const f of h){const m=this._eventFocus(f);d+=`${f.id}|${f.label}|${Math.round(Math.hypot(m.x-i.x,m.z-i.z)/10)};`}if(d!==this.lastEventsSig){this.lastEventsSig=d,n.eventsPanel.innerHTML="";for(const f of h.slice(0,3)){const m=this._eventFocus(f),x=Math.max(0,Math.round(Math.hypot(m.x-i.x,m.z-i.z))),g=document.createElement("div");g.className="event-chip",g.style.setProperty("--c","#"+f.color.toString(16).padStart(6,"0")),g.innerHTML=`<span class="e-mark"></span><span class="e-name">${f.label}</span><span class="e-tag">EVENT · ${f.en}</span><span class="e-dist">${x} m</span>`,n.eventsPanel.appendChild(g)}}const u=t.events.getCountdownInfo();if(u){n.eventTracker.classList.remove("hidden");const f=`<span>${u.label}</span><span>对手进度 ${Math.min(3,u.rival)}/3</span><b>${String(u.time).padStart(2,"0")}s</b>`;n.eventTracker.dataset.html!==f&&(n.eventTracker.dataset.html=f,n.eventTracker.innerHTML=f)}else n.eventTracker.classList.contains("hidden")||(n.eventTracker.classList.add("hidden"),n.eventTracker.dataset.html="")}this.radarTimer-=e,this.radarTimer<=0&&(this.radarTimer=1/15,this._drawRadar())}_eventFocus(e){return e.type==="purse"?e.mugger&&e.mugger.active?{x:e.mugger.x,z:e.mugger.z}:{x:e.x,z:e.z}:e.type==="race"&&e.phase==="racing"&&e.cps?.length?e.cps[Math.min(e.cpIndex,e.cps.length-1)]:{x:e.x,z:e.z}}_buildRadarBackground(){const e=this.game,t=e.city,n=this.mapBounds={xMin:-720,xMax:890,zMin:-640,zMax:650},i=this.bgScale=2.2,s=document.createElement("canvas");s.width=Math.ceil((n.xMax-n.xMin)*i),s.height=Math.ceil((n.zMax-n.zMin)*i);const r=s.getContext("2d"),o=d=>(d-n.xMin)*i,l=d=>(d-n.zMin)*i,c=(d,u,f,m,x,g=0)=>{r.fillStyle=x,g?(r.beginPath(),r.roundRect(o(d),l(u),(f-d)*i,(m-u)*i,g),r.fill()):r.fillRect(o(d),l(u),(f-d)*i,(m-u)*i)},h=r.createLinearGradient(0,0,s.width,s.height);h.addColorStop(0,"#0b2b3e"),h.addColorStop(.5,"#0d3344"),h.addColorStop(1,"#0a263a"),r.fillStyle=h,r.fillRect(0,0,s.width,s.height),r.strokeStyle="rgba(117,225,222,.055)",r.lineWidth=2;for(let d=0;d<26;d++){r.beginPath();for(let u=0;u<=s.width;u+=60){const f=d*130+30+Math.sin(u*.007+d)*22;u===0?r.moveTo(u,f):r.lineTo(u,f)}r.stroke()}for(const d of _a){if(d.id==="pier"){c(d.xMin,d.zMin,d.xMax,d.zMax,"#99745f",7);continue}r.save(),r.shadowColor="rgba(0,0,0,.45)",r.shadowBlur=18,r.shadowOffsetY=7,r.fillStyle="#ecd5bf",r.beginPath(),r.roundRect(o(d.xMin),l(d.zMin),(d.xMax-d.xMin)*i,(d.zMax-d.zMin)*i,20),r.fill(),r.restore()}c(636,-590,705,610,"#f1d3a3");for(const[d,u]of t.specialBlocks)if(u.type==="park"){const f=t._blockArea(d);f&&c(f.sx0+4,f.sz0+4,f.sx1-4,f.sz1-4,"#65947c",14)}for(const d of t.buildings){const u=d.district==="oceanBeach"?"rgba(192,126,145,.62)":d.district==="littleHavana"?"rgba(171,126,117,.58)":d.district==="downtown"?"rgba(104,96,143,.64)":d.district==="starfish"||d.district==="sunset"?"rgba(208,170,153,.62)":"rgba(139,112,137,.58)";c(d.x-d.w/2,d.z-d.d/2,d.x+d.w/2,d.z+d.d/2,u,3)}c(543,364,613,426,"rgba(77,56,116,.8)",6),c(-19.5,-92.5,19.5,-67.5,"rgba(205,152,149,.8)",5),r.lineCap="round";for(const d of[0,1])for(const u of t.edges)r.beginPath(),r.moveTo(o(u.x1),l(u.z1)),r.lineTo(o(u.x2),l(u.z2)),d===0?(r.strokeStyle=u.bridge?"rgba(241,224,203,.88)":"rgba(236,213,188,.62)",r.lineWidth=u.bridge?22*i:17.4*i):(r.strokeStyle="#51455f",r.lineWidth=15.2*i,u.bridge&&(r.lineWidth=14*i)),r.stroke();for(const d of t.edges)r.beginPath(),r.moveTo(o(d.x1),l(d.z1)),r.lineTo(o(d.x2),l(d.z2)),r.setLineDash(d.bridge?[]:[7*i,8*i]),r.strokeStyle=d.bridge?"rgba(121,239,223,.85)":"rgba(255,213,132,.36)",r.lineWidth=1.2*i,r.stroke();r.setLineDash([]);for(const d of _a)d.id!=="pier"&&(r.strokeStyle="rgba(255,244,227,.38)",r.lineWidth=2.5,r.strokeRect(o(d.xMin)+2,l(d.zMin)+2,(d.xMax-d.xMin)*i-4,(d.zMax-d.zMin)*i-4));this.radarBg=s}_drawRadar(){const e=this.game,t=e.player,n=e.vehicles.current,i=n?n.pos.x:t.x,s=n?n.pos.z:t.z,r=this.rctx,o=440,l=220,c=112,h=this.bgScale,d=this.mapBounds;r.clearRect(0,0,o,o),r.save(),r.beginPath(),r.arc(l,l,l-1,0,Math.PI*2),r.clip(),r.fillStyle="#0b2a3c",r.fillRect(0,0,o,o);const u=(i-c-d.xMin)*h,f=(s-c-d.zMin)*h,m=c*2*h;r.drawImage(this.radarBg,u,f,m,m,0,0,o,o);const x=r.createRadialGradient(l,l,l*.55,l,l,l);x.addColorStop(0,"rgba(6,10,27,0)"),x.addColorStop(1,"rgba(6,10,27,.54)"),r.fillStyle=x,r.fillRect(0,0,o,o);const g=(l-8)/c,p=(k,q)=>{let H=(k-i)*g,Q=(q-s)*g;const he=Math.hypot(H,Q);let Se=!1;return he>l-17&&(H*=(l-17)/he,Q*=(l-17)/he,Se=!0),{x:l+H,y:l+Q,clamped:Se}},M=[...e.missions.getMarkers(),...e.events.getMarkers()];for(const k of e.vehicles.police){const q=p(k.pos.x,k.pos.z);if(q.clamped)continue;const H=Math.floor(performance.now()/180)%2;r.beginPath(),r.arc(q.x,q.y,5.5,0,Math.PI*2),r.fillStyle=H?"#ff4d6e":"#4fa6ff",r.fill(),r.lineWidth=2,r.strokeStyle="rgba(8,9,25,.85)",r.stroke()}for(const k of M){const q=p(k.x,k.z),H="#"+k.color.toString(16).padStart(6,"0");if(k.kind==="enemy"){r.beginPath(),r.arc(q.x,q.y,4.2,0,Math.PI*2),r.fillStyle=H,r.fill(),r.lineWidth=1.5,r.strokeStyle="rgba(8,9,25,.8)",r.stroke();continue}const Q=k.primary?9.5:7;if(k.primary){const he=12+4*(.5+.5*Math.sin(performance.now()/220));r.beginPath(),r.arc(q.x,q.y,he,0,Math.PI*2),r.strokeStyle="rgba(255,211,108,.45)",r.lineWidth=2,r.stroke()}r.save(),r.translate(q.x,q.y),r.rotate(Math.PI/4),r.fillStyle="#fff4e6",r.fillRect(-Q-2.2,-Q-2.2,Q*2+4.4,Q*2+4.4),r.fillStyle=H,r.fillRect(-Q,-Q,Q*2,Q*2),r.fillStyle="#231125",r.fillRect(-Q+2.5,-Q+2.5,Q*.75,Q*.75),r.restore()}{const k=p(-460,222);k.clamped||(r.fillStyle="#fff4e6",r.strokeStyle="rgba(8,9,25,.85)",r.lineWidth=2,r.beginPath(),r.moveTo(k.x,k.y-7),r.lineTo(k.x+7,k.y),r.lineTo(k.x+5,k.y+6),r.lineTo(k.x-5,k.y+6),r.lineTo(k.x-7,k.y),r.closePath(),r.fill(),r.stroke())}const y=n?n.heading:t.heading,v=Math.sin(y),T=Math.cos(y),A=Math.cos(y),E=-Math.sin(y),P=l+v*16,S=l+T*16,_=l-v*8,C=l-T*8,I=_+A*8,z=C+E*8,V=_-A*8,X=C-E*8;r.beginPath(),r.moveTo(P,S),r.lineTo(I,z),r.lineTo(l-v*3,l-T*3),r.lineTo(V,X),r.closePath(),r.fillStyle="#fff5e8",r.strokeStyle="#ff4b95",r.lineWidth=3.2,r.lineJoin="round",r.shadowColor="#ff4b95",r.shadowBlur=15,r.fill(),r.stroke(),r.shadowBlur=0,r.strokeStyle="rgba(255,244,230,.3)",r.lineWidth=2;for(let k=0;k<24;k++){const q=k/24*Math.PI*2,H=l-12,Q=l-(k%6===0?21:17);r.beginPath(),r.moveTo(l+Math.cos(q)*H,l+Math.sin(q)*H),r.lineTo(l+Math.cos(q)*Q,l+Math.sin(q)*Q),r.stroke()}r.restore()}}class om{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.sfxGain=null,this.engineGain=null,this.sirenGain=null,this.noiseBuf=null,this.started=!1,this.muted=!1,this.timer=null,this.step=0,this.nextTime=0,this.station=0,this.engineOsc=null,this.sirenOsc=null,this.inCar=!1,this.stations=[{name:"NEON FM 98.6",tag:"SYNTHWAVE · 全天候热浪",bpm:102,root:45,mode:"minor",wave:"sawtooth",lead:0},{name:"WAVE 106.2",tag:"COASTAL CHILL · 海岸电波",bpm:88,root:42,mode:"major",wave:"triangle",lead:1},{name:"KRAKEN 88.1",tag:"DRIVE ROCK · 夜行电台",bpm:118,root:40,mode:"minor",wave:"square",lead:2}]}start(){if(this.started){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.82,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.2,this.musicGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.52,this.sfxGain.connect(this.master);const t=this.ctx.sampleRate*1.2;this.noiseBuf=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let i=0;i<t;i++)n[i]=Math.random()*2-1;this._initEngine(),this._initSiren(),this.started=!0,this.nextTime=this.ctx.currentTime+.1,this.timer=setInterval(()=>this._schedule(),70)}catch(e){console.warn("Audio unavailable",e)}}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.82,this.ctx.currentTime,.04)}getStation(){return this.stations[this.station]}nextStation(){return this.station=(this.station+1)%this.stations.length,this.step=0,this.nextTime=this.ctx?this.ctx.currentTime+.12:0,this.beep(660,.07,"sine",.18),this.stations[this.station]}_initEngine(){const e=this.ctx;this.engineGain=e.createGain(),this.engineGain.gain.value=0;const t=e.createBiquadFilter();t.type="lowpass",t.frequency.value=380,t.Q.value=1.2;const n=e.createOscillator();n.type="sawtooth",n.frequency.value=55;const i=e.createOscillator();i.type="square",i.frequency.value=27.5;const s=e.createGain();s.gain.value=.35,n.connect(t),i.connect(s),s.connect(t),t.connect(this.engineGain),this.engineGain.connect(this.master),n.start(),i.start(),this.engineOsc=n,this.engineOsc2=i,this.engineFilter=t}setEngine(e,t=0,n=0){if(!this.started)return;this.inCar=e;const i=this.ctx.currentTime;if(this.engineGain.gain.setTargetAtTime(e?.045+n*.035:0,i,.08),e){const s=44+t*2.25+n*16;this.engineOsc.frequency.setTargetAtTime(s,i,.06),this.engineOsc2.frequency.setTargetAtTime(s*.5,i,.06),this.engineFilter.frequency.setTargetAtTime(280+t*16+n*260,i,.08)}}_initSiren(){const e=this.ctx;this.sirenGain=e.createGain(),this.sirenGain.gain.value=0;const t=e.createBiquadFilter();t.type="bandpass",t.frequency.value=900,t.Q.value=.7;const n=e.createOscillator();n.type="triangle",n.frequency.value=650,n.connect(t),t.connect(this.sirenGain),this.sirenGain.connect(this.sfxGain),n.start(),this.sirenOsc=n}setSiren(e){if(!this.started)return;const t=this.ctx.currentTime;this.sirenGain.gain.setTargetAtTime(Math.min(.11,e),t,.2),e>.005&&this.sirenOsc.frequency.setValueAtTime(.5+Math.floor(t*1.8)%2*.5>.75?880:640,t)}updateSiren(e,t){if(!this.started)return;const n=this.ctx.currentTime;this.sirenGain.gain.setTargetAtTime(e?Math.min(.1,t):0,n,.14),e&&this.sirenOsc.frequency.setTargetAtTime(680+Math.sin(n*7.5)*210,n,.04)}_schedule(){if(!this.ctx||this.ctx.state!=="running")return;const e=this.stations[this.station],t=60/e.bpm/4;for(;this.nextTime<this.ctx.currentTime+.16;)this._playStep(this.step,this.nextTime,t,e),this.nextTime+=t,this.step=(this.step+1)%256}_midi(e){return 440*Math.pow(2,(e-69)/12)}_note(e,t,n,i,s,r,o=0,l=.008){const c=this.ctx,h=c.createOscillator();h.type=i,h.frequency.value=e;const d=c.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),t+l),d.gain.exponentialRampToValueAtTime(1e-4,t+n);let u=h;if(o){const f=c.createBiquadFilter();f.type="lowpass",f.frequency.value=o,f.Q.value=1.1,h.connect(f),u=f}u.connect(d),d.connect(r||this.musicGain),h.start(t),h.stop(t+n+.03)}_noise(e,t,n,i,s){const r=this.ctx,o=r.createBufferSource();o.buffer=this.noiseBuf;const l=r.createBiquadFilter();l.type=i?"highpass":"lowpass",l.frequency.value=i||1800;const c=r.createGain();c.gain.setValueAtTime(n,e),c.gain.exponentialRampToValueAtTime(1e-4,e+t),o.connect(l),l.connect(c),c.connect(s||this.musicGain),o.start(e,Math.random()*.6),o.stop(e+t+.02)}_playStep(e,t,n,i){const s=Math.floor(e/16)%4,r=e%16,o=i.mode==="minor"?[[0,3,7],[-4,0,3],[3,7,10],[5,8,12]]:[[0,4,7],[-3,0,4],[5,9,12],[7,11,14]],l=o[s%o.length],c=i.root+l[0]-12+0;if(r===0||r===8||i.lead===2&&r===10||r===6&&s===3){const m=this.ctx,x=m.createOscillator(),g=m.createGain();x.frequency.setValueAtTime(130,t),x.frequency.exponentialRampToValueAtTime(43,t+.12),g.gain.setValueAtTime(.5,t),g.gain.exponentialRampToValueAtTime(1e-4,t+.24),x.connect(g),g.connect(this.musicGain),x.start(t),x.stop(t+.26)}if((r===4||r===12)&&this._noise(t,.16,.17,1400),r%2===0&&this._noise(t,r%4===2?.045:.028,r%4===2?.075:.045,6500),r===14&&i.lead!==1&&this._noise(t,.05,.045,7200),(i.lead===2?[0,2,3,4,6,8,10,11,12,14]:[0,3,6,8,11,14]).includes(r)){const m=c+(r===6||r===14?7:r===11?12:0);this._note(this._midi(m),t,n*1.8,i.wave,.14,this.musicGain,420+(i.lead===2?360:0),.012)}r===0&&l.forEach((m,x)=>this._note(this._midi(i.root+m+(i.mode==="major",12)),t,n*15.5,x===0?"triangle":"sawtooth",.028,this.musicGain,760+x*160,.22));const f=[[0,2,4,7,4,2,0,2,4,8,7,4,2,4,7,2],[0,-1,4,-1,7,-1,4,-1,0,-1,9,-1,7,-1,4,-1],[12,7,4,7,12,15,12,7,12,7,4,7,10,7,4,2]][i.lead][r];if(f>=0&&(i.lead!==1||r%2===0)){const m=i.root+12+l[f%3]+(f>=9||f>=7?12:0)+(f===15?12:0);this._note(this._midi(m),t,n*(i.lead===1?3.2:1.7),i.lead===2?"square":"triangle",i.lead===1?.035:.05,this.musicGain,1700+Math.sin(e*.1)*300,.006),i.lead===1&&r%4===0&&this._note(this._midi(m+12),t+n*.5,n*2.4,"sine",.018,this.musicGain,0,.02)}s===3&&r===14&&i.lead===1&&this._note(this._midi(i.root+24),t,n*7,"sine",.03,this.musicGain,0,.03)}beep(e=660,t=.08,n="sine",i=.15,s=0){if(!this.started)return;const r=this.ctx.currentTime,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(e,r),s&&o.frequency.exponentialRampToValueAtTime(s,r+t),l.gain.setValueAtTime(i,r),l.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(l),l.connect(this.sfxGain),o.start(r),o.stop(r+t+.02)}ui(){this.beep(540,.06,"sine",.11,760)}enterCar(){this.beep(190,.12,"sawtooth",.1,110),this._noise(this.ctx.currentTime,.12,.12,0)}carjack(){if(!this.started)return;const e=this.ctx.currentTime;this._noise(e,.2,.22,450),this.beep(150,.25,"sawtooth",.14,70),setTimeout(()=>this.beep(880,.08,"square",.08,1180),90)}horn(){if(!this.started)return;const e=this.ctx.currentTime;this._note(360,e,.32,"square",.16,this.sfxGain,1300),this._note(452,e,.32,"square",.1,this.sfxGain,1300)}shoot(){if(!this.started)return;const e=this.ctx.currentTime;this._noise(e,.11,.44,700),this.beep(170,.1,"sawtooth",.24,48)}punch(){this.started&&(this._noise(this.ctx.currentTime,.09,.25,260),this.beep(100,.08,"sine",.2,50))}crash(e=1){if(!this.started)return;const t=this.ctx.currentTime;this._noise(t,.24,Math.min(.5,.2+e*.2),300),this.beep(85,.2,"sawtooth",Math.min(.28,.1+e*.1),40)}hurt(){this.started&&this.beep(180,.16,"sawtooth",.2,80)}cash(){if(!this.started)return;const e=this.ctx.currentTime;[880,1175,1480].forEach((t,n)=>this._note(t,e+n*.07,.16,"sine",.12,this.sfxGain,0,.005))}success(){if(!this.started)return;const e=this.ctx.currentTime;[392,523.25,659.25,783.99].forEach((t,n)=>this._note(t,e+n*.11,n===3?.7:.24,"triangle",.16,this.sfxGain,2200,.01))}fail(){if(!this.started)return;const e=this.ctx.currentTime;[311,277,233,185].forEach((t,n)=>this._note(t,e+n*.14,.3,"sawtooth",.1,this.sfxGain,900,.01))}phone(){if(!this.started)return;const e=this.ctx.currentTime;for(let t=0;t<2;t++)this._note(880,e+t*.4,.12,"sine",.12,this.sfxGain),this._note(1100,e+.15+t*.4,.12,"sine",.1,this.sfxGain)}whoosh(){if(!this.started)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(400,e),n.frequency.exponentialRampToValueAtTime(2200,e+.35);const i=this.ctx.createGain();i.gain.setValueAtTime(.16,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.4),t.connect(n),n.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.42)}}const Fa={sedan:{name:"BISCAYNE 4D",w:1.86,l:4.42,h:1.34,maxSpeed:32,accel:13.5,brake:27,steer:1.95,reverse:9},coupe:{name:"MARLIN GT",w:1.94,l:4.46,h:1.16,maxSpeed:39,accel:17.5,brake:30,steer:2.05,reverse:10},taxi:{name:"CHECKER CAB",w:1.88,l:4.48,h:1.42,maxSpeed:34,accel:14.5,brake:28,steer:1.95,reverse:9},van:{name:"HARBOR VAN",w:2.1,l:5.15,h:2.02,maxSpeed:26,accel:10.5,brake:23,steer:1.6,reverse:8},police:{name:"NHPD CRUISER",w:1.94,l:4.65,h:1.46,maxSpeed:38,accel:18,brake:32,steer:2.08,reverse:10},muscle:{name:"COPPERHEAD V8",w:2,l:4.74,h:1.24,maxSpeed:42,accel:19.5,brake:31,steer:1.9,reverse:10},sport:{name:"STINGRAY R",w:2.02,l:4.52,h:1.07,maxSpeed:44,accel:20.5,brake:33,steer:2.12,reverse:10}},Zo={sedan:[2860714,15785921,13193060,3955359,9204425,15115869,15855848,3752530,15499174],coupe:[15095154,3920326,16044664,5330377,15921381,2633027,15634266],taxi:[16039224],van:[15196630,6928324,13925987,5073285,15389338],police:[15921644],muscle:[12465735,1975349,15566651,3494573,15787204],sport:[15747962,2806991,16239189,7361759,15986405,1909814]},lm=new Ke({color:592664,transparent:!0,opacity:.42,depthWrite:!1}),cm=new re({color:16777215,vertexColors:!0,roughness:.3,metalness:.45}),hm=new re({color:16777215,vertexColors:!0,roughness:.34,metalness:.5}),dm=new Ke({color:16777215,vertexColors:!0,toneMapped:!1}),fm=new re({color:16777215,vertexColors:!0,roughness:.58,metalness:.4}),um=new oe(.4,.16,.26),Rr=new Map,pm=new Gn(1,18);function Hs(a,e){const t=new Ge(e),n=a.attributes.position.count,i=new Float32Array(n*3);for(let s=0;s<n;s++)i[s*3]=t.r,i[s*3+1]=t.g,i[s*3+2]=t.b;return a.setAttribute("color",new qt(i,3)),a}function Pt(a,e,t,n,i,s,r,o){const l=new oe(t,n,i);l.translate(s,r,o),Hs(l,e),a.push(l)}function mm(a,e){const t=`${a}|${e}`;if(Rr.has(t))return Rr.get(t);const n=Fa[a],i=[],s=[],r=[],o=[],l=Math.max(.34,n.h-.86),c=n.l*(a==="van"?.64:a==="sport"?.46:.47),h=new oe(n.w*.82,l,c,1,1,1),d=h.attributes.position;for(let M=0;M<d.count;M++)d.getY(M)>0&&(d.setX(M,d.getX(M)*(a==="van"?.94:.76)),d.setZ(M,d.getZ(M)*(a==="van"?.9:.66)+c*(a==="van"?.02:.04)));if(h.computeVertexNormals(),h.translate(0,.86+l/2,-n.l*(a==="van"?.13:.045)),Hs(h,1518402),s.push(h),Pt(i,e,n.w,.5,n.l*.97,0,.63,0),Pt(i,e,n.w*(a==="van"?.9:.62),.07,c*(a==="van"?.86:.68),0,.86+l+.035,-n.l*.045+c*.04),Pt(s,1711404,n.w*.92,.12,n.l*.8,0,.39,0),Pt(s,11778759,n.w*.95,.18,.2,0,.47,n.l*.485),Pt(s,11778759,n.w*.95,.18,.2,0,.47,-n.l*.485),Pt(s,1119522,n.w*.32,.18,.07,0,.69,n.l*.49),a==="police"){Pt(s,1843763,n.w*.9,.11,n.l*.534,0,.67,0);for(const M of[-1,1])Pt(i,15987176,.04,.32,1.45,M*(n.w/2+.015),.67,.1);Pt(s,1843763,.94,.07,.3,0,.86+l+.1,-n.l*.04)}if(a==="taxi"){for(const M of[-1,1])for(let y=0;y<6;y++)Pt(i,y%2?1776939:16052713,.025,.2,.3,M*(n.w/2+.018),.68,-1+y*.4);Pt(r,16768888,.62,.2,.26,0,.86+l+.17,-n.l*.02)}(a==="sport"||a==="muscle"||a==="coupe")&&(Pt(i,a==="sport"?2369598:16773340,n.w*.235,.028,n.l*.92,0,.892,0),Pt(s,1776939,n.w*.88,.07,.34,0,1.018,-n.l*.43));for(const M of[-1,1])Pt(r,16773829,n.w*.29,.13,.07,M*n.w*.31,.72,n.l*.488),Pt(r,16725336,n.w*.29,.13,.07,M*n.w*.31,.74,-n.l*.489);const u=new et(.36,.36,.26,12);u.rotateZ(Math.PI/2),Hs(u,1119005);const f=new et(.2,.2,.27,10);f.rotateZ(Math.PI/2),Hs(f,11121862);const m=dn([u,f],!1),x=n.l*.302,g=n.w/2-.07;for(const[M,y]of[[-1,1],[1,1],[-1,-1],[1,-1]]){const v=m.clone();v.translate(M*g,.37,y*x),o.push(v)}const p={paint:dn(i,!1),dark:dn(s,!1),lights:dn(r,!1),wheels:dn(o,!1),cabinH:l};return Rr.set(t,p),p}function gm(a,e,t=!1){const n=Fa[a],i=mm(a,e),s=new wt,r=new wt;s.add(r),r.add(new B(i.paint,cm)),r.add(new B(i.dark,hm)),r.add(new B(i.lights,dm)),r.add(new B(i.wheels,fm));const o=new B(pm,lm);o.rotation.x=-Math.PI/2,o.position.y=.025,o.scale.set(n.w*.68,n.l*.58,1),s.add(o);let l=null;if(a==="police"){l=[new Ke({color:16721997,toneMapped:!1}),new Ke({color:2985215,toneMapped:!1})];for(let c=0;c<2;c++){const h=new B(um,l[c]);h.position.set((c===0?-1:1)*.27,.86+i.cabinH+.17,-n.l*.04),r.add(h)}}return{group:s,body:r,wheels:[],steer:[],tailMat:null,sirenMats:l,type:a,color:e}}class xm{constructor(e){this.game=e,this.scene=e.scene,this.city=e.city,this.vehicles=[],this.traffic=[],this.police=[],this.parked=[],this.current=null,this.targetTraffic=28,this.rnd=Na(12648430),this.nextId=1,this._lastCrashSound=0,this.hornCooldown=0,this.startArea={x:-440,z:240}}init(){this.spawn({type:"muscle",color:12729166,x:-451,z:220.5,heading:Math.PI/2,ai:"parked",driver:!1}),this.spawn({type:"sport",color:2806991,x:614,z:362,heading:Math.PI*.5,ai:"parked",driver:!1}),this.spawn({type:"coupe",color:16044664,x:211,z:-60,heading:2.2,ai:"parked",driver:!1}),this.spawn({type:"van",color:6928324,x:226,z:388,heading:-Math.PI*.5,ai:"parked",driver:!1}),this.spawnParked(26),this.fillTraffic(34,20,170,!0)}spawn(e){const t=e.type||"sedan",n=Fa[t],i=e.color!==void 0?e.color:Zo[t][Math.floor(this.rnd()*Zo[t].length)],s=gm(t,i,t==="police");this.scene.add(s.group);const r={id:this.nextId++,type:t,cfg:n,color:i,mesh:s.group,body:s.body,wheels:s.wheels,steerGroups:s.steer,tailMat:s.tailMat,sirenMats:s.sirenMats,pos:new U(e.x||0,.03,e.z||0),heading:e.heading||0,vel:new U,speed:0,ai:e.ai||"parked",driver:!!e.driver,edge:e.edge||null,dir:e.dir||1,along:e.along||0,turn:null,speedTarget:e.speedTarget||0,baseSpeed:0,wheelSpin:0,steerVis:0,steerInput:0,throttleInput:0,accelVisual:0,hp:e.hp||100,lastHit:0,siren:!!e.siren,sirenPhase:0,stuck:0,isPolice:t==="police",parked:e.ai==="parked",color:i,hornTimer:2+this.rnd()*6,driverSpawned:!1,goal:null,knockTime:0,swapCooldown:0,name:n.name,lightsOn:!0};if(r.edge){const o=this.city.lanePoint(r.edge,r.dir,r.along);r.pos.set(o.x,.03,o.z),r.heading=Math.atan2(o.dx,o.dz)}return this._syncMesh(r,0),this.vehicles.push(r),r.ai==="traffic"&&(this.traffic.push(r),r.baseSpeed=9.5+this.rnd()*5.2,r.speedTarget=r.baseSpeed,r.speed=r.baseSpeed*.7),r.ai==="parked"&&this.parked.push(r),r.ai==="police"&&(this.police.push(r),r.siren=!0),r}remove(e){this.scene.remove(e.mesh);const t=this.vehicles.indexOf(e);t>=0&&this.vehicles.splice(t,1);for(const n of[this.traffic,this.parked,this.police]){const i=n.indexOf(e);i>=0&&n.splice(i,1)}}spawnParked(e){const n=this.city.edges.filter(s=>!s.bridge).slice().sort(()=>this.rnd()-.5);let i=0;for(const s of n){if(i>=e)break;const r=(s.x1+s.x2)/2,o=(s.z1+s.z2)/2;if(Math.hypot(r+458,o-263)<45||Math.hypot(r-578,o-350)<38)continue;const l=.2+this.rnd()*.6,c=this.rnd()<.5?1:-1,h=s.length*l,d=c*$e.PARK_OFFSET,u=s.x1+s.dx*h-s.dz*d,f=s.z1+s.dz*h+s.dx*d;if(h<14||s.length-h<14)continue;let m=!1;for(const p of this.vehicles)if(Math.hypot(p.pos.x-u,p.pos.z-f)<7){m=!0;break}if(m)continue;const x=this.rnd()<.1?"taxi":this.rnd()<.12?"van":this.rnd()<.4?"coupe":"sedan",g=Math.atan2(s.dx*(c>0?1:-1),s.dz*(c>0?1:-1));this.spawn({type:x,x:u,z:f,heading:g,ai:"parked",driver:!1}),i++}}fillTraffic(e=this.targetTraffic,t=75,n=190,i=!1){let s=0;for(;this.traffic.length<e&&s++<220;)this._spawnTrafficOne(t,n,i)}_spawnTrafficOne(e,t,n){const i=this.game.getTrafficFocus(),s=this.city.edges[Math.floor(this.rnd()*this.city.edges.length)];if(!s)return!1;const r=this.rnd()<.5?1:-1,o=s.length*(.12+this.rnd()*.76),l=this.city.lanePoint(s,r,o),c=Math.hypot(l.x-i.x,l.z-i.z);if(c<e||c>t)return!1;for(const f of this.vehicles)if(Math.hypot(f.pos.x-l.x,f.pos.z-l.z)<9)return!1;const h=this.rnd(),d=h<.1?"taxi":h<.2?"van":h<.42?"coupe":h<.5?"muscle":"sedan",u=this.spawn({type:d,x:l.x,z:l.z,edge:s,dir:r,along:o,ai:"traffic",driver:!0});return u.baseSpeed=(d==="van"?8.2:10.5)+this.rnd()*4.2,u.speedTarget=u.baseSpeed,u.speed=u.baseSpeed*(n?.75:.9),u.goal=null,!0}nearestEnterable(e,t,n=3.1){let i=null,s=n*n;for(const r of this.vehicles){if(r===this.current||r.ai==="police"&&!1)continue;const o=e-r.pos.x,l=t-r.pos.z,c=Math.sin(r.heading),h=Math.cos(r.heading),d=o*c+l*h,u=o*h-l*c,f=Math.max(-r.cfg.l*.36,Math.min(r.cfg.l*.36,d)),m=(d-f)*(d-f)+u*u;m<s&&(s=m,i=r)}return i}tryEnter(e){if(!e)return{entered:!1};this.current&&this.releaseCurrent();const t=e.ai==="traffic"||e.ai==="police"||e.driver&&e.ai!=="parked"&&e.ai!=="wreck",n=e.ai==="traffic"||e.ai==="police";for(const i of[this.traffic,this.parked,this.police]){const s=i.indexOf(e);s>=0&&i.splice(s,1)}return e.turn&&(e.turn=null),e.ai="player",e.driver=!0,e.parked=!1,e.hp=Math.max(e.hp,60),this.current=e,{entered:!0,carjack:n,occupied:t}}releaseCurrent(){const e=this.current;return e?(e.ai="parked",e.driver=!1,e.vel.set(0,0,0),e.speed=0,e.throttleInput=0,e.steerInput=0,e.steerVis=0,e.siren=!1,e.parked=!0,e.edge=null,e.turn=null,this.parked.includes(e)||this.parked.push(e),this.current=null,e):null}releasePolice(){for(const e of this.police.slice()){e.ai="traffic",e.isPolice=!1,e.siren=!1,e.driver=!0,e.turn=null;const t=this.city.nearestEdgePoint(e.pos.x,e.pos.z);e.edge=t.edge,e.along=t.t*t.edge.length,e.dir=Math.cos(e.heading-Math.atan2(t.dx,t.dz))>0?1:-1;const n=e.edge,i=this.city.lanePoint(n,1,e.along),s=this.city.lanePoint(n,-1,e.along);e.dir=Math.hypot(e.pos.x-i.x,e.pos.z-i.z)<Math.hypot(e.pos.x-s.x,e.pos.z-s.z)?1:-1,e.pos.set(...(()=>{const r=this.city.lanePoint(e.edge,e.dir,e.along);return[r.x,.03,r.z]})()),e.baseSpeed=10.5,e.speedTarget=e.baseSpeed,e.speed=8,e.stuck=0,this.traffic.push(e)}this.police.length=0}spawnPolice(e){const t=this.game.getPlayerPos(),n=Math.min(4,Math.max(1,e===1?1:e===2||e===3?2:e===4?3:4));for(;this.police.length<n;){let i=!1;for(let s=0;s<110&&!i;s++){const r=this.city.edges[Math.floor(this.rnd()*this.city.edges.length)],o=this.rnd()<.5?1:-1,l=r.length*(.15+this.rnd()*.7),c=this.city.lanePoint(r,o,l),h=Math.hypot(c.x-t.x,c.z-t.z),d=s<55?80:42,u=s<55?178:290;if(h<d||h>u||this.vehicles.some(m=>Math.hypot(m.pos.x-c.x,m.pos.z-c.z)<7))continue;const f=this.spawn({type:"police",color:15921644,x:c.x,z:c.z,edge:r,dir:o,along:l,ai:"police",driver:!0,siren:!0});f.heading=Math.atan2(c.dx,c.dz),f.speed=11,f.speedTarget=26,f.stuck=0,i=!0}if(!i)break}}drive(e,t,n){const i=e.cfg,s=n.throttle||0,r=n.brake||0,o=n.steer||0,l=!!n.handbrake;let c=Math.sin(e.heading),h=Math.cos(e.heading),d=-h,u=c,f=e.vel.x*c+e.vel.z*h,m=e.vel.x*d+e.vel.z*u;if(s>0){const y=f<i.maxSpeed?1-Math.max(0,f/i.maxSpeed)*.62:0;f+=s*i.accel*y*t}if(r>0&&(f>.7?f-=r*i.brake*t:f>-i.reverse&&(f-=r*i.accel*.72*t)),l){const y=15*t;f-=Math.sign(f)*Math.min(Math.abs(f),y)}const x=s>0?.22:.82;f*=Math.exp(-x*t),s===0&&r===0&&Math.abs(f)<.18&&(f=0),f=Math.max(-i.reverse,Math.min(i.maxSpeed,f));const g=Math.min(1,Math.abs(f)/5.5),p=i.steer*(1-.42*Math.min(1,Math.abs(f)/i.maxSpeed));Math.abs(f)>.15&&(e.heading+=o*p*g*Math.sign(f)*t*(l?1.28:1)),m*=Math.exp(-(l?1.45:8.8)*t),c=Math.sin(e.heading),h=Math.cos(e.heading),d=-h,u=c,e.vel.x=c*f+d*m,e.vel.z=h*f+u*m,e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,e.speed=f,e.steerInput=o,e.throttleInput=s,e.brakeInput=r,e.accelVisual=s*i.accel*.012,e.wheelSpin+=f/.36*t,e.steerVis=Dt(e.steerVis,o*.42,1-Math.exp(-10*t))}collideVehicle(e,t,n=!1){let i=0;const s=Math.sin(e.heading),r=Math.cos(e.heading);for(const o of[1.15,-1.15]){const l={x:e.pos.x+s*o,z:e.pos.z+r*o},c=l.x,h=l.z;if(ri(this.city.colliders,l,.96)){const u=l.x-c,f=l.z-h;e.pos.x+=u,e.pos.z+=f;const m=Math.hypot(u,f);if(m>1e-4){const x=u/m,g=f/m,p=e.vel.x*x+e.vel.z*g;p<0&&(e.vel.x-=x*p*1.18,e.vel.z-=g*p*1.18,i=Math.max(i,-p),e.vel.x*=.93,e.vel.z*=.93)}}}if(i>2.2){e.hp-=Math.floor(i*.8);const o=performance.now();o-this._lastCrashSound>280&&(this._lastCrashSound=o,this.game.audio.crash(Math.min(2,i/8))),n&&this.game.onPlayerCarCrash(e,i)}return e.speed=e.vel.x*s+e.vel.z*r,i}aiDrive(e,t,n,i={}){const s=n.x-e.pos.x,r=n.z-e.pos.z,o=Math.hypot(s,r);let c=(Math.atan2(s,r)-e.heading+Math.PI)%(Math.PI*2)-Math.PI;c<-Math.PI&&(c+=Math.PI*2);const h=i.maxSpeed||29,d={throttle:0,brake:0,steer:Math.max(-1,Math.min(1,c*1.85)),handbrake:!1};if(o>10?(Math.abs(c)<1.1?d.throttle=1:d.throttle=.45,Math.abs(c)>1.9&&(d.throttle=.2)):o>5&&(d.throttle=.32),Math.abs(c)>2.25&&(d.throttle=0,d.brake=1,d.steer=c>0?1:-1),e.speed>h&&(d.throttle=0),this.drive(e,t,d),this.collideVehicle(e,t,!1),Math.abs(e.speed)<1.3&&d.throttle>.3?e.stuck+=t:e.stuck=Math.max(0,e.stuck-t*.6),e.stuck>2.2&&e.stuck>4.2){const u=this.city.nearestEdgePoint(this.game.getPlayerPos().x+(Math.random()-.5)*90,this.game.getPlayerPos().z+(Math.random()-.5)*90);if(u&&Math.hypot(u.x-this.game.getPlayerPos().x,u.z-this.game.getPlayerPos().z)>35){const f=this.city.lanePoint(u.edge,1,u.t*u.edge.length);e.pos.set(f.x,.03,f.z),e.heading=Math.atan2(f.dx,f.dz),e.vel.set(0,0,0),e.stuck=0}}}_chooseNext(e){const t=e.edge,n=e.dir>0?t.b:t.a,i=this.city.nodeOf(n),s=t.dx*e.dir,r=t.dz*e.dir,o=[];for(const m of this.city.adj.get(n)){const x=m.a===n?1:-1,g=m.dx*x,p=m.dz*x,M=g*s+p*r;if(M<-.85)continue;let y=M>.7?3.2:1.35;m.bridge&&(y*=.82),o.push({e2:m,dir2:x,dot:M,weight:y,dx:g,dz:p})}if(!o.length)return null;const l=o.reduce((m,x)=>m+x.weight,0);let c=this.rnd()*l,h=o[0];for(const m of o)if(c-=m.weight,c<=0){h=m;break}const d={x:e.pos.x,z:e.pos.z},u={x:i.x,z:i.z},f=this.city.lanePoint(h.e2,h.dir2,0);return{edge:h.e2,dir:h.dir2,p0:d,p1:u,p2:f,t:0,dur:.85+(h.dot<.7?.35:0)+Math.min(.4,t.length/95)}}_updateTraffic(e,t){if(!e.edge)return;let n=e.baseSpeed;const i=Math.sin(e.heading),s=Math.cos(e.heading);e.turn&&(n=Math.min(n,5.4));const r=(d,u,f)=>{const m=d-e.pos.x,x=u-e.pos.z,g=m*i+x*s,p=Math.abs(m*s-x*i);g>.5&&g<15&&p<f&&(n=Math.min(n,Math.max(0,(g-4)*1.55)),g<5.5&&(e.hornTimer-=t))};for(const d of this.vehicles){if(d===e)continue;Math.hypot(d.pos.x-e.pos.x,d.pos.z-e.pos.z)<18&&r(d.pos.x,d.pos.z,2.25+(d.cfg.w-1.9)*.5)}const o=this.game.peds;if(o&&o.peds)for(const d of o.peds){if(!d.active)continue;Math.hypot(d.x-e.pos.x,d.z-e.pos.z)<10&&r(d.x,d.z,1.7)}const l=this.game.getPlayerPos();l&&!this.current&&Math.hypot(l.x-e.pos.x,l.z-e.pos.z)<13&&r(l.x,l.z,1.55),e.speedTarget=n;const c=e.speed<n?e.type==="van"?4.5:6.5:17;if(e.speed+=Math.max(-c*t,Math.min(c*t,n-e.speed)),e.speed<0&&(e.speed=0),e.hornTimer<0?(e.hornTimer=3+this.rnd()*6,e.speed<1&&this.hornCooldown<=0&&Math.hypot(e.pos.x-l.x,e.pos.z-l.z)<17&&(this.game.audio.horn(),this.hornCooldown=2.2)):e.hornTimer-=t,e.turn){const d=e.turn;d.t+=Math.max(.22,e.speed)*t/Math.max(5,Math.hypot(d.p2.x-d.p0.x,d.p2.z-d.p0.z)*1.25);const u=Math.min(1,d.t),f=1-u,m=f*f*d.p0.x+2*f*u*d.p1.x+u*u*d.p2.x,x=f*f*d.p0.z+2*f*u*d.p1.z+u*u*d.p2.z,g=2*f*(d.p1.x-d.p0.x)+2*u*(d.p2.x-d.p1.x),p=2*f*(d.p1.z-d.p0.z)+2*u*(d.p2.z-d.p1.z);e.pos.set(m,.03,x),Math.abs(g)+Math.abs(p)>.001&&(e.heading=Dt(e.heading,Math.atan2(g,p),1-Math.exp(-11*t))),e.wheelSpin+=e.speed/.36*t,d.t>=1&&(e.edge=d.edge,e.dir=d.dir,e.along=0,e.turn=null),e.steerVis=Dt(e.steerVis,0,1-Math.exp(-5*t));return}if(e.along+=e.speed*t,e.along>=e.edge.length-.05){e.along=e.edge.length;const d=this.city.lanePoint(e.edge,e.dir,e.along);e.pos.set(d.x,.03,d.z);const u=this._chooseNext(e);u?(u.p0={x:e.pos.x,z:e.pos.z},e.turn=u):(e.dir*=-1,e.along=0);return}const h=this.city.lanePoint(e.edge,e.dir,e.along);e.pos.set(h.x,.03,h.z),e.heading=Dt(e.heading,Math.atan2(h.dx,h.dz),1-Math.exp(-10*t)),e.wheelSpin+=e.speed/.36*t,e.steerVis=Dt(e.steerVis,e.turn?.25:0,1-Math.exp(-4*t))}_syncMesh(e,t){e.mesh.position.copy(e.pos),e.mesh.rotation.y=e.heading;const n=-e.steerInput*Math.min(1,Math.abs(e.speed)/26)*.055,i=-e.accelVisual*.08+(e.brakeInput||0)*Math.min(1,Math.abs(e.speed)/25)*.045;e.body.rotation.z=Dt(e.body.rotation.z,n,1-Math.exp(-7*(t||.016))),e.body.rotation.x=Dt(e.body.rotation.x,i,1-Math.exp(-7*(t||.016))),e.body.position.y=Math.sin(performance.now()*.012+e.id)*.006*Math.min(1,Math.abs(e.speed)/12);for(const s of e.wheels)s.rotation.x=e.wheelSpin;for(const s of e.steerGroups)s.rotation.y=e.steerVis;if(e.tailMat&&e.tailMat.color.setHex(e.brakeInput>0?16747131:13971277),e.sirenMats)if(e.siren){const s=Math.floor(performance.now()*.006+e.id)%2;e.sirenMats[0].color.setHex(s===0?16721997:3869209),e.sirenMats[1].color.setHex(s===1?2985215:662331)}else e.sirenMats[0].color.setHex(3869209),e.sirenMats[1].color.setHex(662331)}update(e,t,n,i){this.hornCooldown=Math.max(0,this.hornCooldown-e);const s=this.game.getTrafficFocus();if(this.current){const r=this.current,o=i?n:null;o&&this.drive(r,e,o),this.collideVehicle(r,e,!0),this._vehicleContacts(r,e,!0),An(r.pos.x,r.pos.z)||this.game.onVehicleWater(r),this.speedKmh=Math.abs(r.speed)*3.6,this._syncMesh(r,e)}else this.speedKmh=0;for(const r of this.traffic.slice()){if(r.ai!=="traffic")continue;if(r.swapCooldown>0&&(r.swapCooldown-=e),this._updateTraffic(r,e),Math.hypot(r.pos.x-s.x,r.pos.z-s.z)>255){this.remove(r);continue}}for(const r of this.vehicles.slice())r.ai==="knocked"&&(r.knockTime-=e,this.drive(r,e,{throttle:0,brake:r.knockTime<.5?.6:0,steer:0,handbrake:!1}),this.collideVehicle(r,e,!1),(r.knockTime<=0||Math.hypot(r.vel.x,r.vel.z)<.5)&&(r.ai="wreck",r.vel.set(0,0,0),r.knockTime=0)),(r.ai==="wreck"||r.ai==="parked")&&(r.steerInput=0,r.steerVis=0,r.brakeInput=0,r.throttleInput=0);this.game.getPlayerPos();for(const r of this.police.slice()){if(r.ai!=="police")continue;const o=this.game.getPoliceTargetFor(r);this.aiDrive(r,e,o,{maxSpeed:25+Math.min(7,this.game.wantedLevel*1.4)}),this._vehicleContacts(r,e,!1)}for(const r of this.vehicles)r!==this.current&&(r.brakeInput===void 0&&(r.brakeInput=0),r.ai!=="police"&&r.ai!=="player"&&r.ai!=="rival"&&(r.accelVisual*=Math.exp(-4*e)),this._syncMesh(r,e),!An(r.pos.x,r.pos.z)&&r.ai!=="parked"&&this._recoverVehicle(r));this.traffic.length<this.targetTraffic&&this.fillTraffic(Math.min(this.targetTraffic,this.traffic.length+2),85,195),this.current&&this._playerVsStaticVehicles(this.current,e),this.game.wantedLevel===0&&this.police.length}_recoverVehicle(e){const t=this.city.nearestEdgePoint(e.pos.x,e.pos.z),n=t.edge,i=this.city.lanePoint(n,1,t.t*n.length),s=this.city.lanePoint(n,-1,t.t*n.length),r=Math.hypot(e.pos.x-i.x,e.pos.z-i.z)<Math.hypot(e.pos.x-s.x,e.pos.z-s.z)?1:-1,o=this.city.lanePoint(n,r,t.t*n.length);e.pos.set(o.x,.03,o.z),e.heading=Math.atan2(o.dx,o.dz),e.vel.set(0,0,0),e.speed=0,e.steerVis=0,e.ai==="police"?(e.speed=6,e.stuck=0):e.ai==="traffic"?(e.edge=n,e.dir=r,e.along=t.t*n.length,e.turn=null):e.ai==="player"&&(e.pos.set(t.x,.03,t.z),this.game.onVehicleWater(e,!0))}_vehicleContacts(e,t,n){const i=Math.sin(e.heading),s=Math.cos(e.heading);for(const r of this.vehicles){if(r===e)continue;const o=r.pos.x-e.pos.x,l=r.pos.z-e.pos.z,c=Math.hypot(o,l),h=1.75+(e.cfg.l+r.cfg.l)*.105+(r.type==="van"?.35:0);if(c>h||c<.001)continue;const d=Math.sin(r.heading),u=Math.cos(r.heading),f=Math.abs(o*i+l*s),m=Math.abs(o*s-l*i),x=Math.abs(o*d+l*u),g=Math.abs(o*u-l*d);if(!(f<(e.cfg.l+r.cfg.l)*.47&&m<2||x<(e.cfg.l+r.cfg.l)*.47&&g<2)&&c>2.4)continue;const M=o/c,y=l/c,v=(e.vel.x-(r.ai==="parked"||r.ai==="wreck"?0:r.vel.x))*M+(e.vel.z-(r.ai==="parked"||r.ai==="wreck"?0:r.vel.z))*y;if(v<=.3)continue;const T=Math.min(1.8,(h-c)*.5+.03);if(r.ai==="parked"||r.ai==="wreck"?(e.pos.x-=M*Math.min(2.2,(h-c)*.9+.04),e.pos.z-=y*Math.min(2.2,(h-c)*.9+.04)):(e.pos.x-=M*T,e.pos.z-=y*T,r.pos.x+=M*T,r.pos.z+=y*T),r.ai==="traffic"){r.ai="knocked",r.knockTime=2.3,r.turn&&(r.turn=null);const A=this.traffic.indexOf(r);A>=0&&this.traffic.splice(A,1),r.vel.set(-M*jo(v)-y*(Math.random()-.5)*3,0,-y*jo(v)+M*(Math.random()-.5)*3),(n||r.driver)&&(r.driver=!1,this.game.peds.spawnCarJackVictim(r)),n&&this.game.onPlayerHitVehicle(r,v)}else if(r.ai!=="parked"&&r.ai!=="wreck"){const E=r.vel.x,P=r.vel.z;r.vel.x=E*.5+M*v*.55*.45,r.vel.z=P*.5+y*v*.55*.45}if(e.vel.x-=M*v*.72,e.vel.z-=y*v*.72,n&&v>3){e.hp-=v*.55;const A=performance.now();A-this._lastCrashSound>260&&(this._lastCrashSound=A,this.game.audio.crash(Math.min(2,v/8))),this.game.onPlayerCarCrash(e,v)}}}_playerVsStaticVehicles(e,t){for(const n of this.vehicles){if(n===e||!(n.ai==="parked"||n.ai==="wreck"))continue;const i=e.pos.x-n.pos.x,s=e.pos.z-n.pos.z;if(Math.abs(i)>6||Math.abs(s)>6)continue;const r=Math.hypot(i,s);if(r>3.3||r<.001)continue;const o=Math.sin(n.heading),l=Math.cos(n.heading),c=i*o+s*l,h=i*l-s*o,d=(e.cfg.l+n.cfg.l)*.48,u=2.05;if(Math.abs(c)<d&&Math.abs(h)<u){const f=d-Math.abs(c),m=u-Math.abs(h);if(m<f){const x=Math.sign(h)||1;e.pos.x+=x*l*m,e.pos.z-=x*o*m;const g=e.vel.x*(x*l)+e.vel.z*(-x*o);g<0&&(e.vel.x-=x*l*g*1.15,e.vel.z+=x*o*g*1.15)}else{const x=Math.sign(c)||1;e.pos.x+=x*o*f,e.pos.z+=x*l*f;const g=e.vel.x*(x*o)+e.vel.z*(x*l);g<0&&(e.vel.x-=x*o*g*1.15,e.vel.z-=x*l*g*1.15)}}}}repairPlayerCar(){this.current&&(this.current.hp=100,this.current.vel.set(0,0,0),this.current.speed=0)}getPlayerSpeed(){return this.current?Math.abs(this.current.speed):0}}function jo(a,e,t){return Math.min(9,Math.max(2,a*.62))}const Zi=132,Jn=9.15,Ds=[15845028,14527361,12814946,10315591,7555382,16176312,15120533],_m=[2103580,3876899,6571827,12884569,14202739,9064244,4930910,12105924,14902177,4278939],Mm=[16739227,3590338,15982520,16043620,10386136,15896405,7518178,16052452,13323103,8312237,2304062,16752059,6122703,15522962,16550493],vm=[2702173,3491430,14075307,15327703,3879746,6058631,12946037,2895685,8228e3,15787738];function cn(a,e=Math.random){return a[Math.floor(e()*a.length)]}function ym(a){for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;return a}const Jo=new tt,Us=new tt,Qo=new tt,el=new Vn,zs=new Vn,Ai=new U,Ri=new U,Ci=new Qt,Sm=new Ge,ji=new tt().makeScale(0,0,0);class wm{constructor(e){this.game=e,this.scene=e.scene,this.city=e.city,this.rnd=Na(3203340678),this.peds=[],this.targetCiv=76,this.spawnTimer=0,this.tracers=[],this.losColliders=this.city.colliders.filter(t=>t.kind==="building"),this._makeInstances(),this._makeTracers()}_makeInstances(){const e=()=>new re({color:16777215,roughness:.8,metalness:.02}),t=(h,d=Zi)=>{const u=new En(h,e(),d);u.instanceMatrix.setUsage(Ka),u.frustumCulled=!1,u.matrixAutoUpdate=!1;for(let f=0;f<d;f++)u.setMatrixAt(f,ji);return u.instanceMatrix.needsUpdate=!0,this.scene.add(u),u},n=new kn(.215,.34,4,8),i=new kt(.155,10,8),s=new kt(.166,10,6,0,Math.PI*2,0,Math.PI*.56),r=new kn(.073,.4,3,6);r.translate(0,-.27,0);const o=new kn(.094,.5,3,6);o.translate(0,-.35,0),this.inst={torso:t(n),head:t(i),hair:t(s),armL:t(r),armR:t(r),legL:t(o),legR:t(o)};const l=new Gn(.34,10);l.rotateX(-Math.PI/2);const c=new En(l,new Ke({color:460821,transparent:!0,opacity:.3,depthWrite:!1}),Zi);c.instanceMatrix.setUsage(Ka),c.frustumCulled=!1,c.matrixAutoUpdate=!1;for(let h=0;h<Zi;h++)c.setMatrixAt(h,ji);c.instanceMatrix.needsUpdate=!0,this.scene.add(c),this.shadowMesh=c;for(let h=0;h<Zi;h++)this.peds.push({idx:h,active:!1,x:0,z:0,heading:0,speed:0,phase:this.rnd()*6.28,scale:1,build:1,colors:{skin:16777215,hair:1118481,shirt:16777215,pants:1118481},style:"civ",role:"civ",state:"walk",edge:null,dir:1,side:1,along:0,turn:null,idleTimer:0,fleeTimer:0,fleeAngle:0,threat:{x:0,z:0},fleeThreat:"player",hp:40,maxHp:40,timer:0,shootTimer:1+this.rnd(),deadTimer:0,downTilt:0,age:0,lifetime:0,hasGun:!1,title:"路人",runSpeed:4.2,walkSpeed:1.2,strafe:0,strafeTimer:0,lastCarHit:-10,contactCooldown:0,hitFlash:0,isMugger:!1,isEnemy:!1,bounty:0,reserved:!1})}_makeTracers(){const e=new oe(.035,.035,1);for(let t=0;t<18;t++){const n=new B(e,new Ke({color:16770466,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));n.visible=!1,n.frustumCulled=!1,this.scene.add(n),this.tracers.push({mesh:n,life:0})}}tracer(e,t,n=16770466){const i=this.tracers.find(c=>c.life<=0)||this.tracers[0],s=new U(e.x,e.y??1.25,e.z),o=new U(t.x,t.y??1.15,t.z).clone().sub(s),l=o.length();l<.01||(i.mesh.position.copy(s).addScaledVector(o,.5),i.mesh.quaternion.setFromUnitVectors(new U(0,0,1),o.normalize()),i.mesh.scale.set(1,1,l),i.mesh.material.color.setHex(n),i.mesh.material.opacity=.9,i.mesh.visible=!0,i.life=.065)}_randomColors(e="civ"){const t=this.rnd;if(e==="cop")return{skin:cn(Ds,t),hair:1845574,shirt:2308447,pants:1582141};if(e==="thug")return{skin:cn(Ds,t),hair:cn([1579037,2499113,8134447,3291244],t),shirt:cn([1974832,3022899,2501437,4203828],t),pants:cn([1513760,2367792,2435639],t)};if(e==="mugger")return{skin:cn(Ds,t),hair:1513246,shirt:2434618,pants:1645607};const n=cn(Mm,t),i=cn(vm,t);return{skin:cn(Ds,t),hair:cn(_m,t),shirt:n,pants:i}}_initPartColors(e){const t=e.colors,n=(i,s)=>{i.setColorAt(e.idx,Sm.setHex(s))};n(this.inst.torso,t.shirt),n(this.inst.head,t.skin),n(this.inst.hair,t.hair),n(this.inst.armL,t.shirt),n(this.inst.armR,t.shirt),n(this.inst.legL,t.pants),n(this.inst.legR,t.pants);for(const i of Object.keys(this.inst))this.inst[i].instanceColor.needsUpdate=!0}_alloc(){for(const e of this.peds)if(!e.active)return e;return null}_hide(e){for(const t in this.inst)this.inst[t].setMatrixAt(e.idx,ji);this.shadowMesh.setMatrixAt(e.idx,ji);for(const t in this.inst)this.inst[t].instanceMatrix.needsUpdate=!0;this.shadowMesh.instanceMatrix.needsUpdate=!0}deactivate(e){e.active&&(e.active=!1,e.edge=null,e.turn=null,e.reserved=!1,e.isMugger=!1,this._hide(e))}spawnAt(e){const t=this._alloc();if(!t)return null;const n=this.rnd;return t.active=!0,t.age=0,t.title=e.title||"路人",t.style=e.style||"civ",t.role=e.role||t.style,t.colors=e.colors||this._randomColors(t.style==="cop"?"cop":t.style==="thug"?"thug":t.style==="mugger"?"mugger":"civ"),t.scale=e.scale||.92+n()*.13,t.build=.9+n()*.25,t.x=e.x,t.z=e.z,t.heading=e.heading??n()*Math.PI*2,t.speed=0,t.phase=n()*6.28,t.edge=e.edge||null,t.dir=e.dir||1,t.side=e.side||1,t.along=e.along||0,t.turn=null,t.state=e.state||"walk",t.idleTimer=e.idleTimer||0,t.fleeTimer=0,t.fleeAngle=t.heading,t.fleeThreat="player",t.threat={x:e.threatX??0,z:e.threatZ??0},t.hp=e.hp??(t.style==="thug"?58:t.style==="cop"?72:38),t.maxHp=t.hp,t.hasGun=e.hasGun??(t.style==="thug"||t.style==="cop"),t.isEnemy=t.style==="thug"||t.style==="cop",t.walkSpeed=e.walkSpeed||.95+n()*.52,t.runSpeed=e.runSpeed||3.8+n()*.65,t.timer=e.timer||0,t.shootTimer=.8+n()*1,t.deadTimer=0,t.downTilt=0,t.lifetime=e.lifetime||0,t.strafe=0,t.strafeTimer=0,t.lastCarHit=-10,t.isMugger=!!e.isMugger,t.bounty=e.bounty||0,t.reserved=!!e.reserved,t.dead=!1,t.killedByPlayer=!1,t.hitFlash=0,t.knockAngle=e.knockAngle||t.heading,t.speed=t.state==="walk"?t.walkSpeed:t.state==="flee"?t.runSpeed:0,this._initPartColors(t),t}spawnCivNear(e,t,n=18,i=98,s={}){for(let r=0;r<4;r++){const o=this.city.randomSidewalkPoint(e,t,n,i,this.rnd,g=>!g.bridge);if(!o)continue;const l=this.rnd()<.5?1:-1,c=o.side*l,h=l>0?o.t*o.edge.length:(1-o.t)*o.edge.length,d=o.x,u=o.z;let f=!1;for(const g of this.peds)if(g.active&&Math.hypot(g.x-d,g.z-u)<2.2){f=!0;break}if(f)continue;const m=!s.noIdle&&this.rnd()<.12,x=this.city.lanePoint(o.edge,l,h,c*Jn);return this.spawnAt({x:x.x,z:x.z,edge:o.edge,dir:l,side:c,along:h,heading:Math.atan2(x.dx,x.dz),state:m?"idle":"walk",idleTimer:m?2+this.rnd()*5:0,...s})}return null}spawnCarJackVictim(e){const t=e.pos.x>this.game.getPlayerPos().x?1:-1;Math.cos(e.heading),-Math.sin(e.heading);const n=-Math.cos(e.heading),i=Math.sin(e.heading),s=e.pos.x+n*t*(e.cfg.w/2+.85),r=e.pos.z+i*t*(e.cfg.w/2+.85),o=this.spawnAt({x:s,z:r,heading:Math.atan2(-n*t,-i*t),state:"flee",style:"civ",role:"civ",lifetime:10,title:"被抢车主"});return o&&(o.fleeTimer=5.5+this.rnd()*2.5,o.fleeAngle=Math.atan2(s-e.pos.x,r-e.pos.z),o.speed=o.runSpeed,o.fleeThreat="player"),o}spawnEnemy(e,t,n={}){const i=n.style||"thug",s=this.spawnAt({x:e,z:t,state:"combat",style:i,role:i,hasGun:n.hasGun??!0,hp:n.hp??(i==="cop"?74:58),title:n.title||(i==="cop"?"巡警":"帮派打手"),bounty:n.bounty??0,...n});return s&&(ri(this.city.colliders,s,.38),s.shootTimer=1+this.rnd()*.8,s.heading=Math.atan2((n.faceX??this.game.player.x)-s.x,(n.faceZ??this.game.player.z)-s.z)),s}spawnMugger(e,t,n={}){const i=this.spawnAt({x:e,z:t,state:"flee",style:"mugger",role:"civ",isMugger:!0,hp:44,title:"抢包贼",...n});return i&&(i.fleeThreat="player",i.speed=i.runSpeed+.3,i.fleeAngle=i.heading,i.fleeTimer=16,i.color=16734885),i}countAmbientCivs(){let e=0;for(const t of this.peds)t.active&&t.style==="civ"&&!t.isMugger&&!t.role.includes("event")&&e++;return e}aliveEnemies(e=null){return this.peds.filter(t=>t.active&&t.isEnemy&&t.state!=="dead"&&t.hp>0&&(!e||t.style===e))}allActive(){return this.peds.filter(e=>e.active)}nearest(e,t,n,i=999){let s=null,r=i*i;for(const o of this.peds){if(!o.active||o.state==="dead"||!n(o))continue;const l=(o.x-e)**2+(o.z-t)**2;l<r&&(r=l,s=o)}return s}raycast(e,t,n,i=48,s=.985){let r=null,o=i;t=t,n=n;for(const l of this.peds){if(!l.active||l.state==="dead")continue;const c=l.x-e.x,h=l.z-e.z,d=c*t+h*n;if(d<.8||d>o)continue;const u=Math.abs(c*n-h*t),f=.46+d*.018;if(u<f){if(this._blocked(e.x,e.z,l.x,l.z))continue;r=l,o=d}}return r?{ped:r,dist:o}:null}hitCone(e,t,n,i=2.4){const s=[];for(const r of this.peds){if(!r.active||r.state==="dead")continue;const o=r.x-e.x,l=r.z-e.z,c=Math.hypot(o,l);if(c>i)continue;(c<.01?1:(o*t+l*n)/c)>.15&&s.push(r)}return s}_blocked(e,t,n,i){const s=n-e,r=i-t;if(s*s+r*r<.001)return!1;for(const l of this.losColliders){let c=0,h=1;if(Math.abs(s)<1e-7){if(e<l.minX||e>l.maxX)continue}else{let d=(l.minX-e)/s,u=(l.maxX-e)/s;if(d>u&&([d,u]=[u,d]),c=Math.max(c,d),h=Math.min(h,u),c>h)continue}if(Math.abs(r)<1e-7){if(t<l.minZ||t>l.maxZ)continue}else{let d=(l.minZ-t)/r,u=(l.maxZ-t)/r;if(d>u&&([d,u]=[u,d]),c=Math.max(c,d),h=Math.min(h,u),c>h)continue}if(c<=h)return!0}return!1}hasLineOfSight(e,t){return!this._blocked(e.x,e.z,t.x,t.z)}damagePed(e,t,n={}){if(!e||!e.active||e.state==="dead")return!1;e.hp-=t,e.hitFlash=.25;const i=n.byPlayer!==!1;return e.hp<=0?(e.hp=0,e.state="dead",e.dead=!0,e.deadTimer=9,e.speed=0,e.knockAngle=n.angle??e.heading,e.killedByPlayer=i,this.game.onPedKilled&&this.game.onPedKilled(e,n),!0):(e.isEnemy?(e.aggro||(e.aggro=!0),e.shootTimer=Math.min(e.shootTimer,.5)):(e.state="flee",e.fleeTimer=5+Math.random()*3,e.fleeAngle=n.angle??e.heading,e.speed=e.runSpeed,e.fleeThreat="player"),!1)}knockDown(e,t,n,i=1,s=!0){!e||!e.active||e.state==="dead"||(e.hp-=Math.max(12,i*9),e.knockAngle=Math.atan2(e.x-t,e.z-n),e.downTilt=0,e.hp<=0?(e.hp=0,e.state="dead",e.dead=!0,e.deadTimer=9,e.speed=0,e.killedByPlayer=s,this.game.onPedKilled&&this.game.onPedKilled(e,{byPlayer:s,byCar:!0,angle:e.knockAngle})):(e.state="down",e.timer=2.3+Math.random(),e.fleeAngle=e.knockAngle,e.speed=0))}panic(e,t,n=18,i="player"){for(const s of this.peds)if(!(!s.active||s.state==="dead"||s.state==="down"||s.isEnemy||s.isMugger||Math.hypot(s.x-e,s.z-t)>n)){if(s.state==="flee"){s.fleeTimer=Math.max(s.fleeTimer,3.5+this.rnd()*2);continue}s.state="flee",s.fleeTimer=4.5+this.rnd()*3,s.fleeAngle=Math.atan2(s.x-e,s.z-t)+(this.rnd()-.5)*.8,s.speed=s.runSpeed,s.fleeThreat=i}}intimidateCone(e,t,n,i=14){for(const s of this.peds){if(!s.active||s.state==="dead"||s.state==="down"||s.isEnemy||s.isMugger||s.state==="flee")continue;const r=s.x-e.x,o=s.z-e.z,l=Math.hypot(r,o);l>i||l<.01||(r*t+o*n)/l>.45&&(s.state="flee",s.fleeTimer=3+this.rnd()*2,s.fleeAngle=Math.atan2(r,o)+(this.rnd()-.5)*.9,s.speed=s.runSpeed,s.fleeThreat="player")}}checkVehicleHits(e,t){const n=Math.sin(e.heading),i=Math.cos(e.heading),s=Math.abs(e.speed);if(!(s<2.2))for(const r of this.peds){if(!r.active||r.state==="dead"||performance.now()/1e3-r.lastCarHit<1.2)continue;const o=r.x-e.pos.x,l=r.z-e.pos.z,c=o*n+l*i,h=Math.abs(o*i-l*n);Math.abs(c)<e.cfg.l*.5+.35&&h<e.cfg.w*.5+.33&&(r.lastCarHit=performance.now()/1e3,this.knockDown(r,e.pos.x-n*2,e.pos.z-i*2,s*.16,!0),t&&t(r,s))}}_chooseNextEdge(e,t,n,i){const s=[];for(const l of this.city.adj.get(e)){if(l.bridge)continue;const c=l.a===e?1:-1,h=l.dx*c,d=l.dz*c,u=h*n+d*i;u<-.85||s.push({e2:l,dir2:c,dot:u,weight:u>.7?2.6:1.25})}if(!s.length){const l=t.a===e?1:-1;return{e2:t,dir2:l}}const r=s.reduce((l,c)=>l+c.weight,0);let o=this.rnd()*r;for(const l of s)if(o-=l.weight,o<=0)return l;return s[0]}_resumeSidewalk(e){const t=this.city.nearestEdgePoint(e.x,e.z,r=>!r.bridge);if(!t){this.deactivate(e);return}let n=null,i=1/0;for(const r of[1,-1])for(const o of[1,-1]){const l=o*Jn;let c=t.t;const h=r>0?c*t.edge.length:(1-c)*t.edge.length,d=this.city.lanePoint(t.edge,r,h,l),u=(d.x-e.x)**2+(d.z-e.z)**2;u<i&&(i=u,n={dir:r,side:o,along:h,x:d.x,z:d.z,edge:t.edge})}e.edge=n.edge,e.dir=n.dir,e.side=n.side,e.along=n.along,e.x=n.x,e.z=n.z,e.turn=null,e.state="walk",e.speed=e.walkSpeed,e.idleTimer=0;const s=this.city.lanePoint(e.edge,e.dir,e.along,e.side*Jn);e.heading=Math.atan2(s.dx*e.dir,s.dz*e.dir)}_moveSidewalk(e,t){if(e.state==="idle"){e.idleTimer-=t,e.idleTimer<=0&&(e.state="walk",e.speed=e.walkSpeed);return}const n=e.edge;if(!n){this._resumeSidewalk(e);return}const i=e.side*Jn;if(e.turn){const o=e.turn,l=Math.min(1,o.t),c=1-l;e.x=c*c*o.p0.x+2*c*l*o.p1.x+l*l*o.p2.x,e.z=c*c*o.p0.z+2*c*l*o.p1.z+l*l*o.p2.z;const h=2*c*(o.p1.x-o.p0.x)+2*l*(o.p2.x-o.p1.x),d=2*c*(o.p1.z-o.p0.z)+2*l*(o.p2.z-o.p1.z);Math.abs(h)+Math.abs(d)>.001&&(e.heading=Dt(e.heading,Math.atan2(h,d),1-Math.exp(-9*t))),e.phase+=t*e.speed*2.4,o.t+=e.speed*t/Math.max(.5,o.speedDist),o.t>=1&&(e.edge=o.edge,e.dir=o.dir2,e.along=o.dir2>0?0:o.edge.length,e.turn=null);return}if(e.along+=e.dir*e.speed*t,e.dir>0&&e.along>=n.length||e.dir<0&&e.along<=0){const o=e.dir>0?n.b:n.a,l=this.city.nodeOf(o),c=n.dx*e.dir,h=n.dz*e.dir,d=this._chooseNextEdge(o,n,c,h),u=d.e2,f=d.dir2,m=-h,x=c,g=-u.dz*f,p=u.dx*f,M={x:e.x,z:e.z},y={x:l.x+(m+g)*i,z:l.z+(x+p)*i},v=this.city.lanePoint(u,f,f>0?0:u.length,i),T={x:v.x,z:v.z},A=Math.hypot(y.x-M.x,y.z-M.z)+Math.hypot(T.x-y.x,T.z-y.z)+.01;e.turn={edge:u,dir2:f,p0:M,p1:y,p2:T,t:0,speedDist:A};return}const r=this.city.lanePoint(n,e.dir,e.along,i);e.x=r.x,e.z=r.z,e.heading=Dt(e.heading,Math.atan2(r.dx*e.dir,r.dz*e.dir),1-Math.exp(-8*t)),e.phase+=t*e.speed*2.4}update(e,t,n){const i=this.game.getTrafficFocus(),s=n.pos||{x:n.x,z:n.z};if(this.spawnTimer-=e,this.spawnTimer<=0){this.spawnTimer=.18;let r=0,o=0;for(const l of this.peds)l.active&&(o++,l.style==="civ"&&!l.isMugger&&!l.reserved&&r++);if(r<this.targetCiv&&o<Zi-12){const l=Math.min(5,this.targetCiv-r);for(let c=0;c<l;c++)this.spawnCivNear(i.x,i.z,16,96)}for(const l of this.peds)!l.active||l.style!=="civ"||l.isMugger||l.reserved||l.state==="flee"||l.state==="combat"||l.state==="down"||l.state==="dead"||l.age>4&&Math.hypot(l.x-i.x,l.z-i.z)>150&&this.deactivate(l)}for(const r of this.peds)if(r.active){if(r.age+=e,r.hitFlash>0&&(r.hitFlash-=e),r.state==="walk"||r.state==="idle")(!r.edge||r.turn===null&&r.edge===null)&&this._attachToNearest(r),this._moveSidewalk(r,e),r.state==="idle"&&r.idleTimer<=0&&(r.state="walk",r.speed=r.walkSpeed);else if(r.state==="flee"){if(r.fleeTimer-=e,r.lifetime>0&&(r.lifetime-=e,r.lifetime<=0)){this.deactivate(r);continue}const o=r.fleeThreat==="player"?{x:s.x,z:s.z}:r.threat,l=r.x-o.x,c=r.z-o.z;let h=Math.atan2(l,c)+Math.sin(t*.8+r.phase)*.3;r.fleeAngle+=ym(h-r.fleeAngle)*(1-Math.exp(-2.7*e));for(let f=0;f<5;f++){const m=r.x+Math.sin(r.fleeAngle)*1.25,x=r.z+Math.cos(r.fleeAngle)*1.25,g={x:m,z:x};if(!(ri(this.city.colliders,g,.36)||!An(m,x)))break;r.fleeAngle+=(r.idx%2?1:-1)*.72}const d=r.speed||r.runSpeed;r.x+=Math.sin(r.fleeAngle)*d*e,r.z+=Math.cos(r.fleeAngle)*d*e;const u={x:r.x,z:r.z};if(ri(this.city.colliders,u,.34)&&(r.x=u.x,r.z=u.z),An(r.x,r.z)||(r.x-=Math.sin(r.fleeAngle)*d*e,r.z-=Math.cos(r.fleeAngle)*d*e,r.fleeAngle+=1.2),r.heading=Dt(r.heading,r.fleeAngle,1-Math.exp(-9*e)),r.phase+=e*d*2.35,r.fleeTimer<=0&&!r.isMugger){if(r.role==="event"){this.deactivate(r);continue}this._resumeSidewalk(r)}}else if(r.state==="combat")this._updateCombat(r,e,t,s,n);else if(r.state==="down")r.timer-=e,r.downTilt=Math.min(1,r.downTilt+e*4.2),r.speed=0,r.timer<=0&&(r.hp<=0?(r.state="dead",r.dead=!0,r.deadTimer=9):r.isEnemy?r.state="combat":(r.state="flee",r.fleeTimer=4+this.rnd()*2,r.speed=r.runSpeed,r.fleeAngle=r.heading,r.fleeThreat="player"));else if(r.state==="dead"&&(r.deadTimer-=e,r.downTilt=Math.min(1,r.downTilt+e*4.5),r.deadTimer<=0)){this.deactivate(r);continue}}for(const r of this.tracers)r.life>0&&(r.life-=e,r.mesh.material.opacity=Math.max(0,r.life/.065)*.9,r.life<=0&&(r.mesh.visible=!1));this._syncInstances(t)}_attachToNearest(e){const t=this.city.nearestEdgePoint(e.x,e.z,r=>!r.bridge);if(!t){this.deactivate(e);return}const n=t.edge;let i=null,s=1/0;for(const r of[1,-1])for(const o of[1,-1]){const l=r>0?t.t*n.length:(1-t.t)*n.length,c=this.city.lanePoint(n,r,l,o*Jn),h=(c.x-e.x)**2+(c.z-e.z)**2;h<s&&(s=h,i={dir:r,side:o,along:l})}e.edge=n,e.dir=i.dir,e.side=i.side,e.along=i.along,e.turn=null,e.x=this.city.lanePoint(n,e.dir,e.along,e.side*Jn).x,e.z=this.city.lanePoint(n,e.dir,e.along,e.side*Jn).z}_updateCombat(e,t,n,i,s){const r=i.x-e.x,o=i.z-e.z,l=Math.hypot(r,o)||1;if(e.style==="cop"&&this.game.wantedLevel===0){e.state="flee",e.fleeTimer=3,e.fleeAngle=Math.atan2(-r,-o),e.speed=e.runSpeed,e.fleeThreat="player",e.isEnemy=!1,e.role="civ",e.style="civ",e.colors=this._randomColors("civ"),this._initPartColors(e);return}const c=Math.atan2(r,o);e.heading=Dt(e.heading,c,1-Math.exp(-9*t)),e.aggro;const h=e.style==="cop"?12:13;if(l>h)if(e.strafeTimer>0){e.strafeTimer-=t;const f=c+Math.PI/2*(e.strafe||1);e.x+=Math.sin(f)*2.6*t,e.z+=Math.cos(f)*2.6*t}else e.x+=Math.sin(c)*e.runSpeed*.82*t,e.z+=Math.cos(c)*e.runSpeed*.82*t;else l<6&&e.style!=="cop"&&(e.x-=Math.sin(c)*1.5*t,e.z-=Math.cos(c)*1.5*t);const d={x:e.x,z:e.z};if(ri(this.city.colliders,d,.36)?(e.x=d.x,e.z=d.z,e.stuckTimer=(e.stuckTimer||0)+t,e.stuckTimer>.25&&(e.strafe=e.strafe?-e.strafe:this.rnd()<.5?1:-1,e.strafeTimer=1+this.rnd()*.8,e.stuckTimer=0)):e.stuckTimer=Math.max(0,(e.stuckTimer||0)-t),An(e.x,e.z)||(e.x=i.x+Math.sin(c)*-0,e.x-=Math.sin(c)*2,e.z-=Math.cos(c)*2),e.phase+=t*(e.strafeTimer>0?7.5:5.8),e.speed=3.2,e.hasGun&&s.alive&&(e.shootTimer-=t,e.shootTimer<=0&&(e.shootTimer=(e.style==="cop"?1.18:1.05)+this.rnd()*.65,l<30&&this.hasLineOfSight(e,i)))){const f={x:e.x,y:1.32,z:e.z},m=this.game.getPlayerAimPoint();this.game.audio.shoot(),this.game.player.alertTimer=1.4;let x=l<9?.62:l<17?.46:l<25?.3:.17;const g=this.game.vehicles.current;if(g&&Math.abs(g.speed)>12&&(x*=.6),this.rnd()<x){const p=e.style==="cop"?6+this.rnd()*4:7+this.rnd()*5;this.game.damagePlayer(p,e),this.tracer(f,{x:i.x+(this.rnd()-.5)*.5,y:m.y,z:i.z+(this.rnd()-.5)*.5},16747389)}else{const p=i.x+(this.rnd()-.5)*3.2,M=i.z+(this.rnd()-.5)*3.2;this.tracer(f,{x:p,y:1,z:M},16760953),this.game.onEnemyMiss(e)}(e.style==="thug"||e.style==="cop")&&this.game.onGunfire(e.x,e.z)}e.style==="thug"&&l>80?e.farTimer=(e.farTimer||0)+t:e.farTimer=0,(e.farTimer||0)>12&&!e.reserved&&this.deactivate(e)}_syncInstances(e){const t=this.inst;for(const n of this.peds){if(!n.active)continue;const i=n.scale,s=n.state==="dead"||n.state==="down",r=s?n.state==="dead"?Math.max(.92,n.downTilt):n.downTilt:0,o=n.state==="flee"||n.state==="combat",l=n.state==="walk",c=l?.56:0,h=Math.sin(n.phase)*c,d=l?Math.abs(Math.sin(n.phase))*.022:n.state==="idle"?Math.sin(e*1.6+n.idx)*.008:0,u=o?Math.sin(n.phase)*.82:0;Ci.set(-r*Math.PI*.5,n.heading,0,"YXZ"),el.setFromEuler(Ci),Ai.set(n.x,s?.1+.22*r:.07+(o?Math.abs(Math.sin(n.phase))*.045:0),n.z),Ri.set(i,i,i),Jo.compose(Ai,el,Ri);const f=(M,y,v,T,A,E,P,S=1,_=1,C=1)=>{Ci.set(A,E,P,"XYZ"),zs.setFromEuler(Ci),Ai.set(y,v,T),Ri.set(S,_,C),Us.compose(Ai,zs,Ri),Qo.multiplyMatrices(Jo,Us),M.setMatrixAt(n.idx,Qo)},m=o?.13:n.state==="sneak"?.2:.02;f(t.torso,0,1.06+d-0,0,m,0,0,n.build,1,.95),f(t.head,0,1.59+d,o?.035:.01,o?-.08:0,0,0,1,1,.95);const x=n.style==="cop"?.86:1;f(t.hair,0,1.625+d,o?.02:-.005,-.06,0,0,x,x*.88,x*.98);const g=s?.1:l?h:u,p=s?-.1:l?-h:-u;if(f(t.legL,-.112*n.build,.79,0,g,0,.045,1,1,1),f(t.legR,.112*n.build,.79,0,p,0,-.045,1,1,1),s)f(t.armL,-.29*n.build,1.34,0,.15,0,.55),f(t.armR,.29*n.build,1.34,0,.15,0,-.55);else if(n.state==="combat"&&n.hasGun)f(t.armL,-.27*n.build,1.36,.02,-1.32,.02,-.12),f(t.armR,.27*n.build,1.37,.05,-1.42,-.02,.12);else if(o)f(t.armL,-.295*n.build,1.35,0,-u*1.05,0,.09),f(t.armR,.295*n.build,1.35,0,u*1.05,0,-.09);else{const M=l?h*.7:0;f(t.armL,-.295*n.build,1.35,0,-M+(n.state==="idle"?Math.sin(e*1.5+n.idx)*.03:0),0,.075),f(t.armR,.295*n.build,1.35,0,M,0,-.075)}n.state==="dead"||n.state==="down"?this.shadowMesh.setMatrixAt(n.idx,ji):(Ci.set(0,0,0,"XYZ"),zs.setFromEuler(Ci),Ai.set(n.x,.084,n.z),Ri.set(i*1.05,1,i*1.05),Us.compose(Ai,zs,Ri),this.shadowMesh.setMatrixAt(n.idx,Us))}for(const n in t)t[n].instanceMatrix.needsUpdate=!0;this.shadowMesh.instanceMatrix.needsUpdate=!0}}const Pi={motel:{x:-39.4,z:-360,r:6.4,name:"落日岛 · 老码头"},port:{x:-532,z:-220,r:6,name:"港务区 · 7 号仓库"},mansion:{x:0,z:-56.5,r:5.8,name:"海星岛 · 米拉马尔别墅"},club:{x:578,z:356,r:7.2,name:"海洋海滩 · AFTERGLOW"},ledger:{x:578,z:345,r:4.2,name:"AFTERGLOW 门口 · 账本"},safehouse:{x:-460,z:224,r:6.2,name:"小哈瓦那 · CASA RICO"}},zn=[{id:"first_gear",title:"初来乍到",en:"FIRST GEAR",caller:"洛拉",reward:350,briefing:["洛拉：里科，欢迎回港。三年不见，你的品味还是这么……复古。","洛拉：先给自己弄辆车。别挑，停着的也好，把司机拽下来也好。","洛拉：然后来落日岛的老码头接我。别让我等太久，亲爱的表弟。"],steps:[{type:"enterCar",label:"先弄辆车",detail:"靠近任何一辆车按 F 上车。对有人驾驶的车按 F，可以直接抢车。"},{type:"reach",target:Pi.motel,label:"开车去落日岛 · 老码头",detail:"沿桥一路向北。洛拉在落日岛西侧河岸等你。",onEnter:a=>a.say("洛拉","车不错，就是品味差了点。来落日岛老码头，别让我等太久。",4.2)}],onComplete:a=>{a.say("洛拉","我就知道你还记得怎么开车。拿着，三百五，算见面礼。",4),a.say("洛拉","晚点打给你。港口有只箱子，我得找个人帮我拿回来。",4)}},{id:"hot_cargo",title:"热货",en:"HOT CARGO",caller:"洛拉",reward:700,briefing:["洛拉：港务区 7 号仓库外有只没有名字的箱子，里面是我的退休金。","洛拉：去把它拿来，送到海星岛米拉马尔别墅。动作快点，警察也盯上它了。"],steps:[{type:"reach",target:Pi.port,label:"去港务区 · 7 号仓库取货",detail:"箱子在港务区西南角的仓库空地。开车或步行都可以。"},{type:"reach",target:Pi.mansion,label:"把货送到海星岛 · 米拉马尔别墅",detail:"穿过桥，把车开进别墅大门。警察随时可能追来。",onEnter:a=>{a.say("洛拉","有人拉响了警报！别停车，直接去海星岛米拉马尔别墅！",4.3),a.addWanted(2,"货物失窃警报")}}],onComplete:a=>{a.say("洛拉","干净利落。七百块，拿去犒劳一下自己。",3.8),a.say("洛拉","不过卡洛斯那个混蛋……他在 Afterglow 吞了我一大笔钱。",4.4)}},{id:"last_call",title:"霓虹清算",en:"LAST CALL",caller:"洛拉",reward:1500,briefing:["洛拉：Afterglow 的老板卡洛斯吞了我的钱，还想装作不认识我。","洛拉：带上你的枪，去海洋海滩的 Afterglow。让他知道，霓虹港的账，不能赖。"],steps:[{type:"reach",target:Pi.club,label:"去海洋海滩的 AFTERGLOW 夜店",detail:"夜店在 535 号大道与 320 号街的街角。卡洛斯的看门狗都在正门口。",onEnter:a=>a.say("洛拉","到了。门口那几条看门狗就是卡洛斯的胆子——先拔掉他们。",4.1)},{type:"combat",label:"击倒 AFTERGLOW 的打手",detail:"四名打手守在正门广场。左键开火，注意利用车辆和距离。",onEnter:(a,e)=>e._startClubFight()},{type:"reach",target:Pi.ledger,label:"拿走卡洛斯的账本",detail:"账本掉在了夜店正门左侧的地上。",onEnter:a=>a.say("洛拉","干得漂亮。把账本捡起来——我要让卡洛斯连本带利吐出来。",4)},{type:"reach",target:Pi.safehouse,label:"把账本带回 CASA RICO",detail:"回小哈瓦那的 CASA RICO。洛拉在家等你。",onEnter:a=>a.say("洛拉","带着账本回 Casa Rico。今晚之后，整个霓虹港都会知道你的名字。",4.4)}],onComplete:a=>{a.say("洛拉","一千五，一分不少。从现在起，霓虹港的霓虹灯有你一半。",4.3),a.say("洛拉","主线到此为止——剩下的，是你和这座城市的事了。",4.3),a.ui.banner("主线完成","霓虹港 · 自由漫游已解锁","gold")}}];class bm{constructor(e){this.game=e,this.index=0,this.active=null,this.offering=!1,this.offerDelay=3.2,this.storyDone=!1,this.ringTimer=0,this.markers=[]}resetForNewGame(){this.index=0,this.active=null,this.offering=!1,this.offerDelay=4,this.storyDone=!1,this.game.ui.phoneCall(!1)}startFromSave(e){this.index=Math.min(zn.length,Math.max(0,e?.missionIndex||0)),this.storyDone=this.index>=zn.length,this.active=null,this.offering=!1,this.offerDelay=this.storyDone?0:4,this.game.ui.phoneCall(!1)}get def(){return this.active?.def||zn[this.index]}update(e){const t=this.game;if(this.storyDone||!t.player.alive)return;if(!this.active){this.offering?(this.ringTimer-=e,this.ringTimer<=0&&(this.ringTimer=5.5,t.audio.phone())):(this.offerDelay-=e,this.offerDelay<=0&&(this.offering=!0,this.ringTimer=0,t.ui.phoneCall(!0,this.def.caller,`${this.def.title} · ${this.def.en}`)));return}const n=this.active,i=n.def,s=i.steps[n.step];if(!s)return;let r=!1;const o=t.getPlayerPos();if(s.type==="enterCar")r=!!t.vehicles.current;else if(s.type==="reach"){const l=s.target;r=Math.hypot(o.x-l.x,o.z-l.z)<=l.r}else s.type==="combat"&&(r=n.thugs.length>0&&n.thugs.every(l=>!l.active||l.state==="dead"||l.hp<=0),r&&t.audio.success());r&&this._advance()}acceptOffer(){if(!this.offering||this.active||this.storyDone)return!1;const e=this.game;this.offering=!1,e.ui.phoneCall(!1);const t=zn[this.index];this.active={def:t,step:0,thugs:[],startedAt:performance.now()/1e3,damageTaken:0},e.audio.ui();for(const n of t.briefing){const i=n.indexOf("：");e.say(i>=0?n.slice(0,i):t.caller,i>=0?n.slice(i+1):n,4.2)}return e.ui.toast(`新任务 · ${t.title}`,"mission"),this._enterStep(),!0}_enterStep(){const e=this.active;if(!e)return;const t=e.def.steps[e.step];t&&(this.game.audio.beep(620,.08,"sine",.1,820),t.onEnter&&t.onEnter(this.game,this),this.game.ui.hudDirty=!0)}_advance(){this.game;const e=this.active;if(e){if(e.step++,e.step>=e.def.steps.length){this._complete();return}this._enterStep()}}_complete(){const e=this.game,t=this.active,n=t.def,i=Math.max(0,Math.round(performance.now()/1e3-t.startedAt));t.thugs.forEach(s=>{s&&s.active&&(s.reserved=!1)}),this.active=null,this.index=Math.min(zn.length,this.index+1),this.storyDone=this.index>=zn.length,this.offerDelay=4.2,e.giveMoney(n.reward,!0),e.addAmmo(24),e.restorePlayer(35,30),e.stats.missionsDone++,e.audio.success(),e.ui.missionComplete({title:n.title,en:n.en,reward:n.reward,time:i,index:this.index,total:zn.length}),n.onComplete&&n.onComplete(e),e.saveGame()}fail(e){const t=this.game,n=this.active;n&&(n.thugs.forEach(i=>{i&&i.active&&i.isEnemy&&i.reserved&&t.peds.deactivate(i)}),this.active=null,this.offering=!1,this.offerDelay=4.5,this.ringTimer=0,t.ui.toast(`任务失败 · ${e} —— 稍后按 T 重新接听洛拉的电话`,"bad"),t.ui.missionCompleteHide?.(),t.saveGame())}onPlayerRespawn(){if(this.active){this.fail("你被击倒了");return}this.storyDone||(this.offerDelay=Math.min(this.offerDelay,3),this.offering=!1,this.game.ui.phoneCall(!1))}_startClubFight(){const e=this.game,t=this.active;if(!t||t.thugs.length)return;const n=[[-13,-8],[13,-8],[1,-16],[17,2],[-8,5]],i=[];for(const[s,r]of n.slice(0,4)){const o=e.peds.spawnEnemy(578+s,355+r,{style:"thug",reserved:!0,hp:58,hasGun:!0});o&&i.push(o)}t.thugs=i,e.audio.phone(),e.ui.toast("Afterglow 的打手冲了出来！左键开火","bad")}getHud(){if(!this.active)return null;const e=this.active,t=e.def.steps[e.step],n=this.game.getPlayerPos();let i=null,s=this._stepTarget();t.type==="combat"&&(i={current:e.thugs.filter(o=>o.active&&o.state!=="dead"&&o.hp>0).length,total:e.thugs.length||4,label:"剩余打手"});let r=null;return s&&(r=Math.round(Math.hypot(n.x-s.x,n.z-s.z))),{title:e.def.title,en:e.def.en,caller:e.def.caller,label:t.label,detail:t.detail,step:e.step+1,total:e.def.steps.length,progress:i,dist:r,target:s,offer:!1}}_stepTarget(){if(!this.active)return null;const e=this.active.def.steps[this.active.step];if(e.type==="reach")return e.target;if(e.type==="enterCar"){const t=this.game.getPlayerPos(),n=this.game.vehicles.nearestEnterable(t.x,t.z,46);if(n)return{x:n.pos.x,z:n.pos.z,r:3.2,name:"找一辆车"}}return null}getMarkers(){const e=[];if(!this.active)return e;const t=this.active.def.steps[this.active.step],n=this._stepTarget();if(n&&e.push({id:"mission",x:n.x,z:n.z,r:Math.min(8,n.r??4),color:16765286,kind:"mission",label:n.name||t.label,primary:!0,beam:24}),t.type==="combat")for(const i of this.active.thugs)i.active&&i.state!=="dead"&&i.hp>0&&e.push({id:"enemy"+i.idx,x:i.x,z:i.z,r:1.4,color:16732014,kind:"enemy",label:"打手",no3d:!0});return e}}const Em={purse:{label:"飞包夺回",en:"PURSE SNATCH",color:16743325,icon:"purse"},duffel:{label:"无主手提箱",en:"STRAY DUFFEL",color:6746591,icon:"cash"},shakedown:{label:"街头勒索",en:"SHAKEDOWN",color:16757598,icon:"fist"},race:{label:"午夜街头赛",en:"STREET RACE",color:10194175,icon:"flag"}};class Tm{constructor(e){this.game=e,this.active=[],this.cooldown=13,this.nextId=1,this.history=[],this.markerCache=[],this._buildDuffelMesh()}_buildDuffelMesh(){const e=new wt,t=new B(new oe(.8,.38,.38),new re({color:3812156,roughness:.62,metalness:.1}));t.position.y=.33,e.add(t);const n=new Ke({color:16766058,toneMapped:!1});for(const l of[-.19,.19]){const c=new B(new Tn(.21,.035,6,12,Math.PI),n);c.position.set(0,.36,l),c.rotation.y=Math.PI/2,c.rotation.z=-Math.PI/2,e.add(c)}const i=new B(new oe(.1,.4,.4),n);i.position.y=.33,e.add(i);const s=new Da(1.25,1.55,36);s.rotateX(-Math.PI/2);const r=new B(s,new Ke({color:6484955,transparent:!0,opacity:.85,side:bt,depthWrite:!1,toneMapped:!1}));r.position.y=.11,e.add(r);const o=new B(new et(.9,1.2,16,16,1,!0),new Ke({color:6484955,transparent:!0,opacity:.11,side:bt,depthWrite:!1,blending:ii,toneMapped:!1}));o.position.y=8,e.add(o),e.visible=!1,this.game.scene.add(e),this.duffelMesh=e,this.duffelRing=r,this.duffelBag=t}reset(){for(const e of this.active.slice())this._cleanup(e);this.active.length=0,this.cooldown=15,this.history.length=0,this.duffelMesh&&(this.duffelMesh.visible=!1)}_cleanup(e){if(e.type==="purse")e.mugger&&e.mugger.active&&this.game.peds.deactivate(e.mugger),e.victim&&e.victim.active&&(e.victim.reserved=!1,e.victim.role="civ",e.victim.state==="idle"&&(e.victim.state="walk",e.victim.idleTimer=0,e.victim.speed=e.victim.walkSpeed));else if(e.type==="shakedown"){for(const t of e.thugs||[])t.active&&t.isEnemy&&t.reserved&&this.game.peds.deactivate(t);e.victim&&e.victim.active&&(e.victim.reserved=!1,e.victim.role="civ")}else e.type==="race"?(e.rival&&e.rival.ai==="rival"&&(e.rival.ai="parked",e.rival.driver=!1,e.rival.vel.set(0,0,0),e.rival.speed=0,e.rival.isRival=!1),e.rival&&!this.game.vehicles.parked.includes(e.rival)&&this.game.vehicles.parked.push(e.rival)):e.type==="duffel"&&this.duffelMesh&&(this.duffelMesh.visible=!1)}_finish(e,t,n){if(e.done)return;e.done=!0,e.success=t,this._cleanup(e);const i=this.game.ui;t?(i.toast(n,"event-ok"),this.game.audio.cash()):n&&(i.toast(n,"event-fail"),this.game.audio.fail()),this.cooldown=26+Math.random()*14}spawn(e=null){if(!e){const n=["purse","duffel","shakedown","race"].filter(i=>!this.history.slice(-2).includes(i));if(this.game.wantedLevel>0){const i=n.indexOf("race");i>=0&&n.splice(i,1)}if(this.game.missions.active){const i=n.indexOf("race");i>=0&&Math.random()<.6&&n.splice(i,1)}e=n[Math.floor(Math.random()*n.length)]||"duffel"}this.history.push(e),this.history.length>8&&this.history.shift();const t=this.game.getPlayerPos();if(e==="duffel")return this._spawnDuffel(t);if(e==="purse")return this._spawnPurse(t);if(e==="shakedown")return this._spawnShakedown(t);if(e==="race")return this._spawnRace(t)}_base(e,t,n,i){const s=this.game.city.randomSidewalkPoint(t.x,t.z,n,i,Math.random,l=>!l.bridge);if(!s)return null;const r=Em[e];return{id:this.nextId++,type:e,x:s.x,z:s.z,pt:s,label:r.label,en:r.en,color:r.color,icon:r.icon,age:0,timeout:45,started:!1,done:!1}}_spawnDuffel(e){const t=this._base("duffel",e,24,62);return t?(t.amount=120+Math.floor(Math.random()*9)*20,t.timeout=50,this.duffelMesh.position.set(t.x,.08,t.z),this.duffelMesh.visible=!0,this.active.push(t),this.game.ui.toast(`街头事件 · ${t.label}：路边有一只没人要的手提箱（$${t.amount}）`,"event"),t):null}_spawnPurse(e){const t=this._base("purse",e,26,60);if(!t)return null;t.timeout=24,t.amount=150;const n=t.pt.edge,i=Math.random()<.5?1:-1,s=t.pt.side*i,r=i>0?t.pt.t*n.length:(1-t.pt.t)*n.length,o=this.game.city.lanePoint(n,i,r,s*9.15),l=this.game.peds.spawnAt({x:o.x,z:o.z,edge:n,dir:i,side:s,along:r,heading:Math.atan2(o.dx,o.dz)+Math.PI*.5,state:"idle",idleTimer:20,style:"civ",role:"event",reserved:!0,title:"被抢路人",hp:44});if(!l)return null;l.reserved=!0,l.role="event";const c=Math.random()*Math.PI*2,h=o.x+Math.cos(c)*1.5,d=o.z+Math.sin(c)*1.5,u=this.game.peds.spawnMugger(h,d,{heading:c,fleeAngle:c,fleeTimer:18});return u?(t.victim=l,t.mugger=u,t.x=u.x,t.z=u.z,this.active.push(t),this.game.ui.toast("街头事件 · 飞包夺回：抢包贼抢了路人的手袋！追上他 +$150","event"),t):(this.game.peds.deactivate(l),null)}_spawnShakedown(e){for(let t=0;t<3;t++){const n=this._base("shakedown",e,28,58);if(!n)continue;n.timeout=62,n.thugs=[],n.reward=320,n.tried=!1;const i=this.game.peds.spawnCivNear(n.x,n.z,0,13,{reserved:!0,noIdle:!0,role:"event"});return n.victim=i,this.active.push(n),this.game.ui.toast("街头事件 · 街头勒索：有人在街角收“保护费”，去教训他们 +$320","event"),n}return null}_spawnRace(e){if(!this.game.city)return null;const t=this._base("race",e,30,62);return t?(t.timeout=55,t.reward=500,t.cps=[],t.cpIndex=0,t.rivalIndex=0,t.raceTime=0,t.startedRace=!1,t.hintCooldown=0,t.phase="waiting",this.active.push(t),this.game.ui.toast("街头事件 · 午夜街头赛：开车到起点，和一辆银色 STINGRAY R 一决高下 +$500","event"),t):null}_startRace(e){const t=this.game,n=t.vehicles.current,i=Array.from(t.city.nodes.values()).filter(u=>Math.hypot(u.x-400,u.z+20)>50);let s={x:n.pos.x,z:n.pos.z};const r=[];for(let u=0;u<3;u++){let f=null;for(let m=0;m<45;m++){const x=i[Math.floor(Math.random()*i.length)],g=Math.hypot(x.x-s.x,x.z-s.z);if((u===0?g>=140&&g<=300:g>=130&&g<=300)&&!r.some(M=>M.x===x.x&&M.z===x.z)&&(!(u<2)||Math.hypot(x.x-0,x.z- -40)>30)){f=x;break}}f||(f=i[Math.floor(Math.random()*i.length)]),r.push({x:f.x,z:f.z,r:13}),s=f}e.cps=r,e.cpIndex=0,e.rivalIndex=0,e.phase="racing",e.startedRace=!0,e.raceTime=performance.now()/1e3,e.timeout=80,e.age=0;const o=t.city.nearestEdgePoint(n.pos.x,n.pos.z);let l=1,c=Math.max(4,o.t*o.edge.length-17),h=t.city.lanePoint(o.edge,l,c);Math.hypot(h.x-n.pos.x,h.z-n.pos.z)<11&&(l=-1,c=(1-o.t)*o.edge.length-17,c<4&&(c=o.edge.length-16),h=t.city.lanePoint(o.edge,l,c)),Math.hypot(h.x-n.pos.x,h.z-n.pos.z)<8&&(h=t.city.lanePoint(o.edge,l,Math.min(o.edge.length-8,c+26)));const d=t.vehicles.spawn({type:"sport",color:14147048,edge:o.edge,dir:l,along:c,x:h.x,z:h.z,ai:"rival",driver:!0});d.isRival=!0,d.rivalMax=22+Math.random()*2.2,d.raceV={edge:o.edge,dir:l,along:c},d.turn=null,e.rival=d,t.ui.toast("绿灯亮！穿过 3 个检查点，别让那辆银色 STINGRAY R 抢先 +$500","event-ok"),t.audio.whoosh(),t.audio.beep(520,.1,"square",.12,1040)}_rivalTarget(e){return e.rival?e.cps[Math.min(e.cpIndex,e.cps.length-1)]:null}update(e,t){const n=this.game,i=n.getPlayerPos();this.cooldown-=e,this.cooldown<=0&&this.active.length<2&&(this.spawn()?this.cooldown<26&&(this.cooldown=26+Math.random()*12):this.cooldown=2.5),this.active.some(s=>s.type==="duffel"&&!s.done)&&(this.duffelRing.rotation.y=t*1.8,this.duffelBag.rotation.y=Math.sin(t*2)*.05,this.duffelMesh.position.y=.08+Math.sin(t*2.2)*.03);for(const s of this.active.slice())if(!s.done){if(s.age+=e,s.type==="duffel")Math.hypot(i.x-s.x,i.z-s.z)<2.4?(n.giveMoney(s.amount,!0),this._finish(s,!0,`手提箱到手 +$${s.amount}`)):s.age>s.timeout&&this._finish(s,!1,"手提箱被清洁工收走了……");else if(s.type==="purse"){const r=s.mugger;if(!r||!r.active||r.state==="dead"||r.hp<44)n.giveMoney(s.amount,!0),this._finish(s,!0,`手袋夺回 +$${s.amount}`);else{s.x=r.x,s.z=r.z;const o=Math.hypot(i.x-r.x,i.z-r.z),l=!n.vehicles.current&&n.player.onFoot&&o<1.9,c=!!n.vehicles.current&&Math.hypot(n.vehicles.current.pos.x-r.x,n.vehicles.current.pos.z-r.z)<3&&Math.abs(n.vehicles.current.speed)>2;l||c?(c&&n.peds.knockDown(r,n.vehicles.current.pos.x-Math.sin(n.vehicles.current.heading)*2,n.vehicles.current.pos.z-Math.cos(n.vehicles.current.heading)*2,2.2,!1),n.giveMoney(s.amount,!0),this._finish(s,!0,`手袋夺回 +$${s.amount}`)):(o>92||s.age>s.timeout)&&this._finish(s,!1,"抢包贼钻进了小巷，不见了踪影")}}else if(s.type==="shakedown")if(s.started)s.thugs.filter(o=>o.active&&o.state!=="dead"&&o.hp>0).length===0?(n.giveMoney(s.reward,!0),n.addAmmo(18),this._finish(s,!0,`勒索团伙被摆平 +$${s.reward} · 弹药 +18`)):Math.hypot(i.x-s.x,i.z-s.z)>130&&s.age>20&&this._finish(s,!1,"你离开了街区，勒索团伙溜了");else if(Math.hypot(i.x-s.x,i.z-s.z)<8){s.started=!0;const r=[[-2.2,-1.5],[2.3,-1.8],[.3,2.6]];s.thugs=[];for(const[o,l]of r){const c=n.peds.spawnEnemy(s.x+o,s.z+l,{style:"thug",reserved:!0,hp:50,hasGun:!0});c&&s.thugs.push(c)}s.victim&&s.victim.active&&n.peds.panic(s.victim.x,s.victim.z,9,"player"),n.ui.toast("收保护费的打手围了上来！解决他们 +$320","event"),n.audio.phone()}else s.age>s.timeout&&this._finish(s,!1,"收保护费的家伙离开了街区");else if(s.type==="race")if(s.phase==="waiting")s.hintCooldown-=e,Math.hypot(i.x-s.x,i.z-s.z)<9?n.vehicles.current?this._startRace(s):s.hintCooldown<=0&&(s.hintCooldown=4,n.ui.toast("街头赛车需要驾驶一辆车到起点","event")):s.age>s.timeout&&this._finish(s,!1,"挑战者等得不耐烦，开车走了");else{const r=n.vehicles.current;if(!r)s.age>s.timeout&&this._finish(s,!1,"你离开了赛车，对手冲过了终点");else{let o=s.cps[s.cpIndex];if(o&&Math.hypot(r.pos.x-o.x,r.pos.z-o.z)<o.r){if(s.cpIndex++,s.cpIndex>=s.cps.length){n.giveMoney(s.reward,!0),n.addAmmo(12),this._finish(s,!0,`午夜街头赛胜利！+$${s.reward} · 弹药 +12`);continue}n.audio.beep(740,.09,"sine",.13,980),n.ui.toast(`检查点 ${s.cpIndex}/${s.cps.length} 通过`,"event")}if(s.rival){const l=s.cps[Math.min(s.rivalIndex,s.cps.length-1)];if(l)if(Math.hypot(s.rival.pos.x-l.x,s.rival.pos.z-l.z)<15){if(s.rivalIndex++,s.rivalIndex>=s.cps.length){this._finish(s,!1,"银色 STINGRAY R 抢先冲过了终点……");continue}}else n.vehicles.aiDrive(s.rival,e,l,{maxSpeed:s.rival.rivalMax||23});s.rival.along=s.rival.along}s.age>s.timeout&&this._finish(s,!1,"时间到！银色 STINGRAY R 赢得了这次街头赛")}}}for(let s=this.active.length-1;s>=0;s--)this.active[s].done&&this.active.splice(s,1)}getMarkers(){const e=[];for(const t of this.active)if(!t.done){if(t.type==="race"&&t.phase==="racing"){const n=t.cps[Math.min(t.cpIndex,t.cps.length-1)];n&&e.push({id:"ev"+t.id,x:n.x,z:n.z,r:8,color:8386011,kind:"event",label:`检查点 ${Math.min(t.cpIndex+1,t.cps.length)}/${t.cps.length}`,beam:24,primary:!1})}else if(t.type==="purse")t.mugger&&t.mugger.active&&e.push({id:"ev"+t.id,x:t.mugger.x,z:t.mugger.z,r:2.2,color:t.color,kind:"event",label:"追上抢包贼",beam:14});else if((t.type==="shakedown"||t.type==="race"||t.type==="duffel")&&(e.push({id:"ev"+t.id,x:t.x,z:t.z,r:t.type==="duffel"?2.3:6,color:t.color,kind:"event",label:t.label,beam:16}),t.type==="shakedown"&&t.started))for(const n of t.thugs)n.active&&n.state!=="dead"&&n.hp>0&&e.push({id:"ev"+t.id+"t"+n.idx,x:n.x,z:n.z,r:1.3,color:16732014,kind:"enemy",label:"打手",no3d:!0})}return e}getCountdownInfo(){for(const e of this.active)if(e.type==="race"&&e.phase==="racing")return e.cps[Math.min(e.cpIndex,e.cps.length-1)],{label:`街头赛 · 检查点 ${Math.min(e.cpIndex+1,e.cps.length)}/${e.cps.length}`,time:Math.max(0,Math.ceil(e.timeout-e.age)),rival:e.rivalIndex};return null}}const Gs="neon-harbor-save-v2";function Ma(){try{const a=localStorage.getItem(Gs);if(!a)return null;const e=JSON.parse(a);return!e||e.version!==2?null:e}catch{return null}}const Li=(a,e,t)=>Math.max(e,Math.min(t,a)),Cr={throttle:0,brake:0,steer:0,handbrake:!1};function Am(a,e=.7,t=.04,n={}){return new re({color:a,roughness:e,metalness:t,...n})}class Rm{constructor(e,t){this.ui=e,this.audio=t,this.container=document.getElementById("viewport"),this.renderer=new Kp({antialias:!0,powerPreference:"high-performance"}),this.dpr=Math.min(window.devicePixelRatio||1,1.4),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Ot,this.renderer.toneMapping=sl,this.renderer.toneMappingExposure=1.08,this.renderer.domElement.tabIndex=0,this.container.appendChild(this.renderer.domElement),this.scene=new Jc,this.camera=new Jt(60,window.innerWidth/window.innerHeight,.1,3800),this.state="title",this.gameStarted=!1,this.elapsed=0,this.titleFocus={x:625,z:-90},this.camera.position.set(630,6.8,-172),this.camera.lookAt(609,4.6,-85),this.camYaw=-Math.PI/2+.18,this.camPitch=.22,this.aiming=!1,this.shake=0,this.keys=new Set,this.input={fire:!1,aim:!1},this.dragging=!1,this.pointerLocked=!1,this.hadPointer=!1,this.pointerLockFailed=!1,this.money=500,this.ammo=72,this.wantedLevel=0,this.heat=0,this.heatTimer=0,this.lastWantedChange=0,this.lastPoliceSpawn=0,this.stats={missionsDone:0,kills:0,carjacks:0,earned:0,eventsDone:0,timePlayed:0},this.saveTimer=0,this.noAmmoTimer=0,this.shootCooldown=0,this.intimidateTimer=0,this.lastPlayerGunCrime=-99,this.lastTrafficCrime=-99,this.respawnTimer=0,this.fpsAccum=0,this.fpsFrames=0,this.qualityLevel=1,this.lastDistrictCheck=0,this.player={x:-462,z:216,heading:Math.PI/2,vx:0,vz:0,speed:0,health:100,armor:50,alive:!0,onFoot:!0,jumpY:0,vy:0,onGround:!0,animPhase:0,hurtCooldown:0,invulnerable:0,alertTimer:0,moveSpeed:0,deadAt:0},this._initInput(),this.city=new rm(this.scene),this.vehicles=new xm(this),this.peds=new wm(this),this.missions=new bm(this),this.events=new Tm(this),e.bindGame(this),this._buildPlayerMesh(),this._buildMarkers(),this.effects=[],this.vehicles.init();for(let n=0;n<64;n++)this.peds.spawnCivNear(this.titleFocus.x,this.titleFocus.z,10,102);window.addEventListener("resize",()=>this._resize())}_initInput(){const e=this.renderer.domElement;window.addEventListener("keydown",t=>this._onKeyDown(t)),window.addEventListener("keyup",t=>this.keys.delete(t.code)),e.addEventListener("mousedown",t=>this._onMouseDown(t)),window.addEventListener("mouseup",t=>this._onMouseUp(t)),e.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("mousemove",t=>this._onMouseMove(t)),document.addEventListener("pointerlockchange",()=>{const t=document.pointerLockElement===e;this.pointerLocked=t,t?(this.hadPointer=!0,this.pointerLockFailed=!1,this.ui.setDragHint(!1)):this.state==="playing"&&this.hadPointer&&this.pause()}),document.addEventListener("pointerlockerror",()=>{this.pointerLockFailed=!0,this.hadPointer=!1,this.pointerLocked=!1,this.state==="playing"&&this.ui.setDragHint(!0)}),window.addEventListener("blur",()=>this._clearHeldInput()),window.addEventListener("beforeunload",()=>{this.gameStarted&&this.saveGame()})}_clearHeldInput(){this.keys.clear(),this.input.fire=!1,this.input.aim=!1,this.dragging=!1}requestLock(){const e=this.renderer.domElement;if(!e.requestPointerLock){this.pointerLockFailed=!0,this.ui.setDragHint(!0);return}try{const t=e.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{this.pointerLockFailed=!0,this.hadPointer=!1,this.pointerLocked=!1,this.state==="playing"&&this.ui.setDragHint(!0)})}catch{this.pointerLockFailed=!0,this.ui.setDragHint(!0)}}_onKeyDown(e){if(e.code==="Escape"){this.state==="playing"&&!this.pointerLocked&&(this.pause(),e.preventDefault());return}if(e.code==="KeyP"){this.state==="playing"?(this.pause(),e.preventDefault()):this.state==="paused"&&(this.resume(),e.preventDefault());return}if(this.state==="playing"&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),!e.repeat))switch(e.code){case"KeyF":this.onInteract();break;case"KeyT":this.onPhoneKey();break;case"KeyR":this.cycleRadio();break;case"KeyH":this.horn();break;case"KeyG":this.rescueVehicle();break;case"KeyM":this.toggleMute();break;case"Space":!this.vehicles.current&&this.player.alive&&this.player.onGround&&(this.player.vy=6.25,this.player.onGround=!1,this.audio.beep(160,.06,"sine",.05,220));break}}_onMouseDown(e){if(this.state!=="playing")return;const t=document.pointerLockElement===this.renderer.domElement;e.button===0&&(this.input.fire=!0,!t&&this.pointerLockFailed&&this.ui.setDragHint(!0)),e.button===2&&(this.input.aim=!0,t||(this.dragging=!0))}_onMouseUp(e){e.button===0&&(this.input.fire=!1),e.button===2&&(this.input.aim=!1,this.dragging=!1)}_onMouseMove(e){if(this.state!=="playing"||!this.player.alive||this.vehicles.current)return;if(document.pointerLockElement===this.renderer.domElement||this.pointerLocked||this.dragging){const n=e.movementX||0,i=e.movementY||0;this.camYaw-=n*.00225,this.camPitch=Li(this.camPitch+i*.0019,-.32,.95)}}_buildPlayerMesh(){const e=(I,z=.7,V=.03,X={})=>Am(I,z,V,X),t=e(15787478,.74),n=e(2011056,.75),i=e(1845572,.78),s=e(15986407,.6),r=e(14132094,.74),o=e(1775389,.82),l=e(922658,.22,.45),c=e(15780202,.28,.72),h=e(2238261,.32,.72),d=new wt,u=new wt,f=new wt;d.add(u),u.add(f);const m=(I,z,V,X,k,q=u)=>{const H=new B(I,z);return H.position.set(V,X,k),q.add(H),H};m(new kn(.225,.36,5,10),t,0,1.09,0,f).scale.set(1.06,1,.86),m(new oe(.2,.42,.045),n,0,1.12,.205,f);for(const I of[-1,1]){const z=m(new oe(.085,.39,.04),t,I*.135,1.14,.22,f);z.rotation.z=I*-.2}m(new Tn(.115,.013,6,16),c,0,1.4,.185,f).rotation.x=1.15,m(new kt(.157,14,11),r,0,1.61,.01,f).scale.set(1,1.07,.96),m(new kt(.165,12,8,0,Math.PI*2,0,Math.PI*.56),o,0,1.635,-.005,f),m(new oe(.27,.075,.06),l,0,1.64,.135,f),m(new oe(.05,.02,.025),l,0,1.635,.168,f);const p=I=>{const z=new wt;z.position.set(I*.115,.81,0),u.add(z);const V=new B(new kn(.103,.5,4,8),i);V.position.y=-.36,z.add(V);const X=new B(new oe(.185,.13,.34),s);return X.position.set(0,-.755,.07),z.add(X),z},M=p(-1),y=p(1),v=I=>{const z=new wt;z.position.set(I*.305,1.365,0),f.add(z);const V=new B(new kn(.083,.41,4,8),t);V.position.y=-.28,z.add(V);const X=new B(new et(.088,.088,.08,8),n);X.position.y=-.49,z.add(X);const k=new B(new kt(.082,8,7),r);return k.position.y=-.565,z.add(k),z},T=v(-1),A=v(1),E=new wt;E.position.set(0,-.59,.03),E.rotation.x=Math.PI/2,A.add(E);const P=new B(new oe(.06,.085,.28),h);P.position.set(0,.02,.14),E.add(P);const S=new B(new oe(.058,.17,.07),h);S.position.set(0,-.09,-.02),S.rotation.x=-.24,E.add(S);const _=new B(new kt(.038,6,5),new Ke({color:16770726,toneMapped:!1}));_.position.set(0,.02,.29),E.add(_);const C=new B(new Gn(.42,16),new Ke({color:526614,transparent:!0,opacity:.32,depthWrite:!1}));C.rotation.x=-Math.PI/2,C.position.y=.025,d.add(C),this.scene.add(d),this.pRoot=d,this.pBody=u,this.pTorso=f,this.pLegL=M,this.pLegR=y,this.pArmL=T,this.pArmR=A,this.pGun=E,this.pShadow=C,this.pRoot.position.set(this.player.x,.07,this.player.z)}_updatePlayerVisual(e,t){const n=this.player;if(this.vehicles.current||!n.alive){this.pRoot.visible=!1;return}this.pRoot.visible=!0;const s=n.animPhase,r=n.moveSpeed>.25,o=Li(n.moveSpeed/6,0,1),l=r?.62+o*.22:0,c=Math.sin(s)*l,h=this.aiming;r&&(n.animPhase+=e*n.moveSpeed*(2.25+o*.35)),this.pLegL.rotation.x=r?c:h?-.13:0,this.pLegR.rotation.x=r?-c:h?.13:0,this.pLegL.rotation.z=-.03,this.pLegR.rotation.z=.03,h?(this.pArmR.rotation.x=-1.52+this.camPitch*.6,this.pArmR.rotation.z=-.06,this.pArmL.rotation.x=-1.3+this.camPitch*.45,this.pArmL.rotation.z=.28,this.pTorso.rotation.x=.05,this.pTorso.rotation.y=.16):(this.pArmL.rotation.x=r?-c*.72:Math.sin(t*1.7)*.025,this.pArmR.rotation.x=r?c*.72:-.1+Math.sin(t*1.4)*.025,this.pArmL.rotation.z=.07,this.pArmR.rotation.z=-.07,this.pTorso.rotation.x=r?.06+o*.1:.015,this.pTorso.rotation.y=r?Math.sin(s)*.045:0);const d=r?Math.abs(Math.sin(s))*.028*(.5+o):Math.sin(t*1.7)*.008;n.onGround||(this.pLegL.rotation.x=-.55,this.pLegR.rotation.x=.28,this.pArmL.rotation.x=-.5),this.pGun.visible=!0,this.pRoot.position.set(n.x,.07+d+n.jumpY,n.z),this.pRoot.rotation.y=n.heading,this.pShadow.position.y=.028-n.jumpY,this.pShadow.scale.setScalar(Li(1-n.jumpY*.12,.6,1))}_buildMarkers(){this.markerVisuals=[];const e=new et(.7,1,24,20,1,!0),t=new Tn(1,.075,6,40);t.rotateX(Math.PI/2);const n=new Gn(.95,36);n.rotateX(-Math.PI/2);const i=new Ia(.44,0),s=new Tn(.72,.035,6,28);s.rotateX(Math.PI/2);for(let r=0;r<10;r++){const o=new wt;o.visible=!1,this.scene.add(o);const l=new Ke({color:16765286,transparent:!0,opacity:.14,depthWrite:!1,side:bt,blending:ii,toneMapped:!1}),c=new Ke({color:16765286,transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1,side:bt}),h=new Ke({color:16765286,transparent:!0,opacity:.13,depthWrite:!1,toneMapped:!1,side:bt,blending:ii}),d=new Ke({color:16765286,toneMapped:!1}),u=new B(e,l);u.position.y=12,o.add(u);const f=new B(n,h);f.position.y=.12,o.add(f);const m=new B(t,c);m.position.y=.14,o.add(m);const x=new B(i,d);x.position.y=4,o.add(x);const g=new B(s,c);g.position.y=4,o.add(g),this.markerVisuals.push({grp:o,beam:u,disc:f,ring:m,icon:x,halo:g,beamM:l,ringM:c,discM:h,iconM:d,color:-1})}}_syncMarkers(e,t){let n=0;for(const i of e){if(i.no3d||n>=this.markerVisuals.length)continue;const s=this.markerVisuals[n++];s.grp.visible=!0,s.grp.position.set(i.x,.09,i.z),s.color!==i.color&&(s.color=i.color,s.beamM.color.setHex(i.color),s.ringM.color.setHex(i.color),s.discM.color.setHex(i.color),s.iconM.color.setHex(i.color));const r=i.r||4,o=1+.045*Math.sin(t*3.2+n);s.ring.scale.setScalar(r*o),s.disc.scale.setScalar(r),s.beam.scale.set(r*.82,1,r*.82),s.beamM.opacity=.105+.035*Math.sin(t*2.3+n),s.icon.position.y=4.1+Math.sin(t*2.1+n)*.35,s.icon.rotation.y=t*1.8+n,s.halo.position.y=s.icon.position.y,s.halo.rotation.z=t*.8+n,s.halo.scale.setScalar(1+.06*Math.sin(t*3+n))}for(let i=n;i<this.markerVisuals.length;i++)this.markerVisuals[i].grp.visible=!1}_spawnExplosion(e){const t=new Ke({color:16754253,transparent:!0,opacity:.9,depthWrite:!1,blending:ii,toneMapped:!1}),n=new B(new kt(1,16,12),t);n.position.set(e.x,1.2,e.z),this.scene.add(n);const i=new Ke({color:16766593,transparent:!0,opacity:.8,depthWrite:!1,side:bt,blending:ii,toneMapped:!1}),s=new B(new Tn(1,.045,6,36),i);s.position.set(e.x,.35,e.z),s.rotation.x=Math.PI/2,this.scene.add(s),this.effects.push({mesh:n,mat:t,life:.55,max:.55,ring:s,ringMat:i})}_updateEffects(e){for(let t=this.effects.length-1;t>=0;t--){const n=this.effects[t];n.life-=e;const i=Li(1-n.life/n.max,0,1);n.mesh.scale.setScalar(.7+i*8.5),n.mat.opacity=(1-i)*.85,n.mesh.position.y=1.2+i*2.2,n.ring.scale.setScalar(1+i*13),n.ringMat.opacity=(1-i)*.78,n.life<=0&&(this.scene.remove(n.mesh),this.scene.remove(n.ring),n.mesh.geometry.dispose(),n.mat.dispose(),n.ring.geometry.dispose(),n.ringMat.dispose(),this.effects.splice(t,1))}}isInCar(){return!!this.vehicles.current}getTrafficFocus(){if(this.state==="title")return this.titleFocus;const e=this.vehicles?.current;return e?{x:e.pos.x,z:e.pos.z}:{x:this.player.x,z:this.player.z}}getPlayerPos(){if(this.state==="title")return this.titleFocus;const e=this.vehicles?.current;return e?{x:e.pos.x,z:e.pos.z}:{x:this.player.x,z:this.player.z}}getPlayerAimPoint(){const e=this.vehicles.current;return e?{x:e.pos.x,y:.85,z:e.pos.z}:{x:this.player.x,y:1.15+this.player.jumpY,z:this.player.z}}getPoliceTargetFor(e){const t=this.getPlayerPos(),n=this.vehicles.current;return n?{x:n.pos.x+n.vel.x*.28,z:n.pos.z+n.vel.z*.28}:{x:t.x,z:t.z}}say(e,t,n=4){this.ui.say(e,t,n)}saveGame(){if(this.gameStarted)try{localStorage.setItem(Gs,JSON.stringify({version:2,money:Math.max(0,Math.round(this.money)),missionIndex:this.missions.index,storyDone:this.missions.storyDone,ammo:this.ammo,armor:Math.round(this.player.armor),stats:this.stats,savedAt:Date.now()}))}catch{}}giveMoney(e,t=!1){this.money=Math.max(0,this.money+e),e>0&&(this.stats.earned+=e),this.ui.cashBump(),t||this.ui.toast(e>=0?`+$${e.toLocaleString("en-US")}`:`-$${Math.abs(e).toLocaleString("en-US")}`,e>=0?"good":"bad",2200),this.ui.cashShown=-1,this.saveGame()}addAmmo(e){this.ammo=Math.min(180,this.ammo+e),this.ui.lastAmmo=-1}restorePlayer(e,t){this.player.health=Math.min(100,this.player.health+e),this.player.armor=Math.min(100,this.player.armor+t),this.ui.lastHp=-1,this.ui.lastAr=-1}addWanted(e,t=""){if(this.state!=="playing"||!this.player.alive)return;const n=this.wantedLevel;this.wantedLevel=Math.min(5,this.wantedLevel+e),this.heat=0,this.lastWantedChange=performance.now()/1e3,this.wantedLevel>n&&(this.vehicles.spawnPolice(this.wantedLevel),this.lastPoliceSpawn=performance.now()/1e3,this.ui.toast(`通缉等级上升 · ${t||"目击犯罪"} · ${"★".repeat(this.wantedLevel)}`,"bad",2900),this.audio.beep(330,.12,"square",.11,240))}setWanted(e){this.wantedLevel!==e&&(this.wantedLevel=e,this.heat=0,e===0?this.vehicles.releasePolice():(this.vehicles.releasePolice(),this.vehicles.spawnPolice(e)))}_updateWanted(e){if(this.wantedLevel<=0)return;const t=performance.now()/1e3,n=this.getPlayerPos();let i=1/0;for(const o of this.vehicles.police)i=Math.min(i,Math.hypot(o.pos.x-n.x,o.pos.z-n.z));for(const o of this.peds.peds)o.active&&o.style==="cop"&&o.state!=="dead"&&(i=Math.min(i,Math.hypot(o.x-n.x,o.z-n.z)));i>44||!this.player.alive?this.heat+=e:this.heat=Math.max(0,this.heat-e*.75);const r=11+this.wantedLevel*3.3;this.heat>=r?(this.wantedLevel--,this.heat=0,this.wantedLevel===0?(this.vehicles.releasePolice(),this.ui.toast("你甩掉了警察 · 通缉解除","good",2800),this.audio.beep(520,.14,"sine",.1,830)):(this.ui.toast(`通缉等级下降 · 剩余 ${this.wantedLevel} 星`,"info",2400),this.vehicles.releasePolice(),this.vehicles.spawnPolice(this.wantedLevel)),this.lastPoliceSpawn=t):this.vehicles.police.length<Math.min(4,this.wantedLevel)&&t-this.lastPoliceSpawn>4.5&&(this.vehicles.spawnPolice(this.wantedLevel),this.lastPoliceSpawn=t)}_updatePoliceFoot(e){if(this.wantedLevel<=0)return;const t=this.getEnemyTargetPos();for(const n of this.vehicles.police){if(n.deployed)continue;if(Math.hypot(n.pos.x-t.x,n.pos.z-t.z)<19&&Math.abs(n.speed)<7.5){n.deployed=!0;const s=this.wantedLevel>=3?2:1;for(let r=0;r<s;r++){const o=r===0?-1:1,l=n.pos.x+Math.cos(n.heading)*o*(n.cfg.w/2+.85)+Math.sin(n.heading)*(r?1:-1),c=n.pos.z-Math.sin(n.heading)*o*(n.cfg.w/2+.85)+Math.cos(n.heading)*(r?1:-1);this.peds.spawnEnemy(l,c,{style:"cop",hasGun:!0,title:"巡警",hp:72})}this.audio.beep(430,.08,"square",.1,620)}}}getEnemyTargetPos(){const e=this.vehicles.current;return e?{x:e.pos.x,z:e.pos.z}:{x:this.player.x,z:this.player.z}}_moveOnFoot(e){const t=this.player,n=this.keys,i=-Math.sin(this.camYaw),s=-Math.cos(this.camYaw),r=Math.cos(this.camYaw),o=-Math.sin(this.camYaw);let l=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),c=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0);const h=Math.hypot(l,c);h>0&&(l/=h,c/=h);let d=i*c+r*l,u=s*c+o*l;const f=h>0,m=(n.has("ShiftLeft")||n.has("ShiftRight"))&&!this.aiming,x=this.aiming?2.2:m?6.15:3.65,g=f?d*x:0,p=f?u*x:0,M=1-Math.exp(-(f?12:16)*e);t.vx+=(g-t.vx)*M,t.vz+=(p-t.vz)*M,t.moveSpeed=Math.hypot(t.vx,t.vz),this.aiming?(t.heading=Dt(t.heading,Math.atan2(i,s),1-Math.exp(-16*e)),f&&(t.vx*=.8,t.vz*=.8)):t.moveSpeed>.3&&(t.heading=Dt(t.heading,Math.atan2(t.vx,t.vz),1-Math.exp(-13*e))),t.onGround||(t.vy-=17.5*e,t.jumpY+=t.vy*e,t.jumpY<=0&&(t.jumpY=0,t.vy=0,t.onGround=!0));const y=t.x+t.vx*e,v=t.z+t.vz*e;if(An(y,v)){const T={x:y,z:v},A=ri(this.city.colliders,T,.38);if(t.x=T.x,t.z=T.z,A){const E=t.vx*A.nx+t.vz*A.nz;E<0&&(t.vx-=A.nx*E,t.vz-=A.nz*E)}}else{const T=t.x+t.vx*e;An(T,t.z)&&(t.x=T);const A=t.z+t.vz*e;An(t.x,A)&&(t.z=A),t.vx*=.2,t.vz*=.2}t.alertTimer>0&&(t.alertTimer-=e)}_updateAimShoot(e){const t=this.player,n=this.vehicles.current;this.aiming=!n&&this.input.aim&&t.alive,this.ui.setCrosshair(!n&&t.alive&&(this.aiming||this.input.fire)),this.shootCooldown-=e,this.intimidateTimer-=e,this.noAmmoTimer-=e;const i=-Math.sin(this.camYaw),s=-Math.cos(this.camYaw);this.aiming&&this.intimidateTimer<=0&&(this.intimidateTimer=.32,this.peds.intimidateCone({x:t.x,z:t.z},i,s,13)),!n&&this.input.fire&&this.shootCooldown<=0&&t.alive&&(this.ammo>0?(this.ammo--,this.ui.lastAmmo=-1,this.shootCooldown=this.aiming?.19:.255,this._fireGun(i,s)):this.noAmmoTimer<=0&&(this.noAmmoTimer=1.2,this.ui.toast("弹匣空了 —— 完成任务或捡起弹药箱补充","bad",2200),this.audio.beep(140,.07,"square",.12)))}_fireGun(e,t){const n=this.player,i={x:n.x+e*.55,y:1.33+n.jumpY,z:n.z+t*.55},s=this.peds.raycast({x:n.x,z:n.z},e,t,56);let r;if(s){const l=this.aiming?42:33;this.peds.damagePed(s.ped,l,{byPlayer:!0,angle:Math.atan2(e,t)}),r={x:s.ped.x,y:1.27,z:s.ped.z}}else r={x:n.x+e*50,y:1.15,z:n.z+t*50};this.peds.tracer(i,r,16773040),this.audio.shoot(),this.shake=Math.min(.45,this.shake+(this.aiming?.045:.075)),this.peds.panic(n.x,n.z,26,"player");const o=performance.now()/1e3;o-this.lastPlayerGunCrime>6.5&&(this.lastPlayerGunCrime=o,this.addWanted(1,"当街开火"))}_vehicleInput(){const e=this.keys;return{throttle:e.has("KeyW")||e.has("ArrowUp")?1:0,brake:e.has("KeyS")||e.has("ArrowDown")?1:0,steer:(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),handbrake:e.has("Space")}}onInteract(){if(this.state!=="playing"||!this.player.alive)return;const e=this.vehicles.current;if(e){if(Math.abs(e.speed)>7.5){this.ui.toast("车速太快 —— 先减速再下车","info",1800);return}this._exitVehicle();return}const t=this.player,n=this.vehicles.nearestEnterable(t.x,t.z,3.55);if(!n)return;const i=n.ai==="traffic"||n.ai==="police"||n.driver&&n.ai!=="parked"&&n.ai!=="wreck",s=n.ai==="police";this.vehicles.tryEnter(n).entered&&(this.player.x=n.pos.x,this.player.z=n.pos.z,this.player.heading=n.heading,this.player.vx=0,this.player.vz=0,this.player.onFoot=!1,this.player.jumpY=0,this.player.onGround=!0,this.aiming=!1,this.input.fire=!1,this.input.aim=!1,this.ui.setCrosshair(!1),this.camYaw=n.heading+Math.PI,this.camPitch=.14,this.camSnap=!0,i?(this.stats.carjacks++,this.peds.spawnCarJackVictim(n),this.audio.carjack(),this.ui.toast(`抢车成功 · ${n.name}${s?" · 你抢了一辆警车！":""}`,"good",2600),this.addWanted(s?2:1,s?"抢夺警车":"当街抢车"),this.peds.panic(n.pos.x,n.pos.z,16,"player"),this.shake=Math.min(.6,this.shake+.16),n.rivalCar=!1):(this.audio.enterCar(),this.ui.toast(`上车 · ${n.name}`,"info",1700)),this.ui.lastPromptSig="",n.isRival&&(n.isRival=!1))}_exitVehicle(){const e=this.vehicles.current;if(!e)return;const t=this.player,n=Math.sin(e.heading),i=Math.cos(e.heading),s=-Math.cos(e.heading),r=Math.sin(e.heading),o=[[-1,0],[1,0],[0,-1],[0,1]];let l=null;for(const[c,h]of o){const d=e.pos.x+s*c*(e.cfg.w/2+.85)+n*h*(e.cfg.l/2+.9),u=e.pos.z+r*c*(e.cfg.w/2+.85)+i*h*(e.cfg.l/2+.9);if(!An(d,u))continue;const f={x:d,z:u};if(!ri(this.city.colliders,f,.38)){l={x:f.x,z:f.z};break}l||(l={x:f.x,z:f.z})}l||(l={x:e.pos.x+s*2.2,z:e.pos.z+r*2.2}),this.vehicles.releaseCurrent(),t.x=l.x,t.z=l.z,t.vx=0,t.vz=0,t.heading=e.heading,t.onFoot=!0,t.moveSpeed=0,t.jumpY=0,t.onGround=!0,this.camYaw=e.heading+Math.PI,this.camPitch=.22,this.camSnap=!0,this.audio.setEngine(!1,0,0),this.input.aim=!1,this.input.fire=!1,this.aiming=!1,this.ui.setCrosshair(!1),this.ui.lastPromptSig="",this.audio.beep(170,.07,"sine",.06,110)}onPhoneKey(){this.state==="playing"&&this.missions.offering&&!this.missions.active&&this.missions.acceptOffer()}cycleRadio(){const e=this.audio.nextStation();this.ui.setRadio(e.name),this.ui.toast(`电台切换 · ${e.name} — ${e.tag}`,"info",2200)}horn(){if(!this.vehicles.current)return;this.audio.horn();const e=this.vehicles.current;this.peds.panic(e.pos.x,e.pos.z,14,"player"),this.vehicles.hornCooldown=1.2}rescueVehicle(){const e=this.vehicles.current;if(!e)return;const t=this.city.nearestEdgePoint(e.pos.x,e.pos.z);if(!t)return;const n=this.city.lanePoint(t.edge,1,t.t*t.edge.length);e.pos.set(n.x,.03,n.z),e.heading=Math.atan2(n.dx,n.dz),e.vel.set(0,0,0),e.speed=0,e.hp=100,e.waterGuard=2,e.wrecked=!1,this.player.x=e.pos.x,this.player.z=e.pos.z,this.player.heading=e.heading,this.camYaw=e.heading+Math.PI,this.camSnap=!0,this.shake=.2,this.ui.toast("拖车服务 · 车辆已拉回路面并修复（免费）","good",2200),this.audio.enterCar()}toggleMute(){this.audio.setMuted(!this.audio.muted),this.ui.setMuteLabel(this.audio.muted),this.ui.toast(this.audio.muted?"声音已关闭 · 按 M 恢复":"声音已开启","info",1500)}_updateFootVehicleContacts(e){const t=this.player;if(!(this.vehicles.current||!t.alive)){t.hurtCooldown=Math.max(0,t.hurtCooldown-e);for(const n of this.vehicles.vehicles){if(Math.abs(n.pos.x-t.x)>7||Math.abs(n.pos.z-t.z)>7)continue;const i=Math.sin(n.heading),s=Math.cos(n.heading),r=t.x-n.pos.x,o=t.z-n.pos.z,l=r*i+o*s,c=r*s-o*i,h=n.cfg.l*.5+.38,d=n.cfg.w*.5+.38;if(Math.abs(l)<h&&Math.abs(c)<d){const u=h-Math.abs(l),f=d-Math.abs(c);if(f<u){const x=Math.sign(c)||1;t.x+=x*s*f,t.z-=x*i*f;const g=t.vx*(x*s)+t.vz*(-x*i);g<0&&(t.vx-=x*s*g,t.vz+=x*i*g)}else{const x=Math.sign(l)||1;t.x+=x*i*u,t.z+=x*s*u;const g=t.vx*(x*i)+t.vz*(x*s);g<0&&(t.vx-=x*i*g,t.vz-=x*s*g)}const m=Math.abs(n.speed);m>3.5&&n.ai!=="parked"&&n.ai!=="wreck"&&t.hurtCooldown<=0&&(t.hurtCooldown=.75,this.shake=Math.min(.7,this.shake+.25),this.audio.crash(Math.min(1.5,m/12)),n.isPolice?(this.addWanted(1,"袭警"),this.damagePlayer(12,n)):(n.ai==="traffic"||n.ai==="knocked")&&this.damagePlayer(8,n),t.vx+=i*Math.sign(n.speed||1)*5,t.vz+=s*Math.sign(n.speed||1)*5)}}}}damagePlayer(e,t){if(this.state!=="playing"||!this.player.alive)return;const n=this.player;if(n.hurtCooldown>.05||n.invulnerable>0)return;n.hurtCooldown=.13;let i=e;if(n.armor>0){const s=Math.min(n.armor,i*.68);n.armor-=s,i-=s}if(n.health-=i,this.ui.lastHp=-1,this.ui.lastAr=-1,this.ui.damageFlash(),this.audio.hurt(),this.shake=Math.min(.7,this.shake+.14),n.health<=0){n.health=0;const s=t?.style;this.wasted(s==="cop"?"你被霓虹港警局击倒了":s==="thug"?"你被街头打手击倒了":"你倒在了霓虹港的街头")}}wasted(e){if(this.state!=="playing")return;const t=this.player;t.alive=!1,t.health=0,t.vx=0,t.vz=0,t.moveSpeed=0,t.deadAt=performance.now()/1e3,this.state="respawning",this.respawnTimer=3.3,this._clearHeldInput(),this.input.fire=!1,this.input.aim=!1,this.aiming=!1,this.ui.setCrosshair(!1),this.ui.setPrompt(null,null),this.ui.lastPromptSig="",this.vehicles.current&&this.vehicles.releaseCurrent(),this.audio.setEngine(!1,0,0),this.audio.updateSiren(!1,0),this.missions.fail("你被击倒了"),this.events.reset(),this.wantedLevel>0&&(this.wantedLevel=0,this.vehicles.releasePolice()),this.heat=0,this.lastWantedChange=performance.now()/1e3,this.ui.showWasted(!0,`${e} · 医疗账单 -$150`),this.ui.missionCompleteHide(),this.audio.fail(),this.saveGame()}_respawn(){const e=this.player;this.money=Math.max(0,this.money-150),this.ui.cashShown=-1,e.x=-462,e.z=216,e.heading=Math.PI/2,e.health=100,e.armor=50,e.alive=!0,e.onFoot=!0,e.onGround=!0,e.jumpY=0,e.vy=0,e.vx=0,e.vz=0,e.hurtCooldown=0,e.invulnerable=2.2,this.camYaw=-Math.PI/2+.24,this.camPitch=.21,this.camSnap=!0,this.shake=0,this.wantedLevel=0,this.heat=0,this.vehicles.current=null,this.events.reset(),this.missions.onPlayerRespawn?.(),this.ui.showWasted(!1),this.ui.lastHp=-1,this.ui.lastAr=-1,this.ui.resetDistrict?.(),this.ui.toast("你在 Casa Rico 醒来 · 医疗账单 -$150","info",3600),this.populateAroundPlayer(),this.state="playing",this.audio.start(),this.saveGame()}onPedKilled(e,t={}){t.byPlayer&&(this.stats.kills++,e.style==="cop"?(this.addWanted(1,"袭警"),this.ui.toast("你击倒了一名巡警","bad",2200)):e.style==="thug"?(this.giveMoney(45,!0),this.ui.toast("打手被击倒 · 掉落 $45","good",1900),this.audio.cash(),this.stats.eventsDone++):e.isMugger||(this.addWanted(2,"街头命案"),this.ui.toast("无辜路人倒下了 · 目击者报警了","bad",2400)))}onPlayerHitPed(e,t){e.style==="cop"?this.addWanted(1,"袭警"):e.style!=="thug"&&!e.isMugger&&e.state!=="dead"&&this.addWanted(1,"危险驾驶伤人"),this.shake=Math.min(.8,this.shake+.16)}onPlayerHitVehicle(e,t){const n=performance.now()/1e3;n-this.lastTrafficCrime>.35&&(this.lastTrafficCrime=n,this.audio.crash(Math.min(2,t/8)),this.shake=Math.min(.8,this.shake+Math.min(.5,t*.03))),this.peds.panic(e.pos.x,e.pos.z,14,"player"),e.isPolice&&this.addWanted(1,"袭警")}onPlayerCarCrash(e,t){this.shake=Math.min(.9,this.shake+Math.min(.5,t*.022)),e.hp<=0&&this.player.alive&&this.vehicles.current===e&&(e.hp=0,this._spawnExplosion(e.pos),this.audio.crash(2.2),this.shake=1,this.wasted("座驾在烈焰中报废了"))}onVehicleWater(e){if(this.vehicles.current!==e||(e.waterGuard||0)>0)return;e.waterGuard=2.5,this.state==="playing"&&this.audio.crash(1.4),this.shake=Math.min(.8,this.shake+.35),this.ui.toast("汽车冲进了海湾！拖车把你拉回岸边 · 车况 -18","bad",2800),this.state==="playing"&&(this.money=Math.max(0,this.money-60)),e.hp=Math.max(5,e.hp-18);const t=this.city.nearestEdgePoint(e.pos.x,e.pos.z);if(t){const n=t.edge,i=Li(t.t,.08,.92),s=this.city.lanePoint(n,1,i*n.length),r=this.city.lanePoint(n,-1,(1-i)*n.length),l=Math.hypot(e.pos.x-s.x,e.pos.z-s.z)<Math.hypot(e.pos.x-r.x,e.pos.z-r.z)?s:r;e.pos.set(l.x,.03,l.z),e.heading=Math.atan2(l.dx,l.dz),e.vel.set(0,0,0),e.speed=0,e.turn=null,this.player.x=e.pos.x,this.player.z=e.pos.z,this.player.heading=e.heading,this.camYaw=e.heading+Math.PI,this.camSnap=!0}this.ui.cashShown=-1,this.ui.lastHp=-1}onGunfire(e,t){this.peds.panic(e,t,17,"player")}onEnemyMiss(e){}_inBuilding(e,t){const n=this.city.colliders;for(let i=0;i<n.length;i++){const s=n[i];if(s.kind==="building"&&e>s.minX-.25&&e<s.maxX+.25&&t>s.minZ-.25&&t<s.maxZ+.25)return!0}return!1}_updateCamera(e,t){const n=this.player,i=this.vehicles.current;if(this.shake*=Math.exp(-5.2*e),this.shake<.002&&(this.shake=0),i){const s=Math.abs(i.speed),r=Math.sin(i.heading),o=Math.cos(i.heading);this.camYaw=Dt(this.camYaw,i.heading+Math.PI,1-Math.exp(-3.2*e)),this.camPitch=Dt(this.camPitch,.17+Math.min(.05,s*.0015),1-Math.exp(-2.5*e));const l=6.5+Math.min(2.8,s*.078),c=Math.cos(this.camPitch),h=Math.sin(this.camPitch),d=new U(i.pos.x,1.18,i.pos.z),u=new U(d.x+Math.sin(this.camYaw)*c*l,d.y+h*l+1.05,d.z+Math.cos(this.camYaw)*c*l);this.camSnap?(this.camera.position.copy(u),this.camSnap=!1):this.camera.position.lerp(u,1-Math.exp(-6.5*e));const f=new U(i.pos.x+r*4.8,1.2,i.pos.z+o*4.8);this.camera.lookAt(f);const m=60+Math.min(14,s*.34);this.camera.fov+=(m-this.camera.fov)*(1-Math.exp(-3.6*e))}else{const s=-Math.sin(this.camYaw)*Math.cos(this.camPitch),r=-Math.sin(this.camPitch),o=-Math.cos(this.camYaw)*Math.cos(this.camPitch),l=Math.cos(this.camYaw),c=-Math.sin(this.camYaw),h=this.aiming?4:6.6,d=this.aiming?.72:.28,u=new U(n.x+l*d,1.45+n.jumpY,n.z+c*d);let f=h;const m=new U(-s,-r+(this.aiming?.03:.085),-o);for(;f>1.6;){const p=u.x+m.x*f,M=u.z+m.z*f;if(!this._inBuilding(p,M))break;f-=.55}const x=new U(u.x+m.x*f,u.y+m.y*f+(this.aiming?.08:.05),u.z+m.z*f);this.camSnap?(this.camera.position.copy(x),this.camSnap=!1):this.camera.position.lerp(x,1-Math.exp(-(this.aiming?18:12)*e)),this.camera.lookAt(this.camera.position.x+s,this.camera.position.y+r,this.camera.position.z+o);const g=this.aiming?52:60;this.camera.fov+=(g-this.camera.fov)*(1-Math.exp(-7*e))}if(this.shake>0){const s=this.shake*(i?.35:.24);this.camera.position.x+=(Math.random()-.5)*s,this.camera.position.y+=(Math.random()-.5)*s*.7,this.camera.position.z+=(Math.random()-.5)*s}this.camera.updateProjectionMatrix()}_updateTitleCamera(e){const t=Math.sin(e*.058),n=-104+Math.sin(e*.05)*19,i=675+Math.cos(e*.075)*2.2,s=7.3+Math.sin(e*.11)*.4;this.camera.position.set(i,s,n),this.camera.lookAt(600+t*2.2,9.5+Math.sin(e*.08)*.35,n+90),Math.abs(this.camera.fov-56)>.1&&(this.camera.fov+=(56-this.camera.fov)*.1,this.camera.updateProjectionMatrix()),this.titleFocus.x=622,this.titleFocus.z=n+58}_updatePrompt(){const e=this.vehicles.current;if(e){Math.abs(e.speed)<=7.5?this.ui.setPrompt("F",`下车 · ${e.name}`):this.ui.setPrompt(null,null);return}const t=this.player,n=this.vehicles.nearestEnterable(t.x,t.z,3.55);if(n){const i=n.ai==="traffic"||n.ai==="police"||n.driver&&n.ai!=="parked"&&n.ai!=="wreck";this.ui.setPrompt("F",i?`抢车 · ${n.name}`:`上车 · ${n.name}`)}else this.ui.setPrompt(null,null)}populateAroundPlayer(){const e=this.player;for(const t of this.vehicles.traffic.slice())this.vehicles.remove(t);for(const t of this.vehicles.police.slice())this.vehicles.remove(t);this.vehicles.police.length=0,this.vehicles.fillTraffic(27,24,130,!0);for(const t of this.peds.peds)t.active&&t.style==="civ"&&!t.isMugger&&!t.reserved&&this.peds.deactivate(t);for(let t=0;t<68;t++)this.peds.spawnCivNear(e.x,e.z,10,95)}startGame(e=!1){this.audio.start();const t=e?Ma():null;if(this.gameStarted=!0,this.player.x=-462,this.player.z=216,this.player.heading=Math.PI/2,this.player.vx=0,this.player.vz=0,this.player.speed=0,this.player.health=100,this.player.alive=!0,this.player.armor=50,this.player.onFoot=!0,this.player.jumpY=0,this.player.vy=0,this.player.onGround=!0,this.player.invulnerable=1.2,this.player.hurtCooldown=0,this.wantedLevel=0,this.heat=0,this.shake=0,this.camSnap=!0,this.camYaw=-Math.PI/2+.24,this.camPitch=.21,t)this.money=Math.max(0,Number(t.money)||0),this.ammo=Math.max(0,Math.min(180,Number(t.ammo)||0)),this.player.armor=Math.max(0,Math.min(100,Number(t.armor??50))),this.stats={missionsDone:0,kills:0,carjacks:0,earned:0,eventsDone:0,timePlayed:0,...t.stats||{}},this.missions.startFromSave(t);else{this.money=500,this.ammo=72,this.player.armor=50,this.stats={missionsDone:0,kills:0,carjacks:0,earned:0,eventsDone:0,timePlayed:0},this.missions.resetForNewGame();try{localStorage.removeItem(Gs)}catch{}}this.events.reset(),this.events.cooldown=11,this.vehicles.current=null,this.vehicles.releasePolice(),this.ui.hideStart(),this.ui.setPause(!1),this.ui.showWasted(!1),this.ui.missionCompleteHide(),this.ui.phoneCall(!1),this.ui.cashShown=-1,this.ui.wantedShown=-1,this.ui.lastHp=-1,this.ui.lastAr=-1,this.ui.lastAmmo=-1,this.ui.lastMissionSig="",this.ui.lastEventsSig="",this.ui.lastPromptSig="",this.ui.resetDistrict(),this.ui.setRadio(this.audio.getStation().name),this.ui.setCrosshair(!1),this.ui.setDragHint(!1),this.ui.setMuteLabel(this.audio.muted),this.state="playing",this.populateAroundPlayer(),t?this.ui.toast(`继续游戏 · 第 ${Math.min(this.missions.index+1,zn.length)} 章 · 现金 $${this.money.toLocaleString("en-US")}`,"mission",3200):this.ui.toast("欢迎回到霓虹港 · 洛拉很快会打来","mission",3e3),this.saveGame(),this.requestLock()}pause(){if(this.state!=="playing")return;if(this.state="paused",this._clearHeldInput(),this.aiming=!1,this.ui.setCrosshair(!1),this.ui.setPrompt(null,null),this.ui.lastPromptSig="",this.audio.setEngine(!1,0,0),this.audio.updateSiren(!1,0),document.pointerLockElement)try{document.exitPointerLock()}catch{}this.saveGame();const e=this.missions.getHud();this.ui.setPause(!0,{title:e?e.title:(this.missions.storyDone,"自由漫游"),money:this.money,detail:this.wantedLevel>0?`通缉 ${"★".repeat(this.wantedLevel)}`:"洛拉的电话随时会响"}),this.ui.setMuteLabel(this.audio.muted)}resume(){this.state==="paused"&&(this.audio.start(),this.state="playing",this.ui.setPause(!1),this._clearHeldInput(),this.camSnap=!1,this.requestLock(),this.lastResumeAt=performance.now())}restart(){try{localStorage.removeItem(Gs)}catch{}window.location.reload()}_resize(){const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}frame(e,t){if(this.elapsed=t,this.state==="title"){this._updateTitleCamera(t),this.city.update(t,this.camera),this.vehicles.update(e,t,Cr,!1),this.peds.update(e,t,{pos:this.titleFocus,alive:!1}),this._syncMarkers([],t),this._updateEffects(e),this.renderer.render(this.scene,this.camera);return}if(this.state==="paused"){this.renderer.render(this.scene,this.camera);return}if(this.state==="respawning"){this.respawnTimer-=e,this.city.update(t,this.camera),this.vehicles.update(e,t,Cr,!1),this.peds.update(e,t,{pos:{x:this.player.x,z:this.player.z},alive:!1}),this._updateEffects(e),this.respawnTimer<=0&&this._respawn(),this._syncMarkers([],t),this.camYaw+=e*.22;const n=new U(Math.sin(this.camYaw)*6.5,3.8,Math.cos(this.camYaw)*6.5),i=new U(this.player.x+n.x,n.y+.6,this.player.z+n.z);this.camera.position.lerp(i,1-Math.exp(-2*e)),this.camera.lookAt(this.player.x,1,this.player.z),this.camera.fov!==56&&(this.camera.fov+=(56-this.camera.fov)*.08),this.camera.updateProjectionMatrix(),this.renderer.render(this.scene,this.camera);return}this.state==="playing"&&this._updatePlaying(e,t)}_updatePlaying(e,t){const n=this.player,i=this.vehicles.current;n.invulnerable>0&&(n.invulnerable-=Math.max(0,e)),n.hurtCooldown>0&&(n.hurtCooldown-=Math.max(0,e)),i?(i.waterGuard>0&&(i.waterGuard-=e),tl(n,i)):this._moveOnFoot(e),this._updateAimShoot(e);const s=i?this._vehicleInput():Cr;if(this.vehicles.update(e,t,s,!!i),this.state!=="playing"){this.city.update(t,this.camera),this._updateEffects(e),this.renderer.render(this.scene,this.camera);return}const r=this.vehicles.current;if(this.audio.setEngine(!!r,r?Math.abs(r.speed):0,r&&r.throttleInput||0),r&&(tl(n,r),this.peds.checkVehicleHits(r,(l,c)=>this.onPlayerHitPed(l,c))),this.peds.update(e,t,{pos:r?{x:r.pos.x,z:r.pos.z}:{x:n.x,z:n.z},alive:n.alive}),this.state!=="playing"){this.city.update(t,this.camera),this._updateEffects(e),this.renderer.render(this.scene,this.camera);return}this._updateFootVehicleContacts(e),this._updatePoliceFoot(e),this._updateWanted(e),this.missions.update(e),this.events.update(e,t),this._updateSirenAudio(e),this.stats.timePlayed+=e,this.saveTimer+=e,this.saveTimer>25&&(this.saveTimer=0,this.saveGame()),this._updatePlayerVisual(e,t),this._updateCamera(e,t);const o=[...this.missions.getMarkers(),...this.events.getMarkers()];this._syncMarkers(o,t),this._updatePrompt(),this.city.update(t,this.camera),this._updateEffects(e),this._adaptQuality(e),this.renderer.render(this.scene,this.camera)}_updateSirenAudio(e){if(this.wantedLevel<=0){this.audio.updateSiren(!1,0);return}const t=this.getPlayerPos();let n=999;for(const i of this.vehicles.police)n=Math.min(n,Math.hypot(i.pos.x-t.x,i.pos.z-t.z));this.audio.updateSiren(n<125,Li(1-n/125,0,1)*.095)}_adaptQuality(e){if(!document.hidden&&(this.fpsAccum+=e,this.fpsFrames++,this.fpsFrames>=150)){const t=this.fpsAccum/this.fpsFrames;if(this.fpsAccum=0,this.fpsFrames=0,t>.034&&this.qualityLevel>0){this.qualityLevel=0;const n=window.innerWidth,i=window.innerHeight;this.dpr=1,this.renderer.setPixelRatio(1),this.renderer.setSize(n,i),this.vehicles.targetTraffic=21,this.peds.targetCiv=58;for(const s of this.vehicles.traffic.slice(21))this.vehicles.remove(s);this.ui.toast("已自动切换至流畅模式 · 降低分辨率与部分人流密度","info",2600)}}}}function tl(a,e){a.x=e.pos.x,a.z=e.pos.z,a.heading=e.heading,a.onFoot=!1,a.jumpY=0,a.moveSpeed=0}const Lt=new am,jt=new om;let Xt=null;async function Cm(){try{await Promise.all([document.fonts.load('400 80px "Bebas Neue"',"NEON HARBOR"),document.fonts.load('italic 400 80px "Bebas Neue"',"AFTERGLOW"),document.fonts.load('600 16px "MiSans"',"霓虹港")]),await document.fonts.ready}catch{}}async function Pm(){await Cm();try{Xt=new Rm(Lt,jt)}catch(l){console.error("Neon Harbor failed to start",l),Lt.startBtnLabel.textContent="启动失败 —— 请刷新或更换 Chrome / Edge 浏览器";const c=document.createElement("div");c.style.cssText="margin-top:10px;color:#ffb1bc;font-size:12px;max-width:420px;line-height:1.6;",c.textContent="需要支持 WebGL 2 的桌面浏览器。错误信息："+(l?.message||l),Lt.startBtn.parentElement.appendChild(c);return}window.__NEON__={game:Xt,ui:Lt,audio:jt},Lt.showStart(!!Ma()),Lt.setReady(!!Ma()),Lt.setMuteLabel(!1);const a=l=>{Xt&&(jt.ui(),Xt.startGame(l))};Lt.startBtn.addEventListener("click",()=>a(!1)),Lt.continueBtn.addEventListener("click",()=>a(!0)),document.getElementById("title-mute-btn").addEventListener("click",l=>{l.stopPropagation(),jt.start(),jt.setMuted(!jt.muted),Lt.setMuteLabel(jt.muted)}),document.getElementById("resume-btn").addEventListener("click",()=>{jt.ui(),Xt.resume()}),document.getElementById("pause-mute-btn").addEventListener("click",()=>{jt.start(),jt.setMuted(!jt.muted),Lt.setMuteLabel(jt.muted)});let e=!1,t=null;document.getElementById("restart-btn").addEventListener("click",l=>{const c=l.currentTarget,h=c.querySelector(".btn-main");e?(clearTimeout(t),Xt.restart()):(e=!0,h.textContent="再点一次 · 确认清除存档",t=setTimeout(()=>{e=!1,h.textContent="清除存档并重新开始"},3200))}),window.addEventListener("keydown",l=>{Lt.startScreen.style.display==="none"||Lt.startScreen.classList.contains("leaving")||(l.code==="Enter"||l.code==="NumpadEnter")&&!Lt.startBtn.disabled&&(l.preventDefault(),a(!1))}),document.getElementById("viewport").addEventListener("click",()=>{Xt.state==="playing"&&!Xt.pointerLockFailed&&!Xt.pointerLocked&&Xt.requestLock()});let n=performance.now(),i=performance.now();function s(l){requestAnimationFrame(s);let c=(l-n)/1e3;n=l,c<=0&&(c=.016),c>.06&&(c=.06);const h=(l-i)/1e3;o(()=>Xt.frame(c,h)),Xt.state!=="paused"&&o(()=>Lt.update(c))}let r=0;function o(l){try{l()}catch(c){const h=performance.now();h-r>1400&&(r=h,console.error("[NEON HARBOR] runtime error",c))}}requestAnimationFrame(s),window.__neon={start:(l=!1)=>a(l),game:()=>Xt}}Pm();

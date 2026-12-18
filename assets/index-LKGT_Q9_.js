(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Ur="180",cc=0,no=1,hc=2,wl=1,dc=2,Rn=3,Xn=0,kt=1,yt=2,Hn=0,Ui=1,ri=2,io=3,so=4,fc=5,si=100,uc=101,pc=102,mc=103,gc=104,xc=200,_c=201,Mc=202,vc=203,Xa=204,Ya=205,yc=206,Sc=207,bc=208,wc=209,Ec=210,Tc=211,Ac=212,Rc=213,Cc=214,qa=0,$a=1,Ka=2,Oi=3,ja=4,Za=5,Ja=6,Qa=7,El=0,Pc=1,Lc=2,Gn=0,Ic=1,Dc=2,zc=3,Tl=4,Uc=5,Nc=6,Fc=7,Al=300,ki=301,Bi=302,er=303,tr=304,na=306,Vn=1e3,sn=1001,nr=1002,Jt=1003,Oc=1004,gs=1005,xn=1006,oa=1007,oi=1008,vn=1009,Rl=1010,Cl=1011,os=1012,Nr=1013,ci=1014,_n=1015,fs=1016,Fr=1017,Or=1018,ls=1020,Pl=35902,Ll=35899,Il=1021,Dl=1022,dn=1023,cs=1026,hs=1027,kr=1028,Br=1029,zl=1030,Hr=1031,Gr=1033,Vs=33776,Ws=33777,Xs=33778,Ys=33779,ir=35840,sr=35841,ar=35842,rr=35843,or=36196,lr=37492,cr=37496,hr=37808,dr=37809,fr=37810,ur=37811,pr=37812,mr=37813,gr=37814,xr=37815,_r=37816,Mr=37817,vr=37818,yr=37819,Sr=37820,br=37821,wr=36492,Er=36494,Tr=36495,Ar=36283,Rr=36284,Cr=36285,Pr=36286,kc=3200,Bc=3201,Ul=0,Hc=1,kn="",Wt="srgb",Hi="srgb-linear",js="linear",ot="srgb",ui=7680,ao=519,Gc=512,Vc=513,Wc=514,Nl=515,Xc=516,Yc=517,qc=518,$c=519,ro=35044,oo=35048,lo="300 es",Mn=2e3,Zs=2001;class Vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],la=Math.PI/180,Lr=180/Math.PI;function us(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[r&255]+Ct[r>>8&255]+Ct[r>>16&255]+Ct[r>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function je(r,e,t){return Math.max(e,Math.min(t,r))}function Kc(r,e){return(r%e+e)%e}function ca(r,e,t){return(1-t)*r+t*e}function $i(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ht(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class qe{constructor(e=0,t=0){qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[a+0],f=s[a+1],m=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-o;const p=l*u+c*f+h*m+d*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const w=Math.sqrt(_),T=Math.atan2(w,p*y);g=Math.sin(g*T)/w,o=Math.sin(o*T)/w}const v=o*y;if(l=l*g+u*v,c=c*g+f*v,h=h*g+m*v,d=d*g+x*v,g===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),f=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(co.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(co.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ha.copy(this).projectOnVector(e),this.sub(ha)}reflect(e){return this.sub(ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ha=new D,co=new Yn;class He{constructor(e,t,n,i,s,a,o,l,c){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],_=i[4],v=i[7],w=i[2],T=i[5],A=i[8];return s[0]=a*x+o*y+l*w,s[3]=a*g+o*_+l*T,s[6]=a*p+o*v+l*A,s[1]=c*x+h*y+d*w,s[4]=c*g+h*_+d*T,s[7]=c*p+h*v+d*A,s[2]=u*x+f*y+m*w,s[5]=u*g+f*_+m*T,s[8]=u*p+f*v+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(da.makeScale(e,t)),this}rotate(e){return this.premultiply(da.makeRotation(-e)),this}translate(e,t){return this.premultiply(da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const da=new He;function Fl(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Js(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function jc(){const r=Js("canvas");return r.style.display="block",r}const ho={};function ds(r){r in ho||(ho[r]=!0,console.warn(r))}function Zc(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const fo=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uo=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jc(){const r={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?js:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Hi]:{primaries:e,whitePoint:n,transfer:js,toXYZ:fo,fromXYZ:uo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:fo,fromXYZ:uo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),r}const nt=Jc();function Pn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ni(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let pi;class Qc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pi===void 0&&(pi=Js("canvas")),pi.width=e.width,pi.height=e.height;const i=pi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=pi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Js("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Pn(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eh=0;class Vr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(fa(i[a].image)):s.push(fa(i[a]))}else s=fa(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function fa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Qc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let th=0;const ua=new D;class It extends Vi{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=sn,i=sn,s=xn,a=oi,o=dn,l=vn,c=It.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=us(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case sn:e.x=e.x<0?0:1;break;case nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case sn:e.y=e.y<0?0:1;break;case nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Al;It.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,i=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,v=(f+1)/2,w=(p+1)/2,T=(h+u)/4,A=(d+x)/4,C=(m+g)/4;return _>v&&_>w?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=T/n,s=A/n):v>w?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=C/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=A/s,i=C/s),this.set(n,i,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nh extends Vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const i={width:e,height:t,depth:n.depth},s=new It(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ol extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ih extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class di{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rn):rn.fromBufferAttribute(s,a),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xs.copy(n.boundingBox)),xs.applyMatrix4(e.matrixWorld),this.union(xs)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ki),_s.subVectors(this.max,Ki),mi.subVectors(e.a,Ki),gi.subVectors(e.b,Ki),xi.subVectors(e.c,Ki),Ln.subVectors(gi,mi),In.subVectors(xi,gi),Kn.subVectors(mi,xi);let t=[0,-Ln.z,Ln.y,0,-In.z,In.y,0,-Kn.z,Kn.y,Ln.z,0,-Ln.x,In.z,0,-In.x,Kn.z,0,-Kn.x,-Ln.y,Ln.x,0,-In.y,In.x,0,-Kn.y,Kn.x,0];return!pa(t,mi,gi,xi,_s)||(t=[1,0,0,0,1,0,0,0,1],!pa(t,mi,gi,xi,_s))?!1:(Ms.crossVectors(Ln,In),t=[Ms.x,Ms.y,Ms.z],pa(t,mi,gi,xi,_s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Sn=[new D,new D,new D,new D,new D,new D,new D,new D],rn=new D,xs=new di,mi=new D,gi=new D,xi=new D,Ln=new D,In=new D,Kn=new D,Ki=new D,_s=new D,Ms=new D,jn=new D;function pa(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){jn.fromArray(r,s);const o=i.x*Math.abs(jn.x)+i.y*Math.abs(jn.y)+i.z*Math.abs(jn.z),l=e.dot(jn),c=t.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const sh=new di,ji=new D,ma=new D;class Wi{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ji.subVectors(e,this.center);const t=ji.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ji,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ji.copy(e.center).add(ma)),this.expandByPoint(ji.copy(e.center).sub(ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const bn=new D,ga=new D,vs=new D,Dn=new D,xa=new D,ys=new D,_a=new D;class kl{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ga.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),Dn.copy(this.origin).sub(ga);const s=e.distanceTo(t)*.5,a=-this.direction.dot(vs),o=Dn.dot(this.direction),l=-Dn.dot(vs),c=Dn.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ga).addScaledVector(vs,u),f}intersectSphere(e,t){bn.subVectors(e.center,this.origin);const n=bn.dot(this.direction),i=bn.dot(bn)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,i,s){xa.subVectors(t,e),ys.subVectors(n,e),_a.crossVectors(xa,ys);let a=this.direction.dot(_a),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Dn.subVectors(this.origin,e);const l=o*this.direction.dot(ys.crossVectors(Dn,ys));if(l<0)return null;const c=o*this.direction.dot(xa.cross(Dn));if(c<0||l+c>a)return null;const h=-o*Dn.dot(_a);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,n,i,s,a,o,l,c,h,d,u,f,m,x,g){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,d,u,f,m,x,g)}set(e,t,n,i,s,a,o,l,c,h,d,u,f,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/_i.setFromMatrixColumn(e,0).length(),s=1/_i.setFromMatrixColumn(e,1).length(),a=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,f=a*d,m=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,m=o*h,x=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){const u=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ah,e,rh)}lookAt(e,t,n){const i=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),zn.crossVectors(n,qt),zn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),zn.crossVectors(n,qt)),zn.normalize(),Ss.crossVectors(qt,zn),i[0]=zn.x,i[4]=Ss.x,i[8]=qt.x,i[1]=zn.y,i[5]=Ss.y,i[9]=qt.y,i[2]=zn.z,i[6]=Ss.z,i[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],w=n[15],T=i[0],A=i[4],C=i[8],S=i[12],M=i[1],R=i[5],I=i[9],U=i[13],B=i[2],W=i[6],H=i[10],q=i[14],V=i[3],ie=i[7],fe=i[11],Se=i[15];return s[0]=a*T+o*M+l*B+c*V,s[4]=a*A+o*R+l*W+c*ie,s[8]=a*C+o*I+l*H+c*fe,s[12]=a*S+o*U+l*q+c*Se,s[1]=h*T+d*M+u*B+f*V,s[5]=h*A+d*R+u*W+f*ie,s[9]=h*C+d*I+u*H+f*fe,s[13]=h*S+d*U+u*q+f*Se,s[2]=m*T+x*M+g*B+p*V,s[6]=m*A+x*R+g*W+p*ie,s[10]=m*C+x*I+g*H+p*fe,s[14]=m*S+x*U+g*q+p*Se,s[3]=y*T+_*M+v*B+w*V,s[7]=y*A+_*R+v*W+w*ie,s[11]=y*C+_*I+v*H+w*fe,s[15]=y*S+_*U+v*q+w*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*f-n*l*f)+x*(+t*l*f-t*c*u+s*a*u-i*a*f+i*c*h-s*l*h)+g*(+t*c*d-t*o*f-s*a*d+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-t*l*d+t*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=d*g*c-x*u*c+x*l*f-o*g*f-d*l*p+o*u*p,_=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,v=h*x*c-m*d*c+m*o*f-a*x*f-h*o*p+a*d*p,w=m*d*l-h*x*l-m*o*u+a*x*u+h*o*g-a*d*g,T=t*y+n*_+i*v+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=y*A,e[1]=(x*u*s-d*g*s-x*i*f+n*g*f+d*i*p-n*u*p)*A,e[2]=(o*g*s-x*l*s+x*i*c-n*g*c-o*i*p+n*l*p)*A,e[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*f-n*l*f)*A,e[4]=_*A,e[5]=(h*g*s-m*u*s+m*i*f-t*g*f-h*i*p+t*u*p)*A,e[6]=(m*l*s-a*g*s-m*i*c+t*g*c+a*i*p-t*l*p)*A,e[7]=(a*u*s-h*l*s+h*i*c-t*u*c-a*i*f+t*l*f)*A,e[8]=v*A,e[9]=(m*d*s-h*x*s-m*n*f+t*x*f+h*n*p-t*d*p)*A,e[10]=(a*x*s-m*o*s+m*n*c-t*x*c-a*n*p+t*o*p)*A,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*f-t*o*f)*A,e[12]=w*A,e[13]=(h*x*i-m*d*i+m*n*u-t*x*u-h*n*g+t*d*g)*A,e[14]=(m*o*i-a*x*i-m*n*l+t*x*l+a*n*g-t*o*g)*A,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*u+t*o*u)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,m=s*d,x=a*h,g=a*d,p=o*d,y=l*c,_=l*h,v=l*d,w=n.x,T=n.y,A=n.z;return i[0]=(1-(x+p))*w,i[1]=(f+v)*w,i[2]=(m-_)*w,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(u+p))*T,i[6]=(g+y)*T,i[7]=0,i[8]=(m+_)*A,i[9]=(g-y)*A,i[10]=(1-(u+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=_i.set(i[0],i[1],i[2]).length();const a=_i.set(i[4],i[5],i[6]).length(),o=_i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],on.copy(this);const c=1/s,h=1/a,d=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,t.setFromRotationMatrix(on),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Mn,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===Mn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Zs)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Mn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===Mn)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===Zs)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const _i=new D,on=new it,ah=new D(0,0,0),rh=new D(1,1,1),zn=new D,Ss=new D,qt=new D,po=new it,mo=new Yn;class an{constructor(e=0,t=0,n=0,i=an.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return po.makeRotationFromQuaternion(e),this.setFromRotationMatrix(po,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mo.setFromEuler(this),this.setFromQuaternion(mo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class Bl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oh=0;const go=new D,Mi=new Yn,wn=new it,bs=new D,Zi=new D,lh=new D,ch=new Yn,xo=new D(1,0,0),_o=new D(0,1,0),Mo=new D(0,0,1),vo={type:"added"},hh={type:"removed"},vi={type:"childadded",child:null},Ma={type:"childremoved",child:null};class xt extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new D,t=new an,n=new Yn,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new He}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.premultiply(Mi),this}rotateX(e){return this.rotateOnAxis(xo,e)}rotateY(e){return this.rotateOnAxis(_o,e)}rotateZ(e){return this.rotateOnAxis(Mo,e)}translateOnAxis(e,t){return go.copy(e).applyQuaternion(this.quaternion),this.position.add(go.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xo,e)}translateY(e){return this.translateOnAxis(_o,e)}translateZ(e){return this.translateOnAxis(Mo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bs.copy(e):bs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Zi,bs,this.up):wn.lookAt(bs,Zi,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),Mi.setFromRotationMatrix(wn),this.quaternion.premultiply(Mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vo),vi.child=e,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hh),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vo),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,e,lh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,ch,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}xt.DEFAULT_UP=new D(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new D,En=new D,va=new D,Tn=new D,yi=new D,Si=new D,yo=new D,ya=new D,Sa=new D,ba=new D,wa=new lt,Ea=new lt,Ta=new lt;class hn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ln.subVectors(e,t),i.cross(ln);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ln.subVectors(i,t),En.subVectors(n,t),va.subVectors(e,t);const a=ln.dot(ln),o=ln.dot(En),l=ln.dot(va),c=En.dot(En),h=En.dot(va),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return wa.setScalar(0),Ea.setScalar(0),Ta.setScalar(0),wa.fromBufferAttribute(e,t),Ea.fromBufferAttribute(e,n),Ta.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(wa,s.x),a.addScaledVector(Ea,s.y),a.addScaledVector(Ta,s.z),a}static isFrontFacing(e,t,n,i){return ln.subVectors(n,t),En.subVectors(e,t),ln.cross(En).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),En.subVectors(this.a,this.b),ln.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return hn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;yi.subVectors(i,n),Si.subVectors(s,n),ya.subVectors(e,n);const l=yi.dot(ya),c=Si.dot(ya);if(l<=0&&c<=0)return t.copy(n);Sa.subVectors(e,i);const h=yi.dot(Sa),d=Si.dot(Sa);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(yi,a);ba.subVectors(e,s);const f=yi.dot(ba),m=Si.dot(ba);if(m>=0&&f<=m)return t.copy(s);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Si,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return yo.subVectors(s,i),o=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(yo,o);const p=1/(g+x+u);return a=x*p,o=u*p,t.copy(n).addScaledVector(yi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Aa(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=Kc(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Aa(a,s,e+1/3),this.g=Aa(a,s,e),this.b=Aa(a,s,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t=Wt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=Hl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return nt.workingToColorSpace(Pt.copy(this),e),Math.round(je(Pt.r*255,0,255))*65536+Math.round(je(Pt.g*255,0,255))*256+Math.round(je(Pt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Pt.copy(this),t);const n=Pt.r,i=Pt.g,s=Pt.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Wt){nt.workingToColorSpace(Pt.copy(this),e);const t=Pt.r,n=Pt.g,i=Pt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(ws);const n=ca(Un.h,ws.h,t),i=ca(Un.s,ws.s,t),s=ca(Un.l,ws.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pt=new Ye;Ye.NAMES=Hl;let dh=0;class Xi extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Ui,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=Ya,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ya&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ao&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Be extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new D,Es=new qe;let fh=0;class Dt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ro,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Es.fromBufferAttribute(this,t),Es.applyMatrix3(e),this.setXY(t,Es.x,Es.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ro&&(e.usage=this.usage),e}}class Gl extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vl extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let uh=0;const tn=new it,Ra=new xt,bi=new D,$t=new di,Ji=new di,Tt=new D;class Rt extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fl(e)?Vl:Gl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Ra.lookAt(e),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];$t.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ji.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors($t.min,Ji.min),$t.expandByPoint(Tt),Tt.addVectors($t.max,Ji.max),$t.expandByPoint(Tt)):($t.expandByPoint(Ji.min),$t.expandByPoint(Ji.max))}$t.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Tt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Tt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tt.fromBufferAttribute(o,c),l&&(bi.fromBufferAttribute(e,c),Tt.add(bi)),i=Math.max(i,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;const c=new D,h=new D,d=new D,u=new qe,f=new qe,m=new qe,x=new D,g=new D;function p(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,C),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,M),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),o[C].add(x),o[S].add(x),o[M].add(x),l[C].add(g),l[S].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,S=y.length;C<S;++C){const M=y[C],R=M.start,I=M.count;for(let U=R,B=R+I;U<B;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new D,v=new D,w=new D,T=new D;function A(C){w.fromBufferAttribute(i,C),T.copy(w);const S=o[C];_.copy(S),_.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(T,S);const R=v.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,R)}for(let C=0,S=y.length;C<S;++C){const M=y[C],R=M.start,I=M.count;for(let U=R,B=R+I;U<B;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Dt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const So=new it,Zn=new kl,Ts=new Wi,bo=new D,As=new D,Rs=new D,Cs=new D,Ca=new D,Ps=new D,wo=new D,Ls=new D;class z extends xt{constructor(e=new Rt,t=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){Ps.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(Ca.fromBufferAttribute(d,e),a?Ps.addScaledVector(Ca,h):Ps.addScaledVector(Ca.sub(t),h))}t.add(Ps)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(s),Zn.copy(e.ray).recast(e.near),!(Ts.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Ts,bo)===null||Zn.origin.distanceToSquared(bo)>(e.far-e.near)**2))&&(So.copy(s).invert(),Zn.copy(e.ray).applyMatrix4(So),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){const T=o.getX(v),A=o.getX(v+1),C=o.getX(v+2);i=Is(this,p,e,n,c,h,d,T,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const y=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);i=Is(this,a,e,n,c,h,d,y,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){const T=v,A=v+1,C=v+2;i=Is(this,p,e,n,c,h,d,T,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const y=g,_=g+1,v=g+2;i=Is(this,a,e,n,c,h,d,y,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function ph(r,e,t,n,i,s,a,o){let l;if(e.side===kt?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===Xn,o),l===null)return null;Ls.copy(o),Ls.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Ls);return c<t.near||c>t.far?null:{distance:c,point:Ls.clone(),object:r}}function Is(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,As),r.getVertexPosition(l,Rs),r.getVertexPosition(c,Cs);const h=ph(r,e,t,n,As,Rs,Cs,wo);if(h){const d=new D;hn.getBarycoord(wo,As,Rs,Cs,d),i&&(h.uv=hn.getInterpolatedAttribute(i,o,l,c,d,new qe)),s&&(h.uv1=hn.getInterpolatedAttribute(s,o,l,c,d,new qe)),a&&(h.normal=hn.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};hn.getNormal(As,Rs,Cs,u.normal),h.face=u,h.barycoord=d}return h}class Z extends Rt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function m(x,g,p,y,_,v,w,T,A,C,S){const M=v/A,R=w/C,I=v/2,U=w/2,B=T/2,W=A+1,H=C+1;let q=0,V=0;const ie=new D;for(let fe=0;fe<H;fe++){const Se=fe*R-U;for(let Ge=0;Ge<W;Ge++){const Ze=Ge*M-I;ie[x]=Ze*y,ie[g]=Se*_,ie[p]=B,c.push(ie.x,ie.y,ie.z),ie[x]=0,ie[g]=0,ie[p]=T>0?1:-1,h.push(ie.x,ie.y,ie.z),d.push(Ge/A),d.push(1-fe/C),q+=1}}for(let fe=0;fe<C;fe++)for(let Se=0;Se<A;Se++){const Ge=u+Se+W*fe,Ze=u+Se+W*(fe+1),ht=u+(Se+1)+W*(fe+1),Je=u+(Se+1)+W*fe;l.push(Ge,Ze,Je),l.push(Ze,ht,Je),V+=6}o.addGroup(f,V,S),f+=V,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Z(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Gi(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ft(r){const e={};for(let t=0;t<r.length;t++){const n=Gi(r[t]);for(const i in n)e[i]=n[i]}return e}function mh(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Wl(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const gh={clone:Gi,merge:Ft};var xh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xh,this.fragmentShader=_h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=mh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Xl extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Nn=new D,Eo=new qe,To=new qe;class Zt extends Xl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,Eo,To),t.subVectors(To,Eo)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(la*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const wi=-90,Ei=1;class Mh extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Zt(wi,Ei,e,t);i.layers=this.layers,this.add(i);const s=new Zt(wi,Ei,e,t);s.layers=this.layers,this.add(s);const a=new Zt(wi,Ei,e,t);a.layers=this.layers,this.add(a);const o=new Zt(wi,Ei,e,t);o.layers=this.layers,this.add(o);const l=new Zt(wi,Ei,e,t);l.layers=this.layers,this.add(l);const c=new Zt(wi,Ei,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Yl extends It{constructor(e=[],t=ki,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vh extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Z(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Hn});s.uniforms.tEquirect.value=t;const a=new z(i,s),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=xn),new Mh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class ft extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yh={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yh)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Wr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new Wr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Sh extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class bh extends It{constructor(e=null,t=1,n=1,i,s,a,o,l,c=Jt,h=Jt,d,u){super(null,a,o,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ao extends Dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ti=new it,Ro=new it,Ds=[],Co=new di,wh=new it,Qi=new z,es=new Wi;class cn extends z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ti),Co.copy(e.boundingBox).applyMatrix4(Ti),this.boundingBox.union(Co)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ti),es.copy(e.boundingSphere).applyMatrix4(Ti),this.boundingSphere.union(es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Qi.geometry=this.geometry,Qi.material=this.material,Qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),es.copy(this.boundingSphere),es.applyMatrix4(n),e.ray.intersectsSphere(es)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ti),Ro.multiplyMatrices(n,Ti),Qi.matrixWorld=Ro,Qi.raycast(e,Ds);for(let a=0,o=Ds.length;a<o;a++){const l=Ds[a];l.instanceId=s,l.object=this,t.push(l)}Ds.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bh(new Float32Array(i*this.count),i,this.count,kr,_n));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const La=new D,Eh=new D,Th=new He;class ni{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=La.subVectors(n,t).cross(Eh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(La),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Th.getNormalMatrix(e),i=this.coplanarPoint(La).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new Wi,Ah=new qe(.5,.5),zs=new D;class Xr{constructor(e=new ni,t=new ni,n=new ni,i=new ni,s=new ni,a=new ni){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],y=s[12],_=s[13],v=s[14],w=s[15];if(i[0].setComponents(c-a,f-h,p-m,w-y).normalize(),i[1].setComponents(c+a,f+h,p+m,w+y).normalize(),i[2].setComponents(c+o,f+d,p+x,w+_).normalize(),i[3].setComponents(c-o,f-d,p-x,w-_).normalize(),n)i[4].setComponents(l,u,g,v).normalize(),i[5].setComponents(c-l,f-u,p-g,w-v).normalize();else if(i[4].setComponents(c-l,f-u,p-g,w-v).normalize(),t===Mn)i[5].setComponents(c+l,f+u,p+g,w+v).normalize();else if(t===Zs)i[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){Jn.center.set(0,0,0);const t=Ah.distanceTo(e.center);return Jn.radius=.7071067811865476+t,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(zs.x=i.normal.x>0?e.max.x:e.min.x,zs.y=i.normal.y>0?e.max.y:e.min.y,zs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ql extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qs=new D,ea=new D,Po=new it,ts=new kl,Us=new Wi,Ia=new D,Lo=new D;class Rh extends xt{constructor(e=new Rt,t=new ql){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Qs.fromBufferAttribute(t,i-1),ea.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Qs.distanceTo(ea);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(i),Us.radius+=s,e.ray.intersectsSphere(Us)===!1)return;Po.copy(i).invert(),ts.copy(e.ray).applyMatrix4(Po);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){const p=h.getX(x),y=h.getX(x+1),_=Ns(this,e,ts,l,p,y,x);_&&t.push(_)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=Ns(this,e,ts,l,x,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){const p=Ns(this,e,ts,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Ns(this,e,ts,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ns(r,e,t,n,i,s,a){const o=r.geometry.attributes.position;if(Qs.fromBufferAttribute(o,i),ea.fromBufferAttribute(o,s),t.distanceSqToSegment(Qs,ea,Ia,Lo)>n)return;Ia.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Ia);if(!(c<e.near||c>e.far))return{distance:c,point:Lo.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Io=new D,Do=new D;class Ch extends Rh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Io.fromBufferAttribute(t,i),Do.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Io.distanceTo(Do);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ph extends It{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $l extends It{constructor(e,t,n=ci,i,s,a,o=Jt,l=Jt,c,h=cs,d=1){if(h!==cs&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Kl extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wn extends Rt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,m=n*2+s,x=i+1,g=new D,p=new D;for(let y=0;y<=m;y++){let _=0,v=0,w=0,T=0;if(y<=n){const S=y/n,M=S*Math.PI/2;v=-h-e*Math.cos(M),w=e*Math.sin(M),T=-e*Math.cos(M),_=S*d}else if(y<=n+s){const S=(y-n)/s;v=-h+S*t,w=e,T=0,_=d+S*u}else{const S=(y-n-s)/n,M=S*Math.PI/2;v=h+e*Math.sin(M),w=e*Math.cos(M),T=e*Math.sin(M),_=d+u+S*d}const A=Math.max(0,Math.min(1,_/f));let C=0;y===0?C=.5/i:y===m&&(C=-.5/i);for(let S=0;S<=i;S++){const M=S/i,R=M*Math.PI*2,I=Math.sin(R),U=Math.cos(R);p.x=-w*U,p.y=v,p.z=w*I,o.push(p.x,p.y,p.z),g.set(-w*U,T,w*I),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+C,A)}if(y>0){const S=(y-1)*x;for(let M=0;M<i;M++){const R=S+M,I=S+M+1,U=y*x+M,B=y*x+M+1;a.push(R,I,U),a.push(I,B,U)}}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class un extends Rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new D,h=new qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xe extends Rt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let m=0;const x=[],g=n/2;let p=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function y(){const v=new D,w=new D;let T=0;const A=(t-e)/n;for(let C=0;C<=s;C++){const S=[],M=C/s,R=M*(t-e)+e;for(let I=0;I<=i;I++){const U=I/i,B=U*l+o,W=Math.sin(B),H=Math.cos(B);w.x=R*W,w.y=-M*n+g,w.z=R*H,d.push(w.x,w.y,w.z),v.set(W,A,H).normalize(),u.push(v.x,v.y,v.z),f.push(U,1-M),S.push(m++)}x.push(S)}for(let C=0;C<i;C++)for(let S=0;S<s;S++){const M=x[S][C],R=x[S+1][C],I=x[S+1][C+1],U=x[S][C+1];(e>0||S!==0)&&(h.push(M,R,U),T+=3),(t>0||S!==s-1)&&(h.push(R,I,U),T+=3)}c.addGroup(p,T,0),p+=T}function _(v){const w=m,T=new qe,A=new D;let C=0;const S=v===!0?e:t,M=v===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),m++;const R=m;for(let I=0;I<=i;I++){const B=I/i*l+o,W=Math.cos(B),H=Math.sin(B);A.x=S*H,A.y=g*M,A.z=S*W,d.push(A.x,A.y,A.z),u.push(0,M,0),T.x=W*.5+.5,T.y=H*.5*M+.5,f.push(T.x,T.y),m++}for(let I=0;I<i;I++){const U=w+I,B=R+I;v===!0?h.push(B,B+1,U):h.push(B+1,B,U),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fi extends Xe{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Fi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yr extends Rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new D,v=new D,w=new D;for(let T=0;T<t.length;T+=3)f(t[T+0],_),f(t[T+1],v),f(t[T+2],w),l(_,v,w,y)}function l(y,_,v,w){const T=w+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const S=y.clone().lerp(v,C/T),M=_.clone().lerp(v,C/T),R=T-C;for(let I=0;I<=R;I++)I===0&&C===T?A[C][I]=S:A[C][I]=S.clone().lerp(M,I/R)}for(let C=0;C<T;C++)for(let S=0;S<2*(T-C)-1;S++){const M=Math.floor(S/2);S%2===0?(u(A[C][M+1]),u(A[C+1][M]),u(A[C][M])):(u(A[C][M+1]),u(A[C+1][M+1]),u(A[C+1][M]))}}function c(y){const _=new D;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(y),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function h(){const y=new D;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];const v=g(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;a.push(v,1-w)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){const _=a[y+0],v=a[y+2],w=a[y+4],T=Math.max(_,v,w),A=Math.min(_,v,w);T>.9&&A<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function f(y,_){const v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function m(){const y=new D,_=new D,v=new D,w=new D,T=new qe,A=new qe,C=new qe;for(let S=0,M=0;S<s.length;S+=9,M+=6){y.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),T.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),w.copy(y).add(_).add(v).divideScalar(3);const R=g(w);x(T,M+0,y,R),x(A,M+2,_,R),x(C,M+4,v,R)}}function x(y,_,v,w){w<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.vertices,e.indices,e.radius,e.details)}}class qr extends Yr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qr(e.radius,e.detail)}}class De extends Rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const y=p*u-a;for(let _=0;_<c;_++){const v=_*d-s;m.push(v,-y,0),x.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const _=y+c*p,v=y+c*(p+1),w=y+1+c*(p+1),T=y+1+c*p;f.push(_,v,T),f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new De(e.width,e.height,e.widthSegments,e.heightSegments)}}class $r extends Rt{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new D,m=new qe;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const p=s+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<i;x++){const g=x*(n+1);for(let p=0;p<n;p++){const y=p+g,_=y,v=y+n+1,w=y+n+2,T=y+1;o.push(_,v,T),o.push(v,w,T)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class St extends Rt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new D,u=new D,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const T=w/t;d.x=-e*Math.cos(i+T*s)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(i+T*s)*Math.sin(a+_*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const _=h[p][y+1],v=h[p][y],w=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&f.push(_,v,T),(p!==n-1||l<Math.PI)&&f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ot extends Rt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new D,d=new D,u=new D;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const x=m/i*s,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;a.push(x,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class te extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lh extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ih extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ia extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Dh extends ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Da=new it,zo=new D,Uo=new D;class jl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;zo.setFromMatrixPosition(e.matrixWorld),t.position.copy(zo),Uo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uo),t.updateMatrixWorld(),Da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const No=new it,ns=new D,za=new D;class zh extends jl{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ns.setFromMatrixPosition(e.matrixWorld),n.position.copy(ns),za.copy(n.position),za.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(za),n.updateMatrixWorld(),i.makeTranslation(-ns.x,-ns.y,-ns.z),No.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No,n.coordinateSystem,n.reversedDepth)}}class Fo extends ia{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Zl extends Xl{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Uh extends jl{constructor(){super(new Zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Oo extends ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Nh extends ia{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Fh extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function ko(r,e,t,n){const i=Oh(n);switch(t){case Il:return r*e;case kr:return r*e/i.components*i.byteLength;case Br:return r*e/i.components*i.byteLength;case zl:return r*e*2/i.components*i.byteLength;case Hr:return r*e*2/i.components*i.byteLength;case Dl:return r*e*3/i.components*i.byteLength;case dn:return r*e*4/i.components*i.byteLength;case Gr:return r*e*4/i.components*i.byteLength;case Vs:case Ws:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Xs:case Ys:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case sr:case rr:return Math.max(r,16)*Math.max(e,8)/4;case ir:case ar:return Math.max(r,8)*Math.max(e,8)/2;case or:case lr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case cr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case hr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case dr:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case fr:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ur:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case pr:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case mr:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case gr:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case xr:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case _r:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Mr:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case vr:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case yr:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Sr:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case br:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case wr:case Er:case Tr:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ar:case Rr:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Cr:case Pr:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Oh(r){switch(r){case vn:case Rl:return{byteLength:1,components:1};case os:case Cl:case fs:return{byteLength:2,components:1};case Fr:case Or:return{byteLength:2,components:4};case ci:case Nr:case _n:return{byteLength:4,components:1};case Pl:case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ur}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ur);function Jl(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function kh(r){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Bh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hh=`#ifdef USE_ALPHAHASH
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
#endif`,Gh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yh=`#ifdef USE_AOMAP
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
#endif`,qh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$h=`#ifdef USE_BATCHING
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
#endif`,Kh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qh=`#ifdef USE_IRIDESCENCE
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
#endif`,ed=`#ifdef USE_BUMPMAP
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cd=`#define PI 3.141592653589793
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
} // validated`,hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dd=`vec3 transformedNormal = objectNormal;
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
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_d=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ad=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ld=`uniform bool receiveShadow;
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
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fd=`PhysicalMaterial material;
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
#endif`,Od=`struct PhysicalMaterial {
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
}`,kd=`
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kd=`#if defined( USE_POINTS_UV )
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
#endif`,jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`#ifdef USE_MORPHTARGETS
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
#endif`,nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,af=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cf=`#ifdef USE_NORMALMAP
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
#endif`,hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ef=`float getShadowMask() {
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
}`,Tf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Af=`#ifdef USE_SKINNING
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
#endif`,Rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cf=`#ifdef USE_SKINNING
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
#endif`,Pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,If=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Df=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hf=`uniform sampler2D t2D;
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yf=`#include <common>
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
}`,qf=`#if DEPTH_PACKING == 3200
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
}`,$f=`#define DISTANCE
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
}`,Kf=`#define DISTANCE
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`uniform float scale;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,eu=`#include <common>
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
}`,tu=`uniform vec3 diffuse;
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
}`,nu=`#define LAMBERT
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
}`,iu=`#define LAMBERT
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
}`,su=`#define MATCAP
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
}`,au=`#define MATCAP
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
}`,ru=`#define NORMAL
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
}`,ou=`#define NORMAL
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
}`,lu=`#define PHONG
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
}`,cu=`#define PHONG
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
}`,hu=`#define STANDARD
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
}`,du=`#define STANDARD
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
}`,fu=`#define TOON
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
}`,uu=`#define TOON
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
}`,pu=`uniform float size;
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
}`,mu=`uniform vec3 diffuse;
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
}`,gu=`#include <common>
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
}`,xu=`uniform vec3 color;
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
}`,_u=`uniform float rotation;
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
}`,Mu=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Bh,alphahash_pars_fragment:Hh,alphamap_fragment:Gh,alphamap_pars_fragment:Vh,alphatest_fragment:Wh,alphatest_pars_fragment:Xh,aomap_fragment:Yh,aomap_pars_fragment:qh,batching_pars_vertex:$h,batching_vertex:Kh,begin_vertex:jh,beginnormal_vertex:Zh,bsdfs:Jh,iridescence_fragment:Qh,bumpmap_pars_fragment:ed,clipping_planes_fragment:td,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:id,clipping_planes_vertex:sd,color_fragment:ad,color_pars_fragment:rd,color_pars_vertex:od,color_vertex:ld,common:cd,cube_uv_reflection_fragment:hd,defaultnormal_vertex:dd,displacementmap_pars_vertex:fd,displacementmap_vertex:ud,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:xd,envmap_fragment:_d,envmap_common_pars_fragment:Md,envmap_pars_fragment:vd,envmap_pars_vertex:yd,envmap_physical_pars_fragment:Id,envmap_vertex:Sd,fog_vertex:bd,fog_pars_vertex:wd,fog_fragment:Ed,fog_pars_fragment:Td,gradientmap_pars_fragment:Ad,lightmap_pars_fragment:Rd,lights_lambert_fragment:Cd,lights_lambert_pars_fragment:Pd,lights_pars_begin:Ld,lights_toon_fragment:Dd,lights_toon_pars_fragment:zd,lights_phong_fragment:Ud,lights_phong_pars_fragment:Nd,lights_physical_fragment:Fd,lights_physical_pars_fragment:Od,lights_fragment_begin:kd,lights_fragment_maps:Bd,lights_fragment_end:Hd,logdepthbuf_fragment:Gd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:Yd,map_pars_fragment:qd,map_particle_fragment:$d,map_particle_pars_fragment:Kd,metalnessmap_fragment:jd,metalnessmap_pars_fragment:Zd,morphinstance_vertex:Jd,morphcolor_vertex:Qd,morphnormal_vertex:ef,morphtarget_pars_vertex:tf,morphtarget_vertex:nf,normal_fragment_begin:sf,normal_fragment_maps:af,normal_pars_fragment:rf,normal_pars_vertex:of,normal_vertex:lf,normalmap_pars_fragment:cf,clearcoat_normal_fragment_begin:hf,clearcoat_normal_fragment_maps:df,clearcoat_pars_fragment:ff,iridescence_pars_fragment:uf,opaque_fragment:pf,packing:mf,premultiplied_alpha_fragment:gf,project_vertex:xf,dithering_fragment:_f,dithering_pars_fragment:Mf,roughnessmap_fragment:vf,roughnessmap_pars_fragment:yf,shadowmap_pars_fragment:Sf,shadowmap_pars_vertex:bf,shadowmap_vertex:wf,shadowmask_pars_fragment:Ef,skinbase_vertex:Tf,skinning_pars_vertex:Af,skinning_vertex:Rf,skinnormal_vertex:Cf,specularmap_fragment:Pf,specularmap_pars_fragment:Lf,tonemapping_fragment:If,tonemapping_pars_fragment:Df,transmission_fragment:zf,transmission_pars_fragment:Uf,uv_pars_fragment:Nf,uv_pars_vertex:Ff,uv_vertex:Of,worldpos_vertex:kf,background_vert:Bf,background_frag:Hf,backgroundCube_vert:Gf,backgroundCube_frag:Vf,cube_vert:Wf,cube_frag:Xf,depth_vert:Yf,depth_frag:qf,distanceRGBA_vert:$f,distanceRGBA_frag:Kf,equirect_vert:jf,equirect_frag:Zf,linedashed_vert:Jf,linedashed_frag:Qf,meshbasic_vert:eu,meshbasic_frag:tu,meshlambert_vert:nu,meshlambert_frag:iu,meshmatcap_vert:su,meshmatcap_frag:au,meshnormal_vert:ru,meshnormal_frag:ou,meshphong_vert:lu,meshphong_frag:cu,meshphysical_vert:hu,meshphysical_frag:du,meshtoon_vert:fu,meshtoon_frag:uu,points_vert:pu,points_frag:mu,shadow_vert:gu,shadow_frag:xu,sprite_vert:_u,sprite_frag:Mu},ue={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},gn={basic:{uniforms:Ft([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Ft([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Ft([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Ft([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Ft([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Ft([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Ft([ue.points,ue.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Ft([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Ft([ue.common,ue.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Ft([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Ft([ue.sprite,ue.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Ft([ue.common,ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Ft([ue.lights,ue.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};gn.physical={uniforms:Ft([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Fs={r:0,b:0,g:0},Qn=new an,vu=new it;function yu(r,e,t,n,i,s,a){const o=new Ye(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1;const w=m(_);w===null?p(o,l):w&&w.isColor&&(p(w,1),v=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(_,v){const w=m(v);w&&(w.isCubeTexture||w.mapping===na)?(h===void 0&&(h=new z(new Z(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Gi(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Qn.copy(v.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vu.makeRotationFromEuler(Qn)),h.material.toneMapped=nt.getTransfer(w.colorSpace)!==ot,(d!==w||u!==w.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=w,u=w.version,f=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new z(new De(2,2),new fn({name:"BackgroundMaterial",uniforms:Gi(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=nt.getTransfer(w.colorSpace)!==ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||u!==w.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=w,u=w.version,f=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Fs,Wl(r)),n.buffers.color.setClear(Fs.r,Fs.g,Fs.b,v,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:x,addToRenderList:g,dispose:y}}function Su(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(M,R,I,U,B){let W=!1;const H=d(U,I,R);s!==H&&(s=H,c(s.object)),W=f(M,U,I,B),W&&m(M,U,I,B),B!==null&&e.update(B,r.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(M,R,I,U),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function d(M,R,I){const U=I.wireframe===!0;let B=n[M.id];B===void 0&&(B={},n[M.id]=B);let W=B[R.id];W===void 0&&(W={},B[R.id]=W);let H=W[U];return H===void 0&&(H=u(l()),W[U]=H),H}function u(M){const R=[],I=[],U=[];for(let B=0;B<t;B++)R[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,R,I,U){const B=s.attributes,W=R.attributes;let H=0;const q=I.getAttributes();for(const V in q)if(q[V].location>=0){const fe=B[V];let Se=W[V];if(Se===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),fe===void 0||fe.attribute!==Se||Se&&fe.data!==Se.data)return!0;H++}return s.attributesNum!==H||s.index!==U}function m(M,R,I,U){const B={},W=R.attributes;let H=0;const q=I.getAttributes();for(const V in q)if(q[V].location>=0){let fe=W[V];fe===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor));const Se={};Se.attribute=fe,fe&&fe.data&&(Se.data=fe.data),B[V]=Se,H++}s.attributes=B,s.attributesNum=H,s.index=U}function x(){const M=s.newAttributes;for(let R=0,I=M.length;R<I;R++)M[R]=0}function g(M){p(M,0)}function p(M,R){const I=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;I[M]=1,U[M]===0&&(r.enableVertexAttribArray(M),U[M]=1),B[M]!==R&&(r.vertexAttribDivisor(M,R),B[M]=R)}function y(){const M=s.newAttributes,R=s.enabledAttributes;for(let I=0,U=R.length;I<U;I++)R[I]!==M[I]&&(r.disableVertexAttribArray(I),R[I]=0)}function _(M,R,I,U,B,W,H){H===!0?r.vertexAttribIPointer(M,R,I,B,W):r.vertexAttribPointer(M,R,I,U,B,W)}function v(M,R,I,U){x();const B=U.attributes,W=I.getAttributes(),H=R.defaultAttributeValues;for(const q in W){const V=W[q];if(V.location>=0){let ie=B[q];if(ie===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){const fe=ie.normalized,Se=ie.itemSize,Ge=e.get(ie);if(Ge===void 0)continue;const Ze=Ge.buffer,ht=Ge.type,Je=Ge.bytesPerElement,j=ht===r.INT||ht===r.UNSIGNED_INT||ie.gpuType===Nr;if(ie.isInterleavedBufferAttribute){const ee=ie.data,k=ee.stride,se=ie.offset;if(ee.isInstancedInterleavedBuffer){for(let Q=0;Q<V.locationSize;Q++)p(V.location+Q,ee.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Q=0;Q<V.locationSize;Q++)g(V.location+Q);r.bindBuffer(r.ARRAY_BUFFER,Ze);for(let Q=0;Q<V.locationSize;Q++)_(V.location+Q,Se/V.locationSize,ht,fe,k*Je,(se+Se/V.locationSize*Q)*Je,j)}else{if(ie.isInstancedBufferAttribute){for(let ee=0;ee<V.locationSize;ee++)p(V.location+ee,ie.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ee=0;ee<V.locationSize;ee++)g(V.location+ee);r.bindBuffer(r.ARRAY_BUFFER,Ze);for(let ee=0;ee<V.locationSize;ee++)_(V.location+ee,Se/V.locationSize,ht,fe,Se*Je,Se/V.locationSize*ee*Je,j)}}else if(H!==void 0){const fe=H[q];if(fe!==void 0)switch(fe.length){case 2:r.vertexAttrib2fv(V.location,fe);break;case 3:r.vertexAttrib3fv(V.location,fe);break;case 4:r.vertexAttrib4fv(V.location,fe);break;default:r.vertexAttrib1fv(V.location,fe)}}}}y()}function w(){C();for(const M in n){const R=n[M];for(const I in R){const U=R[I];for(const B in U)h(U[B].object),delete U[B];delete R[I]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const I in R){const U=R[I];for(const B in U)h(U[B].object),delete U[B];delete R[I]}delete n[M.id]}function A(M){for(const R in n){const I=n[R];if(I[M.id]===void 0)continue;const U=I[M.id];for(const B in U)h(U[B].object),delete U[B];delete I[M.id]}}function C(){S(),a=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function bu(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function wu(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==dn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==vn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_n&&!C)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:w,maxSamples:T}}function Eu(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new ni,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=r.get(d);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const y=s?0:n,_=y*4;let v=p.clippingState||null;l.value=v,v=h(m,u,_,f);for(let w=0;w!==_;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=f+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)a.copy(d[_]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Tu(r){let e=new WeakMap;function t(a,o){return o===er?a.mapping=ki:o===tr&&(a.mapping=Bi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===er||o===tr)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new vh(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const zi=4,Bo=[.125,.215,.35,.446,.526,.582],ai=20,Ua=new Zl,Ho=new Ye;let Na=null,Fa=0,Oa=0,ka=!1;const ii=(1+Math.sqrt(5))/2,Ai=1/ii,Go=[new D(-ii,Ai,0),new D(ii,Ai,0),new D(-Ai,0,ii),new D(Ai,0,ii),new D(0,ii,-Ai),new D(0,ii,Ai),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Au=new D;class Vo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=Au}=s;Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Na,Fa,Oa),this._renderer.xr.enabled=ka,e.scissorTest=!1,Os(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:fs,format:dn,colorSpace:Hi,depthBuffer:!1},i=Wo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wo(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ru(s)),this._blurMaterial=Cu(s,e,t)}return i}_compileMaterial(e){const t=new z(this._lodPlanes[0],e);this._renderer.compile(t,Ua)}_sceneToCubeUV(e,t,n,i,s){const l=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Ho),d.toneMapping=Gn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const x=new Be({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new z(new Z,x);let p=!1;const y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(Ho),p=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));const w=this._cubeSize;Os(i,v*w,_>2?w:0,w,w),d.setRenderTarget(i),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ki||e.mapping===Bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xo());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new z(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Os(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ua)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Go[(i-s-1)%Go.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new z(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ai-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):ai;g>ai&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ai}`);const p=[];let y=0;for(let A=0;A<ai;++A){const C=A/x,S=Math.exp(-C*C/2);p.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;const v=this._sizeLods[i],w=3*v*(i>_-zi?i-_+zi:0),T=4*(this._cubeSize-v);Os(t,w,T,3*v,2*v),l.setRenderTarget(t),l.render(d,Ua)}}function Ru(r){const e=[],t=[],n=[];let i=r;const s=r-zi+1+Bo.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>r-zi?l=Bo[a-r+zi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),_=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,C=T>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(S,x*m*T),_.set(u,g*m*T);const M=[T,T,T,T,T,T];v.set(M,p*m*T)}const w=new Rt;w.setAttribute("position",new Dt(y,x)),w.setAttribute("uv",new Dt(_,g)),w.setAttribute("faceIndex",new Dt(v,p)),e.push(w),i>zi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wo(r,e,t){const n=new hi(r,e,t);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Os(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Cu(r,e,t){const n=new Float32Array(ai),i=new D(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kr(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Xo(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kr(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Yo(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Kr(){return`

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
	`}function Pu(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===er||l===tr,h=l===ki||l===Bi;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Vo(r)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Vo(r)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Lu(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Iu(r,e,t,n){const i={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],r.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){const w=y[_+0],T=y[_+1],A=y[_+2];u.push(w,T,T,A,A,w)}}else if(m!==void 0){const y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){const w=_+0,T=_+1,A=_+2;u.push(w,T,T,A,A,w)}}else return;const g=new(Fl(u)?Vl:Gl)(u,1);g.version=x;const p=s.get(d);p&&e.remove(p),s.set(d,g)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Du(r,e,t){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*a),t.update(f,n,1)}function c(u,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,u*a,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function zu(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Uu(r,e,t){const n=new WeakMap,i=new lt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let w=o.attributes.position.count*v,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const A=new Float32Array(w*T*4*d),C=new Ol(A,w,T,d);C.type=_n,C.needsUpdate=!0;const S=v*4;for(let R=0;R<d;R++){const I=p[R],U=y[R],B=_[R],W=w*T*4*R;for(let H=0;H<I.count;H++){const q=H*S;m===!0&&(i.fromBufferAttribute(I,H),A[W+q+0]=i.x,A[W+q+1]=i.y,A[W+q+2]=i.z,A[W+q+3]=0),x===!0&&(i.fromBufferAttribute(U,H),A[W+q+4]=i.x,A[W+q+5]=i.y,A[W+q+6]=i.z,A[W+q+7]=0),g===!0&&(i.fromBufferAttribute(B,H),A[W+q+8]=i.x,A[W+q+9]=i.y,A[W+q+10]=i.z,A[W+q+11]=B.itemSize===4?i.w:1)}}u={count:d,texture:C,size:new qe(w,T)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Nu(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Ql=new It,qo=new $l(1,1),ec=new Ol,tc=new ih,nc=new Yl,$o=[],Ko=[],jo=new Float32Array(16),Zo=new Float32Array(9),Jo=new Float32Array(4);function Yi(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=$o[i];if(s===void 0&&(s=new Float32Array(i),$o[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function bt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function wt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function sa(r,e){let t=Ko[e];t===void 0&&(t=new Int32Array(e),Ko[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Fu(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ou(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;r.uniform2fv(this.addr,e),wt(t,e)}}function ku(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;r.uniform3fv(this.addr,e),wt(t,e)}}function Bu(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;r.uniform4fv(this.addr,e),wt(t,e)}}function Hu(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,n))return;Jo.set(n),r.uniformMatrix2fv(this.addr,!1,Jo),wt(t,n)}}function Gu(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,n))return;Zo.set(n),r.uniformMatrix3fv(this.addr,!1,Zo),wt(t,n)}}function Vu(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,n))return;jo.set(n),r.uniformMatrix4fv(this.addr,!1,jo),wt(t,n)}}function Wu(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Xu(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;r.uniform2iv(this.addr,e),wt(t,e)}}function Yu(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;r.uniform3iv(this.addr,e),wt(t,e)}}function qu(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;r.uniform4iv(this.addr,e),wt(t,e)}}function $u(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ku(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;r.uniform2uiv(this.addr,e),wt(t,e)}}function ju(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;r.uniform3uiv(this.addr,e),wt(t,e)}}function Zu(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;r.uniform4uiv(this.addr,e),wt(t,e)}}function Ju(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(qo.compareFunction=Nl,s=qo):s=Ql,t.setTexture2D(e||s,i)}function Qu(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tc,i)}function ep(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nc,i)}function tp(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ec,i)}function np(r){switch(r){case 5126:return Fu;case 35664:return Ou;case 35665:return ku;case 35666:return Bu;case 35674:return Hu;case 35675:return Gu;case 35676:return Vu;case 5124:case 35670:return Wu;case 35667:case 35671:return Xu;case 35668:case 35672:return Yu;case 35669:case 35673:return qu;case 5125:return $u;case 36294:return Ku;case 36295:return ju;case 36296:return Zu;case 35678:case 36198:case 36298:case 36306:case 35682:return Ju;case 35679:case 36299:case 36307:return Qu;case 35680:case 36300:case 36308:case 36293:return ep;case 36289:case 36303:case 36311:case 36292:return tp}}function ip(r,e){r.uniform1fv(this.addr,e)}function sp(r,e){const t=Yi(e,this.size,2);r.uniform2fv(this.addr,t)}function ap(r,e){const t=Yi(e,this.size,3);r.uniform3fv(this.addr,t)}function rp(r,e){const t=Yi(e,this.size,4);r.uniform4fv(this.addr,t)}function op(r,e){const t=Yi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function lp(r,e){const t=Yi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function cp(r,e){const t=Yi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function hp(r,e){r.uniform1iv(this.addr,e)}function dp(r,e){r.uniform2iv(this.addr,e)}function fp(r,e){r.uniform3iv(this.addr,e)}function up(r,e){r.uniform4iv(this.addr,e)}function pp(r,e){r.uniform1uiv(this.addr,e)}function mp(r,e){r.uniform2uiv(this.addr,e)}function gp(r,e){r.uniform3uiv(this.addr,e)}function xp(r,e){r.uniform4uiv(this.addr,e)}function _p(r,e,t){const n=this.cache,i=e.length,s=sa(t,i);bt(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ql,s[a])}function Mp(r,e,t){const n=this.cache,i=e.length,s=sa(t,i);bt(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||tc,s[a])}function vp(r,e,t){const n=this.cache,i=e.length,s=sa(t,i);bt(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||nc,s[a])}function yp(r,e,t){const n=this.cache,i=e.length,s=sa(t,i);bt(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ec,s[a])}function Sp(r){switch(r){case 5126:return ip;case 35664:return sp;case 35665:return ap;case 35666:return rp;case 35674:return op;case 35675:return lp;case 35676:return cp;case 5124:case 35670:return hp;case 35667:case 35671:return dp;case 35668:case 35672:return fp;case 35669:case 35673:return up;case 5125:return pp;case 36294:return mp;case 36295:return gp;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return Mp;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return yp}}class bp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=np(t.type)}}class wp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sp(t.type)}}class Ep{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const Ba=/(\w+)(\])?(\[|\.)?/g;function Qo(r,e){r.seq.push(e),r.map[e.id]=e}function Tp(r,e,t){const n=r.name,i=n.length;for(Ba.lastIndex=0;;){const s=Ba.exec(n),a=Ba.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Qo(t,c===void 0?new bp(o,r,e):new wp(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new Ep(o),Qo(t,d)),t=d}}}class qs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);Tp(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function el(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Ap=37297;let Rp=0;function Cp(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const tl=new He;function Pp(r){nt._getMatrix(tl,nt.workingColorSpace,r);const e=`mat3( ${tl.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(r)){case js:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function nl(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Cp(r.getShaderSource(e),o)}else return s}function Lp(r,e){const t=Pp(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ip(r,e){let t;switch(e){case Ic:t="Linear";break;case Dc:t="Reinhard";break;case zc:t="Cineon";break;case Tl:t="ACESFilmic";break;case Nc:t="AgX";break;case Fc:t="Neutral";break;case Uc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ks=new D;function Dp(){nt.getLuminanceCoefficients(ks);const r=ks.x.toFixed(4),e=ks.y.toFixed(4),t=ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zp(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function Up(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Np(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function as(r){return r!==""}function il(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Fp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ir(r){return r.replace(Fp,kp)}const Op=new Map;function kp(r,e){let t=We[e];if(t===void 0){const n=Op.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ir(t)}const Bp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(r){return r.replace(Bp,Hp)}function Hp(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function rl(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gp(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===dc?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function Vp(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ki:case Bi:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wp(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Bi&&(e="ENVMAP_MODE_REFRACTION"),e}function Xp(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case El:e="ENVMAP_BLENDING_MULTIPLY";break;case Pc:e="ENVMAP_BLENDING_MIX";break;case Lc:e="ENVMAP_BLENDING_ADD";break}return e}function Yp(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qp(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Gp(t),c=Vp(t),h=Wp(t),d=Xp(t),u=Yp(t),f=zp(t),m=Up(s),x=i.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(as).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(as).join(`
`),p.length>0&&(p+=`
`)):(g=[rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),p=[rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?We.tonemapping_pars_fragment:"",t.toneMapping!==Gn?Ip("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Lp("linearToOutputTexel",t.outputColorSpace),Dp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(as).join(`
`)),a=Ir(a),a=il(a,t),a=sl(a,t),o=Ir(o),o=il(o,t),o=sl(o,t),a=al(a),o=al(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+g+a,v=y+p+o,w=el(i,i.VERTEX_SHADER,_),T=el(i,i.FRAGMENT_SHADER,v);i.attachShader(x,w),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(R){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(x)||"",U=i.getShaderInfoLog(w)||"",B=i.getShaderInfoLog(T)||"",W=I.trim(),H=U.trim(),q=B.trim();let V=!0,ie=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,w,T);else{const fe=nl(i,w,"vertex"),Se=nl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+fe+`
`+Se)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||q==="")&&(ie=!1);ie&&(R.diagnostics={runnable:V,programLog:W,vertexShader:{log:H,prefix:g},fragmentShader:{log:q,prefix:p}})}i.deleteShader(w),i.deleteShader(T),C=new qs(i,x),S=Np(i,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Ap)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rp++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}let $p=0;class Kp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new jp(e),t.set(e,n)),n}}class jp{constructor(e){this.id=$p++,this.code=e,this.usedTimes=0}}function Zp(r,e,t,n,i,s,a){const o=new Bl,l=new Kp,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,R,I,U){const B=I.fog,W=U.geometry,H=S.isMeshStandardMaterial?I.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),V=q&&q.mapping===na?q.image.height:null,ie=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Se=fe!==void 0?fe.length:0;let Ge=0;W.morphAttributes.position!==void 0&&(Ge=1),W.morphAttributes.normal!==void 0&&(Ge=2),W.morphAttributes.color!==void 0&&(Ge=3);let Ze,ht,Je,j;if(ie){const st=gn[ie];Ze=st.vertexShader,ht=st.fragmentShader}else Ze=S.vertexShader,ht=S.fragmentShader,l.update(S),Je=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);const ee=r.getRenderTarget(),k=r.state.buffers.depth.getReversed(),se=U.isInstancedMesh===!0,Q=U.isBatchedMesh===!0,de=!!S.map,Fe=!!S.matcap,L=!!q,et=!!S.aoMap,Ce=!!S.lightMap,Le=!!S.bumpMap,Me=!!S.normalMap,pt=!!S.displacementMap,we=!!S.emissiveMap,Ve=!!S.metalnessMap,Et=!!S.roughnessMap,Mt=S.anisotropy>0,P=S.clearcoat>0,b=S.dispersion>0,G=S.iridescence>0,K=S.sheen>0,ne=S.transmission>0,$=Mt&&!!S.anisotropyMap,Re=P&&!!S.clearcoatMap,ce=P&&!!S.clearcoatNormalMap,Ee=P&&!!S.clearcoatRoughnessMap,Te=G&&!!S.iridescenceMap,oe=G&&!!S.iridescenceThicknessMap,xe=K&&!!S.sheenColorMap,Ue=K&&!!S.sheenRoughnessMap,Ae=!!S.specularMap,pe=!!S.specularColorMap,ke=!!S.specularIntensityMap,N=ne&&!!S.transmissionMap,le=ne&&!!S.thicknessMap,he=!!S.gradientMap,ve=!!S.alphaMap,ae=S.alphaTest>0,J=!!S.alphaHash,be=!!S.extensions;let Oe=Gn;S.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Oe=r.toneMapping);const dt={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:Ze,fragmentShader:ht,defines:S.defines,customVertexShaderID:Je,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Q,batchingColor:Q&&U._colorsTexture!==null,instancing:se,instancingColor:se&&U.instanceColor!==null,instancingMorph:se&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?r.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Hi,alphaToCoverage:!!S.alphaToCoverage,map:de,matcap:Fe,envMap:L,envMapMode:L&&q.mapping,envMapCubeUVHeight:V,aoMap:et,lightMap:Ce,bumpMap:Le,normalMap:Me,displacementMap:u&&pt,emissiveMap:we,normalMapObjectSpace:Me&&S.normalMapType===Hc,normalMapTangentSpace:Me&&S.normalMapType===Ul,metalnessMap:Ve,roughnessMap:Et,anisotropy:Mt,anisotropyMap:$,clearcoat:P,clearcoatMap:Re,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ee,dispersion:b,iridescence:G,iridescenceMap:Te,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:xe,sheenRoughnessMap:Ue,specularMap:Ae,specularColorMap:pe,specularIntensityMap:ke,transmission:ne,transmissionMap:N,thicknessMap:le,gradientMap:he,opaque:S.transparent===!1&&S.blending===Ui&&S.alphaToCoverage===!1,alphaMap:ve,alphaTest:ae,alphaHash:J,combine:S.combine,mapUv:de&&x(S.map.channel),aoMapUv:et&&x(S.aoMap.channel),lightMapUv:Ce&&x(S.lightMap.channel),bumpMapUv:Le&&x(S.bumpMap.channel),normalMapUv:Me&&x(S.normalMap.channel),displacementMapUv:pt&&x(S.displacementMap.channel),emissiveMapUv:we&&x(S.emissiveMap.channel),metalnessMapUv:Ve&&x(S.metalnessMap.channel),roughnessMapUv:Et&&x(S.roughnessMap.channel),anisotropyMapUv:$&&x(S.anisotropyMap.channel),clearcoatMapUv:Re&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&x(S.sheenRoughnessMap.channel),specularMapUv:Ae&&x(S.specularMap.channel),specularColorMapUv:pe&&x(S.specularColorMap.channel),specularIntensityMapUv:ke&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:le&&x(S.thicknessMap.channel),alphaMapUv:ve&&x(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Me||Mt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(de||ve),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:Oe,decodeVideoTexture:de&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===ot,decodeVideoTextureEmissive:we&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===yt,flipSided:S.side===kt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:be&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&S.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(M,S),_(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const M=m[S.type];let R;if(M){const I=gn[M];R=gh.clone(I.uniforms)}else R=S.uniforms;return R}function w(S,M){let R;for(let I=0,U=h.length;I<U;I++){const B=h[I];if(B.cacheKey===M){R=B,++R.usedTimes;break}}return R===void 0&&(R=new qp(r,M,S,s),h.push(R)),R}function T(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function Jp(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Qp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ol(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ll(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d,u,f,m,x,g){let p=r[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},r[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function o(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||Qp),n.length>1&&n.sort(u||ol),i.length>1&&i.sort(u||ol)}function h(){for(let d=e,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function e0(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new ll,r.set(n,[a])):i>=s.length?(a=new ll,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function t0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ye};break;case"SpotLight":t={position:new D,direction:new D,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new D,halfWidth:new D,halfHeight:new D};break}return r[e.id]=t,t}}}function n0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let i0=0;function s0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function a0(r){const e=new t0,t=n0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,s=new it,a=new it;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,w=0,T=0,A=0;c.sort(s0);for(let S=0,M=c.length;S<M;S++){const R=c[S],I=R.color,U=R.intensity,B=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*U,d+=I.g*U,u+=I.b*U;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],U);A++}else if(R.isDirectionalLight){const H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const q=R.shadow,V=t.get(R);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=H,f++}else if(R.isSpotLight){const H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(I).multiplyScalar(U),H.distance=B,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[x]=H;const q=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,q.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=q.matrix,R.castShadow){const V=t.get(R);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=W,v++}x++}else if(R.isRectAreaLight){const H=e.get(R);H.color.copy(I).multiplyScalar(U),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=H,g++}else if(R.isPointLight){const H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){const q=R.shadow,V=t.get(R);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=R.shadow.matrix,_++}n.point[m]=H,m++}else if(R.isHemisphereLight){const H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(U),H.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=f,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=A,n.version=i0++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const _=c[p];if(_.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(_.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function cl(r){const e=new a0(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function r0(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new cl(r),e.set(i,[o])):s>=a.length?(o=new cl(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const o0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l0=`uniform sampler2D shadow_pass;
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
}`;function c0(r,e,t){let n=new Xr;const i=new qe,s=new qe,a=new lt,o=new Lh({depthPacking:Bc}),l=new Ih,c={},h=t.maxTextureSize,d={[Xn]:kt,[kt]:Xn,[yt]:yt},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:o0,fragmentShader:l0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Rt;m.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new z(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let p=this.type;this.render=function(T,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=r.getRenderTarget(),M=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Hn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==Rn&&this.type===Rn,B=p===Rn&&this.type!==Rn;for(let W=0,H=T.length;W<H;W++){const q=T[W],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const ie=V.getFrameExtents();if(i.multiply(ie),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ie.x),i.x=s.x*ie.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ie.y),i.y=s.y*ie.y,V.mapSize.y=s.y)),V.map===null||U===!0||B===!0){const Se=this.type!==Rn?{minFilter:Jt,magFilter:Jt}:{};V.map!==null&&V.map.dispose(),V.map=new hi(i.x,i.y,Se),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const fe=V.getViewportCount();for(let Se=0;Se<fe;Se++){const Ge=V.getViewport(Se);a.set(s.x*Ge.x,s.y*Ge.y,s.x*Ge.z,s.y*Ge.w),I.viewport(a),V.updateMatrices(q,Se),n=V.getFrustum(),v(A,C,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===Rn&&y(V,C),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(S,M,R)};function y(T,A){const C=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hi(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,C,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,C,f,x,null)}function _(T,A,C,S){let M=null;const R=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=M.uuid,U=A.uuid;let B=c[I];B===void 0&&(B={},c[I]=B);let W=B[U];W===void 0&&(W=M.clone(),B[U]=W,A.addEventListener("dispose",w)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Rn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=r.properties.get(M);I.light=C}return M}function v(T,A,C,S,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Rn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const U=e.update(T),B=T.material;if(Array.isArray(B)){const W=U.groups;for(let H=0,q=W.length;H<q;H++){const V=W[H],ie=B[V.materialIndex];if(ie&&ie.visible){const fe=_(T,ie,S,M);T.onBeforeShadow(r,T,A,C,U,fe,V),r.renderBufferDirect(C,null,U,fe,T,V),T.onAfterShadow(r,T,A,C,U,fe,V)}}}else if(B.visible){const W=_(T,B,S,M);T.onBeforeShadow(r,T,A,C,U,W,null),r.renderBufferDirect(C,null,U,W,T,null),T.onAfterShadow(r,T,A,C,U,W,null)}}const I=T.children;for(let U=0,B=I.length;U<B;U++)v(I[U],A,C,S,M)}function w(T){T.target.removeEventListener("dispose",w);for(const C in c){const S=c[C],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const h0={[qa]:$a,[Ka]:Ja,[ja]:Qa,[Oi]:Za,[$a]:qa,[Ja]:Ka,[Qa]:ja,[Za]:Oi};function d0(r,e){function t(){let N=!1;const le=new lt;let he=null;const ve=new lt(0,0,0,0);return{setMask:function(ae){he!==ae&&!N&&(r.colorMask(ae,ae,ae,ae),he=ae)},setLocked:function(ae){N=ae},setClear:function(ae,J,be,Oe,dt){dt===!0&&(ae*=Oe,J*=Oe,be*=Oe),le.set(ae,J,be,Oe),ve.equals(le)===!1&&(r.clearColor(ae,J,be,Oe),ve.copy(le))},reset:function(){N=!1,he=null,ve.set(-1,0,0,0)}}}function n(){let N=!1,le=!1,he=null,ve=null,ae=null;return{setReversed:function(J){if(le!==J){const be=e.get("EXT_clip_control");J?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),le=J;const Oe=ae;ae=null,this.setClear(Oe)}},getReversed:function(){return le},setTest:function(J){J?ee(r.DEPTH_TEST):k(r.DEPTH_TEST)},setMask:function(J){he!==J&&!N&&(r.depthMask(J),he=J)},setFunc:function(J){if(le&&(J=h0[J]),ve!==J){switch(J){case qa:r.depthFunc(r.NEVER);break;case $a:r.depthFunc(r.ALWAYS);break;case Ka:r.depthFunc(r.LESS);break;case Oi:r.depthFunc(r.LEQUAL);break;case ja:r.depthFunc(r.EQUAL);break;case Za:r.depthFunc(r.GEQUAL);break;case Ja:r.depthFunc(r.GREATER);break;case Qa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ve=J}},setLocked:function(J){N=J},setClear:function(J){ae!==J&&(le&&(J=1-J),r.clearDepth(J),ae=J)},reset:function(){N=!1,he=null,ve=null,ae=null,le=!1}}}function i(){let N=!1,le=null,he=null,ve=null,ae=null,J=null,be=null,Oe=null,dt=null;return{setTest:function(st){N||(st?ee(r.STENCIL_TEST):k(r.STENCIL_TEST))},setMask:function(st){le!==st&&!N&&(r.stencilMask(st),le=st)},setFunc:function(st,yn,pn){(he!==st||ve!==yn||ae!==pn)&&(r.stencilFunc(st,yn,pn),he=st,ve=yn,ae=pn)},setOp:function(st,yn,pn){(J!==st||be!==yn||Oe!==pn)&&(r.stencilOp(st,yn,pn),J=st,be=yn,Oe=pn)},setLocked:function(st){N=st},setClear:function(st){dt!==st&&(r.clearStencil(st),dt=st)},reset:function(){N=!1,le=null,he=null,ve=null,ae=null,J=null,be=null,Oe=null,dt=null}}}const s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,w=null,T=null,A=new Ye(0,0,0),C=0,S=!1,M=null,R=null,I=null,U=null,B=null;const W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,q=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=q>=2);let ie=null,fe={};const Se=r.getParameter(r.SCISSOR_BOX),Ge=r.getParameter(r.VIEWPORT),Ze=new lt().fromArray(Se),ht=new lt().fromArray(Ge);function Je(N,le,he,ve){const ae=new Uint8Array(4),J=r.createTexture();r.bindTexture(N,J),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let be=0;be<he;be++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(le,0,r.RGBA,1,1,ve,0,r.RGBA,r.UNSIGNED_BYTE,ae):r.texImage2D(le+be,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ae);return J}const j={};j[r.TEXTURE_2D]=Je(r.TEXTURE_2D,r.TEXTURE_2D,1),j[r.TEXTURE_CUBE_MAP]=Je(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[r.TEXTURE_2D_ARRAY]=Je(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),j[r.TEXTURE_3D]=Je(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(r.DEPTH_TEST),a.setFunc(Oi),Le(!1),Me(no),ee(r.CULL_FACE),et(Hn);function ee(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function k(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function se(N,le){return d[N]!==le?(r.bindFramebuffer(N,le),d[N]=le,N===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=le),N===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=le),!0):!1}function Q(N,le){let he=f,ve=!1;if(N){he=u.get(le),he===void 0&&(he=[],u.set(le,he));const ae=N.textures;if(he.length!==ae.length||he[0]!==r.COLOR_ATTACHMENT0){for(let J=0,be=ae.length;J<be;J++)he[J]=r.COLOR_ATTACHMENT0+J;he.length=ae.length,ve=!0}}else he[0]!==r.BACK&&(he[0]=r.BACK,ve=!0);ve&&r.drawBuffers(he)}function de(N){return m!==N?(r.useProgram(N),m=N,!0):!1}const Fe={[si]:r.FUNC_ADD,[uc]:r.FUNC_SUBTRACT,[pc]:r.FUNC_REVERSE_SUBTRACT};Fe[mc]=r.MIN,Fe[gc]=r.MAX;const L={[xc]:r.ZERO,[_c]:r.ONE,[Mc]:r.SRC_COLOR,[Xa]:r.SRC_ALPHA,[Ec]:r.SRC_ALPHA_SATURATE,[bc]:r.DST_COLOR,[yc]:r.DST_ALPHA,[vc]:r.ONE_MINUS_SRC_COLOR,[Ya]:r.ONE_MINUS_SRC_ALPHA,[wc]:r.ONE_MINUS_DST_COLOR,[Sc]:r.ONE_MINUS_DST_ALPHA,[Tc]:r.CONSTANT_COLOR,[Ac]:r.ONE_MINUS_CONSTANT_COLOR,[Rc]:r.CONSTANT_ALPHA,[Cc]:r.ONE_MINUS_CONSTANT_ALPHA};function et(N,le,he,ve,ae,J,be,Oe,dt,st){if(N===Hn){x===!0&&(k(r.BLEND),x=!1);return}if(x===!1&&(ee(r.BLEND),x=!0),N!==fc){if(N!==g||st!==S){if((p!==si||v!==si)&&(r.blendEquation(r.FUNC_ADD),p=si,v=si),st)switch(N){case Ui:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ri:r.blendFunc(r.ONE,r.ONE);break;case io:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case so:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ui:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ri:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case io:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case so:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,_=null,w=null,T=null,A.set(0,0,0),C=0,g=N,S=st}return}ae=ae||le,J=J||he,be=be||ve,(le!==p||ae!==v)&&(r.blendEquationSeparate(Fe[le],Fe[ae]),p=le,v=ae),(he!==y||ve!==_||J!==w||be!==T)&&(r.blendFuncSeparate(L[he],L[ve],L[J],L[be]),y=he,_=ve,w=J,T=be),(Oe.equals(A)===!1||dt!==C)&&(r.blendColor(Oe.r,Oe.g,Oe.b,dt),A.copy(Oe),C=dt),g=N,S=!1}function Ce(N,le){N.side===yt?k(r.CULL_FACE):ee(r.CULL_FACE);let he=N.side===kt;le&&(he=!he),Le(he),N.blending===Ui&&N.transparent===!1?et(Hn):et(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const ve=N.stencilWrite;o.setTest(ve),ve&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),we(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ee(r.SAMPLE_ALPHA_TO_COVERAGE):k(r.SAMPLE_ALPHA_TO_COVERAGE)}function Le(N){M!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),M=N)}function Me(N){N!==cc?(ee(r.CULL_FACE),N!==R&&(N===no?r.cullFace(r.BACK):N===hc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):k(r.CULL_FACE),R=N}function pt(N){N!==I&&(H&&r.lineWidth(N),I=N)}function we(N,le,he){N?(ee(r.POLYGON_OFFSET_FILL),(U!==le||B!==he)&&(r.polygonOffset(le,he),U=le,B=he)):k(r.POLYGON_OFFSET_FILL)}function Ve(N){N?ee(r.SCISSOR_TEST):k(r.SCISSOR_TEST)}function Et(N){N===void 0&&(N=r.TEXTURE0+W-1),ie!==N&&(r.activeTexture(N),ie=N)}function Mt(N,le,he){he===void 0&&(ie===null?he=r.TEXTURE0+W-1:he=ie);let ve=fe[he];ve===void 0&&(ve={type:void 0,texture:void 0},fe[he]=ve),(ve.type!==N||ve.texture!==le)&&(ie!==he&&(r.activeTexture(he),ie=he),r.bindTexture(N,le||j[N]),ve.type=N,ve.texture=le)}function P(){const N=fe[ie];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{r.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{r.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{r.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{r.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{r.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{r.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{r.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{r.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{r.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(N){Ze.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),Ze.copy(N))}function Ue(N){ht.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),ht.copy(N))}function Ae(N,le){let he=c.get(le);he===void 0&&(he=new WeakMap,c.set(le,he));let ve=he.get(N);ve===void 0&&(ve=r.getUniformBlockIndex(le,N.name),he.set(N,ve))}function pe(N,le){const ve=c.get(le).get(N);l.get(le)!==ve&&(r.uniformBlockBinding(le,ve,N.__bindingPointIndex),l.set(le,ve))}function ke(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ie=null,fe={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,w=null,T=null,A=new Ye(0,0,0),C=0,S=!1,M=null,R=null,I=null,U=null,B=null,Ze.set(0,0,r.canvas.width,r.canvas.height),ht.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ee,disable:k,bindFramebuffer:se,drawBuffers:Q,useProgram:de,setBlending:et,setMaterial:Ce,setFlipSided:Le,setCullFace:Me,setLineWidth:pt,setPolygonOffset:we,setScissorTest:Ve,activeTexture:Et,bindTexture:Mt,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:Te,texImage3D:oe,updateUBOMapping:Ae,uniformBlockBinding:pe,texStorage2D:ce,texStorage3D:Ee,texSubImage2D:K,texSubImage3D:ne,compressedTexSubImage2D:$,compressedTexSubImage3D:Re,scissor:xe,viewport:Ue,reset:ke}}function f0(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return f?new OffscreenCanvas(P,b):Js("canvas")}function x(P,b,G){let K=1;const ne=Mt(P);if((ne.width>G||ne.height>G)&&(K=G/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const $=Math.floor(K*ne.width),Re=Math.floor(K*ne.height);d===void 0&&(d=m($,Re));const ce=b?m($,Re):d;return ce.width=$,ce.height=Re,ce.getContext("2d").drawImage(P,0,0,$,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+$+"x"+Re+")."),ce}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(P,b,G,K,ne=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=b;if(b===r.RED&&(G===r.FLOAT&&($=r.R32F),G===r.HALF_FLOAT&&($=r.R16F),G===r.UNSIGNED_BYTE&&($=r.R8)),b===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&($=r.R8UI),G===r.UNSIGNED_SHORT&&($=r.R16UI),G===r.UNSIGNED_INT&&($=r.R32UI),G===r.BYTE&&($=r.R8I),G===r.SHORT&&($=r.R16I),G===r.INT&&($=r.R32I)),b===r.RG&&(G===r.FLOAT&&($=r.RG32F),G===r.HALF_FLOAT&&($=r.RG16F),G===r.UNSIGNED_BYTE&&($=r.RG8)),b===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&($=r.RG8UI),G===r.UNSIGNED_SHORT&&($=r.RG16UI),G===r.UNSIGNED_INT&&($=r.RG32UI),G===r.BYTE&&($=r.RG8I),G===r.SHORT&&($=r.RG16I),G===r.INT&&($=r.RG32I)),b===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&($=r.RGB8UI),G===r.UNSIGNED_SHORT&&($=r.RGB16UI),G===r.UNSIGNED_INT&&($=r.RGB32UI),G===r.BYTE&&($=r.RGB8I),G===r.SHORT&&($=r.RGB16I),G===r.INT&&($=r.RGB32I)),b===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&($=r.RGBA8UI),G===r.UNSIGNED_SHORT&&($=r.RGBA16UI),G===r.UNSIGNED_INT&&($=r.RGBA32UI),G===r.BYTE&&($=r.RGBA8I),G===r.SHORT&&($=r.RGBA16I),G===r.INT&&($=r.RGBA32I)),b===r.RGB&&(G===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),b===r.RGBA){const Re=ne?js:nt.getTransfer(K);G===r.FLOAT&&($=r.RGBA32F),G===r.HALF_FLOAT&&($=r.RGBA16F),G===r.UNSIGNED_BYTE&&($=Re===ot?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(P,b){let G;return P?b===null||b===ci||b===ls?G=r.DEPTH24_STENCIL8:b===_n?G=r.DEPTH32F_STENCIL8:b===os&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ci||b===ls?G=r.DEPTH_COMPONENT24:b===_n?G=r.DEPTH_COMPONENT32F:b===os&&(G=r.DEPTH_COMPONENT16),G}function w(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jt&&P.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function T(P){const b=P.target;b.removeEventListener("dispose",T),C(b),b.isVideoTexture&&h.delete(b)}function A(P){const b=P.target;b.removeEventListener("dispose",A),M(b)}function C(P){const b=n.get(P);if(b.__webglInit===void 0)return;const G=P.source,K=u.get(G);if(K){const ne=K[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(P),Object.keys(K).length===0&&u.delete(G)}n.remove(P)}function S(P){const b=n.get(P);r.deleteTexture(b.__webglTexture);const G=P.source,K=u.get(G);delete K[b.__cacheKey],a.memory.textures--}function M(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let ne=0;ne<b.__webglFramebuffer[K].length;ne++)r.deleteFramebuffer(b.__webglFramebuffer[K][ne]);else r.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)r.deleteFramebuffer(b.__webglFramebuffer[K]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=P.textures;for(let K=0,ne=G.length;K<ne;K++){const $=n.get(G[K]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(G[K])}n.remove(P)}let R=0;function I(){R=0}function U(){const P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function B(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function W(P,b){const G=n.get(P);if(P.isVideoTexture&&Ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,P,b);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+b)}function H(P,b){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){j(G,P,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+b)}function q(P,b){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){j(G,P,b);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+b)}function V(P,b){const G=n.get(P);if(P.version>0&&G.__version!==P.version){ee(G,P,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+b)}const ie={[Vn]:r.REPEAT,[sn]:r.CLAMP_TO_EDGE,[nr]:r.MIRRORED_REPEAT},fe={[Jt]:r.NEAREST,[Oc]:r.NEAREST_MIPMAP_NEAREST,[gs]:r.NEAREST_MIPMAP_LINEAR,[xn]:r.LINEAR,[oa]:r.LINEAR_MIPMAP_NEAREST,[oi]:r.LINEAR_MIPMAP_LINEAR},Se={[Gc]:r.NEVER,[$c]:r.ALWAYS,[Vc]:r.LESS,[Nl]:r.LEQUAL,[Wc]:r.EQUAL,[qc]:r.GEQUAL,[Xc]:r.GREATER,[Yc]:r.NOTEQUAL};function Ge(P,b){if(b.type===_n&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===oa||b.magFilter===gs||b.magFilter===oi||b.minFilter===xn||b.minFilter===oa||b.minFilter===gs||b.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,ie[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,ie[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,ie[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,fe[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,fe[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Jt||b.minFilter!==gs&&b.minFilter!==oi||b.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ze(P,b){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",T));const K=b.source;let ne=u.get(K);ne===void 0&&(ne={},u.set(K,ne));const $=B(b);if($!==P.__cacheKey){ne[$]===void 0&&(ne[$]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[$].usedTimes++;const Re=ne[P.__cacheKey];Re!==void 0&&(ne[P.__cacheKey].usedTimes--,Re.usedTimes===0&&S(b)),P.__cacheKey=$,P.__webglTexture=ne[$].texture}return G}function ht(P,b,G){return Math.floor(Math.floor(P/G)/b)}function Je(P,b,G,K){const $=P.updateRanges;if($.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,G,K,b.data);else{$.sort((oe,xe)=>oe.start-xe.start);let Re=0;for(let oe=1;oe<$.length;oe++){const xe=$[Re],Ue=$[oe],Ae=xe.start+xe.count,pe=ht(Ue.start,b.width,4),ke=ht(xe.start,b.width,4);Ue.start<=Ae+1&&pe===ke&&ht(Ue.start+Ue.count-1,b.width,4)===pe?xe.count=Math.max(xe.count,Ue.start+Ue.count-xe.start):(++Re,$[Re]=Ue)}$.length=Re+1;const ce=r.getParameter(r.UNPACK_ROW_LENGTH),Ee=r.getParameter(r.UNPACK_SKIP_PIXELS),Te=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let oe=0,xe=$.length;oe<xe;oe++){const Ue=$[oe],Ae=Math.floor(Ue.start/4),pe=Math.ceil(Ue.count/4),ke=Ae%b.width,N=Math.floor(Ae/b.width),le=pe,he=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ke),r.pixelStorei(r.UNPACK_SKIP_ROWS,N),t.texSubImage2D(r.TEXTURE_2D,0,ke,N,le,he,G,K,b.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ce),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ee),r.pixelStorei(r.UNPACK_SKIP_ROWS,Te)}}function j(P,b,G){let K=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=r.TEXTURE_3D);const ne=Ze(P,b),$=b.source;t.bindTexture(K,P.__webglTexture,r.TEXTURE0+G);const Re=n.get($);if($.version!==Re.__version||ne===!0){t.activeTexture(r.TEXTURE0+G);const ce=nt.getPrimaries(nt.workingColorSpace),Ee=b.colorSpace===kn?null:nt.getPrimaries(b.colorSpace),Te=b.colorSpace===kn||ce===Ee?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let oe=x(b.image,!1,i.maxTextureSize);oe=Et(b,oe);const xe=s.convert(b.format,b.colorSpace),Ue=s.convert(b.type);let Ae=_(b.internalFormat,xe,Ue,b.colorSpace,b.isVideoTexture);Ge(K,b);let pe;const ke=b.mipmaps,N=b.isVideoTexture!==!0,le=Re.__version===void 0||ne===!0,he=$.dataReady,ve=w(b,oe);if(b.isDepthTexture)Ae=v(b.format===hs,b.type),le&&(N?t.texStorage2D(r.TEXTURE_2D,1,Ae,oe.width,oe.height):t.texImage2D(r.TEXTURE_2D,0,Ae,oe.width,oe.height,0,xe,Ue,null));else if(b.isDataTexture)if(ke.length>0){N&&le&&t.texStorage2D(r.TEXTURE_2D,ve,Ae,ke[0].width,ke[0].height);for(let ae=0,J=ke.length;ae<J;ae++)pe=ke[ae],N?he&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,pe.width,pe.height,xe,Ue,pe.data):t.texImage2D(r.TEXTURE_2D,ae,Ae,pe.width,pe.height,0,xe,Ue,pe.data);b.generateMipmaps=!1}else N?(le&&t.texStorage2D(r.TEXTURE_2D,ve,Ae,oe.width,oe.height),he&&Je(b,oe,xe,Ue)):t.texImage2D(r.TEXTURE_2D,0,Ae,oe.width,oe.height,0,xe,Ue,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ve,Ae,ke[0].width,ke[0].height,oe.depth);for(let ae=0,J=ke.length;ae<J;ae++)if(pe=ke[ae],b.format!==dn)if(xe!==null)if(N){if(he)if(b.layerUpdates.size>0){const be=ko(pe.width,pe.height,b.format,b.type);for(const Oe of b.layerUpdates){const dt=pe.data.subarray(Oe*be/pe.data.BYTES_PER_ELEMENT,(Oe+1)*be/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,Oe,pe.width,pe.height,1,xe,dt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,pe.width,pe.height,oe.depth,xe,pe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ae,Ae,pe.width,pe.height,oe.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?he&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,pe.width,pe.height,oe.depth,xe,Ue,pe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ae,Ae,pe.width,pe.height,oe.depth,0,xe,Ue,pe.data)}else{N&&le&&t.texStorage2D(r.TEXTURE_2D,ve,Ae,ke[0].width,ke[0].height);for(let ae=0,J=ke.length;ae<J;ae++)pe=ke[ae],b.format!==dn?xe!==null?N?he&&t.compressedTexSubImage2D(r.TEXTURE_2D,ae,0,0,pe.width,pe.height,xe,pe.data):t.compressedTexImage2D(r.TEXTURE_2D,ae,Ae,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?he&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,pe.width,pe.height,xe,Ue,pe.data):t.texImage2D(r.TEXTURE_2D,ae,Ae,pe.width,pe.height,0,xe,Ue,pe.data)}else if(b.isDataArrayTexture)if(N){if(le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ve,Ae,oe.width,oe.height,oe.depth),he)if(b.layerUpdates.size>0){const ae=ko(oe.width,oe.height,b.format,b.type);for(const J of b.layerUpdates){const be=oe.data.subarray(J*ae/oe.data.BYTES_PER_ELEMENT,(J+1)*ae/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,oe.width,oe.height,1,xe,Ue,be)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,Ue,oe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ae,oe.width,oe.height,oe.depth,0,xe,Ue,oe.data);else if(b.isData3DTexture)N?(le&&t.texStorage3D(r.TEXTURE_3D,ve,Ae,oe.width,oe.height,oe.depth),he&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,Ue,oe.data)):t.texImage3D(r.TEXTURE_3D,0,Ae,oe.width,oe.height,oe.depth,0,xe,Ue,oe.data);else if(b.isFramebufferTexture){if(le)if(N)t.texStorage2D(r.TEXTURE_2D,ve,Ae,oe.width,oe.height);else{let ae=oe.width,J=oe.height;for(let be=0;be<ve;be++)t.texImage2D(r.TEXTURE_2D,be,Ae,ae,J,0,xe,Ue,null),ae>>=1,J>>=1}}else if(ke.length>0){if(N&&le){const ae=Mt(ke[0]);t.texStorage2D(r.TEXTURE_2D,ve,Ae,ae.width,ae.height)}for(let ae=0,J=ke.length;ae<J;ae++)pe=ke[ae],N?he&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,xe,Ue,pe):t.texImage2D(r.TEXTURE_2D,ae,Ae,xe,Ue,pe);b.generateMipmaps=!1}else if(N){if(le){const ae=Mt(oe);t.texStorage2D(r.TEXTURE_2D,ve,Ae,ae.width,ae.height)}he&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,xe,Ue,oe)}else t.texImage2D(r.TEXTURE_2D,0,Ae,xe,Ue,oe);g(b)&&p(K),Re.__version=$.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ee(P,b,G){if(b.image.length!==6)return;const K=Ze(P,b),ne=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+G);const $=n.get(ne);if(ne.version!==$.__version||K===!0){t.activeTexture(r.TEXTURE0+G);const Re=nt.getPrimaries(nt.workingColorSpace),ce=b.colorSpace===kn?null:nt.getPrimaries(b.colorSpace),Ee=b.colorSpace===kn||Re===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Te=b.isCompressedTexture||b.image[0].isCompressedTexture,oe=b.image[0]&&b.image[0].isDataTexture,xe=[];for(let J=0;J<6;J++)!Te&&!oe?xe[J]=x(b.image[J],!0,i.maxCubemapSize):xe[J]=oe?b.image[J].image:b.image[J],xe[J]=Et(b,xe[J]);const Ue=xe[0],Ae=s.convert(b.format,b.colorSpace),pe=s.convert(b.type),ke=_(b.internalFormat,Ae,pe,b.colorSpace),N=b.isVideoTexture!==!0,le=$.__version===void 0||K===!0,he=ne.dataReady;let ve=w(b,Ue);Ge(r.TEXTURE_CUBE_MAP,b);let ae;if(Te){N&&le&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ve,ke,Ue.width,Ue.height);for(let J=0;J<6;J++){ae=xe[J].mipmaps;for(let be=0;be<ae.length;be++){const Oe=ae[be];b.format!==dn?Ae!==null?N?he&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,Oe.width,Oe.height,Ae,Oe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,ke,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,Oe.width,Oe.height,Ae,pe,Oe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,ke,Oe.width,Oe.height,0,Ae,pe,Oe.data)}}}else{if(ae=b.mipmaps,N&&le){ae.length>0&&ve++;const J=Mt(xe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ve,ke,J.width,J.height)}for(let J=0;J<6;J++)if(oe){N?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xe[J].width,xe[J].height,Ae,pe,xe[J].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ke,xe[J].width,xe[J].height,0,Ae,pe,xe[J].data);for(let be=0;be<ae.length;be++){const dt=ae[be].image[J].image;N?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,dt.width,dt.height,Ae,pe,dt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,ke,dt.width,dt.height,0,Ae,pe,dt.data)}}else{N?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,pe,xe[J]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ke,Ae,pe,xe[J]);for(let be=0;be<ae.length;be++){const Oe=ae[be];N?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,Ae,pe,Oe.image[J]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,ke,Ae,pe,Oe.image[J])}}}g(b)&&p(r.TEXTURE_CUBE_MAP),$.__version=ne.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function k(P,b,G,K,ne,$){const Re=s.convert(G.format,G.colorSpace),ce=s.convert(G.type),Ee=_(G.internalFormat,Re,ce,G.colorSpace),Te=n.get(b),oe=n.get(G);if(oe.__renderTarget=b,!Te.__hasExternalTextures){const xe=Math.max(1,b.width>>$),Ue=Math.max(1,b.height>>$);ne===r.TEXTURE_3D||ne===r.TEXTURE_2D_ARRAY?t.texImage3D(ne,$,Ee,xe,Ue,b.depth,0,Re,ce,null):t.texImage2D(ne,$,Ee,xe,Ue,0,Re,ce,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),we(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,ne,oe.__webglTexture,0,pt(b)):(ne===r.TEXTURE_2D||ne>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,ne,oe.__webglTexture,$),t.bindFramebuffer(r.FRAMEBUFFER,null)}function se(P,b,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){const K=b.depthTexture,ne=K&&K.isDepthTexture?K.type:null,$=v(b.stencilBuffer,ne),Re=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=pt(b);we(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,$,b.width,b.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,$,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,$,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Re,r.RENDERBUFFER,P)}else{const K=b.textures;for(let ne=0;ne<K.length;ne++){const $=K[ne],Re=s.convert($.format,$.colorSpace),ce=s.convert($.type),Ee=_($.internalFormat,Re,ce,$.colorSpace),Te=pt(b);G&&we(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Te,Ee,b.width,b.height):we(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Te,Ee,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Ee,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Q(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const ne=K.__webglTexture,$=pt(b);if(b.depthTexture.format===cs)we(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ne,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ne,0);else if(b.depthTexture.format===hs)we(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ne,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function de(P){const b=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=K}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const K=P.texture.mipmaps;K&&K.length>0?Q(b.__webglFramebuffer[0],P):Q(b.__webglFramebuffer,P)}else if(G){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=r.createRenderbuffer(),se(b.__webglDepthbuffer[K],P,!1);else{const ne=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,$)}}else{const K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),se(b.__webglDepthbuffer,P,!1);else{const ne=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,$)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Fe(P,b,G){const K=n.get(P);b!==void 0&&k(K.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&de(P)}function L(P){const b=P.texture,G=n.get(P),K=n.get(b);P.addEventListener("dispose",A);const ne=P.textures,$=P.isWebGLCubeRenderTarget===!0,Re=ne.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=b.version,a.memory.textures++),$){G.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ce]=[];for(let Ee=0;Ee<b.mipmaps.length;Ee++)G.__webglFramebuffer[ce][Ee]=r.createFramebuffer()}else G.__webglFramebuffer[ce]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)G.__webglFramebuffer[ce]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Re)for(let ce=0,Ee=ne.length;ce<Ee;ce++){const Te=n.get(ne[ce]);Te.__webglTexture===void 0&&(Te.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&we(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ce=0;ce<ne.length;ce++){const Ee=ne[ce];G.__webglColorRenderbuffer[ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[ce]);const Te=s.convert(Ee.format,Ee.colorSpace),oe=s.convert(Ee.type),xe=_(Ee.internalFormat,Te,oe,Ee.colorSpace,P.isXRRenderTarget===!0),Ue=pt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ue,xe,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,G.__webglColorRenderbuffer[ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),se(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){t.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Ge(r.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ee=0;Ee<b.mipmaps.length;Ee++)k(G.__webglFramebuffer[ce][Ee],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee);else k(G.__webglFramebuffer[ce],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(b)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ce=0,Ee=ne.length;ce<Ee;ce++){const Te=ne[ce],oe=n.get(Te);let xe=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xe=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(xe,oe.__webglTexture),Ge(xe,Te),k(G.__webglFramebuffer,P,Te,r.COLOR_ATTACHMENT0+ce,xe,0),g(Te)&&p(xe)}t.unbindTexture()}else{let ce=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),Ge(ce,b),b.mipmaps&&b.mipmaps.length>0)for(let Ee=0;Ee<b.mipmaps.length;Ee++)k(G.__webglFramebuffer[Ee],P,b,r.COLOR_ATTACHMENT0,ce,Ee);else k(G.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,ce,0);g(b)&&p(ce),t.unbindTexture()}P.depthBuffer&&de(P)}function et(P){const b=P.textures;for(let G=0,K=b.length;G<K;G++){const ne=b[G];if(g(ne)){const $=y(P),Re=n.get(ne).__webglTexture;t.bindTexture($,Re),p($),t.unbindTexture()}}}const Ce=[],Le=[];function Me(P){if(P.samples>0){if(we(P)===!1){const b=P.textures,G=P.width,K=P.height;let ne=r.COLOR_BUFFER_BIT;const $=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Re=n.get(P),ce=b.length>1;if(ce)for(let Te=0;Te<b.length;Te++)t.bindFramebuffer(r.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Te,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Re.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Te,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Ee=P.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Te=0;Te<b.length;Te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=r.STENCIL_BUFFER_BIT)),ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);const oe=n.get(b[Te]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,oe,0)}r.blitFramebuffer(0,0,G,K,0,0,G,K,ne,r.NEAREST),l===!0&&(Ce.length=0,Le.length=0,Ce.push(r.COLOR_ATTACHMENT0+Te),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ce.push($),Le.push($),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Le)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ce)for(let Te=0;Te<b.length;Te++){t.bindFramebuffer(r.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Te,r.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);const oe=n.get(b[Te]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Re.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Te,r.TEXTURE_2D,oe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function pt(P){return Math.min(i.maxSamples,P.samples)}function we(P){const b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ve(P){const b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Et(P,b){const G=P.colorSpace,K=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Hi&&G!==kn&&(nt.getTransfer(G)===ot?(K!==dn||ne!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=Fe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=k,this.useMultisampledRTT=we}function u0(r,e){function t(n,i=kn){let s;const a=nt.getTransfer(i);if(n===vn)return r.UNSIGNED_BYTE;if(n===Fr)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Or)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rl)return r.BYTE;if(n===Cl)return r.SHORT;if(n===os)return r.UNSIGNED_SHORT;if(n===Nr)return r.INT;if(n===ci)return r.UNSIGNED_INT;if(n===_n)return r.FLOAT;if(n===fs)return r.HALF_FLOAT;if(n===Il)return r.ALPHA;if(n===Dl)return r.RGB;if(n===dn)return r.RGBA;if(n===cs)return r.DEPTH_COMPONENT;if(n===hs)return r.DEPTH_STENCIL;if(n===kr)return r.RED;if(n===Br)return r.RED_INTEGER;if(n===zl)return r.RG;if(n===Hr)return r.RG_INTEGER;if(n===Gr)return r.RGBA_INTEGER;if(n===Vs||n===Ws||n===Xs||n===Ys)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ir||n===sr||n===ar||n===rr)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ir)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ar)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===or||n===lr||n===cr)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===or||n===lr)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===cr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hr||n===dr||n===fr||n===ur||n===pr||n===mr||n===gr||n===xr||n===_r||n===Mr||n===vr||n===yr||n===Sr||n===br)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===hr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ur)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_r)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sr)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===br)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===Er||n===Tr)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===wr)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Er)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ar||n===Rr||n===Cr||n===Pr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ar)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const p0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m0=`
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

}`;class g0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Kl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fn({vertexShader:p0,fragmentShader:m0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x0 extends Vi{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new g0,p={},y=t.getContextAttributes();let _=null,v=null;const w=[],T=[],A=new qe;let C=null;const S=new Zt;S.viewport=new lt;const M=new Zt;M.viewport=new lt;const R=[S,M],I=new Fh;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ee=w[j];return ee===void 0&&(ee=new Pa,w[j]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(j){let ee=w[j];return ee===void 0&&(ee=new Pa,w[j]=ee),ee.getGripSpace()},this.getHand=function(j){let ee=w[j];return ee===void 0&&(ee=new Pa,w[j]=ee),ee.getHandSpace()};function W(j){const ee=T.indexOf(j.inputSource);if(ee===-1)return;const k=w[ee];k!==void 0&&(k.update(j.inputSource,j.frame,c||a),k.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",q);for(let j=0;j<w.length;j++){const ee=T[j];ee!==null&&(T[j]=null,w[j].disconnect(ee))}U=null,B=null,g.reset();for(const j in p)delete p[j];e.setRenderTarget(_),f=null,u=null,d=null,i=null,v=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",H),i.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,se=null,Q=null;y.depth&&(Q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=y.stencil?hs:cs,se=y.stencil?ls:ci);const de={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(de),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new hi(u.textureWidth,u.textureHeight,{format:dn,type:vn,depthTexture:new $l(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const k={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,k),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new hi(f.framebufferWidth,f.framebufferHeight,{format:dn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Je.setContext(i),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(j){for(let ee=0;ee<j.removed.length;ee++){const k=j.removed[ee],se=T.indexOf(k);se>=0&&(T[se]=null,w[se].disconnect(k))}for(let ee=0;ee<j.added.length;ee++){const k=j.added[ee];let se=T.indexOf(k);if(se===-1){for(let de=0;de<w.length;de++)if(de>=T.length){T.push(k),se=de;break}else if(T[de]===null){T[de]=k,se=de;break}if(se===-1)break}const Q=w[se];Q&&Q.connect(k)}}const V=new D,ie=new D;function fe(j,ee,k){V.setFromMatrixPosition(ee.matrixWorld),ie.setFromMatrixPosition(k.matrixWorld);const se=V.distanceTo(ie),Q=ee.projectionMatrix.elements,de=k.projectionMatrix.elements,Fe=Q[14]/(Q[10]-1),L=Q[14]/(Q[10]+1),et=(Q[9]+1)/Q[5],Ce=(Q[9]-1)/Q[5],Le=(Q[8]-1)/Q[0],Me=(de[8]+1)/de[0],pt=Fe*Le,we=Fe*Me,Ve=se/(-Le+Me),Et=Ve*-Le;if(ee.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Et),j.translateZ(Ve),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Q[10]===-1)j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Mt=Fe+Ve,P=L+Ve,b=pt-Et,G=we+(se-Et),K=et*L/P*Mt,ne=Ce*L/P*Mt;j.projectionMatrix.makePerspective(b,G,K,ne,Mt,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Se(j,ee){ee===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ee.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ee=j.near,k=j.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(k=g.depthFar)),I.near=M.near=S.near=ee,I.far=M.far=S.far=k,(U!==I.near||B!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=j.layers.mask|6,S.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;const se=j.parent,Q=I.cameras;Se(I,se);for(let de=0;de<Q.length;de++)Se(Q[de],se);Q.length===2?fe(I,S,M):I.projectionMatrix.copy(S.projectionMatrix),Ge(j,I,se)};function Ge(j,ee,k){k===null?j.matrix.copy(ee.matrixWorld):(j.matrix.copy(k.matrixWorld),j.matrix.invert(),j.matrix.multiply(ee.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Lr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(j){return p[j]};let Ze=null;function ht(j,ee){if(h=ee.getViewerPose(c||a),m=ee,h!==null){const k=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let se=!1;k.length!==I.cameras.length&&(I.cameras.length=0,se=!0);for(let L=0;L<k.length;L++){const et=k[L];let Ce=null;if(f!==null)Ce=f.getViewport(et);else{const Me=d.getViewSubImage(u,et);Ce=Me.viewport,L===0&&(e.setRenderTargetTextures(v,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(v))}let Le=R[L];Le===void 0&&(Le=new Zt,Le.layers.enable(L),Le.viewport=new lt,R[L]=Le),Le.matrix.fromArray(et.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(et.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),L===0&&(I.matrix.copy(Le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),se===!0&&I.cameras.push(Le)}const Q=i.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const L=d.getDepthInformation(k[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(Q&&Q.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let L=0;L<k.length;L++){const et=k[L].camera;if(et){let Ce=p[et];Ce||(Ce=new Kl,p[et]=Ce);const Le=d.getCameraImage(et);Ce.sourceTexture=Le}}}}for(let k=0;k<w.length;k++){const se=T[k],Q=w[k];se!==null&&Q!==void 0&&Q.update(se,ee,c||a)}Ze&&Ze(j,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}const Je=new Jl;Je.setAnimationLoop(ht),this.setAnimationLoop=function(j){Ze=j},this.dispose=function(){}}}const ei=new an,_0=new it;function M0(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Wl(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,ei.copy(v),ei.x*=-1,ei.y*=-1,ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),g.envMapRotation.value.setFromMatrix4(_0.makeRotationFromEuler(ei)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function v0(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=i[y.id];v===void 0&&(m(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",g));const w=_.program;n.updateUBOMapping(y,w);const T=e.render.frame;s[y.id]!==T&&(u(y),s[y.id]=T)}function h(y){const _=d();y.__bindingPointIndex=_;const v=r.createBuffer(),w=y.__size,T=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,w,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,v),v}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=i[y.id],v=y.uniforms,w=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let T=0,A=v.length;T<A;T++){const C=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,M=C.length;S<M;S++){const R=C[S];if(f(R,T,S,w)===!0){const I=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let W=0;W<U.length;W++){const H=U[W],q=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,I+B,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,_,v,w){const T=y.value,A=_+"_"+v;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{const C=w[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return w[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(y){const _=y.uniforms;let v=0;const w=16;for(let A=0,C=_.length;A<C;A++){const S=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,R=S.length;M<R;M++){const I=S[M],U=Array.isArray(I.value)?I.value:[I.value];for(let B=0,W=U.length;B<W;B++){const H=U[B],q=x(H),V=v%w,ie=V%q.boundary,fe=V+ie;v+=ie,fe!==0&&w-fe<q.storage&&(v+=w-fe),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=q.storage}}}const T=v%w;return T>0&&(v+=w-T),y.__size=v,y.__cache={},this}function x(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class y0{constructor(e={}){const{canvas:t=jc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=Wt;let T=0,A=0,C=null,S=-1,M=null;const R=new lt,I=new lt;let U=null;const B=new Ye(0);let W=0,H=t.width,q=t.height,V=1,ie=null,fe=null;const Se=new lt(0,0,H,q),Ge=new lt(0,0,H,q);let Ze=!1;const ht=new Xr;let Je=!1,j=!1;const ee=new it,k=new D,se=new lt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function Fe(){return C===null?V:1}let L=n;function et(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ur}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ae,!1),L===null){const F="webgl2";if(L=et(F,E),L===null)throw et(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ce,Le,Me,pt,we,Ve,Et,Mt,P,b,G,K,ne,$,Re,ce,Ee,Te,oe,xe,Ue,Ae,pe,ke;function N(){Ce=new Lu(L),Ce.init(),Ae=new u0(L,Ce),Le=new wu(L,Ce,e,Ae),Me=new d0(L,Ce),Le.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),pt=new zu(L),we=new Jp,Ve=new f0(L,Ce,Me,we,Le,Ae,pt),Et=new Tu(v),Mt=new Pu(v),P=new kh(L),pe=new Su(L,P),b=new Iu(L,P,pt,pe),G=new Nu(L,b,P,pt),oe=new Uu(L,Le,Ve),ce=new Eu(we),K=new Zp(v,Et,Mt,Ce,Le,pe,ce),ne=new M0(v,we),$=new e0,Re=new r0(Ce),Te=new yu(v,Et,Mt,Me,G,f,l),Ee=new c0(v,G,Le),ke=new v0(L,pt,Le,Me),xe=new bu(L,Ce,pt),Ue=new Du(L,Ce,pt),pt.programs=K.programs,v.capabilities=Le,v.extensions=Ce,v.properties=we,v.renderLists=$,v.shadowMap=Ee,v.state=Me,v.info=pt}N();const le=new x0(v,L);this.xr=le,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=Ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(H,q,!1))},this.getSize=function(E){return E.set(H,q)},this.setSize=function(E,F,X=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,q=F,t.width=Math.floor(E*V),t.height=Math.floor(F*V),X===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(H*V,q*V).floor()},this.setDrawingBufferSize=function(E,F,X){H=E,q=F,V=X,t.width=Math.floor(E*X),t.height=Math.floor(F*X),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(Se)},this.setViewport=function(E,F,X,Y){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,F,X,Y),Me.viewport(R.copy(Se).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Ge)},this.setScissor=function(E,F,X,Y){E.isVector4?Ge.set(E.x,E.y,E.z,E.w):Ge.set(E,F,X,Y),Me.scissor(I.copy(Ge).multiplyScalar(V).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(E){Me.setScissorTest(Ze=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,X=!0){let Y=0;if(E){let O=!1;if(C!==null){const re=C.texture.format;O=re===Gr||re===Hr||re===Br}if(O){const re=C.texture.type,me=re===vn||re===ci||re===os||re===ls||re===Fr||re===Or,ye=Te.getClearColor(),_e=Te.getClearAlpha(),ze=ye.r,Ne=ye.g,Pe=ye.b;me?(m[0]=ze,m[1]=Ne,m[2]=Pe,m[3]=_e,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=ze,x[1]=Ne,x[2]=Pe,x[3]=_e,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}F&&(Y|=L.DEPTH_BUFFER_BIT),X&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Te.dispose(),$.dispose(),Re.dispose(),we.dispose(),Et.dispose(),Mt.dispose(),G.dispose(),pe.dispose(),ke.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",pn),le.removeEventListener("sessionend",jr),qn.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=pt.autoReset,F=Ee.enabled,X=Ee.autoUpdate,Y=Ee.needsUpdate,O=Ee.type;N(),pt.autoReset=E,Ee.enabled=F,Ee.autoUpdate=X,Ee.needsUpdate=Y,Ee.type=O}function ae(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function J(E){const F=E.target;F.removeEventListener("dispose",J),be(F)}function be(E){Oe(E),we.remove(E)}function Oe(E){const F=we.get(E).programs;F!==void 0&&(F.forEach(function(X){K.releaseProgram(X)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,Y,O,re){F===null&&(F=Q);const me=O.isMesh&&O.matrixWorld.determinant()<0,ye=ic(E,F,X,Y,O);Me.setMaterial(Y,me);let _e=X.index,ze=1;if(Y.wireframe===!0){if(_e=b.getWireframeAttribute(X),_e===void 0)return;ze=2}const Ne=X.drawRange,Pe=X.attributes.position;let Ke=Ne.start*ze,rt=(Ne.start+Ne.count)*ze;re!==null&&(Ke=Math.max(Ke,re.start*ze),rt=Math.min(rt,(re.start+re.count)*ze)),_e!==null?(Ke=Math.max(Ke,0),rt=Math.min(rt,_e.count)):Pe!=null&&(Ke=Math.max(Ke,0),rt=Math.min(rt,Pe.count));const _t=rt-Ke;if(_t<0||_t===1/0)return;pe.setup(O,Y,ye,X,_e);let ut,ct=xe;if(_e!==null&&(ut=P.get(_e),ct=Ue,ct.setIndex(ut)),O.isMesh)Y.wireframe===!0?(Me.setLineWidth(Y.wireframeLinewidth*Fe()),ct.setMode(L.LINES)):ct.setMode(L.TRIANGLES);else if(O.isLine){let Ie=Y.linewidth;Ie===void 0&&(Ie=1),Me.setLineWidth(Ie*Fe()),O.isLineSegments?ct.setMode(L.LINES):O.isLineLoop?ct.setMode(L.LINE_LOOP):ct.setMode(L.LINE_STRIP)}else O.isPoints?ct.setMode(L.POINTS):O.isSprite&&ct.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))ct.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ie=O._multiDrawStarts,mt=O._multiDrawCounts,tt=O._multiDrawCount,Xt=_e?P.get(_e).bytesPerElement:1,fi=we.get(Y).currentProgram.getUniforms();for(let Yt=0;Yt<tt;Yt++)fi.setValue(L,"_gl_DrawID",Yt),ct.render(Ie[Yt]/Xt,mt[Yt])}else if(O.isInstancedMesh)ct.renderInstances(Ke,_t,O.count);else if(X.isInstancedBufferGeometry){const Ie=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,mt=Math.min(X.instanceCount,Ie);ct.renderInstances(Ke,_t,mt)}else ct.render(Ke,_t)};function dt(E,F,X){E.transparent===!0&&E.side===yt&&E.forceSinglePass===!1?(E.side=kt,E.needsUpdate=!0,ms(E,F,X),E.side=Xn,E.needsUpdate=!0,ms(E,F,X),E.side=yt):ms(E,F,X)}this.compile=function(E,F,X=null){X===null&&(X=E),p=Re.get(X),p.init(F),_.push(p),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==X&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const Y=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const re=O.material;if(re)if(Array.isArray(re))for(let me=0;me<re.length;me++){const ye=re[me];dt(ye,X,O),Y.add(ye)}else dt(re,X,O),Y.add(re)}),p=_.pop(),Y},this.compileAsync=function(E,F,X=null){const Y=this.compile(E,F,X);return new Promise(O=>{function re(){if(Y.forEach(function(me){we.get(me).currentProgram.isReady()&&Y.delete(me)}),Y.size===0){O(E);return}setTimeout(re,10)}Ce.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let st=null;function yn(E){st&&st(E)}function pn(){qn.stop()}function jr(){qn.start()}const qn=new Jl;qn.setAnimationLoop(yn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(E){st=E,le.setAnimationLoop(E),E===null?qn.stop():qn.start()},le.addEventListener("sessionstart",pn),le.addEventListener("sessionend",jr),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,C),p=Re.get(E,_.length),p.init(F),_.push(p),ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ht.setFromProjectionMatrix(ee,Mn,F.reversedDepth),j=this.localClippingEnabled,Je=ce.init(this.clippingPlanes,j),g=$.get(E,y.length),g.init(),y.push(g),le.enabled===!0&&le.isPresenting===!0){const re=v.xr.getDepthSensingMesh();re!==null&&aa(re,F,-1/0,v.sortObjects)}aa(E,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ie,fe),de=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,de&&Te.addToRenderList(g,E),this.info.render.frame++,Je===!0&&ce.beginShadows();const X=p.state.shadowsArray;Ee.render(X,E,F),Je===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const re=F.cameras;if(O.length>0)for(let me=0,ye=re.length;me<ye;me++){const _e=re[me];Jr(Y,O,E,_e)}de&&Te.render(E);for(let me=0,ye=re.length;me<ye;me++){const _e=re[me];Zr(g,E,_e,_e.viewport)}}else O.length>0&&Jr(Y,O,E,F),de&&Te.render(E),Zr(g,E,F);C!==null&&A===0&&(Ve.updateMultisampleRenderTarget(C),Ve.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,F),pe.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],Je===!0&&ce.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function aa(E,F,X,Y){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ht.intersectsSprite(E)){Y&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ee);const me=G.update(E),ye=E.material;ye.visible&&g.push(E,me,ye,X,se.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ht.intersectsObject(E))){const me=G.update(E),ye=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),se.copy(me.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(ee)),Array.isArray(ye)){const _e=me.groups;for(let ze=0,Ne=_e.length;ze<Ne;ze++){const Pe=_e[ze],Ke=ye[Pe.materialIndex];Ke&&Ke.visible&&g.push(E,me,Ke,X,se.z,Pe)}}else ye.visible&&g.push(E,me,ye,X,se.z,null)}}const re=E.children;for(let me=0,ye=re.length;me<ye;me++)aa(re[me],F,X,Y)}function Zr(E,F,X,Y){const O=E.opaque,re=E.transmissive,me=E.transparent;p.setupLightsView(X),Je===!0&&ce.setGlobalState(v.clippingPlanes,X),Y&&Me.viewport(R.copy(Y)),O.length>0&&ps(O,F,X),re.length>0&&ps(re,F,X),me.length>0&&ps(me,F,X),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Jr(E,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new hi(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?fs:vn,minFilter:oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const re=p.state.transmissionRenderTarget[Y.id],me=Y.viewport||R;re.setSize(me.z*v.transmissionResolutionScale,me.w*v.transmissionResolutionScale);const ye=v.getRenderTarget(),_e=v.getActiveCubeFace(),ze=v.getActiveMipmapLevel();v.setRenderTarget(re),v.getClearColor(B),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),de&&Te.render(X);const Ne=v.toneMapping;v.toneMapping=Gn;const Pe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Je===!0&&ce.setGlobalState(v.clippingPlanes,Y),ps(E,X,Y),Ve.updateMultisampleRenderTarget(re),Ve.updateRenderTargetMipmap(re),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let rt=0,_t=F.length;rt<_t;rt++){const ut=F[rt],ct=ut.object,Ie=ut.geometry,mt=ut.material,tt=ut.group;if(mt.side===yt&&ct.layers.test(Y.layers)){const Xt=mt.side;mt.side=kt,mt.needsUpdate=!0,Qr(ct,X,Y,Ie,mt,tt),mt.side=Xt,mt.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ve.updateMultisampleRenderTarget(re),Ve.updateRenderTargetMipmap(re))}v.setRenderTarget(ye,_e,ze),v.setClearColor(B,W),Pe!==void 0&&(Y.viewport=Pe),v.toneMapping=Ne}function ps(E,F,X){const Y=F.isScene===!0?F.overrideMaterial:null;for(let O=0,re=E.length;O<re;O++){const me=E[O],ye=me.object,_e=me.geometry,ze=me.group;let Ne=me.material;Ne.allowOverride===!0&&Y!==null&&(Ne=Y),ye.layers.test(X.layers)&&Qr(ye,F,X,_e,Ne,ze)}}function Qr(E,F,X,Y,O,re){E.onBeforeRender(v,F,X,Y,O,re),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,F,X,Y,E,re),O.transparent===!0&&O.side===yt&&O.forceSinglePass===!1?(O.side=kt,O.needsUpdate=!0,v.renderBufferDirect(X,F,Y,O,E,re),O.side=Xn,O.needsUpdate=!0,v.renderBufferDirect(X,F,Y,O,E,re),O.side=yt):v.renderBufferDirect(X,F,Y,O,E,re),E.onAfterRender(v,F,X,Y,O,re)}function ms(E,F,X){F.isScene!==!0&&(F=Q);const Y=we.get(E),O=p.state.lights,re=p.state.shadowsArray,me=O.state.version,ye=K.getParameters(E,O.state,re,F,X),_e=K.getProgramCacheKey(ye);let ze=Y.programs;Y.environment=E.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(E.isMeshStandardMaterial?Mt:Et).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",J),ze=new Map,Y.programs=ze);let Ne=ze.get(_e);if(Ne!==void 0){if(Y.currentProgram===Ne&&Y.lightsStateVersion===me)return to(E,ye),Ne}else ye.uniforms=K.getUniforms(E),E.onBeforeCompile(ye,v),Ne=K.acquireProgram(ye,_e),ze.set(_e,Ne),Y.uniforms=ye.uniforms;const Pe=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=ce.uniform),to(E,ye),Y.needsLights=ac(E),Y.lightsStateVersion=me,Y.needsLights&&(Pe.ambientLightColor.value=O.state.ambient,Pe.lightProbe.value=O.state.probe,Pe.directionalLights.value=O.state.directional,Pe.directionalLightShadows.value=O.state.directionalShadow,Pe.spotLights.value=O.state.spot,Pe.spotLightShadows.value=O.state.spotShadow,Pe.rectAreaLights.value=O.state.rectArea,Pe.ltc_1.value=O.state.rectAreaLTC1,Pe.ltc_2.value=O.state.rectAreaLTC2,Pe.pointLights.value=O.state.point,Pe.pointLightShadows.value=O.state.pointShadow,Pe.hemisphereLights.value=O.state.hemi,Pe.directionalShadowMap.value=O.state.directionalShadowMap,Pe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pe.spotShadowMap.value=O.state.spotShadowMap,Pe.spotLightMatrix.value=O.state.spotLightMatrix,Pe.spotLightMap.value=O.state.spotLightMap,Pe.pointShadowMap.value=O.state.pointShadowMap,Pe.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Ne,Y.uniformsList=null,Ne}function eo(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=qs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function to(E,F){const X=we.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function ic(E,F,X,Y,O){F.isScene!==!0&&(F=Q),Ve.resetTextureUnits();const re=F.fog,me=Y.isMeshStandardMaterial?F.environment:null,ye=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Hi,_e=(Y.isMeshStandardMaterial?Mt:Et).get(Y.envMap||me),ze=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ne=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Pe=!!X.morphAttributes.position,Ke=!!X.morphAttributes.normal,rt=!!X.morphAttributes.color;let _t=Gn;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_t=v.toneMapping);const ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ct=ut!==void 0?ut.length:0,Ie=we.get(Y),mt=p.state.lights;if(Je===!0&&(j===!0||E!==M)){const zt=E===M&&Y.id===S;ce.setState(Y,E,zt)}let tt=!1;Y.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==mt.state.version||Ie.outputColorSpace!==ye||O.isBatchedMesh&&Ie.batching===!1||!O.isBatchedMesh&&Ie.batching===!0||O.isBatchedMesh&&Ie.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ie.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ie.instancing===!1||!O.isInstancedMesh&&Ie.instancing===!0||O.isSkinnedMesh&&Ie.skinning===!1||!O.isSkinnedMesh&&Ie.skinning===!0||O.isInstancedMesh&&Ie.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ie.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ie.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ie.instancingMorph===!1&&O.morphTexture!==null||Ie.envMap!==_e||Y.fog===!0&&Ie.fog!==re||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ce.numPlanes||Ie.numIntersection!==ce.numIntersection)||Ie.vertexAlphas!==ze||Ie.vertexTangents!==Ne||Ie.morphTargets!==Pe||Ie.morphNormals!==Ke||Ie.morphColors!==rt||Ie.toneMapping!==_t||Ie.morphTargetsCount!==ct)&&(tt=!0):(tt=!0,Ie.__version=Y.version);let Xt=Ie.currentProgram;tt===!0&&(Xt=ms(Y,F,O));let fi=!1,Yt=!1,qi=!1;const gt=Xt.getUniforms(),Qt=Ie.uniforms;if(Me.useProgram(Xt.program)&&(fi=!0,Yt=!0,qi=!0),Y.id!==S&&(S=Y.id,Yt=!0),fi||M!==E){Me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),gt.setValue(L,"projectionMatrix",E.projectionMatrix),gt.setValue(L,"viewMatrix",E.matrixWorldInverse);const Bt=gt.map.cameraPosition;Bt!==void 0&&Bt.setValue(L,k.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&gt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&gt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Yt=!0,qi=!0)}if(O.isSkinnedMesh){gt.setOptional(L,O,"bindMatrix"),gt.setOptional(L,O,"bindMatrixInverse");const zt=O.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),gt.setValue(L,"boneTexture",zt.boneTexture,Ve))}O.isBatchedMesh&&(gt.setOptional(L,O,"batchingTexture"),gt.setValue(L,"batchingTexture",O._matricesTexture,Ve),gt.setOptional(L,O,"batchingIdTexture"),gt.setValue(L,"batchingIdTexture",O._indirectTexture,Ve),gt.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&gt.setValue(L,"batchingColorTexture",O._colorsTexture,Ve));const en=X.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&oe.update(O,X,Xt),(Yt||Ie.receiveShadow!==O.receiveShadow)&&(Ie.receiveShadow=O.receiveShadow,gt.setValue(L,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Qt.envMap.value=_e,Qt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(Qt.envMapIntensity.value=F.environmentIntensity),Yt&&(gt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ie.needsLights&&sc(Qt,qi),re&&Y.fog===!0&&ne.refreshFogUniforms(Qt,re),ne.refreshMaterialUniforms(Qt,Y,V,q,p.state.transmissionRenderTarget[E.id]),qs.upload(L,eo(Ie),Qt,Ve)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(qs.upload(L,eo(Ie),Qt,Ve),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&gt.setValue(L,"center",O.center),gt.setValue(L,"modelViewMatrix",O.modelViewMatrix),gt.setValue(L,"normalMatrix",O.normalMatrix),gt.setValue(L,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const zt=Y.uniformsGroups;for(let Bt=0,ra=zt.length;Bt<ra;Bt++){const $n=zt[Bt];ke.update($n,Xt),ke.bind($n,Xt)}}return Xt}function sc(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ac(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,F,X){const Y=we.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),we.get(E.texture).__webglTexture=F,we.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const X=we.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const rc=L.createFramebuffer();this.setRenderTarget=function(E,F=0,X=0){C=E,T=F,A=X;let Y=!0,O=null,re=!1,me=!1;if(E){const _e=we.get(E);if(_e.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(_e.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(_e.__hasExternalTextures)Ve.rebindTextures(E,we.get(E.texture).__webglTexture,we.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pe=E.depthTexture;if(_e.__boundDepthTexture!==Pe){if(Pe!==null&&we.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}const ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(me=!0);const Ne=we.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?O=Ne[F][X]:O=Ne[F],re=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?O=we.get(E).__webglMultisampledFramebuffer:Array.isArray(Ne)?O=Ne[X]:O=Ne,R.copy(E.viewport),I.copy(E.scissor),U=E.scissorTest}else R.copy(Se).multiplyScalar(V).floor(),I.copy(Ge).multiplyScalar(V).floor(),U=Ze;if(X!==0&&(O=rc),Me.bindFramebuffer(L.FRAMEBUFFER,O)&&Y&&Me.drawBuffers(E,O),Me.viewport(R),Me.scissor(I),Me.setScissorTest(U),re){const _e=we.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,X)}else if(me){const _e=F;for(let ze=0;ze<E.textures.length;ze++){const Ne=we.get(E.textures[ze]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ze,Ne.__webglTexture,X,_e)}}else if(E!==null&&X!==0){const _e=we.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(E,F,X,Y,O,re,me,ye=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(_e=_e[me]),_e){Me.bindFramebuffer(L.FRAMEBUFFER,_e);try{const ze=E.textures[ye],Ne=ze.format,Pe=ze.type;if(!Le.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-Y&&X>=0&&X<=E.height-O&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye),L.readPixels(F,X,Y,O,Ae.convert(Ne),Ae.convert(Pe),re))}finally{const ze=C!==null?we.get(C).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,Y,O,re,me,ye=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(_e=_e[me]),_e)if(F>=0&&F<=E.width-Y&&X>=0&&X<=E.height-O){Me.bindFramebuffer(L.FRAMEBUFFER,_e);const ze=E.textures[ye],Ne=ze.format,Pe=ze.type;if(!Le.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ke),L.bufferData(L.PIXEL_PACK_BUFFER,re.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye),L.readPixels(F,X,Y,O,Ae.convert(Ne),Ae.convert(Pe),0);const rt=C!==null?we.get(C).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,rt);const _t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Zc(L,_t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ke),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,re),L.deleteBuffer(Ke),L.deleteSync(_t),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,X=0){const Y=Math.pow(2,-X),O=Math.floor(E.image.width*Y),re=Math.floor(E.image.height*Y),me=F!==null?F.x:0,ye=F!==null?F.y:0;Ve.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,me,ye,O,re),Me.unbindTexture()};const oc=L.createFramebuffer(),lc=L.createFramebuffer();this.copyTextureToTexture=function(E,F,X=null,Y=null,O=0,re=null){re===null&&(O!==0?(ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=O,O=0):re=0);let me,ye,_e,ze,Ne,Pe,Ke,rt,_t;const ut=E.isCompressedTexture?E.mipmaps[re]:E.image;if(X!==null)me=X.max.x-X.min.x,ye=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,ze=X.min.x,Ne=X.min.y,Pe=X.isBox3?X.min.z:0;else{const en=Math.pow(2,-O);me=Math.floor(ut.width*en),ye=Math.floor(ut.height*en),E.isDataArrayTexture?_e=ut.depth:E.isData3DTexture?_e=Math.floor(ut.depth*en):_e=1,ze=0,Ne=0,Pe=0}Y!==null?(Ke=Y.x,rt=Y.y,_t=Y.z):(Ke=0,rt=0,_t=0);const ct=Ae.convert(F.format),Ie=Ae.convert(F.type);let mt;F.isData3DTexture?(Ve.setTexture3D(F,0),mt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ve.setTexture2DArray(F,0),mt=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(F,0),mt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const tt=L.getParameter(L.UNPACK_ROW_LENGTH),Xt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),fi=L.getParameter(L.UNPACK_SKIP_PIXELS),Yt=L.getParameter(L.UNPACK_SKIP_ROWS),qi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ut.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pe);const gt=E.isDataArrayTexture||E.isData3DTexture,Qt=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const en=we.get(E),zt=we.get(F),Bt=we.get(en.__renderTarget),ra=we.get(zt.__renderTarget);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Bt.__webglFramebuffer),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,ra.__webglFramebuffer);for(let $n=0;$n<_e;$n++)gt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(E).__webglTexture,O,Pe+$n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(F).__webglTexture,re,_t+$n)),L.blitFramebuffer(ze,Ne,me,ye,Ke,rt,me,ye,L.DEPTH_BUFFER_BIT,L.NEAREST);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||we.has(E)){const en=we.get(E),zt=we.get(F);Me.bindFramebuffer(L.READ_FRAMEBUFFER,oc),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,lc);for(let Bt=0;Bt<_e;Bt++)gt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,en.__webglTexture,O,Pe+Bt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,en.__webglTexture,O),Qt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.__webglTexture,re,_t+Bt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zt.__webglTexture,re),O!==0?L.blitFramebuffer(ze,Ne,me,ye,Ke,rt,me,ye,L.COLOR_BUFFER_BIT,L.NEAREST):Qt?L.copyTexSubImage3D(mt,re,Ke,rt,_t+Bt,ze,Ne,me,ye):L.copyTexSubImage2D(mt,re,Ke,rt,ze,Ne,me,ye);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Qt?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(mt,re,Ke,rt,_t,me,ye,_e,ct,Ie,ut.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(mt,re,Ke,rt,_t,me,ye,_e,ct,ut.data):L.texSubImage3D(mt,re,Ke,rt,_t,me,ye,_e,ct,Ie,ut):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,re,Ke,rt,me,ye,ct,Ie,ut.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,re,Ke,rt,ut.width,ut.height,ct,ut.data):L.texSubImage2D(L.TEXTURE_2D,re,Ke,rt,me,ye,ct,Ie,ut);L.pixelStorei(L.UNPACK_ROW_LENGTH,tt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,fi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qi),re===0&&F.generateMipmaps&&L.generateMipmap(mt),Me.unbindTexture()},this.initRenderTarget=function(E){we.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),Me.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,Me.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}function Vt(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Rt;let c=0;for(let h=0;h<r.length;++h){const d=r[h];let u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const d=[];for(let u=0;u<r.length;++u){const f=r[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(const h in s){const d=hl(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);const m=hl(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function hl(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const a=new e(s),o=new Dt(a,t,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){const x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}const $e={ROAD_HALF:7.6,LANE:3.5,PARK_OFFSET:5.75,SIDEWALK_OFFSET:9.25,ZS:[-520,-400,-280,-160,-40,80,200,320,440,560],MAIN_X:[-590,-480,-370,-260,-150],EAST_X:[190,305,420,535,625]},Ri=[{id:"main",xMin:-650,xMax:-110,zMin:-590,zMax:610,xs:$e.MAIN_X,zs:$e.ZS},{id:"east",xMin:130,xMax:705,zMin:-590,zMax:610,xs:$e.EAST_X,zs:$e.ZS},{id:"sunset",xMin:-92,xMax:92,zMin:-520,zMax:-280,xs:[-48,48],zs:[-480,-400,-320]},{id:"starfish",xMin:-92,xMax:92,zMin:-130,zMax:90,xs:[-44,44],zs:[-100,-40,50]}],Dr=[{xMin:-650,xMax:-110,zMin:-590,zMax:610,id:"main"},{xMin:130,xMax:705,zMin:-590,zMax:610,id:"east"},{xMin:-92,xMax:92,zMin:-520,zMax:-280,id:"sunset"},{xMin:-92,xMax:92,zMin:-130,zMax:90,id:"starfish"},{xMin:698,xMax:850,zMin:382,zMax:402,id:"pier"}],S0=[{x1:-150,z1:-400,x2:-48,z2:-400,name:"SUNSET CAUSEWAY WEST"},{x1:48,z1:-400,x2:190,z2:-400,name:"SUNSET CAUSEWAY EAST"},{x1:-150,z1:-40,x2:-44,z2:-40,name:"STARFISH BRIDGE WEST"},{x1:44,z1:-40,x2:190,z2:-40,name:"STARFISH BRIDGE EAST"}],An={port:{name:"港务区",en:"THE DOCKS",sub:"集装箱、夜班工人和没人问的问题"},downtown:{name:"市中心",en:"DOWNTOWN",sub:"玻璃幕墙映着一整座城市的野心"},littleHavana:{name:"小哈瓦那",en:"LITTLE HAVANA",sub:"音乐从每扇窗里漏出来"},art:{name:"艺术区",en:"ART DISTRICT",sub:"旧仓库、新钞票、彻夜不灭的霓虹"},starfish:{name:"海星岛",en:"STARFISH ISLAND",sub:"通往有钱人的桥，从来都不便宜"},sunset:{name:"落日岛",en:"SUNSET KEY",sub:"游艇、鸡尾酒与体面的谎言"},vicePoint:{name:"霓虹角",en:"VICE POINT",sub:"白天的度假胜地，夜晚的欲望橱窗"},washington:{name:"华盛顿海滩",en:"WASHINGTON BEACH",sub:"装饰艺术酒店与永不停歇的派对"},oceanBeach:{name:"海洋海滩",en:"OCEAN BEACH",sub:"沿着海风一直开，直到路灯熄灭"}};function b0(r,e){return r>130?e<-180?An.vicePoint:e<190?An.washington:An.oceanBeach:r>-110&&e<-280?An.sunset:r>-110?An.starfish:r>-365?An.downtown:e>130?An.littleHavana:e<-200?An.port:An.art}function Cn(r,e){for(const t of Dr)if(r>=t.xMin&&r<=t.xMax&&e>=t.zMin&&e<=t.zMax)return!0;return!1}function Lt(r,e,t){let n=(e-r+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),r+n*t}function w0(r,e,t,n){const i=r-t,s=e-n;return i*i+s*s}function rs(r){let e=r>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function mn(r,e){return e[Math.floor(r()*e.length)]}function Qe(r,e,t){return e+r()*(t-e)}function Ha(r,e){const t=new Ye(e),n=r.attributes.position.count,i=new Float32Array(n*3);for(let s=0;s<n;s++)i[s*3]=t.r,i[s*3+1]=t.g,i[s*3+2]=t.b;return r.setAttribute("color",new Dt(i,3)),r}function At(r,e,t){const n=document.createElement("canvas");n.width=r,n.height=e;const i=n.getContext("2d");t(i,r,e);const s=new Ph(n);return s.colorSpace=Wt,s.wrapS=s.wrapT=Vn,s.anisotropy=8,s}const Bn=[{wall:"#f3a9c3",dark:"#b95485",trim:"#fff1e8",accent:"#20bcb6",window:"#173b4a",lit:"#ffd182"},{wall:"#f2dcb6",dark:"#b38661",trim:"#fff8e7",accent:"#20a7a5",window:"#1a3845",lit:"#ffd48c"},{wall:"#9edbd8",dark:"#4c9aa3",trim:"#f6f3dd",accent:"#ee668f",window:"#153443",lit:"#ffe0a0"},{wall:"#c9b0e7",dark:"#7e66aa",trim:"#fbf0ff",accent:"#5fe5d2",window:"#1b2f4b",lit:"#ffd091"},{wall:"#f5bb8c",dark:"#c68258",trim:"#fff2df",accent:"#219e9d",window:"#1d3841",lit:"#ffe1a5"},{wall:"#ece7db",dark:"#aaa69d",trim:"#ffffff",accent:"#ea6e9a",window:"#1c3d4c",lit:"#ffdc97"},{wall:"#ee8b70",dark:"#a64f47",trim:"#ffe9d5",accent:"#27bbae",window:"#1a313c",lit:"#ffd996"},{wall:"#88b8e6",dark:"#4d78ad",trim:"#eef6ff",accent:"#ff7ca8",window:"#172d4a",lit:"#ffe1a0"},{wall:"#e8d17c",dark:"#ad8b3d",trim:"#fff8d8",accent:"#d95f83",window:"#213941",lit:"#ffe7a6"}];function E0(r,e){return At(256,512,(t,n,i)=>{const s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,r.wall),s.addColorStop(1,r.wall),t.fillStyle=s,t.fillRect(0,0,n,i);for(let h=0;h<350;h++)t.fillStyle=`rgba(${e%2?"255,255,255":"20,20,40"},${.025+Math.random()*.035})`,t.fillRect(Math.random()*n,Math.random()*i,2+Math.random()*24,1+Math.random()*2);t.fillStyle=r.trim,t.globalAlpha=.26;for(let h=0;h<n;h+=16)t.fillRect(h,0,2,i);t.globalAlpha=1;const a=4,o=6,l=n/a,c=i/o;for(let h=0;h<o;h++){const d=h*c;t.fillStyle="rgba(40,25,55,.12)",t.fillRect(0,d+c-7,n,7),t.fillStyle=r.trim,t.globalAlpha=.72,t.fillRect(0,d+c-12,n,4),t.globalAlpha=1,t.fillStyle=r.dark,t.globalAlpha=.24,t.fillRect(0,d,n,3),t.globalAlpha=1}t.fillStyle=r.trim,t.globalAlpha=.34,t.fillRect(n/2-13,0,26,i),t.globalAlpha=1,t.fillStyle=r.accent,t.globalAlpha=.55,t.fillRect(n/2-16,0,3,i),t.fillRect(n/2+13,0,3,i),t.globalAlpha=1;for(let h=0;h<o;h++)for(let d=0;d<a;d++){const u=d*l+15,f=h*c+25,m=l-30,x=c-56;t.fillStyle=r.trim,t.fillRect(u-4,f-4,m+8,x+8),t.fillStyle="#213541",t.fillRect(u-1,f-1,m+2,x+2);const g=t.createLinearGradient(u,f,u+m,f+x);if(g.addColorStop(0,"#4b8fa3"),g.addColorStop(.45,"#1a3a4b"),g.addColorStop(1,"#122738"),t.fillStyle=g,t.fillRect(u+1,f+1,m-2,x-2),(h*7+d*13+e*5)%11<3){const y=t.createLinearGradient(u,f,u,f+x);y.addColorStop(0,r.lit),y.addColorStop(1,"#c77c50"),t.globalAlpha=.88,t.fillStyle=y,t.fillRect(u+1,f+1,m-2,x-2),t.globalAlpha=1,t.fillStyle="rgba(30,25,45,.28)",t.fillRect(u+m*.48,f+1,2,x-2),t.fillStyle="rgba(30,25,45,.35)",t.fillRect(u+1,f+x*.42,m-2,2)}if(t.fillStyle=r.dark,t.fillRect(u-6,f-9,m+12,4),t.fillStyle=r.accent,t.fillRect(u+m*.25,f-11,m*.5,3),(h+e)%3===0){t.fillStyle=r.trim,t.fillRect(u-7,f+x+4,m+14,4);for(let y=u-5;y<u+m+5;y+=7)t.fillStyle=r.dark,t.globalAlpha=.8,t.fillRect(y,f+x-2,2,14);t.globalAlpha=1}}t.strokeStyle=r.trim,t.lineWidth=4,t.globalAlpha=.75;for(let h=0;h<3;h++)t.beginPath(),t.moveTo(45+h*16,16+h*5),t.lineTo(n-45-h*16,16+h*5),t.stroke();t.globalAlpha=1})}function T0(r,e){return At(256,512,(t,n,i)=>{const s=t.createLinearGradient(0,0,n,i);s.addColorStop(0,"#2a4e6d"),s.addColorStop(.4,"#14273f"),s.addColorStop(1,"#3c315e"),t.fillStyle=s,t.fillRect(0,0,n,i);const a=4,o=8,l=n/a,c=i/o;for(let d=0;d<o;d++)for(let u=0;u<a;u++){const f=u*l+4,m=d*c+4,x=l-8,g=c-8,p=(d*31+u*17+e*23)%17,y=["#183854","#214f6c","#2e6880","#192f50","#3c4e7d","#203d5e"];t.fillStyle=y[p%y.length],t.fillRect(f,m,x,g),t.fillStyle="rgba(255,145,166,.12)",t.beginPath(),t.moveTo(f,m+g*.55),t.lineTo(f+x,m),t.lineTo(f+x,m+g*.3),t.lineTo(f,m+g),t.fill(),p===2||p===9?(t.fillStyle=r.lit,t.globalAlpha=.72,t.fillRect(f+2,m+2,x-4,g-4),t.globalAlpha=1):p===5&&(t.fillStyle="#5ad3da",t.globalAlpha=.36,t.fillRect(f+2,m+2,x-4,g-4),t.globalAlpha=1)}t.strokeStyle="rgba(147,201,222,.32)",t.lineWidth=3;for(let d=0;d<=a;d++)t.beginPath(),t.moveTo(d*l,0),t.lineTo(d*l,i),t.stroke();for(let d=0;d<=o;d++)t.beginPath(),t.moveTo(0,d*c),t.lineTo(n,d*c),t.stroke();const h=t.createLinearGradient(0,i*.3,n,i*.7);h.addColorStop(0,"rgba(255,140,125,0)"),h.addColorStop(.5,"rgba(255,150,131,.24)"),h.addColorStop(1,"rgba(255,110,170,0)"),t.fillStyle=h,t.fillRect(0,0,n,i)})}function A0(r,e){return At(256,512,(t,n,i)=>{t.fillStyle=r.wall,t.fillRect(0,0,n,i);for(let c=0;c<550;c++){t.fillStyle=`rgba(${e%2?"255,255,255":"40,20,30"},${.025+Math.random()*.04})`;const h=Math.random()*n,d=Math.random()*i;t.fillRect(h,d,3+Math.random()*16,2+Math.random()*3)}const s=4,a=4,o=n/s,l=i/a;for(let c=0;c<a;c++){t.fillStyle=r.dark,t.globalAlpha=.25,t.fillRect(0,c*l+l-10,n,4),t.globalAlpha=1,t.fillStyle=r.trim,t.globalAlpha=.35,t.fillRect(0,c*l+l-5,n,2),t.globalAlpha=1;for(let h=0;h<s;h++){const d=h*o+22,u=c*l+40,f=o-44,m=l-92;t.fillStyle=r.trim,t.fillRect(d-5,u-5,f+10,m+10),t.fillStyle=r.window,t.fillRect(d,u,f,m),t.fillStyle="#42768a",t.fillRect(d+3,u+3,f-6,m*.36),(c+h+e)%5===0&&(t.fillStyle=r.lit,t.globalAlpha=.8,t.fillRect(d+2,u+2,f-4,m-4),t.globalAlpha=1),t.fillStyle="rgba(15,25,40,.5)",t.fillRect(d+f/2-1,u,2,m),t.fillRect(d,u+m/2-1,f,2),t.fillStyle=r.dark,t.fillRect(d-14,u,10,m),t.fillRect(d+f+4,u,10,m);for(let x=u+3;x<u+m;x+=6)t.fillStyle="rgba(255,255,255,.18)",t.fillRect(d-13,x,8,2),t.fillRect(d+f+5,x,8,2);t.fillStyle=r.trim,t.beginPath(),t.ellipse(d+f/2,u-5,f/2+6,11,0,Math.PI,0),t.fill(),t.fillStyle=r.window,t.beginPath(),t.ellipse(d+f/2,u-4,f/2-1,7,0,Math.PI,0),t.fill(),t.fillStyle=r.dark,t.fillRect(d-7,u+m+4,f+14,6),t.fillStyle=r.accent;for(let x=0;x<4;x++)t.beginPath(),t.arc(d+8+x*(f-12)/3,u+m+1,4,0,Math.PI*2),t.fill()}}})}function R0(r,e){return At(256,256,(t,n,i)=>{t.fillStyle=r.wall,t.fillRect(0,0,n,i);for(let s=0;s<n;s+=12)t.fillStyle="rgba(15,20,35,.2)",t.fillRect(s,0,2,i),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(s+2,0,2,i);t.fillStyle="rgba(20,25,35,.34)",t.fillRect(0,26,n,4),t.fillRect(0,i-28,n,4),t.fillStyle="#142a38",t.fillRect(24,46,n-48,34),t.fillStyle=r.window,t.fillRect(28,50,n-56,26);for(let s=28;s<n-30;s+=26)t.fillStyle="rgba(255,214,146,.58)",t.fillRect(s+2,52,10,22),t.fillStyle="#0e1b29",t.fillRect(s+22,50,3,26);t.fillStyle=r.dark,t.globalAlpha=.65,t.fillRect(0,96,n,20),t.globalAlpha=1,t.fillStyle=r.trim,t.font='bold 25px "Bebas Neue", sans-serif',t.textAlign="center",t.fillText(e%2?"HARBOR FREIGHT CO.":"ATLANTIC COLD STORAGE",n/2,113),t.fillStyle="rgba(20,25,35,.3)",t.fillRect(28,146,86,92),t.fillRect(142,146,86,92);for(let s=150;s<236;s+=7)t.fillStyle="rgba(255,255,255,.1)",t.fillRect(30,s,82,2),t.fillRect(144,s,82,2)})}function C0(r,e){return At(256,256,(t,n,i)=>{t.fillStyle=r.wall,t.fillRect(0,0,n,i);for(let c=0;c<260;c++)t.fillStyle=`rgba(70,45,40,${.02+Math.random()*.04})`,t.fillRect(Math.random()*n,Math.random()*i,3+Math.random()*18,2);const s=3,a=2,o=n/s,l=i/a;for(let c=0;c<a;c++){for(let h=0;h<s;h++){const d=h*o+34,u=c*l+36,f=o-68,m=l-64;t.fillStyle=r.dark,t.fillRect(d-5,u-5,f+10,m+10),t.fillStyle="#1e3640",t.fillRect(d,u,f,m),t.fillStyle="#4b8592",t.fillRect(d+2,u+2,f-4,m*.3),(c+h+e)%4===0&&(t.fillStyle=r.lit,t.globalAlpha=.82,t.fillRect(d+2,u+2,f-4,m-4),t.globalAlpha=1),t.fillStyle=r.trim,t.fillRect(d+f/2-2,u,4,m),t.fillRect(d,u+m/2-2,f,4),t.fillStyle=r.dark,t.fillRect(d-15,u,11,m),t.fillRect(d+f+4,u,11,m)}t.fillStyle="rgba(40,25,35,.18)",t.fillRect(0,c*l+l-20,n,4)}})}const dl={artdeco:{make:E0,rowsPerTile:6,colsPerTile:4,h:512,w:256},glass:{make:T0,rowsPerTile:8,colsPerTile:4,h:512,w:256},stucco:{make:A0,rowsPerTile:4,colsPerTile:4,h:512,w:256},warehouse:{make:R0,rowsPerTile:1,colsPerTile:1,h:256,w:256},villa:{make:C0,rowsPerTile:2,colsPerTile:3,h:256,w:256}},fl={oceanBeach:["EL SOL","LA FLOR","CORAL","TROPICANA","NEON PALMS","HOTEL MIRAMAR","FLAMINGO","SEA BREEZE","OCEAN CLUB","CASA ROSA"],washington:["THE WAVE","STARLITE","PELICANO","MOONLIGHT","PARADISO","HOTEL LUNA","SUNSET ARMS","BLUE DAISY","VICE MUTUAL","DREAMER"],vicePoint:["ATLANTIS","THE PALMS","HORIZON","AQUAMARINE","HOTEL MIRAGE","COCONUT","RIVIERA","COPPERTONE","HARBOR VIEW","ELECTRIC AVENUE"],downtown:["MERIDIAN BANK","HELIOS","ORION","KRAKEN COLA","VICE MUTUAL","METROPOL","SUNSET TOWER","HARBOR NEWS","LUCKY 7","NEON FM"],littleHavana:["CAFÉ CUBANO","EL BOHIO","SALSA","LA LUNA","TABACO","MERCADO","CASA RICO","FLOR DE MAYO","MÚSICA","BARBERÍA"],art:["GALLERY 86","HOTEL EDISON","THE PRINT ROOM","VINYL","STUDIO 9","ODDITIES","NIGHT OWL","PAPER MOON","ECHO","THE ANNEX"],port:["HARBOR FREIGHT","OSPREY LINES","TIDE & IRON","PORT CAFE","SALTY DOG","COLD STORAGE"],sunset:["VILLA DEL MAR","CASA SOL","THE YACHT CLUB","LAGOON","HOTEL CORALIA","MARIPOSA","CAPRI","MIRAMAR"],starfish:["VILLA MIRAMAR","CASA DEL SOL","LAS PALMAS","THE ORCHID","VILLA ROSA","MIRADOR"]},ul=[{title:"NEON FM 98.6",sub:"ALL NIGHT FEVER · 霓虹调频",bg:["#271145","#e7338f"],ink:"#fff0f6",accent:"#3af2d4"},{title:"KRAKEN COLA",sub:"TASTE THE STORM · 释放海怪",bg:["#062e38","#0b7d86"],ink:"#fff4d6",accent:"#ffd25a"},{title:"LUCKY PALMS",sub:"YOUR LUCK STARTS TONIGHT",bg:["#511029","#f57c46"],ink:"#fff3e1",accent:"#4ff2d3"},{title:"VICE MUTUAL",sub:"BORROW AGAINST TOMORROW",bg:["#161a3b","#384ba5"],ink:"#fff3dd",accent:"#ff7da9"},{title:"WAVE 106.2",sub:"THE SOUND OF THE COAST",bg:["#0d354d","#30b9be"],ink:"#fff6dd",accent:"#ffdc77"},{title:"OCEAN PIER",sub:"RIDES · FOOD · SUNSETS",bg:["#341559","#e94f8a"],ink:"#fff5e6",accent:"#52ebd0"}];class P0{constructor(){this.cache=new Map,this.facades=new Map,this.materials=new Map,this.palettes=Object.values(Bn);for(const[e,t]of Object.entries(dl)){this.facades.set(e,[]);for(let n=0;n<Bn.length;n++)this.facades.get(e).push([t.make(Bn[n],0),t.make(Bn[n],1)])}}facadeMaterial(e,t,n,i,s,a="#ffffff"){const o=`${e}|${t}|${n}|${i}|${s}|${a}`;if(this.materials.has(o))return this.materials.get(o);const l=dl[e],h=this.facades.get(e)[t%Bn.length][n%2].clone();h.needsUpdate=!0,h.wrapS=h.wrapT=Vn,e==="warehouse"?h.repeat.set(Math.max(1,Math.round(i/8)),Math.max(1,Math.round(s*3.5/13))):h.repeat.set(Math.max(.5,i/l.colsPerTile),Math.max(.5,s/l.rowsPerTile));const d=new te({map:h,color:a,roughness:e==="glass"?.28:.74,metalness:e==="glass"?.5:.04,emissive:16777215,emissiveMap:h,emissiveIntensity:e==="glass"?.36:.18});return this.materials.set(o,d),d}neon(e,t={}){const n=`neon|${e}|${JSON.stringify(t)}`;if(this.cache.has(n))return this.cache.get(n);const i=!!t.vertical,s=i?160:t.w||640,a=i?t.h||560:t.h||160,o=t.color||"#ff65a7",l=t.glow||"#ff2a84",c=t.core||"#fff3f4",h=At(s,a,f=>{if(f.clearRect(0,0,s,a),t.bg!==!1){f.fillStyle=t.plate||"rgba(11,10,31,.88)";const v=i?26:22;f.beginPath(),f.roundRect(5,5,s-10,a-10,v),f.fill(),f.strokeStyle=o,f.lineWidth=5,f.shadowColor=l,f.shadowBlur=14,f.stroke(),f.strokeStyle=t.accent||"#52ead3",f.lineWidth=2,f.shadowBlur=6,f.beginPath(),f.roundRect(15,15,s-30,a-30,v-9),f.stroke()}f.textAlign="center",f.textBaseline="middle";const m=t.lines||(i?e.split(" "):[e]);let x=i?Math.min(68,(a-70)/Math.max(2,m.length)*.82):Math.min(112,a*.62);f.font=`${t.italic===!1?"":"italic "}${t.weight||400} ${x}px "Bebas Neue", "Arial Narrow", sans-serif`;let g=0;for(const v of m)g=Math.max(g,f.measureText(v).width);const p=Math.min(1,(s-58)/g);x*=p,f.font=`${t.italic===!1?"":"italic "}${t.weight||400} ${x}px "Bebas Neue", "Arial Narrow", sans-serif`;const y=x*.9,_=a/2-(m.length-1)*y/2+(i?0:1);f.shadowColor=l,f.shadowBlur=24;for(const[v,w]of m.entries()){const T=_+v*y;f.strokeStyle=l,f.lineWidth=7,f.strokeText(w,s/2,T),f.fillStyle=o,f.fillText(w,s/2,T),f.shadowBlur=5,f.fillStyle=c,f.globalAlpha=.47,f.fillText(w,s/2,T-1),f.globalAlpha=1,f.shadowBlur=24}});h.wrapS=h.wrapT=sn;const d=new Be({map:h,transparent:!0,depthWrite:!1,toneMapped:!1,side:yt}),u={tex:h,mat:d};return this.cache.set(n,u),u}billboard(e,t){const n=`bb|${t}`;if(this.cache.has(n))return this.cache.get(n);const i=At(1024,448,(o,l,c)=>{const h=o.createLinearGradient(0,0,l,c);h.addColorStop(0,e.bg[0]),h.addColorStop(1,e.bg[1]),o.fillStyle=h,o.fillRect(0,0,l,c),o.fillStyle=e.accent,o.globalAlpha=.16;for(let d=0;d<8;d++)o.save(),o.translate(l*.82,c*.45),o.rotate(-.42+d*.07),o.fillRect(-500,-14-d*22,1100,8),o.restore();o.globalAlpha=1,o.fillStyle=e.accent,o.globalAlpha=.85,o.beginPath(),o.arc(l*.81,c*.46,108,Math.PI,0),o.fill(),o.globalAlpha=1;for(let d=0;d<5;d++)o.fillStyle=e.bg[0],o.fillRect(l*.81-112,c*.46+16+d*18,224,5);o.strokeStyle=e.accent,o.lineWidth=5,o.strokeRect(22,22,l-44,c-44),o.fillStyle=e.ink,o.textAlign="left",o.textBaseline="middle",o.font='italic 400 166px "Bebas Neue", sans-serif',o.fillText(e.title,52,c*.43),o.fillStyle=e.accent,o.font='400 44px "Bebas Neue", "Microsoft YaHei", sans-serif',o.fillText(e.sub,58,c*.77),o.fillStyle=e.ink,o.globalAlpha=.65,o.fillRect(58,c*.66,390,3),o.globalAlpha=1});i.wrapS=i.wrapT=sn;const s=new te({map:i,roughness:.45,metalness:.1,emissive:16777215,emissiveMap:i,emissiveIntensity:.6}),a={tex:i,mat:s};return this.cache.set(n,a),a}}class L0{constructor(e){this.scene=e,this.rnd=rs(19860816),this.lab=new P0,this.colliders=[],this.buildings=[],this.signMats=[],this.anim=[],this.nodes=new Map,this.edges=[],this.adj=new Map,this.landmarks={},this.specialBlocks=new Map,this.palms=[],this.streetLights=[],this.billboardSpots=[],this.batches=new Map,this._bodyMap=new Map,this._signMap=new Map,this.pier={xMin:698,xMax:850,zMin:382,zMax:402},this._buildGraph(),this._buildAll()}nodeId(e,t){return`${Math.round(e)},${Math.round(t)}`}addNode(e,t){const n=this.nodeId(e,t);if(!this.nodes.has(n)){const i={id:n,x:e,z:t,edges:[]};this.nodes.set(n,i),this.adj.set(n,[])}return this.nodes.get(n)}addEdge(e,t,n,i,s=!1){const a=this.addNode(e,t),o=this.addNode(n,i),l={id:this.edges.length,a:a.id,b:o.id,x1:e,z1:t,x2:n,z2:i,bridge:s,length:Math.hypot(n-e,i-t)};return l.dx=(n-e)/l.length,l.dz=(i-t)/l.length,this.edges.push(l),a.edges.push(l),o.edges.push(l),this.adj.get(a.id).push(l),this.adj.get(o.id).push(l),l}_buildGraph(){for(const e of Ri){const{xs:t,zs:n}=e;for(const i of t)for(let s=0;s<n.length;s++)this.addNode(i,n[s]);for(const i of n)for(const s of t)this.addNode(s,i);for(const i of t)for(let s=0;s<n.length-1;s++)this.addEdge(i,n[s],i,n[s+1],!1);for(const i of n)for(let s=0;s<t.length-1;s++)this.addEdge(t[s],i,t[s+1],i,!1)}for(const e of S0)e.edge=this.addEdge(e.x1,e.z1,e.x2,e.z2,!0),e.edge.bridgeName=e.name,this.bridgeEdges=this.bridgeEdges||[],this.bridgeEdges.push(e.edge);for(const e of this.edges)e.isBridge=!!e.bridge}otherNode(e,t){return e.a===t?e.b:e.a}nodeOf(e){return this.nodes.get(e)}edgeDirFrom(e,t){const n=this.otherNode(e,t),i=this.nodes.get(t),s=this.nodes.get(n);return{from:t,to:n,dx:(s.x-i.x)/e.length,dz:(s.z-i.z)/e.length}}dirsAt(e){const t=this.nodes.get(e);return this.adj.get(e).map(n=>{const i=this.otherNode(n,e),s=this.nodes.get(i);return{edge:n,to:i,dx:(s.x-t.x)/n.length,dz:(s.z-t.z)/n.length,bridge:n.bridge}})}lanePoint(e,t,n,i=$e.LANE){const s=t>0?e.x1:e.x2,a=t>0?e.z1:e.z2,o=e.dx*t,l=e.dz*t,c=-l,h=o;return{x:s+o*n+c*i,z:a+l*n+h*i,dx:o,dz:l}}nearestEdgePoint(e,t,n=null){let i=null,s=1/0;for(const a of this.edges){if(n&&!n(a))continue;const o=e-a.x1,l=t-a.z1;let c=(o*a.dx+l*a.dz)/a.length;c=Math.max(0,Math.min(1,c));const h=a.x1+a.dx*a.length*c,d=a.z1+a.dz*a.length*c,u=w0(e,t,h,d);u<s&&(s=u,i={edge:a,t:c,x:h,z:d,dx:a.dx,dz:a.dz,dist:Math.sqrt(u)})}return i}_buildAll(){this._buildSky(),this._buildRain(),this._buildWater(),this._buildGround(),this._buildRoads(),this._registerSpecialBlocks(),this._buildBlocks(),this._buildSpecialPlaces(),this._buildPierAndBeach(),this._buildProps(),this._buildPalms(),this._buildStreetLights(),this._buildCrosswalks(),this._buildStreetFurniture(),this._buildMurals(),this._flushBatches(),this._flushMerged(this._signMap),this._flushMerged(this._bodyMap)}_addBodyGeo(e,t,n,i,s){t.translate(n,i,s);let a=this._bodyMap.get(e);a||(a=[],this._bodyMap.set(e,a)),a.push(t)}_addSignPlane(e,t,n,i,s,a,o){const l=new De(t,n);l.rotateY(o),l.translate(i,s,a);let c=this._signMap.get(e);c||(c=[],this._signMap.set(e,c)),c.push(l)}_flushMerged(e){for(const[t,n]of e){const i=Vt(n,!1);if(!i)continue;const s=new z(i,t);this.scene.add(s)}e.clear()}_buildSky(){const e=new D(-.58,.18,.6).normalize();this.sunDir=e;const t=new fn({side:kt,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSunDir:{value:e}},vertexShader:`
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
          // 低压 · 铁灰与凝血色的天幕：太阳被厚云压成一块暗红的烙印
          vec3 zen=vec3(.012,.016,.040), mid=vec3(.085,.060,.110), hor=vec3(.40,.12,.09);
          vec3 col=mix(hor,mid,smoothstep(0.,.24,h));
          col=mix(col,zen,smoothstep(.16,.72,h));
          float sd=max(dot(d,normalize(uSunDir)),0.);
          col+=vec3(1.0,.25,.12)*pow(sd,10.)*.15;
          col+=vec3(.9,0.,.18)*pow(sd,30.)*.08;
          col+=vec3(1.0,.36,.18)*smoothstep(.9990,.99945,sd)*.88;
          col+=vec3(.85,.22,.14)*smoothstep(.997,.9992,sd)*.30;
          // 盖住天空的翻滚厚云
          vec2 uv=d.xz/(d.y+.30)*1.85;
          float n=fbm(uv*1.2+vec2(uTime*.009,1.3));
          float band=smoothstep(.005,.15,h)*smoothstep(.86,.20,h);
          float cloud=smoothstep(.30,.67,n)*band;
          vec3 cc=mix(vec3(.050,.042,.062),vec3(.34,.115,.095),pow(sd,2.5));
          col=mix(col,cc,cloud*.86);
          // 低垂的雨云拉丝
          float n2=fbm(uv*vec2(.62,2.7)+vec2(-uTime*.004,4.));
          col=mix(col,vec3(.22,.10,.11),smoothstep(.44,.78,n2)*smoothstep(.16,.32,h)*smoothstep(.72,.30,h)*.52);
          // 铁锈色的海雾压在地平线上
          col=mix(col,vec3(.34,.135,.115),pow(1.-h,10.)*.55);
          gl_FragColor=vec4(col,1.);
        }
      `});this.skyMat=t,this.sky=new z(new St(2600,40,24),t),this.sky.frustumCulled=!1,this.sky.renderOrder=-20,this.scene.add(this.sky),this.hemi=new Dh(6911375,4009004,.95),this.scene.add(this.hemi),this.ambient=new Nh(3159115,.62),this.scene.add(this.ambient);const n=new Oo(13863528,2.15);n.position.copy(e).multiplyScalar(500),n.target.position.set(0,0,0),this.scene.add(n),this.scene.add(n.target),this.sunLight=n;const i=new Oo(5005432,.26);i.position.set(280,150,-320),this.scene.add(i),this.scene.fog=new Wr(3482156,.00122)}_buildWater(){const e=new fn({uniforms:{uTime:{value:0}},vertexShader:`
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
          vec3 deep=vec3(.010,.030,.048), teal=vec3(.025,.105,.13), rose=vec3(.245,.085,.10);
          vec3 col=mix(deep,teal,.44+.17*w);
          float rip=smoothstep(.75,1.55,w);
          col=mix(col,vec3(.20,.34,.39),rip*.22);
          // warm sky glints, denser toward the horizon/sun
          float sp=smoothstep(.86,.99,noise(p*vec2(7.5,23.)+vec2(t*.22,-t*.14)))*smoothstep(.2,1.4,w);
          col+=vec3(.70,.29,.18)*sp*.24;
          vec3 v=normalize(cameraPosition-vWorld);
          float fres=pow(1.-clamp(v.y,0.,1.),3.2);
          col=mix(col,mix(rose,vec3(.43,.22,.16),.35),fres*.72);
          float dist=length(cameraPosition.xz-vWorld.xz);
          col=mix(col,vec3(.26,.105,.09),smoothstep(450.,1750.,dist)*.66);
          gl_FragColor=vec4(col,1.0);
        }
      `});this.waterMat=e;const t=new De(6e3,6e3,1,1);t.rotateX(-Math.PI/2),this.water=new z(t,e),this.water.position.set(0,-.55,0),this.water.renderOrder=-2,this.scene.add(this.water);const n=new fn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        precision highp float; varying vec2 vUv; uniform float uTime;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
        void main(){
          float n=noise(vec2(vUv.x*18.0+uTime*.12,vUv.y*5.0));
          float wave=sin(vUv.x*34.0+uTime*.55)*.5+.5;
          float foam=smoothstep(.42,.72,n*.65+wave*.4)*smoothstep(0.,.21,vUv.y)*smoothstep(.58,.26,vUv.y);
          gl_FragColor=vec4(vec3(1.,.89,.82),foam*.6);
        }
      `});this.foamMat=n;const i=new z(new De(1200,8,1,1),n);i.rotation.x=-Math.PI/2,i.position.set(0,-.51,706),this.scene.add(i),this._foam=i}_buildRain(){const t=new Float32Array(3120);this.rainDrops=[];for(let a=0;a<520;a++)this.rainDrops.push({ox:(Math.random()-.5)*74,oz:(Math.random()-.5)*74,y:Math.random()*30-2,sp:20+Math.random()*16,len:.28+Math.random()*.6});const n=new Rt;n.setAttribute("position",new Dt(t,3));const i=new ql({color:11187920,transparent:!0,opacity:.24,depthWrite:!1,fog:!1}),s=new Ch(n,i);s.frustumCulled=!1,s.renderOrder=6,this.scene.add(s),this.rain=s,this.rainPos=t,this._rainLast=null}_updateRain(e,t){if(!this.rain||!t)return;const n=t.position.x,i=t.position.z,s=this.landmarks?.bank?.lobby,a=!!s&&n>s.minX-1.5&&n<s.maxX+1.5&&i>s.minZ-1.5&&i<s.maxZ+1.5&&t.position.y<12;if(this.rain.visible=!a,a)return;const o=this.rainPos,l=this.rainDrops;for(let c=0;c<l.length;c++){const h=l[c];h.y-=h.sp*e,h.ox+=2.2*e,h.oz+=.8*e,h.y<-.4&&(h.y=16+Math.random()*18,h.ox=(Math.random()-.5)*74,h.oz=(Math.random()-.5)*74);const d=c*6,u=n+h.ox,f=i+h.oz;o[d]=u,o[d+1]=h.y,o[d+2]=f,o[d+3]=u+.14+h.len*.12,o[d+4]=h.y+h.len,o[d+5]=f+.05}this.rain.geometry.attributes.position.needsUpdate=!0}_buildGround(){const e=new te({color:12035999,roughness:.92,metalness:0});this.baseMat=e;for(const h of Ri){const d=h.xMax-h.xMin,u=h.zMax-h.zMin,f=new z(new Z(d,.5,u),e);f.position.set((h.xMin+h.xMax)/2,-.25,(h.zMin+h.zMax)/2),this.scene.add(f)}const t=new te({color:4082264,roughness:.9});for(const h of Ri){const d=h.xMax-h.xMin,u=h.zMax-h.zMin,f=(h.xMin+h.xMax)/2,m=(h.zMin+h.zMax)/2,x=(g,p,y,_)=>{const v=new z(new Z(g,.9,p),t);v.position.set(y,-.18,_),this.scene.add(v)};x(d+1.2,.7,f,h.zMin-.2),x(d+1.2,.7,f,h.zMax+.2),x(.7,u+1.2,h.xMin-.2,m),x(.7,u+1.2,h.xMax+.2,m)}const n=At(256,256,(h,d,u)=>{h.fillStyle="#b7a8a5",h.fillRect(0,0,d,u);for(let f=0;f<500;f++)h.fillStyle=`rgba(${Math.random()>.5?"255,240,225":"40,35,55"},${.025+Math.random()*.035})`,h.fillRect(Math.random()*d,Math.random()*u,2+Math.random()*10,2+Math.random()*4);h.strokeStyle="rgba(75,62,78,.32)",h.lineWidth=3;for(let f=0;f<=2;f++)h.beginPath(),h.moveTo(f*d/2,0),h.lineTo(f*d/2,u),h.stroke(),h.beginPath(),h.moveTo(0,f*u/2),h.lineTo(d,f*u/2),h.stroke();h.fillStyle="rgba(255,220,205,.13)";for(let f=0;f<4;f++)h.fillRect(0,f*64+4,d,2)});this.sidewalkMat=new te({map:n,roughness:.84,metalness:.02}),this.sidewalkMat.map.repeat.set(1,1);for(const h of Ri){const d=(p,y,_,v)=>{const w=y-p,T=v-_;if(w<=0||T<=0)return;const A=new De(w,T);A.rotateX(-Math.PI/2);const C=A.attributes.uv;for(let M=0;M<C.count;M++)C.setXY(M,C.getX(M)*w/4.2,C.getY(M)*T/4.2);const S=new z(A,this.sidewalkMat);S.position.set((p+y)/2,.045,(_+v)/2),S.receiveShadow=!0,this.scene.add(S)},u=h.xs[0],f=h.xs[h.xs.length-1],m=h.zs[0],x=h.zs[h.zs.length-1];d(h.xMin,h.xMax,h.zMin,m-$e.ROAD_HALF),d(h.xMin,h.xMax,x+$e.ROAD_HALF,h.zMax),d(h.xMin,u-$e.ROAD_HALF,m-$e.ROAD_HALF,x+$e.ROAD_HALF),d(f+$e.ROAD_HALF,h.xMax,m-$e.ROAD_HALF,x+$e.ROAD_HALF);const g=new te({color:3504744,roughness:.96});if(h.id==="main"||h.id==="east"){const p=new De(12,h.zMax-h.zMin-20);p.rotateX(-Math.PI/2);const y=h.id==="main"?h.xMin+24:h.xMin+20,_=new z(p,g);_.position.set(y,.055,(h.zMin+h.zMax)/2),this.scene.add(_)}}const i=At(256,256,(h,d,u)=>{const f=h.createLinearGradient(0,0,d,0);f.addColorStop(0,"#e6c393"),f.addColorStop(.7,"#f0d3a7"),f.addColorStop(1,"#e4c08d"),h.fillStyle=f,h.fillRect(0,0,d,u);for(let m=0;m<1300;m++)h.fillStyle=`rgba(${Math.random()>.5?"255,246,222":"100,71,48"},${.04+Math.random()*.08})`,h.fillRect(Math.random()*d,Math.random()*u,2,2)}),s=new te({map:i,roughness:.94});s.map.repeat.set(1,1);const a=new De(66,1190);a.rotateX(-Math.PI/2);const o=a.attributes.uv;for(let h=0;h<o.count;h++)o.setXY(h,o.getX(h)*66/9,o.getY(h)*1190/9);const l=new z(a,s);l.position.set(669,.062,10),this.scene.add(l);const c=new z(new De(18,1190),new te({color:11636338,roughness:.46,metalness:.12}));c.rotation.x=-Math.PI/2,c.position.set(693,.064,10),this.scene.add(c)}_roadPlane(e,t,n,i,s,a=.03,o=0){const l=new De(e,t);l.rotateX(-Math.PI/2);const c=new z(l,n);return c.position.set(i,a,s),c.rotation.y=o,c.receiveShadow=!0,this.scene.add(c),c}_buildRoads(){const e=At(256,256,(o,l,c)=>{o.fillStyle="#292b3c",o.fillRect(0,0,l,c);for(let h=0;h<1900;h++){o.fillStyle=`rgba(${Math.random()>.5?"190,205,230":"5,8,20"},${.025+Math.random()*.055})`;const d=1+Math.random()*2;o.fillRect(Math.random()*l,Math.random()*c,d,d)}for(let h=0;h<5;h++)o.fillStyle="rgba(10,12,25,.08)",o.beginPath(),o.ellipse(Math.random()*l,Math.random()*c,24+Math.random()*38,8+Math.random()*15,Math.random()*3,0,7),o.fill()});e.anisotropy=8,this.asphaltMat=new te({map:e,roughness:.72,metalness:.06,color:16777215}),this._roadPlane(5e3,5e3,new te({color:2237236,roughness:.8}),0,0,-.005);const t=At(512,128,(o,l,c)=>{o.drawImage(e.image,0,0,256,256,0,0,l,c),o.fillStyle="rgba(238,226,203,.8)",o.fillRect(0,8,l,3),o.fillRect(0,c-11,l,3),o.fillStyle="rgba(249,200,92,.86)",o.fillRect(0,c/2-4,l*.48,2.5),o.fillRect(l*.56,c/2-4,l*.44,2.5),o.fillRect(0,c/2+2,l*.48,2.5),o.fillRect(l*.56,c/2+2,l*.44,2.5),o.fillStyle="rgba(240,232,212,.34)";for(let h=12;h<l;h+=54)o.fillRect(h,c*.25-1.5,22,2.5),o.fillRect(h,c*.75-1.5,22,2.5)});t.wrapS=t.wrapT=Vn,this.roadLineMat=new te({map:t,roughness:.68,metalness:.07,color:16777215}),this.roadPlainGeo=new De(1,1),this.roadPlainGeo.rotateX(-Math.PI/2);const n=[],i=[];for(const o of this.edges){const l=new De(o.length,$e.ROAD_HALF*2);l.rotateX(-Math.PI/2);const c=l.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,c.getX(h)*o.length/16,c.getY(h));l.applyMatrix4(new it().makeRotationY(Math.atan2(-o.dz,o.dx)).setPosition((o.x1+o.x2)/2,.036,(o.z1+o.z2)/2)),n.push(l),o.bridge&&this._buildBridge(o)}const s=new z(Vt(n,!1),this.roadLineMat);this.scene.add(s);for(const o of this.nodes.values()){const l=new De($e.ROAD_HALF*2+.05,$e.ROAD_HALF*2+.05);l.rotateX(-Math.PI/2);const c=l.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,c.getX(h)*2.2,c.getY(h)*2.2);l.translate(o.x,.04,o.z),i.push(l)}const a=new z(Vt(i,!1),this.asphaltMat);this.scene.add(a)}_buildBridge(e){const t=(e.x1+e.x2)/2,n=(e.z1+e.z2)/2,i=Math.atan2(-e.dz,e.dx),s=new te({color:8743794,roughness:.56,metalness:.35}),a=new Be({color:8189922,toneMapped:!1}),o=$e.ROAD_HALF+.9;for(const h of[-1,1]){const d=new z(new Z(e.length,1.15,.45),s);d.position.set(t-e.dz*o*h,.6,n+e.dx*o*h),d.rotation.y=i,this.scene.add(d);const u=new z(new Z(e.length,.13,.18),a);u.position.set(t-e.dz*o*h,1.2,n+e.dx*o*h),u.rotation.y=i,this.scene.add(u);const f=Math.ceil(e.length/10);for(let m=0;m<f;m++){const x=(m+.5)/f,g=e.x1+(e.x2-e.x1)*x-e.dz*o*h,p=e.z1+(e.z2-e.z1)*x+e.dx*o*h,y=e.length/f/2,_=.25,v=Math.abs(e.dx)*y+Math.abs(e.dz)*_,w=Math.abs(e.dz)*y+Math.abs(e.dx)*_;this.colliders.push({minX:g-v,maxX:g+v,minZ:p-w,maxZ:p+w,kind:"rail"})}}const l=new te({color:13679536,roughness:.82});for(const h of[.22,.5,.78])for(const d of[-1,1]){const u=e.x1+(e.x2-e.x1)*h-e.dz*(o+.8)*d,f=e.z1+(e.z2-e.z1)*h+e.dx*(o+.8)*d,m=new z(new Z(.9,4.6,.9),l);m.position.set(u,.4,f),this.scene.add(m);const x=new z(new St(.26,10,8),new Be({color:d>0?16767115:16739753,toneMapped:!1}));x.position.set(u,2.9,f),this.scene.add(x)}const c=new z(new Z(e.length+2,.55,$e.ROAD_HALF*2+3.2),new te({color:7299440,roughness:.82}));c.position.set(t,-.33,n),c.rotation.y=i,this.scene.add(c)}_buildCrosswalks(){const e=At(128,128,(o,l,c)=>{o.clearRect(0,0,l,c),o.fillStyle="rgba(244,232,210,.72)";for(let h=6;h<l;h+=25)o.fillRect(h,4,13,c-8)}),t=new Be({map:e,transparent:!0,depthWrite:!1,opacity:.8}),n=new De(3,$e.ROAD_HALF*2-2);n.rotateX(-Math.PI/2);const i=[];for(const o of this.nodes.values())for(let l=0;l<4;l++)i.push({x:o.x,z:o.z,k:l,rot:l%2===0?0:Math.PI/2,off:(l<2?-1:1)*($e.ROAD_HALF+1.7),sign:l%2===0?1:-1});const s=new cn(n,t,i.length),a=new xt;i.forEach((o,l)=>{o.k%2===0?a.position.set(o.x+o.off,.048,o.z):a.position.set(o.x,.048,o.z+o.off),a.rotation.set(0,o.k%2===0?0:Math.PI/2,0),a.updateMatrix(),s.setMatrixAt(l,a.matrix)}),s.instanceMatrix.needsUpdate=!0,this.scene.add(s)}addCollider(e,t,n,i,s="building"){this.colliders.push({minX:e,maxX:t,minZ:n,maxZ:i,kind:s})}_addBatch(e,t,n,i,s,a,o,l,c=0,h=0,d=0){let u=this.batches.get(e);u||(u={items:[]},this.batches.set(e,u));const f=new it().compose(new D(t,n,i),new Yn().setFromEuler(new an(c,h,d,"XYZ")),new D(s,a,o));u.items.push({m:f,c:new Ye(l)})}_flushBatches(){const e={roof:{geo:new Z(1,1,1),mat:new te({color:16777215,roughness:.74,metalness:.12})},trim:{geo:new Z(1,1,1),mat:new te({color:16777215,roughness:.7,metalness:.08})},plinth:{geo:new Z(1,1,1),mat:new te({color:16777215,roughness:.68,metalness:.08})},awning:{geo:new Z(1,1,1),mat:new te({color:16777215,roughness:.64})},windows:{geo:new Z(1,1,1),mat:new Be({color:16777215})},tank:{geo:new Xe(1.6,1.6,2.8,10),mat:new te({color:9272465,roughness:.85})},mast:{geo:new Xe(.14,.3,12,6),mat:new te({color:12368075,metalness:.7,roughness:.3})},beacon:{geo:new St(.33,8,6),mat:new Be({color:16735619,toneMapped:!1})},metal:{geo:new Z(1,1,1),mat:new te({color:16777215,roughness:.56,metalness:.35})},neonBar:{geo:new Z(1,1,1),mat:new Be({color:16777215,toneMapped:!1})}};for(const[t,n]of this.batches){const i=e[t];if(!i)continue;const s=new cn(i.geo,i.mat,n.items.length),a=t!=="tank"&&t!=="mast"&&t!=="beacon";n.items.forEach((o,l)=>{s.setMatrixAt(l,o.m),a&&s.setColorAt(l,o.c)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.frustumCulled=!1,this.scene.add(s)}this.batches.clear()}_registerSpecialBlocks(){const e=this.specialBlocks;e.set("-480,200",{type:"safehouse"}),e.set("535,320",{type:"club"}),e.set("-44,-100",{type:"mansion"}),e.set("-370,-40",{type:"bank"}),e.set("-370,80",{type:"park",name:"PALM COURT"}),e.set("305,80",{type:"park",name:"LUNA GARDENS"}),e.set("-590,-280",{type:"portYard"}),e.set("420,440",{type:"parking"})}_districtKey(e,t,n){return e.id==="starfish"?"starfish":e.id==="sunset"?"sunset":e.id==="east"?n<-180?"vicePoint":n<190?"washington":"oceanBeach":t>-365?"downtown":n>130?"littleHavana":n<-200?"port":"art"}_buildBlocks(){this.rnd;const e=[];for(const t of Ri){const{xs:n,zs:i}=t;for(let s=0;s<n.length-1;s++)for(let a=0;a<i.length-1;a++){const o=n[s],l=n[s+1],c=i[a],h=i[a+1],d=(o+l)/2,u=(c+h)/2,f=`${o},${c}`,m=o+$e.ROAD_HALF,x=l-$e.ROAD_HALF,g=c+$e.ROAD_HALF,p=h-$e.ROAD_HALF,y=x-m,_=p-g,v=new De(y,_);v.rotateX(-Math.PI/2);const w=v.attributes.uv;for(let A=0;A<w.count;A++)w.setXY(A,w.getX(A)*y/4.2,w.getY(A)*_/4.2);if(v.translate(d,.065,u),e.push(v),this.specialBlocks.has(f))continue;const T=this._districtKey(t,d,u);this._populateBlock(t,{x0:o,x1:l,z0:c,z1:h,sx0:m,sx1:x,sz0:g,sz1:p,cx:d,cz:u,key:f,dkey:T})}}this.scene.add(new z(Vt(e,!1),this.sidewalkMat))}_populateBlock(e,t){const n=this.rnd,i=t.dkey,s=t.sx0+2.9,a=t.sx1-2.9,o=t.sz0+2.9,l=t.sz1-2.9,c=a-s,h=l-o;let d=2,u=2;i==="downtown"?(d=n()<.52?1:2,u=n()<.55?1:2):i==="port"?(d=2,u=1+(n()<.35?1:0)):i==="starfish"||i==="sunset"?(d=n()<.45?1:2,u=1+(n()<.35?1:0)):(i==="vicePoint"||i==="washington"||i==="oceanBeach"||i==="littleHavana")&&(d=2,u=2);const f=1.7,m=(c-f*(d-1))/d,x=(h-f*(u-1))/u;for(let g=0;g<u;g++)for(let p=0;p<d;p++){if(d*u>2&&n()<.07)continue;const y=s+p*(m+f),_=o+g*(x+f),v={x0:y,x1:y+m,z0:_,z1:_+x};this._makeBuilding(v,i,t,n)}}_makeBuilding(e,t,n,i){const s=(e.x0+e.x1)/2,a=(e.z0+e.z1)/2,o=e.x1-e.x0,l=e.z1-e.z0;let c,h,d,u,f,m=!0;const x=()=>Math.floor(i()*Bn.length);t==="downtown"?(c=i()<.58?"glass":"artdeco",h=c==="glass"?[6,7,2,3][Math.floor(i()*4)]:x(),d=mn(i,[42,54,66,78,92,108])+Qe(i,-4,5),u=Math.max(4,Math.round(Math.min(o,l)/5.2)),f=Math.round(d/3.7),m=!0):t==="port"?(c="warehouse",h=x(),d=Math.round(Qe(i,9,15)),u=Math.round(o/5),f=3,m=!1):t==="starfish"||t==="sunset"?(c=i()<.54?"villa":"artdeco",h=i()<.5?x():[0,1,2,5][Math.floor(i()*4)],d=Math.round(c==="villa"?Qe(i,7.5,11):Qe(i,13,23)),u=c==="villa"?3:Math.round(o/5),f=c==="villa"?2:Math.round(d/3.6),m=c!=="villa"):t==="vicePoint"?(c=i()<.35?"glass":"artdeco",h=x(),d=Math.round(Qe(i,25,49)),u=Math.round(o/5),f=Math.round(d/3.7),m=!0):t==="washington"?(c="artdeco",h=x(),d=Math.round(Qe(i,17,35)),u=Math.round(o/5),f=Math.round(d/3.7),m=!0):t==="oceanBeach"?(c="artdeco",h=x(),d=Math.round(Qe(i,12,25)),u=Math.round(o/5),f=Math.round(d/3.6),m=!0):t==="littleHavana"?(c=i()<.12?"artdeco":"stucco",h=x(),d=Math.round(c==="artdeco"?Qe(i,13,21):Qe(i,7.5,15)),u=Math.round(o/4.6),f=Math.round(d/3.4),m=!0):t==="art"?(c=i()<.38?"warehouse":i()<.45?"artdeco":"stucco",h=x(),d=Math.round(c==="warehouse"?Qe(i,10,15):Qe(i,12,26)),u=Math.round(o/5),f=Math.max(2,Math.round(d/3.5)),m=c!=="warehouse"):(c="artdeco",h=x(),d=20,u=Math.round(o/5),f=5);const g=t==="downtown"&&c==="glass"?1.4:1.1+i()*1.4,p=Math.max(8,o-g*2),y=Math.max(8,l-g*2),_={x:s,z:a,w:p,d:y,h:d,style:c,palette:h,bays:u,floors:f,district:t,block:n};this._addBuilding(_,i,m)}_frontOf(e,t){return this._frontsOf(e,t)[0]}_frontsOf(e,t){const n=e.x-e.w/2,i=e.x+e.w/2,s=e.z-e.d/2,a=e.z+e.d/2,o=[{side:"w",dist:n-t.sx0,x:n,z:e.z,rot:-Math.PI/2},{side:"e",dist:t.sx1-i,x:i,z:e.z,rot:Math.PI/2},{side:"n",dist:s-t.sz0,x:e.x,z:s,rot:Math.PI},{side:"s",dist:t.sz1-a,x:e.x,z:a,rot:0}];return t.__frontSide==="n"?[{side:"n",dist:0,x:e.x,z:s,rot:Math.PI}]:t.__frontSide==="s"?[{side:"s",dist:0,x:e.x,z:a,rot:0}]:(o.sort((l,c)=>l.dist-c.dist),o)}_addBuilding(e,t,n){const i=this.lab,{x:s,z:a,w:o,d:l,h:c,style:h,palette:d}=e,u=fl[e.district]||fl.downtown,f=e.name||mn(t,u);e.name=f;const x=h==="warehouse"?i.facadeMaterial(h,d,0,Math.round(o/3.5),3):i.facadeMaterial(h,d,Math.floor(t()*2),e.bays,Math.max(2,e.floors),"#ffffff"),g=Bn[d%Bn.length],p=h==="villa"?10902359:4340306,y=this._trimMat(g),_=n?4.1:0,v=Math.max(2,c-_);if(this._addBodyGeo(x,new Z(o,v,l),s,_+v/2+.06,a),_>0&&this._addBatch("plinth",s,_/2+.06,a,o+.45,_,l+.45,new Ye(g.wall).multiplyScalar(.72)),this._addBatch("roof",s,c+.16,a,o+.55,.28,l+.55,p),this._addBatch("trim",s,c-.12,a,o+.85,.42,l+.85,g.trim),(h==="glass"||h==="artdeco"&&c>35)&&c>30){const C=c*.16,S=o*.58,M=l*.58,R=h==="glass"?i.facadeMaterial("glass",3,0,Math.round(S/5),Math.round(C/3.8)):x;this._addBodyGeo(R,new Z(S,C,M),s,c+C/2+.1,a),this._addBatch("roof",s,c+C+.18,a,S+.5,.35,M+.5,p),c>55&&t()<.7&&(this._addBatch("mast",s,c+C+6.3,a,1,1,1,16777215),this._addBatch("beacon",s,c+C+12.4,a,1,1,1,16777215))}const w=this._frontOf(e,e.block),T=w.side==="w"?-1:w.side==="e"?1:0,A=w.side==="n"?-1:w.side==="s"?1:0;if(n){this._addShopfront(e,w,g,y,f,t);for(const C of this._frontsOf(e,e.block))C===w||C.dist>7.6||this._addShopfront(e,C,g,y,f,t,!0)}else if(h==="warehouse")for(const C of[-o*.23,o*.23])w.side==="w"||w.side==="e"?this._addBatch("trim",w.x+T*.12,2.45,a+C,.2,4.8,5.2,4077639):this._addBatch("trim",s+C,2.45,w.z+A*.12,5.2,4.8,.2,4077639);if(c<40&&t()<.5&&h!=="villa"&&this._addBatch("tank",s+Qe(t,-o*.25,o*.25),c+1.8,a+Qe(t,-l*.25,l*.25),1,1,1,16777215),(h==="glass"||h==="artdeco"&&c>24)&&t()<.3&&this.billboardSpots.length<12&&this.billboardSpots.push({...w,bld:e,nx:T,nz:A,height:c}),n||h==="villa"&&t()<.45){const C=[...f].reduce((U,B)=>U*31+B.charCodeAt(0)>>>0,7),S=(C&1)===0,M=i.neon(f,{color:S?"#ff6aa8":"#5df4de",glow:S?"#ff237e":"#13d9c2"}),R=Math.min(o*.6,11),I=R*.24;if(this._addSignPlane(M.mat,R,I,w.x+T*.3,n?4.6:c+1.25,w.z+A*.3,w.rot),this.signMats.push({mat:M.mat,phase:t()*10}),(e.district==="oceanBeach"||e.district==="washington"||e.district==="vicePoint")&&c>15){const U=(C&2)===0,B=i.neon(f,{vertical:!0,color:U?"#ffdd7e":"#63f5e0",glow:U?"#ff8d27":"#13c9bd"}),W=Math.min(8.6,c*.42),H=W*.29,q=o*.36;w.side==="w"||w.side==="e"?this._addSignPlane(B.mat,H,W,w.x+T*.34,Math.max(9.4,c*.62),a-q,w.rot):this._addSignPlane(B.mat,H,W,s-q,Math.max(9.4,c*.62),w.z+A*.34,w.rot),this.signMats.push({mat:B.mat,phase:t()*10})}}if((e.district==="oceanBeach"||e.district==="washington"||e.district==="vicePoint"||e.district==="downtown")&&t()<.34){const C=mn(t,[6747617,16742835,16765806,10135039]),S=w.side==="w"||w.side==="e"?{x:w.x+T*.31,z:a-l*.46}:{x:s-o*.46,z:w.z+A*.31};this._addBatch("neonBar",S.x,4.5+c*.36,S.z,w.side==="w"||w.side==="e"?.11:.5,c*.72,w.side==="w"||w.side==="e"?.5:.11,C)}return this.addCollider(s-o/2,s+o/2,a-l/2,a+l/2,"building"),e.front=w,e.shop=n,this.buildings.push(e),e}_trimMat(e){const t=`trim|${e.wall}`;return this._trimCache||(this._trimCache=new Map),this._trimCache.has(t)||this._trimCache.set(t,new te({color:e.trim,roughness:.7,metalness:.08})),this._trimCache.get(t)}_addShopfront(e,t,n,i,s,a){const{x:o,z:l,w:c,d:h}=e,d=t.side==="w"?-1:t.side==="e"?1:0,u=t.side==="n"?-1:t.side==="s"?1:0,f=t.side==="w"||t.side==="e"?h:c,x=mn(a,[14964601,2932148,15840078,7494353,15694926]),g=t.side==="w"||t.side==="e",p=f<14?2:3;for(let w=0;w<p;w++){const T=-f*.44+(w+.5)*(f*.88/p),A=w%2?x:n.trim;g?this._addBatch("awning",t.x+d*.75,3.3,l+T,1.25,.15,f*.88/p-.13,A,0,0,d*-.28):this._addBatch("awning",o+T,3.3,t.z+u*.75,f*.88/p-.13,.15,1.25,A,u*.28,0,0)}const y=[13933912,15121016,12291158,13211732],_=[4100245,5284518,3571335],v=Math.max(2,Math.floor(f/11));for(let w=0;w<v;w++){const T=-f*.4+(w+.5)*(f*.8/v),A=w===Math.floor(v/2),C=A?791846:a()<.56?mn(a,y):mn(a,_),S=A?1.8:f*.8/v-1.5,M=A?2.8:2.2;g?this._addBatch("windows",t.x+d*.268,A?1.45:1.95,l+T,.08,M,S,C,0,0,0):this._addBatch("windows",o+T,A?1.45:1.95,t.z+u*.268,S,M,.08,C,0,0,0)}}_buildSpecialPlaces(){this._buildSafehouse(),this._buildClub(),this._buildMansion(),this._buildBank(),this._buildPark("-370,80","PALM COURT",2850415),this._buildPark("305,80","LUNA GARDENS",4486750),this._buildParking("420,440"),this._buildPortYard(),this._buildBillboards()}_blockArea(e){const[t,n]=e.split(",").map(Number);for(const i of Ri){const s=i.xs.indexOf(t),a=i.zs.indexOf(n);if(s>=0&&s<i.xs.length-1&&a>=0&&a<i.zs.length-1){const o=i.xs[s+1],l=i.zs[a+1];return{x0:t,x1:o,z0:n,z1:l,sx0:t+$e.ROAD_HALF,sx1:o-$e.ROAD_HALF,sz0:n+$e.ROAD_HALF,sz1:l-$e.ROAD_HALF,cx:(t+o)/2,cz:(n+l)/2}}}return null}_buildSafehouse(){const e=this._blockArea("-480,200");e.__frontSide="n";const t={x:-415,z:265,w:54,d:70,h:17,style:"artdeco",palette:0,bays:9,floors:5,district:"littleHavana",block:e,name:"CASA RICO"};this._addBuilding(t,this.rnd,!0);const n=new z(new De(34,72),new te({color:12888466,roughness:.88}));n.rotation.x=-Math.PI/2,n.position.set(-459,.075,260),this.scene.add(n);const i=this.lab.neon("CASA RICO",{w:760,h:190,color:"#fff4cd",glow:"#ffb537",accent:"#ff5f9b"}),s=new z(new De(18,4.5),i.mat);s.position.set(-415,20.5,230.2),s.rotation.y=Math.PI,this.scene.add(s),this.signMats.push({mat:i.mat,phase:2});const a=new te({color:16770788,roughness:.62});for(const o of[5,8.7,12.4]){const l=new z(new Z(30,.28,2.4),a);l.position.set(-415,o,229.2),this.scene.add(l)}this.landmarks.safehouse={x:-460,z:222,building:t}}_buildClub(){this._blockArea("535,320");const e=578,t=390,n=new te({color:2497350,roughness:.42,metalness:.35,emissive:1839416,emissiveIntensity:.42}),i=new z(new Z(70,14,62),n);i.position.set(e,7.1,t+5),this.scene.add(i);const s=new z(new Z(49,3.4,40),new te({color:3811428,roughness:.4,metalness:.3,emissive:2364229,emissiveIntensity:.4}));s.position.set(e,15.8,t+5),this.scene.add(s),this.addCollider(e-35,e+35,t-26,t+36,"building");const a=[6551008,16734885,16765806,9274367];for(let g=0;g<5;g++){const p=new z(new Z(1.05,14,1.05),new Be({color:a[g%a.length],toneMapped:!1}));p.position.set(e-29+g*14.5,7.1,t-26.4),this.scene.add(p),this.signMats.push({mat:p.material,phase:g*1.7,isBasic:!0,base:1})}for(const g of[5.2,9.4,13.2]){const p=new z(new Z(70.4,.2,.22),new Be({color:g>10?16734885:6157533,toneMapped:!1}));p.position.set(e,g,t-26.2),this.scene.add(p)}const o=this.lab.neon("AFTERGLOW",{w:1024,h:250,color:"#ffe7f4",glow:"#ff268a",accent:"#55f5e2",plate:"rgba(9,6,25,.96)"}),l=new z(new De(26,6.4),o.mat);l.position.set(e,10.2,t-26.62),l.rotation.y=Math.PI,this.scene.add(l),this.signMats.push({mat:o.mat,phase:1});const c=new z(new De(23,5.6),o.mat);c.position.set(e,18.4,t-12),c.rotation.y=Math.PI,this.scene.add(c);const h=new z(new Z(12,.35,5.5),new te({color:2693436,metalness:.4,roughness:.4}));h.position.set(e,4.1,t-28.4),this.scene.add(h);const d=new z(new De(4.2,3.6),new Be({color:592667}));d.position.set(e,1.9,t-26.1),d.rotation.y=Math.PI,this.scene.add(d);const u=new te({color:15251807,metalness:.7,roughness:.25});for(const g of[-4.5,-2.2,2.2,4.5]){const p=new z(new Xe(.1,.16,1.1,8),u);p.position.set(e+g,.62,t-30.6-(Math.abs(g)>3?2:0)),this.scene.add(p)}const f=new z(new Xe(.06,.06,2.4,6),new te({color:13908080,roughness:.5}));f.rotation.z=Math.PI/2,f.position.set(e-3.35,.95,t-30.6),this.scene.add(f);const m=f.clone();m.position.x=e+3.35,this.scene.add(m);const x=new z(new De(28,10),new te({color:2433855,roughness:.42,metalness:.5,emissive:16726669,emissiveIntensity:.045}));x.rotation.x=-Math.PI/2,x.position.set(e,.085,t-32),this.scene.add(x),this.landmarks.club={x:e,z:t-34,building:{x:e,z:t+5,w:70,d:62,h:16}}}_buildMansion(){const n=new te({color:15985116,roughness:.7});new te({color:15837629,roughness:.7});const i=new te({color:11886169,roughness:.82}),s=new z(new Z(39,9.2,25),this.lab.facadeMaterial("villa",5,0,4,2));s.position.set(0,4.68,-83),this.scene.add(s);const a=new z(new Z(12,5.5,17),n);a.position.set(0-23.5,2.85,-85),this.scene.add(a);const o=new z(new Z(12,5.5,17),n);o.position.set(0+23.5,2.85,-85),this.scene.add(o);const l=new z(new Z(41,.75,27),i);l.position.set(0,9.55,-83),this.scene.add(l);const c=new z(new Z(13,.6,18),i);c.position.set(0-23.5,5.9,-85),this.scene.add(c);const h=c.clone();h.position.x=0+23.5,this.scene.add(h),this.addCollider(0-19.5,0+19.5,-80-15.5,-80+9.5,"building"),this.addCollider(0-29.5,0-17.5,-80-13.5,-80+3.5,"building"),this.addCollider(0+17.5,0+29.5,-80-13.5,-80+3.5,"building");for(let S=0;S<6;S++){const M=new z(new Xe(.38,.44,5.8,10),n);M.position.set(-10+S*4,2.98,-80+10.7),this.scene.add(M)}const d=new z(new Z(22.8,.8,2.6),n);d.position.set(0,6.3,-80+10.7),this.scene.add(d);const u=new z(new Z(23.6,.45,3.2),i);u.position.set(0,6.92,-80+10.7),this.scene.add(u);const f=new z(new De(3.1,4.2),new te({color:4795448,roughness:.5,metalness:.2,emissive:16758132,emissiveIntensity:.22}));f.position.set(0,2.2,-80+9.56),this.scene.add(f);const m=new z(new De(18,8),new te({color:2408403,roughness:.12,metalness:.45,emissive:3004896,emissiveIntensity:.55}));m.rotation.x=-Math.PI/2,m.position.set(24,.09,-68),this.scene.add(m);const x=new z(new De(21,11),new te({color:15125940,roughness:.86}));x.rotation.x=-Math.PI/2,x.position.set(24,.08,-68),this.scene.add(x);const g=new z(new De(8.2,19),new te({color:14071978,roughness:.86}));g.rotation.x=-Math.PI/2,g.position.set(0,.079,-58.7),this.scene.add(g);const p=new z(new Xe(2.1,2.35,.55,20),new te({color:15655894,roughness:.65}));p.position.set(-12.5,.36,-57.5),this.scene.add(p);const y=new z(new un(1.8,24),new te({color:3001304,emissive:3658461,emissiveIntensity:.45,roughness:.15}));y.rotation.x=-Math.PI/2,y.position.set(-12.5,.66,-57.5),this.scene.add(y);const _=new z(new Xe(.13,.25,1.8,10),n);_.position.set(-12.5,1.35,-57.5),this.scene.add(_),this.addCollider(-14.8,-10.2,-59.8,-55.2,"prop");const v=new te({color:1994588,roughness:.95});for(const S of[-35,35]){const M=new z(new Z(3,1.5,36),v);M.position.set(S,.8,-73),this.scene.add(M),this.addCollider(S-1.5,S+1.5,-91,-55,"prop")}const w=new z(new Z(15.8,.5,.45),n);w.position.set(0,5.5,-49.7),this.scene.add(w);for(const S of[-7.9,7.9]){const M=new z(new Z(.9,6,.9),n);M.position.set(S,3,-49.7),this.scene.add(M),this.addCollider(S-.5,S+.5,-50.2,-49.2,"prop")}const T=this.lab.neon("VILLA MIRAMAR",{w:800,h:130,color:"#fff3d1",glow:"#ffc052",bg:!1,accent:"#57f3df"}),A=new z(new De(12,1.95),T.mat);A.position.set(0,5.65,-50.05),A.rotation.y=Math.PI,this.scene.add(A);const C=new z(new De(12,1.95),T.mat);C.position.set(0,5.65,-49.35),this.scene.add(C),this.signMats.push({mat:T.mat,phase:.7}),this.landmarks.mansion={x:0,z:-54,building:{x:0,z:-80,w:39,d:25}}}_buildBank(){const e=k=>(this.scene.add(k),k),n=new te({color:15194827,roughness:.72,metalness:.04}),i=new te({color:15919066,roughness:.62,metalness:.04}),s=new te({color:12562079,roughness:.78,metalness:.05}),a=new te({color:14199119,roughness:.26,metalness:.78}),o=new te({color:4795443,roughness:.52,metalness:.08});new te({color:1382439,roughness:.48,metalness:.34});const l=new te({color:1720405,roughness:.12,metalness:.55,emissive:1785428,emissiveIntensity:.32,transparent:!0,opacity:.72}),c=(k,se,Q,de,Fe,L,et,Ce=0,Le=null)=>{const Me=new z(new Z(se,Q,de),k);return Me.position.set(Fe,L,et),Me.rotation.y=Ce,(Le||this.scene).add(Me),Me},h=At(512,512,(k,se,Q)=>{k.fillStyle="#d9c9b8",k.fillRect(0,0,se,Q);const de=128;for(let Fe=0;Fe<4;Fe++)for(let L=0;L<4;L++){const et=(L+Fe)%2===0,Ce=k.createLinearGradient(L*de,Fe*de,(L+1)*de,(Fe+1)*de);et?(Ce.addColorStop(0,"#f3e8db"),Ce.addColorStop(1,"#d6c3b3")):(Ce.addColorStop(0,"#733e4a"),Ce.addColorStop(1,"#512e3b")),k.fillStyle=Ce,k.fillRect(L*de,Fe*de,de,de),k.strokeStyle="rgba(255,245,228,.35)",k.lineWidth=3,k.strokeRect(L*de+2,Fe*de+2,de-4,de-4),et?(k.strokeStyle="rgba(197,155,86,.38)",k.lineWidth=2,k.beginPath(),k.moveTo(L*de+24,Fe*de+80),k.bezierCurveTo(L*de+50,Fe*de+18,L*de+92,Fe*de+110,L*de+104,Fe*de+32),k.stroke()):(k.strokeStyle="rgba(231,192,116,.28)",k.lineWidth=2,k.beginPath(),k.moveTo(L*de+22,Fe*de+32),k.bezierCurveTo(L*de+60,Fe*de+108,L*de+90,Fe*de+20,L*de+108,Fe*de+96),k.stroke())}});h.wrapS=h.wrapT=Vn,h.repeat.set(8,7.25);const d=new z(new De(65,58.4),new te({map:h,roughness:.34,metalness:.15}));d.rotation.x=-Math.PI/2,d.position.set(-315,.09,6.1),e(d),c(n,31.7,7.2,1.8,-332.65,3.6,-22.3),c(n,31.7,7.2,1.8,-297.35,3.6,-22.3),c(n,3.7,7.2,1.8,-315,5.4,-22.3),c(s,31.7,.55,2,-332.65,.36,-22.25),c(s,31.7,.55,2,-297.35,.36,-22.25),c(n,5.1,7.2,58.6,-345.95,3.6,6.1),c(n,5.1,7.2,58.6,-284.05,3.6,6.1),c(n,67,7.2,1.8,-315,3.6,36.3),c(n,67,7.2,18.8,-315,3.6,46.6),this.addCollider(-348.5,-316.8,-23.2,-21.4,"building"),this.addCollider(-313.2,-281.5,-23.2,-21.4,"building"),this.addCollider(-348.5,-343.4,-23.2,35.4,"building"),this.addCollider(-286.6,-281.5,-23.2,35.4,"building"),this.addCollider(-348.5,-281.5,35.4,56,"building"),c(s,70.4,.36,3.4,-315,6.08,-24.15),c(i,71.2,1,3.4,-315,6.72,-24.15),c(a,71.4,.12,3.46,-315,6.28,-24.15),c(a,71.4,.12,3.46,-315,7.16,-24.15);const u=[-345,-337,-329,-321,-309,-301,-293,-285];for(const k of u){const se=new z(new Xe(.56,.66,5.7,14),i);se.position.set(k,3.45,-25.05),e(se),c(a,1.45,.22,1.45,k,.72,-25.05),c(s,1.5,.26,1.5,k,.46,-25.05),c(i,1.5,.32,1.5,k,6.12,-25.05),c(a,1.62,.13,1.62,k,5.94,-25.05),this.addCollider(k-.55,k+.55,-25.6,-24.5,"building")}for(const k of[-339.5,-329.2,-300.8,-290.5])c(a,2.55,3.5,.16,k,3.42,-23.24,Math.PI),c(l,2.25,3.2,.09,k,3.42,-23.31,Math.PI),c(a,.1,3.2,.12,k,3.42,-23.36,Math.PI),c(a,2.25,.1,.12,k,3.42,-23.36,Math.PI),c(i,2.85,.24,.45,k,1.69,-23.35,Math.PI);c(a,.34,3.55,.42,-316.94,1.87,-23.3),c(a,.34,3.55,.42,-313.06,1.87,-23.3),c(a,4.2,.4,.46,-315,3.67,-23.3),c(l,3.4,.55,.08,-315,4.1,-23.3,Math.PI);for(const k of[-1,1]){const se=-315+k*1,Q=-23.12,de=new z(new Xe(.14,.16,1,10),a);de.position.set(se,.55,Q),e(de);const Fe=new z(new St(.18,10,8),a);Fe.position.set(se,1.12,Q),e(Fe),this.addCollider(se-.16,se+.16,Q-.16,Q+.16,"building");const L=new ft;L.position.set(-315+k*1.78,1.58,-23.12),L.rotation.y=-k*1.42;const et=new z(new Z(1.48,2.9,.07),l);et.position.x=-k*.74,L.add(et);const Ce=new z(new Z(1.5,.1,.11),a);Ce.position.set(-k*.74,1.25,0),L.add(Ce);const Le=Ce.clone();Le.position.y=-1.25,L.add(Le),e(L)}const f=this.lab.neon("HARBOR FIRST BANK",{w:1400,h:220,color:"#ffe9b3",glow:"#ffae3a",accent:"#63f5e1",plate:"rgba(11,10,26,.95)"}),m=new z(new De(29,4.55),f.mat);m.position.set(-315,11,-22.72),m.rotation.y=Math.PI,e(m);const x=this.lab.neon("SAFE DEPOSIT · VAULT",{w:900,h:150,color:"#ffe4ad",glow:"#ff9d3e",accent:"#63f5e1"}),g=new z(new De(9.4,1.56),x.mat);g.position.set(-315,5.42,-23.26),g.rotation.y=Math.PI,e(g),this.signMats.push({mat:f.mat,phase:.6},{mat:x.mat,phase:2.2});const p=this.lab.facadeMaterial("artdeco",5,0,14,9),y=new z(new Z(67,33,77.8),p);y.position.set(-315,7.2+16.5,16.5),e(y),this._addBatch("roof",-315,40.35,16.5,67.6,.32,78.4,4931163),this._addBatch("trim",-315,40.05,16.5,67.9,.46,78.7,15852756);const _=new z(new Z(38,7.2,46),this.lab.facadeMaterial("artdeco",5,0,8,2));_.position.set(-315,43.9,16.5),e(_),this._addBatch("roof",-315,47.6,16.5,38.7,.3,46.7,4931163),this._addBatch("trim",-315,47.3,16.5,39.1,.42,47.1,15852756);const v=this.lab.neon("EST. 1956",{w:480,h:110,color:"#ffe8b2",glow:"#ffae3a",bg:!1,accent:"#63f5e1"}),w=new z(new De(5.8,1.32),v.mat);w.position.set(-315,38.6,-22.47),w.rotation.y=Math.PI,e(w),this.buildings.push({x:-315,z:16.5,w:68,d:79,h:40,district:"downtown"});const T=new te({color:8331835,roughness:.93}),A=new z(new De(3.2,8.3),T);A.rotation.x=-Math.PI/2,A.position.set(-315,.079,-27.7),e(A);const C=new z(new De(3,52.4),T);C.rotation.x=-Math.PI/2,C.position.set(-315,.096,4.2),e(C);for(const k of[-1,1])c(a,.08,.025,52.4,-315+k*1.56,.099,4.2),c(a,.08,.025,8.3,-315+k*1.65,.082,-27.7);for(const k of[-342,-288]){c(s,2.6,.85,2.6,k,.5,-28.1),c(i,2.8,.16,2.8,k,.98,-28.1);const se=new z(new St(1.15,10,8),new te({color:2914910,roughness:.92}));se.scale.set(1.05,.85,1.05),se.position.set(k,1.85,-28.1),e(se),this.addCollider(k-1.4,k+1.4,-29.4,-26.8,"building")}const S=new z(new De(65,58.4),new te({color:5193557,roughness:.82,side:yt}));S.rotation.x=Math.PI/2,S.position.set(-315,6.23,6.1),e(S);const M=new Be({color:16243886});for(const k of[-334,-315,-296])for(const se of[.5,19])c(M,9.5,.05,1.7,k,6.18,se);const R=new Fo(16766116,23,40,1.75);R.position.set(-315,5.1,7),e(R);const I=new Fo(16767142,30,20,1.7);I.position.set(-294,5.3,28.6),e(I),c(o,.14,1.9,54.5,-343.32,1.05,6.2),c(o,.14,1.9,54.5,-286.68,1.05,6.2),c(a,.1,.1,54.5,-343.24,2.05,6.2),c(a,.1,.1,54.5,-286.76,2.05,6.2),c(o,60.5,2.2,.14,-318,1.2,35.33),c(a,60.5,.1,.1,-318,2.36,35.28);for(const k of[-332,-298])for(const se of[2,17]){const Q=new z(new Xe(.56,.64,6,12),i);Q.position.set(k,3.1,se),e(Q),c(a,1.46,.2,1.46,k,.2,se),c(s,1.5,.26,1.5,k,.36,se),c(i,1.48,.3,1.48,k,6.05,se),this.addCollider(k-.6,k+.6,se-.6,se+.6,"building")}{const k=new z(new Ot(1.25,.07,8,28),a);k.rotation.x=Math.PI/2,k.position.set(-315,5.2,5.5),e(k);for(let Q=0;Q<6;Q++){const de=Q/6*Math.PI*2,Fe=new z(new St(.16,8,6),M);Fe.position.set(-315+Math.cos(de)*1.25,5.15,5.5+Math.sin(de)*1.25),e(Fe);const L=new z(new Xe(.018,.018,1,5),a);L.position.set(-315+Math.cos(de)*1.25,5.7,5.5+Math.sin(de)*1.25),e(L)}const se=new z(new Xe(.03,.03,1,6),a);se.position.set(-315,5.72,5.5),e(se)}{const k=At(256,256,(Q,de,Fe)=>{Q.clearRect(0,0,de,Fe),Q.translate(de/2,Fe/2),Q.fillStyle="rgba(64,29,45,.88)",Q.beginPath(),Q.arc(0,0,122,0,Math.PI*2),Q.fill(),Q.strokeStyle="#d6a64c",Q.lineWidth=9,Q.beginPath(),Q.arc(0,0,111,0,Math.PI*2),Q.stroke(),Q.lineWidth=3,Q.beginPath(),Q.arc(0,0,96,0,Math.PI*2),Q.stroke(),Q.fillStyle="#f4d58b",Q.font='400 130px "Bebas Neue", sans-serif',Q.textAlign="center",Q.textBaseline="middle",Q.fillText("HFB",0,4)});k.wrapS=k.wrapT=sn;const se=new z(new De(4.8,4.8),new Be({map:k,transparent:!0,depthWrite:!1}));se.rotation.x=-Math.PI/2,se.position.set(-315,.102,6.5),e(se)}for(const[k,se,Q]of[[-337,11.5,6.6],[-304.5,23.5,6.6]]){c(o,Q,.16,.8,k,.58,se),c(o,Q,.72,.14,k,1,se+.36);for(const de of[-Q*.4,Q*.4])c(a,.16,.56,.7,k+de,.3,se);this.addCollider(k-Q/2,k+Q/2,se-.48,se+.5,"building")}c(o,41.5,1.05,1.5,-321.75,.6,31.1),c(i,42.1,.16,1.85,-321.75,1.21,31.1),c(a,42.1,.1,1.87,-321.75,1.11,31.1);for(let k=0;k<6;k++)c(a,.08,.8,.06,-341.4+k*7.8,.64,30.33);for(const k of[-336,-326,-316,-306])c(l,4.8,2.1,.07,k,2.45,31.08),c(a,.1,2.32,.12,k-2.45,2.46,31.08),c(a,.1,2.32,.12,k+2.45,2.46,31.08),c(a,4.95,.12,.12,k,3.62,31.08);c(a,41.9,.18,.2,-321.75,3.68,31.08),this.addCollider(-342.5,-301,30.2,32,"building");const U=this.lab.neon("TELLERS",{w:720,h:160,color:"#ffedbd",glow:"#ffc04e",accent:"#63f5e1"}),B=new z(new De(8.6,1.9),U.mat);B.position.set(-323.5,4.75,35.27),B.rotation.y=Math.PI,e(B),this.signMats.push({mat:U.mat,phase:1.1});const W=new ft;W.position.set(-294,2.94,35.3),e(W);const H=new z(new De(5.2,5.5),new Be({color:592662}));H.rotation.y=Math.PI,W.add(H);for(let k=0;k<4;k++)for(let se=0;se<4-k;se++){const Q=new z(new Z(.82,.36,.22),a);Q.position.set((se-(3-k)/2)*.9,-1.45+k*.42,-.06),W.add(Q)}const q=new ft;q.position.set(-294,3.15,34.86),e(q);const V=new te({color:9017517,roughness:.26,metalness:.85,emissive:2504269,emissiveIntensity:.5}),ie=new te({color:3950428,roughness:.32,metalness:.8,emissive:1384241,emissiveIntensity:.5}),fe=new z(new Xe(2.52,2.52,.34,36),V);fe.rotation.x=Math.PI/2,q.add(fe);const Se=new z(new Ot(2.2,.11,8,36),ie);Se.position.z=-.21,q.add(Se);const Ge=new z(new Ot(1.55,.08,8,32),ie);Ge.position.z=-.22,q.add(Ge);for(let k=0;k<10;k++){const se=k/10*Math.PI*2,Q=new z(new Xe(.11,.11,.1,8),a);Q.rotation.x=Math.PI/2,Q.position.set(Math.cos(se)*2.2,Math.sin(se)*2.2,-.27),q.add(Q)}const Ze=new ft;Ze.position.z=-.36,q.add(Ze);const ht=new z(new Ot(.6,.065,8,26),a);Ze.add(ht);for(let k=0;k<3;k++){const se=new z(new Z(1.15,.065,.07),a);se.rotation.z=k*Math.PI/3,Ze.add(se)}const Je=new z(new Xe(.17,.17,.15,12),a);Je.rotation.x=Math.PI/2,Ze.add(Je);const j=this.lab.neon("VAULT",{w:500,h:150,color:"#ffe9b5",glow:"#ffb23d",accent:"#63f5e1"}),ee=new z(new De(5.4,1.55),j.mat);ee.position.set(-294,5.75,35.22),ee.rotation.y=Math.PI,e(ee),this.signMats.push({mat:j.mat,phase:3.1});for(const k of[-297.5,-290.5]){const se=new z(new Xe(.11,.15,.35,8),a);se.position.set(k,6.05,34.95),e(se)}this.landmarks.bank={x:-315,z:16,entrance:{x:-315,z:-26.2},center:{x:-315,z:4},lobby:{minX:-343.4,maxX:-286.6,minZ:-21.4,maxZ:35.4},vault:{x:-294,z:32.3,r:4.2},vaultDoor:q,vaultWheel:Ze,vaultOpen:0,staff:{guards:[{x:-331,z:8,h:Math.PI},{x:-300,z:11,h:Math.PI},{x:-315,z:14,h:Math.PI}],tellers:[{x:-336,z:33.1,h:Math.PI},{x:-326,z:33.1,h:Math.PI},{x:-316,z:33.1,h:Math.PI},{x:-306,z:33.1,h:Math.PI}],customers:[{x:-322,z:19,h:Math.PI},{x:-308,z:7,h:2.4},{x:-338,z:24,h:Math.PI}]}}}_buildPark(e,t,n){const i=this._blockArea(e);if(!i)return;const s=i.sx1-i.sx0-5,a=i.sz1-i.sz0-5,o=new z(new De(s,a),new te({color:n,roughness:.96}));o.rotation.x=-Math.PI/2,o.position.set(i.cx,.08,i.cz),this.scene.add(o);const l=new te({color:14469042,roughness:.88}),c=new z(new De(s,4.4),l);c.rotation.x=-Math.PI/2,c.position.set(i.cx,.09,i.cz),this.scene.add(c);const h=new z(new De(4.4,a),l);h.rotation.x=-Math.PI/2,h.position.set(i.cx,.091,i.cz),this.scene.add(h);const d=new z(new Xe(4.2,4.8,.75,20),new te({color:14273987,roughness:.7}));d.position.set(i.cx,.45,i.cz),this.scene.add(d);const u=new z(new un(3.7,24),new te({color:2078405,emissive:5103839,emissiveIntensity:.35,roughness:.18}));u.rotation.x=-Math.PI/2,u.position.set(i.cx,.84,i.cz),this.scene.add(u),this.addCollider(i.cx-4.5,i.cx+4.5,i.cz-4.5,i.cz+4.5,"prop");const f=this.lab.neon(t,{w:800,h:150,color:"#ffe4a8",glow:"#ff8c42",accent:"#59f3df"}),m=new te({color:5983079,roughness:.6,metalness:.3});for(const _ of[i.cx-12,i.cx+12]){const v=new z(new Z(.55,7,.55),m);v.position.set(_,3.5,i.sz0+1.1),this.scene.add(v)}const x=new z(new Z(24.5,.55,.65),m);x.position.set(i.cx,6.4,i.sz0+1.1),this.scene.add(x);const g=new z(new De(13.5,2.5),f.mat);g.position.set(i.cx,7.8,i.sz0+1.1),g.rotation.y=Math.PI,this.scene.add(g);const p=g.clone();p.rotation.y=0,p.position.z+=.05,this.scene.add(p),this.signMats.push({mat:f.mat,phase:3});const y=new te({color:8279888,roughness:.8});for(const _ of[-1,1])for(const v of[-.3,.3]){const w=new z(new Z(2.8,.5,.8),y);w.position.set(i.cx+_*15,.45,i.cz+v*a),this.scene.add(w);const T=new z(new St(.25,10,8),new Be({color:16768923,toneMapped:!1}));T.position.set(i.cx+_*20,3.4,i.cz+v*a-_*4),this.scene.add(T);const A=new z(new Xe(.08,.12,3.4,6),m);A.position.set(i.cx+_*20,1.7,i.cz+v*a-_*4),this.scene.add(A)}for(let _=0;_<10;_++){const v=_/10*Math.PI*2;this.palms.push({x:i.cx+Math.cos(v)*(s*.36),z:i.cz+Math.sin(v)*(a*.36),s:.85+_%3*.12,rot:_*1.3})}this.landmarks[e]={x:i.cx,z:i.cz}}_buildParking(e){const t=this._blockArea(e);if(!t)return;const n=new z(new De(t.sx1-t.sx0-2,t.sz1-t.sz0-2),this.asphaltMat);n.rotation.x=-Math.PI/2,n.position.set(t.cx,.075,t.cz),this.scene.add(n);const i=new Be({color:15916978,transparent:!0,opacity:.55});for(let s=0;s<7;s++)for(const a of[-1,1]){const o=new z(new De(.14,14),i);o.rotation.x=-Math.PI/2,o.position.set(t.sx0+11+s*12,.085,t.cz+a*17),this.scene.add(o)}this.landmarks.parking={x:t.cx,z:t.cz}}_buildPortYard(){const e=[15625573,2925736,14856269,5925841,14978638,5217911],t=this.rnd;for(let f=0;f<16;f++){const m=-620+f%6*15+Qe(t,-2,2),x=-565+Math.floor(f/6)*15+Qe(t,-2,2),g=1+Math.floor(t()*3);for(let p=0;p<g;p++){const y=new z(new Z(11.8,2.55,2.45),new te({color:mn(t,e),roughness:.72,metalness:.2}));y.position.set(m,1.33+p*2.6,x+(p%2?1.2:0)),this.scene.add(y)}this.addCollider(m-5.9,m+5.9,x-1.4,x+1.4,"prop")}const n=new te({color:14965347,roughness:.56,metalness:.28}),i=new te({color:3817046,roughness:.6,metalness:.3}),s=-570,a=-570;for(const f of[-11,11])for(const m of[-7,7]){const x=new z(new Z(1.2,28,1.2),n);x.position.set(s+f,14,a+m),this.scene.add(x)}for(const f of[-7,7]){const m=new z(new Z(24,1.3,1.3),n);m.position.set(s,28,a+f),this.scene.add(m)}for(const f of[-11,11]){const m=new z(new Z(1.3,24,1.3),n);m.position.set(s+f,28,a),this.scene.add(m)}const o=new z(new Z(52,1.8,2.2),n);o.position.set(s+17,30.5,a),o.rotation.y=.18,this.scene.add(o);const l=new z(new Z(5,3.4,4),i);l.position.set(s,26.9,a),this.scene.add(l);const c=[[-570,-188,0,2],[-572,-247,0,1],[-500,-189,Math.PI/2,2],[-499,-247,Math.PI/2,1],[-557,-205,Math.PI/2,1]];for(const[f,m,x,g]of c){for(let p=0;p<g;p++)this._addBatch("metal",f,1.33+p*2.6,m+(p%2?1.15:0),x?2.45:11.8,2.55,x?11.8:2.45,mn(t,e),0,0,0);x?this.addCollider(f-1.45,f+1.45,m-5.95,m+5.95,"prop"):this.addCollider(f-5.95,f+5.95,m-1.45,m+1.45,"prop")}const h=this.lab.neon("PIER 7",{w:720,h:170,color:"#ffe2a2",glow:"#ff8f3f",accent:"#5cf3df"});for(const f of[-538,-526]){const m=new z(new Z(.4,7,.4),i);m.position.set(f,3.5,-204),this.scene.add(m),this.addCollider(f-.25,f+.25,-204.25,-203.75,"prop")}const d=new z(new De(9.4,2.25),h.mat);d.position.set(-532,8,-203.75),this.scene.add(d);const u=new z(new Z(13,.5,.55),n);u.position.set(-532,6.75,-204),this.scene.add(u),this.signMats.push({mat:h.mat,phase:1.3})}_buildBillboards(){const e=n=>(this.scene.add(n),n),t=new te({color:4406613,roughness:.56,metalness:.4});this.billboardSpots.slice(0,ul.length).forEach((n,i)=>{const s=ul[i],a=this.lab.billboard(s,i),o=14,l=6.1,c=n.height+6;n.rot+(Math.cos(n.rot)>.5||n.rot<-1?0:Math.PI);const h=n.x+n.nx*3.4,d=n.z+n.nz*3.4,u=e(new z(new De(o,l),a.mat));u.position.set(h,c,d),u.rotation.y=n.rot;const f=e(new z(new Z(o+.6,l+.6,.35),t));f.position.set(h-n.nx*.3,c,d-n.nz*.3),f.rotation.y=n.rot;for(const m of[-o*.32,o*.32]){const x=e(new z(new Z(.32,5.6,.32),t));n.side==="w"||n.side==="e"?x.position.set(n.x-n.nx*1.4,n.height+2.6,n.z+m):x.position.set(n.x+m,n.height+2.6,n.z-n.nz*1.4)}})}_buildPierAndBeach(){const e=this.pier,t=this.rnd,n=At(256,256,(M,R,I)=>{M.fillStyle="#8d6650",M.fillRect(0,0,R,I);for(let U=0;U<I;U+=16)M.fillStyle="rgba(40,22,25,.32)",M.fillRect(0,U,R,2),M.fillStyle="rgba(255,220,180,.09)",M.fillRect(0,U+2,R,2);for(let U=0;U<50;U++)M.fillStyle="rgba(30,15,20,.15)",M.fillRect(Math.random()*R,Math.random()*I,2,14)});n.wrapS=n.wrapT=Vn;const i=new te({map:n,roughness:.8}),s=e.xMax-e.xMin,a=e.zMax-e.zMin,o=new Z(s,.55,a),l=new z(o,i);l.position.set((e.xMin+e.xMax)/2,-.15,(e.zMin+e.zMax)/2),this.scene.add(l);const c=new te({color:5324363,roughness:.85});for(let M=e.xMin+8;M<=e.xMax;M+=16)for(const R of[-1,1]){const I=new z(new Xe(.35,.42,5.2,6),c);I.position.set(M,-2.5,(R<0?e.zMin:e.zMax)+.6),this.scene.add(I)}for(const M of[e.zMin,e.zMax]){const R=new z(new Z(s,.9,.28),new te({color:15128527,roughness:.7}));R.position.set((e.xMin+e.xMax)/2,.8,M),this.scene.add(R)}const h=this.lab.neon("OCEAN PIER",{w:800,h:170,color:"#ffedc3",glow:"#ff4e9c",accent:"#51efd8"}),d=new te({color:5653095,roughness:.5,metalness:.4});for(const M of[e.zMin-2,e.zMax+2]){const R=new z(new Z(.75,9.5,.75),d);R.position.set(699,4.75,M),this.scene.add(R)}const u=new z(new Z(.8,.75,26),d);u.position.set(699,9.5,392),this.scene.add(u);const f=new z(new De(16,3.4),h.mat);f.position.set(698.5,11.7,392),f.rotation.y=-Math.PI/2,this.scene.add(f),this.signMats.push({mat:h.mat,phase:.4}),this._buildFerrisWheel(816,392);const m=[15694237,4377022,15777888,9139669];for(let M=0;M<4;M++){const R=714+M*15,I=M%2?1:-1,U=new z(new Z(7,3.2,5.5),new te({color:m[M],roughness:.75}));U.position.set(R,1.7,392+I*4.1),this.scene.add(U);const B=new z(new Z(8,.32,7),new te({color:16773855,roughness:.65}));B.position.set(R,3.5,392+I*4.1),B.rotation.z=.08,this.scene.add(B)}for(const M of[-380,-120,140,470])this._lifeguard(665,M,M%2?16096692:7132624);const x=[16739997,16765286,5232845,16091224,9272287,16181974],g=new te({color:15852234,roughness:.6}),p=new Fi(2.2,.8,10,1,!0);for(let M=0;M<38;M++){const R=Qe(t,647,688),I=Qe(t,-550,570),U=new z(new Xe(.055,.07,2.6,6),g);U.position.set(R,1.33,I),this.scene.add(U);const B=new z(p,new te({color:mn(t,x),roughness:.67,side:yt}));if(B.position.set(R,2.6,I),B.rotation.z=Qe(t,-.15,.15),this.scene.add(B),M%2===0){const W=new z(new Z(1,.05,2.7),new te({color:mn(t,x),roughness:.9}));W.position.set(R+1.4,.13,I+1.8),W.rotation.y=Qe(t,-.6,.6),this.scene.add(W)}}for(let M=0;M<46;M++)this.palms.push({x:Qe(t,638,652),z:Qe(t,-570,590),s:Qe(t,.9,1.35),rot:t()*6.28});const y=new ft;y.position.set(678,.06,565);const _=new te({color:15984344,roughness:.7}),v=new te({color:15501734,roughness:.7}),w=new te({color:10455955,roughness:.8}),T=new z(new Xe(3.2,3.8,2,12),w);T.position.y=1,y.add(T);for(let M=0;M<5;M++){const R=2.75-M*.24,I=2.52-M*.24,U=new z(new Xe(R,I,3.3,12),M%2?_:v);U.position.y=3.65+M*3.3,y.add(U)}const A=new z(new Xe(2.05,2.05,.35,12),w);A.position.y=20,y.add(A);const C=new z(new Xe(1.25,1.25,2.3,10),new Be({color:16769700,toneMapped:!1}));C.position.y=21.35,y.add(C);const S=new z(new Fi(1.65,2,10),new te({color:11884385,roughness:.6}));S.position.y=23.5,y.add(S),this.scene.add(y),this.addCollider(674.4,681.6,561.4,568.6,"prop"),this.lighthouse=y}_lifeguard(e,t,n){const i=new ft;i.position.set(e,.07,t);const s=new te({color:15918545,roughness:.76}),a=new te({color:n,roughness:.7}),o=new te({color:14579818,roughness:.75});for(const f of[-1.2,1.2])for(const m of[-1.2,1.2]){const x=new z(new Z(.25,2.9,.25),s);x.position.set(f,1.45,m),i.add(x)}const l=new z(new Z(3.4,2.5,3.4),a);l.position.y=4.15,i.add(l);const c=new z(new Z(3.46,.55,3.46),s);c.position.y=4.15,i.add(c);const h=new z(new Fi(3.2,1.45,4),o);h.rotation.y=Math.PI/4,h.position.y=6.1,i.add(h);const d=new z(new Z(5,.25,4.8),s);d.position.set(0,2.95,2.1),i.add(d);const u=new z(new Z(1.5,.18,4.6),s);u.position.set(0,1.55,4.9),u.rotation.x=.56,i.add(u),this.scene.add(i)}_buildFerrisWheel(e,t){const n=new ft;n.position.set(e,.6,t);const i=new te({color:16050402,roughness:.48,metalness:.25}),s=new te({color:15754650,roughness:.45,metalness:.2,emissive:16728459,emissiveIntensity:.35}),a=new te({color:4577488,roughness:.45,metalness:.2,emissive:2144692,emissiveIntensity:.4}),o=14.5,l=new ft;l.position.y=17.5;for(const u of[-1.2,1.2]){const f=new z(new Ot(o,.23,8,48),u>0?s:a);f.rotation.y=Math.PI/2,f.position.x=u,l.add(f);const m=new z(new Ot(o*.62,.12,6,36),i);m.rotation.y=Math.PI/2,m.position.x=u,l.add(m)}const c=new z(new Xe(1.15,1.15,3.2,12),i);c.rotation.z=Math.PI/2,l.add(c);const h=[16773578,16282527,6152658,16765290,9667823,16424039];for(let u=0;u<16;u++){const f=u/16*Math.PI*2,m=Math.cos(f)*o,x=Math.sin(f)*o,g=new z(new Xe(.075,.075,o,5),u%2?i:s);g.position.set(0,m/2,x/2),g.rotation.x=f,l.add(g);const p=new z(new Z(2.1,1.65,1.7),new te({color:h[u%h.length],roughness:.45,metalness:.15,emissive:h[u%h.length],emissiveIntensity:.22}));p.position.set(0,m-1.2,x),p.rotation.x=-f,l.add(p)}n.add(l);for(const u of[-2.7,2.7])for(const f of[-5,5]){const m=new z(new Xe(.26,.36,21,6),i);m.position.set(u,9.5,f*.5),m.rotation.x=f>0?.25:-.25,n.add(m)}for(const u of[-2.7,2.7]){const f=new z(new Xe(.22,.3,17.5,6),i);f.position.set(u,8.7,0),n.add(f)}const d=new z(new Z(8,.8,8),new te({color:7691639,roughness:.8}));d.position.y=.25,n.add(d),this.scene.add(n),this.anim.push(u=>{l.rotation.x=u*.075}),this.ferris=n}_buildProps(){const e=this.rnd,t=new Xe(.32,.28,.9,8),n=new te({color:4477030,roughness:.55,metalness:.35}),i=new cn(t,n,46),s=new xt;for(let a=0;a<46;a++){const o=this.edges[Math.floor(e()*this.edges.length)],l=e(),c=(e()<.5?1:-1)*($e.SIDEWALK_OFFSET+.8);s.position.set(o.x1+(o.x2-o.x1)*l-o.dz*c,.5,o.z1+(o.z2-o.z1)*l+o.dx*c),s.rotation.y=e()*6,s.updateMatrix(),i.setMatrixAt(a,s.matrix)}this.scene.add(i)}_buildPalms(){const e=this.rnd;for(const f of this.edges){if(f.bridge)continue;const m=Math.max(1,Math.floor(f.length/34));for(let x=0;x<m;x++){if(e()<.25)continue;const g=(x+.5)/m+Qe(e,-.14,.14),p=(e()<.5?1:-1)*($e.SIDEWALK_OFFSET-.7);this.palms.push({x:f.x1+(f.x2-f.x1)*g-f.dz*p,z:f.z1+(f.z2-f.z1)*g+f.dx*p,s:Qe(e,.72,1.18),rot:e()*6.28})}}for(let f=0;f<46;f++)this.palms.push({x:Qe(e,-642,-622),z:Qe(e,-560,560),s:Qe(e,.85,1.25),rot:e()*6});for(let f=0;f<30;f++)this.palms.push({x:Qe(e,138,158),z:Qe(e,-560,560),s:Qe(e,.8,1.15),rot:e()*6});for(const[f,m]of[[0,-300],[0,-500],[0,-110],[0,70],[-70,-460],[70,-340],[-70,-100],[70,40]])for(let x=0;x<3;x++)this.palms.push({x:f+Qe(e,-12,12),z:m+Qe(e,-12,12),s:Qe(e,.85,1.3),rot:e()*6});const t=new Xe(.17,.32,7.2,5,2),n=t.attributes.position;for(let f=0;f<n.count;f++){const m=n.getY(f)+3.6,x=Math.pow(m/7.2,2)*.55;n.setX(f,n.getX(f)+x)}t.computeVertexNormals();const i=new te({color:9397583,roughness:.94}),s=new cn(t,i,this.palms.length),a=At(128,512,(f,m,x)=>{f.clearRect(0,0,m,x);const g=f.createLinearGradient(0,0,0,x);g.addColorStop(0,"#22694f"),g.addColorStop(.45,"#2b8760"),g.addColorStop(1,"#4e9f6c"),f.fillStyle=g,f.beginPath(),f.moveTo(m*.5,0);for(let p=0;p<=x;p+=12){const y=p/x,_=m*(.1+.4*Math.sin(Math.PI*Math.min(1,y*1.08)));f.lineTo(m*.5+_,p),f.lineTo(m*.5+_*.62,p+11)}for(let p=x;p>=0;p-=12){const y=p/x,_=m*(.1+.4*Math.sin(Math.PI*Math.min(1,y*1.08)));f.lineTo(m*.5-_*.62,p+9),f.lineTo(m*.5-_,p)}f.closePath(),f.fill(),f.strokeStyle="#a0b46c",f.globalAlpha=.55,f.lineWidth=3,f.beginPath(),f.moveTo(m*.5,0),f.lineTo(m*.5,x),f.stroke(),f.globalAlpha=1,f.strokeStyle="rgba(10,45,35,.22)",f.lineWidth=2;for(let p=25;p<x;p+=18)f.beginPath(),f.moveTo(m/2,p),f.lineTo(m*.95,p+25),f.stroke(),f.beginPath(),f.moveTo(m/2,p),f.lineTo(m*.05,p+25),f.stroke()});a.wrapS=a.wrapT=sn;const o=new te({map:a,alphaTest:.38,side:yt,roughness:.88,color:16777215}),l=[],c=8;for(let f=0;f<c;f++){const m=new De(1.35,4.8,1,2);m.translate(0,2.4,0);const x=m.attributes.position;for(let g=0;g<x.count;g++){const p=x.getY(g),y=Math.max(0,Math.min(1,p/4.8));x.setZ(g,-Math.pow(y,1.65)*2.4),x.setX(g,x.getX(g)*(1-y*.5))}m.rotateZ(-Math.PI/2),m.rotateY(f/c*Math.PI*2+f%2*.22),m.translate(.16,0,0),m.computeVertexNormals(),l.push(m)}const h=Vt(l,!1),d=new cn(h,o,this.palms.length),u=new xt;this.palms.forEach((f,m)=>{const x=f.x>630?.08:.07;u.position.set(f.x,x,f.z),u.rotation.set(0,f.rot,0),u.scale.setScalar(f.s),u.updateMatrix(),s.setMatrixAt(m,u.matrix),u.position.set(f.x+.55*f.s*Math.cos(f.rot),x+7.1*f.s,f.z-.55*f.s*Math.sin(f.rot)),u.rotation.set(0,f.rot,.12),u.scale.set(f.s*.95,f.s,f.s*.95),u.updateMatrix(),d.setMatrixAt(m,u.matrix)}),s.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,this.scene.add(s),this.scene.add(d)}_buildStreetLights(){const e=[];for(const d of this.edges){const u=Math.max(1,Math.floor(d.length/48));for(let f=0;f<u;f++){const m=(f+.5)/u,x=(f+d.id)%2?1:-1,g=x*($e.ROAD_HALF+1.25);e.push({x:d.x1+(d.x2-d.x1)*m-d.dz*g,z:d.z1+(d.z2-d.z1)*m+d.dx*g,rot:Math.atan2(d.dx,d.dz)+(x>0?0:Math.PI)})}}const t=new te({color:3225163,roughness:.45,metalness:.5}),n=new Xe(.075,.13,5.8,6);n.translate(0,2.9,0);const i=new Z(.13,.13,2);i.translate(0,5.72,1.05);const s=Vt([n,i],!1),a=new cn(s,t,e.length),o=new St(.25,6,4),l=new Be({color:16767129,toneMapped:!1}),c=new cn(o,l,e.length),h=new xt;e.forEach((d,u)=>{h.position.set(d.x,.06,d.z),h.rotation.set(0,d.rot,0),h.scale.setScalar(1),h.updateMatrix(),a.setMatrixAt(u,h.matrix),h.position.set(d.x+Math.sin(d.rot)*2,5.72,d.z+Math.cos(d.rot)*2),h.rotation.set(0,0,0),h.updateMatrix(),c.setMatrixAt(u,h.matrix)}),a.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,this.scene.add(a),this.scene.add(c),this.streetLights=e}_buildStreetFurniture(){const e=rs(1592248862),t=new xt,n=(_,v,w,T,A,C,S,M)=>{const R=new Z(v,w,T);R.translate(C,S,M),Ha(R,A),_.push(R)},i=(_,v,w,T,A,C,S,M,R,I=0,U=0)=>{const B=new Xe(v,w,T,A);I&&B.rotateX(I),U&&B.rotateZ(U),B.translate(S,M,R),Ha(B,C),_.push(B)},s=(_,v,w,T,A,C,S=1,M=1,R=1,I=6,U=4)=>{const B=new St(v,I,U);B.scale(S,M,R),B.translate(T,A,C),Ha(B,w),_.push(B)},a=(_,v,w)=>{const T=Vt(_,!1),A=new cn(T,v,w.length);return w.forEach((C,S)=>{t.position.set(C.x,C.y,C.z),t.rotation.set(0,C.rot||0,0),t.scale.setScalar(C.s||1),t.updateMatrix(),A.setMatrixAt(S,t.matrix)}),A.instanceMatrix.needsUpdate=!0,A.frustumCulled=!1,this.scene.add(A),A},o=[];i(o,.075,.1,4.9,6,2896195,0,2.45,0),n(o,2.45,.085,.085,2896195,1.22,4.76,0),n(o,.11,.34,.11,2896195,.08,4.93,0),n(o,.36,.98,.3,1579817,2.26,4.2,0),n(o,.42,.07,.36,3817300,2.26,4.76,0);for(const _ of[-.162,.162])s(o,.083,16729182,2.26,4.51,_,1,1,.55,5,3),s(o,.083,16761933,2.26,4.2,_,1,1,.55,5,3),s(o,.083,5104288,2.26,3.89,_,1,1,.55,5,3);const l=Vt(o,!1),c=[];let h=0;for(const _ of this.nodes.values()){const v=h++%2?1:-1;c.push({x:_.x+v*($e.ROAD_HALF+1.38),y:.07,z:_.z+v*($e.ROAD_HALF+1.38),rot:Math.atan2(v,-v)})}const d=new cn(l,new Be({vertexColors:!0}),c.length);c.forEach((_,v)=>{t.position.set(_.x,_.y,_.z),t.rotation.set(0,_.rot,0),t.scale.setScalar(1),t.updateMatrix(),d.setMatrixAt(v,t.matrix)}),d.instanceMatrix.needsUpdate=!0,d.frustumCulled=!1,this.scene.add(d);const u=[];i(u,.16,.2,.58,8,13192796,0,.35,0),s(u,.19,13192796,0,.67,0,1,.8,1),i(u,.08,.1,.62,7,10894666,0,.48,0,0,Math.PI/2),i(u,.11,.11,.1,8,14267758,0,.78,0),i(u,.2,.22,.1,9,10107719,0,.06,0);const f=[];let m=0;for(const _ of this.nodes.values()){const v=m++%2?1:-1;f.push({x:_.x+v*($e.ROAD_HALF+1.65),y:.06,z:_.z-v*($e.ROAD_HALF+1.65),rot:e()*6})}for(const _ of this.edges){if(_.bridge||e()<.55)continue;const v=.18+e()*.64,w=e()<.5?1:-1,T=w*9.95;f.push({x:_.x1+(_.x2-_.x1)*v-_.dz*T,y:.06,z:_.z1+(_.z2-_.z1)*v+_.dx*T,rot:e()*6})}a(u,new te({vertexColors:!0,roughness:.55,metalness:.3}),f);const x=[];for(let _=0;_<3;_++)n(x,1.95,.055,.135,_===1?9397847:7886156,0,.48,-.19+_*.19);n(x,1.95,.12,.06,9397847,0,.74,.31),n(x,1.95,.12,.06,7886156,0,.91,.35);for(const _ of[-.74,.74])n(x,.085,.46,.52,2699330,_,.23,.02),n(x,.085,.52,.065,2699330,_,.74,.32);const g=[];for(const _ of this.edges){if(_.bridge)continue;const v=Math.floor(_.length/42);if(!(v<1))for(let w=0;w<v;w++){if(e()<.45)continue;const T=(w+.5)/v+(e()-.5)*.14,A=e()<.5?1:-1,C=A*9.95,S=_.x1+(_.x2-_.x1)*T-_.dz*C,M=_.z1+(_.z2-_.z1)*T+_.dx*C;if(Math.abs(M+40)<9&&S>-352&&S<-278||Math.abs(M-332)<8&&S>548&&S<610)continue;const R=Math.atan2(-A*_.dz,A*_.dx);g.push({x:S,y:.065,z:M,rot:R});const I=Math.abs(Math.cos(R)),U=Math.abs(Math.sin(R));this.addCollider(S-(I*.98+U*.34),S+(I*.98+U*.34),M-(U*.98+I*.34),M+(U*.98+I*.34),"prop")}}a(x,new te({vertexColors:!0,roughness:.76,metalness:.06}),g);const p=[];n(p,1.35,.62,1.35,13087909,0,.31,0),n(p,1.5,.14,1.5,15062469,0,.66,0),s(p,.62,2980958,0,1.16,0,1.05,.86,1.05),s(p,.42,4100720,.28,1.05,.22,1,.9,1),s(p,.095,16743080,-.25,1.53,.16),s(p,.08,16765804,.34,1.48,-.2),s(p,.08,16773341,.1,1.58,.33);const y=[];for(const _ of this.edges){if(_.bridge||e()<.68)continue;const v=.2+e()*.6,w=e()<.5?1:-1,T=w*9.92,A=_.x1+(_.x2-_.x1)*v-_.dz*T,C=_.z1+(_.z2-_.z1)*v+_.dx*T;Math.abs(C+40)<9&&A>-352&&A<-278||y.push({x:A,y:.065,z:C,rot:e()*6})}a(p,new te({vertexColors:!0,roughness:.82,metalness:.03}),y)}_buildMurals(){const e=l=>{const c=At(640,400,l);return c.wrapS=c.wrapT=sn,c},t='"Bebas Neue", "Arial Narrow", sans-serif',n=[e((l,c,h)=>{const d=l.createLinearGradient(0,0,0,h);d.addColorStop(0,"#0b687c"),d.addColorStop(.6,"#1bb7b5"),d.addColorStop(1,"#24d6bd"),l.fillStyle=d,l.fillRect(0,0,c,h),l.fillStyle="#ffd15c",l.beginPath(),l.arc(c*.72,h*.42,115,0,7),l.fill(),l.fillStyle="#f1478a";for(let u=0;u<5;u++)l.fillRect(0,h*.42+55+u*18,c,8-u);l.fillStyle="#151126";for(const[u,f]of[[80,230],[125,175],[175,255],[225,150],[275,205],[60,290]])l.fillRect(u,h-f,14,f-55);l.fillStyle="#0a2d3a",l.beginPath(),l.ellipse(415,275,46,18,-.35,0,7),l.fill(),l.strokeStyle="#fff0d5",l.lineWidth=8,l.lineCap="round",l.beginPath(),l.moveTo(110,180),l.quadraticCurveTo(230,70,310,148),l.quadraticCurveTo(350,185,420,150),l.stroke(),l.fillStyle="#fff4df",l.font=`italic 400 122px ${t}`,l.textAlign="right",l.fillText("HABANA",c-30,110),l.fillStyle="#ffd15c",l.font=`400 62px ${t}`,l.fillText("SUNSET · 1986",c-36,h-26)}),e((l,c,h)=>{const d=l.createLinearGradient(0,0,c,h);d.addColorStop(0,"#271342"),d.addColorStop(1,"#86345f"),l.fillStyle=d,l.fillRect(0,0,c,h),l.fillStyle="#ff75ac",l.beginPath(),l.ellipse(255,225,105,68,-.2,0,7),l.fill(),l.strokeStyle="#ff75ac",l.lineWidth=30,l.lineCap="round",l.beginPath(),l.moveTo(325,218),l.bezierCurveTo(425,160,355,70,445,84),l.stroke(),l.fillStyle="#ff75ac",l.beginPath(),l.arc(448,84,27,0,7),l.fill(),l.fillStyle="#ffd36e",l.beginPath(),l.moveTo(470,78),l.lineTo(528,98),l.lineTo(472,108),l.fill(),l.strokeStyle="#57d8c5",l.lineWidth=9;for(let u=0;u<3;u++)l.beginPath(),l.moveTo(180+u*18,290),l.lineTo(180+u*18,380),l.stroke();l.fillStyle="#fff0dc",l.font=`italic 400 108px ${t}`,l.textAlign="left",l.fillText("FLAMINGO",30,108),l.fillStyle="#57d8c5",l.font=`400 42px ${t}`,l.fillText("LITTLE HAVANA",36,152)}),e((l,c,h)=>{const d=l.createLinearGradient(0,0,0,h);d.addColorStop(0,"#0d2143"),d.addColorStop(1,"#123559"),l.fillStyle=d,l.fillRect(0,0,c,h);for(let u=0;u<7;u++){const f=["#42e5d0","#ff5f9f","#ffd166","#667fff"][u%4];l.strokeStyle=f,l.lineWidth=8,l.beginPath();for(let m=0;m<=c;m+=16){const x=225+u*20+Math.sin(m*.025+u*1.3)*16;m===0?l.moveTo(m,x):l.lineTo(m,x)}l.stroke()}l.fillStyle="#ff7ea9",l.beginPath(),l.arc(c*.76,140,86,Math.PI,0),l.fill(),l.fillStyle="#0d2143";for(let u=0;u<4;u++)l.fillRect(c*.76-90,88+u*18,180,5);l.fillStyle="#fff1df",l.font=`italic 400 116px ${t}`,l.fillText("NEON TIDES",30,104),l.fillStyle="#42e5d0",l.font=`400 38px ${t}`,l.fillText("THE ART DISTRICT",36,150)}),e((l,c,h)=>{l.fillStyle="#20142e",l.fillRect(0,0,c,h);for(let d=0;d<7;d++)l.fillStyle=d%2?"#ff784f":"#ffd15c",l.beginPath(),l.moveTo(-40+d*58,0),l.lineTo(45+d*58,0),l.lineTo(340+d*58,h),l.lineTo(255+d*58,h),l.fill();l.save(),l.translate(c*.69,h*.5),l.rotate(-.12),l.fillStyle="rgba(16,12,28,.92)",l.fillRect(-216,-64,430,128),l.restore(),l.save(),l.translate(c*.69,h*.5),l.rotate(-.12),l.fillStyle="#fff3dc",l.textAlign="center",l.font=`italic 400 108px ${t}`,l.fillText("COPPERHEAD",0,14),l.fillStyle="#ff7a52",l.font=`400 32px ${t}`,l.fillText("V8 · KEEP THE MOTOR RUNNING",0,53),l.restore(),l.strokeStyle="#65f5e2",l.lineWidth=10,l.strokeRect(15,15,c-30,h-30)}),e((l,c,h)=>{l.fillStyle="#f4e1c6",l.fillRect(0,0,c,h),l.fillStyle="#eb5c57",l.beginPath(),l.arc(c*.28,h*.52,122,0,7),l.fill(),l.fillStyle="#f4e1c6",l.beginPath(),l.arc(c*.335,h*.45,102,0,7),l.fill(),l.fillStyle="#3a9b9c";for(let d=0;d<6;d++)l.beginPath(),l.arc(c*.28+Math.cos(d*1.05)*155,h*.52+Math.sin(d*1.05)*155,11,0,7),l.fill();l.fillStyle="#342139",l.font=`italic 400 142px ${t}`,l.textAlign="right",l.fillText("LA LUNA",c-28,165),l.fillStyle="#c34c52",l.font=`400 44px ${t}`,l.fillText("CAFÉ · MÚSICA · SALSA",c-34,222),l.fillText("ABIERTO HASTA TARDE",c-34,278)}),e((l,c,h)=>{l.fillStyle="#1b1238",l.fillRect(0,0,c,h);const d=["#ff61a4","#5bf0dc","#ffd46a","#8678ff"];for(let u=0;u<7;u++){const f=u*105-20,m=u%2?40:h-150;l.fillStyle=d[u%4],l.beginPath(),l.moveTo(f,m+110),l.lineTo(f+78,m),l.lineTo(f+156,m+110),l.fill(),l.fillStyle="#1b1238",l.beginPath(),l.moveTo(f+28,m+110),l.lineTo(f+78,m+38),l.lineTo(f+128,m+110),l.fill()}l.fillStyle="#fff4df",l.font=`italic 400 128px ${t}`,l.textAlign="center",l.fillText("VICE POINT",c/2,228),l.fillStyle="#5bf0dc",l.font=`400 40px ${t}`,l.fillText("WHERE THE NIGHT NEVER ENDS",c/2,282)})],i=rs(1299542625),s=["littleHavana","littleHavana","littleHavana","art","art","art"],a=this.buildings.filter(l=>l.h>=12&&l.h<38&&!l.block?.__frontSide&&(l.district==="littleHavana"||l.district==="art"));this.murals=[];let o=0;for(const l of s){const c=a.filter(w=>w.district===l&&!w.__mural);if(!c.length)continue;const h=c[Math.floor(i()*c.length)];h.__mural=!0;const d=h.front.side,u=d==="e"?1:d==="w"?-1:0,f=d==="s"?1:d==="n"?-1:0,m=d==="e"||d==="w"?h.d:h.w,x=Math.min(5.4,h.h-8.4),g=Math.min(m*.6,x/.625),p=new z(new De(g,x),new te({map:n[o%n.length],roughness:.8,metalness:.02,emissive:16777215,emissiveMap:n[o%n.length],emissiveIntensity:.18})),y=h.front.x+u*.34,_=h.front.z+f*.34,v=6.15+x/2;p.position.set(y,v,_),p.rotation.y=h.front.rot,this.scene.add(p),this.murals.push({x:y,z:_,side:d,district:h.district,width:g,height:x,nx:u,nz:f}),o++}}randomSidewalkPoint(e,t,n,i,s=Math.random,a=null){const o=[],l=$e.SIDEWALK_OFFSET-.15;for(const h of this.edges){if(h.bridge||a&&!a(h))continue;const d=(h.x1+h.x2)/2,u=(h.z1+h.z2)/2;if(!(Math.hypot(d-e,u-t)>i+h.length*.5+14))for(let f=0;f<13;f++){const m=.06+f*.88/12;for(const x of[-1,1]){const g=x*l,p=h.x1+(h.x2-h.x1)*m-h.dz*g,y=h.z1+(h.z2-h.z1)*m+h.dx*g,_=Math.hypot(p-e,y-t);_>=n&&_<=i&&o.push({x:p,z:y,edge:h,side:x,t:m})}}}if(!o.length)return null;const c=o[Math.floor(s()*o.length)];return{...c,dx:c.edge.dx*(s()<.5?1:-1),dz:c.edge.dz*(s()<.5?1:-1)}}update(e,t){this.skyMat.uniforms.uTime.value=e,this.waterMat.uniforms.uTime.value=e,this.foamMat.uniforms.uTime.value=e;const n=this._rainLast==null?0:Math.min(.05,Math.max(0,e-this._rainLast));this._rainLast=e,t&&(this.sky.position.copy(t.position),this._updateRain(n,t));for(const i of this.anim)i(e);for(let i=0;i<this.signMats.length;i++){const s=this.signMats[i];if(s.base!==void 0){const a=.86+.1*Math.sin(e*2.1+s.phase)+.04*Math.sin(e*13.7+s.phase*3);s.mat.opacity=1,s.mat.color.setScalar(a)}else{const a=.92+.08*Math.sin(e*3+s.phase)+(Math.sin(e*29.2+s.phase*7)>.985?-.35:0);s.mat.opacity=a}}}}function li(r,e,t){let n=!1,i=0,s=0,a=0;for(let o=0;o<r.length;o++){const l=r[o];if(e.x+t<l.minX||e.x-t>l.maxX||e.z+t<l.minZ||e.z-t>l.maxZ)continue;const c=Math.max(l.minX,Math.min(e.x,l.maxX)),h=Math.max(l.minZ,Math.min(e.z,l.maxZ));let d=e.x-c,u=e.z-h,f=d*d+u*u;if(f>=t*t)continue;let m=Math.sqrt(f);if(m<1e-4){const x=e.x-l.minX+t,g=l.maxX-e.x+t,p=e.z-l.minZ+t,y=l.maxZ-e.z+t,_=Math.min(x,g,p,y);_===x?(d=-1,u=0,m=0,e.x=l.minX-t):_===g?(d=1,u=0,m=0,e.x=l.maxX+t):_===p?(d=0,u=-1,m=0,e.z=l.minZ-t):(d=0,u=1,m=0,e.z=l.maxZ+t),n=!0,i=d,s=u,a=Math.max(a,_)}else{const x=d/m,g=u/m,p=t-m;e.x+=x*p,e.z+=g*p,n=!0,p>a&&(a=p,i=x,s=g)}}return n?{hit:n,nx:i,nz:s,penetration:a}:null}const ge=r=>document.getElementById(r);class I0{constructor(){this.game=null,this.subQueue=[],this.subActive=null,this.subTimer=0,this.subGap=0,this.cashShown=-1,this.wantedShown=-1,this.lastPromptSig="",this.lastDistrict="",this.lastHp=-1,this.lastAr=-1,this.lastAmmo=-1,this.lastMissionSig="",this.lastEventsSig="",this.lastHeistSig="",this.infoTimer=0,this.radarTimer=0,this.districtBannerCooldown=0,this.bannerTimer=null,this.doneTimer=null,this.damageTimer=null,this.cashBumpTimer=null,this.startBtn=ge("start-btn"),this.startBtnLabel=ge("start-btn-label"),this.continueBtn=ge("continue-btn"),this.startScreen=ge("start-screen"),this.hud=ge("hud"),this.pauseScreen=ge("pause-screen"),this.radar=ge("radar"),this.rctx=this.radar.getContext("2d"),this.cashEl=ge("cash"),this.starsEl=ge("stars"),this.el={districtEn:ge("district-en"),districtName:ge("district-name"),district:ge("district"),missionCard:ge("mission-card"),mcStep:ge("mc-step"),mcTitle:ge("mc-title"),mcEn:ge("mc-en"),mcObjective:ge("mc-objective"),mcDetail:ge("mc-detail"),mcProgress:ge("mc-progress"),mcDistance:ge("mc-distance"),heistCard:ge("heist-card"),hcTag:ge("hc-tag"),hcStage:ge("hc-stage"),hcObjective:ge("hc-objective"),hcDetail:ge("hc-detail"),hcProgress:ge("hc-progress"),hcProgressFill:ge("hc-progress-fill"),hcProgressLabel:ge("hc-progress-label"),hcFoot:ge("hc-foot"),eventsPanel:ge("events-panel"),phone:ge("phone-call"),phoneCaller:ge("phone-caller"),phoneSub:ge("phone-sub"),toasts:ge("toasts"),banner:ge("banner"),bannerKicker:ge("banner-kicker"),bannerTitle:ge("banner-title"),bannerSub:ge("banner-sub"),healthFill:ge("health-fill"),healthNum:ge("health-num"),armorFill:ge("armor-fill"),armorNum:ge("armor-num"),ammoNum:ge("ammo-num"),carHud:ge("car-hud"),carName:ge("car-name"),speedNum:ge("speed-num"),carHpFill:ge("car-hp-fill"),carHpLabel:ge("car-hp-label"),radioName:ge("radio-name"),eventTracker:ge("event-tracker"),prompt:ge("prompt"),promptKey:ge("prompt-key"),promptText:ge("prompt-text"),subtitle:ge("subtitle"),subSpeaker:ge("sub-speaker"),subText:ge("sub-text"),missionComplete:ge("mission-complete"),doneKicker:ge("done-kicker"),doneHeading:ge("done-heading"),doneTitle:ge("done-title"),doneReward:ge("done-reward"),doneTime:ge("done-time"),doneProgressLabel:ge("done-progress-label"),doneProgress:ge("done-progress"),doneNext:ge("done-next"),wasted:ge("wasted-screen"),wastedSub:ge("wasted-sub"),damage:ge("damage-flash"),pauseSub:ge("pause-sub"),pauseMuteLabel:ge("pause-mute-label"),dragHint:ge("drag-hint")}}bindGame(e){this.game=e,this._buildRadarBackground()}setReady(e){this.startBtn.disabled=!1,this.startBtnLabel.textContent="进入暴君城",e&&this.continueBtn.classList.remove("hidden")}hideStart(){this.startScreen.classList.add("leaving"),this.hud.classList.remove("hidden"),setTimeout(()=>{this.startScreen.style.display="none"},650)}showStart(e){this.startScreen.style.display="",this.startScreen.classList.remove("leaving"),this.hud.classList.add("hidden"),this.pauseScreen.classList.add("hidden"),this.el.wasted.classList.add("hidden"),this.el.missionComplete.classList.add("hidden"),e?this.continueBtn.classList.remove("hidden"):this.continueBtn.classList.add("hidden")}setPause(e,t=null){this.pauseScreen.classList.toggle("hidden",!e),e&&t&&(this.el.pauseSub.textContent=`已进行到「${t.title}」· 现金 $${t.money.toLocaleString("en-US")} · ${t.detail}`)}setMuteLabel(e){const t=this.el.pauseMuteLabel;t&&(t.textContent=e?"声音：关":"声音：开");const n=ge("title-mute-btn");n&&(n.textContent=e?"×":"♪",n.style.color=e?"var(--faint)":"var(--gold)")}setDragHint(e){this.el.dragHint.classList.toggle("hidden",!e)}phoneCall(e,t,n){this.el.phone.classList.toggle("hidden",!e),e&&(this.el.phoneCaller.textContent=t||"洛拉",this.el.phoneSub.textContent=n||"")}say(e,t,n=4){this.subQueue.push({speaker:e,text:t,duration:n})}toast(e,t="info",n=3600){const i=document.createElement("div");for(i.className=`toast ${t}`,i.textContent=e,this.el.toasts.appendChild(i);this.el.toasts.children.length>4;)this.el.toasts.firstElementChild.remove();setTimeout(()=>{i.classList.add("out"),setTimeout(()=>i.remove(),300)},n)}banner(e,t,n,i="",s=3600){clearTimeout(this.bannerTimer);const a=this.el.banner;a.className=i||"",this.el.bannerKicker.textContent=e||"",this.el.bannerTitle.textContent=t||"",this.el.bannerSub.textContent=n||"",a.offsetWidth,a.classList.add("show"),this.districtBannerCooldown=Math.max(this.districtBannerCooldown,s/1e3),this.bannerTimer=setTimeout(()=>a.classList.remove("show"),s)}missionComplete(e){this._showResult({kicker:"MISSION PASSED",heading:"任务完成",title:e.title,reward:e.reward,time:e.time,progress:`${e.index} / ${e.total}`,next:e.index<e.total?"洛拉稍后会再打来 · 三幕劫案尚未结束":"主线已完结 · 暴君城归你了",duration:7e3})}heistComplete(e){this._showResult({kicker:"HEIST COMPLETE",heading:"抢劫成功",title:"港湾第一银行",reward:e.loot+e.bonus,time:e.time,progress:`${e.runs} 次得手`,progressLabel:"得手次数 · RUNS",next:`金库 $${e.loot.toLocaleString("en-US")} + 撤离奖金 $${e.bonus.toLocaleString("en-US")} · 银行重新布防后可以再来一次`,duration:8500})}_showResult(e){clearTimeout(this.doneTimer),this.el.doneKicker.textContent=e.kicker,this.el.doneHeading.textContent=e.heading,this.el.doneTitle.textContent=e.title,this.el.doneReward.textContent=`+$${e.reward.toLocaleString("en-US")}`;const t=String(Math.floor(e.time/60)).padStart(2,"0"),n=String(e.time%60).padStart(2,"0");this.el.doneTime.textContent=`${t}:${n}`,this.el.doneProgress.textContent=e.progress,this.el.doneProgressLabel.textContent=e.progressLabel||"主线进度",this.el.doneNext.textContent=e.next;const i=this.el.missionComplete;i.classList.remove("hidden"),i.style.animation="none",i.offsetWidth,i.style.animation="",this.doneTimer=setTimeout(()=>i.classList.add("hidden"),e.duration||7e3)}missionCompleteHide(){clearTimeout(this.doneTimer),this.el.missionComplete.classList.add("hidden")}showWasted(e,t){this.el.wasted.classList.toggle("hidden",!e),t&&(this.el.wastedSub.textContent=t)}damageFlash(){const e=this.el.damage;e.classList.add("hit"),clearTimeout(this.damageTimer),this.damageTimer=setTimeout(()=>e.classList.remove("hit"),85)}setPrompt(e,t){const n=e+"|"+t;if(n!==this.lastPromptSig){if(this.lastPromptSig=n,!e){this.el.prompt.classList.add("hidden");return}this.el.promptKey.textContent=e,this.el.promptText.textContent=t,this.el.prompt.classList.remove("hidden")}}setCrosshair(e){if(this.crosshairShown===e)return;this.crosshairShown=e;const t=document.getElementById("crosshair");t&&t.classList.toggle("hidden",!e)}resetDistrict(){this.lastDistrict="",this.districtBannerCooldown=0}setRadio(e){this.el.radioName.textContent=e}cashBump(){this.cashEl.classList.add("bump"),clearTimeout(this.cashBumpTimer),this.cashBumpTimer=setTimeout(()=>this.cashEl.classList.remove("bump"),240)}update(e){this._updateSubtitles(e),this.game&&(this.districtBannerCooldown>0&&(this.districtBannerCooldown-=e),!(this.game.state!=="playing"&&this.game.state!=="respawning")&&(this.hud.classList.contains("hidden")||this._updateHud(e)))}_updateSubtitles(e){this.subActive?(this.subTimer-=e,this.subTimer<=0&&(this.subActive=null,this.el.subtitle.classList.add("hidden"),this.hud.classList.remove("sub-on"),this.subGap=.22)):this.subGap>0?this.subGap-=e:this.subQueue.length&&(this.subActive=this.subQueue.shift(),this.el.subSpeaker.textContent=this.subActive.speaker,this.el.subText.textContent=this.subActive.text,this.el.subtitle.classList.remove("hidden"),this.hud.classList.add("sub-on"),this.subTimer=this.subActive.duration||4)}_updateHud(e){const t=this.game,n=this.el,i=t.player,s=t.vehicles.current,a=b0(i.x,i.z);if(a.en!==this.lastDistrict){const c=!this.lastDistrict;this.lastDistrict=a.en,n.districtEn.textContent=a.en,n.districtName.textContent=a.name,n.district.classList.add("switching"),setTimeout(()=>n.district.classList.remove("switching"),260),(c||this.districtBannerCooldown<=.1)&&this.banner(c?"WELCOME TO TYRANT CITY":"NOW ENTERING",a.name,`${a.en} · ${a.sub}`,"",c?3700:3200)}if(t.wantedLevel!==this.wantedShown){const c=t.wantedLevel;this.wantedShown=c,[...this.starsEl.children].forEach((h,d)=>h.classList.toggle("on",d<c)),this.starsEl.classList.toggle("hot",c>=3)}t.money!==this.cashShown&&(this.cashShown=t.money,this.cashEl.textContent=`$${Math.max(0,Math.round(t.money)).toLocaleString("en-US")}`);const o=Math.max(0,Math.round(i.health)),l=Math.max(0,Math.round(i.armor));if(o!==this.lastHp&&(this.lastHp=o,n.healthFill.style.width=`${Math.max(0,Math.min(100,o))}%`,n.healthNum.textContent=o),l!==this.lastAr&&(this.lastAr=l,n.armorFill.style.width=`${Math.max(0,Math.min(100,l))}%`,n.armorNum.textContent=l),t.ammo!==this.lastAmmo&&(this.lastAmmo=t.ammo,n.ammoNum.textContent=t.ammo),s){n.carHud.classList.remove("hidden"),n.carName.textContent=s.name,n.speedNum.textContent=String(Math.round(Math.abs(s.speed)*3.6));const c=Math.max(0,Math.min(100,Math.round(s.hp)));n.carHpFill.style.width=`${c}%`,n.carHpLabel.textContent=`车况 ${c}%`,n.carHpFill.style.background=c<30?"linear-gradient(90deg,#ff4d6d,#ffa378)":"linear-gradient(90deg,#59f0db,#ffd36c)"}else n.carHud.classList.add("hidden");if(this.infoTimer-=e,this.infoTimer<=0){this.infoTimer=.2;const c=t.missions.getHud();if(!c)this.lastMissionSig="",n.missionCard.classList.add("hidden");else{const m=JSON.stringify(c);m!==this.lastMissionSig&&(this.lastMissionSig=m,n.missionCard.classList.remove("hidden"),n.mcStep.textContent=`${String(c.step).padStart(2,"0")} / ${String(c.total).padStart(2,"0")}`,n.mcTitle.textContent=c.title,n.mcEn.textContent=c.en,n.mcObjective.textContent=c.label,n.mcDetail.textContent=c.detail,n.mcProgress.textContent=c.progress?`${c.progress.label} ${c.progress.current} / ${c.progress.total}`:c.target?`→ ${c.target.name}`:"",n.mcDistance.textContent=c.dist!=null?c.dist>=1e3?`${(c.dist/1e3).toFixed(1)} KM`:`${c.dist} M`:"")}const h=t.heist?t.heist.getHud():null;if(!h)this.lastHeistSig="",n.heistCard.classList.add("hidden");else{const m=JSON.stringify(h);m!==this.lastHeistSig&&(this.lastHeistSig=m,n.heistCard.classList.remove("hidden"),n.hcTag.textContent=h.tag,n.hcStage.textContent=`${String(h.stage).padStart(2,"0")} / 03`,n.hcObjective.textContent=h.objective,n.hcDetail.textContent=h.detail,n.hcProgressLabel.textContent=h.progressLabel||"",n.hcFoot.textContent=h.foot||"",h.progressPct==null?n.hcProgress.classList.add("hidden"):(n.hcProgress.classList.remove("hidden"),n.hcProgressFill.style.width=`${h.progressPct}%`))}const d=t.events.active.filter(m=>!m.done);let u="";for(const m of d){const x=this._eventFocus(m);u+=`${m.id}|${m.label}|${Math.round(Math.hypot(x.x-i.x,x.z-i.z)/10)};`}if(u!==this.lastEventsSig){this.lastEventsSig=u,n.eventsPanel.innerHTML="";for(const m of d.slice(0,3)){const x=this._eventFocus(m),g=Math.max(0,Math.round(Math.hypot(x.x-i.x,x.z-i.z))),p=document.createElement("div");p.className="event-chip",p.style.setProperty("--c","#"+m.color.toString(16).padStart(6,"0")),p.innerHTML=`<span class="e-mark"></span><span class="e-name">${m.label}</span><span class="e-tag">EVENT · ${m.en}</span><span class="e-dist">${g} m</span>`,n.eventsPanel.appendChild(p)}}const f=t.events.getCountdownInfo();if(f){n.eventTracker.classList.remove("hidden");const m=`<span>${f.label}</span><span>对手进度 ${Math.min(3,f.rival)}/3</span><b>${String(f.time).padStart(2,"0")}s</b>`;n.eventTracker.dataset.html!==m&&(n.eventTracker.dataset.html=m,n.eventTracker.innerHTML=m)}else n.eventTracker.classList.contains("hidden")||(n.eventTracker.classList.add("hidden"),n.eventTracker.dataset.html="")}this.radarTimer-=e,this.radarTimer<=0&&(this.radarTimer=1/15,this._drawRadar())}_eventFocus(e){return e.type==="purse"?e.mugger&&e.mugger.active?{x:e.mugger.x,z:e.mugger.z}:{x:e.x,z:e.z}:e.type==="race"&&e.phase==="racing"&&e.cps?.length?e.cps[Math.min(e.cpIndex,e.cps.length-1)]:{x:e.x,z:e.z}}_buildRadarBackground(){const e=this.game,t=e.city,n=this.mapBounds={xMin:-720,xMax:890,zMin:-640,zMax:650},i=this.bgScale=2.2,s=document.createElement("canvas");s.width=Math.ceil((n.xMax-n.xMin)*i),s.height=Math.ceil((n.zMax-n.zMin)*i);const a=s.getContext("2d"),o=d=>(d-n.xMin)*i,l=d=>(d-n.zMin)*i,c=(d,u,f,m,x,g=0)=>{a.fillStyle=x,g?(a.beginPath(),a.roundRect(o(d),l(u),(f-d)*i,(m-u)*i,g),a.fill()):a.fillRect(o(d),l(u),(f-d)*i,(m-u)*i)},h=a.createLinearGradient(0,0,s.width,s.height);h.addColorStop(0,"#0b2b3e"),h.addColorStop(.5,"#0d3344"),h.addColorStop(1,"#0a263a"),a.fillStyle=h,a.fillRect(0,0,s.width,s.height),a.strokeStyle="rgba(117,225,222,.055)",a.lineWidth=2;for(let d=0;d<26;d++){a.beginPath();for(let u=0;u<=s.width;u+=60){const f=d*130+30+Math.sin(u*.007+d)*22;u===0?a.moveTo(u,f):a.lineTo(u,f)}a.stroke()}for(const d of Dr){if(d.id==="pier"){c(d.xMin,d.zMin,d.xMax,d.zMax,"#99745f",7);continue}a.save(),a.shadowColor="rgba(0,0,0,.45)",a.shadowBlur=18,a.shadowOffsetY=7,a.fillStyle="#ecd5bf",a.beginPath(),a.roundRect(o(d.xMin),l(d.zMin),(d.xMax-d.xMin)*i,(d.zMax-d.zMin)*i,20),a.fill(),a.restore()}c(636,-590,705,610,"#f1d3a3");for(const[d,u]of t.specialBlocks)if(u.type==="park"){const f=t._blockArea(d);f&&c(f.sx0+4,f.sz0+4,f.sx1-4,f.sz1-4,"#65947c",14)}for(const d of t.buildings){const u=d.district==="oceanBeach"?"rgba(192,126,145,.62)":d.district==="littleHavana"?"rgba(171,126,117,.58)":d.district==="downtown"?"rgba(104,96,143,.64)":d.district==="starfish"||d.district==="sunset"?"rgba(208,170,153,.62)":"rgba(139,112,137,.58)";c(d.x-d.w/2,d.z-d.d/2,d.x+d.w/2,d.z+d.d/2,u,3)}c(543,364,613,426,"rgba(77,56,116,.8)",6),c(-19.5,-92.5,19.5,-67.5,"rgba(205,152,149,.8)",5),a.lineCap="round";for(const d of[0,1])for(const u of t.edges)a.beginPath(),a.moveTo(o(u.x1),l(u.z1)),a.lineTo(o(u.x2),l(u.z2)),d===0?(a.strokeStyle=u.bridge?"rgba(241,224,203,.88)":"rgba(236,213,188,.62)",a.lineWidth=u.bridge?22*i:17.4*i):(a.strokeStyle="#51455f",a.lineWidth=15.2*i,u.bridge&&(a.lineWidth=14*i)),a.stroke();for(const d of t.edges)a.beginPath(),a.moveTo(o(d.x1),l(d.z1)),a.lineTo(o(d.x2),l(d.z2)),a.setLineDash(d.bridge?[]:[7*i,8*i]),a.strokeStyle=d.bridge?"rgba(121,239,223,.85)":"rgba(255,213,132,.36)",a.lineWidth=1.2*i,a.stroke();a.setLineDash([]);for(const d of Dr)d.id!=="pier"&&(a.strokeStyle="rgba(255,244,227,.38)",a.lineWidth=2.5,a.strokeRect(o(d.xMin)+2,l(d.zMin)+2,(d.xMax-d.xMin)*i-4,(d.zMax-d.zMin)*i-4));this.radarBg=s}_drawRadar(){const e=this.game,t=e.player,n=e.vehicles.current,i=n?n.pos.x:t.x,s=n?n.pos.z:t.z,a=this.rctx,o=440,l=220,c=112,h=this.bgScale,d=this.mapBounds;a.clearRect(0,0,o,o),a.save(),a.beginPath(),a.arc(l,l,l-1,0,Math.PI*2),a.clip(),a.fillStyle="#0b2a3c",a.fillRect(0,0,o,o);const u=(i-c-d.xMin)*h,f=(s-c-d.zMin)*h,m=c*2*h;a.drawImage(this.radarBg,u,f,m,m,0,0,o,o);const x=a.createRadialGradient(l,l,l*.55,l,l,l);x.addColorStop(0,"rgba(6,10,27,0)"),x.addColorStop(1,"rgba(6,10,27,.54)"),a.fillStyle=x,a.fillRect(0,0,o,o);const g=(l-8)/c,p=(H,q)=>{let V=(H-i)*g,ie=(q-s)*g;const fe=Math.hypot(V,ie);let Se=!1;return fe>l-17&&(V*=(l-17)/fe,ie*=(l-17)/fe,Se=!0),{x:l+V,y:l+ie,clamped:Se}},y=[...e.missions.getMarkers(),...e.events.getMarkers(),...e.heist?e.heist.getMarkers():[]];for(const H of e.vehicles.police){const q=p(H.pos.x,H.pos.z);if(q.clamped)continue;const V=Math.floor(performance.now()/180)%2;a.beginPath(),a.arc(q.x,q.y,5.5,0,Math.PI*2),a.fillStyle=V?"#ff4d6e":"#4fa6ff",a.fill(),a.lineWidth=2,a.strokeStyle="rgba(8,9,25,.85)",a.stroke()}for(const H of y){const q=p(H.x,H.z),V="#"+H.color.toString(16).padStart(6,"0");if(H.kind==="enemy"){a.beginPath(),a.arc(q.x,q.y,4.2,0,Math.PI*2),a.fillStyle=V,a.fill(),a.lineWidth=1.5,a.strokeStyle="rgba(8,9,25,.8)",a.stroke();continue}const ie=H.primary?9.5:7;if(H.primary){const fe=12+4*(.5+.5*Math.sin(performance.now()/220));a.beginPath(),a.arc(q.x,q.y,fe,0,Math.PI*2),a.strokeStyle="rgba(255,211,108,.45)",a.lineWidth=2,a.stroke()}a.save(),a.translate(q.x,q.y),a.rotate(Math.PI/4),a.fillStyle="#fff4e6",a.fillRect(-ie-2.2,-ie-2.2,ie*2+4.4,ie*2+4.4),a.fillStyle=V,a.fillRect(-ie,-ie,ie*2,ie*2),a.fillStyle="#231125",a.fillRect(-ie+2.5,-ie+2.5,ie*.75,ie*.75),a.restore()}{const H=p(-460,222);H.clamped||(a.fillStyle="#fff4e6",a.strokeStyle="rgba(8,9,25,.85)",a.lineWidth=2,a.beginPath(),a.moveTo(H.x,H.y-7),a.lineTo(H.x+7,H.y),a.lineTo(H.x+5,H.y+6),a.lineTo(H.x-5,H.y+6),a.lineTo(H.x-7,H.y),a.closePath(),a.fill(),a.stroke())}const _=n?n.heading:t.heading,v=Math.sin(_),w=Math.cos(_),T=Math.cos(_),A=-Math.sin(_),C=l+v*16,S=l+w*16,M=l-v*8,R=l-w*8,I=M+T*8,U=R+A*8,B=M-T*8,W=R-A*8;a.beginPath(),a.moveTo(C,S),a.lineTo(I,U),a.lineTo(l-v*3,l-w*3),a.lineTo(B,W),a.closePath(),a.fillStyle="#fff5e8",a.strokeStyle="#ff4b95",a.lineWidth=3.2,a.lineJoin="round",a.shadowColor="#ff4b95",a.shadowBlur=15,a.fill(),a.stroke(),a.shadowBlur=0,a.strokeStyle="rgba(255,244,230,.3)",a.lineWidth=2;for(let H=0;H<24;H++){const q=H/24*Math.PI*2,V=l-12,ie=l-(H%6===0?21:17);a.beginPath(),a.moveTo(l+Math.cos(q)*V,l+Math.sin(q)*V),a.lineTo(l+Math.cos(q)*ie,l+Math.sin(q)*ie),a.stroke()}a.restore()}}class D0{constructor(){this.ctx=null,this.master=null,this.musicGain=null,this.sfxGain=null,this.engineGain=null,this.sirenGain=null,this.noiseBuf=null,this.started=!1,this.muted=!1,this.timer=null,this.step=0,this.nextTime=0,this.station=0,this.engineOsc=null,this.sirenOsc=null,this.inCar=!1,this.stations=[{name:"NEON FM 98.6",tag:"SYNTHWAVE · 全天候热浪",bpm:102,root:45,mode:"minor",wave:"sawtooth",lead:0},{name:"WAVE 106.2",tag:"COASTAL CHILL · 海岸电波",bpm:88,root:42,mode:"major",wave:"triangle",lead:1},{name:"KRAKEN 88.1",tag:"DRIVE ROCK · 夜行电台",bpm:118,root:40,mode:"minor",wave:"square",lead:2}]}start(){if(this.started){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.82,this.master.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.2,this.musicGain.connect(this.master),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.52,this.sfxGain.connect(this.master);const t=this.ctx.sampleRate*1.2;this.noiseBuf=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let i=0;i<t;i++)n[i]=Math.random()*2-1;this._initEngine(),this._initSiren(),this._initAmbience(),this.started=!0,this.nextTime=this.ctx.currentTime+.1,this.timer=setInterval(()=>this._schedule(),70)}catch(e){console.warn("Audio unavailable",e)}}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.82,this.ctx.currentTime,.04)}getStation(){return this.stations[this.station]}nextStation(){return this.station=(this.station+1)%this.stations.length,this.step=0,this.nextTime=this.ctx?this.ctx.currentTime+.12:0,this.beep(660,.07,"sine",.18),this.stations[this.station]}_initEngine(){const e=this.ctx;this.engineGain=e.createGain(),this.engineGain.gain.value=0;const t=e.createBiquadFilter();t.type="lowpass",t.frequency.value=380,t.Q.value=1.2;const n=e.createOscillator();n.type="sawtooth",n.frequency.value=55;const i=e.createOscillator();i.type="square",i.frequency.value=27.5;const s=e.createGain();s.gain.value=.35,n.connect(t),i.connect(s),s.connect(t),t.connect(this.engineGain),this.engineGain.connect(this.master),n.start(),i.start(),this.engineOsc=n,this.engineOsc2=i,this.engineFilter=t}setEngine(e,t=0,n=0){if(!this.started)return;this.inCar=e;const i=this.ctx.currentTime;if(this.engineGain.gain.setTargetAtTime(e?.045+n*.035:0,i,.08),e){const s=44+t*2.25+n*16;this.engineOsc.frequency.setTargetAtTime(s,i,.06),this.engineOsc2.frequency.setTargetAtTime(s*.5,i,.06),this.engineFilter.frequency.setTargetAtTime(280+t*16+n*260,i,.08)}}_initSiren(){const e=this.ctx;this.sirenGain=e.createGain(),this.sirenGain.gain.value=0;const t=e.createBiquadFilter();t.type="bandpass",t.frequency.value=900,t.Q.value=.7;const n=e.createOscillator();n.type="triangle",n.frequency.value=650,n.connect(t),t.connect(this.sirenGain),this.sirenGain.connect(this.sfxGain),n.start(),this.sirenOsc=n}_initAmbience(){const e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;const n=e.createBiquadFilter();n.type="bandpass",n.frequency.value=1150,n.Q.value=.35;const i=e.createGain();i.gain.value=.045,t.connect(n),n.connect(i),i.connect(this.master),t.start();const s=e.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0,s.playbackRate.value=.42;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=230;const o=e.createGain();o.gain.value=.085,s.connect(a),a.connect(o),o.connect(this.master),s.start();const l=e.createOscillator();l.type="sine",l.frequency.value=38;const c=e.createGain();c.gain.value=.02,l.connect(c),c.connect(this.master),l.start(),this.rainGain=i,this.droneGain=c,this.ambienceOsc=l}setSiren(e){if(!this.started)return;const t=this.ctx.currentTime;this.sirenGain.gain.setTargetAtTime(Math.min(.11,e),t,.2),e>.005&&this.sirenOsc.frequency.setValueAtTime(.5+Math.floor(t*1.8)%2*.5>.75?880:640,t)}updateSiren(e,t){if(!this.started)return;const n=this.ctx.currentTime;this.sirenGain.gain.setTargetAtTime(e?Math.min(.1,t):0,n,.14),e&&this.sirenOsc.frequency.setTargetAtTime(680+Math.sin(n*7.5)*210,n,.04)}_schedule(){if(!this.ctx||this.ctx.state!=="running")return;const e=this.stations[this.station],t=60/e.bpm/4;for(;this.nextTime<this.ctx.currentTime+.16;)this._playStep(this.step,this.nextTime,t,e),this.nextTime+=t,this.step=(this.step+1)%256}_midi(e){return 440*Math.pow(2,(e-69)/12)}_note(e,t,n,i,s,a,o=0,l=.008){const c=this.ctx,h=c.createOscillator();h.type=i,h.frequency.value=e;const d=c.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),t+l),d.gain.exponentialRampToValueAtTime(1e-4,t+n);let u=h;if(o){const f=c.createBiquadFilter();f.type="lowpass",f.frequency.value=o,f.Q.value=1.1,h.connect(f),u=f}u.connect(d),d.connect(a||this.musicGain),h.start(t),h.stop(t+n+.03)}_noise(e,t,n,i,s){const a=this.ctx,o=a.createBufferSource();o.buffer=this.noiseBuf;const l=a.createBiquadFilter();l.type=i?"highpass":"lowpass",l.frequency.value=i||1800;const c=a.createGain();c.gain.setValueAtTime(n,e),c.gain.exponentialRampToValueAtTime(1e-4,e+t),o.connect(l),l.connect(c),c.connect(s||this.musicGain),o.start(e,Math.random()*.6),o.stop(e+t+.02)}_playStep(e,t,n,i){const s=Math.floor(e/16)%4,a=e%16,o=i.mode==="minor"?[[0,3,7],[-4,0,3],[3,7,10],[5,8,12]]:[[0,4,7],[-3,0,4],[5,9,12],[7,11,14]],l=o[s%o.length],c=i.root+l[0]-12+0;if(a===0||a===8||i.lead===2&&a===10||a===6&&s===3){const m=this.ctx,x=m.createOscillator(),g=m.createGain();x.frequency.setValueAtTime(130,t),x.frequency.exponentialRampToValueAtTime(43,t+.12),g.gain.setValueAtTime(.5,t),g.gain.exponentialRampToValueAtTime(1e-4,t+.24),x.connect(g),g.connect(this.musicGain),x.start(t),x.stop(t+.26)}if((a===4||a===12)&&this._noise(t,.16,.17,1400),a%2===0&&this._noise(t,a%4===2?.045:.028,a%4===2?.075:.045,6500),a===14&&i.lead!==1&&this._noise(t,.05,.045,7200),(i.lead===2?[0,2,3,4,6,8,10,11,12,14]:[0,3,6,8,11,14]).includes(a)){const m=c+(a===6||a===14?7:a===11?12:0);this._note(this._midi(m),t,n*1.8,i.wave,.14,this.musicGain,420+(i.lead===2?360:0),.012)}a===0&&l.forEach((m,x)=>this._note(this._midi(i.root+m+(i.mode==="major",12)),t,n*15.5,x===0?"triangle":"sawtooth",.028,this.musicGain,760+x*160,.22));const f=[[0,2,4,7,4,2,0,2,4,8,7,4,2,4,7,2],[0,-1,4,-1,7,-1,4,-1,0,-1,9,-1,7,-1,4,-1],[12,7,4,7,12,15,12,7,12,7,4,7,10,7,4,2]][i.lead][a];if(f>=0&&(i.lead!==1||a%2===0)){const m=i.root+12+l[f%3]+(f>=9||f>=7?12:0)+(f===15?12:0);this._note(this._midi(m),t,n*(i.lead===1?3.2:1.7),i.lead===2?"square":"triangle",i.lead===1?.035:.05,this.musicGain,1700+Math.sin(e*.1)*300,.006),i.lead===1&&a%4===0&&this._note(this._midi(m+12),t+n*.5,n*2.4,"sine",.018,this.musicGain,0,.02)}s===3&&a===14&&i.lead===1&&this._note(this._midi(i.root+24),t,n*7,"sine",.03,this.musicGain,0,.03)}beep(e=660,t=.08,n="sine",i=.15,s=0){if(!this.started)return;const a=this.ctx.currentTime,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(e,a),s&&o.frequency.exponentialRampToValueAtTime(s,a+t),l.gain.setValueAtTime(i,a),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(this.sfxGain),o.start(a),o.stop(a+t+.02)}ui(){this.beep(540,.06,"sine",.11,760)}enterCar(){this.beep(190,.12,"sawtooth",.1,110),this._noise(this.ctx.currentTime,.12,.12,0)}carjack(){if(!this.started)return;const e=this.ctx.currentTime;this._noise(e,.2,.22,450),this.beep(150,.25,"sawtooth",.14,70),setTimeout(()=>this.beep(880,.08,"square",.08,1180),90)}horn(){if(!this.started)return;const e=this.ctx.currentTime;this._note(360,e,.32,"square",.16,this.sfxGain,1300),this._note(452,e,.32,"square",.1,this.sfxGain,1300)}shoot(){if(!this.started)return;const e=this.ctx.currentTime;this._noise(e,.11,.44,700),this.beep(170,.1,"sawtooth",.24,48)}punch(){this.started&&(this._noise(this.ctx.currentTime,.09,.25,260),this.beep(100,.08,"sine",.2,50))}crash(e=1){if(!this.started)return;const t=this.ctx.currentTime;this._noise(t,.24,Math.min(.5,.2+e*.2),300),this.beep(85,.2,"sawtooth",Math.min(.28,.1+e*.1),40)}hurt(){this.started&&this.beep(180,.16,"sawtooth",.2,80)}cash(){if(!this.started)return;const e=this.ctx.currentTime;[880,1175,1480].forEach((t,n)=>this._note(t,e+n*.07,.16,"sine",.12,this.sfxGain,0,.005))}success(){if(!this.started)return;const e=this.ctx.currentTime;[392,523.25,659.25,783.99].forEach((t,n)=>this._note(t,e+n*.11,n===3?.7:.24,"triangle",.16,this.sfxGain,2200,.01))}fail(){if(!this.started)return;const e=this.ctx.currentTime;[311,277,233,185].forEach((t,n)=>this._note(t,e+n*.14,.3,"sawtooth",.1,this.sfxGain,900,.01))}bankAlarm(){if(!this.started)return;const e=this.ctx.currentTime;for(let t=0;t<6;t++)this._note(t%2?560:760,e+t*.17,.16,"square",.07,this.sfxGain,1800,.005),this._note(t%2?280:380,e+t*.17,.16,"sawtooth",.035,this.sfxGain,900,.005)}vaultOpen(){if(!this.started)return;const e=this.ctx.currentTime;this._noise(e,.5,.34,180),this._noise(e+.35,.7,.3,110),this.beep(70,.45,"sawtooth",.22,42)}phone(){if(!this.started)return;const e=this.ctx.currentTime;for(let t=0;t<2;t++)this._note(880,e+t*.4,.12,"sine",.12,this.sfxGain),this._note(1100,e+.15+t*.4,.12,"sine",.1,this.sfxGain)}whoosh(){if(!this.started)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuf;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(400,e),n.frequency.exponentialRampToValueAtTime(2200,e+.35);const i=this.ctx.createGain();i.gain.setValueAtTime(.16,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.4),t.connect(n),n.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.42)}}const ta={sedan:{name:"BISCAYNE 4D",w:1.86,l:4.42,h:1.34,maxSpeed:32,accel:13.5,brake:27,steer:1.95,reverse:9},coupe:{name:"MARLIN GT",w:1.94,l:4.46,h:1.16,maxSpeed:39,accel:17.5,brake:30,steer:2.05,reverse:10},taxi:{name:"CHECKER CAB",w:1.88,l:4.48,h:1.42,maxSpeed:34,accel:14.5,brake:28,steer:1.95,reverse:9},van:{name:"HARBOR VAN",w:2.1,l:5.15,h:2.02,maxSpeed:26,accel:10.5,brake:23,steer:1.6,reverse:8},police:{name:"NHPD CRUISER",w:1.94,l:4.65,h:1.46,maxSpeed:38,accel:18,brake:32,steer:2.08,reverse:10},muscle:{name:"COPPERHEAD V8",w:2,l:4.74,h:1.24,maxSpeed:42,accel:19.5,brake:31,steer:1.9,reverse:10},sport:{name:"STINGRAY R",w:2.02,l:4.52,h:1.07,maxSpeed:44,accel:20.5,brake:33,steer:2.12,reverse:10}},pl={sedan:[2860714,15785921,13193060,3955359,9204425,15115869,15855848,3752530,15499174],coupe:[15095154,3920326,16044664,5330377,15921381,2633027,15634266],taxi:[16039224],van:[15196630,6928324,13925987,5073285,15389338],police:[15921644],muscle:[12465735,1975349,15566651,3494573,15787204],sport:[15747962,2806991,16239189,7361759,15986405,1909814]},z0=new Be({color:592664,transparent:!0,opacity:.42,depthWrite:!1}),U0=new te({color:16777215,vertexColors:!0,roughness:.3,metalness:.45}),N0=new te({color:16777215,vertexColors:!0,roughness:.34,metalness:.5}),F0=new Be({color:16777215,vertexColors:!0,toneMapped:!1}),O0=new te({color:16777215,vertexColors:!0,roughness:.58,metalness:.4}),k0=new Z(.4,.16,.26),Ga=new Map,B0=new un(1,18);function $s(r,e){const t=new Ye(e),n=r.attributes.position.count,i=new Float32Array(n*3);for(let s=0;s<n;s++)i[s*3]=t.r,i[s*3+1]=t.g,i[s*3+2]=t.b;return r.setAttribute("color",new Dt(i,3)),r}function Ut(r,e,t,n,i,s,a,o){const l=new Z(t,n,i);l.translate(s,a,o),$s(l,e),r.push(l)}function H0(r,e){const t=`${r}|${e}`;if(Ga.has(t))return Ga.get(t);const n=ta[r],i=[],s=[],a=[],o=[],l=Math.max(.34,n.h-.86),c=n.l*(r==="van"?.64:r==="sport"?.46:.47),h=new Z(n.w*.82,l,c,1,1,1),d=h.attributes.position;for(let y=0;y<d.count;y++)d.getY(y)>0&&(d.setX(y,d.getX(y)*(r==="van"?.94:.76)),d.setZ(y,d.getZ(y)*(r==="van"?.9:.66)+c*(r==="van"?.02:.04)));if(h.computeVertexNormals(),h.translate(0,.86+l/2,-n.l*(r==="van"?.13:.045)),$s(h,1518402),s.push(h),Ut(i,e,n.w,.5,n.l*.97,0,.63,0),Ut(i,e,n.w*(r==="van"?.9:.62),.07,c*(r==="van"?.86:.68),0,.86+l+.035,-n.l*.045+c*.04),Ut(s,1711404,n.w*.92,.12,n.l*.8,0,.39,0),Ut(s,11778759,n.w*.95,.18,.2,0,.47,n.l*.485),Ut(s,11778759,n.w*.95,.18,.2,0,.47,-n.l*.485),Ut(s,1119522,n.w*.32,.18,.07,0,.69,n.l*.49),r==="police"){Ut(s,1843763,n.w*.9,.11,n.l*.534,0,.67,0);for(const y of[-1,1])Ut(i,15987176,.04,.32,1.45,y*(n.w/2+.015),.67,.1);Ut(s,1843763,.94,.07,.3,0,.86+l+.1,-n.l*.04)}if(r==="taxi"){for(const y of[-1,1])for(let _=0;_<6;_++)Ut(i,_%2?1776939:16052713,.025,.2,.3,y*(n.w/2+.018),.68,-1+_*.4);Ut(a,16768888,.62,.2,.26,0,.86+l+.17,-n.l*.02)}(r==="sport"||r==="muscle"||r==="coupe")&&(Ut(i,r==="sport"?2369598:16773340,n.w*.235,.028,n.l*.92,0,.892,0),Ut(s,1776939,n.w*.88,.07,.34,0,1.018,-n.l*.43));for(const y of[-1,1])Ut(a,16773829,n.w*.29,.13,.07,y*n.w*.31,.72,n.l*.488),Ut(a,16725336,n.w*.29,.13,.07,y*n.w*.31,.74,-n.l*.489);const u=new Xe(.36,.36,.26,12);u.rotateZ(Math.PI/2),$s(u,1119005);const f=new Xe(.2,.2,.27,10);f.rotateZ(Math.PI/2),$s(f,11121862);const m=Vt([u,f],!1),x=n.l*.302,g=n.w/2-.07;for(const[y,_]of[[-1,1],[1,1],[-1,-1],[1,-1]]){const v=m.clone();v.translate(y*g,.37,_*x),o.push(v)}const p={paint:Vt(i,!1),dark:Vt(s,!1),lights:Vt(a,!1),wheels:Vt(o,!1),cabinH:l};return Ga.set(t,p),p}function ml(r,e,t=!1){const n=ta[r],i=H0(r,e),s=new ft,a=new ft;s.add(a),a.add(new z(i.paint,U0)),a.add(new z(i.dark,N0)),a.add(new z(i.lights,F0)),a.add(new z(i.wheels,O0));const o=new z(B0,z0);o.rotation.x=-Math.PI/2,o.position.y=.025,o.scale.set(n.w*.68,n.l*.58,1),s.add(o);let l=null;if(r==="police"){l=[new Be({color:16721997,toneMapped:!1}),new Be({color:2985215,toneMapped:!1})];for(let c=0;c<2;c++){const h=new z(k0,l[c]);h.position.set((c===0?-1:1)*.27,.86+i.cabinH+.17,-n.l*.04),a.add(h)}}return{group:s,body:a,wheels:[],steer:[],tailMat:null,sirenMats:l,type:r,color:e}}class G0{constructor(e){this.game=e,this.scene=e.scene,this.city=e.city,this.vehicles=[],this.traffic=[],this.police=[],this.parked=[],this.current=null,this.targetTraffic=28,this.rnd=rs(12648430),this.nextId=1,this._lastCrashSound=0,this.hornCooldown=0,this.startArea={x:-440,z:240},this.policePool=[],this._poolTick=0}init(){this.spawn({type:"muscle",color:12729166,x:-451,z:220.5,heading:Math.PI/2,ai:"parked",driver:!1}),this.spawn({type:"sport",color:2806991,x:614,z:362,heading:Math.PI*.5,ai:"parked",driver:!1}),this.spawn({type:"coupe",color:16044664,x:211,z:-60,heading:2.2,ai:"parked",driver:!1}),this.spawn({type:"van",color:6928324,x:226,z:388,heading:-Math.PI*.5,ai:"parked",driver:!1}),this.spawnParked(26),this.fillTraffic(34,20,170,!0),this._buildPolicePool(4)}_makeVehicle(e,t,n,i){const s=ta[e];return{id:this.nextId++,type:e,cfg:s,color:t,mesh:n.group,body:n.body,wheels:n.wheels,steerGroups:n.steer,tailMat:n.tailMat,sirenMats:n.sirenMats,pos:new D(i.x||0,.03,i.z||0),heading:i.heading||0,vel:new D,speed:0,ai:i.ai||"parked",driver:!!i.driver,edge:i.edge||null,dir:i.dir||1,along:i.along||0,turn:null,speedTarget:i.speedTarget||0,baseSpeed:0,wheelSpin:0,steerVis:0,steerInput:0,throttleInput:0,brakeInput:0,accelVisual:0,hp:i.hp||100,lastHit:0,siren:!!i.siren,sirenPhase:0,stuck:0,isPolice:e==="police",parked:i.ai==="parked",color:t,hornTimer:2+this.rnd()*6,driverSpawned:!1,goal:null,knockTime:0,swapCooldown:0,name:s.name,lightsOn:!0,waterGuard:0,wrecked:!1,deployed:!1}}_buildOnePolice(){const e=ml("police",15921644,!0);e.group.visible=!1,this.scene.add(e.group);const t=this._makeVehicle("police",15921644,e,{ai:"pool"});return t.mesh.visible=!1,t}_buildPolicePool(e){for(;this.policePool.length<e;)this.policePool.push(this._buildOnePolice())}spawn(e){const t=e.type||"sedan";ta[t];const n=e.color!==void 0?e.color:pl[t][Math.floor(this.rnd()*pl[t].length)],i=ml(t,n,t==="police");this.scene.add(i.group);const s=this._makeVehicle(t,n,i,e);if(s.edge){const a=this.city.lanePoint(s.edge,s.dir,s.along);s.pos.set(a.x,.03,a.z),s.heading=Math.atan2(a.dx,a.dz)}return this._syncMesh(s,0),this.vehicles.push(s),s.ai==="traffic"&&(this.traffic.push(s),s.baseSpeed=9.5+this.rnd()*5.2,s.speedTarget=s.baseSpeed,s.speed=s.baseSpeed*.7),s.ai==="parked"&&this.parked.push(s),s.ai==="police"&&(this.police.push(s),s.siren=!0),s}remove(e){this.scene.remove(e.mesh);const t=this.vehicles.indexOf(e);t>=0&&this.vehicles.splice(t,1);for(const n of[this.traffic,this.parked,this.police]){const i=n.indexOf(e);i>=0&&n.splice(i,1)}}spawnParked(e){const n=this.city.edges.filter(s=>!s.bridge).slice().sort(()=>this.rnd()-.5);let i=0;for(const s of n){if(i>=e)break;const a=(s.x1+s.x2)/2,o=(s.z1+s.z2)/2;if(Math.hypot(a+458,o-263)<45||Math.hypot(a-578,o-350)<38)continue;const l=.2+this.rnd()*.6,c=this.rnd()<.5?1:-1,h=s.length*l,d=c*$e.PARK_OFFSET,u=s.x1+s.dx*h-s.dz*d,f=s.z1+s.dz*h+s.dx*d;if(h<14||s.length-h<14)continue;let m=!1;for(const p of this.vehicles)if(Math.hypot(p.pos.x-u,p.pos.z-f)<7){m=!0;break}if(m)continue;const x=this.rnd()<.1?"taxi":this.rnd()<.12?"van":this.rnd()<.4?"coupe":"sedan",g=Math.atan2(s.dx*(c>0?1:-1),s.dz*(c>0?1:-1));this.spawn({type:x,x:u,z:f,heading:g,ai:"parked",driver:!1}),i++}}fillTraffic(e=this.targetTraffic,t=75,n=190,i=!1){let s=0;for(;this.traffic.length<e&&s++<220;)this._spawnTrafficOne(t,n,i)}_spawnTrafficOne(e,t,n){const i=this.game.getTrafficFocus(),s=this.city.edges[Math.floor(this.rnd()*this.city.edges.length)];if(!s)return!1;const a=this.rnd()<.5?1:-1,o=s.length*(.12+this.rnd()*.76),l=this.city.lanePoint(s,a,o),c=Math.hypot(l.x-i.x,l.z-i.z);if(c<e||c>t)return!1;for(const f of this.vehicles)if(Math.hypot(f.pos.x-l.x,f.pos.z-l.z)<9)return!1;const h=this.rnd(),d=h<.1?"taxi":h<.2?"van":h<.42?"coupe":h<.5?"muscle":"sedan",u=this.spawn({type:d,x:l.x,z:l.z,edge:s,dir:a,along:o,ai:"traffic",driver:!0});return u.baseSpeed=(d==="van"?8.2:10.5)+this.rnd()*4.2,u.speedTarget=u.baseSpeed,u.speed=u.baseSpeed*(n?.75:.9),u.goal=null,!0}nearestEnterable(e,t,n=3.1){let i=null,s=n*n;for(const a of this.vehicles){if(a===this.current||a.ai==="police"&&!1)continue;const o=e-a.pos.x,l=t-a.pos.z,c=Math.sin(a.heading),h=Math.cos(a.heading),d=o*c+l*h,u=o*h-l*c,f=Math.max(-a.cfg.l*.36,Math.min(a.cfg.l*.36,d)),m=(d-f)*(d-f)+u*u;m<s&&(s=m,i=a)}return i}tryEnter(e){if(!e)return{entered:!1};this.current&&this.releaseCurrent();const t=e.ai==="traffic"||e.ai==="police"||e.driver&&e.ai!=="parked"&&e.ai!=="wreck",n=e.ai==="traffic"||e.ai==="police";for(const i of[this.traffic,this.parked,this.police]){const s=i.indexOf(e);s>=0&&i.splice(s,1)}return e.turn&&(e.turn=null),e.ai="player",e.driver=!0,e.parked=!1,e.hp=Math.max(e.hp,60),this.current=e,{entered:!0,carjack:n,occupied:t}}releaseCurrent(){const e=this.current;return e?(e.ai="parked",e.driver=!1,e.vel.set(0,0,0),e.speed=0,e.throttleInput=0,e.steerInput=0,e.steerVis=0,e.siren=!1,e.parked=!0,e.edge=null,e.turn=null,this.parked.includes(e)||this.parked.push(e),this.current=null,e):null}releasePolice(){for(const e of this.police.slice()){e.ai="traffic",e.isPolice=!1,e.siren=!1,e.driver=!0,e.turn=null;const t=this.city.nearestEdgePoint(e.pos.x,e.pos.z);e.edge=t.edge,e.along=t.t*t.edge.length,e.dir=Math.cos(e.heading-Math.atan2(t.dx,t.dz))>0?1:-1;const n=e.edge,i=this.city.lanePoint(n,1,e.along),s=this.city.lanePoint(n,-1,e.along);e.dir=Math.hypot(e.pos.x-i.x,e.pos.z-i.z)<Math.hypot(e.pos.x-s.x,e.pos.z-s.z)?1:-1,e.pos.set(...(()=>{const a=this.city.lanePoint(e.edge,e.dir,e.along);return[a.x,.03,a.z]})()),e.baseSpeed=10.5,e.speedTarget=e.baseSpeed,e.speed=8,e.stuck=0,this.traffic.push(e)}this.police.length=0}spawnPolice(e){const t=this.game.getPlayerPos(),n=Math.min(4,Math.max(1,e===1?1:e===2||e===3?2:e===4?3:4));for(;this.police.length<n;){let i=!1;for(let s=0;s<110&&!i;s++){const a=this.city.edges[Math.floor(this.rnd()*this.city.edges.length)],o=this.rnd()<.5?1:-1,l=a.length*(.15+this.rnd()*.7),c=this.city.lanePoint(a,o,l),h=Math.hypot(c.x-t.x,c.z-t.z),d=s<55?80:42,u=s<55?178:290;if(h<d||h>u||this.vehicles.some(m=>Math.hypot(m.pos.x-c.x,m.pos.z-c.z)<7))continue;let f=this.policePool.pop();f?(f.ai="police",f.driver=!0,f.siren=!0,f.isPolice=!0,f.edge=a,f.dir=o,f.along=l,f.pos.set(c.x,.03,c.z),f.heading=Math.atan2(c.dx,c.dz),f.vel.set(0,0,0),f.speed=11,f.speedTarget=26,f.stuck=0,f.deployed=!1,f.hp=100,f.turn=null,f.waterGuard=0,f.wrecked=!1,f.brakeInput=0,f.throttleInput=0,f.steerInput=0,f.steerVis=0,f.knockTime=0,f.body.visible=!0,f.mesh.visible=!0,this._syncMesh(f,0),this.vehicles.push(f),this.police.push(f)):(f=this.spawn({type:"police",color:15921644,x:c.x,z:c.z,edge:a,dir:o,along:l,ai:"police",driver:!0,siren:!0}),f.heading=Math.atan2(c.dx,c.dz),f.speed=11,f.speedTarget=26,f.stuck=0),i=!0}if(!i)break}}drive(e,t,n){const i=e.cfg,s=n.throttle||0,a=n.brake||0,o=n.steer||0,l=!!n.handbrake;let c=Math.sin(e.heading),h=Math.cos(e.heading),d=-h,u=c,f=e.vel.x*c+e.vel.z*h,m=e.vel.x*d+e.vel.z*u;if(s>0){const _=f<i.maxSpeed?1-Math.max(0,f/i.maxSpeed)*.62:0;f+=s*i.accel*_*t}if(a>0&&(f>.7?f-=a*i.brake*t:f>-i.reverse&&(f-=a*i.accel*.72*t)),l){const _=15*t;f-=Math.sign(f)*Math.min(Math.abs(f),_)}const x=s>0?.22:.82;f*=Math.exp(-x*t),s===0&&a===0&&Math.abs(f)<.18&&(f=0),f=Math.max(-i.reverse,Math.min(i.maxSpeed,f));const g=Math.min(1,Math.abs(f)/5.5),p=i.steer*(1-.42*Math.min(1,Math.abs(f)/i.maxSpeed));Math.abs(f)>.15&&(e.heading+=o*p*g*Math.sign(f)*t*(l?1.28:1)),m*=Math.exp(-(l?1.45:8.8)*t),c=Math.sin(e.heading),h=Math.cos(e.heading),d=-h,u=c,e.vel.x=c*f+d*m,e.vel.z=h*f+u*m,e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,e.speed=f,e.steerInput=o,e.throttleInput=s,e.brakeInput=a,e.accelVisual=s*i.accel*.012,e.wheelSpin+=f/.36*t,e.steerVis=Lt(e.steerVis,o*.42,1-Math.exp(-10*t))}collideVehicle(e,t,n=!1){let i=0;const s=Math.sin(e.heading),a=Math.cos(e.heading);for(const o of[1.15,-1.15]){const l={x:e.pos.x+s*o,z:e.pos.z+a*o},c=l.x,h=l.z;if(li(this.city.colliders,l,.96)){const u=l.x-c,f=l.z-h;e.pos.x+=u,e.pos.z+=f;const m=Math.hypot(u,f);if(m>1e-4){const x=u/m,g=f/m,p=e.vel.x*x+e.vel.z*g;p<0&&(e.vel.x-=x*p*1.18,e.vel.z-=g*p*1.18,i=Math.max(i,-p),e.vel.x*=.93,e.vel.z*=.93)}}}if(i>2.2){e.hp-=Math.floor(i*.8);const o=performance.now();o-this._lastCrashSound>280&&(this._lastCrashSound=o,this.game.audio.crash(Math.min(2,i/8))),n&&this.game.onPlayerCarCrash(e,i)}return e.speed=e.vel.x*s+e.vel.z*a,i}aiDrive(e,t,n,i={}){const s=n.x-e.pos.x,a=n.z-e.pos.z,o=Math.hypot(s,a);let c=(Math.atan2(s,a)-e.heading+Math.PI)%(Math.PI*2)-Math.PI;c<-Math.PI&&(c+=Math.PI*2);const h=i.maxSpeed||29,d={throttle:0,brake:0,steer:Math.max(-1,Math.min(1,c*1.85)),handbrake:!1};if(o>10?(Math.abs(c)<1.1?d.throttle=1:d.throttle=.45,Math.abs(c)>1.9&&(d.throttle=.2)):o>5&&(d.throttle=.32),Math.abs(c)>2.25&&(d.throttle=0,d.brake=1,d.steer=c>0?1:-1),e.speed>h&&(d.throttle=0),this.drive(e,t,d),this.collideVehicle(e,t,!1),Math.abs(e.speed)<1.3&&d.throttle>.3?e.stuck+=t:e.stuck=Math.max(0,e.stuck-t*.6),e.stuck>2.2&&e.stuck>4.2){const u=this.city.nearestEdgePoint(this.game.getPlayerPos().x+(Math.random()-.5)*90,this.game.getPlayerPos().z+(Math.random()-.5)*90);if(u&&Math.hypot(u.x-this.game.getPlayerPos().x,u.z-this.game.getPlayerPos().z)>35){const f=this.city.lanePoint(u.edge,1,u.t*u.edge.length);e.pos.set(f.x,.03,f.z),e.heading=Math.atan2(f.dx,f.dz),e.vel.set(0,0,0),e.stuck=0}}}_chooseNext(e){const t=e.edge,n=e.dir>0?t.b:t.a,i=this.city.nodeOf(n),s=t.dx*e.dir,a=t.dz*e.dir,o=[];for(const m of this.city.adj.get(n)){const x=m.a===n?1:-1,g=m.dx*x,p=m.dz*x,y=g*s+p*a;if(y<-.85)continue;let _=y>.7?3.2:1.35;m.bridge&&(_*=.82),o.push({e2:m,dir2:x,dot:y,weight:_,dx:g,dz:p})}if(!o.length)return null;const l=o.reduce((m,x)=>m+x.weight,0);let c=this.rnd()*l,h=o[0];for(const m of o)if(c-=m.weight,c<=0){h=m;break}const d={x:e.pos.x,z:e.pos.z},u={x:i.x,z:i.z},f=this.city.lanePoint(h.e2,h.dir2,0);return{edge:h.e2,dir:h.dir2,p0:d,p1:u,p2:f,t:0,dur:.85+(h.dot<.7?.35:0)+Math.min(.4,t.length/95)}}_updateTraffic(e,t){if(!e.edge)return;let n=e.baseSpeed;const i=Math.sin(e.heading),s=Math.cos(e.heading);e.turn&&(n=Math.min(n,5.4));const a=(d,u,f)=>{const m=d-e.pos.x,x=u-e.pos.z,g=m*i+x*s,p=Math.abs(m*s-x*i);g>.5&&g<15&&p<f&&(n=Math.min(n,Math.max(0,(g-4)*1.55)),g<5.5&&(e.hornTimer-=t))};for(const d of this.vehicles){if(d===e)continue;Math.hypot(d.pos.x-e.pos.x,d.pos.z-e.pos.z)<18&&a(d.pos.x,d.pos.z,2.25+(d.cfg.w-1.9)*.5)}const o=this.game.peds;if(o&&o.peds)for(const d of o.peds){if(!d.active)continue;Math.hypot(d.x-e.pos.x,d.z-e.pos.z)<10&&a(d.x,d.z,1.7)}const l=this.game.getPlayerPos();l&&!this.current&&Math.hypot(l.x-e.pos.x,l.z-e.pos.z)<13&&a(l.x,l.z,1.55),e.speedTarget=n;const c=e.speed<n?e.type==="van"?4.5:6.5:17;if(e.speed+=Math.max(-c*t,Math.min(c*t,n-e.speed)),e.speed<0&&(e.speed=0),e.hornTimer<0?(e.hornTimer=3+this.rnd()*6,e.speed<1&&this.hornCooldown<=0&&Math.hypot(e.pos.x-l.x,e.pos.z-l.z)<17&&(this.game.audio.horn(),this.hornCooldown=2.2)):e.hornTimer-=t,e.turn){const d=e.turn;d.t+=Math.max(.22,e.speed)*t/Math.max(5,Math.hypot(d.p2.x-d.p0.x,d.p2.z-d.p0.z)*1.25);const u=Math.min(1,d.t),f=1-u,m=f*f*d.p0.x+2*f*u*d.p1.x+u*u*d.p2.x,x=f*f*d.p0.z+2*f*u*d.p1.z+u*u*d.p2.z,g=2*f*(d.p1.x-d.p0.x)+2*u*(d.p2.x-d.p1.x),p=2*f*(d.p1.z-d.p0.z)+2*u*(d.p2.z-d.p1.z);e.pos.set(m,.03,x),Math.abs(g)+Math.abs(p)>.001&&(e.heading=Lt(e.heading,Math.atan2(g,p),1-Math.exp(-11*t))),e.wheelSpin+=e.speed/.36*t,d.t>=1&&(e.edge=d.edge,e.dir=d.dir,e.along=0,e.turn=null),e.steerVis=Lt(e.steerVis,0,1-Math.exp(-5*t));return}if(e.along+=e.speed*t,e.along>=e.edge.length-.05){e.along=e.edge.length;const d=this.city.lanePoint(e.edge,e.dir,e.along);e.pos.set(d.x,.03,d.z);const u=this._chooseNext(e);u?(u.p0={x:e.pos.x,z:e.pos.z},e.turn=u):(e.dir*=-1,e.along=0);return}const h=this.city.lanePoint(e.edge,e.dir,e.along);e.pos.set(h.x,.03,h.z),e.heading=Lt(e.heading,Math.atan2(h.dx,h.dz),1-Math.exp(-10*t)),e.wheelSpin+=e.speed/.36*t,e.steerVis=Lt(e.steerVis,e.turn?.25:0,1-Math.exp(-4*t))}_syncMesh(e,t){e.mesh.position.copy(e.pos),e.mesh.rotation.y=e.heading;const n=-e.steerInput*Math.min(1,Math.abs(e.speed)/26)*.055,i=-e.accelVisual*.08+(e.brakeInput||0)*Math.min(1,Math.abs(e.speed)/25)*.045;e.body.rotation.z=Lt(e.body.rotation.z,n,1-Math.exp(-7*(t||.016))),e.body.rotation.x=Lt(e.body.rotation.x,i,1-Math.exp(-7*(t||.016))),e.body.position.y=Math.sin(performance.now()*.012+e.id)*.006*Math.min(1,Math.abs(e.speed)/12);for(const s of e.wheels)s.rotation.x=e.wheelSpin;for(const s of e.steerGroups)s.rotation.y=e.steerVis;if(e.tailMat&&e.tailMat.color.setHex(e.brakeInput>0?16747131:13971277),e.sirenMats)if(e.siren){const s=Math.floor(performance.now()*.006+e.id)%2;e.sirenMats[0].color.setHex(s===0?16721997:3869209),e.sirenMats[1].color.setHex(s===1?2985215:662331)}else e.sirenMats[0].color.setHex(3869209),e.sirenMats[1].color.setHex(662331)}update(e,t,n,i){this.hornCooldown=Math.max(0,this.hornCooldown-e);const s=this.game.getTrafficFocus();if(this.current){const a=this.current,o=i?n:null;o&&this.drive(a,e,o),this.collideVehicle(a,e,!0),this._vehicleContacts(a,e,!0),Cn(a.pos.x,a.pos.z)||this.game.onVehicleWater(a),this.speedKmh=Math.abs(a.speed)*3.6,this._syncMesh(a,e)}else this.speedKmh=0;for(const a of this.traffic.slice()){if(a.ai!=="traffic")continue;if(a.swapCooldown>0&&(a.swapCooldown-=e),this._updateTraffic(a,e),Math.hypot(a.pos.x-s.x,a.pos.z-s.z)>255){this.remove(a);continue}}for(const a of this.vehicles.slice())a.ai==="knocked"&&(a.knockTime-=e,this.drive(a,e,{throttle:0,brake:a.knockTime<.5?.6:0,steer:0,handbrake:!1}),this.collideVehicle(a,e,!1),(a.knockTime<=0||Math.hypot(a.vel.x,a.vel.z)<.5)&&(a.ai="wreck",a.vel.set(0,0,0),a.knockTime=0)),(a.ai==="wreck"||a.ai==="parked")&&(a.steerInput=0,a.steerVis=0,a.brakeInput=0,a.throttleInput=0);this.game.getPlayerPos();for(const a of this.police.slice()){if(a.ai!=="police")continue;const o=this.game.getPoliceTargetFor(a);this.aiDrive(a,e,o,{maxSpeed:25+Math.min(7,this.game.wantedLevel*1.4)}),this._vehicleContacts(a,e,!1)}for(const a of this.vehicles)a!==this.current&&(a.brakeInput===void 0&&(a.brakeInput=0),a.ai!=="police"&&a.ai!=="player"&&a.ai!=="rival"&&(a.accelVisual*=Math.exp(-4*e)),this._syncMesh(a,e),!Cn(a.pos.x,a.pos.z)&&a.ai!=="parked"&&this._recoverVehicle(a));this.traffic.length<this.targetTraffic&&this.fillTraffic(Math.min(this.targetTraffic,this.traffic.length+2),85,195),this.current&&this._playerVsStaticVehicles(this.current,e),this._poolTick++,this.policePool.length<4&&this._poolTick%24===0&&this.policePool.push(this._buildOnePolice())}_recoverVehicle(e){const t=this.city.nearestEdgePoint(e.pos.x,e.pos.z),n=t.edge,i=this.city.lanePoint(n,1,t.t*n.length),s=this.city.lanePoint(n,-1,t.t*n.length),a=Math.hypot(e.pos.x-i.x,e.pos.z-i.z)<Math.hypot(e.pos.x-s.x,e.pos.z-s.z)?1:-1,o=this.city.lanePoint(n,a,t.t*n.length);e.pos.set(o.x,.03,o.z),e.heading=Math.atan2(o.dx,o.dz),e.vel.set(0,0,0),e.speed=0,e.steerVis=0,e.ai==="police"?(e.speed=6,e.stuck=0):e.ai==="traffic"?(e.edge=n,e.dir=a,e.along=t.t*n.length,e.turn=null):e.ai==="player"&&(e.pos.set(t.x,.03,t.z),this.game.onVehicleWater(e,!0))}_vehicleContacts(e,t,n){const i=Math.sin(e.heading),s=Math.cos(e.heading);for(const a of this.vehicles){if(a===e)continue;const o=a.pos.x-e.pos.x,l=a.pos.z-e.pos.z,c=Math.hypot(o,l),h=1.75+(e.cfg.l+a.cfg.l)*.105+(a.type==="van"?.35:0);if(c>h||c<.001)continue;const d=Math.sin(a.heading),u=Math.cos(a.heading),f=Math.abs(o*i+l*s),m=Math.abs(o*s-l*i),x=Math.abs(o*d+l*u),g=Math.abs(o*u-l*d);if(!(f<(e.cfg.l+a.cfg.l)*.47&&m<2||x<(e.cfg.l+a.cfg.l)*.47&&g<2)&&c>2.4)continue;const y=o/c,_=l/c,v=(e.vel.x-(a.ai==="parked"||a.ai==="wreck"?0:a.vel.x))*y+(e.vel.z-(a.ai==="parked"||a.ai==="wreck"?0:a.vel.z))*_;if(v<=.3)continue;const w=Math.min(1.8,(h-c)*.5+.03);if(a.ai==="parked"||a.ai==="wreck"?(e.pos.x-=y*Math.min(2.2,(h-c)*.9+.04),e.pos.z-=_*Math.min(2.2,(h-c)*.9+.04)):(e.pos.x-=y*w,e.pos.z-=_*w,a.pos.x+=y*w,a.pos.z+=_*w),a.ai==="traffic"){a.ai="knocked",a.knockTime=2.3,a.turn&&(a.turn=null);const T=this.traffic.indexOf(a);T>=0&&this.traffic.splice(T,1),a.vel.set(-y*gl(v)-_*(Math.random()-.5)*3,0,-_*gl(v)+y*(Math.random()-.5)*3),(n||a.driver)&&(a.driver=!1,this.game.peds.spawnCarJackVictim(a)),n&&this.game.onPlayerHitVehicle(a,v)}else if(a.ai!=="parked"&&a.ai!=="wreck"){const A=a.vel.x,C=a.vel.z;a.vel.x=A*.5+y*v*.55*.45,a.vel.z=C*.5+_*v*.55*.45}if(e.vel.x-=y*v*.72,e.vel.z-=_*v*.72,n&&v>3){e.hp-=v*.55;const T=performance.now();T-this._lastCrashSound>260&&(this._lastCrashSound=T,this.game.audio.crash(Math.min(2,v/8))),this.game.onPlayerCarCrash(e,v)}}}_playerVsStaticVehicles(e,t){for(const n of this.vehicles){if(n===e||!(n.ai==="parked"||n.ai==="wreck"))continue;const i=e.pos.x-n.pos.x,s=e.pos.z-n.pos.z;if(Math.abs(i)>6||Math.abs(s)>6)continue;const a=Math.hypot(i,s);if(a>3.3||a<.001)continue;const o=Math.sin(n.heading),l=Math.cos(n.heading),c=i*o+s*l,h=i*l-s*o,d=(e.cfg.l+n.cfg.l)*.48,u=2.05;if(Math.abs(c)<d&&Math.abs(h)<u){const f=d-Math.abs(c),m=u-Math.abs(h);if(m<f){const x=Math.sign(h)||1;e.pos.x+=x*l*m,e.pos.z-=x*o*m;const g=e.vel.x*(x*l)+e.vel.z*(-x*o);g<0&&(e.vel.x-=x*l*g*1.15,e.vel.z+=x*o*g*1.15)}else{const x=Math.sign(c)||1;e.pos.x+=x*o*f,e.pos.z+=x*l*f;const g=e.vel.x*(x*o)+e.vel.z*(x*l);g<0&&(e.vel.x-=x*o*g*1.15,e.vel.z-=x*l*g*1.15)}}}}repairPlayerCar(){this.current&&(this.current.hp=100,this.current.vel.set(0,0,0),this.current.speed=0)}getPlayerSpeed(){return this.current?Math.abs(this.current.speed):0}}function gl(r,e,t){return Math.min(9,Math.max(2,r*.62))}const Ci=132,ti=9.15,Pi=[15845028,14527361,12814946,10315591,7555382,16176312,15120533],V0=[2103580,3876899,6571827,12884569,14202739,9064244,4930910,12105924,14902177,4278939],W0=[16739227,3590338,15982520,16043620,10386136,15896405,7518178,16052452,13323103,8312237,2304062,16752059,6122703,15522962,16550493],X0=[2702173,3491430,14075307,15327703,3879746,6058631,12946037,2895685,8228e3,15787738];function Gt(r,e=Math.random){return r[Math.floor(e()*r.length)]}function Y0(r){for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r}function q0(){const r=[],e=(s,a)=>{const o=new Ye(a),l=s.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)c[h*3]=o.r,c[h*3+1]=o.g,c[h*3+2]=o.b;s.setAttribute("color",new Dt(c,3)),r.push(s)};for(const s of[-1,1]){const a=new un(.03,8);a.scale(1.08,.76,1),a.translate(s*.055,.03,.164),e(a,16249063);const o=new un(.0145,6);o.scale(1,1.25,1),o.translate(s*.055,.03,.168),e(o,1906460);const l=new Z(.074,.014,.022);l.rotateZ(s*-.14),l.translate(s*.055,.074,.169),e(l,2760741)}const t=new Fi(.034,.075,4);t.rotateX(Math.PI/2),t.scale(.95,.85,1),t.translate(0,-.006,.157),e(t,12947315);const n=new Z(.068,.015,.02);n.translate(0,-.066,.163),e(n,10308947);const i=new Z(.046,.009,.018);return i.translate(0,-.078,.16),e(i,12019816),Vt(r,!1)}const xl=new it,Bs=new it,_l=new it,Ml=new Yn,Hs=new Yn,Li=new D,Ii=new D,Di=new an,$0=new Ye,is=new it().makeScale(0,0,0);class K0{constructor(e){this.game=e,this.scene=e.scene,this.city=e.city,this.rnd=rs(3203340678),this.peds=[],this.targetCiv=76,this.spawnTimer=0,this.tracers=[],this.losColliders=this.city.colliders.filter(t=>t.kind==="building"),this._makeInstances(),this._makeTracers()}_makeInstances(){const e=()=>new te({color:16777215,roughness:.8,metalness:.02}),t=(h,d=Ci,u=null)=>{const f=new cn(h,u||e(),d);f.instanceMatrix.setUsage(oo),f.frustumCulled=!1,f.matrixAutoUpdate=!1;for(let m=0;m<d;m++)f.setMatrixAt(m,is);return f.instanceMatrix.needsUpdate=!0,this.scene.add(f),f},n=new Wn(.215,.34,3,7),i=new St(.155,9,6),s=new St(.166,8,5,0,Math.PI*2,0,Math.PI*.42),a=new Wn(.073,.4,2,5);a.translate(0,-.27,0);const o=new Wn(.094,.5,2,5);o.translate(0,-.35,0),this.inst={torso:t(n),head:t(i),hair:t(s),armL:t(a),armR:t(a),legL:t(o),legR:t(o),faceFront:t(q0(),Ci,new te({color:16777215,vertexColors:!0,roughness:.62,metalness:.02}))};const l=new un(.34,10);l.rotateX(-Math.PI/2);const c=new cn(l,new Be({color:460821,transparent:!0,opacity:.3,depthWrite:!1}),Ci);c.instanceMatrix.setUsage(oo),c.frustumCulled=!1,c.matrixAutoUpdate=!1;for(let h=0;h<Ci;h++)c.setMatrixAt(h,is);c.instanceMatrix.needsUpdate=!0,this.scene.add(c),this.shadowMesh=c;for(let h=0;h<Ci;h++)this.peds.push({idx:h,active:!1,x:0,z:0,heading:0,speed:0,phase:this.rnd()*6.28,scale:1,build:1,colors:{skin:16777215,hair:1118481,shirt:16777215,pants:1118481},style:"civ",role:"civ",state:"walk",edge:null,dir:1,side:1,along:0,turn:null,idleTimer:0,fleeTimer:0,fleeAngle:0,threat:{x:0,z:0},fleeThreat:"player",hp:40,maxHp:40,timer:0,shootTimer:1+this.rnd(),deadTimer:0,downTilt:0,age:0,lifetime:0,hasGun:!1,title:"路人",runSpeed:4.2,walkSpeed:1.2,strafe:0,strafeTimer:0,lastCarHit:-10,contactCooldown:0,hitFlash:0,isMugger:!1,isEnemy:!1,bounty:0,reserved:!1})}_makeTracers(){const e=new Z(.035,.035,1);for(let t=0;t<18;t++){const n=new z(e,new Be({color:16770466,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));n.visible=!1,n.frustumCulled=!1,this.scene.add(n),this.tracers.push({mesh:n,life:0})}}tracer(e,t,n=16770466){const i=this.tracers.find(c=>c.life<=0)||this.tracers[0],s=new D(e.x,e.y??1.25,e.z),o=new D(t.x,t.y??1.15,t.z).clone().sub(s),l=o.length();l<.01||(i.mesh.position.copy(s).addScaledVector(o,.5),i.mesh.quaternion.setFromUnitVectors(new D(0,0,1),o.normalize()),i.mesh.scale.set(1,1,l),i.mesh.material.color.setHex(n),i.mesh.material.opacity=.9,i.mesh.visible=!0,i.life=.065)}_randomColors(e="civ"){const t=this.rnd;if(e==="cop")return{skin:Gt(Pi,t),hair:1845574,shirt:2308447,pants:1582141};if(e==="thug")return{skin:Gt(Pi,t),hair:Gt([1579037,2499113,8134447,3291244],t),shirt:Gt([1974832,3022899,2501437,4203828],t),pants:Gt([1513760,2367792,2435639],t)};if(e==="mugger")return{skin:Gt(Pi,t),hair:1513246,shirt:2434618,pants:1645607};if(e==="guard")return{skin:Gt(Pi,t),hair:Gt([1907489,3812139,8092549],t),shirt:1977156,pants:1383984};if(e==="teller")return{skin:Gt(Pi,t),hair:Gt([2957858,7492152,12951658],t),shirt:1938067,pants:2502989};const n=Gt(W0,t),i=Gt(X0,t);return{skin:Gt(Pi,t),hair:Gt(V0,t),shirt:n,pants:i}}_initPartColors(e){const t=e.colors,n=(i,s)=>{i.setColorAt(e.idx,$0.setHex(s))};n(this.inst.torso,t.shirt),n(this.inst.head,t.skin),n(this.inst.hair,t.hair),n(this.inst.armL,t.shirt),n(this.inst.armR,t.shirt),n(this.inst.legL,t.pants),n(this.inst.legR,t.pants);for(const i of Object.keys(this.inst)){const s=this.inst[i];s.instanceColor&&(s.instanceColor.needsUpdate=!0)}}_alloc(){for(const e of this.peds)if(!e.active)return e;return null}_hide(e){for(const t in this.inst)this.inst[t].setMatrixAt(e.idx,is);this.shadowMesh.setMatrixAt(e.idx,is);for(const t in this.inst)this.inst[t].instanceMatrix.needsUpdate=!0;this.shadowMesh.instanceMatrix.needsUpdate=!0}deactivate(e){e.active&&(e.active=!1,e.edge=null,e.turn=null,e.reserved=!1,e.isMugger=!1,this._hide(e))}spawnAt(e){const t=this._alloc();if(!t)return null;const n=this.rnd;return t.active=!0,t.age=0,t.title=e.title||"路人",t.style=e.style||"civ",t.role=e.role||t.style,t.colors=e.colors||this._randomColors(t.style),t.scale=e.scale||.92+n()*.13,t.build=.9+n()*.25,t.x=e.x,t.z=e.z,t.heading=e.heading??n()*Math.PI*2,t.speed=0,t.phase=n()*6.28,t.edge=e.edge||null,t.dir=e.dir||1,t.side=e.side||1,t.along=e.along||0,t.turn=null,t.state=e.state||"walk",t.idleTimer=e.idleTimer||0,t.fleeTimer=0,t.fleeAngle=t.heading,t.fleeThreat="player",t.threat={x:e.threatX??0,z:e.threatZ??0},t.hp=e.hp??(t.style==="thug"?58:t.style==="cop"?72:38),t.maxHp=t.hp,t.hasGun=e.hasGun??(t.style==="thug"||t.style==="cop"),t.isEnemy=t.style==="thug"||t.style==="cop",t.walkSpeed=e.walkSpeed||.95+n()*.52,t.runSpeed=e.runSpeed||3.8+n()*.65,t.timer=e.timer||0,t.shootTimer=.8+n()*1,t.deadTimer=0,t.downTilt=0,t.lifetime=e.lifetime||0,t.strafe=0,t.strafeTimer=0,t.lastCarHit=-10,t.isMugger=!!e.isMugger,t.bounty=e.bounty||0,t.reserved=!!e.reserved,t.dead=!1,t.killedByPlayer=!1,t.hitFlash=0,t.knockAngle=e.knockAngle||t.heading,t.speed=t.state==="walk"?t.walkSpeed:t.state==="flee"?t.runSpeed:0,this._initPartColors(t),t}spawnCivNear(e,t,n=18,i=98,s={}){for(let a=0;a<4;a++){const o=this.city.randomSidewalkPoint(e,t,n,i,this.rnd,g=>!g.bridge);if(!o)continue;const l=this.rnd()<.5?1:-1,c=o.side*l,h=l>0?o.t*o.edge.length:(1-o.t)*o.edge.length,d=o.x,u=o.z;let f=!1;for(const g of this.peds)if(g.active&&Math.hypot(g.x-d,g.z-u)<2.2){f=!0;break}if(f)continue;const m=!s.noIdle&&this.rnd()<.12,x=this.city.lanePoint(o.edge,l,h,c*ti);return this.spawnAt({x:x.x,z:x.z,edge:o.edge,dir:l,side:c,along:h,heading:Math.atan2(x.dx,x.dz),state:m?"idle":"walk",idleTimer:m?2+this.rnd()*5:0,...s})}return null}spawnCarJackVictim(e){const t=e.pos.x>this.game.getPlayerPos().x?1:-1;Math.cos(e.heading),-Math.sin(e.heading);const n=-Math.cos(e.heading),i=Math.sin(e.heading),s=e.pos.x+n*t*(e.cfg.w/2+.85),a=e.pos.z+i*t*(e.cfg.w/2+.85),o=this.spawnAt({x:s,z:a,heading:Math.atan2(-n*t,-i*t),state:"flee",style:"civ",role:"civ",lifetime:10,title:"被抢车主"});return o&&(o.fleeTimer=5.5+this.rnd()*2.5,o.fleeAngle=Math.atan2(s-e.pos.x,a-e.pos.z),o.speed=o.runSpeed,o.fleeThreat="player"),o}spawnEnemy(e,t,n={}){const i=n.style||"thug",s=this.spawnAt({x:e,z:t,state:"combat",style:i,role:i,hasGun:n.hasGun??!0,hp:n.hp??(i==="cop"?74:58),title:n.title||(i==="cop"?"巡警":"帮派打手"),bounty:n.bounty??0,...n});return s&&(li(this.city.colliders,s,.38),s.shootTimer=1+this.rnd()*.8,s.heading=Math.atan2((n.faceX??this.game.player.x)-s.x,(n.faceZ??this.game.player.z)-s.z)),s}spawnMugger(e,t,n={}){const i=this.spawnAt({x:e,z:t,state:"flee",style:"mugger",role:"civ",isMugger:!0,hp:44,title:"抢包贼",...n});return i&&(i.fleeThreat="player",i.speed=i.runSpeed+.3,i.fleeAngle=i.heading,i.fleeTimer=16,i.color=16734885),i}countAmbientCivs(){let e=0;for(const t of this.peds)t.active&&t.style==="civ"&&!t.isMugger&&!t.role.includes("event")&&e++;return e}aliveEnemies(e=null){return this.peds.filter(t=>t.active&&t.isEnemy&&t.state!=="dead"&&t.hp>0&&(!e||t.style===e))}allActive(){return this.peds.filter(e=>e.active)}nearest(e,t,n,i=999){let s=null,a=i*i;for(const o of this.peds){if(!o.active||o.state==="dead"||!n(o))continue;const l=(o.x-e)**2+(o.z-t)**2;l<a&&(a=l,s=o)}return s}raycast(e,t,n,i=48,s=.985){let a=null,o=i;t=t,n=n;for(const l of this.peds){if(!l.active||l.state==="dead")continue;const c=l.x-e.x,h=l.z-e.z,d=c*t+h*n;if(d<.8||d>o)continue;const u=Math.abs(c*n-h*t),f=.46+d*.018;if(u<f){if(this._blocked(e.x,e.z,l.x,l.z))continue;a=l,o=d}}return a?{ped:a,dist:o}:null}hitCone(e,t,n,i=2.4){const s=[];for(const a of this.peds){if(!a.active||a.state==="dead")continue;const o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c>i)continue;(c<.01?1:(o*t+l*n)/c)>.15&&s.push(a)}return s}_blocked(e,t,n,i){const s=n-e,a=i-t;if(s*s+a*a<.001)return!1;for(const l of this.losColliders){let c=0,h=1;if(Math.abs(s)<1e-7){if(e<l.minX||e>l.maxX)continue}else{let d=(l.minX-e)/s,u=(l.maxX-e)/s;if(d>u&&([d,u]=[u,d]),c=Math.max(c,d),h=Math.min(h,u),c>h)continue}if(Math.abs(a)<1e-7){if(t<l.minZ||t>l.maxZ)continue}else{let d=(l.minZ-t)/a,u=(l.maxZ-t)/a;if(d>u&&([d,u]=[u,d]),c=Math.max(c,d),h=Math.min(h,u),c>h)continue}if(c<=h)return!0}return!1}hasLineOfSight(e,t){return!this._blocked(e.x,e.z,t.x,t.z)}damagePed(e,t,n={}){if(!e||!e.active||e.state==="dead")return!1;e.hp-=t,e.hitFlash=.25;const i=n.byPlayer!==!1;return e.hp<=0?(e.hp=0,e.state="dead",e.dead=!0,e.deadTimer=9,e.speed=0,e.knockAngle=n.angle??e.heading,e.killedByPlayer=i,this.game.onPedKilled&&this.game.onPedKilled(e,n),!0):(e.isEnemy?(e.aggro||(e.aggro=!0),e.shootTimer=Math.min(e.shootTimer,.5)):(e.state="flee",e.fleeTimer=5+Math.random()*3,e.fleeAngle=n.angle??e.heading,e.speed=e.runSpeed,e.fleeThreat="player"),!1)}knockDown(e,t,n,i=1,s=!0){!e||!e.active||e.state==="dead"||(this.panic(e.x,e.z,30,"player"),e.hp-=Math.max(12,i*9),e.knockAngle=Math.atan2(e.x-t,e.z-n),e.downTilt=0,e.hp<=0?(e.hp=0,e.state="dead",e.dead=!0,e.deadTimer=9,e.speed=0,e.killedByPlayer=s,this.game.onPedKilled&&this.game.onPedKilled(e,{byPlayer:s,byCar:!0,angle:e.knockAngle})):(e.state="down",e.timer=2.3+Math.random(),e.fleeAngle=e.knockAngle,e.speed=0))}panic(e,t,n=18,i="player"){for(const s of this.peds)if(!(!s.active||s.state==="dead"||s.state==="down"||s.isEnemy||s.isMugger||Math.hypot(s.x-e,s.z-t)>n)){if(s.state==="flee"){s.fleeTimer=Math.max(s.fleeTimer,3.5+this.rnd()*2);continue}s.state="flee",s.fleeTimer=4.5+this.rnd()*3,s.fleeAngle=Math.atan2(s.x-e,s.z-t)+(this.rnd()-.5)*.8,s.speed=s.runSpeed,s.fleeThreat=i}}intimidateCone(e,t,n,i=14){for(const s of this.peds){if(!s.active||s.state==="dead"||s.state==="down"||s.isEnemy||s.isMugger||s.state==="flee")continue;const a=s.x-e.x,o=s.z-e.z,l=Math.hypot(a,o);l>i||l<.01||(a*t+o*n)/l>.45&&(s.state="flee",s.fleeTimer=3+this.rnd()*2,s.fleeAngle=Math.atan2(a,o)+(this.rnd()-.5)*.9,s.speed=s.runSpeed,s.fleeThreat="player")}}checkVehicleHits(e,t){const n=Math.sin(e.heading),i=Math.cos(e.heading),s=Math.abs(e.speed);if(!(s<2.2))for(const a of this.peds){if(!a.active||a.state==="dead"||performance.now()/1e3-a.lastCarHit<1.2)continue;const o=a.x-e.pos.x,l=a.z-e.pos.z,c=o*n+l*i,h=Math.abs(o*i-l*n);Math.abs(c)<e.cfg.l*.5+.35&&h<e.cfg.w*.5+.33&&(a.lastCarHit=performance.now()/1e3,this.knockDown(a,e.pos.x-n*2,e.pos.z-i*2,s*.16,!0),t&&t(a,s))}}_chooseNextEdge(e,t,n,i){const s=[];for(const l of this.city.adj.get(e)){if(l.bridge)continue;const c=l.a===e?1:-1,h=l.dx*c,d=l.dz*c,u=h*n+d*i;u<-.85||s.push({e2:l,dir2:c,dot:u,weight:u>.7?2.6:1.25})}if(!s.length){const l=t.a===e?1:-1;return{e2:t,dir2:l}}const a=s.reduce((l,c)=>l+c.weight,0);let o=this.rnd()*a;for(const l of s)if(o-=l.weight,o<=0)return l;return s[0]}_resumeSidewalk(e){const t=this.city.nearestEdgePoint(e.x,e.z,a=>!a.bridge);if(!t){this.deactivate(e);return}let n=null,i=1/0;for(const a of[1,-1])for(const o of[1,-1]){const l=o*ti;let c=t.t;const h=a>0?c*t.edge.length:(1-c)*t.edge.length,d=this.city.lanePoint(t.edge,a,h,l),u=(d.x-e.x)**2+(d.z-e.z)**2;u<i&&(i=u,n={dir:a,side:o,along:h,x:d.x,z:d.z,edge:t.edge})}e.edge=n.edge,e.dir=n.dir,e.side=n.side,e.along=n.along,e.x=n.x,e.z=n.z,e.turn=null,e.state="walk",e.speed=e.walkSpeed,e.idleTimer=0;const s=this.city.lanePoint(e.edge,e.dir,e.along,e.side*ti);e.heading=Math.atan2(s.dx*e.dir,s.dz*e.dir)}_moveSidewalk(e,t){if(e.state==="idle"){e.idleTimer-=t,e.idleTimer<=0&&(e.state="walk",e.speed=e.walkSpeed);return}const n=e.edge;if(!n){this._resumeSidewalk(e);return}const i=e.side*ti;if(e.turn){const o=e.turn,l=Math.min(1,o.t),c=1-l;e.x=c*c*o.p0.x+2*c*l*o.p1.x+l*l*o.p2.x,e.z=c*c*o.p0.z+2*c*l*o.p1.z+l*l*o.p2.z;const h=2*c*(o.p1.x-o.p0.x)+2*l*(o.p2.x-o.p1.x),d=2*c*(o.p1.z-o.p0.z)+2*l*(o.p2.z-o.p1.z);Math.abs(h)+Math.abs(d)>.001&&(e.heading=Lt(e.heading,Math.atan2(h,d),1-Math.exp(-9*t))),e.phase+=t*e.speed*2.4,o.t+=e.speed*t/Math.max(.5,o.speedDist),o.t>=1&&(e.edge=o.edge,e.dir=o.dir2,e.along=o.dir2>0?0:o.edge.length,e.turn=null);return}if(e.along+=e.dir*e.speed*t,e.dir>0&&e.along>=n.length||e.dir<0&&e.along<=0){const o=e.dir>0?n.b:n.a,l=this.city.nodeOf(o),c=n.dx*e.dir,h=n.dz*e.dir,d=this._chooseNextEdge(o,n,c,h),u=d.e2,f=d.dir2,m=-h,x=c,g=-u.dz*f,p=u.dx*f,y={x:e.x,z:e.z},_={x:l.x+(m+g)*i,z:l.z+(x+p)*i},v=this.city.lanePoint(u,f,f>0?0:u.length,i),w={x:v.x,z:v.z},T=Math.hypot(_.x-y.x,_.z-y.z)+Math.hypot(w.x-_.x,w.z-_.z)+.01;e.turn={edge:u,dir2:f,p0:y,p1:_,p2:w,t:0,speedDist:T};return}const a=this.city.lanePoint(n,e.dir,e.along,i);e.x=a.x,e.z=a.z,e.heading=Lt(e.heading,Math.atan2(a.dx*e.dir,a.dz*e.dir),1-Math.exp(-8*t)),e.phase+=t*e.speed*2.4}update(e,t,n){const i=this.game.getTrafficFocus(),s=n.pos||{x:n.x,z:n.z};if(this.spawnTimer-=e,this.spawnTimer<=0){this.spawnTimer=.18;let a=0,o=0;for(const l of this.peds)l.active&&(o++,l.style==="civ"&&!l.isMugger&&!l.reserved&&a++);if(a<this.targetCiv&&o<Ci-12){const l=Math.min(5,this.targetCiv-a);for(let c=0;c<l;c++)this.spawnCivNear(i.x,i.z,16,96)}for(const l of this.peds)!l.active||l.style!=="civ"||l.isMugger||l.reserved||l.state==="flee"||l.state==="combat"||l.state==="down"||l.state==="dead"||l.age>4&&Math.hypot(l.x-i.x,l.z-i.z)>150&&this.deactivate(l)}for(const a of this.peds)if(a.active){if(a.age+=e,a.hitFlash>0&&(a.hitFlash-=e),a.state==="walk"||a.state==="idle")(!a.edge||a.turn===null&&a.edge===null)&&this._attachToNearest(a),this._moveSidewalk(a,e),a.state==="idle"&&a.idleTimer<=0&&(a.state="walk",a.speed=a.walkSpeed);else if(a.state==="flee"){if(a.fleeTimer-=e,a.lifetime>0&&(a.lifetime-=e,a.lifetime<=0)){this.deactivate(a);continue}const o=a.fleeThreat==="player"?{x:s.x,z:s.z}:a.threat,l=a.x-o.x,c=a.z-o.z;let h=Math.atan2(l,c)+Math.sin(t*.8+a.phase)*.3;a.fleeAngle+=Y0(h-a.fleeAngle)*(1-Math.exp(-2.7*e));for(let f=0;f<5;f++){const m=a.x+Math.sin(a.fleeAngle)*1.25,x=a.z+Math.cos(a.fleeAngle)*1.25,g={x:m,z:x};if(!(li(this.city.colliders,g,.36)||!Cn(m,x)))break;a.fleeAngle+=(a.idx%2?1:-1)*.72}const d=a.speed||a.runSpeed;a.x+=Math.sin(a.fleeAngle)*d*e,a.z+=Math.cos(a.fleeAngle)*d*e;const u={x:a.x,z:a.z};if(li(this.city.colliders,u,.34)&&(a.x=u.x,a.z=u.z),Cn(a.x,a.z)||(a.x-=Math.sin(a.fleeAngle)*d*e,a.z-=Math.cos(a.fleeAngle)*d*e,a.fleeAngle+=1.2),a.heading=Lt(a.heading,a.fleeAngle,1-Math.exp(-9*e)),a.phase+=e*d*2.35,a.fleeTimer<=0&&!a.isMugger){if(a.role==="event"){this.deactivate(a);continue}this._resumeSidewalk(a)}}else if(a.state==="combat")this._updateCombat(a,e,t,s,n);else if(a.state==="down")a.timer-=e,a.downTilt=Math.min(1,a.downTilt+e*4.2),a.speed=0,a.timer<=0&&(a.hp<=0?(a.state="dead",a.dead=!0,a.deadTimer=9):a.isEnemy?a.state="combat":(a.state="flee",a.fleeTimer=4+this.rnd()*2,a.speed=a.runSpeed,a.fleeAngle=a.heading,a.fleeThreat="player"));else if(a.state==="dead"&&(a.deadTimer-=e,a.downTilt=Math.min(1,a.downTilt+e*4.5),a.deadTimer<=0)){this.deactivate(a);continue}}for(const a of this.tracers)a.life>0&&(a.life-=e,a.mesh.material.opacity=Math.max(0,a.life/.065)*.9,a.life<=0&&(a.mesh.visible=!1));this._syncInstances(t)}_attachToNearest(e){const t=this.city.nearestEdgePoint(e.x,e.z,a=>!a.bridge);if(!t){this.deactivate(e);return}const n=t.edge;let i=null,s=1/0;for(const a of[1,-1])for(const o of[1,-1]){const l=a>0?t.t*n.length:(1-t.t)*n.length,c=this.city.lanePoint(n,a,l,o*ti),h=(c.x-e.x)**2+(c.z-e.z)**2;h<s&&(s=h,i={dir:a,side:o,along:l})}e.edge=n,e.dir=i.dir,e.side=i.side,e.along=i.along,e.turn=null,e.x=this.city.lanePoint(n,e.dir,e.along,e.side*ti).x,e.z=this.city.lanePoint(n,e.dir,e.along,e.side*ti).z}_updateCombat(e,t,n,i,s){const a=i.x-e.x,o=i.z-e.z,l=Math.hypot(a,o)||1;if(e.style==="cop"&&this.game.wantedLevel===0){e.state="flee",e.fleeTimer=3,e.fleeAngle=Math.atan2(-a,-o),e.speed=e.runSpeed,e.fleeThreat="player",e.isEnemy=!1,e.role="civ",e.style="civ",e.colors=this._randomColors("civ"),this._initPartColors(e);return}const c=Math.atan2(a,o);e.heading=Lt(e.heading,c,1-Math.exp(-9*t)),e.aggro;const h=e.style==="cop"?12:13;if(l>h)if(e.strafeTimer>0){e.strafeTimer-=t;const f=c+Math.PI/2*(e.strafe||1);e.x+=Math.sin(f)*2.6*t,e.z+=Math.cos(f)*2.6*t}else e.x+=Math.sin(c)*e.runSpeed*.82*t,e.z+=Math.cos(c)*e.runSpeed*.82*t;else l<6&&e.style!=="cop"&&(e.x-=Math.sin(c)*1.5*t,e.z-=Math.cos(c)*1.5*t);const d={x:e.x,z:e.z};if(li(this.city.colliders,d,.36)?(e.x=d.x,e.z=d.z,e.stuckTimer=(e.stuckTimer||0)+t,e.stuckTimer>.25&&(e.strafe=e.strafe?-e.strafe:this.rnd()<.5?1:-1,e.strafeTimer=1+this.rnd()*.8,e.stuckTimer=0)):e.stuckTimer=Math.max(0,(e.stuckTimer||0)-t),Cn(e.x,e.z)||(e.x=i.x+Math.sin(c)*-0,e.x-=Math.sin(c)*2,e.z-=Math.cos(c)*2),e.phase+=t*(e.strafeTimer>0?7.5:5.8),e.speed=3.2,e.hasGun&&s.alive&&(e.shootTimer-=t,e.shootTimer<=0&&(e.shootTimer=(e.style==="cop"?1.18:1.05)+this.rnd()*.65,l<30&&this.hasLineOfSight(e,i)))){const f={x:e.x,y:1.32,z:e.z},m=this.game.getPlayerAimPoint();this.game.audio.shoot(),this.game.player.alertTimer=1.4;let x=l<9?.62:l<17?.46:l<25?.3:.17;const g=this.game.vehicles.current;if(g&&Math.abs(g.speed)>12&&(x*=.6),this.rnd()<x){const p=e.style==="cop"?6+this.rnd()*4:7+this.rnd()*5;this.game.damagePlayer(p,e),this.tracer(f,{x:i.x+(this.rnd()-.5)*.5,y:m.y,z:i.z+(this.rnd()-.5)*.5},16747389)}else{const p=i.x+(this.rnd()-.5)*3.2,y=i.z+(this.rnd()-.5)*3.2;this.tracer(f,{x:p,y:1,z:y},16760953),this.game.onEnemyMiss(e)}(e.style==="thug"||e.style==="cop")&&this.game.onGunfire(e.x,e.z)}e.style==="thug"&&l>80?e.farTimer=(e.farTimer||0)+t:e.farTimer=0,(e.farTimer||0)>12&&!e.reserved&&this.deactivate(e)}_syncInstances(e){const t=this.inst;for(const n of this.peds){if(!n.active)continue;const i=n.scale,s=n.state==="dead"||n.state==="down",a=s?n.state==="dead"?Math.max(.92,n.downTilt):n.downTilt:0,o=n.state==="flee"||n.state==="combat",l=n.state==="walk",c=l?.56:0,h=Math.sin(n.phase)*c,d=l?Math.abs(Math.sin(n.phase))*.022:n.state==="idle"?Math.sin(e*1.6+n.idx)*.008:0,u=o?Math.sin(n.phase)*.82:0;Di.set(-a*Math.PI*.5,n.heading,0,"YXZ"),Ml.setFromEuler(Di),Li.set(n.x,s?.1+.22*a:.07+(o?Math.abs(Math.sin(n.phase))*.045:0),n.z),Ii.set(i,i,i),xl.compose(Li,Ml,Ii);const f=(y,_,v,w,T,A,C,S=1,M=1,R=1)=>{Di.set(T,A,C,"XYZ"),Hs.setFromEuler(Di),Li.set(_,v,w),Ii.set(S,M,R),Bs.compose(Li,Hs,Ii),_l.multiplyMatrices(xl,Bs),y.setMatrixAt(n.idx,_l)},m=o?.13:n.state==="sneak"?.2:.02;f(t.torso,0,1.06+d-0,0,m,0,0,n.build,1,.95),f(t.head,0,1.59+d,o?.035:.01,o?-.08:0,0,0,1,1,.95);const x=n.style==="cop"?.86:1;f(t.hair,0,1.637+d,o?.02:-.005,-.06,0,0,x,x*.88,x*.98),f(t.faceFront,0,1.59+d,o?.035:.01,o?-.08:0,0,0);const g=s?.1:l?h:u,p=s?-.1:l?-h:-u;if(f(t.legL,-.112*n.build,.79,0,g,0,.045,1,1,1),f(t.legR,.112*n.build,.79,0,p,0,-.045,1,1,1),s)f(t.armL,-.29*n.build,1.34,0,.15,0,.55),f(t.armR,.29*n.build,1.34,0,.15,0,-.55);else if(n.state==="combat"&&n.hasGun)f(t.armL,-.27*n.build,1.36,.02,-1.32,.02,-.12),f(t.armR,.27*n.build,1.37,.05,-1.42,-.02,.12);else if(o)f(t.armL,-.295*n.build,1.35,0,-u*1.05,0,.09),f(t.armR,.295*n.build,1.35,0,u*1.05,0,-.09);else{const y=l?h*.7:0;f(t.armL,-.295*n.build,1.35,0,-y+(n.state==="idle"?Math.sin(e*1.5+n.idx)*.03:0),0,.075),f(t.armR,.295*n.build,1.35,0,y,0,-.075)}n.state==="dead"||n.state==="down"?this.shadowMesh.setMatrixAt(n.idx,is):(Di.set(0,0,0,"XYZ"),Hs.setFromEuler(Di),Li.set(n.x,.084,n.z),Ii.set(i*1.05,1,i*1.05),Bs.compose(Li,Hs,Ii),this.shadowMesh.setMatrixAt(n.idx,Bs))}for(const n in t)t[n].instanceMatrix.needsUpdate=!0;this.shadowMesh.instanceMatrix.needsUpdate=!0}}const Va={bank:{x:-315,z:-17.8,r:6.4,name:"市中心 · 港湾第一银行"}},On=[{id:"principal",chapter:"第一章 · 本金",title:"本金",en:"PRINCIPAL",caller:"洛拉",reward:500,heistTier:1,briefing:["洛拉：里科，三年了。他们把你从账本上划掉，连一块墓碑都懒得给你立。","洛拉：港湾第一银行的金库里，锁着他们的第一批黑钱。去，把它搬出来。","洛拉：记住——你不是回来讨生活的。你是回来讨债的。"],steps:[{type:"reach",target:Va.bank,label:"去市中心 · 港湾第一银行",detail:"金色菱形指向市中心。走进港湾第一银行——那扇门后面，是这座城市欠你的第一笔账。"},{type:"heist",label:"洗劫港湾第一银行的金库",detail:"按 E 开始：控制大堂 → 撬开金库 → 带着钱袋送回 CASA RICO。",onEnter:r=>r.say("洛拉","大堂里三把枪，金库里是他们的全部本金。按 E——让暴君城听见你的名字。",4.8)}],onComplete:r=>{r.say("洛拉","本金到手。从今晚起，暴君城的每一盏灯，都会为你的名字发抖。",4.5),r.say("洛拉","可他们刚把利息也存进去了。想拿，就再回去一次——这一次，他们知道你会来。",4.8),r.ui.banner("主线推进 · 第一章完成","本金到手","PRINCIPAL SECURED — 下一笔：利息","gold",4200)}},{id:"interest",chapter:"第二章 · 利息",title:"利息",en:"INTEREST",caller:"洛拉",reward:800,heistTier:2,briefing:["洛拉：银行加了双岗，金库换了新锁。他们以为你会怕。","洛拉：利息翻了一倍。回去，把他们的底气也一起搬走。"],steps:[{type:"reach",target:Va.bank,label:"回到市中心 · 港湾第一银行",detail:"还是那扇门。这一次，全城都知道你会来。"},{type:"heist",label:"再洗劫一次 · 连本带利拿走",detail:"重装保安增援、警备升级。控制大堂 → 撬开金库 → 把钱袋送回 CASA RICO。",onEnter:r=>r.say("洛拉","重装保安在等你。别死在金库门前——你的账，还没收完。",4.8)}],onComplete:r=>{r.say("洛拉","连本带利。听见了吗？整座城都在关门。",4.3),r.say("洛拉","他们最后的钱、最后的枪、最后的底牌，都锁进了港湾第一银行。",4.5),r.say("洛拉","去吧，里科。让这场雨，洗干净你的王座。",4.5),r.ui.banner("主线推进 · 第二章完成","利息到手","INTEREST PAID — 下一笔：最终清算","gold",4200)}},{id:"reckoning",chapter:"终章 · 清算",title:"清算",en:"THE RECKONING",caller:"洛拉",reward:1500,heistTier:3,briefing:["洛拉：最后一笔。整座城的黑金、养老金、买命钱，全在港湾第一银行的金库里。","洛拉：踏进那扇门，全城的警笛都会为你响起。","洛拉：去拿回你的名字，里科。让暴君城知道——它的王，回来了。"],steps:[{type:"reach",target:Va.bank,label:"重返市中心 · 港湾第一银行",detail:"去港湾第一银行。今晚，那里没有退路。"},{type:"heist",label:"洗劫最后的金库 · 让全城听见你的名字",detail:"重装保安、全城通缉——拿下最后一道金库门，带着钱袋回 CASA RICO。",onEnter:r=>r.say("洛拉","把最后一道金库门打开。让暴君城听听，谁才是这里的主人。",5)}],onComplete:r=>{r.say("洛拉","听见了吗？全城的警笛，都在为你鸣钟。",4.6),r.say("洛拉","从今晚起，暴君城的每一本账上，只有两个字——暴君。",5),r.say("里科","把王座擦干净。我回来了。",5.2),r.ui.banner("终章 · 暴君登基","这座城市归你了","ALL HAIL THE TYRANT · 自由漫游已解锁","gold",5200)}}];class j0{constructor(e){this.game=e,this.index=0,this.active=null,this.offering=!1,this.offerDelay=3.2,this.storyDone=!1,this.ringTimer=0,this.markers=[]}resetForNewGame(){this.index=0,this.active=null,this.offering=!1,this.offerDelay=4,this.storyDone=!1,this.game.ui.phoneCall(!1)}startFromSave(e){this.index=Math.min(On.length,Math.max(0,e?.missionIndex||0)),this.storyDone=this.index>=On.length,this.active=null,this.offering=!1,this.offerDelay=this.storyDone?0:4,this.game.ui.phoneCall(!1)}get def(){return this.active?.def||On[this.index]}update(e){const t=this.game;if(this.storyDone||!t.player.alive)return;if(!this.active){this.offering?(this.ringTimer-=e,this.ringTimer<=0&&(this.ringTimer=5.5,t.audio.phone())):(this.offerDelay-=e,this.offerDelay<=0&&(this.offering=!0,this.ringTimer=0,t.ui.phoneCall(!0,this.def.caller,`${this.def.title} · ${this.def.en}`)));return}const n=this.active,i=n.def,s=i.steps[n.step];if(!s)return;let a=!1;const o=t.getPlayerPos();if(s.type==="enterCar")a=!!t.vehicles.current;else if(s.type==="reach"){const l=s.target;a=Math.hypot(o.x-l.x,o.z-l.z)<=l.r}else s.type==="combat"&&(a=n.thugs.length>0&&n.thugs.every(l=>!l.active||l.state==="dead"||l.hp<=0),a&&t.audio.success());a&&this._advance()}acceptOffer(){if(!this.offering||this.active||this.storyDone)return!1;const e=this.game;this.offering=!1,e.ui.phoneCall(!1);const t=On[this.index];this.active={def:t,step:0,thugs:[],startedAt:performance.now()/1e3,damageTaken:0},e.heist?.onStoryAccepted&&e.heist.onStoryAccepted(t),e.audio.ui();for(const n of t.briefing){const i=n.indexOf("：");e.say(i>=0?n.slice(0,i):t.caller,i>=0?n.slice(i+1):n,4.2)}return e.ui.banner(t.chapter||"主线任务",t.title,`${t.en} · 赏金 $${t.reward.toLocaleString("en-US")}`,"gold",3200),this._enterStep(),!0}_enterStep(){const e=this.active;if(!e)return;const t=e.def.steps[e.step];t&&(this.game.audio.beep(620,.08,"sine",.1,820),t.onEnter&&t.onEnter(this.game,this),this.game.ui.hudDirty=!0)}_advance(){this.game;const e=this.active;if(e){if(e.step++,e.step>=e.def.steps.length){this._complete();return}this._enterStep()}}_complete(){const e=this.game,t=this.active,n=t.def,i=Math.max(0,Math.round(performance.now()/1e3-t.startedAt));t.thugs.forEach(s=>{s&&s.active&&(s.reserved=!1)}),this.active=null,this.index=Math.min(On.length,this.index+1),this.storyDone=this.index>=On.length,this.offerDelay=4.2,e.giveMoney(n.reward,!0),e.addAmmo(24),e.restorePlayer(35,30),e.stats.missionsDone++,e.audio.success(),e.ui.missionComplete({title:n.title,en:n.en,reward:n.reward,time:i,index:this.index,total:On.length}),n.onComplete&&n.onComplete(e),e.saveGame()}fail(e){const t=this.game,n=this.active;n&&(n.thugs.forEach(i=>{i&&i.active&&i.isEnemy&&i.reserved&&t.peds.deactivate(i)}),this.active=null,this.offering=!1,this.offerDelay=4.5,this.ringTimer=0,t.ui.toast(`任务失败 · ${e} —— 稍后按 T 重新接听洛拉的电话`,"bad"),t.ui.missionCompleteHide?.(),t.saveGame())}onHeistComplete(){if(!this.active)return!1;const e=this.active.def.steps[this.active.step];return e&&e.type==="heist"?(this._advance(),!0):!1}onPlayerRespawn(){if(this.active){this.fail("你被击倒了");return}this.storyDone||(this.offerDelay=Math.min(this.offerDelay,3),this.offering=!1,this.game.ui.phoneCall(!1))}_startClubFight(){const e=this.game,t=this.active;if(!t||t.thugs.length)return;const n=[[-13,-8],[13,-8],[1,-16],[17,2],[-8,5]],i=[];for(const[s,a]of n.slice(0,4)){const o=e.peds.spawnEnemy(578+s,355+a,{style:"thug",reserved:!0,hp:58,hasGun:!0});o&&i.push(o)}t.thugs=i,e.audio.phone(),e.ui.toast("Afterglow 的打手冲了出来！左键开火","bad")}getHud(){if(!this.active)return null;const e=this.active,t=e.def.steps[e.step],n=this.game.getPlayerPos();let i=null,s=this._stepTarget();t.type==="combat"&&(i={current:e.thugs.filter(o=>o.active&&o.state!=="dead"&&o.hp>0).length,total:e.thugs.length||4,label:"剩余打手"});let a=null;return s&&(a=Math.round(Math.hypot(n.x-s.x,n.z-s.z))),{title:e.def.title,en:e.def.en,caller:e.def.caller,label:t.label,detail:t.detail,step:e.step+1,total:e.def.steps.length,progress:i,dist:a,target:s,offer:!1}}_stepTarget(){if(!this.active)return null;const e=this.active.def.steps[this.active.step];if(e.type==="reach")return e.target;if(e.type==="enterCar"){const t=this.game.getPlayerPos(),n=this.game.vehicles.nearestEnterable(t.x,t.z,46);if(n)return{x:n.pos.x,z:n.pos.z,r:3.2,name:"找一辆车"}}return null}getMarkers(){const e=[];if(!this.active)return e;const t=this.active.def.steps[this.active.step],n=this._stepTarget();if(n&&e.push({id:"mission",x:n.x,z:n.z,r:Math.min(8,n.r??4),color:16765286,kind:"mission",label:n.name||t.label,primary:!0,beam:24}),t.type==="combat")for(const i of this.active.thugs)i.active&&i.state!=="dead"&&i.hp>0&&e.push({id:"enemy"+i.idx,x:i.x,z:i.z,r:1.4,color:16732014,kind:"enemy",label:"打手",no3d:!0});return e}}const Z0={purse:{label:"飞包夺回",en:"PURSE SNATCH",color:16743325,icon:"purse"},duffel:{label:"无主手提箱",en:"STRAY DUFFEL",color:6746591,icon:"cash"},shakedown:{label:"街头勒索",en:"SHAKEDOWN",color:16757598,icon:"fist"},race:{label:"午夜街头赛",en:"STREET RACE",color:10194175,icon:"flag"}};class J0{constructor(e){this.game=e,this.active=[],this.cooldown=13,this.nextId=1,this.history=[],this.markerCache=[],this._buildDuffelMesh()}_buildDuffelMesh(){const e=new ft,t=new z(new Z(.8,.38,.38),new te({color:3812156,roughness:.62,metalness:.1}));t.position.y=.33,e.add(t);const n=new Be({color:16766058,toneMapped:!1});for(const l of[-.19,.19]){const c=new z(new Ot(.21,.035,6,12,Math.PI),n);c.position.set(0,.36,l),c.rotation.y=Math.PI/2,c.rotation.z=-Math.PI/2,e.add(c)}const i=new z(new Z(.1,.4,.4),n);i.position.y=.33,e.add(i);const s=new $r(1.25,1.55,36);s.rotateX(-Math.PI/2);const a=new z(s,new Be({color:6484955,transparent:!0,opacity:.85,side:yt,depthWrite:!1,toneMapped:!1}));a.position.y=.11,e.add(a);const o=new z(new Xe(.9,1.2,16,16,1,!0),new Be({color:6484955,transparent:!0,opacity:.11,side:yt,depthWrite:!1,blending:ri,toneMapped:!1}));o.position.y=8,e.add(o),e.visible=!1,this.game.scene.add(e),this.duffelMesh=e,this.duffelRing=a,this.duffelBag=t}reset(){for(const e of this.active.slice())this._cleanup(e);this.active.length=0,this.cooldown=15,this.history.length=0,this.duffelMesh&&(this.duffelMesh.visible=!1)}_cleanup(e){if(e.type==="purse")e.mugger&&e.mugger.active&&this.game.peds.deactivate(e.mugger),e.victim&&e.victim.active&&(e.victim.reserved=!1,e.victim.role="civ",e.victim.state==="idle"&&(e.victim.state="walk",e.victim.idleTimer=0,e.victim.speed=e.victim.walkSpeed));else if(e.type==="shakedown"){for(const t of e.thugs||[])t.active&&t.isEnemy&&t.reserved&&this.game.peds.deactivate(t);e.victim&&e.victim.active&&(e.victim.reserved=!1,e.victim.role="civ")}else e.type==="race"?(e.rival&&e.rival.ai==="rival"&&(e.rival.ai="parked",e.rival.driver=!1,e.rival.vel.set(0,0,0),e.rival.speed=0,e.rival.isRival=!1),e.rival&&!this.game.vehicles.parked.includes(e.rival)&&this.game.vehicles.parked.push(e.rival)):e.type==="duffel"&&this.duffelMesh&&(this.duffelMesh.visible=!1)}_finish(e,t,n){if(e.done)return;e.done=!0,e.success=t,this._cleanup(e);const i=this.game.ui;t?(i.toast(n,"event-ok"),this.game.audio.cash()):n&&(i.toast(n,"event-fail"),this.game.audio.fail()),this.cooldown=26+Math.random()*14}spawn(e=null){if(!e){const n=["purse","duffel","shakedown","race"].filter(i=>!this.history.slice(-2).includes(i));if(this.game.wantedLevel>0){const i=n.indexOf("race");i>=0&&n.splice(i,1)}if(this.game.missions.active){const i=n.indexOf("race");i>=0&&Math.random()<.6&&n.splice(i,1)}e=n[Math.floor(Math.random()*n.length)]||"duffel"}this.history.push(e),this.history.length>8&&this.history.shift();const t=this.game.getPlayerPos();if(e==="duffel")return this._spawnDuffel(t);if(e==="purse")return this._spawnPurse(t);if(e==="shakedown")return this._spawnShakedown(t);if(e==="race")return this._spawnRace(t)}_base(e,t,n,i){const s=this.game.city.randomSidewalkPoint(t.x,t.z,n,i,Math.random,l=>!l.bridge);if(!s)return null;const a=Z0[e];return{id:this.nextId++,type:e,x:s.x,z:s.z,pt:s,label:a.label,en:a.en,color:a.color,icon:a.icon,age:0,timeout:45,started:!1,done:!1}}_spawnDuffel(e){const t=this._base("duffel",e,24,62);return t?(t.amount=120+Math.floor(Math.random()*9)*20,t.timeout=50,this.duffelMesh.position.set(t.x,.08,t.z),this.duffelMesh.visible=!0,this.active.push(t),this.game.ui.toast(`街头事件 · ${t.label}：路边有一只没人要的手提箱（$${t.amount}）`,"event"),t):null}_spawnPurse(e){const t=this._base("purse",e,26,60);if(!t)return null;t.timeout=24,t.amount=150;const n=t.pt.edge,i=Math.random()<.5?1:-1,s=t.pt.side*i,a=i>0?t.pt.t*n.length:(1-t.pt.t)*n.length,o=this.game.city.lanePoint(n,i,a,s*9.15),l=this.game.peds.spawnAt({x:o.x,z:o.z,edge:n,dir:i,side:s,along:a,heading:Math.atan2(o.dx,o.dz)+Math.PI*.5,state:"idle",idleTimer:20,style:"civ",role:"event",reserved:!0,title:"被抢路人",hp:44});if(!l)return null;l.reserved=!0,l.role="event";const c=Math.random()*Math.PI*2,h=o.x+Math.cos(c)*1.5,d=o.z+Math.sin(c)*1.5,u=this.game.peds.spawnMugger(h,d,{heading:c,fleeAngle:c,fleeTimer:18});return u?(t.victim=l,t.mugger=u,t.x=u.x,t.z=u.z,this.active.push(t),this.game.ui.toast("街头事件 · 飞包夺回：抢包贼抢了路人的手袋！追上他 +$150","event"),t):(this.game.peds.deactivate(l),null)}_spawnShakedown(e){for(let t=0;t<3;t++){const n=this._base("shakedown",e,28,58);if(!n)continue;n.timeout=62,n.thugs=[],n.reward=320,n.tried=!1;const i=this.game.peds.spawnCivNear(n.x,n.z,0,13,{reserved:!0,noIdle:!0,role:"event"});return n.victim=i,this.active.push(n),this.game.ui.toast("街头事件 · 街头勒索：有人在街角收“保护费”，去教训他们 +$320","event"),n}return null}_spawnRace(e){if(!this.game.city)return null;const t=this._base("race",e,30,62);return t?(t.timeout=55,t.reward=500,t.cps=[],t.cpIndex=0,t.rivalIndex=0,t.raceTime=0,t.startedRace=!1,t.hintCooldown=0,t.phase="waiting",this.active.push(t),this.game.ui.toast("街头事件 · 午夜街头赛：开车到起点，和一辆银色 STINGRAY R 一决高下 +$500","event"),t):null}_startRace(e){const t=this.game,n=t.vehicles.current,i=Array.from(t.city.nodes.values()).filter(u=>Math.hypot(u.x-400,u.z+20)>50);let s={x:n.pos.x,z:n.pos.z};const a=[];for(let u=0;u<3;u++){let f=null;for(let m=0;m<45;m++){const x=i[Math.floor(Math.random()*i.length)],g=Math.hypot(x.x-s.x,x.z-s.z);if((u===0?g>=140&&g<=300:g>=130&&g<=300)&&!a.some(y=>y.x===x.x&&y.z===x.z)&&(!(u<2)||Math.hypot(x.x-0,x.z- -40)>30)){f=x;break}}f||(f=i[Math.floor(Math.random()*i.length)]),a.push({x:f.x,z:f.z,r:13}),s=f}e.cps=a,e.cpIndex=0,e.rivalIndex=0,e.phase="racing",e.startedRace=!0,e.raceTime=performance.now()/1e3,e.timeout=80,e.age=0;const o=t.city.nearestEdgePoint(n.pos.x,n.pos.z);let l=1,c=Math.max(4,o.t*o.edge.length-17),h=t.city.lanePoint(o.edge,l,c);Math.hypot(h.x-n.pos.x,h.z-n.pos.z)<11&&(l=-1,c=(1-o.t)*o.edge.length-17,c<4&&(c=o.edge.length-16),h=t.city.lanePoint(o.edge,l,c)),Math.hypot(h.x-n.pos.x,h.z-n.pos.z)<8&&(h=t.city.lanePoint(o.edge,l,Math.min(o.edge.length-8,c+26)));const d=t.vehicles.spawn({type:"sport",color:14147048,edge:o.edge,dir:l,along:c,x:h.x,z:h.z,ai:"rival",driver:!0});d.isRival=!0,d.rivalMax=22+Math.random()*2.2,d.raceV={edge:o.edge,dir:l,along:c},d.turn=null,e.rival=d,t.ui.toast("绿灯亮！穿过 3 个检查点，别让那辆银色 STINGRAY R 抢先 +$500","event-ok"),t.audio.whoosh(),t.audio.beep(520,.1,"square",.12,1040)}_rivalTarget(e){return e.rival?e.cps[Math.min(e.cpIndex,e.cps.length-1)]:null}update(e,t){const n=this.game,i=n.getPlayerPos();n.heist&&n.heist.phase==="active"&&(this.cooldown=Math.max(this.cooldown,14)),this.cooldown-=e,this.cooldown<=0&&this.active.length<2&&(this.spawn()?this.cooldown<26&&(this.cooldown=26+Math.random()*12):this.cooldown=2.5),this.active.some(s=>s.type==="duffel"&&!s.done)&&(this.duffelRing.rotation.y=t*1.8,this.duffelBag.rotation.y=Math.sin(t*2)*.05,this.duffelMesh.position.y=.08+Math.sin(t*2.2)*.03);for(const s of this.active.slice())if(!s.done){if(s.age+=e,s.type==="duffel")Math.hypot(i.x-s.x,i.z-s.z)<2.4?(n.giveMoney(s.amount,!0),this._finish(s,!0,`手提箱到手 +$${s.amount}`)):s.age>s.timeout&&this._finish(s,!1,"手提箱被清洁工收走了……");else if(s.type==="purse"){const a=s.mugger;if(!a||!a.active||a.state==="dead"||a.hp<44)n.giveMoney(s.amount,!0),this._finish(s,!0,`手袋夺回 +$${s.amount}`);else{s.x=a.x,s.z=a.z;const o=Math.hypot(i.x-a.x,i.z-a.z),l=!n.vehicles.current&&n.player.onFoot&&o<1.9,c=!!n.vehicles.current&&Math.hypot(n.vehicles.current.pos.x-a.x,n.vehicles.current.pos.z-a.z)<3&&Math.abs(n.vehicles.current.speed)>2;l||c?(c&&n.peds.knockDown(a,n.vehicles.current.pos.x-Math.sin(n.vehicles.current.heading)*2,n.vehicles.current.pos.z-Math.cos(n.vehicles.current.heading)*2,2.2,!1),n.giveMoney(s.amount,!0),this._finish(s,!0,`手袋夺回 +$${s.amount}`)):(o>92||s.age>s.timeout)&&this._finish(s,!1,"抢包贼钻进了小巷，不见了踪影")}}else if(s.type==="shakedown")if(s.started)s.thugs.filter(o=>o.active&&o.state!=="dead"&&o.hp>0).length===0?(n.giveMoney(s.reward,!0),n.addAmmo(18),this._finish(s,!0,`勒索团伙被摆平 +$${s.reward} · 弹药 +18`)):Math.hypot(i.x-s.x,i.z-s.z)>130&&s.age>20&&this._finish(s,!1,"你离开了街区，勒索团伙溜了");else if(Math.hypot(i.x-s.x,i.z-s.z)<8){s.started=!0;const a=[[-2.2,-1.5],[2.3,-1.8],[.3,2.6]];s.thugs=[];for(const[o,l]of a){const c=n.peds.spawnEnemy(s.x+o,s.z+l,{style:"thug",reserved:!0,hp:50,hasGun:!0});c&&s.thugs.push(c)}s.victim&&s.victim.active&&n.peds.panic(s.victim.x,s.victim.z,9,"player"),n.ui.toast("收保护费的打手围了上来！解决他们 +$320","event"),n.audio.phone()}else s.age>s.timeout&&this._finish(s,!1,"收保护费的家伙离开了街区");else if(s.type==="race")if(s.phase==="waiting")s.hintCooldown-=e,Math.hypot(i.x-s.x,i.z-s.z)<9?n.vehicles.current?this._startRace(s):s.hintCooldown<=0&&(s.hintCooldown=4,n.ui.toast("街头赛车需要驾驶一辆车到起点","event")):s.age>s.timeout&&this._finish(s,!1,"挑战者等得不耐烦，开车走了");else{const a=n.vehicles.current;if(!a)s.age>s.timeout&&this._finish(s,!1,"你离开了赛车，对手冲过了终点");else{let o=s.cps[s.cpIndex];if(o&&Math.hypot(a.pos.x-o.x,a.pos.z-o.z)<o.r){if(s.cpIndex++,s.cpIndex>=s.cps.length){n.giveMoney(s.reward,!0),n.addAmmo(12),this._finish(s,!0,`午夜街头赛胜利！+$${s.reward} · 弹药 +12`);continue}n.audio.beep(740,.09,"sine",.13,980),n.ui.toast(`检查点 ${s.cpIndex}/${s.cps.length} 通过`,"event")}if(s.rival){const l=s.cps[Math.min(s.rivalIndex,s.cps.length-1)];if(l)if(Math.hypot(s.rival.pos.x-l.x,s.rival.pos.z-l.z)<15){if(s.rivalIndex++,s.rivalIndex>=s.cps.length){this._finish(s,!1,"银色 STINGRAY R 抢先冲过了终点……");continue}}else n.vehicles.aiDrive(s.rival,e,l,{maxSpeed:s.rival.rivalMax||23});s.rival.along=s.rival.along}s.age>s.timeout&&this._finish(s,!1,"时间到！银色 STINGRAY R 赢得了这次街头赛")}}}for(let s=this.active.length-1;s>=0;s--)this.active[s].done&&this.active.splice(s,1)}getMarkers(){const e=[];for(const t of this.active)if(!t.done){if(t.type==="race"&&t.phase==="racing"){const n=t.cps[Math.min(t.cpIndex,t.cps.length-1)];n&&e.push({id:"ev"+t.id,x:n.x,z:n.z,r:8,color:8386011,kind:"event",label:`检查点 ${Math.min(t.cpIndex+1,t.cps.length)}/${t.cps.length}`,beam:24,primary:!1})}else if(t.type==="purse")t.mugger&&t.mugger.active&&e.push({id:"ev"+t.id,x:t.mugger.x,z:t.mugger.z,r:2.2,color:t.color,kind:"event",label:"追上抢包贼",beam:14});else if((t.type==="shakedown"||t.type==="race"||t.type==="duffel")&&(e.push({id:"ev"+t.id,x:t.x,z:t.z,r:t.type==="duffel"?2.3:6,color:t.color,kind:"event",label:t.label,beam:16}),t.type==="shakedown"&&t.started))for(const n of t.thugs)n.active&&n.state!=="dead"&&n.hp>0&&e.push({id:"ev"+t.id+"t"+n.idx,x:n.x,z:n.z,r:1.3,color:16732014,kind:"enemy",label:"打手",no3d:!0})}return e}getCountdownInfo(){for(const e of this.active)if(e.type==="race"&&e.phase==="racing")return e.cps[Math.min(e.cpIndex,e.cps.length-1)],{label:`街头赛 · 检查点 ${Math.min(e.cpIndex+1,e.cps.length)}/${e.cps.length}`,time:Math.max(0,Math.ceil(e.timeout-e.age)),rival:e.rivalIndex};return null}}const ss={x:-460,z:224,r:4.8},vl=4500,yl=1e3,Gs=4,Q0=42,em=[0,4500,7e3,12e3],tm=[0,1e3,1500,3e3],Sl=[0,72,92,112];class nm{constructor(e){this.game=e,this.bank=e.city.landmarks.bank,this.phase="idle",this.stage=null,this.cooldown=0,this.guards=[],this.tellers=[],this.customers=[],this.staff=[],this.vaultProgress=0,this.vaultOpened=0,this.vaultDoorAnim=0,this.lootCarrying=!1,this.runs=0,this.startedAt=0,this.holdKey=!1,this.tier=1,this.lootAmount=vl,this.escapeBonus=yl,this._makeLootBag(),this._initStaff()}_makeLootBag(){const e=new ft,t=new z(new Z(.42,.36,.24),new te({color:2959414,roughness:.68,metalness:.08}));e.add(t);const n=new Be({color:16764771,toneMapped:!1}),i=new z(new Z(.075,.38,.255),n);e.add(i);const s=new z(new Z(.43,.04,.255),n);e.add(s),e.position.set(0,1.02,-.26),e.rotation.x=.12,e.visible=!1,this.game.pRoot.add(e),this.lootBag=e}_dummyEdge(){return this.game.city.edges[0]}_makeStaffPed(e,t,n,i,s,a,o={}){const l=this.game.peds.spawnAt({x:e,z:t,heading:n,state:"idle",idleTimer:1e9,style:i,role:"bank",reserved:!0,title:s,hp:a,edge:this._dummyEdge(),dir:1,side:1,along:0,...o});return l?(l.edge=this._dummyEdge(),l.idleTimer=1e9,l.state="idle",l.reserved=!0,l.role="bank",l.bankRole=i,l.bankHome={x:e,z:t,h:n},l.speed=0,l):null}_initStaff(){this._clearStaff();const e=this.bank.staff;this.guards=e.guards.map(t=>this._makeStaffPed(t.x,t.z,t.h,"guard","银行保安",72,{hasGun:!0})).filter(Boolean),this.tellers=e.tellers.map(t=>this._makeStaffPed(t.x,t.z,t.h,"teller","银行出纳",46,{hasGun:!1})).filter(Boolean),this.customers=e.customers.map(t=>this._makeStaffPed(t.x,t.z,t.h,"civ","银行顾客",42,{hasGun:!1})).filter(Boolean),this.staff=[...this.guards,...this.tellers,...this.customers];for(const t of this.guards)t.hasGun=!0}_clearStaff(){for(const e of[...this.staff||[],...this.guards||[],...this.tellers||[],...this.customers||[]])e&&e.active&&this.game.peds.deactivate(e);this.staff=[],this.guards=[],this.tellers=[],this.customers=[]}reset(){this.phase="idle",this.stage=null,this.cooldown=0,this.vaultProgress=0,this.vaultOpened=0,this.vaultDoorAnim=0,this.lootCarrying=!1,this.holdKey=!1,this.lootBag&&(this.lootBag.visible=!1),this._initStaff(),this._syncVaultDoor()}isInsideLobby(e,t){const n=this.bank.lobby;return e>n.minX+.25&&e<n.maxX-.25&&t>n.minZ+.15&&t<n.maxZ-.25}_playerInside(){const e=this.game.player;return this.isInsideLobby(e.x,e.z)}_aliveGuards(){return this.guards.filter(e=>e&&e.active&&e.state!=="dead"&&e.hp>0).length}interactKey(){const e=this.game,t=e.player;return e.state!=="playing"||!t.alive||e.vehicles.current?!1:this.phase==="idle"&&this.cooldown<=0&&this._playerInside()?(this.startHeist("robbery"),!0):!1}notifyGunfireInside(){this.phase==="idle"&&this.cooldown<=0&&this.game.player.alive&&!this.game.vehicles.current&&this._playerInside()&&this.startHeist("gunfire")}_storyTier(){const e=this.game.missions;return Math.max(1,Math.min(3,e?.active?.def?.heistTier||Math.min(3,1+(e?.index||0))))}onStoryAccepted(){this.phase==="cooldown"&&(this.phase="idle",this.stage=null,this.cooldown=0,this.vaultProgress=0,this.vaultOpened=0,this.lootCarrying=!1,this.holdKey=!1,this._initStaff(),this.game.ui.lastHeistSig="",this.game.ui.lastPromptSig="")}_wakeGuard(e){!e||!e.active||e.state==="dead"||e.hp<=0||(e.style="thug",e.isEnemy=!0,e.aggro=!0,e.hasGun=!0,e.state="combat",e.role="bankGuard",e.reserved=!0,e.edge=this._dummyEdge(),e.shootTimer=.75+Math.random()*.8,e.strafeTimer=0,e.strafe=0)}_spawnReinforcements(e){if(e<=1)return;const t=e>=3?[[-330,4],[-302,5],[-316,2]]:[[-327,4],[-303,5]],n=Sl[e];for(const[i,s]of t){const a=this._makeStaffPed(i,s,0,"guard",e>=3?"重装保安":"特勤保安",n,{hasGun:!0});a&&(this.guards.push(a),this.staff.push(a))}}startHeist(e="robbery"){if(this.phase!=="idle"||this.cooldown>0)return!1;const t=this.game;if(!t.player.alive||t.vehicles.current)return!1;this.tier=this._storyTier(),this.lootAmount=em[this.tier]||vl,this.escapeBonus=tm[this.tier]||yl,this.phase="active",this.stage="guards",this.vaultProgress=0,this.vaultOpened=0,this.lootCarrying=!1,this.startedAt=performance.now()/1e3,this.runs++,this._spawnReinforcements(this.tier);for(const s of this.guards)!s||!s.active||s.state==="dead"||s.hp<=0||(this.tier>1&&(s.hp=s.maxHp=Sl[this.tier],this.tier>=3&&(s.title="重装保安")),this._wakeGuard(s));t.peds.panic(-315,10,45,"player");for(const s of[...this.tellers,...this.customers])s&&s.active&&s.state!=="dead"&&s.state!=="flee"&&(s.state="flee",s.fleeTimer=6+Math.random()*3,s.fleeAngle=Math.atan2(s.x-315,s.z+10)+(Math.random()-.5),s.speed=s.runSpeed,s.fleeThreat="player");t.addWanted(this.tier>=3?3:2,"银行抢劫警报"),t.audio.bankAlarm(),t.firstPerson||t.toggleView(!0,!0);const i=this.guards.filter(s=>s.active&&s.state!=="dead"&&s.hp>0).length;return t.ui.banner("THE HEIST","抢银行 · 港湾第一银行","第一人称抢劫 · 按住右键瞄准，左键开火 · V 切换视角","gold",3200),t.ui.toast(e==="gunfire"?"枪声惊动了大堂 · 银行抢劫开始！":`抢劫开始 · 先击倒大堂里的 ${i} 名持枪保安`,"event",3200),t.ui.lastHeistSig="",t.ui.lastPromptSig="",t.shake=Math.min(.5,t.shake+.12),!0}update(e,t){const n=this.game,i=n.player,s=this.bank;if(this.vaultDoorAnim+=((this.vaultOpened?1:0)-this.vaultDoorAnim)*(1-Math.exp(-3.8*e)),this._syncVaultDoor(),this.lootBag&&(this.lootBag.visible=this.lootCarrying&&!n.firstPerson&&!n.vehicles.current),this.phase==="cooldown"){this.cooldown=Math.max(0,this.cooldown-e),this.cooldown<=0&&(this.phase="idle",this.stage=null,this._initStaff(),n.ui.toast("港湾第一银行重新开门 · 保安换班完毕，可以再次“光顾”","info",3e3),n.ui.lastHeistSig="",n.ui.lastPromptSig="");return}if(this.phase==="active")if(this.stage==="guards")this._aliveGuards()===0&&(this.stage="vault",this.vaultProgress=0,n.audio.beep(680,.1,"sine",.12,940),n.ui.toast("大堂已控制！去后墙右侧的金色圆形金库大门，靠近后按住 E 撬开金库","event-ok",4200),n.ui.lastHeistSig="",n.ui.lastPromptSig="");else if(this.stage==="vault"){const a=s.vault.position||s.vault,o=Math.hypot(i.x-a.x,i.z-a.z),l=n.keys.has("KeyE")&&!n.vehicles.current&&i.onFoot&&i.alive&&n.state==="playing";this.holdKey=l,l&&o<=(s.vault.r||3.4)?(this.vaultProgress+=e,this.vaultProgress>=Gs&&this._openVault()):this.vaultProgress=Math.max(0,this.vaultProgress-e*.35)}else this.stage==="escape"&&!n.vehicles.current&&i.alive&&Math.hypot(i.x-ss.x,i.z-ss.z)<=ss.r&&this._complete()}_syncVaultDoor(){const e=this.bank,t=this.vaultDoorAnim;e.vaultDoor&&(e.vaultDoor.position.x=e.vault.x+t*3.9),e.vaultWheel&&(e.vaultWheel.rotation.z=t*12.5)}_openVault(){if(this.stage!=="vault")return;const e=this.game;this.stage="escape",this.vaultOpened=1,this.vaultProgress=Gs,this.lootCarrying=!0,e.audio.vaultOpen(),e.audio.bankAlarm(),e.audio.cash(),e.giveMoney(this.lootAmount,!0),e.addWanted(2,"金库被洗劫"),e.ui.toast(`金库打开！+$${this.lootAmount.toLocaleString("en-US")} 已装进钱袋 · 把钱袋送到 CASA RICO 后院，奖金 +$${this.escapeBonus.toLocaleString("en-US")}`,"good",5200),e.ui.lastHeistSig="",e.ui.lastPromptSig="",e.shake=Math.min(.6,e.shake+.18)}_complete(){if(this.phase!=="active")return;const e=this.game,t=Math.max(0,Math.round(performance.now()/1e3-this.startedAt));this.phase="cooldown",this.stage=null,this.cooldown=Q0,this.lootCarrying=!1,this.vaultOpened=0,this.vaultProgress=0,e.giveMoney(this.escapeBonus,!0),e.stats.heists=(e.stats.heists||0)+1,e.audio.success(),e.audio.cash(),e.ui.heistComplete({runs:e.stats.heists,loot:this.lootAmount,bonus:this.escapeBonus,time:t}),e.missions?.onHeistComplete&&e.missions.onHeistComplete({tier:this.tier,time:t,loot:this.lootAmount,bonus:this.escapeBonus}),e.ui.lastHeistSig="",e.ui.lastPromptSig="",this._clearStaff(),e.saveGame()}onPlayerWasted(){if(this.phase!=="active")return;const e=this.game;this.phase="cooldown",this.stage=null,this.cooldown=24,this.lootCarrying=!1,this.vaultOpened=0,this.vaultProgress=0,this._clearStaff(),e.ui.lastHeistSig="",e.ui.lastPromptSig="",e.ui.toast("抢银行失败 · 钱袋丢了，银行正在重新布防","bad",3200)}getPrompt(){const e=this.game,t=e.player;if(e.vehicles.current||!t.alive)return null;const n=this._playerInside();if(this.phase==="idle"&&this.cooldown<=0&&n)return{key:"E",text:"开始抢劫 · 控制港湾第一银行大堂"};if(this.phase!=="active")return null;if(this.stage==="guards"&&n)return{key:"左键",text:"开火射击 · 右键瞄准 · 击倒大堂里的持枪保安"};if(this.stage==="vault"){const i=this.bank.vault;if(Math.hypot(t.x-i.x,t.z-i.z)<=(i.r||3.4)){const s=Math.min(100,Math.floor(this.vaultProgress/Gs*100));return{key:"E",text:this.holdKey?`正在撬金库… ${s}%`:"按住 E · 撬开金库大门"}}}return null}getMarkers(){const e=[],t=this.bank;if(this.phase==="idle"&&this.cooldown<=0)e.push({id:"heist-main",x:t.entrance.x,z:t.entrance.z,r:3.6,color:11967487,kind:"heist",label:"港湾第一银行 · 可抢劫",beam:19});else if(this.phase==="active")if(this.stage==="guards"){for(const n of this.guards)n&&n.active&&n.state!=="dead"&&n.hp>0&&e.push({id:"heist-g"+n.idx,x:n.x,z:n.z,r:1.4,color:16732014,kind:"enemy",label:"银行保安",no3d:!0});this._playerInside()||e.push({id:"heist-main",x:t.entrance.x,z:t.entrance.z,r:3.6,color:11967487,kind:"heist",label:"港湾第一银行",beam:19})}else this.stage==="vault"?e.push({id:"heist-main",x:t.vault.x,z:t.vault.z,r:2.8,color:16765286,kind:"heist",label:"金库大门 · 按住 E",beam:19}):this.stage==="escape"&&e.push({id:"heist-main",x:ss.x,z:ss.z,r:4.4,color:8386011,kind:"heist",label:"CASA RICO 后院 · 交赃款",beam:23});return e}getHud(){if(this.phase!=="active")return null;const e=this.tier>=3?"终章 · 最后金库":this.tier===2?"银行抢劫 · 加息":"银行抢劫";if(this.stage==="guards"){const t=this._aliveGuards(),n=Math.max(1,this.guards.length);return{stage:1,title:"港湾第一银行",en:"HARBOR FIRST BANK",tag:e,objective:`控制大堂 · 击倒持枪保安 (${t} / ${n})`,detail:"右键瞄准、左键开火。利用大理石柱和柜台作掩体；保安会还击。",progressPct:null,progressLabel:`剩余保安 ${t} / ${n}`,foot:"第一人称 · V 切换视角"}}if(this.stage==="vault"){const t=Math.max(0,Math.min(100,Math.round(this.vaultProgress/Gs*100)));return{stage:2,title:"港湾第一银行",en:"HARBOR FIRST BANK",tag:e,objective:"撬开金库大门",detail:"走到后墙右侧金色圆形金库门前，按住 E 撬锁。松手进度会缓慢回落。",progressPct:t,progressLabel:`金库破解 ${t}%`,foot:`赃款 $${this.lootAmount.toLocaleString("en-US")} + 撤离奖金 $${this.escapeBonus.toLocaleString("en-US")}`}}return this.stage==="escape"?{stage:3,title:"港湾第一银行",en:"HARBOR FIRST BANK",tag:`${e} · 撤离`,objective:"带着钱袋突围 · 送到 CASA RICO 后院",detail:"通缉拉满！甩开或冲过警车，步行把钱袋送进小哈瓦那 CASA RICO 门口的金色光圈。",progressPct:100,progressLabel:`钱袋已到手 · $${this.lootAmount.toLocaleString("en-US")}`,foot:`安全送达再得 $${this.escapeBonus.toLocaleString("en-US")}`}:null}}const Ks="neon-harbor-save-v2";function zr(){try{const r=localStorage.getItem(Ks);if(!r)return null;const e=JSON.parse(r);return!e||e.version!==2?null:e}catch{return null}}const Fn=(r,e,t)=>Math.max(e,Math.min(t,r)),Wa={throttle:0,brake:0,steer:0,handbrake:!1};function Kt(r,e=.7,t=.04,n={}){return new te({color:r,roughness:e,metalness:t,...n})}class im{constructor(e,t){this.ui=e,this.audio=t,this.container=document.getElementById("viewport"),this.renderer=new y0({antialias:!0,powerPreference:"high-performance"}),this.dpr=Math.min(window.devicePixelRatio||1,1.25),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Wt,this.renderer.toneMapping=Tl,this.renderer.toneMappingExposure=.96,this.renderer.domElement.tabIndex=0,this.container.appendChild(this.renderer.domElement),this.scene=new Sh,this.camera=new Zt(60,window.innerWidth/window.innerHeight,.1,3800),this.scene.add(this.camera),this.firstPerson=!1,this.fpGunKick=0,this.fpMuzzleTimer=0,this.fpWeapon=null,this.fpMuzzle=null,this.fpCarKit=null,this.state="title",this.gameStarted=!1,this.elapsed=0,this.titleFocus={x:625,z:-90},this.camera.position.set(630,6.8,-172),this.camera.lookAt(609,4.6,-85),this.camYaw=-Math.PI/2+.18,this.camPitch=.22,this.aiming=!1,this.shake=0,this.keys=new Set,this.input={fire:!1,aim:!1},this.dragging=!1,this.pointerLocked=!1,this.hadPointer=!1,this.pointerLockFailed=!1,this.money=500,this.ammo=72,this.wantedLevel=0,this.heat=0,this.heatTimer=0,this.lastWantedChange=0,this.lastPoliceSpawn=0,this.stats={missionsDone:0,kills:0,carjacks:0,earned:0,eventsDone:0,timePlayed:0},this.saveTimer=0,this.noAmmoTimer=0,this.shootCooldown=0,this.intimidateTimer=0,this.pendingCrime=0,this.pendingCrimeReasons=[],this.saveDirty=!1,this.saveDelay=0,this.lastPlayerGunCrime=-99,this.lastTrafficCrime=-99,this.respawnTimer=0,this.fpsAccum=0,this.fpsFrames=0,this.qualityLevel=1,this.lastDistrictCheck=0,this.player={x:-462,z:216,heading:Math.PI/2,vx:0,vz:0,speed:0,health:100,armor:50,alive:!0,onFoot:!0,jumpY:0,vy:0,onGround:!0,animPhase:0,hurtCooldown:0,invulnerable:0,alertTimer:0,moveSpeed:0,deadAt:0},this._initInput(),this.city=new L0(this.scene),this.vehicles=new G0(this),this.peds=new K0(this),this.missions=new j0(this),this.events=new J0(this),e.bindGame(this),this._buildPlayerMesh(),this._buildFirstPersonModels(),this.heist=new nm(this),this._buildMarkers(),this.effects=[],this.vehicles.init(),this._warmupPoliceShaders();for(let n=0;n<64;n++)this.peds.spawnCivNear(this.titleFocus.x,this.titleFocus.z,10,102);window.addEventListener("resize",()=>this._resize())}_initInput(){const e=this.renderer.domElement;window.addEventListener("keydown",t=>this._onKeyDown(t)),window.addEventListener("keyup",t=>this.keys.delete(t.code)),e.addEventListener("mousedown",t=>this._onMouseDown(t)),window.addEventListener("mouseup",t=>this._onMouseUp(t)),e.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("mousemove",t=>this._onMouseMove(t)),document.addEventListener("pointerlockchange",()=>{const t=document.pointerLockElement===e;this.pointerLocked=t,t?(this.hadPointer=!0,this.pointerLockFailed=!1,this.ui.setDragHint(!1)):this.state==="playing"&&this.hadPointer&&this.pause()}),document.addEventListener("pointerlockerror",()=>{this.pointerLockFailed=!0,this.hadPointer=!1,this.pointerLocked=!1,this.state==="playing"&&this.ui.setDragHint(!0)}),window.addEventListener("blur",()=>this._clearHeldInput()),window.addEventListener("beforeunload",()=>{this.gameStarted&&this.saveGame()})}_clearHeldInput(){this.keys.clear(),this.input.fire=!1,this.input.aim=!1,this.dragging=!1}requestLock(){const e=this.renderer.domElement;if(!e.requestPointerLock){this.pointerLockFailed=!0,this.ui.setDragHint(!0);return}try{const t=e.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{this.pointerLockFailed=!0,this.hadPointer=!1,this.pointerLocked=!1,this.state==="playing"&&this.ui.setDragHint(!0)})}catch{this.pointerLockFailed=!0,this.ui.setDragHint(!0)}}_onKeyDown(e){if(e.code==="Escape"){this.state==="playing"&&!this.pointerLocked&&(this.pause(),e.preventDefault());return}if(e.code==="KeyP"){this.state==="playing"?(this.pause(),e.preventDefault()):this.state==="paused"&&(this.resume(),e.preventDefault());return}if(this.state==="playing"&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),!e.repeat))switch(e.code){case"KeyF":this.onInteract();break;case"KeyT":this.onPhoneKey();break;case"KeyR":this.cycleRadio();break;case"KeyH":this.horn();break;case"KeyG":this.rescueVehicle();break;case"KeyM":this.toggleMute();break;case"KeyV":this.toggleView();break;case"KeyE":this.heist&&this.heist.interactKey();break;case"Space":!this.vehicles.current&&this.player.alive&&this.player.onGround&&(this.player.vy=6.25,this.player.onGround=!1,this.audio.beep(160,.06,"sine",.05,220));break}}_onMouseDown(e){if(this.state!=="playing")return;const t=document.pointerLockElement===this.renderer.domElement;e.button===0&&(this.input.fire=!0,!t&&this.pointerLockFailed&&this.ui.setDragHint(!0)),e.button===2&&(this.input.aim=!0,t||(this.dragging=!0))}_onMouseUp(e){e.button===0&&(this.input.fire=!1),e.button===2&&(this.input.aim=!1,this.dragging=!1)}_onMouseMove(e){if(this.state!=="playing"||!this.player.alive||this.vehicles.current)return;if(document.pointerLockElement===this.renderer.domElement||this.pointerLocked||this.dragging){const n=e.movementX||0,i=e.movementY||0;this.camYaw-=n*.00225,this.camPitch=Fn(this.camPitch+i*.0019,-.32,.95)}}_buildPlayerMesh(){const e=(I,U=.7,B=.03,W={})=>Kt(I,U,B,W),t=e(15787478,.74),n=e(2011056,.75),i=e(1845572,.78),s=e(15986407,.6),a=e(14132094,.74),o=e(1775389,.82),l=e(922658,.22,.45),c=e(15780202,.28,.72),h=e(2238261,.32,.72),d=new ft,u=new ft,f=new ft;d.add(u),u.add(f);const m=(I,U,B,W,H,q=u)=>{const V=new z(I,U);return V.position.set(B,W,H),q.add(V),V};m(new Wn(.225,.36,5,10),t,0,1.09,0,f).scale.set(1.06,1,.86),m(new Z(.2,.42,.045),n,0,1.12,.205,f);for(const I of[-1,1]){const U=m(new Z(.085,.39,.04),t,I*.135,1.14,.22,f);U.rotation.z=I*-.2}m(new Ot(.115,.013,6,16),c,0,1.4,.185,f).rotation.x=1.15,m(new St(.157,14,11),a,0,1.61,.01,f).scale.set(1,1.07,.96),m(new St(.165,12,8,0,Math.PI*2,0,Math.PI*.56),o,0,1.635,-.005,f),m(new Z(.27,.075,.06),l,0,1.64,.135,f),m(new Z(.05,.02,.025),l,0,1.635,.168,f);const p=I=>{const U=new ft;U.position.set(I*.115,.81,0),u.add(U);const B=new z(new Wn(.103,.5,4,8),i);B.position.y=-.36,U.add(B);const W=new z(new Z(.185,.13,.34),s);return W.position.set(0,-.755,.07),U.add(W),U},y=p(-1),_=p(1),v=I=>{const U=new ft;U.position.set(I*.305,1.365,0),f.add(U);const B=new z(new Wn(.083,.41,4,8),t);B.position.y=-.28,U.add(B);const W=new z(new Xe(.088,.088,.08,8),n);W.position.y=-.49,U.add(W);const H=new z(new St(.082,8,7),a);return H.position.y=-.565,U.add(H),U},w=v(-1),T=v(1),A=new ft;A.position.set(0,-.59,.03),A.rotation.x=Math.PI/2,T.add(A);const C=new z(new Z(.06,.085,.28),h);C.position.set(0,.02,.14),A.add(C);const S=new z(new Z(.058,.17,.07),h);S.position.set(0,-.09,-.02),S.rotation.x=-.24,A.add(S);const M=new z(new St(.038,6,5),new Be({color:16770726,toneMapped:!1}));M.position.set(0,.02,.29),A.add(M);const R=new z(new un(.42,16),new Be({color:526614,transparent:!0,opacity:.32,depthWrite:!1}));R.rotation.x=-Math.PI/2,R.position.y=.025,d.add(R),this.scene.add(d),this.pRoot=d,this.pBody=u,this.pTorso=f,this.pLegL=y,this.pLegR=_,this.pArmL=w,this.pArmR=T,this.pGun=A,this.pShadow=R,this.pRoot.position.set(this.player.x,.07,this.player.z)}_buildFirstPersonModels(){const e=Kt(2435898,.28,.78),t=Kt(7503250,.22,.86),n=Kt(14132094,.72),i=Kt(15787478,.76),s=Kt(2011056,.75),a=Kt(1316900,.62,.18),o=new ft,l=(S,M,R,I,U,B=0,W=0,H=0,q=o)=>{const V=new z(S,M);return V.position.set(R,I,U),V.rotation.set(B,W,H),q.add(V),V};l(new Z(.05,.062,.32),e,0,.018,-.17),l(new Z(.06,.04,.3),t,0,.064,-.155),l(new Z(.014,.018,.025),t,0,.092,-.292),l(new Z(.058,.05,.04),e,0,.018,-.345),l(new Z(.06,.17,.09),a,0,-.08,.01,-.27),l(new Ot(.045,.009,6,14),e,0,-.035,-.04,0,0,0).rotation.x=Math.PI/2,l(new Z(.086,.095,.12),n,0,-.084,.055,-.2),l(new Z(.04,.045,.085),n,-.046,-.04,.045,-.1,0,-.35),l(new Z(.125,.125,.46),i,.04,-.24,.32,.28,-.04,.06),l(new Z(.132,.132,.065),s,.032,-.165,.16,.28,-.04,.06);const c=new z(new St(.07,7,6),new Be({color:16771242,toneMapped:!1,transparent:!0,opacity:.95}));c.position.set(0,.02,-.39),c.scale.set(1.4,1.4,2.2),c.visible=!1,o.add(c),o.position.set(.26,-.235,-.54),o.visible=!1,this.camera.add(o),this.fpWeapon=o,this.fpMuzzle=c;const h=new ft,d=Kt(16777215,.52,.22,{emissive:1118481,emissiveIntensity:.1}),u=new z(new Z(1,1,1),d);u.scale.set(1.65,.07,1.5),u.position.set(0,.92,1.22),h.add(u);const f=Kt(2830660,.56,.22,{emissive:790555,emissiveIntensity:.4}),m=new z(new Z(1,1,1),f);m.scale.set(1.56,.16,.36),m.position.set(0,.94,.47),h.add(m);const x=Kt(6309952,.48,.22,{emissive:2758674,emissiveIntensity:.45}),g=new ft;g.position.set(.36,.95,.57),g.rotation.x=-.66,g.scale.setScalar(.92),h.add(g);const p=new z(new Ot(.145,.019,8,24),x);g.add(p);const y=new z(new Z(.265,.026,.022),x);g.add(y);const _=new z(new Z(.026,.26,.022),x);g.add(_);const v=new z(new Z(.075,.075,.032),Kt(7766426,.3,.7));g.add(v);const w=new z(new Z(.38,.14,.045),Kt(724761,.6,.12));w.position.set(.36,1.005,.3),w.rotation.x=-.33,h.add(w);for(const[S,M]of[[.295,5632214],[.43,16762716]]){const R=new z(new un(.047,10),new Be({color:M,toneMapped:!1,side:yt}));R.position.set(S,1.008,.273),R.rotation.x=-.33,h.add(R);const I=new z(new Z(.008,.05,.012),new Be({color:724761,toneMapped:!1}));I.position.set(S-.01,1.01,.265),I.rotation.z=.6,h.add(I)}const T=Kt(1251106,.6,.15),A=new z(new Z(.64,.016,.026),T);A.position.set(-.28,.975,.705),A.rotation.z=.08,A.rotation.y=-.18,h.add(A);const C=new z(new Z(.64,.016,.026),T);C.position.set(.3,.975,.705),C.rotation.z=.08,C.rotation.y=.18,h.add(C),h.visible=!1,h.frustumCulled=!1,this.scene.add(h),this.fpCarKit={group:h,hood:u,hoodMat:d,dash:m,wheel:g}}toggleView(e=null,t=!1){if(this.state!=="playing"||!this.player.alive)return;const n=typeof e=="boolean"?e:!this.firstPerson;n!==this.firstPerson&&(this.firstPerson=n,this.camSnap=!0,this.fpGunKick=0,this.fpMuzzleTimer=0,this.ui.lastPromptSig="",this.audio.beep(n?640:460,.06,"sine",.06,n?820:380),t||this.ui.toast(`视角 · ${n?"第一人称":"第三人称"}（V 键随时切换）`,"info",1500))}_restoreFirstPersonVisibility(){if(this.fpWeapon&&(this.fpWeapon.visible=!1),this.fpMuzzle&&(this.fpMuzzle.visible=!1),this.fpCarKit&&(this.fpCarKit.group.visible=!1),this.vehicles)for(const e of this.vehicles.vehicles)e.body.visible=!0}_updateFpViewModel(e,t){const n=this.player,i=this.vehicles.current,s=this.firstPerson&&n.alive;this.fpMuzzleTimer=Math.max(0,(this.fpMuzzleTimer||0)-e),this.fpGunKick*=Math.exp(-13*e),this.fpGunKick<.006&&(this.fpGunKick=0);const a=s&&!i;if(this.fpWeapon.visible=a,a){const l=this.aiming,c=Fn(n.moveSpeed/6,0,1),h=n.moveSpeed>.3?Math.sin(n.animPhase*2)*.007*c:Math.sin(t*1.5)*.0025,d=n.moveSpeed>.3?Math.sin(n.animPhase)*.009*c:0,u=l?.02:.25,f=l?-.17:-.235,m=l?-.44:-.54;this.fpWeapon.position.set(u+d,f+h-this.fpGunKick*.02,m+this.fpGunKick*.075),this.fpWeapon.rotation.x=.02+this.fpGunKick*.22,this.fpWeapon.rotation.y=-.03+d*1.2,this.fpWeapon.rotation.z=(l?.11:.035)+d*1.8,this.fpMuzzle.visible=this.fpMuzzleTimer>0}else this.fpMuzzle&&(this.fpMuzzle.visible=!1);for(const l of this.vehicles.vehicles){const c=s&&i===l;l.body.visible===c&&(l.body.visible=!c)}const o=this.fpCarKit;o.group.visible=s&&!!i,s&&i&&(o.group.position.set(i.pos.x,i.pos.y,i.pos.z),o.group.rotation.y=i.heading,o.hood.scale.x=i.cfg.w*.87,o.hoodMat.color.setHex(i.color),o.wheel.rotation.z=-i.steerInput*.9)}_updatePlayerVisual(e,t){const n=this.player;if(this.vehicles.current||!n.alive||this.firstPerson){this.pRoot.visible=!1;return}this.pRoot.visible=!0;const s=n.animPhase,a=n.moveSpeed>.25,o=Fn(n.moveSpeed/6,0,1),l=a?.62+o*.22:0,c=Math.sin(s)*l,h=this.aiming;a&&(n.animPhase+=e*n.moveSpeed*(2.25+o*.35)),this.pLegL.rotation.x=a?c:h?-.13:0,this.pLegR.rotation.x=a?-c:h?.13:0,this.pLegL.rotation.z=-.03,this.pLegR.rotation.z=.03,h?(this.pArmR.rotation.x=-1.52+this.camPitch*.6,this.pArmR.rotation.z=-.06,this.pArmL.rotation.x=-1.3+this.camPitch*.45,this.pArmL.rotation.z=.28,this.pTorso.rotation.x=.05,this.pTorso.rotation.y=.16):(this.pArmL.rotation.x=a?-c*.72:Math.sin(t*1.7)*.025,this.pArmR.rotation.x=a?c*.72:-.1+Math.sin(t*1.4)*.025,this.pArmL.rotation.z=.07,this.pArmR.rotation.z=-.07,this.pTorso.rotation.x=a?.06+o*.1:.015,this.pTorso.rotation.y=a?Math.sin(s)*.045:0);const d=a?Math.abs(Math.sin(s))*.028*(.5+o):Math.sin(t*1.7)*.008;n.onGround||(this.pLegL.rotation.x=-.55,this.pLegR.rotation.x=.28,this.pArmL.rotation.x=-.5),this.pGun.visible=!0,this.pRoot.position.set(n.x,.07+d+n.jumpY,n.z),this.pRoot.rotation.y=n.heading,this.pShadow.position.y=.028-n.jumpY,this.pShadow.scale.setScalar(Fn(1-n.jumpY*.12,.6,1))}_buildMarkers(){this.markerVisuals=[];const e=new Xe(.7,1,24,20,1,!0),t=new Ot(1,.075,6,40);t.rotateX(Math.PI/2);const n=new un(.95,36);n.rotateX(-Math.PI/2);const i=new qr(.44,0),s=new Ot(.72,.035,6,28);s.rotateX(Math.PI/2);for(let a=0;a<10;a++){const o=new ft;o.visible=!1,this.scene.add(o);const l=new Be({color:16765286,transparent:!0,opacity:.14,depthWrite:!1,side:yt,blending:ri,toneMapped:!1}),c=new Be({color:16765286,transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1,side:yt}),h=new Be({color:16765286,transparent:!0,opacity:.13,depthWrite:!1,toneMapped:!1,side:yt,blending:ri}),d=new Be({color:16765286,toneMapped:!1}),u=new z(e,l);u.position.y=12,o.add(u);const f=new z(n,h);f.position.y=.12,o.add(f);const m=new z(t,c);m.position.y=.14,o.add(m);const x=new z(i,d);x.position.y=4,o.add(x);const g=new z(s,c);g.position.y=4,o.add(g),this.markerVisuals.push({grp:o,beam:u,disc:f,ring:m,icon:x,halo:g,beamM:l,ringM:c,discM:h,iconM:d,color:-1})}}_syncMarkers(e,t){let n=0;for(const i of e){if(i.no3d||n>=this.markerVisuals.length)continue;const s=this.markerVisuals[n++];s.grp.visible=!0,s.grp.position.set(i.x,.09,i.z),s.color!==i.color&&(s.color=i.color,s.beamM.color.setHex(i.color),s.ringM.color.setHex(i.color),s.discM.color.setHex(i.color),s.iconM.color.setHex(i.color));const a=i.r||4,o=1+.045*Math.sin(t*3.2+n);s.ring.scale.setScalar(a*o),s.disc.scale.setScalar(a),s.beam.scale.set(a*.82,1,a*.82),s.beamM.opacity=.105+.035*Math.sin(t*2.3+n),s.icon.position.y=4.1+Math.sin(t*2.1+n)*.35,s.icon.rotation.y=t*1.8+n,s.halo.position.y=s.icon.position.y,s.halo.rotation.z=t*.8+n,s.halo.scale.setScalar(1+.06*Math.sin(t*3+n))}for(let i=n;i<this.markerVisuals.length;i++)this.markerVisuals[i].grp.visible=!1}_spawnExplosion(e){const t=new Be({color:16754253,transparent:!0,opacity:.9,depthWrite:!1,blending:ri,toneMapped:!1}),n=new z(new St(1,16,12),t);n.position.set(e.x,1.2,e.z),this.scene.add(n);const i=new Be({color:16766593,transparent:!0,opacity:.8,depthWrite:!1,side:yt,blending:ri,toneMapped:!1}),s=new z(new Ot(1,.045,6,36),i);s.position.set(e.x,.35,e.z),s.rotation.x=Math.PI/2,this.scene.add(s),this.effects.push({mesh:n,mat:t,life:.55,max:.55,ring:s,ringMat:i})}_updateEffects(e){for(let t=this.effects.length-1;t>=0;t--){const n=this.effects[t];n.life-=e;const i=Fn(1-n.life/n.max,0,1);n.mesh.scale.setScalar(.7+i*8.5),n.mat.opacity=(1-i)*.85,n.mesh.position.y=1.2+i*2.2,n.ring.scale.setScalar(1+i*13),n.ringMat.opacity=(1-i)*.78,n.life<=0&&(this.scene.remove(n.mesh),this.scene.remove(n.ring),n.mesh.geometry.dispose(),n.mat.dispose(),n.ring.geometry.dispose(),n.ringMat.dispose(),this.effects.splice(t,1))}}isInCar(){return!!this.vehicles.current}getTrafficFocus(){if(this.state==="title")return this.titleFocus;const e=this.vehicles?.current;return e?{x:e.pos.x,z:e.pos.z}:{x:this.player.x,z:this.player.z}}getPlayerPos(){if(this.state==="title")return this.titleFocus;const e=this.vehicles?.current;return e?{x:e.pos.x,z:e.pos.z}:{x:this.player.x,z:this.player.z}}getPlayerAimPoint(){const e=this.vehicles.current;return e?{x:e.pos.x,y:.85,z:e.pos.z}:{x:this.player.x,y:1.15+this.player.jumpY,z:this.player.z}}getPoliceTargetFor(e){const t=this.getPlayerPos(),n=this.vehicles.current;return n?{x:n.pos.x+n.vel.x*.28,z:n.pos.z+n.vel.z*.28}:{x:t.x,z:t.z}}say(e,t,n=4){this.ui.say(e,t,n)}saveGame(){if(this.gameStarted)try{localStorage.setItem(Ks,JSON.stringify({version:2,money:Math.max(0,Math.round(this.money)),missionIndex:this.missions.index,storyDone:this.missions.storyDone,ammo:this.ammo,armor:Math.round(this.player.armor),stats:this.stats,savedAt:Date.now()}))}catch{}}giveMoney(e,t=!1){this.money=Math.max(0,this.money+e),e>0&&(this.stats.earned+=e),this.ui.cashBump(),t||this.ui.toast(e>=0?`+$${e.toLocaleString("en-US")}`:`-$${Math.abs(e).toLocaleString("en-US")}`,e>=0?"good":"bad",2200),this.ui.cashShown=-1,this._scheduleSave()}_scheduleSave(){this.saveDirty=!0,this.saveDelay=1.4}_queueCrime(e,t){this.state!=="playing"||!this.player.alive||(this.pendingCrime=Math.min(6,this.pendingCrime+e),t&&!this.pendingCrimeReasons.includes(t)&&this.pendingCrimeReasons.push(t))}_flushCrime(){if(this.pendingCrime<=0)return;const e=this.pendingCrime,t=this.pendingCrimeReasons.splice(0);this.pendingCrime=0,this.state==="playing"&&this.player.alive&&this.addWanted(e,t.slice(0,2).join(" · ")||"目击犯罪")}addAmmo(e){this.ammo=Math.min(180,this.ammo+e),this.ui.lastAmmo=-1}restorePlayer(e,t){this.player.health=Math.min(100,this.player.health+e),this.player.armor=Math.min(100,this.player.armor+t),this.ui.lastHp=-1,this.ui.lastAr=-1}addWanted(e,t=""){if(this.state!=="playing"||!this.player.alive)return;const n=this.wantedLevel;this.wantedLevel=Math.min(5,this.wantedLevel+e),this.heat=0,this.lastWantedChange=performance.now()/1e3,this.pendingCrime=0,this.pendingCrimeReasons.length=0,this.wantedLevel>n&&(this.vehicles.spawnPolice(this.wantedLevel),this.lastPoliceSpawn=performance.now()/1e3,this.ui.toast(`通缉等级上升 · ${t||"目击犯罪"} · ${"★".repeat(this.wantedLevel)}`,"bad",2900),this.audio.beep(330,.12,"square",.11,240))}setWanted(e){this.wantedLevel!==e&&(this.wantedLevel=e,this.heat=0,e===0?this.vehicles.releasePolice():(this.vehicles.releasePolice(),this.vehicles.spawnPolice(e)))}_updateWanted(e){if(this.wantedLevel<=0)return;const t=performance.now()/1e3,n=this.getPlayerPos();let i=1/0;for(const o of this.vehicles.police)i=Math.min(i,Math.hypot(o.pos.x-n.x,o.pos.z-n.z));for(const o of this.peds.peds)o.active&&o.style==="cop"&&o.state!=="dead"&&(i=Math.min(i,Math.hypot(o.x-n.x,o.z-n.z)));i>44||!this.player.alive?this.heat+=e:this.heat=Math.max(0,this.heat-e*.75);const a=11+this.wantedLevel*3.3;this.heat>=a?(this.wantedLevel--,this.heat=0,this.wantedLevel===0?(this.vehicles.releasePolice(),this.ui.toast("你甩掉了警察 · 通缉解除","good",2800),this.audio.beep(520,.14,"sine",.1,830)):(this.ui.toast(`通缉等级下降 · 剩余 ${this.wantedLevel} 星`,"info",2400),this.vehicles.releasePolice(),this.vehicles.spawnPolice(this.wantedLevel)),this.lastPoliceSpawn=t):this.vehicles.police.length<Math.min(4,this.wantedLevel)&&t-this.lastPoliceSpawn>4.5&&(this.vehicles.spawnPolice(this.wantedLevel),this.lastPoliceSpawn=t)}_updatePoliceFoot(e){if(this.wantedLevel<=0)return;const t=this.getEnemyTargetPos();for(const n of this.vehicles.police){if(n.deployed)continue;if(Math.hypot(n.pos.x-t.x,n.pos.z-t.z)<19&&Math.abs(n.speed)<7.5){n.deployed=!0;const s=this.wantedLevel>=3?2:1;for(let a=0;a<s;a++){const o=a===0?-1:1,l=n.pos.x+Math.cos(n.heading)*o*(n.cfg.w/2+.85)+Math.sin(n.heading)*(a?1:-1),c=n.pos.z-Math.sin(n.heading)*o*(n.cfg.w/2+.85)+Math.cos(n.heading)*(a?1:-1);this.peds.spawnEnemy(l,c,{style:"cop",hasGun:!0,title:"巡警",hp:72})}this.audio.beep(430,.08,"square",.1,620)}}}getEnemyTargetPos(){const e=this.vehicles.current;return e?{x:e.pos.x,z:e.pos.z}:{x:this.player.x,z:this.player.z}}_moveOnFoot(e){const t=this.player,n=this.keys,i=-Math.sin(this.camYaw),s=-Math.cos(this.camYaw),a=Math.cos(this.camYaw),o=-Math.sin(this.camYaw);let l=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),c=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0);const h=Math.hypot(l,c);h>0&&(l/=h,c/=h);let d=i*c+a*l,u=s*c+o*l;const f=h>0,m=(n.has("ShiftLeft")||n.has("ShiftRight"))&&!this.aiming,x=this.aiming?2.2:m?6.15:3.65,g=f?d*x:0,p=f?u*x:0,y=1-Math.exp(-(f?12:16)*e);t.vx+=(g-t.vx)*y,t.vz+=(p-t.vz)*y,t.moveSpeed=Math.hypot(t.vx,t.vz),this.aiming?(t.heading=Lt(t.heading,Math.atan2(i,s),1-Math.exp(-16*e)),f&&(t.vx*=.8,t.vz*=.8)):t.moveSpeed>.3&&(t.heading=Lt(t.heading,Math.atan2(t.vx,t.vz),1-Math.exp(-13*e))),t.onGround||(t.vy-=17.5*e,t.jumpY+=t.vy*e,t.jumpY<=0&&(t.jumpY=0,t.vy=0,t.onGround=!0));const _=t.x+t.vx*e,v=t.z+t.vz*e;if(Cn(_,v)){const w={x:_,z:v},T=li(this.city.colliders,w,.38);if(t.x=w.x,t.z=w.z,T){const A=t.vx*T.nx+t.vz*T.nz;A<0&&(t.vx-=T.nx*A,t.vz-=T.nz*A)}}else{const w=t.x+t.vx*e;Cn(w,t.z)&&(t.x=w);const T=t.z+t.vz*e;Cn(t.x,T)&&(t.z=T),t.vx*=.2,t.vz*=.2}t.alertTimer>0&&(t.alertTimer-=e)}_updateAimShoot(e){const t=this.player,n=this.vehicles.current;this.aiming=!n&&this.input.aim&&t.alive,this.ui.setCrosshair(!n&&t.alive&&(this.aiming||this.input.fire||this.firstPerson)),this.shootCooldown-=e,this.intimidateTimer-=e,this.noAmmoTimer-=e;const i=-Math.sin(this.camYaw),s=-Math.cos(this.camYaw);this.aiming&&this.intimidateTimer<=0&&(this.intimidateTimer=.32,this.peds.intimidateCone({x:t.x,z:t.z},i,s,13)),!n&&this.input.fire&&this.shootCooldown<=0&&t.alive&&(this.ammo>0?(this.ammo--,this.ui.lastAmmo=-1,this.shootCooldown=this.aiming?.19:.255,this._fireGun(i,s)):this.noAmmoTimer<=0&&(this.noAmmoTimer=1.2,this.ui.toast("弹匣空了 —— 完成任务或捡起弹药箱补充","bad",2200),this.audio.beep(140,.07,"square",.12)))}_fireGun(e,t){const n=this.player,i={x:n.x+e*.55,y:1.33+n.jumpY,z:n.z+t*.55},s=this.peds.raycast({x:n.x,z:n.z},e,t,56);let a;if(s){const l=this.aiming?42:33;this.peds.damagePed(s.ped,l,{byPlayer:!0,angle:Math.atan2(e,t)}),a={x:s.ped.x,y:1.27,z:s.ped.z}}else a={x:n.x+e*50,y:1.15,z:n.z+t*50};this.peds.tracer(i,a,16773040),this.audio.shoot(),this.fpGunKick=1,this.fpMuzzleTimer=.06,this.heist&&this.heist.notifyGunfireInside(),this.shake=Math.min(.45,this.shake+(this.aiming?.045:.075)),this.peds.panic(n.x,n.z,26,"player");const o=performance.now()/1e3;o-this.lastPlayerGunCrime>6.5&&(this.lastPlayerGunCrime=o,this.addWanted(1,"当街开火"))}_vehicleInput(){const e=this.keys;return{throttle:e.has("KeyW")||e.has("ArrowUp")?1:0,brake:e.has("KeyS")||e.has("ArrowDown")?1:0,steer:(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),handbrake:e.has("Space")}}onInteract(){if(this.state!=="playing"||!this.player.alive)return;const e=this.vehicles.current;if(e){if(Math.abs(e.speed)>7.5){this.ui.toast("车速太快 —— 先减速再下车","info",1800);return}this._exitVehicle();return}const t=this.player,n=this.vehicles.nearestEnterable(t.x,t.z,3.55);if(!n)return;const i=n.ai==="traffic"||n.ai==="police"||n.driver&&n.ai!=="parked"&&n.ai!=="wreck",s=n.ai==="police";this.vehicles.tryEnter(n).entered&&(this.player.x=n.pos.x,this.player.z=n.pos.z,this.player.heading=n.heading,this.player.vx=0,this.player.vz=0,this.player.onFoot=!1,this.player.jumpY=0,this.player.onGround=!0,this.aiming=!1,this.input.fire=!1,this.input.aim=!1,this.ui.setCrosshair(!1),this.camYaw=n.heading+Math.PI,this.camPitch=.14,this.camSnap=!0,i?(this.stats.carjacks++,this.peds.spawnCarJackVictim(n),this.audio.carjack(),this.ui.toast(`抢车成功 · ${n.name}${s?" · 你抢了一辆警车！":""}`,"good",2600),this.addWanted(s?2:1,s?"抢夺警车":"当街抢车"),this.peds.panic(n.pos.x,n.pos.z,16,"player"),this.shake=Math.min(.6,this.shake+.16),n.rivalCar=!1):(this.audio.enterCar(),this.ui.toast(`上车 · ${n.name}`,"info",1700)),this.ui.lastPromptSig="",n.isRival&&(n.isRival=!1))}_exitVehicle(){const e=this.vehicles.current;if(!e)return;const t=this.player,n=Math.sin(e.heading),i=Math.cos(e.heading),s=-Math.cos(e.heading),a=Math.sin(e.heading),o=[[-1,0],[1,0],[0,-1],[0,1]];let l=null;for(const[c,h]of o){const d=e.pos.x+s*c*(e.cfg.w/2+.85)+n*h*(e.cfg.l/2+.9),u=e.pos.z+a*c*(e.cfg.w/2+.85)+i*h*(e.cfg.l/2+.9);if(!Cn(d,u))continue;const f={x:d,z:u};if(!li(this.city.colliders,f,.38)){l={x:f.x,z:f.z};break}l||(l={x:f.x,z:f.z})}l||(l={x:e.pos.x+s*2.2,z:e.pos.z+a*2.2}),this.vehicles.releaseCurrent(),t.x=l.x,t.z=l.z,t.vx=0,t.vz=0,t.heading=e.heading,t.onFoot=!0,t.moveSpeed=0,t.jumpY=0,t.onGround=!0,this.camYaw=e.heading+Math.PI,this.camPitch=.22,this.camSnap=!0,this.audio.setEngine(!1,0,0),this.input.aim=!1,this.input.fire=!1,this.aiming=!1,this.ui.setCrosshair(!1),this.ui.lastPromptSig="",this.audio.beep(170,.07,"sine",.06,110)}onPhoneKey(){this.state==="playing"&&this.missions.offering&&!this.missions.active&&this.missions.acceptOffer()}cycleRadio(){const e=this.audio.nextStation();this.ui.setRadio(e.name),this.ui.toast(`电台切换 · ${e.name} — ${e.tag}`,"info",2200)}horn(){if(!this.vehicles.current)return;this.audio.horn();const e=this.vehicles.current;this.peds.panic(e.pos.x,e.pos.z,14,"player"),this.vehicles.hornCooldown=1.2}rescueVehicle(){const e=this.vehicles.current;if(!e)return;const t=this.city.nearestEdgePoint(e.pos.x,e.pos.z);if(!t)return;const n=this.city.lanePoint(t.edge,1,t.t*t.edge.length);e.pos.set(n.x,.03,n.z),e.heading=Math.atan2(n.dx,n.dz),e.vel.set(0,0,0),e.speed=0,e.hp=100,e.waterGuard=2,e.wrecked=!1,this.player.x=e.pos.x,this.player.z=e.pos.z,this.player.heading=e.heading,this.camYaw=e.heading+Math.PI,this.camSnap=!0,this.shake=.2,this.ui.toast("拖车服务 · 车辆已拉回路面并修复（免费）","good",2200),this.audio.enterCar()}toggleMute(){this.audio.setMuted(!this.audio.muted),this.ui.setMuteLabel(this.audio.muted),this.ui.toast(this.audio.muted?"声音已关闭 · 按 M 恢复":"声音已开启","info",1500)}_updateFootVehicleContacts(e){const t=this.player;if(!(this.vehicles.current||!t.alive)){t.hurtCooldown=Math.max(0,t.hurtCooldown-e);for(const n of this.vehicles.vehicles){if(Math.abs(n.pos.x-t.x)>7||Math.abs(n.pos.z-t.z)>7)continue;const i=Math.sin(n.heading),s=Math.cos(n.heading),a=t.x-n.pos.x,o=t.z-n.pos.z,l=a*i+o*s,c=a*s-o*i,h=n.cfg.l*.5+.38,d=n.cfg.w*.5+.38;if(Math.abs(l)<h&&Math.abs(c)<d){const u=h-Math.abs(l),f=d-Math.abs(c);if(f<u){const x=Math.sign(c)||1;t.x+=x*s*f,t.z-=x*i*f;const g=t.vx*(x*s)+t.vz*(-x*i);g<0&&(t.vx-=x*s*g,t.vz+=x*i*g)}else{const x=Math.sign(l)||1;t.x+=x*i*u,t.z+=x*s*u;const g=t.vx*(x*i)+t.vz*(x*s);g<0&&(t.vx-=x*i*g,t.vz-=x*s*g)}const m=Math.abs(n.speed);m>3.5&&n.ai!=="parked"&&n.ai!=="wreck"&&t.hurtCooldown<=0&&(t.hurtCooldown=.75,this.shake=Math.min(.7,this.shake+.25),this.audio.crash(Math.min(1.5,m/12)),n.isPolice?(this.addWanted(1,"袭警"),this.damagePlayer(12,n)):(n.ai==="traffic"||n.ai==="knocked")&&this.damagePlayer(8,n),t.vx+=i*Math.sign(n.speed||1)*5,t.vz+=s*Math.sign(n.speed||1)*5)}}}}damagePlayer(e,t){if(this.state!=="playing"||!this.player.alive)return;const n=this.player;if(n.hurtCooldown>.05||n.invulnerable>0)return;n.hurtCooldown=.13;let i=e;if(n.armor>0){const s=Math.min(n.armor,i*.68);n.armor-=s,i-=s}if(n.health-=i,this.ui.lastHp=-1,this.ui.lastAr=-1,this.ui.damageFlash(),this.audio.hurt(),this.shake=Math.min(.7,this.shake+.14),n.health<=0){n.health=0;const s=t?.style;this.wasted(s==="cop"?"你被暴君城警局击倒了":s==="thug"?"你被街头打手击倒了":"你倒在了暴君城的街头")}}wasted(e){if(this.state!=="playing")return;const t=this.player;t.alive=!1,t.health=0,t.vx=0,t.vz=0,t.moveSpeed=0,t.deadAt=performance.now()/1e3,this.state="respawning",this.respawnTimer=3.3,this._clearHeldInput(),this.input.fire=!1,this.input.aim=!1,this.aiming=!1,this.ui.setCrosshair(!1),this.ui.setPrompt(null,null),this.ui.lastPromptSig="",this.vehicles.current&&this.vehicles.releaseCurrent(),this._restoreFirstPersonVisibility(),this.audio.setEngine(!1,0,0),this.audio.updateSiren(!1,0),this.missions.fail("你被击倒了"),this.events.reset(),this.heist&&this.heist.onPlayerWasted(),this.wantedLevel>0&&(this.wantedLevel=0,this.vehicles.releasePolice()),this.heat=0,this.lastWantedChange=performance.now()/1e3,this.ui.showWasted(!0,`${e} · 医疗账单 -$150`),this.ui.missionCompleteHide(),this.audio.fail(),this.saveGame()}_respawn(){const e=this.player;this.money=Math.max(0,this.money-150),this.ui.cashShown=-1,e.x=-462,e.z=216,e.heading=Math.PI/2,e.health=100,e.armor=50,e.alive=!0,e.onFoot=!0,e.onGround=!0,e.jumpY=0,e.vy=0,e.vx=0,e.vz=0,e.hurtCooldown=0,e.invulnerable=2.2,this.camYaw=-Math.PI/2+.24,this.camPitch=.21,this.camSnap=!0,this.shake=0,this.wantedLevel=0,this.heat=0,this.vehicles.current=null,this.firstPerson=!1,this._restoreFirstPersonVisibility(),this.pendingCrime=0,this.pendingCrimeReasons.length=0,this.events.reset(),this.missions.onPlayerRespawn?.(),this.ui.showWasted(!1),this.ui.lastHp=-1,this.ui.lastAr=-1,this.ui.resetDistrict?.(),this.ui.toast("你在 Casa Rico 醒来 · 医疗账单 -$150","info",3600),this.populateAroundPlayer(),this.state="playing",this.audio.start(),this.saveGame()}onPedKilled(e,t={}){t.byPlayer&&(this.peds.panic(e.x,e.z,34,"player"),this.stats.kills++,e.style==="cop"?this._queueCrime(1,"袭警"):e.style==="thug"?(this.giveMoney(45,!0),this.ui.toast("打手被击倒 · 掉落 $45","good",1900),this.audio.cash(),this.stats.eventsDone++):e.isMugger||this._queueCrime(2,"街头命案"))}onPlayerHitPed(e,t){this.peds.panic(e.x,e.z,34,"player"),e.style==="cop"?this._queueCrime(1,"袭警"):e.style!=="thug"&&!e.isMugger&&e.state!=="dead"&&this._queueCrime(1,"危险驾驶伤人"),this.shake=Math.min(.8,this.shake+.16)}onPlayerHitVehicle(e,t){const n=performance.now()/1e3;n-this.lastTrafficCrime>.35&&(this.lastTrafficCrime=n,this.audio.crash(Math.min(2,t/8)),this.shake=Math.min(.8,this.shake+Math.min(.5,t*.03))),this.peds.panic(e.pos.x,e.pos.z,20,"player"),e.isPolice&&this._queueCrime(1,"袭警")}onPlayerCarCrash(e,t){this.shake=Math.min(.9,this.shake+Math.min(.5,t*.022)),e.hp<=0&&this.player.alive&&this.vehicles.current===e&&(e.hp=0,this._spawnExplosion(e.pos),this.audio.crash(2.2),this.shake=1,this.wasted("座驾在烈焰中报废了"))}onVehicleWater(e){if(this.vehicles.current!==e||(e.waterGuard||0)>0)return;e.waterGuard=2.5,this.state==="playing"&&this.audio.crash(1.4),this.shake=Math.min(.8,this.shake+.35),this.ui.toast("汽车冲进了海湾！拖车把你拉回岸边 · 车况 -18","bad",2800),this.state==="playing"&&(this.money=Math.max(0,this.money-60)),e.hp=Math.max(5,e.hp-18);const t=this.city.nearestEdgePoint(e.pos.x,e.pos.z);if(t){const n=t.edge,i=Fn(t.t,.08,.92),s=this.city.lanePoint(n,1,i*n.length),a=this.city.lanePoint(n,-1,(1-i)*n.length),l=Math.hypot(e.pos.x-s.x,e.pos.z-s.z)<Math.hypot(e.pos.x-a.x,e.pos.z-a.z)?s:a;e.pos.set(l.x,.03,l.z),e.heading=Math.atan2(l.dx,l.dz),e.vel.set(0,0,0),e.speed=0,e.turn=null,this.player.x=e.pos.x,this.player.z=e.pos.z,this.player.heading=e.heading,this.camYaw=e.heading+Math.PI,this.camSnap=!0}this.ui.cashShown=-1,this.ui.lastHp=-1}onGunfire(e,t){this.peds.panic(e,t,17,"player")}onEnemyMiss(e){}_inBuilding(e,t){const n=this.city.colliders;for(let i=0;i<n.length;i++){const s=n[i];if(s.kind==="building"&&e>s.minX-.25&&e<s.maxX+.25&&t>s.minZ-.25&&t<s.maxZ+.25)return!0}return!1}_updateCamera(e,t){const n=this.player,i=this.vehicles.current;if(this.shake*=Math.exp(-5.2*e),this.shake<.002&&(this.shake=0),this.firstPerson&&n.alive)if(i){const s=Math.abs(i.speed),a=Math.sin(i.heading),o=Math.cos(i.heading),l=Math.cos(i.heading),c=-Math.sin(i.heading);this.camYaw=Lt(this.camYaw,i.heading+Math.PI,1-Math.exp(-4*e));const h=Math.max(1.31,i.cfg.h+.11),d=i.pos.x+l*.36-a*.04,u=i.pos.z+c*.36-o*.04;this.camera.position.set(d,h,u),this.camera.lookAt(d+a*10,h-.26,u+o*10);const f=72+Math.min(14,s*.28);this.camera.fov+=(f-this.camera.fov)*(1-Math.exp(-6*e)),this.camSnap=!1}else{const s=-Math.sin(this.camYaw)*Math.cos(this.camPitch),a=-Math.sin(this.camPitch),o=-Math.cos(this.camYaw)*Math.cos(this.camPitch),l=n.moveSpeed>.3?Math.sin(n.animPhase*2)*.018*Fn(n.moveSpeed/5,0,1):Math.sin(t*1.5)*.004,c=.07+1.62+n.jumpY+l,h=-Math.sin(this.camYaw),d=-Math.cos(this.camYaw),u=n.x+h*.12,f=n.z+d*.12;this.camera.position.set(u,c,f),this.camera.lookAt(u+s*10,c+a*10,f+o*10);const m=this.aiming?54:73;this.camera.fov+=(m-this.camera.fov)*(1-Math.exp(-10*e)),this.camSnap=!1}else if(i){const s=Math.abs(i.speed),a=Math.sin(i.heading),o=Math.cos(i.heading);this.camYaw=Lt(this.camYaw,i.heading+Math.PI,1-Math.exp(-3.2*e)),this.camPitch=Lt(this.camPitch,.17+Math.min(.05,s*.0015),1-Math.exp(-2.5*e));const l=6.5+Math.min(2.8,s*.078),c=Math.cos(this.camPitch),h=Math.sin(this.camPitch),d=new D(i.pos.x,1.18,i.pos.z),u=new D(d.x+Math.sin(this.camYaw)*c*l,d.y+h*l+1.05,d.z+Math.cos(this.camYaw)*c*l);this.camSnap?(this.camera.position.copy(u),this.camSnap=!1):this.camera.position.lerp(u,1-Math.exp(-6.5*e));const f=new D(i.pos.x+a*4.8,1.2,i.pos.z+o*4.8);this.camera.lookAt(f);const m=60+Math.min(14,s*.34);this.camera.fov+=(m-this.camera.fov)*(1-Math.exp(-3.6*e))}else{const s=-Math.sin(this.camYaw)*Math.cos(this.camPitch),a=-Math.sin(this.camPitch),o=-Math.cos(this.camYaw)*Math.cos(this.camPitch),l=Math.cos(this.camYaw),c=-Math.sin(this.camYaw),h=this.aiming?4:6.6,d=this.aiming?.72:.28,u=new D(n.x+l*d,1.45+n.jumpY,n.z+c*d);let f=h;const m=new D(-s,-a+(this.aiming?.03:.085),-o);for(;f>1.6;){const p=u.x+m.x*f,y=u.z+m.z*f;if(!this._inBuilding(p,y))break;f-=.55}const x=new D(u.x+m.x*f,u.y+m.y*f+(this.aiming?.08:.05),u.z+m.z*f);this.camSnap?(this.camera.position.copy(x),this.camSnap=!1):this.camera.position.lerp(x,1-Math.exp(-(this.aiming?18:12)*e)),this.camera.lookAt(this.camera.position.x+s,this.camera.position.y+a,this.camera.position.z+o);const g=this.aiming?52:60;this.camera.fov+=(g-this.camera.fov)*(1-Math.exp(-7*e))}if(this.shake>0){const s=this.shake*(i?.35:.24);this.camera.position.x+=(Math.random()-.5)*s,this.camera.position.y+=(Math.random()-.5)*s*.7,this.camera.position.z+=(Math.random()-.5)*s}this.camera.updateProjectionMatrix()}_updateTitleCamera(e){const t=Math.sin(e*.058),n=-104+Math.sin(e*.05)*19,i=675+Math.cos(e*.075)*2.2,s=7.3+Math.sin(e*.11)*.4;this.camera.position.set(i,s,n),this.camera.lookAt(600+t*2.2,9.5+Math.sin(e*.08)*.35,n+90),Math.abs(this.camera.fov-56)>.1&&(this.camera.fov+=(56-this.camera.fov)*.1,this.camera.updateProjectionMatrix()),this.titleFocus.x=622,this.titleFocus.z=n+58}_updatePrompt(){const e=this.vehicles.current;if(e){Math.abs(e.speed)<=7.5?this.ui.setPrompt("F",`下车 · ${e.name}`):this.ui.setPrompt(null,null);return}const t=this.player;if(this.heist&&t.alive){const i=this.heist.getPrompt();if(i){this.ui.setPrompt(i.key,i.text);return}}const n=this.vehicles.nearestEnterable(t.x,t.z,3.55);if(n){const i=n.ai==="traffic"||n.ai==="police"||n.driver&&n.ai!=="parked"&&n.ai!=="wreck";this.ui.setPrompt("F",i?`抢车 · ${n.name}`:`上车 · ${n.name}`)}else this.ui.setPrompt(null,null)}populateAroundPlayer(){const e=this.player;for(const t of this.vehicles.traffic.slice())this.vehicles.remove(t);for(const t of this.vehicles.police.slice())this.vehicles.remove(t);this.vehicles.police.length=0,this.vehicles.fillTraffic(27,24,130,!0);for(const t of this.peds.peds)t.active&&t.style==="civ"&&!t.isMugger&&!t.reserved&&this.peds.deactivate(t);for(let t=0;t<68;t++)this.peds.spawnCivNear(e.x,e.z,10,95)}startGame(e=!1){this.audio.start();const t=e?zr():null;if(this.gameStarted=!0,this.player.x=-462,this.player.z=216,this.player.heading=Math.PI/2,this.player.vx=0,this.player.vz=0,this.player.speed=0,this.player.health=100,this.player.alive=!0,this.player.armor=50,this.player.onFoot=!0,this.player.jumpY=0,this.player.vy=0,this.player.onGround=!0,this.player.invulnerable=1.2,this.player.hurtCooldown=0,this.wantedLevel=0,this.heat=0,this.shake=0,this.camSnap=!0,this.camYaw=-Math.PI/2+.24,this.camPitch=.21,t)this.money=Math.max(0,Number(t.money)||0),this.ammo=Math.max(0,Math.min(180,Number(t.ammo)||0)),this.player.armor=Math.max(0,Math.min(100,Number(t.armor??50))),this.stats={missionsDone:0,kills:0,carjacks:0,earned:0,eventsDone:0,timePlayed:0,...t.stats||{}},this.missions.startFromSave(t);else{this.money=500,this.ammo=72,this.player.armor=50,this.stats={missionsDone:0,kills:0,carjacks:0,earned:0,eventsDone:0,timePlayed:0},this.missions.resetForNewGame();try{localStorage.removeItem(Ks)}catch{}}this.events.reset(),this.events.cooldown=11,this.vehicles.current=null,this.vehicles.releasePolice(),this.firstPerson=!1,this.fpGunKick=0,this.fpMuzzleTimer=0,this._restoreFirstPersonVisibility(),this.heist.reset(),this.ui.hideStart(),this.ui.setPause(!1),this.ui.showWasted(!1),this.ui.missionCompleteHide(),this.ui.phoneCall(!1),this.ui.cashShown=-1,this.ui.wantedShown=-1,this.ui.lastHp=-1,this.ui.lastAr=-1,this.ui.lastAmmo=-1,this.ui.lastMissionSig="",this.ui.lastEventsSig="",this.ui.lastPromptSig="",this.ui.lastHeistSig="",this.ui.resetDistrict(),this.ui.el.heistCard.classList.add("hidden"),this.ui.el.missionCard.classList.add("hidden"),this.ui.setRadio(this.audio.getStation().name),this.ui.setCrosshair(!1),this.ui.setDragHint(!1),this.ui.setMuteLabel(this.audio.muted),this.state="playing",this.populateAroundPlayer(),t?this.ui.toast(`继续游戏 · 第 ${Math.min(this.missions.index+1,On.length)} 章 · 现金 $${this.money.toLocaleString("en-US")}`,"mission",3200):this.ui.toast("欢迎回到暴君城 · 洛拉很快会打来","mission",3e3),this.saveGame(),this.requestLock()}pause(){if(this.state!=="playing")return;if(this._flushCrime(),this.state="paused",this._clearHeldInput(),this.aiming=!1,this.ui.setCrosshair(!1),this.ui.setPrompt(null,null),this.ui.lastPromptSig="",this.audio.setEngine(!1,0,0),this.audio.updateSiren(!1,0),document.pointerLockElement)try{document.exitPointerLock()}catch{}this.saveGame();const e=this.missions.getHud();this.ui.setPause(!0,{title:e?e.title:(this.missions.storyDone,"自由漫游"),money:this.money,detail:this.wantedLevel>0?`通缉 ${"★".repeat(this.wantedLevel)}`:"洛拉的电话随时会响"}),this.ui.setMuteLabel(this.audio.muted)}resume(){this.state==="paused"&&(this.audio.start(),this.state="playing",this.ui.setPause(!1),this._clearHeldInput(),this.camSnap=!1,this.requestLock(),this.lastResumeAt=performance.now())}restart(){try{localStorage.removeItem(Ks)}catch{}window.location.reload()}_resize(){const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}frame(e,t){if(this.elapsed=t,this.state==="title"){this._updateTitleCamera(t),this.city.update(t,this.camera),this.vehicles.update(e,t,Wa,!1),this.peds.update(e,t,{pos:this.titleFocus,alive:!1}),this._syncMarkers([],t),this._updateEffects(e),this.renderer.render(this.scene,this.camera);return}if(this.state==="paused"){this.renderer.render(this.scene,this.camera);return}if(this.state==="respawning"){this.respawnTimer-=e,this.city.update(t,this.camera),this.vehicles.update(e,t,Wa,!1),this.peds.update(e,t,{pos:{x:this.player.x,z:this.player.z},alive:!1}),this._updateEffects(e),this.respawnTimer<=0&&this._respawn(),this._syncMarkers([],t),this.camYaw+=e*.22;const n=new D(Math.sin(this.camYaw)*6.5,3.8,Math.cos(this.camYaw)*6.5),i=new D(this.player.x+n.x,n.y+.6,this.player.z+n.z);this.camera.position.lerp(i,1-Math.exp(-2*e)),this.camera.lookAt(this.player.x,1,this.player.z),this.camera.fov!==56&&(this.camera.fov+=(56-this.camera.fov)*.08),this.camera.updateProjectionMatrix(),this.renderer.render(this.scene,this.camera);return}this.state==="playing"&&this._updatePlaying(e,t)}_updatePlaying(e,t){const n=this.player,i=this.vehicles.current;this._flushCrime(),n.invulnerable>0&&(n.invulnerable-=Math.max(0,e)),n.hurtCooldown>0&&(n.hurtCooldown-=Math.max(0,e)),i?(i.waterGuard>0&&(i.waterGuard-=e),bl(n,i)):this._moveOnFoot(e),this._updateAimShoot(e);const s=i?this._vehicleInput():Wa;if(this.vehicles.update(e,t,s,!!i),this.state!=="playing"){this.city.update(t,this.camera),this._updateEffects(e),this.renderer.render(this.scene,this.camera);return}const a=this.vehicles.current;if(this.audio.setEngine(!!a,a?Math.abs(a.speed):0,a&&a.throttleInput||0),a&&(bl(n,a),this.peds.checkVehicleHits(a,(l,c)=>this.onPlayerHitPed(l,c))),this.peds.update(e,t,{pos:a?{x:a.pos.x,z:a.pos.z}:{x:n.x,z:n.z},alive:n.alive}),this.state!=="playing"){this.city.update(t,this.camera),this._updateEffects(e),this.renderer.render(this.scene,this.camera);return}this._updateFootVehicleContacts(e),this._updatePoliceFoot(e),this._updateWanted(e),this.missions.update(e),this.events.update(e,t),this.heist.update(e,t),this._updateSirenAudio(e),this.stats.timePlayed+=e,this.saveTimer+=e,this.saveTimer>25&&(this.saveTimer=0,this.saveGame()),this.saveDirty&&(this.saveDelay-=e,this.saveDelay<=0&&(this.saveDirty=!1,this.saveGame())),this._updatePlayerVisual(e,t),this._updateFpViewModel(e,t),this._updateCamera(e,t);const o=[...this.missions.getMarkers(),...this.events.getMarkers(),...this.heist.getMarkers()];this._syncMarkers(o,t),this._updatePrompt(),this.city.update(t,this.camera),this._updateEffects(e),this._adaptQuality(e),this.renderer.render(this.scene,this.camera)}_updateSirenAudio(e){if(this.wantedLevel<=0){this.audio.updateSiren(!1,0);return}const t=this.getPlayerPos();let n=999;for(const i of this.vehicles.police)n=Math.min(n,Math.hypot(i.pos.x-t.x,i.pos.z-t.z));this.audio.updateSiren(n<125,Fn(1-n/125,0,1)*.095)}_adaptQuality(e){if(!document.hidden&&(this.fpsAccum+=e,this.fpsFrames++,this.fpsFrames>=90)){const t=this.fpsAccum/this.fpsFrames;this.fpsAccum=0,this.fpsFrames=0,t>.036&&this.qualityLevel>0?(this.qualityLevel=0,this._setQuality(.86,20,62),this.ui.toast("已自动切换至流畅模式 · 渲染分辨率 86% · 人流/车流略减","info",2600)):t>.046&&this.qualityLevel===0&&(this.qualityLevel=-1,this._setQuality(.72,15,46),this.ui.toast("已切换至极速模式 · 渲染分辨率 72% · 保留核心车流与路人","info",2400))}}_setQuality(e,t,n){const i=window.innerWidth,s=window.innerHeight;this.dpr=e,this.renderer.setPixelRatio(e),this.renderer.setSize(i,s),this.vehicles.targetTraffic=t,this.peds.targetCiv=n;for(const o of this.vehicles.traffic.slice(t))this.vehicles.remove(o);const a=this.peds.peds.filter(o=>o.active&&o.style==="civ"&&!o.isMugger&&!o.reserved);if(a.length>n){const o=this.getPlayerPos();a.sort((l,c)=>Math.hypot(c.x-o.x,c.z-o.z)-Math.hypot(l.x-o.x,l.z-o.z));for(const l of a.slice(0,a.length-n))this.peds.deactivate(l)}}_warmupPoliceShaders(){const e=this.vehicles.policePool||[];if(e.length){try{for(const t of e)t.mesh.visible=!0;this.renderer.compile(this.scene,this.camera)}catch{}for(const t of e)t.mesh.visible=!1}}}function bl(r,e){r.x=e.pos.x,r.z=e.pos.z,r.heading=e.heading,r.onFoot=!1,r.jumpY=0,r.moveSpeed=0}const Nt=new I0,nn=new D0;let jt=null;async function sm(){try{await Promise.all([document.fonts.load('400 80px "Bebas Neue"',"TYRANT"),document.fonts.load('italic 400 80px "Bebas Neue"',"AFTERGLOW"),document.fonts.load('600 16px "MiSans"',"暴君城")]),await document.fonts.ready}catch{}}async function am(){await sm();try{jt=new im(Nt,nn)}catch(l){console.error("Tyrant failed to start",l),Nt.startBtnLabel.textContent="启动失败 —— 请刷新或更换 Chrome / Edge 浏览器";const c=document.createElement("div");c.style.cssText="margin-top:10px;color:#ffb1bc;font-size:12px;max-width:420px;line-height:1.6;",c.textContent="需要支持 WebGL 2 的桌面浏览器。错误信息："+(l?.message||l),Nt.startBtn.parentElement.appendChild(c);return}window.__NEON__={game:jt,ui:Nt,audio:nn},Nt.showStart(!!zr()),Nt.setReady(!!zr()),Nt.setMuteLabel(!1);const r=l=>{jt&&(nn.ui(),jt.startGame(l))};Nt.startBtn.addEventListener("click",()=>r(!1)),Nt.continueBtn.addEventListener("click",()=>r(!0)),document.getElementById("title-mute-btn").addEventListener("click",l=>{l.stopPropagation(),nn.start(),nn.setMuted(!nn.muted),Nt.setMuteLabel(nn.muted)}),document.getElementById("resume-btn").addEventListener("click",()=>{nn.ui(),jt.resume()}),document.getElementById("pause-mute-btn").addEventListener("click",()=>{nn.start(),nn.setMuted(!nn.muted),Nt.setMuteLabel(nn.muted)});let e=!1,t=null;document.getElementById("restart-btn").addEventListener("click",l=>{const c=l.currentTarget,h=c.querySelector(".btn-main");e?(clearTimeout(t),jt.restart()):(e=!0,h.textContent="再点一次 · 确认清除存档",t=setTimeout(()=>{e=!1,h.textContent="清除存档并重新开始"},3200))}),window.addEventListener("keydown",l=>{Nt.startScreen.style.display==="none"||Nt.startScreen.classList.contains("leaving")||(l.code==="Enter"||l.code==="NumpadEnter")&&!Nt.startBtn.disabled&&(l.preventDefault(),r(!1))}),document.getElementById("viewport").addEventListener("click",()=>{jt.state==="playing"&&!jt.pointerLockFailed&&!jt.pointerLocked&&jt.requestLock()});let n=performance.now(),i=performance.now();function s(l){requestAnimationFrame(s);let c=(l-n)/1e3;n=l,c<=0&&(c=.016),c>.06&&(c=.06);const h=(l-i)/1e3;o(()=>jt.frame(c,h)),jt.state!=="paused"&&o(()=>Nt.update(c))}let a=0;function o(l){try{l()}catch(c){const h=performance.now();h-a>1400&&(a=h,console.error("[TYRANT] runtime error",c))}}requestAnimationFrame(s),window.__neon={start:(l=!1)=>r(l),game:()=>jt}}am();

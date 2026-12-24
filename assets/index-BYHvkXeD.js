(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fa="180",Ch=0,dl=1,Rh=2,Oa=1,Ph=2,Fn=3,Jn=0,Xe=1,Fe=2,zn=0,yi=1,Zn=2,fl=3,pl=4,Dh=5,fi=100,Lh=101,Ih=102,Uh=103,Nh=104,Fh=200,Oh=201,zh=202,Bh=203,Ho=204,Go=205,kh=206,Hh=207,Gh=208,Vh=209,Wh=210,Xh=211,qh=212,Yh=213,Zh=214,Vo=0,Wo=1,Xo=2,ns=3,qo=4,Yo=5,Zo=6,Ko=7,Ec=0,Kh=1,jh=2,Kn=0,Ac=1,Cc=2,Rc=3,za=4,Pc=5,Dc=6,Lc=7,Nr=300,is=301,ss=302,Fr=303,jo=304,Gr=306,Qn=1e3,gi=1001,Jo=1002,en=1003,Jh=1004,Ys=1005,yn=1006,Qr=1007,vi=1008,Cn=1009,Ic=1010,Uc=1011,Ds=1012,Ba=1013,_i=1014,On=1015,Mn=1016,ka=1017,Ha=1018,Ls=1020,Nc=35902,Fc=35899,Oc=1021,zc=1022,_n=1023,Is=1026,Us=1027,Bc=1028,Ga=1029,kc=1030,Va=1031,Wa=1033,Rr=33776,Pr=33777,Dr=33778,Lr=33779,Qo=35840,$o=35841,ta=35842,ea=35843,na=36196,ia=37492,sa=37496,ra=37808,oa=37809,aa=37810,la=37811,ca=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,va=37820,xa=37821,ya=36492,_a=36494,Ma=36495,Sa=36283,ba=36284,wa=36285,Ta=36286,Qh=3200,$h=3201,Hc=0,tu=1,xn="",De="srgb",rs="srgb-linear",Or="linear",ge="srgb",Ti=7680,ml=519,eu=512,nu=513,iu=514,Gc=515,su=516,ru=517,ou=518,au=519,Ea=35044,gl="300 es",En=2e3,zr=2001;class hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$r=Math.PI/180,Aa=180/Math.PI;function Bn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function lu(s,t){return(s%t+t)%t}function to(s,t,e){return(1-e)*s+e*t}function Tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ye(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*x,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const R=Math.sqrt(S),L=Math.atan2(R,p*w);m=Math.sin(m*L)/R,a=Math.sin(a*L)/R}const _=a*w;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new C,vl=new Rn;class Qt{constructor(t,e,n,i,r,o,a,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],w=i[1],S=i[4],_=i[7],R=i[2],L=i[5],T=i[8];return r[0]=o*x+a*w+l*R,r[3]=o*m+a*S+l*L,r[6]=o*p+a*_+l*T,r[1]=c*x+h*w+u*R,r[4]=c*m+h*S+u*L,r[7]=c*p+h*_+u*T,r[2]=d*x+f*w+g*R,r[5]=d*m+f*S+g*L,r[8]=d*p+f*_+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(no.makeScale(t,e)),this}rotate(t){return this.premultiply(no.makeRotation(-t)),this}translate(t,e){return this.premultiply(no.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const no=new Qt;function Vc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ns(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cu(){const s=Ns("canvas");return s.style.display="block",s}const xl={};function Fs(s){s in xl||(xl[s]=!0,console.warn(s))}function hu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const yl=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uu(){const s={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xn?Or:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rs]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:yl,fromXYZ:_l,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:yl,fromXYZ:_l,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),s}const ce=uu();function kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ei;class du{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ei===void 0&&(Ei=Ns("canvas")),Ei.width=t.width,Ei.height=t.height;const i=Ei.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ei}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ns("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fu=0;class Xa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(io(i[o].image)):r.push(io(i[o]))}else r=io(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?du.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pu=0;const so=new C;class Oe extends hs{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=gi,i=gi,r=yn,o=vi,a=_n,l=Cn,c=Oe.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Bn(),this.name="",this.source=new Xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Nr;Oe.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,i=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(f+1)/2,R=(p+1)/2,L=(h+d)/4,T=(u+x)/4,P=(g+m)/4;return S>_&&S>R?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=L/n,r=T/n):_>R?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=L/i,r=P/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=T/r,i=P/r),this.set(n,i,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mu extends hs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Oe(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Xa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nn extends mu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wc extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gu extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hs{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),Ks.subVectors(this.max,fs),Ai.subVectors(t.a,fs),Ci.subVectors(t.b,fs),Ri.subVectors(t.c,fs),Gn.subVectors(Ci,Ai),Vn.subVectors(Ri,Ci),ni.subVectors(Ai,Ri);let e=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-ni.z,ni.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,ni.z,0,-ni.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-ni.y,ni.x,0];return!ro(e,Ai,Ci,Ri,Ks)||(e=[1,0,0,0,1,0,0,0,1],!ro(e,Ai,Ci,Ri,Ks))?!1:(js.crossVectors(Gn,Vn),e=[js.x,js.y,js.z],ro(e,Ai,Ci,Ri,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Dn=[new C,new C,new C,new C,new C,new C,new C,new C],pn=new C,Zs=new Hs,Ai=new C,Ci=new C,Ri=new C,Gn=new C,Vn=new C,ni=new C,fs=new C,Ks=new C,js=new C,ii=new C;function ro(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ii.fromArray(s,r);const a=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),l=t.dot(ii),c=e.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const vu=new Hs,ps=new C,oo=new C;class Vr{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):vu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(oo)),this.expandByPoint(ps.copy(t.center).sub(oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ln=new C,ao=new C,Js=new C,Wn=new C,lo=new C,Qs=new C,co=new C;class Xc{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ao.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(ao);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Js),a=Wn.dot(this.direction),l=-Wn.dot(Js),c=Wn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ao).addScaledVector(Js,d),f}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);const n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,i,r){lo.subVectors(e,t),Qs.subVectors(n,t),co.crossVectors(lo,Qs);let o=this.direction.dot(co),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,t);const l=a*this.direction.dot(Qs.crossVectors(Wn,Qs));if(l<0)return null;const c=a*this.direction.dot(lo.cross(Wn));if(c<0||l+c>o)return null;const h=-a*Wn.dot(co);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),o=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xu,t,yu)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Xn.crossVectors(n,Qe),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Xn.crossVectors(n,Qe)),Xn.normalize(),$s.crossVectors(Qe,Xn),i[0]=Xn.x,i[4]=$s.x,i[8]=Qe.x,i[1]=Xn.y,i[5]=$s.y,i[9]=Qe.y,i[2]=Xn.z,i[6]=$s.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],w=n[3],S=n[7],_=n[11],R=n[15],L=i[0],T=i[4],P=i[8],M=i[12],b=i[1],U=i[5],H=i[9],K=i[13],tt=i[2],X=i[6],J=i[10],rt=i[14],j=i[3],yt=i[7],Et=i[11],Dt=i[15];return r[0]=o*L+a*b+l*tt+c*j,r[4]=o*T+a*U+l*X+c*yt,r[8]=o*P+a*H+l*J+c*Et,r[12]=o*M+a*K+l*rt+c*Dt,r[1]=h*L+u*b+d*tt+f*j,r[5]=h*T+u*U+d*X+f*yt,r[9]=h*P+u*H+d*J+f*Et,r[13]=h*M+u*K+d*rt+f*Dt,r[2]=g*L+x*b+m*tt+p*j,r[6]=g*T+x*U+m*X+p*yt,r[10]=g*P+x*H+m*J+p*Et,r[14]=g*M+x*K+m*rt+p*Dt,r[3]=w*L+S*b+_*tt+R*j,r[7]=w*T+S*U+_*X+R*yt,r[11]=w*P+S*H+_*J+R*Et,r[15]=w*M+S*K+_*rt+R*Dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],w=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,S=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,R=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,L=e*w+n*S+i*_+r*R;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/L;return t[0]=w*T,t[1]=(x*d*r-u*m*r-x*i*f+n*m*f+u*i*p-n*d*p)*T,t[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*T,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=S*T,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*T,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*T,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=_*T,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*T,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=R*T,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*T,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,w=l*c,S=l*h,_=l*u,R=n.x,L=n.y,T=n.z;return i[0]=(1-(x+p))*R,i[1]=(f+_)*R,i[2]=(g-S)*R,i[3]=0,i[4]=(f-_)*L,i[5]=(1-(d+p))*L,i[6]=(m+w)*L,i[7]=0,i[8]=(g+S)*T,i[9]=(m-w)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Pi.set(i[0],i[1],i[2]).length();const o=Pi.set(i[4],i[5],i[6]).length(),a=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],mn.copy(this);const c=1/r,h=1/o,u=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=En,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===En)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=En,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===En)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===zr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pi=new C,mn=new he,xu=new C(0,0,0),yu=new C(1,1,1),Xn=new C,$s=new C,Qe=new C,Ml=new he,Sl=new Rn;class fn{constructor(t=0,e=0,n=0,i=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class qc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _u=0;const bl=new C,Di=new Rn,In=new he,tr=new C,ms=new C,Mu=new C,Su=new Rn,wl=new C(1,0,0),Tl=new C(0,1,0),El=new C(0,0,1),Al={type:"added"},bu={type:"removed"},Li={type:"childadded",child:null},ho={type:"childremoved",child:null};class Ce extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new C,e=new fn,n=new Rn,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Qt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(El,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(El,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tr.copy(t):tr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(ms,tr,this.up):In.lookAt(tr,ms,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(In),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bu),ho.child=t,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,Mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Su,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ce.DEFAULT_UP=new C(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new C,Un=new C,uo=new C,Nn=new C,Ii=new C,Ui=new C,Cl=new C,fo=new C,po=new C,mo=new C,go=new _e,vo=new _e,xo=new _e;class hn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gn.subVectors(i,e),Un.subVectors(n,e),uo.subVectors(t,e);const o=gn.dot(gn),a=gn.dot(Un),l=gn.dot(uo),c=Un.dot(Un),h=Un.dot(uo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return go.setScalar(0),vo.setScalar(0),xo.setScalar(0),go.fromBufferAttribute(t,e),vo.fromBufferAttribute(t,n),xo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(go,r.x),o.addScaledVector(vo,r.y),o.addScaledVector(xo,r.z),o}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),Un.subVectors(t,e),gn.cross(Un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),gn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ii.subVectors(i,n),Ui.subVectors(r,n),fo.subVectors(t,n);const l=Ii.dot(fo),c=Ui.dot(fo);if(l<=0&&c<=0)return e.copy(n);po.subVectors(t,i);const h=Ii.dot(po),u=Ui.dot(po);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ii,o);mo.subVectors(t,r);const f=Ii.dot(mo),g=Ui.dot(mo);if(g>=0&&f<=g)return e.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ui,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Cl.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Cl,a);const p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Ii,o).addScaledVector(Ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},er={h:0,s:0,l:0};function yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=lu(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yo(o,r,t+1/3),this.g=yo(o,r,t),this.b=yo(o,r,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const n=Yc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ce.workingToColorSpace(ke.copy(this),t),Math.round(ne(ke.r*255,0,255))*65536+Math.round(ne(ke.g*255,0,255))*256+Math.round(ne(ke.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(ke.copy(this),e);const n=ke.r,i=ke.g,r=ke.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=De){ce.workingToColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,i=ke.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(er);const n=to(qn.h,er.h,e),i=to(qn.s,er.s,e),r=to(qn.l,er.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Kt;Kt.NAMES=Yc;let wu=0;class Si extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=yi,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Go,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class un extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new C,nr=new it;let Tu=0;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ea,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nr.fromBufferAttribute(this,e),nr.applyMatrix3(t),this.setXY(e,nr.x,nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ea&&(t.usage=this.usage),t}}class Zc extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kc extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Eu=0;const ln=new he,_o=new Ce,Ni=new C,$e=new Hs,gs=new Hs,Ne=new C;class Re extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?Kc:Zc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors($e.min,gs.min),$e.expandByPoint(Ne),Ne.addVectors($e.max,gs.max),$e.expandByPoint(Ne)):($e.expandByPoint(gs.min),$e.expandByPoint(gs.max))}$e.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(Ni.fromBufferAttribute(t,c),Ne.add(Ni)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new C,l[P]=new C;const c=new C,h=new C,u=new C,d=new it,f=new it,g=new it,x=new C,m=new C;function p(P,M,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(U),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(U),a[P].add(x),a[M].add(x),a[b].add(x),l[P].add(m),l[M].add(m),l[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,M=w.length;P<M;++P){const b=w[P],U=b.start,H=b.count;for(let K=U,tt=U+H;K<tt;K+=3)p(t.getX(K+0),t.getX(K+1),t.getX(K+2))}const S=new C,_=new C,R=new C,L=new C;function T(P){R.fromBufferAttribute(i,P),L.copy(R);const M=a[P];S.copy(M),S.sub(R.multiplyScalar(R.dot(M))).normalize(),_.crossVectors(L,M);const U=_.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,U)}for(let P=0,M=w.length;P<M;++P){const b=w[P],U=b.start,H=b.count;for(let K=U,tt=U+H;K<tt;K+=3)T(t.getX(K+0)),T(t.getX(K+1)),T(t.getX(K+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rl=new he,si=new Xc,ir=new Vr,Pl=new C,sr=new C,rr=new C,or=new C,Mo=new C,ar=new C,Dl=new C,lr=new C;class re extends Ce{constructor(t=new Re,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Mo.fromBufferAttribute(u,t),o?ar.addScaledVector(Mo,h):ar.addScaledVector(Mo.sub(e),h))}e.add(ar)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(ir.containsPoint(si.origin)===!1&&(si.intersectSphere(ir,Pl)===null||si.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Rl.copy(r).invert(),si.copy(t.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,R=S;_<R;_+=3){const L=a.getX(_),T=a.getX(_+1),P=a.getX(_+2);i=cr(this,p,t,n,c,h,u,L,T,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const w=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);i=cr(this,o,t,n,c,h,u,w,S,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,R=S;_<R;_+=3){const L=_,T=_+1,P=_+2;i=cr(this,p,t,n,c,h,u,L,T,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const w=m,S=m+1,_=m+2;i=cr(this,o,t,n,c,h,u,w,S,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Au(s,t,e,n,i,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Jn,a),l===null)return null;lr.copy(a),lr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(lr);return c<e.near||c>e.far?null:{distance:c,point:lr.clone(),object:s}}function cr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,sr),s.getVertexPosition(l,rr),s.getVertexPosition(c,or);const h=Au(s,t,e,n,sr,rr,or,Dl);if(h){const u=new C;hn.getBarycoord(Dl,sr,rr,or,u),i&&(h.uv=hn.getInterpolatedAttribute(i,a,l,c,u,new it)),r&&(h.uv1=hn.getInterpolatedAttribute(r,a,l,c,u,new it)),o&&(h.normal=hn.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new C,materialIndex:0};hn.getNormal(sr,rr,or,d.normal),h.face=d,h.barycoord=u}return h}class Ct extends Re{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(x,m,p,w,S,_,R,L,T,P,M){const b=_/T,U=R/P,H=_/2,K=R/2,tt=L/2,X=T+1,J=P+1;let rt=0,j=0;const yt=new C;for(let Et=0;Et<J;Et++){const Dt=Et*U-K;for(let Yt=0;Yt<X;Yt++){const jt=Yt*b-H;yt[x]=jt*w,yt[m]=Dt*S,yt[p]=tt,c.push(yt.x,yt.y,yt.z),yt[x]=0,yt[m]=0,yt[p]=L>0?1:-1,h.push(yt.x,yt.y,yt.z),u.push(Yt/T),u.push(1-Et/P),rt+=1}}for(let Et=0;Et<P;Et++)for(let Dt=0;Dt<T;Dt++){const Yt=d+Dt+X*Et,jt=d+Dt+X*(Et+1),Ot=d+(Dt+1)+X*(Et+1),Xt=d+(Dt+1)+X*Et;l.push(Yt,jt,Xt),l.push(jt,Ot,Xt),j+=6}a.addGroup(f,j,M),f+=j,d+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ct(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function os(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const n=os(s[e]);for(const i in n)t[i]=n[i]}return t}function Cu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function jc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const jn={clone:os,merge:Ve};var Ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ru,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Cu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jc extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new C,Ll=new it,Il=new it;class tn extends Jc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Ll,Il),e.subVectors(Il,Ll)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($r*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Oi=1;class Du extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new tn(Fi,Oi,t,e);i.layers=this.layers,this.add(i);const r=new tn(Fi,Oi,t,e);r.layers=this.layers,this.add(r);const o=new tn(Fi,Oi,t,e);o.layers=this.layers,this.add(o);const a=new tn(Fi,Oi,t,e);a.layers=this.layers,this.add(a);const l=new tn(Fi,Oi,t,e);l.layers=this.layers,this.add(l);const c=new tn(Fi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Qc extends Oe{constructor(t=[],e=is,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lu extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ct(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:zn});r.uniforms.tEquirect.value=e;const o=new re(i,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=yn),new Du(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class ze extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Iu={type:"move"};class So{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class qa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new qa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Uu extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Nu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ea,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new C;class Br{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Br(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wr extends Si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zi;const vs=new C,Bi=new C,ki=new C,Hi=new it,xs=new it,$c=new he,hr=new C,ys=new C,ur=new C,Ul=new it,bo=new it,Nl=new it;class Ya extends Ce{constructor(t=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nu(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Br(n,3,0,!1)),zi.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new it(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bi.setFromMatrixScale(this.matrixWorld),$c.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bi.multiplyScalar(-ki.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;dr(hr.set(-.5,-.5,0),ki,o,Bi,i,r),dr(ys.set(.5,-.5,0),ki,o,Bi,i,r),dr(ur.set(.5,.5,0),ki,o,Bi,i,r),Ul.set(0,0),bo.set(1,0),Nl.set(1,1);let a=t.ray.intersectTriangle(hr,ys,ur,!1,vs);if(a===null&&(dr(ys.set(-.5,.5,0),ki,o,Bi,i,r),bo.set(0,1),a=t.ray.intersectTriangle(hr,ur,ys,!1,vs),a===null))return;const l=t.ray.origin.distanceTo(vs);l<t.near||l>t.far||e.push({distance:l,point:vs.clone(),uv:hn.getInterpolation(vs,hr,ys,ur,Ul,bo,Nl,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function dr(s,t,e,n,i,r){Hi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(xs.x=r*Hi.x-i*Hi.y,xs.y=i*Hi.x+r*Hi.y):xs.copy(Hi),s.copy(t),s.x+=xs.x,s.y+=xs.y,s.applyMatrix4($c)}const wo=new C,Fu=new C,Ou=new Qt;class ui{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=wo.subVectors(n,e).cross(Fu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ou.getNormalMatrix(t),i=this.coplanarPoint(wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Vr,zu=new it(.5,.5),fr=new C;class Za{constructor(t=new ui,e=new ui,n=new ui,i=new ui,r=new ui,o=new ui){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],w=r[12],S=r[13],_=r[14],R=r[15];if(i[0].setComponents(c-o,f-h,p-g,R-w).normalize(),i[1].setComponents(c+o,f+h,p+g,R+w).normalize(),i[2].setComponents(c+a,f+u,p+x,R+S).normalize(),i[3].setComponents(c-a,f-u,p-x,R-S).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,p-m,R-_).normalize();else if(i[4].setComponents(c-l,f-d,p-m,R-_).normalize(),e===En)i[5].setComponents(c+l,f+d,p+m,R+_).normalize();else if(e===zr)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){ri.center.set(0,0,0);const e=zu.distanceTo(t.center);return ri.radius=.7071067811865476+e,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(fr.x=i.normal.x>0?t.max.x:t.min.x,fr.y=i.normal.y>0?t.max.y:t.min.y,fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class th extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fl=new he,Ca=new Xc,pr=new Vr,mr=new C;class Bu extends Ce{constructor(t=new Re,e=new th){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(i),pr.radius+=r,t.ray.intersectsSphere(pr)===!1)return;Fl.copy(i).invert(),Ca.copy(t.ray).applyMatrix4(Fl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);mr.fromBufferAttribute(u,m),Ol(mr,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)mr.fromBufferAttribute(u,g),Ol(mr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ol(s,t,e,n,i,r,o){const a=Ca.distanceSqToPoint(s);if(a<e){const l=new C;Ca.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ti extends Oe{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class eh extends Oe{constructor(t,e,n=_i,i,r,o,a=en,l=en,c,h=Is,u=1){if(h!==Is&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class nh extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ka extends Re{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,x=i+1,m=new C,p=new C;for(let w=0;w<=g;w++){let S=0,_=0,R=0,L=0;if(w<=n){const M=w/n,b=M*Math.PI/2;_=-h-t*Math.cos(b),R=t*Math.sin(b),L=-t*Math.cos(b),S=M*u}else if(w<=n+r){const M=(w-n)/r;_=-h+M*e,R=t,L=0,S=u+M*d}else{const M=(w-n-r)/n,b=M*Math.PI/2;_=h+t*Math.sin(b),R=t*Math.cos(b),L=t*Math.sin(b),S=u+d+M*u}const T=Math.max(0,Math.min(1,S/f));let P=0;w===0?P=.5/i:w===g&&(P=-.5/i);for(let M=0;M<=i;M++){const b=M/i,U=b*Math.PI*2,H=Math.sin(U),K=Math.cos(U);p.x=-R*K,p.y=_,p.z=R*H,a.push(p.x,p.y,p.z),m.set(-R*K,L,R*H),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+P,T)}if(w>0){const M=(w-1)*x;for(let b=0;b<i;b++){const U=M+b,H=M+b+1,K=w*x+b,tt=w*x+b+1;o.push(U,H,K),o.push(H,tt,K)}}}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Jt extends Re{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;w(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function w(){const _=new C,R=new C;let L=0;const T=(e-t)/n;for(let P=0;P<=r;P++){const M=[],b=P/r,U=b*(e-t)+t;for(let H=0;H<=i;H++){const K=H/i,tt=K*l+a,X=Math.sin(tt),J=Math.cos(tt);R.x=U*X,R.y=-b*n+m,R.z=U*J,u.push(R.x,R.y,R.z),_.set(X,T,J).normalize(),d.push(_.x,_.y,_.z),f.push(K,1-b),M.push(g++)}x.push(M)}for(let P=0;P<i;P++)for(let M=0;M<r;M++){const b=x[M][P],U=x[M+1][P],H=x[M+1][P+1],K=x[M][P+1];(t>0||M!==0)&&(h.push(b,U,K),L+=3),(e>0||M!==r-1)&&(h.push(U,H,K),L+=3)}c.addGroup(p,L,0),p+=L}function S(_){const R=g,L=new it,T=new C;let P=0;const M=_===!0?t:e,b=_===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const U=g;for(let H=0;H<=i;H++){const tt=H/i*l+a,X=Math.cos(tt),J=Math.sin(tt);T.x=M*J,T.y=m*b,T.z=M*X,u.push(T.x,T.y,T.z),d.push(0,b,0),L.x=X*.5+.5,L.y=J*.5*b+.5,f.push(L.x,L.y),g++}for(let H=0;H<i;H++){const K=R+H,tt=U+H;_===!0?h.push(tt,tt+1,K):h.push(tt+1,tt,K),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cs extends Jt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Cs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ja extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const S=new C,_=new C,R=new C;for(let L=0;L<e.length;L+=3)f(e[L+0],S),f(e[L+1],_),f(e[L+2],R),l(S,_,R,w)}function l(w,S,_,R){const L=R+1,T=[];for(let P=0;P<=L;P++){T[P]=[];const M=w.clone().lerp(_,P/L),b=S.clone().lerp(_,P/L),U=L-P;for(let H=0;H<=U;H++)H===0&&P===L?T[P][H]=M:T[P][H]=M.clone().lerp(b,H/U)}for(let P=0;P<L;P++)for(let M=0;M<2*(L-P)-1;M++){const b=Math.floor(M/2);M%2===0?(d(T[P][b+1]),d(T[P+1][b]),d(T[P][b])):(d(T[P][b+1]),d(T[P+1][b+1]),d(T[P+1][b]))}}function c(w){const S=new C;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(w),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){const w=new C;for(let S=0;S<r.length;S+=3){w.x=r[S+0],w.y=r[S+1],w.z=r[S+2];const _=m(w)/2/Math.PI+.5,R=p(w)/Math.PI+.5;o.push(_,1-R)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){const S=o[w+0],_=o[w+2],R=o[w+4],L=Math.max(S,_,R),T=Math.min(S,_,R);L>.9&&T<.1&&(S<.2&&(o[w+0]+=1),_<.2&&(o[w+2]+=1),R<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,S){const _=w*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){const w=new C,S=new C,_=new C,R=new C,L=new it,T=new it,P=new it;for(let M=0,b=0;M<r.length;M+=9,b+=6){w.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),L.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),R.copy(w).add(S).add(_).divideScalar(3);const U=m(R);x(L,b+0,w,U),x(T,b+2,S,U),x(P,b+4,_,U)}}function x(w,S,_,R){R<0&&w.x===1&&(o[S]=w.x-1),_.x===0&&_.z===0&&(o[S]=R/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.vertices,t.indices,t.radius,t.details)}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new it:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,i=[],r=[],o=[],a=new C,l=new he;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ne(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ja extends Pn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ku extends Ja{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qa(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const gr=new C,To=new Qa,Eo=new Qa,Ao=new Qa;class ih extends Pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(gr.subVectors(i[0],i[1]).add(i[0]),c=gr);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(gr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=gr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),To.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Eo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Ao.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(To.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Eo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ao.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(To.calc(l),Eo.calc(l),Ao.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zl(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Hu(s,t){const e=1-s;return e*e*t}function Gu(s,t){return 2*(1-s)*s*t}function Vu(s,t){return s*s*t}function Rs(s,t,e,n){return Hu(s,t)+Gu(s,e)+Vu(s,n)}function Wu(s,t){const e=1-s;return e*e*e*t}function Xu(s,t){const e=1-s;return 3*e*e*s*t}function qu(s,t){return 3*(1-s)*s*s*t}function Yu(s,t){return s*s*s*t}function Ps(s,t,e,n,i){return Wu(s,t)+Xu(s,e)+qu(s,n)+Yu(s,i)}class sh extends Pn{constructor(t=new it,e=new it,n=new it,i=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new it){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,i.x,r.x,o.x,a.x),Ps(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zu extends Pn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(t,i.x,r.x,o.x,a.x),Ps(t,i.y,r.y,o.y,a.y),Ps(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rh extends Pn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ku extends Pn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oh extends Pn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Rs(t,i.x,r.x,o.x),Rs(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends Pn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Rs(t,i.x,r.x,o.x),Rs(t,i.y,r.y,o.y),Rs(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lh extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(zl(a,l.x,c.x,h.x,u.x),zl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new it().fromArray(i))}return this}}var kr=Object.freeze({__proto__:null,ArcCurve:ku,CatmullRomCurve3:ih,CubicBezierCurve:sh,CubicBezierCurve3:Zu,EllipseCurve:Ja,LineCurve:rh,LineCurve3:Ku,QuadraticBezierCurve:oh,QuadraticBezierCurve3:ah,SplineCurve:lh});class ju extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new kr[i.type]().fromJSON(i))}return this}}class Bl extends ju{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new rh(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new oh(this.currentPoint.clone(),new it(t,e),new it(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new sh(this.currentPoint.clone(),new it(t,e),new it(n,i),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new lh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Ja(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class $a extends Bl{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Bl().fromJSON(i))}return this}}function Ju(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=ch(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=nd(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){const f=s[d],g=s[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Os(r,o,e,a,l,c,0),o}function ch(s,t,e,n,i){let r;if(i===fd(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=kl(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=kl(o/n|0,s[o],s[o+1],r);return r&&as(r,r.next)&&(Bs(r),r=r.next),r}function Mi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(as(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(s,t,e,n,i,r,o){if(!s)return;!o&&r&&ad(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?$u(s,n,i,r):Qu(s)){t.push(l.i,s.i,c.i),Bs(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=td(Mi(s),t),Os(s,t,e,n,i,r,2)):o===2&&ed(s,t,e,n,i,r):Os(Mi(s),t,e,n,i,r,1);break}}}function Qu(s){const t=s.prev,e=s,n=s.next;if(Ee(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ts(i,a,r,l,o,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $u(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Ee(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),p=Ra(f,g,t,e,n),w=Ra(x,m,t,e,n);let S=s.prevZ,_=s.nextZ;for(;S&&S.z>=p&&_&&_.z<=w;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==i&&S!==o&&Ts(a,h,l,u,c,d,S.x,S.y)&&Ee(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Ts(a,h,l,u,c,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==i&&S!==o&&Ts(a,h,l,u,c,d,S.x,S.y)&&Ee(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=w;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Ts(a,h,l,u,c,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function td(s,t){let e=s;do{const n=e.prev,i=e.next.next;!as(n,i)&&uh(n,e,e.next,i)&&zs(n,i)&&zs(i,n)&&(t.push(n.i,e.i,i.i),Bs(e),Bs(e.next),e=s=i),e=e.next}while(e!==s);return Mi(e)}function ed(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hd(o,a)){let l=dh(o,a);o=Mi(o,o.next),l=Mi(l,l.next),Os(o,t,e,n,i,r,0),Os(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function nd(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=ch(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(cd(c))}i.sort(id);for(let r=0;r<i.length;r++)e=sd(i[r],e);return e}function id(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function sd(s,t){const e=rd(s,t);if(!e)return t;const n=dh(e,s);return Mi(n,n.next),Mi(e,e.next)}function rd(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(as(s,e))return e;do{if(as(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hh(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);zs(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&od(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function od(s,t){return Ee(s.prev,s,t.prev)<0&&Ee(t.next,s,s.next)<0}function ad(s,t,e,n){let i=s;do i.z===0&&(i.z=Ra(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ld(i)}function ld(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Ra(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function cd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function hh(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ts(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&hh(s,t,e,n,i,r,o,a)}function hd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ud(s,t)&&(zs(s,t)&&zs(t,s)&&dd(s,t)&&(Ee(s.prev,s,t.prev)||Ee(s,t.prev,t))||as(s,t)&&Ee(s.prev,s,s.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function as(s,t){return s.x===t.x&&s.y===t.y}function uh(s,t,e,n){const i=xr(Ee(s,t,e)),r=xr(Ee(s,t,n)),o=xr(Ee(e,n,s)),a=xr(Ee(e,n,t));return!!(i!==r&&o!==a||i===0&&vr(s,e,t)||r===0&&vr(s,n,t)||o===0&&vr(e,s,n)||a===0&&vr(e,t,n))}function vr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function xr(s){return s>0?1:s<0?-1:0}function ud(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&uh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function zs(s,t){return Ee(s.prev,s,s.next)<0?Ee(s,t,s.next)>=0&&Ee(s,s.prev,t)>=0:Ee(s,t,s.prev)<0||Ee(s,s.next,t)<0}function dd(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function dh(s,t){const e=Pa(s.i,s.x,s.y),n=Pa(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kl(s,t,e,n){const i=Pa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Pa(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fd(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class pd{static triangulate(t,e,n=2){return Ju(t,e,n)}}class Qi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Qi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Hl(t),Gl(n,t);let o=t.length;e.forEach(Hl);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Gl(n,e[l]);const a=pd.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Hl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Gl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Xr extends Re{constructor(t=new $a([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ue(i,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:md;let S,_=!1,R,L,T,P;p&&(S=p.getSpacedPoints(h),_=!0,d=!1,R=p.computeFrenetFrames(h,!1),L=new C,T=new C,P=new C),d||(m=0,f=0,g=0,x=0);const M=a.extractPoints(c);let b=M.shape;const U=M.holes;if(!Qi.isClockWise(b)){b=b.reverse();for(let pt=0,ft=U.length;pt<ft;pt++){const ht=U[pt];Qi.isClockWise(ht)&&(U[pt]=ht.reverse())}}function K(pt){const ht=10000000000000001e-36;let ut=pt[0];for(let wt=1;wt<=pt.length;wt++){const xt=wt%pt.length,bt=pt[xt],D=bt.x-ut.x,B=bt.y-ut.y,y=D*D+B*B,v=Math.max(Math.abs(bt.x),Math.abs(bt.y),Math.abs(ut.x),Math.abs(ut.y)),E=ht*v*v;if(y<=E){pt.splice(xt,1),wt--;continue}ut=bt}}K(b),U.forEach(K);const tt=U.length,X=b;for(let pt=0;pt<tt;pt++){const ft=U[pt];b=b.concat(ft)}function J(pt,ft,ht){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(ft,ht)}const rt=b.length;function j(pt,ft,ht){let ut,wt,xt;const bt=pt.x-ft.x,D=pt.y-ft.y,B=ht.x-pt.x,y=ht.y-pt.y,v=bt*bt+D*D,E=bt*y-D*B;if(Math.abs(E)>Number.EPSILON){const I=Math.sqrt(v),N=Math.sqrt(B*B+y*y),O=ft.x-D/I,V=ft.y+bt/I,k=ht.x-y/N,nt=ht.y+B/N,st=((k-O)*y-(nt-V)*B)/(bt*y-D*B);ut=O+bt*st-pt.x,wt=V+D*st-pt.y;const Y=ut*ut+wt*wt;if(Y<=2)return new it(ut,wt);xt=Math.sqrt(Y/2)}else{let I=!1;bt>Number.EPSILON?B>Number.EPSILON&&(I=!0):bt<-Number.EPSILON?B<-Number.EPSILON&&(I=!0):Math.sign(D)===Math.sign(y)&&(I=!0),I?(ut=-D,wt=bt,xt=Math.sqrt(v)):(ut=bt,wt=D,xt=Math.sqrt(v/2))}return new it(ut/xt,wt/xt)}const yt=[];for(let pt=0,ft=X.length,ht=ft-1,ut=pt+1;pt<ft;pt++,ht++,ut++)ht===ft&&(ht=0),ut===ft&&(ut=0),yt[pt]=j(X[pt],X[ht],X[ut]);const Et=[];let Dt,Yt=yt.concat();for(let pt=0,ft=tt;pt<ft;pt++){const ht=U[pt];Dt=[];for(let ut=0,wt=ht.length,xt=wt-1,bt=ut+1;ut<wt;ut++,xt++,bt++)xt===wt&&(xt=0),bt===wt&&(bt=0),Dt[ut]=j(ht[ut],ht[xt],ht[bt]);Et.push(Dt),Yt=Yt.concat(Dt)}let jt;if(m===0)jt=Qi.triangulateShape(X,U);else{const pt=[],ft=[];for(let ht=0;ht<m;ht++){const ut=ht/m,wt=f*Math.cos(ut*Math.PI/2),xt=g*Math.sin(ut*Math.PI/2)+x;for(let bt=0,D=X.length;bt<D;bt++){const B=J(X[bt],yt[bt],xt);zt(B.x,B.y,-wt),ut===0&&pt.push(B)}for(let bt=0,D=tt;bt<D;bt++){const B=U[bt];Dt=Et[bt];const y=[];for(let v=0,E=B.length;v<E;v++){const I=J(B[v],Dt[v],xt);zt(I.x,I.y,-wt),ut===0&&y.push(I)}ut===0&&ft.push(y)}}jt=Qi.triangulateShape(pt,ft)}const Ot=jt.length,Xt=g+x;for(let pt=0;pt<rt;pt++){const ft=d?J(b[pt],Yt[pt],Xt):b[pt];_?(T.copy(R.normals[0]).multiplyScalar(ft.x),L.copy(R.binormals[0]).multiplyScalar(ft.y),P.copy(S[0]).add(T).add(L),zt(P.x,P.y,P.z)):zt(ft.x,ft.y,0)}for(let pt=1;pt<=h;pt++)for(let ft=0;ft<rt;ft++){const ht=d?J(b[ft],Yt[ft],Xt):b[ft];_?(T.copy(R.normals[pt]).multiplyScalar(ht.x),L.copy(R.binormals[pt]).multiplyScalar(ht.y),P.copy(S[pt]).add(T).add(L),zt(P.x,P.y,P.z)):zt(ht.x,ht.y,u/h*pt)}for(let pt=m-1;pt>=0;pt--){const ft=pt/m,ht=f*Math.cos(ft*Math.PI/2),ut=g*Math.sin(ft*Math.PI/2)+x;for(let wt=0,xt=X.length;wt<xt;wt++){const bt=J(X[wt],yt[wt],ut);zt(bt.x,bt.y,u+ht)}for(let wt=0,xt=U.length;wt<xt;wt++){const bt=U[wt];Dt=Et[wt];for(let D=0,B=bt.length;D<B;D++){const y=J(bt[D],Dt[D],ut);_?zt(y.x,y.y+S[h-1].y,S[h-1].x+ht):zt(y.x,y.y,u+ht)}}}at(),mt();function at(){const pt=i.length/3;if(d){let ft=0,ht=rt*ft;for(let ut=0;ut<Ot;ut++){const wt=jt[ut];Nt(wt[2]+ht,wt[1]+ht,wt[0]+ht)}ft=h+m*2,ht=rt*ft;for(let ut=0;ut<Ot;ut++){const wt=jt[ut];Nt(wt[0]+ht,wt[1]+ht,wt[2]+ht)}}else{for(let ft=0;ft<Ot;ft++){const ht=jt[ft];Nt(ht[2],ht[1],ht[0])}for(let ft=0;ft<Ot;ft++){const ht=jt[ft];Nt(ht[0]+rt*h,ht[1]+rt*h,ht[2]+rt*h)}}n.addGroup(pt,i.length/3-pt,0)}function mt(){const pt=i.length/3;let ft=0;Lt(X,ft),ft+=X.length;for(let ht=0,ut=U.length;ht<ut;ht++){const wt=U[ht];Lt(wt,ft),ft+=wt.length}n.addGroup(pt,i.length/3-pt,1)}function Lt(pt,ft){let ht=pt.length;for(;--ht>=0;){const ut=ht;let wt=ht-1;wt<0&&(wt=pt.length-1);for(let xt=0,bt=h+m*2;xt<bt;xt++){const D=rt*xt,B=rt*(xt+1),y=ft+ut+D,v=ft+wt+D,E=ft+wt+B,I=ft+ut+B;te(y,v,E,I)}}}function zt(pt,ft,ht){l.push(pt),l.push(ft),l.push(ht)}function Nt(pt,ft,ht){ve(pt),ve(ft),ve(ht);const ut=i.length/3,wt=w.generateTopUV(n,i,ut-3,ut-2,ut-1);z(wt[0]),z(wt[1]),z(wt[2])}function te(pt,ft,ht,ut){ve(pt),ve(ft),ve(ut),ve(ft),ve(ht),ve(ut);const wt=i.length/3,xt=w.generateSideWallUV(n,i,wt-6,wt-3,wt-2,wt-1);z(xt[0]),z(xt[1]),z(xt[3]),z(xt[1]),z(xt[2]),z(xt[3])}function ve(pt){i.push(l[pt*3+0]),i.push(l[pt*3+1]),i.push(l[pt*3+2])}function z(pt){r.push(pt.x),r.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new kr[i.type]().fromJSON(i)),new Xr(n,t.options)}}const md={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-u),new it(d,1-g),new it(x,1-p)]:[new it(a,1-l),new it(h,1-u),new it(f,1-g),new it(m,1-p)]}};function gd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $i extends ja{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $i(t.radius,t.detail)}}class We extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const w=p*d-o;for(let S=0;S<c;S++){const _=S*u-r;g.push(_,-w,0),x.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const S=w+c*p,_=w+c*(p+1),R=w+1+c*(p+1),L=w+1+c*p;f.push(S,_,L),f.push(_,R,L)}this.setIndex(f),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.widthSegments,t.heightSegments)}}class dn extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new C,d=new C,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const w=[],S=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const L=R/e;u.x=-t*Math.cos(i+L*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(i+L*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(L+_,1-S),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const S=h[p][w+1],_=h[p][w],R=h[p+1][w],L=h[p+1][w+1];(p!==0||o>0)&&f.push(S,_,L),(p!==n-1||l<Math.PI)&&f.push(_,R,L)}this.setIndex(f),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ls extends Re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,w=(i+1)*f+g;o.push(x,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class tl extends Re{constructor(t=new ah(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new it;let h=new C;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),w(),p()}function m(S){h=t.getPointAt(S/e,h);const _=o.normals[S],R=o.binormals[S];for(let L=0;L<=i;L++){const T=L/i*Math.PI*2,P=Math.sin(T),M=-Math.cos(T);l.x=M*_.x+P*R.x,l.y=M*_.y+P*R.y,l.z=M*_.z+P*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let _=1;_<=i;_++){const R=(i+1)*(S-1)+(_-1),L=(i+1)*S+(_-1),T=(i+1)*S+_,P=(i+1)*(S-1)+_;g.push(R,L,P),g.push(L,T,P)}}function w(){for(let S=0;S<=e;S++)for(let _=0;_<=i;_++)c.x=S/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new tl(new kr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class vd extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vn extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _s extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class xd extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class yd extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Co={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class _d{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Md=new _d;class el{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}el.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gi=new WeakMap;class Sd extends el{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Co.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Gi.get(o);u===void 0&&(u=[],Gi.set(o,u)),u.push({onLoad:e,onError:i})}return o}const a=Ns("img");function l(){h(),e&&e(this);const u=Gi.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Gi.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Co.remove(`image:${t}`);const d=Gi.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Gi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Co.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class bd extends el{constructor(t){super(t)}load(t,e,n,i){const r=new Oe,o=new Sd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class nl extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wd extends nl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ro=new he,Vl=new C,Wl=new C;class fh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vl),Wl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wl),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xl=new he,Ms=new C,Po=new C;class Td extends fh{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ms),Po.copy(n.position),Po.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Po),n.updateMatrixWorld(),i.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Xl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,n.coordinateSystem,n.reversedDepth)}}class il extends nl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Td}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sl extends Jc{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ed extends fh{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ql extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Ed}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ad extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Cd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Yl(s,t,e,n){const i=Rd(n);switch(e){case Oc:return s*t;case Bc:return s*t/i.components*i.byteLength;case Ga:return s*t/i.components*i.byteLength;case kc:return s*t*2/i.components*i.byteLength;case Va:return s*t*2/i.components*i.byteLength;case zc:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case Wa:return s*t*4/i.components*i.byteLength;case Rr:case Pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $o:case ea:return Math.max(s,16)*Math.max(t,8)/4;case Qo:case ta:return Math.max(s,8)*Math.max(t,8)/2;case na:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case xa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ya:case _a:case Ma:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Sa:case ba:return Math.ceil(s/4)*Math.ceil(t/4)*8;case wa:case Ta:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rd(s){switch(s){case Cn:case Ic:return{byteLength:1,components:1};case Ds:case Uc:case Mn:return{byteLength:2,components:1};case ka:case Ha:return{byteLength:2,components:4};case _i:case Ba:case On:return{byteLength:4,components:1};case Nc:case Fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ph(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Pd(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Dd=`#ifdef USE_ALPHAHASH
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
#endif`,Id=`#ifdef USE_ALPHAMAP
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
#endif`,Hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vd=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nf=`vec3 transformedNormal = objectNormal;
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
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yf=`#ifdef USE_GRADIENTMAP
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
}`,_f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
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
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rf=`PhysicalMaterial material;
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
#endif`,Pf=`struct PhysicalMaterial {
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
}`,Df=`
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,Gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,B0=`#define DISTANCE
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
}`,k0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,tp=`#define PHONG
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
}`,ep=`#define STANDARD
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
}`,np=`#define STANDARD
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
}`,ip=`#define TOON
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
}`,sp=`#define TOON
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
}`,rp=`uniform float size;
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
}`,op=`uniform vec3 diffuse;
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
}`,ap=`#include <common>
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
}`,lp=`uniform vec3 color;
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
}`,cp=`uniform float rotation;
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
}`,hp=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Dd,alphahash_pars_fragment:Ld,alphamap_fragment:Id,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:Od,aomap_pars_fragment:zd,batching_pars_vertex:Bd,batching_vertex:kd,begin_vertex:Hd,beginnormal_vertex:Gd,bsdfs:Vd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:Kd,color_fragment:jd,color_pars_fragment:Jd,color_pars_vertex:Qd,color_vertex:$d,common:tf,cube_uv_reflection_fragment:ef,defaultnormal_vertex:nf,displacementmap_pars_vertex:sf,displacementmap_vertex:rf,emissivemap_fragment:of,emissivemap_pars_fragment:af,colorspace_fragment:lf,colorspace_pars_fragment:cf,envmap_fragment:hf,envmap_common_pars_fragment:uf,envmap_pars_fragment:df,envmap_pars_vertex:ff,envmap_physical_pars_fragment:wf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:gf,fog_fragment:vf,fog_pars_fragment:xf,gradientmap_pars_fragment:yf,lightmap_pars_fragment:_f,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:Sf,lights_pars_begin:bf,lights_toon_fragment:Tf,lights_toon_pars_fragment:Ef,lights_phong_fragment:Af,lights_phong_pars_fragment:Cf,lights_physical_fragment:Rf,lights_physical_pars_fragment:Pf,lights_fragment_begin:Df,lights_fragment_maps:Lf,lights_fragment_end:If,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:Of,map_fragment:zf,map_pars_fragment:Bf,map_particle_fragment:kf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Gf,metalnessmap_pars_fragment:Vf,morphinstance_vertex:Wf,morphcolor_vertex:Xf,morphnormal_vertex:qf,morphtarget_pars_vertex:Yf,morphtarget_vertex:Zf,normal_fragment_begin:Kf,normal_fragment_maps:jf,normal_pars_fragment:Jf,normal_pars_vertex:Qf,normal_vertex:$f,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:o0,premultiplied_alpha_fragment:a0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:v0,skinning_pars_vertex:x0,skinning_vertex:y0,skinnormal_vertex:_0,specularmap_fragment:M0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:E0,uv_pars_fragment:A0,uv_pars_vertex:C0,uv_vertex:R0,worldpos_vertex:P0,background_vert:D0,background_frag:L0,backgroundCube_vert:I0,backgroundCube_frag:U0,cube_vert:N0,cube_frag:F0,depth_vert:O0,depth_frag:z0,distanceRGBA_vert:B0,distanceRGBA_frag:k0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:V0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:Z0,meshmatcap_vert:K0,meshmatcap_frag:j0,meshnormal_vert:J0,meshnormal_frag:Q0,meshphong_vert:$0,meshphong_frag:tp,meshphysical_vert:ep,meshphysical_frag:np,meshtoon_vert:ip,meshtoon_frag:sp,points_vert:rp,points_frag:op,shadow_vert:ap,shadow_frag:lp,sprite_vert:cp,sprite_frag:hp},At={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},wn={basic:{uniforms:Ve([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ve([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Kt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ve([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ve([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ve([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Kt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ve([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ve([At.points,At.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ve([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ve([At.common,At.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ve([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ve([At.sprite,At.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ve([At.common,At.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ve([At.lights,At.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};wn.physical={uniforms:Ve([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const yr={r:0,b:0,g:0},oi=new fn,up=new he;function dp(s,t,e,n,i,r,o){const a=new Kt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function x(S){let _=!1;const R=g(S);R===null?p(a,l):R&&R.isColor&&(p(R,1),_=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,_){const R=g(_);R&&(R.isCubeTexture||R.mapping===Gr)?(h===void 0&&(h=new re(new Ct(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:os(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),oi.copy(_.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(up.makeRotationFromEuler(oi)),h.material.toneMapped=ce.getTransfer(R.colorSpace)!==ge,(u!==R||d!==R.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new re(new We(2,2),new Le({name:"BackgroundMaterial",uniforms:os(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ce.getTransfer(R.colorSpace)!==ge,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,_){S.getRGB(yr,jc(s)),n.buffers.color.setClear(yr.r,yr.g,yr.b,_,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:m,dispose:w}}function fp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(b,U,H,K,tt){let X=!1;const J=u(K,H,U);r!==J&&(r=J,c(r.object)),X=f(b,K,H,tt),X&&g(b,K,H,tt),tt!==null&&t.update(tt,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(b,U,H,K),tt!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,U,H){const K=H.wireframe===!0;let tt=n[b.id];tt===void 0&&(tt={},n[b.id]=tt);let X=tt[U.id];X===void 0&&(X={},tt[U.id]=X);let J=X[K];return J===void 0&&(J=d(l()),X[K]=J),J}function d(b){const U=[],H=[],K=[];for(let tt=0;tt<e;tt++)U[tt]=0,H[tt]=0,K[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:K,object:b,attributes:{},index:null}}function f(b,U,H,K){const tt=r.attributes,X=U.attributes;let J=0;const rt=H.getAttributes();for(const j in rt)if(rt[j].location>=0){const Et=tt[j];let Dt=X[j];if(Dt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(Dt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(Dt=b.instanceColor)),Et===void 0||Et.attribute!==Dt||Dt&&Et.data!==Dt.data)return!0;J++}return r.attributesNum!==J||r.index!==K}function g(b,U,H,K){const tt={},X=U.attributes;let J=0;const rt=H.getAttributes();for(const j in rt)if(rt[j].location>=0){let Et=X[j];Et===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(Et=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(Et=b.instanceColor));const Dt={};Dt.attribute=Et,Et&&Et.data&&(Dt.data=Et.data),tt[j]=Dt,J++}r.attributes=tt,r.attributesNum=J,r.index=K}function x(){const b=r.newAttributes;for(let U=0,H=b.length;U<H;U++)b[U]=0}function m(b){p(b,0)}function p(b,U){const H=r.newAttributes,K=r.enabledAttributes,tt=r.attributeDivisors;H[b]=1,K[b]===0&&(s.enableVertexAttribArray(b),K[b]=1),tt[b]!==U&&(s.vertexAttribDivisor(b,U),tt[b]=U)}function w(){const b=r.newAttributes,U=r.enabledAttributes;for(let H=0,K=U.length;H<K;H++)U[H]!==b[H]&&(s.disableVertexAttribArray(H),U[H]=0)}function S(b,U,H,K,tt,X,J){J===!0?s.vertexAttribIPointer(b,U,H,tt,X):s.vertexAttribPointer(b,U,H,K,tt,X)}function _(b,U,H,K){x();const tt=K.attributes,X=H.getAttributes(),J=U.defaultAttributeValues;for(const rt in X){const j=X[rt];if(j.location>=0){let yt=tt[rt];if(yt===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),yt!==void 0){const Et=yt.normalized,Dt=yt.itemSize,Yt=t.get(yt);if(Yt===void 0)continue;const jt=Yt.buffer,Ot=Yt.type,Xt=Yt.bytesPerElement,at=Ot===s.INT||Ot===s.UNSIGNED_INT||yt.gpuType===Ba;if(yt.isInterleavedBufferAttribute){const mt=yt.data,Lt=mt.stride,zt=yt.offset;if(mt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<j.locationSize;Nt++)p(j.location+Nt,mt.meshPerAttribute);b.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Nt=0;Nt<j.locationSize;Nt++)m(j.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let Nt=0;Nt<j.locationSize;Nt++)S(j.location+Nt,Dt/j.locationSize,Ot,Et,Lt*Xt,(zt+Dt/j.locationSize*Nt)*Xt,at)}else{if(yt.isInstancedBufferAttribute){for(let mt=0;mt<j.locationSize;mt++)p(j.location+mt,yt.meshPerAttribute);b.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let mt=0;mt<j.locationSize;mt++)m(j.location+mt);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let mt=0;mt<j.locationSize;mt++)S(j.location+mt,Dt/j.locationSize,Ot,Et,Dt*Xt,Dt/j.locationSize*mt*Xt,at)}}else if(J!==void 0){const Et=J[rt];if(Et!==void 0)switch(Et.length){case 2:s.vertexAttrib2fv(j.location,Et);break;case 3:s.vertexAttrib3fv(j.location,Et);break;case 4:s.vertexAttrib4fv(j.location,Et);break;default:s.vertexAttrib1fv(j.location,Et)}}}}w()}function R(){P();for(const b in n){const U=n[b];for(const H in U){const K=U[H];for(const tt in K)h(K[tt].object),delete K[tt];delete U[H]}delete n[b]}}function L(b){if(n[b.id]===void 0)return;const U=n[b.id];for(const H in U){const K=U[H];for(const tt in K)h(K[tt].object),delete K[tt];delete U[H]}delete n[b.id]}function T(b){for(const U in n){const H=n[U];if(H[b.id]===void 0)continue;const K=H[b.id];for(const tt in K)h(K[tt].object),delete K[tt];delete H[b.id]}}function P(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:L,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function pp(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==_n&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const P=T===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Cn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==On&&!P)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:R,maxSamples:L}}function gp(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ui,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,S=w*4;let _=p.clippingState||null;l.value=_,_=h(g,d,S,f);for(let R=0;R!==S;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=f;S!==x;++S,_+=4)o.copy(u[S]).applyMatrix4(w,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function vp(s){let t=new WeakMap;function e(o,a){return a===Fr?o.mapping=is:a===jo&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fr||a===jo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Lu(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ts=4,Zl=[.125,.215,.35,.446,.526,.582],pi=20,Do=new sl,Kl=new Kt;let Lo=null,Io=0,Uo=0,No=!1;const di=(1+Math.sqrt(5))/2,Vi=1/di,jl=[new C(-di,Vi,0),new C(di,Vi,0),new C(-Vi,0,di),new C(Vi,0,di),new C(0,di,-Vi),new C(0,di,Vi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],xp=new C;class Da{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=xp}=r;Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lo,Io,Uo),this._renderer.xr.enabled=No,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Mn,format:_n,colorSpace:rs,depthBuffer:!1},i=Jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yp(r)),this._blurMaterial=_p(r,t,e)}return i}_compileMaterial(t){const e=new re(this._lodPlanes[0],t);this._renderer.compile(e,Do)}_sceneToCubeUV(t,e,n,i,r){const l=new tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Kl),u.toneMapping=Kn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new un({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new re(new Ct,x);let p=!1;const w=t.background;w?w.isColor&&(x.color.copy(w),t.background=null,p=!0):(x.color.copy(Kl),p=!0);for(let S=0;S<6;S++){const _=S%3;_===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):_===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const R=this._cubeSize;_r(i,_*R,S>2?R:0,R,R),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===is||t.mapping===ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$l()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ql());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;_r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Do)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jl[(i-r-1)%jl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new re(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*pi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):pi;m>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);const p=[];let w=0;for(let T=0;T<pi;++T){const P=T/x,M=Math.exp(-P*P/2);p.push(M),T===0?w+=M:T<m&&(w+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const _=this._sizeLods[i],R=3*_*(i>S-ts?i-S+ts:0),L=4*(this._cubeSize-_);_r(e,R,L,3*_,2*_),l.setRenderTarget(e),l.render(u,Do)}}function yp(s){const t=[],e=[],n=[];let i=s;const r=s-ts+1+Zl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-ts?l=Zl[o-s+ts-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*f),S=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let L=0;L<f;L++){const T=L%3*2/3-1,P=L>2?0:-1,M=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];w.set(M,x*g*L),S.set(d,m*g*L);const b=[L,L,L,L,L,L];_.set(b,p*g*L)}const R=new Re;R.setAttribute("position",new sn(w,x)),R.setAttribute("uv",new sn(S,m)),R.setAttribute("faceIndex",new sn(_,p)),t.push(R),i>ts&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jl(s,t,e){const n=new nn(s,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function _p(s,t,e){const n=new Float32Array(pi),i=new C(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:rl(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Ql(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function $l(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function Mp(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fr||l===jo,h=l===is||l===ss;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Da(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Da(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Sp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bp(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const w=f.array;x=f.version;for(let S=0,_=w.length;S<_;S+=3){const R=w[S+0],L=w[S+1],T=w[S+2];d.push(R,L,L,T,T,R)}}else if(g!==void 0){const w=g.array;x=g.version;for(let S=0,_=w.length/3-1;S<_;S+=3){const R=S+0,L=S+1,T=S+2;d.push(R,L,L,T,T,R)}}else return;const m=new(Vc(d)?Kc:Zc)(d,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function wp(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*x[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ep(s,t,e){const n=new WeakMap,i=new _e;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let R=a.attributes.position.count*_,L=1;R>t.maxTextureSize&&(L=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const T=new Float32Array(R*L*4*u),P=new Wc(T,R,L,u);P.type=On,P.needsUpdate=!0;const M=_*4;for(let U=0;U<u;U++){const H=p[U],K=w[U],tt=S[U],X=R*L*4*U;for(let J=0;J<H.count;J++){const rt=J*M;g===!0&&(i.fromBufferAttribute(H,J),T[X+rt+0]=i.x,T[X+rt+1]=i.y,T[X+rt+2]=i.z,T[X+rt+3]=0),x===!0&&(i.fromBufferAttribute(K,J),T[X+rt+4]=i.x,T[X+rt+5]=i.y,T[X+rt+6]=i.z,T[X+rt+7]=0),m===!0&&(i.fromBufferAttribute(tt,J),T[X+rt+8]=i.x,T[X+rt+9]=i.y,T[X+rt+10]=i.z,T[X+rt+11]=tt.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new it(R,L)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Ap(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const mh=new Oe,tc=new eh(1,1),gh=new Wc,vh=new gu,xh=new Qc,ec=[],nc=[],ic=new Float32Array(16),sc=new Float32Array(9),rc=new Float32Array(4);function us(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ec[i];if(r===void 0&&(r=new Float32Array(i),ec[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function qr(s,t){let e=nc[t];e===void 0&&(e=new Int32Array(t),nc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Cp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function Pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function Dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function Lp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;rc.set(n),s.uniformMatrix2fv(this.addr,!1,rc),Ue(e,n)}}function Ip(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;sc.set(n),s.uniformMatrix3fv(this.addr,!1,sc),Ue(e,n)}}function Up(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;ic.set(n),s.uniformMatrix4fv(this.addr,!1,ic),Ue(e,n)}}function Np(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function Op(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function Bp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function Hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function Gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function Vp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(tc.compareFunction=Gc,r=tc):r=mh,e.setTexture2D(t||r,i)}function Wp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vh,i)}function Xp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xh,i)}function qp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gh,i)}function Yp(s){switch(s){case 5126:return Cp;case 35664:return Rp;case 35665:return Pp;case 35666:return Dp;case 35674:return Lp;case 35675:return Ip;case 35676:return Up;case 5124:case 35670:return Np;case 35667:case 35671:return Fp;case 35668:case 35672:return Op;case 35669:case 35673:return zp;case 5125:return Bp;case 36294:return kp;case 36295:return Hp;case 36296:return Gp;case 35678:case 36198:case 36298:case 36306:case 35682:return Vp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return qp}}function Zp(s,t){s.uniform1fv(this.addr,t)}function Kp(s,t){const e=us(t,this.size,2);s.uniform2fv(this.addr,e)}function jp(s,t){const e=us(t,this.size,3);s.uniform3fv(this.addr,e)}function Jp(s,t){const e=us(t,this.size,4);s.uniform4fv(this.addr,e)}function Qp(s,t){const e=us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $p(s,t){const e=us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function tm(s,t){const e=us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function em(s,t){s.uniform1iv(this.addr,t)}function nm(s,t){s.uniform2iv(this.addr,t)}function im(s,t){s.uniform3iv(this.addr,t)}function sm(s,t){s.uniform4iv(this.addr,t)}function rm(s,t){s.uniform1uiv(this.addr,t)}function om(s,t){s.uniform2uiv(this.addr,t)}function am(s,t){s.uniform3uiv(this.addr,t)}function lm(s,t){s.uniform4uiv(this.addr,t)}function cm(s,t,e){const n=this.cache,i=t.length,r=qr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||mh,r[o])}function hm(s,t,e){const n=this.cache,i=t.length,r=qr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||vh,r[o])}function um(s,t,e){const n=this.cache,i=t.length,r=qr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||xh,r[o])}function dm(s,t,e){const n=this.cache,i=t.length,r=qr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||gh,r[o])}function fm(s){switch(s){case 5126:return Zp;case 35664:return Kp;case 35665:return jp;case 35666:return Jp;case 35674:return Qp;case 35675:return $p;case 35676:return tm;case 5124:case 35670:return em;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return om;case 36295:return am;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return dm}}class pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yp(e.type)}}class mm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fm(e.type)}}class gm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function oc(s,t){s.seq.push(t),s.map[t.id]=t}function vm(s,t,e){const n=s.name,i=n.length;for(Fo.lastIndex=0;;){const r=Fo.exec(n),o=Fo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){oc(e,c===void 0?new pm(a,s,t):new mm(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new gm(a),oc(e,u)),e=u}}}class Ir{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);vm(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ac(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const xm=37297;let ym=0;function _m(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const lc=new Qt;function Mm(s){ce._getMatrix(lc,ce.workingColorSpace,s);const t=`mat3( ${lc.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case Or:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function cc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_m(s.getShaderSource(t),a)}else return r}function Sm(s,t){const e=Mm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bm(s,t){let e;switch(t){case Ac:e="Linear";break;case Cc:e="Reinhard";break;case Rc:e="Cineon";break;case za:e="ACESFilmic";break;case Dc:e="AgX";break;case Lc:e="Neutral";break;case Pc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mr=new C;function wm(){ce.getLuminanceCoefficients(Mr);const s=Mr.x.toFixed(4),t=Mr.y.toFixed(4),e=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Em(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Am(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Es(s){return s!==""}function hc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function La(s){return s.replace(Cm,Pm)}const Rm=new Map;function Pm(s,t){let e=$t[t];if(e===void 0){const n=Rm.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return La(e)}const Dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(s){return s.replace(Dm,Lm)}function Lm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function fc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Im(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Oa?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function Um(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Nm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ss:t="ENVMAP_MODE_REFRACTION";break}return t}function Fm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ec:t="ENVMAP_BLENDING_MULTIPLY";break;case Kh:t="ENVMAP_BLENDING_MIX";break;case jh:t="ENVMAP_BLENDING_ADD";break}return t}function Om(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zm(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Im(e),c=Um(e),h=Nm(e),u=Fm(e),d=Om(e),f=Tm(e),g=Em(r),x=i.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),p.length>0&&(p+=`
`)):(m=[fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),p=[fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Kn?bm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Sm("linearToOutputTexel",e.outputColorSpace),wm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=La(o),o=hc(o,e),o=uc(o,e),a=La(a),a=hc(a,e),a=uc(a,e),o=dc(o),a=dc(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=w+m+o,_=w+p+a,R=ac(i,i.VERTEX_SHADER,S),L=ac(i,i.FRAGMENT_SHADER,_);i.attachShader(x,R),i.attachShader(x,L),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(U){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(x)||"",K=i.getShaderInfoLog(R)||"",tt=i.getShaderInfoLog(L)||"",X=H.trim(),J=K.trim(),rt=tt.trim();let j=!0,yt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,R,L);else{const Et=cc(i,R,"vertex"),Dt=cc(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+Et+`
`+Dt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(J===""||rt==="")&&(yt=!1);yt&&(U.diagnostics={runnable:j,programLog:X,vertexShader:{log:J,prefix:m},fragmentShader:{log:rt,prefix:p}})}i.deleteShader(R),i.deleteShader(L),P=new Ir(i,x),M=Am(i,x)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,xm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ym++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=L,this}let Bm=0;class km{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Hm(t),e.set(t,n)),n}}class Hm{constructor(t){this.id=Bm++,this.code=t,this.usedTimes=0}}function Gm(s,t,e,n,i,r,o){const a=new qc,l=new km,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,U,H,K){const tt=H.fog,X=K.geometry,J=M.isMeshStandardMaterial?H.environment:null,rt=(M.isMeshStandardMaterial?e:t).get(M.envMap||J),j=rt&&rt.mapping===Gr?rt.image.height:null,yt=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Dt=Et!==void 0?Et.length:0;let Yt=0;X.morphAttributes.position!==void 0&&(Yt=1),X.morphAttributes.normal!==void 0&&(Yt=2),X.morphAttributes.color!==void 0&&(Yt=3);let jt,Ot,Xt,at;if(yt){const ie=wn[yt];jt=ie.vertexShader,Ot=ie.fragmentShader}else jt=M.vertexShader,Ot=M.fragmentShader,l.update(M),Xt=l.getVertexShaderID(M),at=l.getFragmentShaderID(M);const mt=s.getRenderTarget(),Lt=s.state.buffers.depth.getReversed(),zt=K.isInstancedMesh===!0,Nt=K.isBatchedMesh===!0,te=!!M.map,ve=!!M.matcap,z=!!rt,pt=!!M.aoMap,ft=!!M.lightMap,ht=!!M.bumpMap,ut=!!M.normalMap,wt=!!M.displacementMap,xt=!!M.emissiveMap,bt=!!M.metalnessMap,D=!!M.roughnessMap,B=M.anisotropy>0,y=M.clearcoat>0,v=M.dispersion>0,E=M.iridescence>0,I=M.sheen>0,N=M.transmission>0,O=B&&!!M.anisotropyMap,V=y&&!!M.clearcoatMap,k=y&&!!M.clearcoatNormalMap,nt=y&&!!M.clearcoatRoughnessMap,st=E&&!!M.iridescenceMap,Y=E&&!!M.iridescenceThicknessMap,G=I&&!!M.sheenColorMap,et=I&&!!M.sheenRoughnessMap,gt=!!M.specularMap,ct=!!M.specularColorMap,St=!!M.specularIntensityMap,F=N&&!!M.transmissionMap,lt=N&&!!M.thicknessMap,vt=!!M.gradientMap,_t=!!M.alphaMap,dt=M.alphaTest>0,ot=!!M.alphaHash,Pt=!!M.extensions;let Gt=Kn;M.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Gt=s.toneMapping);const pe={shaderID:yt,shaderType:M.type,shaderName:M.name,vertexShader:jt,fragmentShader:Ot,defines:M.defines,customVertexShaderID:Xt,customFragmentShaderID:at,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&K._colorsTexture!==null,instancing:zt,instancingColor:zt&&K.instanceColor!==null,instancingMorph:zt&&K.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?s.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:rs,alphaToCoverage:!!M.alphaToCoverage,map:te,matcap:ve,envMap:z,envMapMode:z&&rt.mapping,envMapCubeUVHeight:j,aoMap:pt,lightMap:ft,bumpMap:ht,normalMap:ut,displacementMap:d&&wt,emissiveMap:xt,normalMapObjectSpace:ut&&M.normalMapType===tu,normalMapTangentSpace:ut&&M.normalMapType===Hc,metalnessMap:bt,roughnessMap:D,anisotropy:B,anisotropyMap:O,clearcoat:y,clearcoatMap:V,clearcoatNormalMap:k,clearcoatRoughnessMap:nt,dispersion:v,iridescence:E,iridescenceMap:st,iridescenceThicknessMap:Y,sheen:I,sheenColorMap:G,sheenRoughnessMap:et,specularMap:gt,specularColorMap:ct,specularIntensityMap:St,transmission:N,transmissionMap:F,thicknessMap:lt,gradientMap:vt,opaque:M.transparent===!1&&M.blending===yi&&M.alphaToCoverage===!1,alphaMap:_t,alphaTest:dt,alphaHash:ot,combine:M.combine,mapUv:te&&x(M.map.channel),aoMapUv:pt&&x(M.aoMap.channel),lightMapUv:ft&&x(M.lightMap.channel),bumpMapUv:ht&&x(M.bumpMap.channel),normalMapUv:ut&&x(M.normalMap.channel),displacementMapUv:wt&&x(M.displacementMap.channel),emissiveMapUv:xt&&x(M.emissiveMap.channel),metalnessMapUv:bt&&x(M.metalnessMap.channel),roughnessMapUv:D&&x(M.roughnessMap.channel),anisotropyMapUv:O&&x(M.anisotropyMap.channel),clearcoatMapUv:V&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:k&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:G&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:et&&x(M.sheenRoughnessMap.channel),specularMapUv:gt&&x(M.specularMap.channel),specularColorMapUv:ct&&x(M.specularColorMap.channel),specularIntensityMapUv:St&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:lt&&x(M.thicknessMap.channel),alphaMapUv:_t&&x(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ut||B),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!X.attributes.uv&&(te||_t),fog:!!tt,useFog:M.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Lt,skinning:K.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Yt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:Gt,decodeVideoTexture:te&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:xt&&M.emissiveMap.isVideoTexture===!0&&ce.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Fe,flipSided:M.side===Xe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&M.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const U in M.defines)b.push(U),b.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(w(b,M),S(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function w(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function S(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const b=g[M.type];let U;if(b){const H=wn[b];U=jn.clone(H.uniforms)}else U=M.uniforms;return U}function R(M,b){let U;for(let H=0,K=h.length;H<K;H++){const tt=h[H];if(tt.cacheKey===b){U=tt,++U.usedTimes;break}}return U===void 0&&(U=new zm(s,b,M,r),h.push(U)),U}function L(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:L,releaseShaderCache:T,programs:h,dispose:P}}function Vm(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Wm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function pc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function mc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Wm),n.length>1&&n.sort(d||pc),i.length>1&&i.sort(d||pc)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Xm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new mc,s.set(n,[o])):i>=r.length?(o=new mc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function qm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Kt};break;case"SpotLight":e={position:new C,direction:new C,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function Ym(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Zm=0;function Km(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function jm(s){const t=new qm,e=Ym(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,r=new he,o=new he;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,w=0,S=0,_=0,R=0,L=0,T=0;c.sort(Km);for(let M=0,b=c.length;M<b;M++){const U=c[M],H=U.color,K=U.intensity,tt=U.distance,X=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=H.r*K,u+=H.g*K,d+=H.b*K;else if(U.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(U.sh.coefficients[J],K);T++}else if(U.isDirectionalLight){const J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const rt=U.shadow,j=e.get(U);j.shadowIntensity=rt.intensity,j.shadowBias=rt.bias,j.shadowNormalBias=rt.normalBias,j.shadowRadius=rt.radius,j.shadowMapSize=rt.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=U.shadow.matrix,w++}n.directional[f]=J,f++}else if(U.isSpotLight){const J=t.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(H).multiplyScalar(K),J.distance=tt,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,n.spot[x]=J;const rt=U.shadow;if(U.map&&(n.spotLightMap[R]=U.map,R++,rt.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[x]=rt.matrix,U.castShadow){const j=e.get(U);j.shadowIntensity=rt.intensity,j.shadowBias=rt.bias,j.shadowNormalBias=rt.normalBias,j.shadowRadius=rt.radius,j.shadowMapSize=rt.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=X,_++}x++}else if(U.isRectAreaLight){const J=t.get(U);J.color.copy(H).multiplyScalar(K),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=J,m++}else if(U.isPointLight){const J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){const rt=U.shadow,j=e.get(U);j.shadowIntensity=rt.intensity,j.shadowBias=rt.bias,j.shadowNormalBias=rt.normalBias,j.shadowRadius=rt.radius,j.shadowMapSize=rt.mapSize,j.shadowCameraNear=rt.camera.near,j.shadowCameraFar=rt.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=J,g++}else if(U.isHemisphereLight){const J=t.get(U);J.skyColor.copy(U.color).multiplyScalar(K),J.groundColor.copy(U.groundColor).multiplyScalar(K),n.hemi[p]=J,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==w||P.numPointShadows!==S||P.numSpotShadows!==_||P.numSpotMaps!==R||P.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+R-L,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=T,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=w,P.numPointShadows=S,P.numSpotShadows=_,P.numSpotMaps=R,P.numLightProbes=T,n.version=Zm++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const S=c[p];if(S.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(S.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function gc(s){const t=new jm(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Jm(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new gc(s),t.set(i,[a])):r>=o.length?(a=new gc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$m=`uniform sampler2D shadow_pass;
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
}`;function tg(s,t,e){let n=new Za;const i=new it,r=new it,o=new _e,a=new xd({depthPacking:$h}),l=new yd,c={},h=e.maxTextureSize,u={[Jn]:Xe,[Xe]:Jn,[Fe]:Fe},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Qm,fragmentShader:$m}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let p=this.type;this.render=function(L,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const M=s.getRenderTarget(),b=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),H=s.state;H.setBlending(zn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const K=p!==Fn&&this.type===Fn,tt=p===Fn&&this.type!==Fn;for(let X=0,J=L.length;X<J;X++){const rt=L[X],j=rt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const yt=j.getFrameExtents();if(i.multiply(yt),r.copy(j.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/yt.x),i.x=r.x*yt.x,j.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/yt.y),i.y=r.y*yt.y,j.mapSize.y=r.y)),j.map===null||K===!0||tt===!0){const Dt=this.type!==Fn?{minFilter:en,magFilter:en}:{};j.map!==null&&j.map.dispose(),j.map=new nn(i.x,i.y,Dt),j.map.texture.name=rt.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const Et=j.getViewportCount();for(let Dt=0;Dt<Et;Dt++){const Yt=j.getViewport(Dt);o.set(r.x*Yt.x,r.y*Yt.y,r.x*Yt.z,r.y*Yt.w),H.viewport(o),j.updateMatrices(rt,Dt),n=j.getFrustum(),_(T,P,j.camera,rt,this.type)}j.isPointLightShadow!==!0&&this.type===Fn&&w(j,P),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,b,U)};function w(L,T){const P=t.update(x);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new nn(i.x,i.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(T,null,P,d,x,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(T,null,P,f,x,null)}function S(L,T,P,M){let b=null;const U=P.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(U!==void 0)b=U;else if(b=P.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const H=b.uuid,K=T.uuid;let tt=c[H];tt===void 0&&(tt={},c[H]=tt);let X=tt[K];X===void 0&&(X=b.clone(),tt[K]=X,T.addEventListener("dispose",R)),b=X}if(b.visible=T.visible,b.wireframe=T.wireframe,M===Fn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const H=s.properties.get(b);H.light=P}return b}function _(L,T,P,M,b){if(L.visible===!1)return;if(L.layers.test(T.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===Fn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,L.matrixWorld);const K=t.update(L),tt=L.material;if(Array.isArray(tt)){const X=K.groups;for(let J=0,rt=X.length;J<rt;J++){const j=X[J],yt=tt[j.materialIndex];if(yt&&yt.visible){const Et=S(L,yt,M,b);L.onBeforeShadow(s,L,T,P,K,Et,j),s.renderBufferDirect(P,null,K,Et,L,j),L.onAfterShadow(s,L,T,P,K,Et,j)}}}else if(tt.visible){const X=S(L,tt,M,b);L.onBeforeShadow(s,L,T,P,K,X,null),s.renderBufferDirect(P,null,K,X,L,null),L.onAfterShadow(s,L,T,P,K,X,null)}}const H=L.children;for(let K=0,tt=H.length;K<tt;K++)_(H[K],T,P,M,b)}function R(L){L.target.removeEventListener("dispose",R);for(const P in c){const M=c[P],b=L.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const eg={[Vo]:Wo,[Xo]:Zo,[qo]:Ko,[ns]:Yo,[Wo]:Vo,[Zo]:Xo,[Ko]:qo,[Yo]:ns};function ng(s,t){function e(){let F=!1;const lt=new _e;let vt=null;const _t=new _e(0,0,0,0);return{setMask:function(dt){vt!==dt&&!F&&(s.colorMask(dt,dt,dt,dt),vt=dt)},setLocked:function(dt){F=dt},setClear:function(dt,ot,Pt,Gt,pe){pe===!0&&(dt*=Gt,ot*=Gt,Pt*=Gt),lt.set(dt,ot,Pt,Gt),_t.equals(lt)===!1&&(s.clearColor(dt,ot,Pt,Gt),_t.copy(lt))},reset:function(){F=!1,vt=null,_t.set(-1,0,0,0)}}}function n(){let F=!1,lt=!1,vt=null,_t=null,dt=null;return{setReversed:function(ot){if(lt!==ot){const Pt=t.get("EXT_clip_control");ot?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),lt=ot;const Gt=dt;dt=null,this.setClear(Gt)}},getReversed:function(){return lt},setTest:function(ot){ot?mt(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(ot){vt!==ot&&!F&&(s.depthMask(ot),vt=ot)},setFunc:function(ot){if(lt&&(ot=eg[ot]),_t!==ot){switch(ot){case Vo:s.depthFunc(s.NEVER);break;case Wo:s.depthFunc(s.ALWAYS);break;case Xo:s.depthFunc(s.LESS);break;case ns:s.depthFunc(s.LEQUAL);break;case qo:s.depthFunc(s.EQUAL);break;case Yo:s.depthFunc(s.GEQUAL);break;case Zo:s.depthFunc(s.GREATER);break;case Ko:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=ot}},setLocked:function(ot){F=ot},setClear:function(ot){dt!==ot&&(lt&&(ot=1-ot),s.clearDepth(ot),dt=ot)},reset:function(){F=!1,vt=null,_t=null,dt=null,lt=!1}}}function i(){let F=!1,lt=null,vt=null,_t=null,dt=null,ot=null,Pt=null,Gt=null,pe=null;return{setTest:function(ie){F||(ie?mt(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(ie){lt!==ie&&!F&&(s.stencilMask(ie),lt=ie)},setFunc:function(ie,rn,Ke){(vt!==ie||_t!==rn||dt!==Ke)&&(s.stencilFunc(ie,rn,Ke),vt=ie,_t=rn,dt=Ke)},setOp:function(ie,rn,Ke){(ot!==ie||Pt!==rn||Gt!==Ke)&&(s.stencilOp(ie,rn,Ke),ot=ie,Pt=rn,Gt=Ke)},setLocked:function(ie){F=ie},setClear:function(ie){pe!==ie&&(s.clearStencil(ie),pe=ie)},reset:function(){F=!1,lt=null,vt=null,_t=null,dt=null,ot=null,Pt=null,Gt=null,pe=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,S=null,_=null,R=null,L=null,T=new Kt(0,0,0),P=0,M=!1,b=null,U=null,H=null,K=null,tt=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,rt=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=rt>=1):j.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=rt>=2);let yt=null,Et={};const Dt=s.getParameter(s.SCISSOR_BOX),Yt=s.getParameter(s.VIEWPORT),jt=new _e().fromArray(Dt),Ot=new _e().fromArray(Yt);function Xt(F,lt,vt,_t){const dt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(F,ot),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<vt;Pt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(lt+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ot}const at={};at[s.TEXTURE_2D]=Xt(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=Xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=Xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=Xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(s.DEPTH_TEST),o.setFunc(ns),ht(!1),ut(dl),mt(s.CULL_FACE),pt(zn);function mt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Lt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function zt(F,lt){return u[F]!==lt?(s.bindFramebuffer(F,lt),u[F]=lt,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=lt),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function Nt(F,lt){let vt=f,_t=!1;if(F){vt=d.get(lt),vt===void 0&&(vt=[],d.set(lt,vt));const dt=F.textures;if(vt.length!==dt.length||vt[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Pt=dt.length;ot<Pt;ot++)vt[ot]=s.COLOR_ATTACHMENT0+ot;vt.length=dt.length,_t=!0}}else vt[0]!==s.BACK&&(vt[0]=s.BACK,_t=!0);_t&&s.drawBuffers(vt)}function te(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const ve={[fi]:s.FUNC_ADD,[Lh]:s.FUNC_SUBTRACT,[Ih]:s.FUNC_REVERSE_SUBTRACT};ve[Uh]=s.MIN,ve[Nh]=s.MAX;const z={[Fh]:s.ZERO,[Oh]:s.ONE,[zh]:s.SRC_COLOR,[Ho]:s.SRC_ALPHA,[Wh]:s.SRC_ALPHA_SATURATE,[Gh]:s.DST_COLOR,[kh]:s.DST_ALPHA,[Bh]:s.ONE_MINUS_SRC_COLOR,[Go]:s.ONE_MINUS_SRC_ALPHA,[Vh]:s.ONE_MINUS_DST_COLOR,[Hh]:s.ONE_MINUS_DST_ALPHA,[Xh]:s.CONSTANT_COLOR,[qh]:s.ONE_MINUS_CONSTANT_COLOR,[Yh]:s.CONSTANT_ALPHA,[Zh]:s.ONE_MINUS_CONSTANT_ALPHA};function pt(F,lt,vt,_t,dt,ot,Pt,Gt,pe,ie){if(F===zn){x===!0&&(Lt(s.BLEND),x=!1);return}if(x===!1&&(mt(s.BLEND),x=!0),F!==Dh){if(F!==m||ie!==M){if((p!==fi||_!==fi)&&(s.blendEquation(s.FUNC_ADD),p=fi,_=fi),ie)switch(F){case yi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFunc(s.ONE,s.ONE);break;case fl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,S=null,R=null,L=null,T.set(0,0,0),P=0,m=F,M=ie}return}dt=dt||lt,ot=ot||vt,Pt=Pt||_t,(lt!==p||dt!==_)&&(s.blendEquationSeparate(ve[lt],ve[dt]),p=lt,_=dt),(vt!==w||_t!==S||ot!==R||Pt!==L)&&(s.blendFuncSeparate(z[vt],z[_t],z[ot],z[Pt]),w=vt,S=_t,R=ot,L=Pt),(Gt.equals(T)===!1||pe!==P)&&(s.blendColor(Gt.r,Gt.g,Gt.b,pe),T.copy(Gt),P=pe),m=F,M=!1}function ft(F,lt){F.side===Fe?Lt(s.CULL_FACE):mt(s.CULL_FACE);let vt=F.side===Xe;lt&&(vt=!vt),ht(vt),F.blending===yi&&F.transparent===!1?pt(zn):pt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const _t=F.stencilWrite;a.setTest(_t),_t&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(F){b!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),b=F)}function ut(F){F!==Ch?(mt(s.CULL_FACE),F!==U&&(F===dl?s.cullFace(s.BACK):F===Rh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),U=F}function wt(F){F!==H&&(J&&s.lineWidth(F),H=F)}function xt(F,lt,vt){F?(mt(s.POLYGON_OFFSET_FILL),(K!==lt||tt!==vt)&&(s.polygonOffset(lt,vt),K=lt,tt=vt)):Lt(s.POLYGON_OFFSET_FILL)}function bt(F){F?mt(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function D(F){F===void 0&&(F=s.TEXTURE0+X-1),yt!==F&&(s.activeTexture(F),yt=F)}function B(F,lt,vt){vt===void 0&&(yt===null?vt=s.TEXTURE0+X-1:vt=yt);let _t=Et[vt];_t===void 0&&(_t={type:void 0,texture:void 0},Et[vt]=_t),(_t.type!==F||_t.texture!==lt)&&(yt!==vt&&(s.activeTexture(vt),yt=vt),s.bindTexture(F,lt||at[F]),_t.type=F,_t.texture=lt)}function y(){const F=Et[yt];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function v(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function E(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function I(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function N(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function O(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(F){jt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),jt.copy(F))}function et(F){Ot.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Ot.copy(F))}function gt(F,lt){let vt=c.get(lt);vt===void 0&&(vt=new WeakMap,c.set(lt,vt));let _t=vt.get(F);_t===void 0&&(_t=s.getUniformBlockIndex(lt,F.name),vt.set(F,_t))}function ct(F,lt){const _t=c.get(lt).get(F);l.get(lt)!==_t&&(s.uniformBlockBinding(lt,_t,F.__bindingPointIndex),l.set(lt,_t))}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},yt=null,Et={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,S=null,_=null,R=null,L=null,T=new Kt(0,0,0),P=0,M=!1,b=null,U=null,H=null,K=null,tt=null,jt.set(0,0,s.canvas.width,s.canvas.height),Ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Lt,bindFramebuffer:zt,drawBuffers:Nt,useProgram:te,setBlending:pt,setMaterial:ft,setFlipSided:ht,setCullFace:ut,setLineWidth:wt,setPolygonOffset:xt,setScissorTest:bt,activeTexture:D,bindTexture:B,unbindTexture:y,compressedTexImage2D:v,compressedTexImage3D:E,texImage2D:st,texImage3D:Y,updateUBOMapping:gt,uniformBlockBinding:ct,texStorage2D:k,texStorage3D:nt,texSubImage2D:I,texSubImage3D:N,compressedTexSubImage2D:O,compressedTexSubImage3D:V,scissor:G,viewport:et,reset:St}}function ig(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,v){return f?new OffscreenCanvas(y,v):Ns("canvas")}function x(y,v,E){let I=1;const N=B(y);if((N.width>E||N.height>E)&&(I=E/Math.max(N.width,N.height)),I<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const O=Math.floor(I*N.width),V=Math.floor(I*N.height);u===void 0&&(u=g(O,V));const k=v?g(O,V):u;return k.width=O,k.height=V,k.getContext("2d").drawImage(y,0,0,O,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+O+"x"+V+")."),k}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){s.generateMipmap(y)}function w(y){return y.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?s.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(y,v,E,I,N=!1){if(y!==null){if(s[y]!==void 0)return s[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let O=v;if(v===s.RED&&(E===s.FLOAT&&(O=s.R32F),E===s.HALF_FLOAT&&(O=s.R16F),E===s.UNSIGNED_BYTE&&(O=s.R8)),v===s.RED_INTEGER&&(E===s.UNSIGNED_BYTE&&(O=s.R8UI),E===s.UNSIGNED_SHORT&&(O=s.R16UI),E===s.UNSIGNED_INT&&(O=s.R32UI),E===s.BYTE&&(O=s.R8I),E===s.SHORT&&(O=s.R16I),E===s.INT&&(O=s.R32I)),v===s.RG&&(E===s.FLOAT&&(O=s.RG32F),E===s.HALF_FLOAT&&(O=s.RG16F),E===s.UNSIGNED_BYTE&&(O=s.RG8)),v===s.RG_INTEGER&&(E===s.UNSIGNED_BYTE&&(O=s.RG8UI),E===s.UNSIGNED_SHORT&&(O=s.RG16UI),E===s.UNSIGNED_INT&&(O=s.RG32UI),E===s.BYTE&&(O=s.RG8I),E===s.SHORT&&(O=s.RG16I),E===s.INT&&(O=s.RG32I)),v===s.RGB_INTEGER&&(E===s.UNSIGNED_BYTE&&(O=s.RGB8UI),E===s.UNSIGNED_SHORT&&(O=s.RGB16UI),E===s.UNSIGNED_INT&&(O=s.RGB32UI),E===s.BYTE&&(O=s.RGB8I),E===s.SHORT&&(O=s.RGB16I),E===s.INT&&(O=s.RGB32I)),v===s.RGBA_INTEGER&&(E===s.UNSIGNED_BYTE&&(O=s.RGBA8UI),E===s.UNSIGNED_SHORT&&(O=s.RGBA16UI),E===s.UNSIGNED_INT&&(O=s.RGBA32UI),E===s.BYTE&&(O=s.RGBA8I),E===s.SHORT&&(O=s.RGBA16I),E===s.INT&&(O=s.RGBA32I)),v===s.RGB&&(E===s.UNSIGNED_INT_5_9_9_9_REV&&(O=s.RGB9_E5),E===s.UNSIGNED_INT_10F_11F_11F_REV&&(O=s.R11F_G11F_B10F)),v===s.RGBA){const V=N?Or:ce.getTransfer(I);E===s.FLOAT&&(O=s.RGBA32F),E===s.HALF_FLOAT&&(O=s.RGBA16F),E===s.UNSIGNED_BYTE&&(O=V===ge?s.SRGB8_ALPHA8:s.RGBA8),E===s.UNSIGNED_SHORT_4_4_4_4&&(O=s.RGBA4),E===s.UNSIGNED_SHORT_5_5_5_1&&(O=s.RGB5_A1)}return(O===s.R16F||O===s.R32F||O===s.RG16F||O===s.RG32F||O===s.RGBA16F||O===s.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function _(y,v){let E;return y?v===null||v===_i||v===Ls?E=s.DEPTH24_STENCIL8:v===On?E=s.DEPTH32F_STENCIL8:v===Ds&&(E=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===_i||v===Ls?E=s.DEPTH_COMPONENT24:v===On?E=s.DEPTH_COMPONENT32F:v===Ds&&(E=s.DEPTH_COMPONENT16),E}function R(y,v){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==en&&y.minFilter!==yn?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function L(y){const v=y.target;v.removeEventListener("dispose",L),P(v),v.isVideoTexture&&h.delete(v)}function T(y){const v=y.target;v.removeEventListener("dispose",T),b(v)}function P(y){const v=n.get(y);if(v.__webglInit===void 0)return;const E=y.source,I=d.get(E);if(I){const N=I[v.__cacheKey];N.usedTimes--,N.usedTimes===0&&M(y),Object.keys(I).length===0&&d.delete(E)}n.remove(y)}function M(y){const v=n.get(y);s.deleteTexture(v.__webglTexture);const E=y.source,I=d.get(E);delete I[v.__cacheKey],o.memory.textures--}function b(y){const v=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(v.__webglFramebuffer[I]))for(let N=0;N<v.__webglFramebuffer[I].length;N++)s.deleteFramebuffer(v.__webglFramebuffer[I][N]);else s.deleteFramebuffer(v.__webglFramebuffer[I]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[I])}else{if(Array.isArray(v.__webglFramebuffer))for(let I=0;I<v.__webglFramebuffer.length;I++)s.deleteFramebuffer(v.__webglFramebuffer[I]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let I=0;I<v.__webglColorRenderbuffer.length;I++)v.__webglColorRenderbuffer[I]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[I]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const E=y.textures;for(let I=0,N=E.length;I<N;I++){const O=n.get(E[I]);O.__webglTexture&&(s.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(E[I])}n.remove(y)}let U=0;function H(){U=0}function K(){const y=U;return y>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+i.maxTextures),U+=1,y}function tt(y){const v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function X(y,v){const E=n.get(y);if(y.isVideoTexture&&bt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&E.__version!==y.version){const I=y.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(E,y,v);return}}else y.isExternalTexture&&(E.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,E.__webglTexture,s.TEXTURE0+v)}function J(y,v){const E=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&E.__version!==y.version){at(E,y,v);return}e.bindTexture(s.TEXTURE_2D_ARRAY,E.__webglTexture,s.TEXTURE0+v)}function rt(y,v){const E=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&E.__version!==y.version){at(E,y,v);return}e.bindTexture(s.TEXTURE_3D,E.__webglTexture,s.TEXTURE0+v)}function j(y,v){const E=n.get(y);if(y.version>0&&E.__version!==y.version){mt(E,y,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+v)}const yt={[Qn]:s.REPEAT,[gi]:s.CLAMP_TO_EDGE,[Jo]:s.MIRRORED_REPEAT},Et={[en]:s.NEAREST,[Jh]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[yn]:s.LINEAR,[Qr]:s.LINEAR_MIPMAP_NEAREST,[vi]:s.LINEAR_MIPMAP_LINEAR},Dt={[eu]:s.NEVER,[au]:s.ALWAYS,[nu]:s.LESS,[Gc]:s.LEQUAL,[iu]:s.EQUAL,[ou]:s.GEQUAL,[su]:s.GREATER,[ru]:s.NOTEQUAL};function Yt(y,v){if(v.type===On&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===yn||v.magFilter===Qr||v.magFilter===Ys||v.magFilter===vi||v.minFilter===yn||v.minFilter===Qr||v.minFilter===Ys||v.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(y,s.TEXTURE_WRAP_S,yt[v.wrapS]),s.texParameteri(y,s.TEXTURE_WRAP_T,yt[v.wrapT]),(y===s.TEXTURE_3D||y===s.TEXTURE_2D_ARRAY)&&s.texParameteri(y,s.TEXTURE_WRAP_R,yt[v.wrapR]),s.texParameteri(y,s.TEXTURE_MAG_FILTER,Et[v.magFilter]),s.texParameteri(y,s.TEXTURE_MIN_FILTER,Et[v.minFilter]),v.compareFunction&&(s.texParameteri(y,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(y,s.TEXTURE_COMPARE_FUNC,Dt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===en||v.minFilter!==Ys&&v.minFilter!==vi||v.type===On&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const E=t.get("EXT_texture_filter_anisotropic");s.texParameterf(y,E.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function jt(y,v){let E=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",L));const I=v.source;let N=d.get(I);N===void 0&&(N={},d.set(I,N));const O=tt(v);if(O!==y.__cacheKey){N[O]===void 0&&(N[O]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,E=!0),N[O].usedTimes++;const V=N[y.__cacheKey];V!==void 0&&(N[y.__cacheKey].usedTimes--,V.usedTimes===0&&M(v)),y.__cacheKey=O,y.__webglTexture=N[O].texture}return E}function Ot(y,v,E){return Math.floor(Math.floor(y/E)/v)}function Xt(y,v,E,I){const O=y.updateRanges;if(O.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,E,I,v.data);else{O.sort((Y,G)=>Y.start-G.start);let V=0;for(let Y=1;Y<O.length;Y++){const G=O[V],et=O[Y],gt=G.start+G.count,ct=Ot(et.start,v.width,4),St=Ot(G.start,v.width,4);et.start<=gt+1&&ct===St&&Ot(et.start+et.count-1,v.width,4)===ct?G.count=Math.max(G.count,et.start+et.count-G.start):(++V,O[V]=et)}O.length=V+1;const k=s.getParameter(s.UNPACK_ROW_LENGTH),nt=s.getParameter(s.UNPACK_SKIP_PIXELS),st=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Y=0,G=O.length;Y<G;Y++){const et=O[Y],gt=Math.floor(et.start/4),ct=Math.ceil(et.count/4),St=gt%v.width,F=Math.floor(gt/v.width),lt=ct,vt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,St),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,St,F,lt,vt,E,I,v.data)}y.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,k),s.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),s.pixelStorei(s.UNPACK_SKIP_ROWS,st)}}function at(y,v,E){let I=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(I=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(I=s.TEXTURE_3D);const N=jt(y,v),O=v.source;e.bindTexture(I,y.__webglTexture,s.TEXTURE0+E);const V=n.get(O);if(O.version!==V.__version||N===!0){e.activeTexture(s.TEXTURE0+E);const k=ce.getPrimaries(ce.workingColorSpace),nt=v.colorSpace===xn?null:ce.getPrimaries(v.colorSpace),st=v.colorSpace===xn||k===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Y=x(v.image,!1,i.maxTextureSize);Y=D(v,Y);const G=r.convert(v.format,v.colorSpace),et=r.convert(v.type);let gt=S(v.internalFormat,G,et,v.colorSpace,v.isVideoTexture);Yt(I,v);let ct;const St=v.mipmaps,F=v.isVideoTexture!==!0,lt=V.__version===void 0||N===!0,vt=O.dataReady,_t=R(v,Y);if(v.isDepthTexture)gt=_(v.format===Us,v.type),lt&&(F?e.texStorage2D(s.TEXTURE_2D,1,gt,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,gt,Y.width,Y.height,0,G,et,null));else if(v.isDataTexture)if(St.length>0){F&&lt&&e.texStorage2D(s.TEXTURE_2D,_t,gt,St[0].width,St[0].height);for(let dt=0,ot=St.length;dt<ot;dt++)ct=St[dt],F?vt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,ct.width,ct.height,G,et,ct.data):e.texImage2D(s.TEXTURE_2D,dt,gt,ct.width,ct.height,0,G,et,ct.data);v.generateMipmaps=!1}else F?(lt&&e.texStorage2D(s.TEXTURE_2D,_t,gt,Y.width,Y.height),vt&&Xt(v,Y,G,et)):e.texImage2D(s.TEXTURE_2D,0,gt,Y.width,Y.height,0,G,et,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){F&&lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,gt,St[0].width,St[0].height,Y.depth);for(let dt=0,ot=St.length;dt<ot;dt++)if(ct=St[dt],v.format!==_n)if(G!==null)if(F){if(vt)if(v.layerUpdates.size>0){const Pt=Yl(ct.width,ct.height,v.format,v.type);for(const Gt of v.layerUpdates){const pe=ct.data.subarray(Gt*Pt/ct.data.BYTES_PER_ELEMENT,(Gt+1)*Pt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,Gt,ct.width,ct.height,1,G,pe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,ct.width,ct.height,Y.depth,G,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,dt,gt,ct.width,ct.height,Y.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,ct.width,ct.height,Y.depth,G,et,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,dt,gt,ct.width,ct.height,Y.depth,0,G,et,ct.data)}else{F&&lt&&e.texStorage2D(s.TEXTURE_2D,_t,gt,St[0].width,St[0].height);for(let dt=0,ot=St.length;dt<ot;dt++)ct=St[dt],v.format!==_n?G!==null?F?vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,dt,0,0,ct.width,ct.height,G,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,dt,gt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?vt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,ct.width,ct.height,G,et,ct.data):e.texImage2D(s.TEXTURE_2D,dt,gt,ct.width,ct.height,0,G,et,ct.data)}else if(v.isDataArrayTexture)if(F){if(lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,gt,Y.width,Y.height,Y.depth),vt)if(v.layerUpdates.size>0){const dt=Yl(Y.width,Y.height,v.format,v.type);for(const ot of v.layerUpdates){const Pt=Y.data.subarray(ot*dt/Y.data.BYTES_PER_ELEMENT,(ot+1)*dt/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,Y.width,Y.height,1,G,et,Pt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,G,et,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,gt,Y.width,Y.height,Y.depth,0,G,et,Y.data);else if(v.isData3DTexture)F?(lt&&e.texStorage3D(s.TEXTURE_3D,_t,gt,Y.width,Y.height,Y.depth),vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,G,et,Y.data)):e.texImage3D(s.TEXTURE_3D,0,gt,Y.width,Y.height,Y.depth,0,G,et,Y.data);else if(v.isFramebufferTexture){if(lt)if(F)e.texStorage2D(s.TEXTURE_2D,_t,gt,Y.width,Y.height);else{let dt=Y.width,ot=Y.height;for(let Pt=0;Pt<_t;Pt++)e.texImage2D(s.TEXTURE_2D,Pt,gt,dt,ot,0,G,et,null),dt>>=1,ot>>=1}}else if(St.length>0){if(F&&lt){const dt=B(St[0]);e.texStorage2D(s.TEXTURE_2D,_t,gt,dt.width,dt.height)}for(let dt=0,ot=St.length;dt<ot;dt++)ct=St[dt],F?vt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,G,et,ct):e.texImage2D(s.TEXTURE_2D,dt,gt,G,et,ct);v.generateMipmaps=!1}else if(F){if(lt){const dt=B(Y);e.texStorage2D(s.TEXTURE_2D,_t,gt,dt.width,dt.height)}vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,G,et,Y)}else e.texImage2D(s.TEXTURE_2D,0,gt,G,et,Y);m(v)&&p(I),V.__version=O.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function mt(y,v,E){if(v.image.length!==6)return;const I=jt(y,v),N=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,y.__webglTexture,s.TEXTURE0+E);const O=n.get(N);if(N.version!==O.__version||I===!0){e.activeTexture(s.TEXTURE0+E);const V=ce.getPrimaries(ce.workingColorSpace),k=v.colorSpace===xn?null:ce.getPrimaries(v.colorSpace),nt=v.colorSpace===xn||V===k?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const st=v.isCompressedTexture||v.image[0].isCompressedTexture,Y=v.image[0]&&v.image[0].isDataTexture,G=[];for(let ot=0;ot<6;ot++)!st&&!Y?G[ot]=x(v.image[ot],!0,i.maxCubemapSize):G[ot]=Y?v.image[ot].image:v.image[ot],G[ot]=D(v,G[ot]);const et=G[0],gt=r.convert(v.format,v.colorSpace),ct=r.convert(v.type),St=S(v.internalFormat,gt,ct,v.colorSpace),F=v.isVideoTexture!==!0,lt=O.__version===void 0||I===!0,vt=N.dataReady;let _t=R(v,et);Yt(s.TEXTURE_CUBE_MAP,v);let dt;if(st){F&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,St,et.width,et.height);for(let ot=0;ot<6;ot++){dt=G[ot].mipmaps;for(let Pt=0;Pt<dt.length;Pt++){const Gt=dt[Pt];v.format!==_n?gt!==null?F?vt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt,0,0,Gt.width,Gt.height,gt,Gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt,St,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt,0,0,Gt.width,Gt.height,gt,ct,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt,St,Gt.width,Gt.height,0,gt,ct,Gt.data)}}}else{if(dt=v.mipmaps,F&&lt){dt.length>0&&_t++;const ot=B(G[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,St,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Y){F?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,G[ot].width,G[ot].height,gt,ct,G[ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,St,G[ot].width,G[ot].height,0,gt,ct,G[ot].data);for(let Pt=0;Pt<dt.length;Pt++){const pe=dt[Pt].image[ot].image;F?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt+1,0,0,pe.width,pe.height,gt,ct,pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt+1,St,pe.width,pe.height,0,gt,ct,pe.data)}}else{F?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,gt,ct,G[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,St,gt,ct,G[ot]);for(let Pt=0;Pt<dt.length;Pt++){const Gt=dt[Pt];F?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt+1,0,0,gt,ct,Gt.image[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt+1,St,gt,ct,Gt.image[ot])}}}m(v)&&p(s.TEXTURE_CUBE_MAP),O.__version=N.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function Lt(y,v,E,I,N,O){const V=r.convert(E.format,E.colorSpace),k=r.convert(E.type),nt=S(E.internalFormat,V,k,E.colorSpace),st=n.get(v),Y=n.get(E);if(Y.__renderTarget=v,!st.__hasExternalTextures){const G=Math.max(1,v.width>>O),et=Math.max(1,v.height>>O);N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?e.texImage3D(N,O,nt,G,et,v.depth,0,V,k,null):e.texImage2D(N,O,nt,G,et,0,V,k,null)}e.bindFramebuffer(s.FRAMEBUFFER,y),xt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,I,N,Y.__webglTexture,0,wt(v)):(N===s.TEXTURE_2D||N>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,I,N,Y.__webglTexture,O),e.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(y,v,E){if(s.bindRenderbuffer(s.RENDERBUFFER,y),v.depthBuffer){const I=v.depthTexture,N=I&&I.isDepthTexture?I.type:null,O=_(v.stencilBuffer,N),V=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,k=wt(v);xt(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,k,O,v.width,v.height):E?s.renderbufferStorageMultisample(s.RENDERBUFFER,k,O,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,O,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,y)}else{const I=v.textures;for(let N=0;N<I.length;N++){const O=I[N],V=r.convert(O.format,O.colorSpace),k=r.convert(O.type),nt=S(O.internalFormat,V,k,O.colorSpace),st=wt(v);E&&xt(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,nt,v.width,v.height):xt(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,nt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,nt,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(y,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const I=n.get(v.depthTexture);I.__renderTarget=v,(!I.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),X(v.depthTexture,0);const N=I.__webglTexture,O=wt(v);if(v.depthTexture.format===Is)xt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,N,0,O):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,N,0);else if(v.depthTexture.format===Us)xt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,N,0,O):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,N,0);else throw new Error("Unknown depthTexture format")}function te(y){const v=n.get(y),E=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){const I=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),I){const N=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,I.removeEventListener("dispose",N)};I.addEventListener("dispose",N),v.__depthDisposeCallback=N}v.__boundDepthTexture=I}if(y.depthTexture&&!v.__autoAllocateDepthBuffer){if(E)throw new Error("target.depthTexture not supported in Cube render targets");const I=y.texture.mipmaps;I&&I.length>0?Nt(v.__webglFramebuffer[0],y):Nt(v.__webglFramebuffer,y)}else if(E){v.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[I]),v.__webglDepthbuffer[I]===void 0)v.__webglDepthbuffer[I]=s.createRenderbuffer(),zt(v.__webglDepthbuffer[I],y,!1);else{const N=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=v.__webglDepthbuffer[I];s.bindRenderbuffer(s.RENDERBUFFER,O),s.framebufferRenderbuffer(s.FRAMEBUFFER,N,s.RENDERBUFFER,O)}}else{const I=y.texture.mipmaps;if(I&&I.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),zt(v.__webglDepthbuffer,y,!1);else{const N=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,O),s.framebufferRenderbuffer(s.FRAMEBUFFER,N,s.RENDERBUFFER,O)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(y,v,E){const I=n.get(y);v!==void 0&&Lt(I.__webglFramebuffer,y,y.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),E!==void 0&&te(y)}function z(y){const v=y.texture,E=n.get(y),I=n.get(v);y.addEventListener("dispose",T);const N=y.textures,O=y.isWebGLCubeRenderTarget===!0,V=N.length>1;if(V||(I.__webglTexture===void 0&&(I.__webglTexture=s.createTexture()),I.__version=v.version,o.memory.textures++),O){E.__webglFramebuffer=[];for(let k=0;k<6;k++)if(v.mipmaps&&v.mipmaps.length>0){E.__webglFramebuffer[k]=[];for(let nt=0;nt<v.mipmaps.length;nt++)E.__webglFramebuffer[k][nt]=s.createFramebuffer()}else E.__webglFramebuffer[k]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){E.__webglFramebuffer=[];for(let k=0;k<v.mipmaps.length;k++)E.__webglFramebuffer[k]=s.createFramebuffer()}else E.__webglFramebuffer=s.createFramebuffer();if(V)for(let k=0,nt=N.length;k<nt;k++){const st=n.get(N[k]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),o.memory.textures++)}if(y.samples>0&&xt(y)===!1){E.__webglMultisampledFramebuffer=s.createFramebuffer(),E.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,E.__webglMultisampledFramebuffer);for(let k=0;k<N.length;k++){const nt=N[k];E.__webglColorRenderbuffer[k]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,E.__webglColorRenderbuffer[k]);const st=r.convert(nt.format,nt.colorSpace),Y=r.convert(nt.type),G=S(nt.internalFormat,st,Y,nt.colorSpace,y.isXRRenderTarget===!0),et=wt(y);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,G,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+k,s.RENDERBUFFER,E.__webglColorRenderbuffer[k])}s.bindRenderbuffer(s.RENDERBUFFER,null),y.depthBuffer&&(E.__webglDepthRenderbuffer=s.createRenderbuffer(),zt(E.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(O){e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture),Yt(s.TEXTURE_CUBE_MAP,v);for(let k=0;k<6;k++)if(v.mipmaps&&v.mipmaps.length>0)for(let nt=0;nt<v.mipmaps.length;nt++)Lt(E.__webglFramebuffer[k][nt],y,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+k,nt);else Lt(E.__webglFramebuffer[k],y,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);m(v)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let k=0,nt=N.length;k<nt;k++){const st=N[k],Y=n.get(st);let G=s.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(G=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(G,Y.__webglTexture),Yt(G,st),Lt(E.__webglFramebuffer,y,st,s.COLOR_ATTACHMENT0+k,G,0),m(st)&&p(G)}e.unbindTexture()}else{let k=s.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(k=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(k,I.__webglTexture),Yt(k,v),v.mipmaps&&v.mipmaps.length>0)for(let nt=0;nt<v.mipmaps.length;nt++)Lt(E.__webglFramebuffer[nt],y,v,s.COLOR_ATTACHMENT0,k,nt);else Lt(E.__webglFramebuffer,y,v,s.COLOR_ATTACHMENT0,k,0);m(v)&&p(k),e.unbindTexture()}y.depthBuffer&&te(y)}function pt(y){const v=y.textures;for(let E=0,I=v.length;E<I;E++){const N=v[E];if(m(N)){const O=w(y),V=n.get(N).__webglTexture;e.bindTexture(O,V),p(O),e.unbindTexture()}}}const ft=[],ht=[];function ut(y){if(y.samples>0){if(xt(y)===!1){const v=y.textures,E=y.width,I=y.height;let N=s.COLOR_BUFFER_BIT;const O=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=n.get(y),k=v.length>1;if(k)for(let st=0;st<v.length;st++)e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,V.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer);const nt=y.texture.mipmaps;nt&&nt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let st=0;st<v.length;st++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(N|=s.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(N|=s.STENCIL_BUFFER_BIT)),k){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,V.__webglColorRenderbuffer[st]);const Y=n.get(v[st]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Y,0)}s.blitFramebuffer(0,0,E,I,0,0,E,I,N,s.NEAREST),l===!0&&(ft.length=0,ht.length=0,ft.push(s.COLOR_ATTACHMENT0+st),y.depthBuffer&&y.resolveDepthBuffer===!1&&(ft.push(O),ht.push(O),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ht)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),k)for(let st=0;st<v.length;st++){e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,V.__webglColorRenderbuffer[st]);const Y=n.get(v[st]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,V.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,Y,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){const v=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function wt(y){return Math.min(i.maxSamples,y.samples)}function xt(y){const v=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function bt(y){const v=o.render.frame;h.get(y)!==v&&(h.set(y,v),y.update())}function D(y,v){const E=y.colorSpace,I=y.format,N=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||E!==rs&&E!==xn&&(ce.getTransfer(E)===ge?(I!==_n||N!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",E)),v}function B(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=H,this.setTexture2D=X,this.setTexture2DArray=J,this.setTexture3D=rt,this.setTextureCube=j,this.rebindTextures=ve,this.setupRenderTarget=z,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=xt}function sg(s,t){function e(n,i=xn){let r;const o=ce.getTransfer(i);if(n===Cn)return s.UNSIGNED_BYTE;if(n===ka)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Nc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return s.BYTE;if(n===Uc)return s.SHORT;if(n===Ds)return s.UNSIGNED_SHORT;if(n===Ba)return s.INT;if(n===_i)return s.UNSIGNED_INT;if(n===On)return s.FLOAT;if(n===Mn)return s.HALF_FLOAT;if(n===Oc)return s.ALPHA;if(n===zc)return s.RGB;if(n===_n)return s.RGBA;if(n===Is)return s.DEPTH_COMPONENT;if(n===Us)return s.DEPTH_STENCIL;if(n===Bc)return s.RED;if(n===Ga)return s.RED_INTEGER;if(n===kc)return s.RG;if(n===Va)return s.RG_INTEGER;if(n===Wa)return s.RGBA_INTEGER;if(n===Rr||n===Pr||n===Dr||n===Lr)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===$o||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===_a||n===Ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ya)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sa||n===ba||n===wa||n===Ta)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`;class ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new nh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Le({vertexShader:rg,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lg extends hs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new ag,p={},w=e.getContextAttributes();let S=null,_=null;const R=[],L=[],T=new it;let P=null;const M=new tn;M.viewport=new _e;const b=new tn;b.viewport=new _e;const U=[M,b],H=new Ad;let K=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let mt=R[at];return mt===void 0&&(mt=new So,R[at]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(at){let mt=R[at];return mt===void 0&&(mt=new So,R[at]=mt),mt.getGripSpace()},this.getHand=function(at){let mt=R[at];return mt===void 0&&(mt=new So,R[at]=mt),mt.getHandSpace()};function X(at){const mt=L.indexOf(at.inputSource);if(mt===-1)return;const Lt=R[mt];Lt!==void 0&&(Lt.update(at.inputSource,at.frame,c||o),Lt.dispatchEvent({type:at.type,data:at.inputSource}))}function J(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",rt);for(let at=0;at<R.length;at++){const mt=L[at];mt!==null&&(L[at]=null,R[at].disconnect(mt))}K=null,tt=null,m.reset();for(const at in p)delete p[at];t.setRenderTarget(S),f=null,d=null,u=null,i=null,_=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(at){if(i=at,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",J),i.addEventListener("inputsourceschange",rt),w.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,zt=null,Nt=null;w.depth&&(Nt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=w.stencil?Us:Is,zt=w.stencil?Ls:_i);const te={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(te),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new nn(d.textureWidth,d.textureHeight,{format:_n,type:Cn,depthTexture:new eh(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Lt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Lt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new nn(f.framebufferWidth,f.framebufferHeight,{format:_n,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(at){for(let mt=0;mt<at.removed.length;mt++){const Lt=at.removed[mt],zt=L.indexOf(Lt);zt>=0&&(L[zt]=null,R[zt].disconnect(Lt))}for(let mt=0;mt<at.added.length;mt++){const Lt=at.added[mt];let zt=L.indexOf(Lt);if(zt===-1){for(let te=0;te<R.length;te++)if(te>=L.length){L.push(Lt),zt=te;break}else if(L[te]===null){L[te]=Lt,zt=te;break}if(zt===-1)break}const Nt=R[zt];Nt&&Nt.connect(Lt)}}const j=new C,yt=new C;function Et(at,mt,Lt){j.setFromMatrixPosition(mt.matrixWorld),yt.setFromMatrixPosition(Lt.matrixWorld);const zt=j.distanceTo(yt),Nt=mt.projectionMatrix.elements,te=Lt.projectionMatrix.elements,ve=Nt[14]/(Nt[10]-1),z=Nt[14]/(Nt[10]+1),pt=(Nt[9]+1)/Nt[5],ft=(Nt[9]-1)/Nt[5],ht=(Nt[8]-1)/Nt[0],ut=(te[8]+1)/te[0],wt=ve*ht,xt=ve*ut,bt=zt/(-ht+ut),D=bt*-ht;if(mt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(D),at.translateZ(bt),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),Nt[10]===-1)at.projectionMatrix.copy(mt.projectionMatrix),at.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const B=ve+bt,y=z+bt,v=wt-D,E=xt+(zt-D),I=pt*z/y*B,N=ft*z/y*B;at.projectionMatrix.makePerspective(v,E,I,N,B,y),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function Dt(at,mt){mt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(mt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(i===null)return;let mt=at.near,Lt=at.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),H.near=b.near=M.near=mt,H.far=b.far=M.far=Lt,(K!==H.near||tt!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),K=H.near,tt=H.far),H.layers.mask=at.layers.mask|6,M.layers.mask=H.layers.mask&3,b.layers.mask=H.layers.mask&5;const zt=at.parent,Nt=H.cameras;Dt(H,zt);for(let te=0;te<Nt.length;te++)Dt(Nt[te],zt);Nt.length===2?Et(H,M,b):H.projectionMatrix.copy(M.projectionMatrix),Yt(at,H,zt)};function Yt(at,mt,Lt){Lt===null?at.matrix.copy(mt.matrixWorld):(at.matrix.copy(Lt.matrixWorld),at.matrix.invert(),at.matrix.multiply(mt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(mt.projectionMatrix),at.projectionMatrixInverse.copy(mt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Aa*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(at){l=at,d!==null&&(d.fixedFoveation=at),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=at)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(at){return p[at]};let jt=null;function Ot(at,mt){if(h=mt.getViewerPose(c||o),g=mt,h!==null){const Lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let zt=!1;Lt.length!==H.cameras.length&&(H.cameras.length=0,zt=!0);for(let z=0;z<Lt.length;z++){const pt=Lt[z];let ft=null;if(f!==null)ft=f.getViewport(pt);else{const ut=u.getViewSubImage(d,pt);ft=ut.viewport,z===0&&(t.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(_))}let ht=U[z];ht===void 0&&(ht=new tn,ht.layers.enable(z),ht.viewport=new _e,U[z]=ht),ht.matrix.fromArray(pt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(pt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ft.x,ft.y,ft.width,ft.height),z===0&&(H.matrix.copy(ht.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),zt===!0&&H.cameras.push(ht)}const Nt=i.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const z=u.getDepthInformation(Lt[0]);z&&z.isValid&&z.texture&&m.init(z,i.renderState)}if(Nt&&Nt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let z=0;z<Lt.length;z++){const pt=Lt[z].camera;if(pt){let ft=p[pt];ft||(ft=new nh,p[pt]=ft);const ht=u.getCameraImage(pt);ft.sourceTexture=ht}}}}for(let Lt=0;Lt<R.length;Lt++){const zt=L[Lt],Nt=R[Lt];zt!==null&&Nt!==void 0&&Nt.update(zt,mt,c||o)}jt&&jt(at,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}const Xt=new ph;Xt.setAnimationLoop(Ot),this.setAnimationLoop=function(at){jt=at},this.dispose=function(){}}}const ai=new fn,cg=new he;function hg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),S=w.envMap,_=w.envMapRotation;S&&(m.envMap.value=S,ai.copy(_),ai.x*=-1,ai.y*=-1,ai.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),m.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(ai)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ug(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){const _=S.program;n.uniformBlockBinding(w,_)}function c(w,S){let _=i[w.id];_===void 0&&(g(w),_=h(w),i[w.id]=_,w.addEventListener("dispose",m));const R=S.program;n.updateUBOMapping(w,R);const L=t.render.frame;r[w.id]!==L&&(d(w),r[w.id]=L)}function h(w){const S=u();w.__bindingPointIndex=S;const _=s.createBuffer(),R=w.__size,L=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,R,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,_),_}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const S=i[w.id],_=w.uniforms,R=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let L=0,T=_.length;L<T;L++){const P=Array.isArray(_[L])?_[L]:[_[L]];for(let M=0,b=P.length;M<b;M++){const U=P[M];if(f(U,L,M,R)===!0){const H=U.__offset,K=Array.isArray(U.value)?U.value:[U.value];let tt=0;for(let X=0;X<K.length;X++){const J=K[X],rt=x(J);typeof J=="number"||typeof J=="boolean"?(U.__data[0]=J,s.bufferSubData(s.UNIFORM_BUFFER,H+tt,U.__data)):J.isMatrix3?(U.__data[0]=J.elements[0],U.__data[1]=J.elements[1],U.__data[2]=J.elements[2],U.__data[3]=0,U.__data[4]=J.elements[3],U.__data[5]=J.elements[4],U.__data[6]=J.elements[5],U.__data[7]=0,U.__data[8]=J.elements[6],U.__data[9]=J.elements[7],U.__data[10]=J.elements[8],U.__data[11]=0):(J.toArray(U.__data,tt),tt+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(w,S,_,R){const L=w.value,T=S+"_"+_;if(R[T]===void 0)return typeof L=="number"||typeof L=="boolean"?R[T]=L:R[T]=L.clone(),!0;{const P=R[T];if(typeof L=="number"||typeof L=="boolean"){if(P!==L)return R[T]=L,!0}else if(P.equals(L)===!1)return P.copy(L),!0}return!1}function g(w){const S=w.uniforms;let _=0;const R=16;for(let T=0,P=S.length;T<P;T++){const M=Array.isArray(S[T])?S[T]:[S[T]];for(let b=0,U=M.length;b<U;b++){const H=M[b],K=Array.isArray(H.value)?H.value:[H.value];for(let tt=0,X=K.length;tt<X;tt++){const J=K[tt],rt=x(J),j=_%R,yt=j%rt.boundary,Et=j+yt;_+=yt,Et!==0&&R-Et<rt.storage&&(_+=R-Et),H.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=rt.storage}}}const L=_%R;return L>0&&(_+=R-L),w.__size=_,w.__cache={},this}function x(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){const S=w.target;S.removeEventListener("dispose",m);const _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(const w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class dg{constructor(t={}){const{canvas:e=cu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let R=!1;this._outputColorSpace=De;let L=0,T=0,P=null,M=-1,b=null;const U=new _e,H=new _e;let K=null;const tt=new Kt(0);let X=0,J=e.width,rt=e.height,j=1,yt=null,Et=null;const Dt=new _e(0,0,J,rt),Yt=new _e(0,0,J,rt);let jt=!1;const Ot=new Za;let Xt=!1,at=!1;const mt=new he,Lt=new C,zt=new _e,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function ve(){return P===null?j:1}let z=n;function pt(A,W){return e.getContext(A,W)}try{const A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fa}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",dt,!1),z===null){const W="webgl2";if(z=pt(W,A),z===null)throw pt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ft,ht,ut,wt,xt,bt,D,B,y,v,E,I,N,O,V,k,nt,st,Y,G,et,gt,ct,St;function F(){ft=new Sp(z),ft.init(),gt=new sg(z,ft),ht=new mp(z,ft,t,gt),ut=new ng(z,ft),ht.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),wt=new Tp(z),xt=new Vm,bt=new ig(z,ft,ut,xt,ht,gt,wt),D=new vp(_),B=new Mp(_),y=new Pd(z),ct=new fp(z,y),v=new bp(z,y,wt,ct),E=new Ap(z,v,y,wt),Y=new Ep(z,ht,bt),k=new gp(xt),I=new Gm(_,D,B,ft,ht,ct,k),N=new hg(_,xt),O=new Xm,V=new Jm(ft),st=new dp(_,D,B,ut,E,f,l),nt=new tg(_,E,ht),St=new ug(z,wt,ht,ut),G=new pp(z,ft,wt),et=new wp(z,ft,wt),wt.programs=I.programs,_.capabilities=ht,_.extensions=ft,_.properties=xt,_.renderLists=O,_.shadowMap=nt,_.state=ut,_.info=wt}F();const lt=new lg(_,z);this.xr=lt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(J,rt,!1))},this.getSize=function(A){return A.set(J,rt)},this.setSize=function(A,W,Q=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,rt=W,e.width=Math.floor(A*j),e.height=Math.floor(W*j),Q===!0&&(e.style.width=A+"px",e.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(J*j,rt*j).floor()},this.setDrawingBufferSize=function(A,W,Q){J=A,rt=W,j=Q,e.width=Math.floor(A*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,W,Q,$){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,W,Q,$),ut.viewport(U.copy(Dt).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(Yt)},this.setScissor=function(A,W,Q,$){A.isVector4?Yt.set(A.x,A.y,A.z,A.w):Yt.set(A,W,Q,$),ut.scissor(H.copy(Yt).multiplyScalar(j).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(A){ut.setScissorTest(jt=A)},this.setOpaqueSort=function(A){yt=A},this.setTransparentSort=function(A){Et=A},this.getClearColor=function(A){return A.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,Q=!0){let $=0;if(A){let q=!1;if(P!==null){const Mt=P.texture.format;q=Mt===Wa||Mt===Va||Mt===Ga}if(q){const Mt=P.texture.type,Rt=Mt===Cn||Mt===_i||Mt===Ds||Mt===Ls||Mt===ka||Mt===Ha,Ft=st.getClearColor(),It=st.getClearAlpha(),qt=Ft.r,Zt=Ft.g,kt=Ft.b;Rt?(g[0]=qt,g[1]=Zt,g[2]=kt,g[3]=It,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=qt,x[1]=Zt,x[2]=kt,x[3]=It,z.clearBufferiv(z.COLOR,0,x))}else $|=z.COLOR_BUFFER_BIT}W&&($|=z.DEPTH_BUFFER_BIT),Q&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),st.dispose(),O.dispose(),V.dispose(),xt.dispose(),D.dispose(),B.dispose(),E.dispose(),ct.dispose(),St.dispose(),I.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ke),lt.removeEventListener("sessionend",Ws),Sn.stop()};function vt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=wt.autoReset,W=nt.enabled,Q=nt.autoUpdate,$=nt.needsUpdate,q=nt.type;F(),wt.autoReset=A,nt.enabled=W,nt.autoUpdate=Q,nt.needsUpdate=$,nt.type=q}function dt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){const W=A.target;W.removeEventListener("dispose",ot),Pt(W)}function Pt(A){Gt(A),xt.remove(A)}function Gt(A){const W=xt.get(A).programs;W!==void 0&&(W.forEach(function(Q){I.releaseProgram(Q)}),A.isShaderMaterial&&I.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,Q,$,q,Mt){W===null&&(W=Nt);const Rt=q.isMesh&&q.matrixWorld.determinant()<0,Ft=Sh(A,W,Q,$,q);ut.setMaterial($,Rt);let It=Q.index,qt=1;if($.wireframe===!0){if(It=v.getWireframeAttribute(Q),It===void 0)return;qt=2}const Zt=Q.drawRange,kt=Q.attributes.position;let se=Zt.start*qt,xe=(Zt.start+Zt.count)*qt;Mt!==null&&(se=Math.max(se,Mt.start*qt),xe=Math.min(xe,(Mt.start+Mt.count)*qt)),It!==null?(se=Math.max(se,0),xe=Math.min(xe,It.count)):kt!=null&&(se=Math.max(se,0),xe=Math.min(xe,kt.count));const Ae=xe-se;if(Ae<0||Ae===1/0)return;ct.setup(q,$,Ft,Q,It);let Se,Me=G;if(It!==null&&(Se=y.get(It),Me=et,Me.setIndex(Se)),q.isMesh)$.wireframe===!0?(ut.setLineWidth($.wireframeLinewidth*ve()),Me.setMode(z.LINES)):Me.setMode(z.TRIANGLES);else if(q.isLine){let Vt=$.linewidth;Vt===void 0&&(Vt=1),ut.setLineWidth(Vt*ve()),q.isLineSegments?Me.setMode(z.LINES):q.isLineLoop?Me.setMode(z.LINE_LOOP):Me.setMode(z.LINE_STRIP)}else q.isPoints?Me.setMode(z.POINTS):q.isSprite&&Me.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Vt=q._multiDrawStarts,we=q._multiDrawCounts,de=q._multiDrawCount,je=It?y.get(It).bytesPerElement:1,wi=xt.get($).currentProgram.getUniforms();for(let Je=0;Je<de;Je++)wi.setValue(z,"_gl_DrawID",Je),Me.render(Vt[Je]/je,we[Je])}else if(q.isInstancedMesh)Me.renderInstances(se,Ae,q.count);else if(Q.isInstancedBufferGeometry){const Vt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,we=Math.min(Q.instanceCount,Vt);Me.renderInstances(se,Ae,we)}else Me.render(se,Ae)};function pe(A,W,Q){A.transparent===!0&&A.side===Fe&&A.forceSinglePass===!1?(A.side=Xe,A.needsUpdate=!0,qs(A,W,Q),A.side=Jn,A.needsUpdate=!0,qs(A,W,Q),A.side=Fe):qs(A,W,Q)}this.compile=function(A,W,Q=null){Q===null&&(Q=A),p=V.get(Q),p.init(W),S.push(p),Q.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),A!==Q&&A.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const $=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Rt=0;Rt<Mt.length;Rt++){const Ft=Mt[Rt];pe(Ft,Q,q),$.add(Ft)}else pe(Mt,Q,q),$.add(Mt)}),p=S.pop(),$},this.compileAsync=function(A,W,Q=null){const $=this.compile(A,W,Q);return new Promise(q=>{function Mt(){if($.forEach(function(Rt){xt.get(Rt).currentProgram.isReady()&&$.delete(Rt)}),$.size===0){q(A);return}setTimeout(Mt,10)}ft.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ie=null;function rn(A){ie&&ie(A)}function Ke(){Sn.stop()}function Ws(){Sn.start()}const Sn=new ph;Sn.setAnimationLoop(rn),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(A){ie=A,lt.setAnimationLoop(A),A===null?Sn.stop():Sn.start()},lt.addEventListener("sessionstart",Ke),lt.addEventListener("sessionend",Ws),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(W),W=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,W,P),p=V.get(A,S.length),p.init(W),S.push(p),mt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Ot.setFromProjectionMatrix(mt,En,W.reversedDepth),at=this.localClippingEnabled,Xt=k.init(this.clippingPlanes,at),m=O.get(A,w.length),m.init(),w.push(m),lt.enabled===!0&&lt.isPresenting===!0){const Mt=_.xr.getDepthSensingMesh();Mt!==null&&jr(Mt,W,-1/0,_.sortObjects)}jr(A,W,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(yt,Et),te=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,te&&st.addToRenderList(m,A),this.info.render.frame++,Xt===!0&&k.beginShadows();const Q=p.state.shadowsArray;nt.render(Q,A,W),Xt===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,q=m.transmissive;if(p.setupLights(),W.isArrayCamera){const Mt=W.cameras;if(q.length>0)for(let Rt=0,Ft=Mt.length;Rt<Ft;Rt++){const It=Mt[Rt];ll($,q,A,It)}te&&st.render(A);for(let Rt=0,Ft=Mt.length;Rt<Ft;Rt++){const It=Mt[Rt];al(m,A,It,It.viewport)}}else q.length>0&&ll($,q,A,W),te&&st.render(A),al(m,A,W);P!==null&&T===0&&(bt.updateMultisampleRenderTarget(P),bt.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(_,A,W),ct.resetDefaultState(),M=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],Xt===!0&&k.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function jr(A,W,Q,$){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ot.intersectsSprite(A)){$&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(mt);const Rt=E.update(A),Ft=A.material;Ft.visible&&m.push(A,Rt,Ft,Q,zt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ot.intersectsObject(A))){const Rt=E.update(A),Ft=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),zt.copy(Rt.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(mt)),Array.isArray(Ft)){const It=Rt.groups;for(let qt=0,Zt=It.length;qt<Zt;qt++){const kt=It[qt],se=Ft[kt.materialIndex];se&&se.visible&&m.push(A,Rt,se,Q,zt.z,kt)}}else Ft.visible&&m.push(A,Rt,Ft,Q,zt.z,null)}}const Mt=A.children;for(let Rt=0,Ft=Mt.length;Rt<Ft;Rt++)jr(Mt[Rt],W,Q,$)}function al(A,W,Q,$){const q=A.opaque,Mt=A.transmissive,Rt=A.transparent;p.setupLightsView(Q),Xt===!0&&k.setGlobalState(_.clippingPlanes,Q),$&&ut.viewport(U.copy($)),q.length>0&&Xs(q,W,Q),Mt.length>0&&Xs(Mt,W,Q),Rt.length>0&&Xs(Rt,W,Q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ll(A,W,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new nn(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Mn:Cn,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[$.id],Rt=$.viewport||U;Mt.setSize(Rt.z*_.transmissionResolutionScale,Rt.w*_.transmissionResolutionScale);const Ft=_.getRenderTarget(),It=_.getActiveCubeFace(),qt=_.getActiveMipmapLevel();_.setRenderTarget(Mt),_.getClearColor(tt),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),te&&st.render(Q);const Zt=_.toneMapping;_.toneMapping=Kn;const kt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Xt===!0&&k.setGlobalState(_.clippingPlanes,$),Xs(A,Q,$),bt.updateMultisampleRenderTarget(Mt),bt.updateRenderTargetMipmap(Mt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let xe=0,Ae=W.length;xe<Ae;xe++){const Se=W[xe],Me=Se.object,Vt=Se.geometry,we=Se.material,de=Se.group;if(we.side===Fe&&Me.layers.test($.layers)){const je=we.side;we.side=Xe,we.needsUpdate=!0,cl(Me,Q,$,Vt,we,de),we.side=je,we.needsUpdate=!0,se=!0}}se===!0&&(bt.updateMultisampleRenderTarget(Mt),bt.updateRenderTargetMipmap(Mt))}_.setRenderTarget(Ft,It,qt),_.setClearColor(tt,X),kt!==void 0&&($.viewport=kt),_.toneMapping=Zt}function Xs(A,W,Q){const $=W.isScene===!0?W.overrideMaterial:null;for(let q=0,Mt=A.length;q<Mt;q++){const Rt=A[q],Ft=Rt.object,It=Rt.geometry,qt=Rt.group;let Zt=Rt.material;Zt.allowOverride===!0&&$!==null&&(Zt=$),Ft.layers.test(Q.layers)&&cl(Ft,W,Q,It,Zt,qt)}}function cl(A,W,Q,$,q,Mt){A.onBeforeRender(_,W,Q,$,q,Mt),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(_,W,Q,$,A,Mt),q.transparent===!0&&q.side===Fe&&q.forceSinglePass===!1?(q.side=Xe,q.needsUpdate=!0,_.renderBufferDirect(Q,W,$,q,A,Mt),q.side=Jn,q.needsUpdate=!0,_.renderBufferDirect(Q,W,$,q,A,Mt),q.side=Fe):_.renderBufferDirect(Q,W,$,q,A,Mt),A.onAfterRender(_,W,Q,$,q,Mt)}function qs(A,W,Q){W.isScene!==!0&&(W=Nt);const $=xt.get(A),q=p.state.lights,Mt=p.state.shadowsArray,Rt=q.state.version,Ft=I.getParameters(A,q.state,Mt,W,Q),It=I.getProgramCacheKey(Ft);let qt=$.programs;$.environment=A.isMeshStandardMaterial?W.environment:null,$.fog=W.fog,$.envMap=(A.isMeshStandardMaterial?B:D).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",ot),qt=new Map,$.programs=qt);let Zt=qt.get(It);if(Zt!==void 0){if($.currentProgram===Zt&&$.lightsStateVersion===Rt)return ul(A,Ft),Zt}else Ft.uniforms=I.getUniforms(A),A.onBeforeCompile(Ft,_),Zt=I.acquireProgram(Ft,It),qt.set(It,Zt),$.uniforms=Ft.uniforms;const kt=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=k.uniform),ul(A,Ft),$.needsLights=wh(A),$.lightsStateVersion=Rt,$.needsLights&&(kt.ambientLightColor.value=q.state.ambient,kt.lightProbe.value=q.state.probe,kt.directionalLights.value=q.state.directional,kt.directionalLightShadows.value=q.state.directionalShadow,kt.spotLights.value=q.state.spot,kt.spotLightShadows.value=q.state.spotShadow,kt.rectAreaLights.value=q.state.rectArea,kt.ltc_1.value=q.state.rectAreaLTC1,kt.ltc_2.value=q.state.rectAreaLTC2,kt.pointLights.value=q.state.point,kt.pointLightShadows.value=q.state.pointShadow,kt.hemisphereLights.value=q.state.hemi,kt.directionalShadowMap.value=q.state.directionalShadowMap,kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,kt.spotShadowMap.value=q.state.spotShadowMap,kt.spotLightMatrix.value=q.state.spotLightMatrix,kt.spotLightMap.value=q.state.spotLightMap,kt.pointShadowMap.value=q.state.pointShadowMap,kt.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=Zt,$.uniformsList=null,Zt}function hl(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Ir.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function ul(A,W){const Q=xt.get(A);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Sh(A,W,Q,$,q){W.isScene!==!0&&(W=Nt),bt.resetTextureUnits();const Mt=W.fog,Rt=$.isMeshStandardMaterial?W.environment:null,Ft=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:rs,It=($.isMeshStandardMaterial?B:D).get($.envMap||Rt),qt=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Zt=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),kt=!!Q.morphAttributes.position,se=!!Q.morphAttributes.normal,xe=!!Q.morphAttributes.color;let Ae=Kn;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ae=_.toneMapping);const Se=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Me=Se!==void 0?Se.length:0,Vt=xt.get($),we=p.state.lights;if(Xt===!0&&(at===!0||A!==b)){const He=A===b&&$.id===M;k.setState($,A,He)}let de=!1;$.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==we.state.version||Vt.outputColorSpace!==Ft||q.isBatchedMesh&&Vt.batching===!1||!q.isBatchedMesh&&Vt.batching===!0||q.isBatchedMesh&&Vt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Vt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Vt.instancing===!1||!q.isInstancedMesh&&Vt.instancing===!0||q.isSkinnedMesh&&Vt.skinning===!1||!q.isSkinnedMesh&&Vt.skinning===!0||q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null||Vt.envMap!==It||$.fog===!0&&Vt.fog!==Mt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==k.numPlanes||Vt.numIntersection!==k.numIntersection)||Vt.vertexAlphas!==qt||Vt.vertexTangents!==Zt||Vt.morphTargets!==kt||Vt.morphNormals!==se||Vt.morphColors!==xe||Vt.toneMapping!==Ae||Vt.morphTargetsCount!==Me)&&(de=!0):(de=!0,Vt.__version=$.version);let je=Vt.currentProgram;de===!0&&(je=qs($,W,q));let wi=!1,Je=!1,ds=!1;const Te=je.getUniforms(),on=Vt.uniforms;if(ut.useProgram(je.program)&&(wi=!0,Je=!0,ds=!0),$.id!==M&&(M=$.id,Je=!0),wi||b!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Te.setValue(z,"projectionMatrix",A.projectionMatrix),Te.setValue(z,"viewMatrix",A.matrixWorldInverse);const qe=Te.map.cameraPosition;qe!==void 0&&qe.setValue(z,Lt.setFromMatrixPosition(A.matrixWorld)),ht.logarithmicDepthBuffer&&Te.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Te.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Je=!0,ds=!0)}if(q.isSkinnedMesh){Te.setOptional(z,q,"bindMatrix"),Te.setOptional(z,q,"bindMatrixInverse");const He=q.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Te.setValue(z,"boneTexture",He.boneTexture,bt))}q.isBatchedMesh&&(Te.setOptional(z,q,"batchingTexture"),Te.setValue(z,"batchingTexture",q._matricesTexture,bt),Te.setOptional(z,q,"batchingIdTexture"),Te.setValue(z,"batchingIdTexture",q._indirectTexture,bt),Te.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Te.setValue(z,"batchingColorTexture",q._colorsTexture,bt));const an=Q.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Y.update(q,Q,je),(Je||Vt.receiveShadow!==q.receiveShadow)&&(Vt.receiveShadow=q.receiveShadow,Te.setValue(z,"receiveShadow",q.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(on.envMap.value=It,on.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&W.environment!==null&&(on.envMapIntensity.value=W.environmentIntensity),Je&&(Te.setValue(z,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&bh(on,ds),Mt&&$.fog===!0&&N.refreshFogUniforms(on,Mt),N.refreshMaterialUniforms(on,$,j,rt,p.state.transmissionRenderTarget[A.id]),Ir.upload(z,hl(Vt),on,bt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ir.upload(z,hl(Vt),on,bt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Te.setValue(z,"center",q.center),Te.setValue(z,"modelViewMatrix",q.modelViewMatrix),Te.setValue(z,"normalMatrix",q.normalMatrix),Te.setValue(z,"modelMatrix",q.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const He=$.uniformsGroups;for(let qe=0,Jr=He.length;qe<Jr;qe++){const ei=He[qe];St.update(ei,je),St.bind(ei,je)}}return je}function bh(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function wh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,W,Q){const $=xt.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),xt.get(A.texture).__webglTexture=W,xt.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const Q=xt.get(A);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};const Th=z.createFramebuffer();this.setRenderTarget=function(A,W=0,Q=0){P=A,L=W,T=Q;let $=!0,q=null,Mt=!1,Rt=!1;if(A){const It=xt.get(A);if(It.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(z.FRAMEBUFFER,null),$=!1;else if(It.__webglFramebuffer===void 0)bt.setupRenderTarget(A);else if(It.__hasExternalTextures)bt.rebindTextures(A,xt.get(A.texture).__webglTexture,xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const kt=A.depthTexture;if(It.__boundDepthTexture!==kt){if(kt!==null&&xt.has(kt)&&(A.width!==kt.image.width||A.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(A)}}const qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Rt=!0);const Zt=xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Zt[W])?q=Zt[W][Q]:q=Zt[W],Mt=!0):A.samples>0&&bt.useMultisampledRTT(A)===!1?q=xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Zt)?q=Zt[Q]:q=Zt,U.copy(A.viewport),H.copy(A.scissor),K=A.scissorTest}else U.copy(Dt).multiplyScalar(j).floor(),H.copy(Yt).multiplyScalar(j).floor(),K=jt;if(Q!==0&&(q=Th),ut.bindFramebuffer(z.FRAMEBUFFER,q)&&$&&ut.drawBuffers(A,q),ut.viewport(U),ut.scissor(H),ut.setScissorTest(K),Mt){const It=xt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,It.__webglTexture,Q)}else if(Rt){const It=W;for(let qt=0;qt<A.textures.length;qt++){const Zt=xt.get(A.textures[qt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+qt,Zt.__webglTexture,Q,It)}}else if(A!==null&&Q!==0){const It=xt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,It.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(A,W,Q,$,q,Mt,Rt,Ft=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(It=It[Rt]),It){ut.bindFramebuffer(z.FRAMEBUFFER,It);try{const qt=A.textures[Ft],Zt=qt.format,kt=qt.type;if(!ht.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-$&&Q>=0&&Q<=A.height-q&&(A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ft),z.readPixels(W,Q,$,q,gt.convert(Zt),gt.convert(kt),Mt))}finally{const qt=P!==null?xt.get(P).__webglFramebuffer:null;ut.bindFramebuffer(z.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(A,W,Q,$,q,Mt,Rt,Ft=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(It=It[Rt]),It)if(W>=0&&W<=A.width-$&&Q>=0&&Q<=A.height-q){ut.bindFramebuffer(z.FRAMEBUFFER,It);const qt=A.textures[Ft],Zt=qt.format,kt=qt.type;if(!ht.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,se),z.bufferData(z.PIXEL_PACK_BUFFER,Mt.byteLength,z.STREAM_READ),A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ft),z.readPixels(W,Q,$,q,gt.convert(Zt),gt.convert(kt),0);const xe=P!==null?xt.get(P).__webglFramebuffer:null;ut.bindFramebuffer(z.FRAMEBUFFER,xe);const Ae=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await hu(z,Ae,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,se),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Mt),z.deleteBuffer(se),z.deleteSync(Ae),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,Q=0){const $=Math.pow(2,-Q),q=Math.floor(A.image.width*$),Mt=Math.floor(A.image.height*$),Rt=W!==null?W.x:0,Ft=W!==null?W.y:0;bt.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Rt,Ft,q,Mt),ut.unbindTexture()};const Eh=z.createFramebuffer(),Ah=z.createFramebuffer();this.copyTextureToTexture=function(A,W,Q=null,$=null,q=0,Mt=null){Mt===null&&(q!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=q,q=0):Mt=0);let Rt,Ft,It,qt,Zt,kt,se,xe,Ae;const Se=A.isCompressedTexture?A.mipmaps[Mt]:A.image;if(Q!==null)Rt=Q.max.x-Q.min.x,Ft=Q.max.y-Q.min.y,It=Q.isBox3?Q.max.z-Q.min.z:1,qt=Q.min.x,Zt=Q.min.y,kt=Q.isBox3?Q.min.z:0;else{const an=Math.pow(2,-q);Rt=Math.floor(Se.width*an),Ft=Math.floor(Se.height*an),A.isDataArrayTexture?It=Se.depth:A.isData3DTexture?It=Math.floor(Se.depth*an):It=1,qt=0,Zt=0,kt=0}$!==null?(se=$.x,xe=$.y,Ae=$.z):(se=0,xe=0,Ae=0);const Me=gt.convert(W.format),Vt=gt.convert(W.type);let we;W.isData3DTexture?(bt.setTexture3D(W,0),we=z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(bt.setTexture2DArray(W,0),we=z.TEXTURE_2D_ARRAY):(bt.setTexture2D(W,0),we=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);const de=z.getParameter(z.UNPACK_ROW_LENGTH),je=z.getParameter(z.UNPACK_IMAGE_HEIGHT),wi=z.getParameter(z.UNPACK_SKIP_PIXELS),Je=z.getParameter(z.UNPACK_SKIP_ROWS),ds=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,qt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Zt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,kt);const Te=A.isDataArrayTexture||A.isData3DTexture,on=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const an=xt.get(A),He=xt.get(W),qe=xt.get(an.__renderTarget),Jr=xt.get(He.__renderTarget);ut.bindFramebuffer(z.READ_FRAMEBUFFER,qe.__webglFramebuffer),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let ei=0;ei<It;ei++)Te&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xt.get(A).__webglTexture,q,kt+ei),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xt.get(W).__webglTexture,Mt,Ae+ei)),z.blitFramebuffer(qt,Zt,Rt,Ft,se,xe,Rt,Ft,z.DEPTH_BUFFER_BIT,z.NEAREST);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||xt.has(A)){const an=xt.get(A),He=xt.get(W);ut.bindFramebuffer(z.READ_FRAMEBUFFER,Eh),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ah);for(let qe=0;qe<It;qe++)Te?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,an.__webglTexture,q,kt+qe):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,an.__webglTexture,q),on?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.__webglTexture,Mt,Ae+qe):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,He.__webglTexture,Mt),q!==0?z.blitFramebuffer(qt,Zt,Rt,Ft,se,xe,Rt,Ft,z.COLOR_BUFFER_BIT,z.NEAREST):on?z.copyTexSubImage3D(we,Mt,se,xe,Ae+qe,qt,Zt,Rt,Ft):z.copyTexSubImage2D(we,Mt,se,xe,qt,Zt,Rt,Ft);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else on?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(we,Mt,se,xe,Ae,Rt,Ft,It,Me,Vt,Se.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(we,Mt,se,xe,Ae,Rt,Ft,It,Me,Se.data):z.texSubImage3D(we,Mt,se,xe,Ae,Rt,Ft,It,Me,Vt,Se):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Mt,se,xe,Rt,Ft,Me,Vt,Se.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Mt,se,xe,Se.width,Se.height,Me,Se.data):z.texSubImage2D(z.TEXTURE_2D,Mt,se,xe,Rt,Ft,Me,Vt,Se);z.pixelStorei(z.UNPACK_ROW_LENGTH,de),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,je),z.pixelStorei(z.UNPACK_SKIP_PIXELS,wi),z.pixelStorei(z.UNPACK_SKIP_ROWS,Je),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ds),Mt===0&&W.generateMipmaps&&z.generateMipmap(we),ut.unbindTexture()},this.initRenderTarget=function(A){xt.get(A).__webglFramebuffer===void 0&&bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?bt.setTextureCube(A,0):A.isData3DTexture?bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?bt.setTexture2DArray(A,0):bt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){L=0,T=0,P=null,ut.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const fe={roundsToWin:8,maxRounds:15,roundTime:110,bombTime:40,buyTime:12,firstBuyTime:15,roundEndTime:5.5,plantTime:3.6,defuseTime:5,startMoney:5e3,maxMoney:16e3,winReward:3250,lossBase:1900,lossStep:500,lossMaxBonus:1500,plantReward:300},xi={recruit:{key:"recruit",label:"新兵",desc:"敌人反应较慢，枪法一般，适合熟悉地图与操作。",reactionMin:.68,reactionMax:1.05,aimError:.06,damageMult:.62,burstMin:2,burstMax:3,restMin:.85,restMax:1.45,sightRange:34,fov:2.05},regular:{key:"regular",label:"老兵",desc:"标准的战术反应与枪法，推荐首次体验。",reactionMin:.42,reactionMax:.72,aimError:.04,damageMult:.85,burstMin:3,burstMax:5,restMin:.6,restMax:1.05,sightRange:42,fov:2.25},veteran:{key:"veteran",label:"精英",desc:"反应迅速、枪法凶狠，会预瞄与转点。",reactionMin:.25,reactionMax:.45,aimError:.026,damageMult:1,burstMin:3,burstMax:6,restMin:.42,restMax:.8,sightRange:50,fov:2.4}},Ze={pistol:{id:"pistol",slot:2,name:"P-12 制式手枪",short:"P-12",category:"手枪",cost:0,damage:34,headMult:4.2,armorPen:.56,rpm:430,auto:!1,mag:12,reserve:48,reload:1.55,draw:.35,spreadHip:.006,spreadMove:.016,spreadAds:.0022,spreadPerShot:.013,spreadMax:.045,spreadRecover:.17,recoilPitch:.017,recoilYaw:.005,recoilRoll:.012,kickBack:.045,kickUp:.032,adsFov:62,adsTime:.13,moveMult:1,falloffStart:20,falloffMin:.58,killReward:300,tracer:16766346,tracerEvery:1,sound:"pistol",viewKick:1},smg:{id:"smg",slot:1,name:"K-9 战术冲锋枪",short:"K-9",category:"冲锋枪",cost:1500,damage:25,headMult:3.6,armorPen:.62,rpm:820,auto:!0,mag:30,reserve:90,reload:2,draw:.5,spreadHip:.0105,spreadMove:.009,spreadAds:.004,spreadPerShot:.0042,spreadMax:.052,spreadRecover:.24,recoilPitch:.011,recoilYaw:.0045,recoilRoll:.008,kickBack:.032,kickUp:.02,adsFov:60,adsTime:.16,moveMult:.97,falloffStart:16,falloffMin:.5,killReward:600,tracer:16766346,tracerEvery:2,sound:"smg",viewKick:.8},ak:{id:"ak",slot:1,name:"VK-47 突击步枪",short:"VK-47",category:"步枪",cost:2700,damage:36,headMult:4.2,armorPen:.78,rpm:600,auto:!0,mag:30,reserve:90,reload:2.45,draw:.6,spreadHip:.0085,spreadMove:.034,spreadAds:.0036,spreadPerShot:.0072,spreadMax:.078,spreadRecover:.135,recoilPitch:.0225,recoilYaw:.0085,recoilRoll:.022,kickBack:.058,kickUp:.042,adsFov:55,adsTime:.2,moveMult:.92,falloffStart:30,falloffMin:.72,killReward:300,tracer:16762218,tracerEvery:1,sound:"ak",viewKick:1.25},m4:{id:"m4",slot:1,name:"M4A-S 卡宾枪",short:"M4A-S",category:"步枪",cost:3100,damage:32,headMult:4,armorPen:.74,rpm:680,auto:!0,mag:30,reserve:90,reload:2.2,draw:.55,spreadHip:.0075,spreadMove:.03,spreadAds:.0029,spreadPerShot:.0052,spreadMax:.062,spreadRecover:.17,recoilPitch:.0165,recoilYaw:.006,recoilRoll:.015,kickBack:.05,kickUp:.034,adsFov:55,adsTime:.18,moveMult:.93,falloffStart:32,falloffMin:.75,killReward:300,tracer:16766346,tracerEvery:1,sound:"m4",viewKick:1},awp:{id:"awp",slot:1,name:"AWM-50 狙击步枪",short:"AWM-50",category:"狙击步枪",cost:4750,damage:140,headMult:3,armorPen:.95,rpm:40,auto:!1,mag:10,reserve:30,reload:3.1,draw:.8,spreadHip:.048,spreadMove:.062,spreadAds:55e-5,spreadPerShot:.02,spreadMax:.06,spreadRecover:.28,recoilPitch:.055,recoilYaw:.012,recoilRoll:.03,kickBack:.11,kickUp:.07,adsFov:20,adsTime:.24,moveMult:.86,falloffStart:90,falloffMin:.95,killReward:100,tracer:16769704,tracerEvery:1,sound:"awp",scope:!0,viewKick:1.7}},Sr=[{id:"armor",name:"凯夫拉护甲",sub:"护甲 100 · 头盔",price:1e3,kind:"armor",hotkey:"1",stats:null,desc:"吸收大部分身体伤害，并显著降低头部中弹伤害。"},{id:"he",name:"M67 高爆手雷",sub:"每回合 1 枚",price:300,kind:"he",hotkey:"2",stats:null,desc:"按 G 投掷，2.2 秒后引爆，造成范围伤害。"},{id:"smg",name:"K-9 战术冲锋枪",sub:"30 / 90 · 全自动",price:1500,kind:"weapon",weapon:"smg",hotkey:"3",stats:{伤害:48,射速:92,精度:58,控枪:78},desc:"高射速、移动射击稳定，击杀奖励 $600。"},{id:"ak",name:"VK-47 突击步枪",sub:"30 / 90 · 全自动",price:2700,kind:"weapon",weapon:"ak",hotkey:"4",stats:{伤害:88,射速:66,精度:62,控枪:42},desc:"一枪爆头（无头盔），后坐力强，点射更精准。"},{id:"m4",name:"M4A-S 卡宾枪",sub:"30 / 90 · 全自动",price:3100,kind:"weapon",weapon:"m4",hotkey:"5",stats:{伤害:74,射速:76,精度:82,控枪:74},desc:"弹道平稳、连射可控，适合中远距离压枪。"},{id:"awp",name:"AWM-50 狙击步枪",sub:"10 / 30 · 栓动",price:4750,kind:"weapon",weapon:"awp",hotkey:"6",stats:{伤害:100,射速:12,精度:98,控枪:30},desc:"右键开镜，一击必杀；移动或未开镜时极不精准。"}],fg=["Rook","Mako","Viper","Ghost"],pg=["Scorpion","Jackal","Cobra","Rex","Dune"],vc={sensitivity:1,quality:"high",difficulty:"regular",fov:78,volume:.65,adaptive:!0};function ji(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Re;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=xc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const g=xc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function xc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new sn(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const be=(s,t,e)=>Math.max(t,Math.min(e,s)),mg=(s,t,e)=>s+(t-s)*e,Ji=(s,t,e)=>{const n=be((e-s)/(t-s),0,1);return n*n*(3-2*n)},le=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),Wt=(s,t)=>s+Math.random()*(t-s);function Hr(){let s=0,t=0;for(;s===0;)s=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(s))*Math.cos(2*Math.PI*t)}function As(s,t){let e=(t-s)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}function gg(s,t,e,n=1/0){let i=0,r=n,o=-1,a=0;const l=[s.x,s.y,s.z],c=[t.x,t.y,t.z],h=[e.minX,e.minY,e.minZ],u=[e.maxX,e.maxY,e.maxZ];for(let f=0;f<3;f++)if(Math.abs(c[f])<1e-8){if(l[f]<h[f]||l[f]>u[f])return null}else{const g=1/c[f];let x=(h[f]-l[f])*g,m=(u[f]-l[f])*g,p=-1;if(x>m){const w=x;x=m,m=w,p=1}if(x>i&&(i=x,o=f,a=p),m<r&&(r=m),i>r)return null}if(o===-1)return null;const d=new C(o===0?a:0,o===1?a:0,o===2?a:0);return{t:i,normal:d}}function Ia(s,t,e,n,i=1/0){const r=s.x-e.x,o=s.y-e.y,a=s.z-e.z,l=r*t.x+o*t.y+a*t.z,c=r*r+o*o+a*a-n*n,h=l*l-c;if(h<0)return null;const u=Math.sqrt(h);let d=-l-u;return d<0&&(d=-l+u),d<0||d>i?null:d}function Ua(s,t,e,n,i,r,o,a=1/0){const l=s.x-e,c=s.z-r,h=t.x*t.x+t.z*t.z;let u=null;if(h>1e-9){const g=2*(l*t.x+c*t.z),x=l*l+c*c-o*o,m=g*g-4*h*x;if(m>=0){const p=(-g-Math.sqrt(m))/(2*h);if(p>=0&&p<=a){const w=s.y+t.y*p;w>=n&&w<=i&&(u=p)}}}const d=Ia(s,t,new C(e,n,r),o,a);d!==null&&(u===null||d<u)&&(u=d);const f=Ia(s,t,new C(e,i,r),o,a);return f!==null&&(u===null||f<u)&&(u=f),u}function vg(s,t,e){const n=s?new C(s[0],s[1],s[2]):new C,i=new Rn;t&&i.setFromEuler(new fn(t[0],t[1],t[2]));const r=e?new C(e[0],e[1],e[2]):new C(1,1,1);return new he().compose(n,i,r)}function me(s,t={}){const e=new Map;for(const i of s){let r=i.geo.index?i.geo.toNonIndexed():i.geo.clone();const o=i.matrix||vg(i.pos,i.rot,i.scale);r.applyMatrix4(o);for(const a of Object.keys(r.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&r.deleteAttribute(a);e.has(i.mat)||e.set(i.mat,[]),e.get(i.mat).push(r)}const n=new ze;for(const[i,r]of e){const o=ji(r,!1);if(!o)continue;o.computeBoundingSphere();const a=new re(o,i);a.castShadow=t.cast!==!1,a.receiveShadow=t.receive!==!1,n.add(a)}return n}function li(s,t,e,n=3.2,i=0){const r=new Ct(s,t,e),o=r.attributes.position,a=r.attributes.normal,l=r.attributes.uv;for(let c=0;c<o.count;c++){const h=o.getX(c),u=o.getY(c)+i,d=o.getZ(c),f=Math.abs(a.getX(c)),g=Math.abs(a.getY(c));let x,m;f>.5?(x=d,m=u):g>.5?(x=h,m=d):(x=h,m=u),l.setXY(c,x/n,m/n)}return l.needsUpdate=!0,r}function yc(s){const t=Math.max(0,Math.ceil(s)),e=Math.floor(t/60),n=t%60;return`${e}:${n<10?"0":""}${n}`}const _c=["sandstone","plaster","cobble","sand","crate","metal","concrete","camo","gunmetal"];function xg(s,t,e){return s.colorSpace=t?De:xn,s.wrapS=Qn,s.wrapT=Qn,s.anisotropy=e,s.needsUpdate=!0,s}function yg(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),i=new Float32Array(256*256);let r=1337;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296),a=[32,64,128],l=[.5,.32,.18];for(let u=0;u<a.length;u++){const d=a[u],f=new Float32Array(d*d);for(let g=0;g<f.length;g++)f[g]=o();for(let g=0;g<256;g++){const x=g/256*d,m=Math.floor(x)%d,p=(m+1)%d,w=x-Math.floor(x),S=w*w*(3-2*w);for(let _=0;_<256;_++){const R=_/256*d,L=Math.floor(R)%d,T=(L+1)%d,P=R-Math.floor(R),M=P*P*(3-2*P),b=f[m*d+L]*(1-M)+f[m*d+T]*M,U=f[p*d+L]*(1-M)+f[p*d+T]*M;i[g*256+_]+=(b*(1-S)+U*S)*l[u]}}}const c=(u,d)=>i[(d+256)%256*256+(u+256)%256];for(let u=0;u<256;u++)for(let d=0;d<256;d++){const f=(c(d+1,u)-c(d-1,u))*3.2,g=(c(d,u+1)-c(d,u-1))*3.2,x=Math.hypot(f,g,1),m=(u*256+d)*4;n.data[m]=(-f/x*.5+.5)*255,n.data[m+1]=(-g/x*.5+.5)*255,n.data[m+2]=(1/x*.5+.5)*255,n.data[m+3]=255}e.putImageData(n,0,0);const h=new ti(t);return h.colorSpace=xn,h.wrapS=h.wrapT=Qn,h}function br(s,t,e=1){const n=document.createElement("canvas");n.width=n.height=t;const i=n.getContext("2d"),r=i.createImageData(t,t),o=(l,c)=>s[(c+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let c=0;c<t;c++){const h=(o(c+1,l)-o(c-1,l))*e,u=(o(c,l+1)-o(c,l-1))*e,d=Math.hypot(h,u,1),f=(l*t+c)*4;r.data[f]=(-h/d*.5+.5)*255,r.data[f+1]=(-u/d*.5+.5)*255,r.data[f+2]=(1/d*.5+.5)*255,r.data[f+3]=255}i.putImageData(r,0,0);const a=new ti(n);return a.colorSpace=xn,a.wrapS=a.wrapT=Qn,a}function ci(s,t,e){let n=e>>>0;const i=()=>(n=n*1664525+1013904223>>>0,n/4294967296),r=new Float32Array(t*t);for(let a=0;a<r.length;a++)r[a]=i();const o=new Float32Array(s*s);for(let a=0;a<s;a++){const l=a/s*t,c=Math.floor(l)%t,h=(c+1)%t,u=l-Math.floor(l),d=u*u*(3-2*u);for(let f=0;f<s;f++){const g=f/s*t,x=Math.floor(g)%t,m=(x+1)%t,p=g-Math.floor(g),w=p*p*(3-2*p),S=r[c*t+x]*(1-w)+r[c*t+m]*w,_=r[h*t+x]*(1-w)+r[h*t+m]*w;o[a*s+f]=S*(1-d)+_*d}}return o}function _g(s){const e=S=>{const _=document.createElement("canvas");_.width=_.height=256,S(_.getContext("2d"),256);const R=new ti(_);return R.colorSpace=De,R.wrapS=R.wrapT=Qn,R.anisotropy=Math.min(8,s),R},n=ci(256,8,11),i=ci(256,24,29),r=ci(256,64,73),o=ci(256,128,191),a=new Float32Array(256*256),l=e((S,_)=>{const R=S.createImageData(_,_);for(let L=0;L<_*_;L++){const T=n[L]*.5+i[L]*.32+r[L]*.18,P=o[L]-.5;a[L]=T*.6+P*.4;const M=.9+(T-.5)*.14+P*.06;R.data[L*4]=Math.min(255,236*M),R.data[L*4+1]=Math.min(255,197*M),R.data[L*4+2]=Math.min(255,168*M),R.data[L*4+3]=255}S.putImageData(R,0,0)}),c=br(a,256,1.4),h=new Float32Array(256*256),u=e((S,_)=>{const R=S.createImageData(_,_);for(let L=0;L<_;L++)for(let T=0;T<_;T++){const P=L*_+T,M=((T+L)%4<2?.55:.45)*.16+(T%2?.05:-.05),b=n[P]*.5+i[P]*.35+r[P]*.15,U=Math.sin(T*.06+n[P]*4)*.04;h[P]=M+b*.28+U;const H=.78+(b-.5)*.28+M*.35+U;R.data[P*4]=Math.min(255,244*H),R.data[P*4+1]=Math.min(255,238*H),R.data[P*4+2]=Math.min(255,226*H),R.data[P*4+3]=255}S.putImageData(R,0,0)}),d=br(h,256,2.2),f=new Float32Array(256*256),g=e((S,_)=>{const R=S.createImageData(_,_),L=ci(_,6,401),T=ci(_,14,907),P=ci(_,32,1301),M=[[176,152,112],[132,118,84],[92,88,62],[62,58,44],[150,132,98]];for(let b=0;b<_;b++)for(let U=0;U<_;U++){const H=b*_+U,K=((U+b)%4<2?1:0)*.05,tt=L[H]*.62+T[H]*.28+P[H]*.1;let X=tt<.38?3:tt<.48?2:tt<.56?1:tt<.7?4:0;const J=M[X],rt=.9+(r[H]-.5)*.16+K;f[H]=K+(i[H]-.5)*.2,R.data[H*4]=Math.min(255,J[0]*rt),R.data[H*4+1]=Math.min(255,J[1]*rt),R.data[H*4+2]=Math.min(255,J[2]*rt),R.data[H*4+3]=255}S.putImageData(R,0,0)}),x=br(f,256,1.8),m=new Float32Array(256*256),p=e((S,_)=>{const R=S.createImageData(_,_);for(let L=0;L<_;L++)for(let T=0;T<_;T++){const P=L*_+T,M=(T%3===0?.08:0)+(L%3===0?.08:0),b=i[P]*.6+r[P]*.4;m[P]=M+b*.18;const U=.85+(b-.5)*.22+M;R.data[P*4]=Math.min(255,230*U),R.data[P*4+1]=Math.min(255,226*U),R.data[P*4+2]=Math.min(255,216*U),R.data[P*4+3]=255}S.putImageData(R,0,0)}),w=br(m,256,2);return{skinTex:l,skinNormal:c,fabricTex:u,fabricNormal:d,camoTex:g,camoNormal:x,nylonTex:p,nylonNormal:w}}let Mg=0;function Sg(s,t,e=.4,n=9){const i=`detailNormal-${++Mg}`;return s.onBeforeCompile=r=>{r.uniforms.uDetailNormal={value:t},r.uniforms.uDetailStrength={value:e},r.uniforms.uDetailTiling={value:n},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uDetailNormal;
        uniform float uDetailStrength;
        uniform float uDetailTiling;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          vec3 dn = texture2D(uDetailNormal, vNormalMapUv * uDetailTiling).xyz * 2.0 - 1.0;
          normal = normalize(normal + vec3(dn.xy * uDetailStrength, 0.0));
        }`)},s.customProgramCacheKey=()=>i,s}async function bg(s,t){const e=new bd,n=Math.min(16,s.capabilities.getMaxAnisotropy()),i=_c.length*3+1;let r=0;const o=()=>{r+=1,t&&t(Math.min(1,r/i))},a=(T,P)=>new Promise(M=>{e.load(T,b=>{xg(b,P,n),o(),M(b)},void 0,()=>{o(),M(null)})}),l={};for(const T of _c)l[T]=a(`./textures/${T}.jpg`,!0),T!=="camo"&&T!=="gunmetal"&&(l[`${T}_normal`]=a(`./textures/${T}_normal.jpg`,!1),l[`${T}_rough`]=a(`./textures/${T}_rough.jpg`,!1));l.sky=a("./textures/sky.jpg",!0);const c=Object.keys(l),h=await Promise.all(c.map(T=>l[T])),u={};c.forEach((T,P)=>{u[T]=h[P]});const d=T=>new vn(T),f=(T,P={})=>d({map:u[T],normalMap:u[`${T}_normal`],roughnessMap:u[`${T}_rough`],roughness:1,metalness:0,envMapIntensity:.55,...P}),g=_g(n),x={textures:u,charTex:g,sandstone:f("sandstone",{color:16773336,normalScale:new it(1.25,1.25)}),plaster:f("plaster",{color:16774370,normalScale:new it(1.05,1.05)}),concrete:f("concrete",{color:15920356,normalScale:new it(1.15,1.15)}),tunnel:f("concrete",{color:9405559,normalScale:new it(1.5,1.5),envMapIntensity:.3}),cobble:f("cobble",{color:15984599,normalScale:new it(1.45,1.45),envMapIntensity:.5}),sand:f("sand",{color:16773081,normalScale:new it(1.15,1.15),envMapIntensity:.4}),crate:f("crate",{color:16773854,normalScale:new it(1,1),envMapIntensity:.4}),metal:f("metal",{color:14083044,normalScale:new it(1.2,1.2),metalness:.5,envMapIntensity:.9}),camo:d({map:u.camo,color:16777215,roughness:.93,metalness:0,envMapIntensity:.25}),gunmetal:d({map:u.gunmetal,color:12567753,roughness:.36,metalness:.9,envMapIntensity:1.15}),gunDark:d({color:1776928,roughness:.48,metalness:.65,envMapIntensity:.9}),gunPolymer:d({color:1184790,roughness:.68,metalness:.08,envMapIntensity:.45}),gunWood:d({color:9394732,roughness:.5,metalness:.04,normalMap:u.crate_normal,normalScale:new it(.55,.55),roughnessMap:u.crate_rough,envMapIntensity:.55}),gunTan:d({color:9204304,roughness:.72,metalness:.05,envMapIntensity:.4}),gunOlive:d({color:5200447,roughness:.74,metalness:.04,envMapIntensity:.4,normalMap:u.camo,normalScale:new it(.35,.35)}),gunSteel:d({color:11120566,roughness:.2,metalness:1,envMapIntensity:1.3}),gunBrass:d({color:14132297,roughness:.26,metalness:1,envMapIntensity:1.3}),gunLens:new _s({color:662310,roughness:.05,metalness:.55,clearcoat:1,clearcoatRoughness:.05,emissive:730166,emissiveIntensity:.6,envMapIntensity:1.4}),gunGlove:d({color:2302495,roughness:.86,metalness:.02,envMapIntensity:.3}),gunGlovePad:d({color:3486509,roughness:.7,metalness:.05,envMapIntensity:.35}),skinA:d({map:g.skinTex,normalMap:g.skinNormal,normalScale:new it(.55,.55),color:14924185,roughness:.68,metalness:0,envMapIntensity:.28}),skinB:d({map:g.skinTex,normalMap:g.skinNormal,normalScale:new it(.55,.55),color:12817010,roughness:.7,metalness:0,envMapIntensity:.28}),skinC:d({map:g.skinTex,normalMap:g.skinNormal,normalScale:new it(.55,.55),color:10251342,roughness:.72,metalness:0,envMapIntensity:.28}),ctFatigue:d({map:g.camoTex,normalMap:g.camoNormal,normalScale:new it(.9,.9),color:8096410,roughness:.93,metalness:0,envMapIntensity:.22}),ctVest:d({map:g.nylonTex,normalMap:g.nylonNormal,normalScale:new it(1,1),color:2237995,roughness:.84,metalness:.05,envMapIntensity:.3}),ctVestLight:d({map:g.nylonTex,normalMap:g.nylonNormal,normalScale:new it(.9,.9),color:3488578,roughness:.82,metalness:.05,envMapIntensity:.32}),ctHelmet:d({map:g.nylonTex,normalMap:g.nylonNormal,normalScale:new it(.5,.5),color:3159612,roughness:.62,metalness:.2,envMapIntensity:.5}),balaclava:d({map:g.fabricTex,normalMap:g.fabricNormal,normalScale:new it(.7,.7),color:1513756,roughness:.95,metalness:0,envMapIntensity:.15}),tFatigue:d({map:g.camoTex,normalMap:g.camoNormal,normalScale:new it(.9,.9),color:14271386,roughness:.94,metalness:0,envMapIntensity:.2}),tVest:d({map:g.nylonTex,normalMap:g.nylonNormal,normalScale:new it(1,1),color:7038026,roughness:.88,metalness:.02,envMapIntensity:.28}),tWrap:d({map:g.fabricTex,normalMap:g.fabricNormal,normalScale:new it(.8,.8),color:11048568,roughness:.95,metalness:0,envMapIntensity:.18}),tScarf:d({map:g.fabricTex,normalMap:g.fabricNormal,normalScale:new it(.8,.8),color:7615787,roughness:.94,metalness:0,envMapIntensity:.18}),boot:d({map:g.nylonTex,normalMap:g.nylonNormal,normalScale:new it(.7,.7),color:2367258,roughness:.8,metalness:.05,envMapIntensity:.28}),glove:d({map:g.fabricTex,normalMap:g.fabricNormal,normalScale:new it(.6,.6),color:2696479,roughness:.88,metalness:.02,envMapIntensity:.24}),armbandCT:d({map:g.fabricTex,normalMap:g.fabricNormal,normalScale:new it(.6,.6),color:2577551,roughness:.86,metalness:0,emissive:664645,emissiveIntensity:.28,envMapIntensity:.25}),armbandT:d({map:g.fabricTex,normalMap:g.fabricNormal,normalScale:new it(.6,.6),color:9384486,roughness:.88,metalness:0,emissive:3805194,emissiveIntensity:.25,envMapIntensity:.25}),goggle:new _s({color:725272,roughness:.08,metalness:.6,clearcoat:1,envMapIntensity:1.2}),goggleLens:new _s({color:3033687,roughness:.05,metalness:.55,clearcoat:1,clearcoatRoughness:.03,emissive:1849671,emissiveIntensity:.85,envMapIntensity:2.8}),goggleAmber:new _s({color:6966308,roughness:.06,metalness:.6,clearcoat:1,clearcoatRoughness:.04,emissive:3482124,emissiveIntensity:.55,envMapIntensity:2.8}),lensSheen:new _s({color:11125972,roughness:.22,metalness:.2,clearcoat:.7,clearcoatRoughness:.1,emissive:5929096,emissiveIntensity:.55,envMapIntensity:1.8}),darkWood:d({color:6965806,roughness:.85,metalness:0,envMapIntensity:.3,map:u.crate}),beamWood:d({color:4863268,roughness:.86,metalness:0,envMapIntensity:.3,normalMap:u.crate_normal}),burlap:d({map:u.camo,color:12757112,roughness:.96,metalness:0,envMapIntensity:.2}),iron:d({color:2040357,roughness:.55,metalness:.8,envMapIntensity:.8}),ironRust:f("metal",{color:9080719,roughness:.85,metalness:.45,normalScale:new it(1.2,1.2),envMapIntensity:.6}),truckPaint:f("metal",{color:12175298,roughness:.8,metalness:.55,normalScale:new it(1.1,1.1),envMapIntensity:.8}),tire:d({color:1184274,roughness:.92,metalness:0,envMapIntensity:.15}),clothRed:d({color:9318181,roughness:.92,metalness:0,side:Fe,envMapIntensity:.2}),clothCream:d({color:14272420,roughness:.94,metalness:0,side:Fe,envMapIntensity:.2}),clothBlue:d({color:2772067,roughness:.92,metalness:0,side:Fe,envMapIntensity:.2}),clothGreen:d({color:4676155,roughness:.93,metalness:0,side:Fe,envMapIntensity:.2}),clothOchre:d({color:11698493,roughness:.93,metalness:0,side:Fe,envMapIntensity:.2}),rug:d({color:7614248,roughness:.96,metalness:0,side:Fe,envMapIntensity:.15}),palmTrunk:d({color:7165758,roughness:.95,metalness:0,normalMap:u.crate_normal,envMapIntensity:.2}),palmLeaf:d({color:5599290,roughness:.82,metalness:0,side:Fe,envMapIntensity:.25}),palmLeafDry:d({color:8222277,roughness:.9,metalness:0,side:Fe,envMapIntensity:.2}),terracotta:d({color:10903357,roughness:.88,metalness:0,envMapIntensity:.3}),fruitOrange:d({color:14254891,roughness:.65,metalness:0,envMapIntensity:.3}),fruitRed:d({color:10432298,roughness:.6,metalness:0,envMapIntensity:.3}),fruitGreen:d({color:8161850,roughness:.62,metalness:0,envMapIntensity:.3}),lampGlow:d({color:2760722,emissive:16760944,emissiveIntensity:5,roughness:.4,metalness:.1}),lampCool:d({color:1712678,emissive:12575999,emissiveIntensity:4,roughness:.4,metalness:.1}),glass:d({color:791836,roughness:.12,metalness:.7,envMapIntensity:1.1}),skyline:d({color:13481362,roughness:.95,metalness:0,envMapIntensity:.2}),skylineWarm:d({color:14203276,roughness:.95,metalness:0,envMapIntensity:.2}),white:d({color:15327956,roughness:.8,metalness:0,envMapIntensity:.3}),dark:d({color:723981,roughness:.8,metalness:.1,envMapIntensity:.2})};x.window=d({color:1315085,roughness:.35,metalness:.2,envMapIntensity:.8}),x.shutter=d({color:6047280,roughness:.82,metalness:0,envMapIntensity:.3});const m=yg();for(const[T,P,M]of[["sandstone",.42,11],["plaster",.34,10],["concrete",.4,11],["tunnel",.45,10],["cobble",.42,12],["sand",.5,14],["crate",.28,8],["metal",.22,9]])x[T]&&Sg(x[T],m,P,M);const p=(T,P)=>{const M=document.createElement("canvas");M.width=M.height=T,P(M.getContext("2d"),T);const b=new ti(M);return b.colorSpace=De,b.anisotropy=Math.min(4,n),b},w=p(128,(T,P)=>{const M=T.createRadialGradient(P/2,P/2,P*.04,P/2,P/2,P*.5);M.addColorStop(0,"rgba(14,10,6,0.85)"),M.addColorStop(.45,"rgba(16,11,7,0.5)"),M.addColorStop(1,"rgba(18,13,8,0)"),T.fillStyle=M,T.fillRect(0,0,P,P)}),S=p(64,(T,P)=>{const M=T.createLinearGradient(0,0,P,0);M.addColorStop(0,"rgba(18,12,7,0.72)"),M.addColorStop(.35,"rgba(22,15,9,0.32)"),M.addColorStop(1,"rgba(24,17,10,0)"),T.fillStyle=M,T.fillRect(0,0,P,P)}),_={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Fe};x.contactShadow=new un({map:w,opacity:.62,..._}),x.botShadow=new un({map:w,opacity:.5,..._}),x.wallAO=new un({map:S,opacity:.78,..._});const R=p(256,(T,P)=>{T.clearRect(0,0,P,P);for(let M=0;M<42;M++){const b=P*(.18+Math.random()*.64),U=P*(.18+Math.random()*.64),H=P*(.05+Math.random()*.2),K=T.createRadialGradient(b,U,0,b,U,H),tt=Math.random()<.5;K.addColorStop(0,tt?"rgba(150,118,78,0.16)":"rgba(72,58,42,0.14)"),K.addColorStop(1,"rgba(90,70,48,0)"),T.fillStyle=K,T.beginPath(),T.arc(b,U,H,0,Math.PI*2),T.fill()}}),L=p(256,(T,P)=>{T.clearRect(0,0,P,P),T.lineCap="round";for(let M=0;M<5;M++){let b=P*(.2+Math.random()*.6),U=P*(.2+Math.random()*.6);T.strokeStyle=`rgba(38,30,22,${.16+Math.random()*.14})`,T.lineWidth=.8+Math.random()*1.4,T.beginPath(),T.moveTo(b,U);const H=5+(Math.random()*5|0);for(let K=0;K<H;K++)b+=(Math.random()-.5)*26,U+=(Math.random()-.5)*26,T.lineTo(b,U);T.stroke()}});return x.groundGrime=new un({map:R,opacity:.85,..._}),x.groundCrack=new un({map:L,opacity:.7,..._}),{mats:x,skyTexture:u.sky}}function wg(s,t,e){let n=null;try{t.mapping=Fr;const a=new Da(e);a.compileEquirectangularShader(),n=a.fromEquirectangular(t).texture,t.mapping=Nr,a.dispose(),s.environment=n,s.environmentIntensity=.72}catch(a){console.warn("PMREM environment failed",a),t.mapping=Nr}const i={skyMap:{value:t},uSunDir:{value:new C(-.88,.31,.23).normalize()}},r=new Le({uniforms:i,side:Xe,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
        gl_Position.z = gl_Position.w;
      }
    `,fragmentShader:`
      uniform sampler2D skyMap;
      uniform vec3 uSunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float u = atan(d.z, d.x) / 6.28318530718 + 0.5;
        float v = asin(clamp(d.y, -1.0, 1.0)) / 3.14159265359 + 0.5;
        // the source panorama has its horizon at v=0.5; lift the very bottom into warm haze
        vec2 uv = vec2(u, clamp(v, 0.0, 1.0));
        vec3 col = texture2D(skyMap, uv).rgb;
        if (v < 0.5) {
          vec3 haze = texture2D(skyMap, vec2(u, 0.5)).rgb;
          col = mix(haze, haze * 0.55, smoothstep(0.5, 0.12, v));
        }
        // warm desert-dusk atmospheric haze toward the horizon
        float h = clamp(d.y, 0.0, 1.0);
        float warmBand = pow(1.0 - h, 3.0);
        vec3 horizonWarm = vec3(0.94, 0.66, 0.40);
        col = mix(col, mix(col, horizonWarm, 0.62), warmBand * 0.72);

        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        // Mie forward scattering: broad warm glow + tight solar disc
        float horiz = 1.0 - smoothstep(0.0, 0.42, abs(d.y));
        col += vec3(1.0, 0.62, 0.30) * pow(sd, 6.0) * 0.22 * (0.55 + 0.45 * horiz);
        col += vec3(1.0, 0.50, 0.22) * pow(sd, 36.0) * 0.42;
        col += vec3(1.0, 0.72, 0.42) * pow(sd, 900.0) * 4.5;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),o=new re(new dn(360,48,24),r);return o.frustumCulled=!1,o.renderOrder=-100,s.add(o),{sky:o,uniforms:i,env:n}}const Ht=41,oe=1.5,An=20,Wi=s=>(s-An)*oe,Xi=s=>(s-An)*oe,wr=s=>be(Math.round(s/oe+An),0,Ht-1),Tr=s=>be(Math.round(s/oe+An),0,Ht-1),Tg={1:6.7,2:7.6,3:8.2,4:4.55,5:9.4},Eg=[[5,13,4,13],[27,35,4,13],[16,24,4,8],[14,15,6,7],[25,26,6,7],[18,22,9,31],[11,17,14,16],[23,29,15,16],[27,29,14,14],[31,35,14,31],[5,9,14,33],[5,13,32,33],[27,35,32,33],[14,26,32,36]],Ag={A:{id:"A",label:"A 包点",x:16.5,z:-17.8,plant:{x:16.5,z:-18.6}},B:{id:"B",label:"B 包点",x:-16.5,z:-17.8,plant:{x:-16.5,z:-18.6}}};function Cg(){const s=Array.from({length:Ht},()=>Array(Ht).fill(!1));for(const[e,n,i,r]of Eg)for(let o=i;o<=r;o++)for(let a=e;a<=n;a++)s[o][a]=!0;const t=Array.from({length:Ht},()=>Array(Ht).fill(0));for(let e=0;e<Ht;e++)for(let n=0;n<Ht;n++){if(s[e][n])continue;let i;n<=3||n>=37||e<=2||e>=38?i=5:n===4&&e>=13&&e<=33||n===10&&e>=17&&e<=33?i=4:e<=9?i=3:e>=32?i=2:e<=13?i=n<=17||n>=23?2:1:e<=16?i=n===10?4:1:n===36||n===4?i=2:i=1,t[e][n]=i}return{open:s,cells:t}}function Mc(s,t,e){const n=Array.from({length:Ht},()=>Array(Ht).fill(!1)),i=[];for(let r=0;r<Ht;r++)for(let o=0;o<Ht;o++){if(n[r][o]||!t(s[r][o]))continue;const a=e(s[r][o]);let l=o;for(;l+1<Ht&&!n[r][l+1]&&t(s[r][l+1])&&e(s[r][l+1])===a;)l++;let c=r;t:for(;c+1<Ht;){for(let h=o;h<=l;h++)if(n[c+1][h]||!t(s[c+1][h])||e(s[c+1][h])!==a)break t;c++}for(let h=r;h<=c;h++)for(let u=o;u<=l;u++)n[h][u]=!0;i.push({c1:o,c2:l,r1:r,r2:c,type:a})}return i}function qi(s,t,e){const n=Math.abs(Math.cos(e)),i=Math.abs(Math.sin(e));return{hx:(s*n+t*i)/2,hz:(s*i+t*n)/2}}function Oo(s,t,e){const n=document.createElement("canvas");n.width=s,n.height=t;const i=n.getContext("2d");e(i,s,t);const r=new ti(n);return r.colorSpace=De,r.anisotropy=4,r}function Rg(s,t){const{cells:e,open:n}=Cg(),i=[],r=Array.from({length:Ht},()=>Array(Ht).fill(!1));for(let D=0;D<Ht;D++)for(let B=0;B<Ht;B++)r[D][B]=e[D][B]!==0;const o=Array.from({length:Ht},()=>Array(Ht).fill(!1));for(let D=0;D<Ht;D++)for(let B=0;B<Ht;B++)o[D][B]=e[D][B]!==0;const a=new ze;a.name="world",s.add(a);function l(D,B,y,v,E=.6){for(let I=0;I<Ht;I++){const N=Xi(I);if(!(N<y-E||N>v+E))for(let O=0;O<Ht;O++){const V=Wi(O);V>D-E&&V<B+E&&(r[I][O]=!0)}}}function c(D,B,y,v,E,I,N={}){const O={minX:D,maxX:B,minZ:y,maxZ:v,minY:E,maxY:I,...N};return i.push(O),N.nav!==!1&&l(D,B,y,v,N.navMargin??.6),O}const h=Mc(e,D=>D>0,D=>D),u={1:[],2:[],3:[],4:[],5:[]},d={1:t.sandstone,2:t.plaster,3:t.concrete,4:t.tunnel,5:t.sandstone};for(const D of h){const B=(D.c2-D.c1+1)*oe,y=(D.r2-D.r1+1)*oe,v=((D.c1+D.c2)/2-An)*oe,E=((D.r1+D.r2)/2-An)*oe;let I=Tg[D.type];if(D.type!==4){const O=(D.c1*17+D.r1*31+D.c2*7+D.r2*13)%7;I+=O*.28}const N=li(B,I,y,D.type===4?2.6:3.5);N.translate(v,I/2,E),u[D.type].push(N),c(v-B/2,v+B/2,E-y/2,E+y/2,0,I,{tag:"wall",nav:!1})}for(const D of[1,2,3,4,5]){if(!u[D].length)continue;const B=ji(u[D],!1),y=new re(B,d[D]);y.castShadow=!0,y.receiveShadow=!0,a.add(y)}const f=new We(190,190,1,1);f.rotateX(-Math.PI/2);{const D=f.attributes.uv;for(let B=0;B<D.count;B++)D.setXY(B,D.getX(B)*46,D.getY(B)*46)}const g=new re(f,t.sand);g.position.y=-.03,g.receiveShadow=!0,a.add(g);const x=Array.from({length:Ht},()=>Array(Ht).fill(-1));for(let D=0;D<Ht;D++)for(let B=0;B<Ht;B++){if(!n[D][B])continue;let y=0;const v=B>=5&&B<=9&&D>=14&&D<=33,E=D>=4&&D<=8&&B>=14&&B<=26||D===9&&B>=18&&B<=22,I=D>=32&&D<=36&&B>=14&&B<=26;v?y=3:E?y=1:I&&(y=2),x[D][B]=y}const m=Mc(x,D=>D>=0,D=>D),p=[[],[],[],[]],w=[t.cobble,t.concrete,t.sand,t.tunnel],S=[.012,.02,.016,.024],_=[2.6,3,3,2.4];for(const D of m){const B=(D.c2-D.c1+1)*oe,y=(D.r2-D.r1+1)*oe,v=((D.c1+D.c2)/2-An)*oe,E=((D.r1+D.r2)/2-An)*oe,I=new We(B,y,1,1);I.rotateX(-Math.PI/2),I.translate(v,S[D.type],E);const N=I.attributes.position,O=I.attributes.uv;for(let V=0;V<O.count;V++)O.setXY(V,N.getX(V)/_[D.type],N.getZ(V)/_[D.type]);p[D.type].push(I)}for(let D=0;D<4;D++){if(!p[D].length)continue;const B=ji(p[D],!1),y=new re(B,w[D]);y.receiveShadow=!0,a.add(y)}function R(D,B,y=1.4,v={}){const E=v.y??0,I=v.rot??0,N=new ze;N.position.set(D,E,B),N.rotation.y=I;const O=new re(new Ct(y,y,y),t.crate);O.position.y=y/2,O.castShadow=!0,O.receiveShadow=!0,N.add(O);const V=y*.055,k=y/2+V*.18,nt=[];for(const st of[-1,1])for(const Y of[-1,1])nt.push({geo:new Ct(V,y+V,V),mat:t.beamWood,pos:[st*k,y/2,Y*k]});for(const st of[0,1])for(const Y of[-1,1])nt.push({geo:new Ct(V,V,y+V),mat:t.beamWood,pos:[Y*k,st*y,-0]});for(const st of[0,1])for(const Y of[-1,1])nt.push({geo:new Ct(y+V,V,V),mat:t.beamWood,pos:[0,st*y,Y*k]});for(const st of[-1,1])nt.push({geo:new Ct(y*.98,V*.75,.025),mat:t.iron,pos:[0,y*.8,st*(y/2+.006)]}),nt.push({geo:new Ct(y*.98,V*.75,.025),mat:t.iron,pos:[0,y*.2,st*(y/2+.006)]});if(N.add(me(nt)),a.add(N),v.collider!==!1){const{hx:st,hz:Y}=qi(y,y,I);c(D-st,D+st,B-Y,B+Y,E,E+y+(v.extraTop||0),{tag:"crate"})}return N}function L(D,B,y=1.45,v=0,E=2){if(R(D,B,y,{rot:v}),E>1){R(D+.06,B-.04,y*.86,{y,rot:v+.28,collider:!1});const{hx:I,hz:N}=qi(y,y,v),O=i.find(V=>Math.abs(V.minX-(D-I))<1e-4&&Math.abs(V.maxZ-(B+N))<1e-4);O&&(O.maxY=y*1.86)}}function T(D,B,y={}){const v=y.scale??1,E=y.rot??0,I=y.mat||(Math.random()<.5?t.metal:t.ironRust),N=[{geo:new Jt(.3,.3,.9,18),mat:I,pos:[0,.45,0]},{geo:new Jt(.322,.322,.055,18),mat:t.iron,pos:[0,.2,0]},{geo:new Jt(.322,.322,.055,18),mat:t.iron,pos:[0,.72,0]},{geo:new Jt(.28,.28,.03,18),mat:t.iron,pos:[0,.91,0]},{geo:new Jt(.045,.045,.04,10),mat:t.iron,pos:[.15,.925,.06]}],O=me(N);O.position.set(D,0,B),O.rotation.y=E,O.scale.setScalar(v),a.add(O),c(D-.34*v,D+.34*v,B-.34*v,B+.34*v,0,.92*v,{tag:"barrel"})}function P(D,B,y=2.8,v=0,E=2){const N=Math.max(2,Math.round(y/.65)),O=[],V=new Ka(.165,.62,4,8);for(let gt=0;gt<E;gt++){const ct=.165+gt*.29,St=gt%2?.17:0,F=gt%2?N-1:N;for(let lt=0;lt<F;lt++){const vt=(lt-(F-1)/2)*.665+St*.3;O.push({geo:V,mat:t.burlap,pos:[vt,ct+lt%2*.008,(gt%2?.03:-.02)+(lt%2?.025:-.015)],rot:[0,0,Math.PI/2+(lt%2?.02:-.015)]})}}const k=me(O);k.position.set(D,0,B),k.rotation.y=v,a.add(k);const nt=N*(.62+.045)+.05,st=.52,{hx:Y,hz:G}=qi(nt,st,v),et=E*.29+.1;c(D-Y,D+Y,B-G,B+G,0,et,{tag:"sandbag",stepOver:et<=.7})}function M(D,B,y,v,E,I=0,N=t.concrete){const O=[],V=li(y,E,v,2.2);V.translate(0,E/2,0),O.push({geo:V,mat:N,matrix:new he}),O.push({geo:new Ct(y+.12,.1,v+.12),mat:t.sandstone,pos:[0,E+.05,0]});for(const G of[-.35,.35])O.push({geo:new Jt(.022,.022,.22,6),mat:t.iron,pos:[G*y,E+.17,.08]});const k=me(O);k.position.set(D,0,B),k.rotation.y=I,a.add(k);const{hx:nt,hz:st}=qi(y+.12,v+.12,I),Y=E+.1;c(D-nt,D+nt,B-st,B+st,0,Y,{tag:"lowwall",stepOver:Y<=.7})}function b(D,B,y=0,v=t.truckPaint){const E=[];E.push({geo:new Ct(1.9,.28,4.4),mat:t.iron,pos:[0,.62,0]}),E.push({geo:new Ct(1.96,.55,1.75),mat:v,pos:[0,1.02,-1.25]}),E.push({geo:new Ct(1.86,.82,1.35),mat:v,pos:[0,1.42,-.25]}),E.push({geo:new Ct(1.9,.36,2.1),mat:v,pos:[0,.92,1.08]}),E.push({geo:new Ct(.1,.5,2.1),mat:v,pos:[-.9,1.22,1.08]}),E.push({geo:new Ct(.1,.5,2.1),mat:v,pos:[.9,1.22,1.08]}),E.push({geo:new Ct(1.9,.5,.1),mat:v,pos:[0,1.22,2.08]}),E.push({geo:new Ct(1.92,.16,.26),mat:t.iron,pos:[0,.68,-2.28]}),E.push({geo:new Ct(1.92,.16,.2),mat:t.iron,pos:[0,.68,2.28]}),E.push({geo:new Ct(1.68,.48,.05),mat:t.glass,pos:[0,1.52,-.94],rot:[-.22,0,0]}),E.push({geo:new Ct(.04,.42,.8),mat:t.glass,pos:[-.945,1.52,-.3]}),E.push({geo:new Ct(.04,.42,.8),mat:t.glass,pos:[.945,1.52,-.3]});for(const V of[-.98,.98])for(const k of[-1.45,1.35])E.push({geo:new Jt(.38,.38,.26,18),mat:t.tire,pos:[V,.38,k],rot:[0,0,Math.PI/2]}),E.push({geo:new Jt(.19,.19,.27,12),mat:t.ironRust,pos:[V,.38,k],rot:[0,0,Math.PI/2]});for(const V of[-.68,.68])E.push({geo:new Jt(.13,.13,.06,14),mat:t.white,pos:[V,1.02,-2.14],rot:[Math.PI/2,0,0]});for(let V=0;V<4;V++)E.push({geo:new Ct(.9,.035,.04),mat:t.iron,pos:[0,.88+V*.07,-2.13]});E.push({geo:new Ct(.95,.75,1),mat:t.crate,pos:[-.25,1.48,1.15],rot:[0,.12,0]}),E.push({geo:new Ct(.7,.5,.8),mat:t.crate,pos:[.42,1.36,1.45],rot:[0,-.2,0]}),E.push({geo:new Ct(.5,.35,.6),mat:t.burlap,pos:[.3,1.66,.9],rot:[0,.3,0]});for(const V of[-.8,.8])E.push({geo:new Jt(.04,.04,.9,8),mat:t.iron,pos:[V,1.55,.18]});E.push({geo:new Jt(.04,.04,1.64,8),mat:t.iron,pos:[0,2,.18],rot:[0,0,Math.PI/2]});const I=me(E);I.position.set(D,0,B),I.rotation.y=y,a.add(I);const{hx:N,hz:O}=qi(2.25,4.65,y);c(D-N,D+N,B-O,B+O,0,2,{tag:"truck"})}function U(D,B,y){const E=[],I=[],N=[];for(let V=0;V<=8;V++){const k=V/8,nt=k*D,st=Math.sin(k*Math.PI*.55)*.35-k*k*y,Y=Math.sin(Math.min(1,k*1.15)*Math.PI)*B*(.35+.65*(1-k*.55));E.push(nt,st-.05*Y,0),E.push(nt,st+.12,-Y*.62),E.push(nt,st+.02,.03*Y),E.push(nt,st+.12,Y*.62),I.push(k,.5,k,0,k,.5,k,1)}for(let V=0;V<8;V++){const k=V*4,nt=(V+1)*4;N.push(k,nt,k+1,nt,nt+1,k+1),N.push(k+1,nt+1,k+2,nt+1,nt+2,k+2),N.push(k+2,nt+2,k+3,nt+2,nt+3,k+3)}const O=new Re;return O.setAttribute("position",new ue(E,3)),O.setAttribute("uv",new ue(I,2)),O.setIndex(N),O.computeVertexNormals(),O}function H(D,B,y=1,v=1){const E=[],I=[{geo:new Jt(.72,.82,.36,10),mat:t.sandstone,pos:[0,.18,0]},{geo:new Jt(.56,.56,.06,10),mat:t.sand,pos:[0,.37,0]}],N=me(I);N.position.set(D,0,B),N.scale.setScalar(y),a.add(N);let O=0,V=0;const k=6;let nt=.045*(v%2?1:-1),st=.36;for(let F=0;F<k;F++){const vt=.2-F*.012,_t=.2-(F+1)*.012,dt=O+Math.sin(nt)*.78,ot=V+Math.cos(nt*.4)*.03,Pt=new C((O+dt)/2,st+.78/2,(V+ot)/2),Gt=new C(dt-O,.78,ot-V).normalize(),pe=new Rn().setFromUnitVectors(new C(0,1,0),Gt),ie=new he().compose(Pt,pe,new C(1,1,1));E.push({geo:new Jt(_t,vt,.78*1.06,8),mat:t.palmTrunk,matrix:ie}),O=dt,V=ot,st+=.78*.96,nt+=.035*(v%2?1:-1)}const Y=new C(O,st,V),G=[],et=[],gt=10;for(let F=0;F<gt;F++){const lt=F/gt*Math.PI*2+v*.7,vt=2.25+(F*37+v*11)%10*.06,_t=.18+F%3*.17,dt=U(vt,.42,1.15+F%3*.25),ot=new Rn().setFromEuler(new fn(0,lt,_t,"YXZ")),Pt=new he().compose(new C(Y.x,Y.y-.05,Y.z),ot,new C(1,1,1));(F<3?et:G).push({geo:dt,mat:F<3?t.palmLeafDry:t.palmLeaf,matrix:Pt})}const ct=[...G,...et,{geo:new dn(.3,10,8),mat:t.palmTrunk,pos:[Y.x,Y.y,Y.z]}],St=new ze;St.add(me([...E,...ct])),St.position.set(D,0,B),St.scale.setScalar(y),a.add(St),c(D-.68*y,D+.68*y,B-.68*y,B+.68*y,0,.4*y,{tag:"planter",stepOver:.4*y<=.65}),c(D-.22*y,D+.22*y,B-.22*y,B+.22*y,0,4.5*y,{tag:"trunk",nav:!1})}function K(D,B,y=0,v=4.3){const E=[{geo:new Jt(.075,.11,v,10),mat:t.iron,pos:[0,v/2,0]},{geo:new Jt(.16,.2,.35,10),mat:t.iron,pos:[0,.17,0]},{geo:new Jt(.045,.045,.95,8),mat:t.iron,pos:[.42,v-.06,0],rot:[0,0,Math.PI/2-.22]},{geo:new Ct(.44,.12,.3),mat:t.iron,pos:[.86,v-.2,0]},{geo:new Ct(.34,.05,.22),mat:t.lampGlow,pos:[.86,v-.27,0]}],I=me(E);I.position.set(D,0,B),I.rotation.y=y,a.add(I),c(D-.16,D+.16,B-.16,B+.16,0,v,{tag:"pole",nav:!1})}function tt(D,B,y,v,E,I={}){const N=[],O=I.mat||t.sandstone,V=I.depth??1.15,k=v/2;for(const st of[-1,1]){const Y=st*(k+.08);N.push({geo:li(.6,E,V,2.2),mat:O,pos:[Y,E/2,0]}),N.push({geo:new Ct(.78,.24,V+.14),mat:t.sandstone,pos:[Y,.12,0]}),N.push({geo:new Ct(.78,.22,V+.14),mat:t.sandstone,pos:[Y,E-.1,0]})}if(N.push({geo:li(v+.7,.42,V+.1,2.2),mat:O,pos:[0,E+.1,0]}),!I.flat){const st=new ls(k-.08,.26,6,22,Math.PI);N.push({geo:st,mat:O,pos:[0,E+.28,0]}),N.push({geo:new Ct(.44,.55,V+.2),mat:t.sandstone,pos:[0,E+k-.26,0]})}const nt=me(N);nt.position.set(D,0,B),nt.rotation.y=y,a.add(nt)}function X(D,B,y,v,E={}){const I=E.w??1.15,N=E.h??1.55,O=E.shutterMat||t.shutter,V=[];V.push({geo:new Ct(I,N,.06),mat:t.window,pos:[0,0,.02]});const k=.1;if(V.push({geo:new Ct(I+k*2,k,.15),mat:t.sandstone,pos:[0,N/2+k/2,.06]}),V.push({geo:new Ct(I+k*2,k,.15),mat:t.sandstone,pos:[0,-N/2-k/2,.06]}),V.push({geo:new Ct(k,N+k*2,.15),mat:t.sandstone,pos:[-I/2-k/2,0,.06]}),V.push({geo:new Ct(k,N+k*2,.15),mat:t.sandstone,pos:[I/2+k/2,0,.06]}),V.push({geo:new Ct(.045,N,.08),mat:t.beamWood,pos:[0,0,.08]}),V.push({geo:new Ct(I,.045,.08),mat:t.beamWood,pos:[0,.08,.08]}),V.push({geo:new Ct(I+.36,.09,.28),mat:t.sandstone,pos:[0,-N/2-k-.04,.12]}),E.shutters!==!1){const st=I*.44;V.push({geo:new Ct(st,N+.04,.055),mat:O,pos:[-I/2-k-st/2-.02,0,.13],rot:[0,.32,0]}),V.push({geo:new Ct(st,N+.04,.055),mat:O,pos:[I/2+k+st/2+.02,0,.13],rot:[0,-.32,0]});for(const Y of[-1,1])for(let G=-2;G<=2;G++)V.push({geo:new Ct(st*.8,.035,.02),mat:t.beamWood,pos:[Y*(I/2+k+st/2+.02)+Y*.03,G*N*.17,.165],rot:[0,Y*-.32,0]})}const nt=me(V,{cast:!1});nt.position.set(D,B,y),nt.rotation.y=v,a.add(nt)}function J(D,B,y,v,E=1.5,I=2.5,N=t.beamWood,O={}){const V=[];V.push({geo:new Ct(E,I,.09),mat:N,pos:[0,I/2,.04]}),V.push({geo:new Ct(E*.47,I-.12,.03),mat:N,pos:[-E*.245,I/2,.095]}),V.push({geo:new Ct(E*.47,I-.12,.03),mat:N,pos:[E*.245,I/2,.095]});for(const st of[-1,1]){for(const Y of[.3,.72])V.push({geo:new Ct(E*.4,.07,.025),mat:t.iron,pos:[st*E*.24,I*Y,.118]});V.push({geo:new dn(.035,8,6),mat:t.iron,pos:[st*.1,I*.48,.13]})}const k=.16;V.push({geo:new Ct(E+k*2,k,.2),mat:O.frameMat||t.sandstone,pos:[0,I+k/2,.08]}),V.push({geo:new Ct(k,I+k,.2),mat:O.frameMat||t.sandstone,pos:[-E/2-k/2,(I+k)/2,.08]}),V.push({geo:new Ct(k,I+k,.2),mat:O.frameMat||t.sandstone,pos:[E/2+k/2,(I+k)/2,.08]});const nt=me(V,{cast:!1});nt.position.set(D,B,y),nt.rotation.y=v,a.add(nt)}function rt(D,B,y,v,E=2.4,I=1.25,N=t.clothRed,O=t.clothCream){const V=[],nt=E/5,st=.42;for(let G=0;G<5;G++)V.push({geo:new We(nt,I),mat:G%2?O:N,pos:[(G-4/2)*nt,0,I/2],rot:[-Math.PI/2+st,0,0]});for(const G of[-1,1])V.push({geo:new Jt(.025,.025,I,6),mat:t.iron,pos:[G*(E/2-.05),-.18,I/2],rot:[.95,0,0]});V.push({geo:new Ct(E+.1,.07,.07),mat:t.iron,pos:[0,.02,0]});const Y=me(V,{cast:!0});Y.position.set(D,B,y),Y.rotation.y=v,a.add(Y)}function j(D,B,y=.7,v=0){const E=[];for(let V=0;V<=10;V++){const k=V/10;E.push(new C(D[0]+(B[0]-D[0])*k,D[1]+(B[1]-D[1])*k-Math.sin(k*Math.PI)*y,D[2]+(B[2]-D[2])*k))}const I=new ih(E),N=new tl(I,18,.016,4,!1),O=new re(N,t.iron);if(O.castShadow=!1,a.add(O),v>0){const V=[t.clothCream,t.clothRed,t.clothBlue,t.clothOchre,t.clothGreen,t.clothCream];for(let k=0;k<v;k++){const nt=(k+.7)/(v+.4),st=I.getPoint(nt),Y=.42+k%3*.13,G=.55+k*7%4*.1,et=new We(Y,G,3,4),gt=et.attributes.position;for(let St=0;St<gt.count;St++){const F=gt.getY(St);gt.setZ(St,Math.sin((F/G+.5)*Math.PI*1.2+k)*.07*(.5-F/G))}et.computeVertexNormals();const ct=new re(et,V[(k+v)%V.length]);ct.position.set(st.x,st.y-G/2-.02,st.z),ct.rotation.y=k%2?.15:-.1,ct.castShadow=!0,a.add(ct)}}}function yt(D,B,y=1,v=t.palmLeaf){const E=[{geo:new Jt(.26,.19,.42,12),mat:t.terracotta,pos:[0,.21,0]},{geo:new Jt(.29,.29,.06,12),mat:t.terracotta,pos:[0,.42,0]},{geo:new $i(.36,1),mat:v,pos:[0,.7,0],scale:[1,.9,1]},{geo:new $i(.25,1),mat:v,pos:[.16,.86,.08]},{geo:new $i(.22,1),mat:v,pos:[-.18,.8,-.08]}],I=me(E);I.position.set(D,0,B),I.scale.setScalar(y),a.add(I),c(D-.28*y,D+.28*y,B-.28*y,B+.28*y,0,.9*y,{tag:"pot",navMargin:.45})}function Et(D,B,y,v=t.clothRed){const E=[];for(const Y of[-1,1])for(const G of[-1,1])E.push({geo:new Ct(.09,2.35,.09),mat:t.beamWood,pos:[Y*(2.3/2-.06),1.175,G*(1.25/2-.06)]});E.push({geo:new Ct(2.3,.09,1.25),mat:t.beamWood,pos:[0,.92,0]}),E.push({geo:new Ct(2.3*.92,.75,1.25*.85),mat:t.beamWood,pos:[0,.45,0]}),E.push({geo:new Ct(2.3*.86,.2,.06),mat:t.crate,pos:[0,1.05,1.25/2-.02]});const O=5;for(let Y=0;Y<O;Y++)E.push({geo:new We(2.3/O,1.25+.45),mat:Y%2?t.clothCream:v,pos:[(Y-(O-1)/2)*(2.3/O),2.45,.1],rot:[-Math.PI/2+.18,0,0]});const V=[t.fruitOrange,t.fruitRed,t.fruitGreen];for(let Y=0;Y<3;Y++){const G=(Y-1)*.66;E.push({geo:new Ct(.56,.16,.5),mat:t.beamWood,pos:[G,1.05,.12]});for(let et=0;et<5;et++)E.push({geo:new dn(.075,8,6),mat:V[(Y+et)%3],pos:[G+(et%3-1)*.15,1.17+(et>2?.08:0),.02+et%2*.16]})}const k=me(E);k.position.set(D,0,B),k.rotation.y=y,a.add(k);const{hx:nt,hz:st}=qi(2.3+.15,1.25+.3,y);c(D-nt,D+nt,B-st,B+st,0,2.4,{tag:"stall"})}function Dt(D,B){const y=[];y.push({geo:new Jt(1.5,1.62,.5,8),mat:t.sandstone,pos:[0,.25,0]}),y.push({geo:new Jt(1.28,1.28,.1,8),mat:t.sand,pos:[0,.51,0]}),y.push({geo:new Jt(.52,.62,.35,8),mat:t.sandstone,pos:[0,.7,0]}),y.push({geo:li(.62,2.2,.62,1.6),mat:t.sandstone,pos:[0,1.95,0]}),y.push({geo:new Ct(.86,.18,.86),mat:t.sandstone,pos:[0,3.08,0]}),y.push({geo:new Ct(.78,.14,.78),mat:t.sandstone,pos:[0,3.2,0],rot:[0,.3,.08]}),y.push({geo:new Ct(.6,.35,.55),mat:t.sandstone,pos:[.85,.6,.45],rot:[.2,.5,.1]});const v=me(y);v.position.set(D,0,B),a.add(v),c(D-1.25,D+1.25,B-1.25,B+1.25,0,.55,{tag:"fountainBase",stepOver:!0}),c(D-.45,D+.45,B-.45,B+.45,0,3.2,{tag:"fountainPillar",navMargin:.5})}L(12.1,-22.7,1.5,.06,2),R(20.9,-22.5,1.6,{rot:-.1}),R(22.3,-20.6,1.15,{rot:.25}),T(22.35,-23.55,{scale:1}),T(22.15,-22.4,{scale:.94,mat:t.metal}),M(18.9,-13.2,2.7,.5,1.05,0,t.concrete),P(14.25,-15.2,2.8,-.5,2),R(10.9,-11,1.2,{rot:.2}),H(21.9,-24.2,.92,3),yt(10.9,-24.2,1),yt(23,-17.8,.85,t.palmLeafDry),K(10.2,-21.8,Math.PI/2,4.2),J(13.8,0,-24.7,0,1.6,2.55,t.beamWood),rt(13.8,3.05,-24.7,0,2.6,1.1,t.clothRed,t.clothCream),X(18.6,3.4,-24.7,0,{w:1.1,h:1.5}),X(21.4,3.4,-24.7,0,{w:1.1,h:1.5,shutterMat:t.clothBlue}),X(23.2,3.6,-19.2,-Math.PI/2,{w:1.2,h:1.6}),J(23.2,0,-16.2,-Math.PI/2,1.5,2.5,t.shutter),rt(23.2,3,-16.2,-Math.PI/2,2.4,1,t.clothGreen,t.clothCream),X(23.2,3.8,-13.8,-Math.PI/2,{w:1.1,h:1.4,shutters:!1}),L(-12,-22.7,1.5,-.05,2),R(-21.5,-22.3,1.55,{rot:.12}),R(-20.75,-20.1,1.2,{rot:-.2}),R(-17.3,-12.3,1.25,{rot:.1}),M(-14.2,-13,2.2,.5,1.05,0,t.concrete),P(-19.9,-15.1,2.8,.42,2),T(-11,-24.2,{scale:1,mat:t.ironRust}),T(-10.3,-23.5,{scale:.9,mat:t.metal}),H(-21.7,-24.1,.95,5),yt(-13.5,-24.2,.95),K(-11,-16.8,Math.PI/2,4.2),J(-13.3,0,-24.7,0,1.55,2.5,t.shutter),rt(-13.3,3,-24.7,0,2.5,1.05,t.clothBlue,t.clothCream),X(-19.4,3.4,-24.7,0,{w:1.15,h:1.5}),X(-16.4,3.5,-24.7,0,{w:1.1,h:1.45,shutters:!1}),X(-23.2,3.6,-19.5,Math.PI/2,{w:1.2,h:1.55,shutterMat:t.clothBlue}),J(-23.2,0,-15.8,Math.PI/2,1.5,2.5,t.beamWood),rt(-23.2,3,-15.8,Math.PI/2,2.3,1,t.clothRed,t.clothCream),X(-23.2,3.8,-12.6,Math.PI/2,{w:1.05,h:1.4}),Dt(0,0),R(2.85,8.4,1.25,{rot:.08}),R(-2.85,-2.6,1.2,{rot:-.1}),R(2.8,-12,1.15,{rot:.18}),P(-1.8,12.2,2.4,.12,2),Et(-2.75,3.6,Math.PI/2,t.clothRed),H(-2.7,15.2,.8,2),K(2.95,14.6,Math.PI,4.3),yt(2.9,2,.95,t.palmLeafDry),yt(-2.95,-12.6,.85),J(-3.7,0,-11,Math.PI/2,1.5,2.5,t.shutter),X(-3.7,3.5,-6,Math.PI/2,{w:1.15,h:1.5,shutterMat:t.clothBlue}),X(-3.7,3.6,-.5,Math.PI/2,{w:1.1,h:1.45}),X(-3.7,3.4,8.8,Math.PI/2,{w:1.15,h:1.5}),X(3.7,3.5,-8.8,-Math.PI/2,{w:1.15,h:1.5,shutters:!1}),J(3.7,0,-3.4,-Math.PI/2,1.55,2.5,t.beamWood),rt(3.7,3,-3.4,-Math.PI/2,2.5,1.05,t.clothGreen,t.clothCream),X(3.7,3.6,2.2,-Math.PI/2,{w:1.15,h:1.5}),X(3.7,3.7,10.6,-Math.PI/2,{w:1.1,h:1.45,shutterMat:t.clothBlue}),tt(0,17.1,0,7.5,3.4,{mat:t.sandstone,depth:.85}),tt(0,-16.9,0,7.5,3.4,{mat:t.sandstone,depth:.85}),j([-3.75,5.6,6.2],[3.75,5.9,6.8],.6,4),j([-3.75,5.2,-1.5],[3.75,5,-2.2],.5,0),j([-3.75,4.9,13.6],[3.75,5.2,13],.55,3),b(19.85,7.2,.06,t.truckPaint),R(16.55,13.4,1.3,{rot:.1}),R(16.55,-4.2,1.2,{rot:-.15}),P(22,1.4,2.2,.1,2),H(22.4,14,.92,4),yt(16.4,1,.9),K(16.2,-7.6,0,4.3),K(22.9,10.4,Math.PI,4.3),J(23.2,0,11.5,-Math.PI/2,1.55,2.5,t.beamWood),rt(23.2,3,11.5,-Math.PI/2,2.5,1.05,t.clothOchre,t.clothCream),X(23.2,3.6,4.8,-Math.PI/2,{w:1.15,h:1.5,shutters:!1}),X(23.2,3.5,-5.2,-Math.PI/2,{w:1.15,h:1.5,shutterMat:t.clothBlue}),X(23.2,3.8,-8.2,-Math.PI/2,{w:1,h:1.35}),X(15.8,3.6,9.8,Math.PI/2,{w:1.15,h:1.5}),J(15.8,0,4.8,Math.PI/2,1.5,2.5,t.shutter),X(15.8,3.5,.4,Math.PI/2,{w:1.1,h:1.45,shutters:!1}),X(15.8,3.7,-7.6,Math.PI/2,{w:1.15,h:1.5,shutterMat:t.clothBlue}),j([15.75,5.4,3.2],[23.25,5.7,2.6],.65,4),j([15.75,5.3,-6.2],[23.25,5.5,-5.7],.5,2);{const D=[],B=li(7.5,.34,27.4,2.8);B.translate(-19.5,4.62,3.75),D.push({geo:B,mat:t.tunnel,matrix:new he});const y=new We(7.3,27.2);y.rotateX(Math.PI/2),y.translate(-19.5,4.44,3.75),D.push({geo:y,mat:t.tunnel,matrix:new he});for(let E=-8.4;E<=16.4;E+=3.1){D.push({geo:new Ct(7.5,.2,.22),mat:t.beamWood,pos:[-19.5,4.32,E]});for(const I of[-22.8,-16.2])D.push({geo:new Ct(.18,.55,.2),mat:t.beamWood,pos:[I,4.08,E],rot:[0,0,I<-19.5?-.55:.55]})}for(const[E,I]of[[-22.9,3.6],[-22.75,3.9],[-16.1,3.75]])D.push({geo:new Jt(.09,.09,26.8,10),mat:t.iron,pos:[E,I,3.75],rot:[Math.PI/2,0,0]});for(let E=-6;E<=15;E+=4.5)D.push({geo:new Ct(.14,.3,.14),mat:t.iron,pos:[-22.85,3.95,E]}),D.push({geo:new Ct(.14,.3,.14),mat:t.iron,pos:[-16.15,3.9,E]});const v=me(D);a.add(v),c(-23.3,-15.7,-9.95,17.45,4.42,4.85,{tag:"roof",nav:!1});for(const E of[11.2,1.2,-7.4]){const I=[{geo:new Jt(.02,.02,.55,6),mat:t.iron,pos:[-19.5,4.18,E]},{geo:new Cs(.32,.22,12,1,!0),mat:t.iron,pos:[-19.5,3.82,E]},{geo:new dn(.11,10,8),mat:t.lampGlow,pos:[-19.5,3.78,E]}],N=me(I,{cast:!1});a.add(N);const O=new il(16757865,26,14,2);O.position.set(-19.5,3.55,E),s.add(O)}}R(-22.25,6.3,1.1,{rot:.12}),R(-16.7,-2,1.1,{rot:-.08}),M(-19.5,12.5,2.6,.5,1.05,0,t.concrete),T(-22.4,-3.8,{scale:.95,mat:t.metal}),T(-16.75,10.2,{scale:.95,mat:t.ironRust}),tt(-19.5,-9.85,0,7.5,3.9,{mat:t.tunnel,depth:.9,flat:!0}),R(-6,-7.65,1.15,{rot:.08}),yt(-13.6,-5.9,.8,t.palmLeafDry),j([-14.25,4.6,-7.2],[-3.75,4.9,-7.6],.55,4),X(-9,3.3,-9.7,0,{w:1.1,h:1.4,shutters:!1}),X(-12,3.4,-5.3,Math.PI,{w:1.05,h:1.35,shutterMat:t.clothBlue}),K(-4.6,-5.7,Math.PI,3.9),R(11.2,-6.05,1.1,{rot:-.12}),yt(4.5,-7.6,.8),j([3.9,3.4,-6.4],[9.6,3.6,-6.8],.35,3),j([9.9,3.9,-8.9],[14.1,4,-8.6],.25,2),X(7,3.2,-5.2,Math.PI,{w:1.05,h:1.35}),X(11,3.4,-9.7,0,{w:1.1,h:1.4,shutterMat:t.clothBlue}),rt(7,2.65,-5.28,Math.PI,2.2,.9,t.clothOchre,t.clothCream),L(-5.4,-23.5,1.25,.05,2),R(5.5,-23.5,1.25,{rot:-.08}),T(6.2,-22.4,{scale:.95,mat:t.metal}),yt(-6,-18.4,.9),H(5.9,-18.3,.85,6),K(-6.1,-21.5,0,4.2),J(-2.8,0,-24.7,0,1.8,2.6,t.iron,{frameMat:t.concrete}),rt(-2.8,3.1,-24.7,0,2.8,1.15,t.clothBlue,t.clothCream),X(2.2,3.5,-24.7,0,{w:1.2,h:1.5,shutterMat:t.clothBlue}),X(5,3.5,-24.7,0,{w:1.1,h:1.45,shutters:!1}),X(-5.4,3.7,-24.7,0,{w:1,h:1.35}),X(-6.7,3.4,-20.5,Math.PI/2,{w:1.1,h:1.45}),X(6.7,3.4,-20.5,-Math.PI/2,{w:1.1,h:1.45,shutterMat:t.clothBlue}),j([-6.75,4.9,-19],[6.75,5.2,-19.5],.7,3),Et(-6.7,23.85,0,t.clothRed),b(5.65,23.05,Math.PI/2,t.truckPaint),H(-8.8,18.2,.9,7),R(-3.2,24.1,1.2,{rot:.1}),T(1.5,24.2,{scale:1,mat:t.ironRust}),yt(2.6,24.2,.85),K(-1,17.9,Math.PI,4.3),J(.2,0,24.7,Math.PI,2.8,3.1,t.beamWood,{frameMat:t.sandstone}),X(-3.6,3.8,24.7,Math.PI,{w:1.15,h:1.5}),X(3.8,4,24.7,Math.PI,{w:1.1,h:1.4,shutters:!1}),X(-8.3,4,24.7,Math.PI,{w:1.05,h:1.4,shutterMat:t.clothBlue}),X(-9.7,3.6,22,Math.PI/2,{w:1.1,h:1.45}),X(9.7,3.6,21.2,-Math.PI/2,{w:1.1,h:1.45,shutterMat:t.clothBlue}),j([-9.75,5.4,21.4],[9.75,5.8,20.8],.8,5),j([-8.8,4.9,17.9],[.5,5.3,17.6],.5,2);{const D=(G,et,gt)=>{const ct=Math.sin(G*127.1+et*311.7+gt*74.7)*43758.5453;return ct-Math.floor(ct)},B=(G,et)=>x[et]&&x[et][G]>=0?S[x[et][G]]:.016,y=(G,et,gt,ct,St,F=0)=>{const lt=new We(G,et);return lt.rotateX(-Math.PI/2),F&&lt.rotateY(F),lt.translate(gt,St,ct),lt},v=(G,et,gt)=>{if(!G.length)return;const ct=ji(G,!1);if(!ct)return;const St=new re(ct,et);St.renderOrder=gt,a.add(St)},E=new Set(["crate","barrel","sandbag","lowwall","truck","planter","pot","stall","fountainBase","pole"]),I=[];for(const G of i){if(!E.has(G.tag)||G.minY>.25)continue;const et=G.maxX-G.minX,gt=G.maxZ-G.minZ,ct=.65,St=(G.minX+G.maxX)/2,F=(G.minZ+G.maxZ)/2,lt=wr(St),vt=Tr(F);I.push(y(et+ct,gt+ct,St,F,B(lt,vt)+.011))}v(I,t.contactShadow,4);const N=[],O=.62;for(let G=0;G<Ht;G++)for(let et=0;et<Ht;et++){if(!n[G][et])continue;const gt=Wi(et),ct=Xi(G),St=B(et,G)+.008,F=(lt,vt)=>lt<0||vt<0||lt>=Ht||vt>=Ht||!n[vt][lt];F(et-1,G)&&N.push(y(O,oe,gt-oe/2+O/2,ct,St,0)),F(et+1,G)&&N.push(y(O,oe,gt+oe/2-O/2,ct,St,Math.PI)),F(et,G-1)&&N.push(y(O,oe,gt,ct-oe/2+O/2,St,-Math.PI/2)),F(et,G+1)&&N.push(y(O,oe,gt,ct+oe/2-O/2,St,Math.PI/2))}v(N,t.wallAO,3);const V=[],k=[];for(let G=2;G<Ht-2;G++)for(let et=2;et<Ht-2;et++){if(!n[G][et])continue;const gt=Wi(et)+(D(et,G,2)-.5)*oe*.7,ct=Xi(G)+(D(et,G,3)-.5)*oe*.7;if(gt>-7.8&&gt<7.8&&ct>-26.2&&ct<-16||Math.hypot(gt-16.5,ct+17.8)<3.3||Math.hypot(gt+16.5,ct+17.8)<3.3)continue;const St=B(et,G)+.005,F=D(et,G,4)*Math.PI*2,lt=D(et,G,1);if(lt<.17){const vt=1.9+D(et,G,5)*1.5;V.push(y(vt,vt,gt,ct,St,F))}else if(lt<.25){const vt=1.1+D(et,G,6)*.9;k.push(y(vt,vt,gt,ct,St+.001,F))}}v(V,t.groundGrime,1),v(k,t.groundCrack,2);const nt=[],st=new $i(1,0),Y=(G,et)=>G<0||et<0||G>=Ht||et>=Ht||!n[et][G];for(let G=2;G<Ht-2;G++)for(let et=2;et<Ht-2;et++){if(!n[G][et])continue;const gt=Wi(et),ct=Xi(G);if(gt>-7.8&&gt<7.8&&ct>-26.2&&ct<-16||Math.hypot(gt-16.5,ct+17.8)<3.3||Math.hypot(gt+16.5,ct+17.8)<3.3)continue;let St=0,F=0;if(Y(et-1,G))St=-1;else if(Y(et+1,G))St=1;else if(Y(et,G-1))F=-1;else if(Y(et,G+1))F=1;else if(D(et,G,7)>.12)continue;const lt=(St||F)&&D(et,G,8)<.55?2:1,vt=B(et,G);for(let _t=0;_t<lt;_t++){const dt=.045+D(et,G,20+_t*3)*.075,ot=gt+St*(oe*.42-dt*.5)+(D(et,G,21+_t*3)-.5)*(St?.5:oe*.8),Pt=ct+F*(oe*.42-dt*.5)+(D(et,G,22+_t*3)-.5)*(F?.5:oe*.8);nt.push({geo:st,mat:D(et,G,23+_t*3)<.5?t.tunnel:t.sandstone,pos:[ot,vt+dt*.28,Pt],rot:[D(et,G,24+_t*3)*3,D(et,G,25+_t*3)*6,D(et,G,26+_t*3)*3],scale:[dt*(.8+D(et,G,27+_t*3)*.7),dt*.48,dt*(.8+D(et,G,28+_t*3)*.7)]})}}if(nt.length){const G=me(nt,{cast:!1,receive:!0});a.add(G)}}function Yt(D,B,y){const v=Oo(512,512,(N,O,V)=>{N.clearRect(0,0,O,V),N.translate(O/2,V/2),N.strokeStyle="rgba(190, 52, 34, 0.82)",N.lineWidth=16,N.beginPath(),N.arc(0,0,208,0,Math.PI*2),N.stroke(),N.setLineDash([26,22]),N.lineWidth=7,N.beginPath(),N.arc(0,0,172,0,Math.PI*2),N.stroke(),N.setLineDash([]),N.fillStyle="rgba(190, 52, 34, 0.86)",N.font="900 230px Bahnschrift, Arial Black, sans-serif",N.textAlign="center",N.textBaseline="middle",N.fillText(D,0,18);for(let k=0;k<4;k++)N.save(),N.rotate(k*Math.PI/2+Math.PI/4),N.fillRect(-6,-252,12,42),N.restore();N.globalCompositeOperation="destination-out";for(let k=0;k<5;k++)N.fillRect(-260,-140+k*62,520,6)}),E=new vn({map:v,transparent:!0,roughness:.9,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,opacity:.9}),I=new re(new We(5.8,5.8),E);I.rotation.x=-Math.PI/2,I.position.set(B,.04,y),I.receiveShadow=!0,a.add(I)}Yt("A",16.5,-17.8),Yt("B",-16.5,-17.8);{const D=Oo(1024,512,(v,E,I)=>{v.clearRect(0,0,E,I),v.strokeStyle="rgba(92, 190, 255, 0.75)",v.lineWidth=10,v.setLineDash([34,20]),v.strokeRect(22,22,E-44,I-44),v.setLineDash([]),v.fillStyle="rgba(92, 190, 255, 0.72)",v.textAlign="center",v.font="700 84px Bahnschrift, Arial, sans-serif",v.fillText("BUY ZONE",E/2,190),v.font='700 64px "Microsoft YaHei", sans-serif',v.fillText("购买区域",E/2,300),v.font="600 36px Bahnschrift, Arial, sans-serif",v.fillStyle="rgba(92, 190, 255, 0.55)",v.fillText("按 B 打开装备终端",E/2,390)}),B=new vn({map:D,transparent:!0,roughness:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,opacity:.85}),y=new re(new We(10.5,5.25),B);y.rotation.x=-Math.PI/2,y.position.set(0,.038,-20.6),y.receiveShadow=!0,a.add(y)}{const D=[],B=[],y=(k,nt,st,Y,G,et=!1)=>{const gt=li(st,Y,G,5);gt.translate(k,Y/2,nt),(et?B:D).push(gt)};y(-20,-40,14,12,9,!1),y(-34,-39,11,16,10,!0),y(-6,-41,12,11,8,!0),y(9,-40,10,15,9,!1),y(24,-42,12,13,9,!1),y(38,-40,11,18,10,!0),y(-22,40,15,13,9,!0),y(-5,41,13,15,10,!1),y(12,40,12,11,9,!0),y(30,40,14,16,10,!1),y(42,-20,9,13,16,!0),y(42,2,9,10,14,!1),y(42,22,9,15,15,!0),y(-42,-18,9,14,15,!1),y(-42,3,9,11,13,!0),y(-42,23,9,16,14,!1);const v=ji(D,!1),E=ji(B,!1),I=new re(v,t.skyline),N=new re(E,t.skylineWarm);I.castShadow=!1,N.castShadow=!1,I.receiveShadow=!0,N.receiveShadow=!0,a.add(I,N);const O=[{geo:new Jt(1.3,1.8,22,12),mat:t.skylineWarm,pos:[29,11,-44]},{geo:new Jt(2.1,1.7,1,12),mat:t.skyline,pos:[29,20.2,-44]},{geo:new Cs(1.5,5.5,12),mat:t.skylineWarm,pos:[29,25.8,-44]},{geo:new dn(6.2,16,10,0,Math.PI*2,0,Math.PI/2),mat:t.skylineWarm,pos:[-30,17.5,-43]},{geo:new Jt(6.3,6.3,2.5,18),mat:t.skyline,pos:[-30,16.2,-43]},{geo:new Cs(.5,2.2,8),mat:t.skyline,pos:[-30,24.4,-43]}],V=me(O,{cast:!1,receive:!1});a.add(V)}const jt=520,Ot=new Re,Xt=new Float32Array(jt*3),at=new Float32Array(jt);for(let D=0;D<jt;D++)Xt[D*3]=(Math.random()-.5)*64,Xt[D*3+1]=Math.random()*9+.2,Xt[D*3+2]=(Math.random()-.5)*64,at[D]=Math.random()*100;Ot.setAttribute("position",new sn(Xt,3));const mt=Oo(64,64,(D,B,y)=>{const v=D.createRadialGradient(B/2,y/2,0,B/2,y/2,B/2);v.addColorStop(0,"rgba(255,235,205,0.85)"),v.addColorStop(.4,"rgba(255,225,185,0.35)"),v.addColorStop(1,"rgba(255,220,180,0)"),D.fillStyle=v,D.fillRect(0,0,B,y)}),Lt=new th({map:mt,size:.16,transparent:!0,opacity:.55,depthWrite:!1,blending:Zn,color:16766888,sizeAttenuation:!0}),zt=new Bu(Ot,Lt);zt.frustumCulled=!1,s.add(zt);function Nt(D,B,y){const v=Ot.attributes.position.array,E=y.position.x,I=y.position.z;for(let N=0;N<jt;N++){const O=at[N];let V=v[N*3]+(.32+.14*Math.sin(B*.3+O))*D,k=v[N*3+1]+Math.sin(B*.55+O*2.1)*.08*D+.02*D,nt=v[N*3+2]+(.16+.1*Math.cos(B*.23+O))*D;V>E+32&&(V-=64),V<E-32&&(V+=64),nt>I+32&&(nt-=64),nt<I-32&&(nt+=64),k>9.5&&(k=.2),v[N*3]=V,v[N*3+1]=k,v[N*3+2]=nt}Ot.attributes.position.needsUpdate=!0}function te(D,B,y=160,v={}){let E=null;for(let I=0;I<i.length;I++){const N=i[I];if(v.ignoreTag&&N.tag===v.ignoreTag)continue;const O=gg(D,B,N,E?E.t:y);O&&O.t>1e-4&&O.t<(E?E.t:y)&&(E={t:O.t,normal:O.normal,collider:N,tag:N.tag||"prop"})}if(B.y<-1e-6){const I=-D.y/B.y;I>1e-4&&I<(E?E.t:y)&&(E={t:I,normal:new C(0,1,0),collider:null,tag:"ground"})}return E&&(E.point=D.clone().addScaledVector(B,E.t)),E}function ve(D,B){const y=B.x-D.x,v=B.y-D.y,E=B.z-D.z,I=Math.sqrt(y*y+v*v+E*E);if(I<.05)return!0;const N=new C(y/I,v/I,E/I),O=te(D,N,I);return!O||O.t>=I-.15}function z(D,B,y=.34,v=0){let E=0;for(const I of i)I.stepOver&&D>I.minX-y*.5&&D<I.maxX+y*.5&&B>I.minZ-y*.5&&B<I.maxZ+y*.5&&I.maxY>E&&I.maxY<=v+.66&&(E=I.maxY);return E}function pt(D,B){const y=wr(D),v=Tr(B);return r[v][y]}function ft(D,B){if(!r[B][D])return[D,B];for(let y=1;y<=6;y++){let v=null,E=1/0;for(let I=B-y;I<=B+y;I++)for(let N=D-y;N<=D+y;N++){if(I<0||N<0||I>=Ht||N>=Ht||Math.abs(I-B)!==y&&Math.abs(N-D)!==y||r[I][N])continue;const O=(I-B)**2+(N-D)**2;O<E&&(E=O,v=[N,I])}if(v)return v}return[D,B]}function ht(D,B){return D>=0&&B>=0&&D<Ht&&B<Ht&&!r[B][D]}function ut(D,B,y,v,E=0){const I=y-D,N=v-B,O=Math.hypot(I,N),V=Math.max(1,Math.ceil(O/.3));for(let k=0;k<=V;k++){const nt=k/V,st=D+I*nt,Y=B+N*nt;if(pt(st,Y)||E>0&&(pt(st+E,Y)||pt(st-E,Y)||pt(st,Y+E)||pt(st,Y-E)))return!1}return!0}function wt(D,B){let y=wr(D.x),v=Tr(D.z),E=wr(B.x),I=Tr(B.z);[y,v]=ft(y,v),[E,I]=ft(E,I);const N=v*Ht+y,O=I*Ht+E,V=[{key:N,c:y,r:v,g:0,f:0,parent:-1}],k=new Float32Array(Ht*Ht).fill(1/0),nt=new Uint8Array(Ht*Ht),st=new Map;k[N]=0,st.set(N,V[0]);let Y=null;for(;V.length;){let St=0;for(let _t=1;_t<V.length;_t++)V[_t].f<V[St].f&&(St=_t);const F=V.splice(St,1)[0];if(nt[F.key])continue;if(nt[F.key]=1,F.key===O){Y=F;break}const lt=F.c,vt=F.r;for(let _t=-1;_t<=1;_t++)for(let dt=-1;dt<=1;dt++){if(!_t&&!dt)continue;const ot=lt+dt,Pt=vt+_t;if(!ht(ot,Pt)||_t&&dt&&(!ht(lt+dt,vt)||!ht(lt,vt+_t)))continue;const Gt=Pt*Ht+ot;if(nt[Gt])continue;const pe=_t&&dt?1.4142:1,ie=F.g+pe;if(ie<k[Gt]-1e-6){k[Gt]=ie;const rn=Math.abs(ot-E),Ke=Math.abs(Pt-I),Ws=Math.max(rn,Ke)+.4142*Math.min(rn,Ke),Sn={key:Gt,c:ot,r:Pt,g:ie,f:ie+Ws,parent:F.key};st.set(Gt,Sn),V.push(Sn)}}}if(!Y)return null;const G=[];let et=Y;for(;et;)G.push(new C(Wi(et.c),0,Xi(et.r))),et=et.parent>=0?st.get(et.parent):null;G.reverse(),G.length&&(pt(B.x,B.z)||(G[G.length-1].x=B.x,G[G.length-1].z=B.z));const gt=[G[0]];let ct=0;for(;ct<G.length-1;){let St=G.length-1;for(;St>ct+1&&!ut(G[ct].x,G[ct].z,G[St].x,G[St].z,0);)St--;gt.push(G[St]),ct=St}return gt.shift(),gt}function xt(D,B){return B>17.2&&Math.abs(D)<10.2?"T 出生点":B<-17.2&&Math.abs(D)<7?"CT 出生点":D>9.7&&D<23.3&&B<-9.7?"A 包点":D<-9.7&&D>-23.3&&B<-9.7?"B 包点":D>15.7&&D<23.3?"A 大道":D<-15.7&&D>-23.3?"B 隧道":D>3.7&&B>-9.8&&B<-4.5?"A 小道":D<-3.7&&D>-14.3&&B>-9.8&&B<-4.5?"B 小道":Math.abs(D)<3.8?"中路":B>17.2&&D<-9.7?"T 西通道":B>17.2&&D>9.7?"T 东通道":"巷道"}const bt={player:{x:.2,z:-20.9,yaw:Math.PI},ctBots:[{x:-4.2,z:-21.9,yaw:Math.PI},{x:4.3,z:-21.7,yaw:Math.PI},{x:-3,z:-19,yaw:Math.PI},{x:3.4,z:-19.2,yaw:Math.PI}],tBots:[{x:-5.4,z:21.4,yaw:0},{x:-2.6,z:22,yaw:0},{x:.4,z:21.2,yaw:0},{x:1.8,z:22.2,yaw:0},{x:0,z:22.8,yaw:0}],ctHolds:[{x:13.2,z:-21.8,yaw:Math.PI*.92,site:"A"},{x:20.6,z:-21,yaw:Math.PI*1.12,site:"A"},{x:-15.4,z:-21.4,yaw:Math.PI*.5,site:"B"},{x:.7,z:-11.4,yaw:Math.PI,site:"MID"}],tHoldOffsets:{A:[{x:12.6,z:-19.8,yaw:Math.PI*.05},{x:20.4,z:-15.6,yaw:Math.PI*.85},{x:12.4,z:-17,yaw:Math.PI*.1},{x:18.8,z:-20.4,yaw:Math.PI*1},{x:15.6,z:-21.6,yaw:Math.PI*.25}],B:[{x:-12.8,z:-19.8,yaw:-Math.PI*.1},{x:-17,z:-15.9,yaw:-Math.PI*.85},{x:-13.2,z:-16.8,yaw:-Math.PI*.1},{x:-19.4,z:-21.2,yaw:Math.PI},{x:-15.6,z:-21.6,yaw:-Math.PI*.25}]},tRoutes:{A:[[{x:19.5,z:16.4},{x:19.5,z:3.5},{x:19.5,z:-8.2},{x:16.5,z:-18.6}],[{x:0,z:12.5},{x:1.6,z:-6.5},{x:10.5,z:-6.7},{x:13.2,z:-9.2},{x:16.5,z:-18.6}],[{x:0,z:12.5},{x:1.6,z:-6.5},{x:10.5,z:-6.7},{x:13.2,z:-9.2},{x:16.5,z:-18.6}],[{x:19.5,z:16.4},{x:19.5,z:3.5},{x:19.5,z:-8.2},{x:16.5,z:-18.6}],[{x:0,z:12.5},{x:1.6,z:-6.5},{x:10.5,z:-6.7},{x:13.2,z:-9.2},{x:16.5,z:-18.6}]],B:[[{x:-19.5,z:16.4},{x:-19.5,z:3},{x:-19.5,z:-8},{x:-16.5,z:-18.6}],[{x:0,z:12.5},{x:1.6,z:-6.5},{x:-9,z:-7.6},{x:-13.4,z:-9.2},{x:-16.5,z:-18.6}],[{x:0,z:12.5},{x:1.6,z:-6.5},{x:-9,z:-7.6},{x:-13.4,z:-9.2},{x:-16.5,z:-18.6}],[{x:-19.5,z:16.4},{x:-19.5,z:3},{x:-19.5,z:-8},{x:-16.5,z:-18.6}],[{x:-19.5,z:16.4},{x:-19.5,z:3},{x:-19.5,z:-8},{x:-16.5,z:-18.6}]]},buyZone:{minX:-7.2,maxX:7.2,minZ:-25.6,maxZ:-16.6}};return{group:a,cells:e,blocked:r,colliders:i,sites:Ag,spawns:bt,buyZone:bt.buyZone,raycastWorld:te,lineOfSight:ve,getGroundAt:z,findPath:wt,lineWalkable:ut,getZone:xt,isBlockedAt:pt,updateDust:Nt,cellX:Wi,cellZ:Xi}}class Pg{constructor(){this.keys=new Set,this.pressed=new Set,this.released=new Set,this.mouse=new Set,this.mousePressed=new Set,this.mouseReleased=new Set,this.dx=0,this.dy=0,this.locked=!1,this.capture=!1,this.enabled=!0,this._onKeyDown=t=>{const e=t.target;e&&(e.tagName==="INPUT"||e.tagName==="SELECT"||e.tagName==="TEXTAREA")||(this.capture&&["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyB","KeyE","KeyG","KeyR","Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","KeyQ"].includes(t.code)&&t.preventDefault(),this.keys.has(t.code)||this.pressed.add(t.code),this.keys.add(t.code))},this._onKeyUp=t=>{this.keys.delete(t.code),this.released.add(t.code)},this._onMouseMove=t=>{this.locked&&(this.dx+=t.movementX||0,this.dy+=t.movementY||0)},this._onMouseDown=t=>{this.locked&&(this.mouse.has(t.button)||this.mousePressed.add(t.button),this.mouse.add(t.button))},this._onMouseUp=t=>{this.mouse.has(t.button)&&this.mouseReleased.add(t.button),this.mouse.delete(t.button)},this._onBlur=()=>this.reset(),this._onContext=t=>{this.capture&&t.preventDefault()},window.addEventListener("keydown",this._onKeyDown,{passive:!1}),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("mousemove",this._onMouseMove),window.addEventListener("mousedown",this._onMouseDown),window.addEventListener("mouseup",this._onMouseUp),window.addEventListener("blur",this._onBlur),window.addEventListener("contextmenu",this._onContext)}isDown(t){return this.keys.has(t)}wasPressed(t){return this.pressed.has(t)}mouseDown(t){return this.mouse.has(t)}mouseWasPressed(t){return this.mousePressed.has(t)}mouseWasReleased(t){return this.mouseReleased.has(t)}consumeMouse(){const t={dx:this.dx,dy:this.dy};return this.dx=0,this.dy=0,t}endFrame(){this.pressed.clear(),this.released.clear(),this.mousePressed.clear(),this.mouseReleased.clear()}reset(){this.keys.clear(),this.pressed.clear(),this.mouse.clear(),this.mousePressed.clear(),this.dx=0,this.dy=0}}class Dg{constructor(){this.ctx=null,this.master=null,this.dry=null,this.wet=null,this.noise=null,this.volume=.65,this.ambientNodes=null,this.lastStep=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.volume;const n=e.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=22,n.ratio.value=5,n.attack.value=.003,n.release.value=.22,this.master.connect(n),n.connect(e.destination);const i=e.createConvolver();i.buffer=this._makeImpulse(1.6,2.6),this.wet=e.createGain(),this.wet.gain.value=.32,this.wet.connect(i),i.connect(this.master),this.dry=e.createGain(),this.dry.gain.value=1,this.dry.connect(this.master);const r=e.sampleRate*2,o=e.createBuffer(1,r,e.sampleRate),a=o.getChannelData(0);for(let l=0;l<r;l++)a[l]=Math.random()*2-1;this.noise=o,this._startAmbient()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}_makeImpulse(t,e){const n=this.ctx,i=n.sampleRate,r=Math.floor(i*t),o=n.createBuffer(2,r,i);for(let a=0;a<2;a++){const l=o.getChannelData(a);for(let c=0;c<r;c++){const h=c/r,u=Math.pow(1-h,e);l[c]=(Math.random()*2-1)*u*(.55+.45*Math.sin(h*40+a))}}return o}_now(){return this.ctx?this.ctx.currentTime:0}_panNode(t){const e=this.ctx;if(e.createStereoPanner){const n=e.createStereoPanner();return n.pan.value=Math.max(-1,Math.min(1,t||0)),n}return e.createGain()}_noiseBurst({dur:t=.2,gain:e=.5,type:n="lowpass",freq:i=2e3,freqEnd:r=400,q:o=.8,attack:a=.002,when:l=0,pan:c=0,wet:h=.35,rate:u=1}){if(!this.ctx)return;const d=this.ctx,f=this._now()+l,g=d.createBufferSource();g.buffer=this.noise,g.playbackRate.value=u;const x=d.createBiquadFilter();x.type=n,x.frequency.setValueAtTime(i,f),r&&r!==i&&x.frequency.exponentialRampToValueAtTime(Math.max(30,r),f+t),x.Q.value=o;const m=d.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.linearRampToValueAtTime(e,f+a),m.gain.exponentialRampToValueAtTime(1e-4,f+t);const p=this._panNode(c);if(g.connect(x),x.connect(m),m.connect(p),p.connect(this.dry),h>0){const w=d.createGain();w.gain.value=h,p.connect(w),w.connect(this.wet)}g.start(f,Math.random()*.8,t+.05),g.stop(f+t+.08)}_tone({freq:t=200,freqEnd:e=60,dur:n=.2,gain:i=.4,type:r="sine",when:o=0,pan:a=0,wet:l=.15,attack:c=.002}){if(!this.ctx)return;const h=this.ctx,u=this._now()+o,d=h.createOscillator();d.type=r,d.frequency.setValueAtTime(t,u),e&&e!==t&&d.frequency.exponentialRampToValueAtTime(Math.max(20,e),u+n);const f=h.createGain();f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(i,u+c),f.gain.exponentialRampToValueAtTime(1e-4,u+n);const g=this._panNode(a);if(d.connect(f),f.connect(g),g.connect(this.dry),l>0){const x=h.createGain();x.gain.value=l,g.connect(x),x.connect(this.wet)}d.start(u),d.stop(u+n+.05)}_click({when:t=0,freq:e=2200,gain:n=.12,dur:i=.035,pan:r=0,type:o="bandpass",q:a=3,wet:l=.1}){this._noiseBurst({dur:i,gain:n,type:o,freq:e,freqEnd:e*.7,q:a,when:t,pan:r,wet:l,attack:.001})}shoot(t="ak",e={}){if(!this.ctx)return;const n=e.volume??1,i=e.pan??0,r=e.distance??0,o=1/(1+r*.07),a=n*o,l=this.PROFILES[t]||this.PROFILES.ak;this._noiseBurst({dur:l.dur,gain:l.gain*a,type:"lowpass",freq:l.lp,freqEnd:l.lpEnd,q:.7,attack:.0015,pan:i,wet:l.wet,rate:l.rate}),this._noiseBurst({dur:l.crackDur,gain:l.crackGain*a,type:"bandpass",freq:l.crack,freqEnd:l.crack*.45,q:1.1,attack:8e-4,pan:i,wet:.2}),this._tone({freq:l.thump,freqEnd:l.thumpEnd,dur:l.thumpDur,gain:l.thumpGain*a,type:"sine",pan:i,wet:.2,attack:.002}),this._tone({freq:l.thump*2.1,freqEnd:l.thumpEnd*1.6,dur:l.thumpDur*.6,gain:l.thumpGain*.35*a,type:"triangle",pan:i,wet:.1}),r>12&&this._noiseBurst({dur:.5,gain:.12*a,type:"lowpass",freq:500,freqEnd:180,q:.5,when:.04,pan:i,wet:.6})}get PROFILES(){return{pistol:{dur:.2,gain:.62,lp:3600,lpEnd:700,crackDur:.055,crackGain:.4,crack:2300,thump:165,thumpEnd:62,thumpDur:.13,thumpGain:.5,wet:.32,rate:1.15},smg:{dur:.14,gain:.5,lp:4200,lpEnd:900,crackDur:.045,crackGain:.34,crack:2600,thump:170,thumpEnd:75,thumpDur:.1,thumpGain:.38,wet:.26,rate:1.2},ak:{dur:.34,gain:.88,lp:3800,lpEnd:480,crackDur:.08,crackGain:.52,crack:1700,thump:120,thumpEnd:42,thumpDur:.22,thumpGain:.72,wet:.42,rate:.9},m4:{dur:.25,gain:.7,lp:5200,lpEnd:720,crackDur:.06,crackGain:.46,crack:2300,thump:150,thumpEnd:58,thumpDur:.16,thumpGain:.5,wet:.34,rate:1.05},awp:{dur:.68,gain:1,lp:3e3,lpEnd:240,crackDur:.11,crackGain:.65,crack:1500,thump:92,thumpEnd:30,thumpDur:.38,thumpGain:.9,wet:.65,rate:.8},botAk:{dur:.3,gain:.72,lp:3e3,lpEnd:420,crackDur:.07,crackGain:.4,crack:1500,thump:118,thumpEnd:44,thumpDur:.2,thumpGain:.55,wet:.5,rate:.9},botM4:{dur:.24,gain:.62,lp:4200,lpEnd:620,crackDur:.055,crackGain:.38,crack:2e3,thump:145,thumpEnd:58,thumpDur:.15,thumpGain:.42,wet:.42,rate:1.05}}}dryFire(){this._click({freq:3200,gain:.16,dur:.03,wet:.05}),this._tone({freq:180,freqEnd:90,dur:.05,gain:.08,type:"square",wet:0})}reload(t=0){this.ctx&&(t===0?(this._click({freq:900,gain:.2,dur:.05,type:"bandpass",q:2}),this._tone({freq:240,freqEnd:120,dur:.07,gain:.12,type:"triangle",wet:.05})):t===1?(this._click({freq:1500,gain:.24,dur:.045,q:2}),this._click({freq:700,gain:.16,dur:.06,when:.09,q:1.5})):t===2?(this._click({freq:2100,gain:.26,dur:.04,q:2.5}),this._click({freq:1100,gain:.18,dur:.05,when:.08,q:2})):t===3&&(this._click({freq:1700,gain:.3,dur:.05,q:2}),this._tone({freq:320,freqEnd:160,dur:.06,gain:.1,type:"square",wet:.04})))}weaponSwitch(){this._click({freq:1200,gain:.16,dur:.05,q:1.5}),this._click({freq:2400,gain:.12,dur:.04,when:.11,q:2})}footstep(t="stone",e=1){if(!this.ctx)return;const n=this._now();if(n-this.lastStep<.08)return;this.lastStep=n;const i=t==="sand"?480:t==="metal"?900:760;this._noiseBurst({dur:.11,gain:.16*e,type:"lowpass",freq:i,freqEnd:i*.35,q:.8,wet:.08,rate:.8+Math.random()*.25}),this._noiseBurst({dur:.035,gain:.07*e,type:"bandpass",freq:1900+Math.random()*500,freqEnd:900,q:1.5,wet:.05}),this._tone({freq:95,freqEnd:55,dur:.08,gain:.12*e,type:"sine",wet:.04})}land(){this._noiseBurst({dur:.16,gain:.24,type:"lowpass",freq:520,freqEnd:160,q:.7,wet:.1}),this._tone({freq:90,freqEnd:45,dur:.14,gain:.25,type:"sine",wet:.06})}hitmarker(t=!1,e=!1){this.ctx&&(t?(this._tone({freq:2300,freqEnd:1800,dur:.07,gain:.22,type:"triangle",wet:.05}),this._tone({freq:3400,freqEnd:2900,dur:.05,gain:.13,type:"sine",wet:.05,when:.02})):this._tone({freq:1400,freqEnd:1050,dur:.055,gain:.17,type:"triangle",wet:.04}),e&&(this._tone({freq:660,freqEnd:880,dur:.12,gain:.2,type:"triangle",wet:.1,when:.05}),this._tone({freq:990,freqEnd:1320,dur:.16,gain:.18,type:"sine",wet:.15,when:.12})))}hitBody(){this._tone({freq:130,freqEnd:55,dur:.14,gain:.38,type:"sine",wet:.08}),this._noiseBurst({dur:.09,gain:.22,type:"lowpass",freq:650,freqEnd:200,q:.8,wet:.1})}impact(t="stone",e=0,n=1){if(!this.ctx)return;const i=t==="metal",r=t==="wood";this._noiseBurst({dur:i?.12:.09,gain:.2*n,type:"bandpass",freq:i?3400:r?950:1600,freqEnd:i?1900:500,q:i?4.5:1.3,pan:e,wet:.18}),i&&this._tone({freq:1900+Math.random()*900,freqEnd:1200,dur:.16,gain:.12*n,type:"triangle",pan:e,wet:.2}),i||this._noiseBurst({dur:.16,gain:.08*n,type:"lowpass",freq:420,freqEnd:160,q:.6,pan:e,wet:.1})}flesh(t=0,e=1){this._noiseBurst({dur:.08,gain:.25*e,type:"lowpass",freq:700,freqEnd:180,q:.9,pan:t,wet:.06})}pin(){this._click({freq:3600,gain:.2,dur:.03,q:4}),this._tone({freq:1200,freqEnd:1900,dur:.1,gain:.08,type:"triangle",wet:.08})}bounce(){this._click({freq:1100,gain:.16,dur:.05,q:1.8}),this._tone({freq:220,freqEnd:120,dur:.06,gain:.1,type:"sine",wet:.06})}explosion(t=0,e=0){if(!this.ctx)return;const n=1/(1+e*.035);this._noiseBurst({dur:1.3,gain:.95*n,type:"lowpass",freq:1500,freqEnd:70,q:.6,attack:.004,pan:t,wet:.8,rate:.7}),this._noiseBurst({dur:.25,gain:.55*n,type:"bandpass",freq:900,freqEnd:250,q:.8,pan:t,wet:.4}),this._tone({freq:75,freqEnd:26,dur:.75,gain:1*n,type:"sine",pan:t,wet:.3,attack:.004}),this._tone({freq:150,freqEnd:40,dur:.35,gain:.5*n,type:"triangle",pan:t,wet:.2}),this._noiseBurst({dur:1.8,gain:.2*n,type:"lowpass",freq:300,freqEnd:100,q:.5,when:.12,pan:t,wet:.9})}bombBeep(t=!1){if(!this.ctx)return;const e=t?2650:2100;this._tone({freq:e,dur:.075,gain:.2,type:"square",wet:.08,attack:.001}),this._tone({freq:e*1.5,dur:.04,gain:.06,type:"sine",wet:.05,when:.005})}bombPlanted(){this.ctx&&(this._tone({freq:520,dur:.12,gain:.22,type:"square",wet:.15}),this._tone({freq:660,dur:.12,gain:.22,type:"square",wet:.15,when:.14}),this._tone({freq:880,dur:.2,gain:.2,type:"square",wet:.2,when:.28}),this.bombBeep())}defuseTick(){this._click({freq:1400,gain:.08,dur:.03,q:2,wet:.05})}defused(){this.ctx&&(this._tone({freq:880,dur:.1,gain:.22,type:"triangle",wet:.15}),this._tone({freq:1320,dur:.22,gain:.2,type:"triangle",wet:.2,when:.11}))}radio(){this._noiseBurst({dur:.12,gain:.12,type:"bandpass",freq:1800,freqEnd:1500,q:2,wet:.05}),this._tone({freq:900,dur:.06,gain:.07,type:"square",wet:.05,when:.04})}roundStart(){this.ctx&&(this._tone({freq:440,dur:.14,gain:.18,type:"triangle",wet:.2}),this._tone({freq:660,dur:.22,gain:.18,type:"triangle",wet:.25,when:.14}),this._noiseBurst({dur:.3,gain:.08,type:"bandpass",freq:1200,freqEnd:2400,q:1,wet:.2}))}roundEnd(t=!0){if(!this.ctx)return;(t?[523,659,784,1046]:[392,330,262,196]).forEach((n,i)=>{this._tone({freq:n,dur:.42,gain:.2,type:"triangle",wet:.35,when:i*.16}),this._tone({freq:n/2,dur:.42,gain:.11,type:"sine",wet:.25,when:i*.16})})}matchEnd(t=!0){if(!this.ctx)return;(t?[392,523,659,784,1046,1318]:[392,349,311,262,233,196]).forEach((n,i)=>{this._tone({freq:n,dur:.55,gain:.22,type:"triangle",wet:.4,when:i*.2}),this._tone({freq:n*1.5,dur:.5,gain:.08,type:"sine",wet:.4,when:i*.2+.02})})}buy(){this._click({freq:1800,gain:.16,dur:.04,q:3}),this._tone({freq:880,freqEnd:1320,dur:.1,gain:.12,type:"triangle",wet:.1,when:.05})}uiClick(){this._click({freq:1500,gain:.14,dur:.035,q:2.5,wet:.05})}uiHover(){this._click({freq:2400,gain:.035,dur:.02,q:2,wet:0})}denied(){this._tone({freq:220,freqEnd:150,dur:.14,gain:.16,type:"square",wet:.04})}_startAmbient(){if(!this.ctx||this.ambientNodes)return;const t=this.ctx,e=t.createBufferSource();e.buffer=this.noise,e.loop=!0;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.Q.value=.4;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=180,i.Q.value=.7;const r=t.createGain();r.gain.value=.05;const o=t.createOscillator();o.frequency.value=.09;const a=t.createGain();a.gain.value=.028,o.connect(a),a.connect(r.gain),e.connect(n),n.connect(i),i.connect(r),r.connect(this.master),e.start(),o.start();const l=t.createOscillator();l.type="sine",l.frequency.value=48;const c=t.createGain();c.gain.value=.035,l.connect(c),c.connect(this.master),l.start(),this.ambientNodes={src:e,lfo:o,osc:l,g:r,og:c}}setAmbientLevel(t){!this.ambientNodes||!this.ctx||(this.ambientNodes.g.gain.setTargetAtTime(.05*t,this.ctx.currentTime,.5),this.ambientNodes.og.gain.setTargetAtTime(.035*t,this.ctx.currentTime,.5))}}function Ss(s,t,e){const n=document.createElement("canvas");n.width=s,n.height=t;const i=n.getContext("2d");e(i,s,t);const r=new ti(n);return r.colorSpace=De,r}function Lg(){const s=Ss(64,64,(r,o,a)=>{const l=r.createRadialGradient(o/2,a/2,0,o/2,a/2,o/2);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.35,"rgba(255,255,255,0.55)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,o,a)}),t=Ss(128,128,(r,o,a)=>{r.clearRect(0,0,o,a);for(let c=0;c<26;c++){const h=o/2+(Math.random()-.5)*o*.5,u=a/2+(Math.random()-.5)*a*.5,d=12+Math.random()*28,f=r.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,"rgba(255,255,255,0.22)"),f.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=f,r.beginPath(),r.arc(h,u,d,0,Math.PI*2),r.fill()}const l=r.createRadialGradient(o/2,a/2,0,o/2,a/2,o*.32);l.addColorStop(0,"rgba(255,255,255,0.5)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,o,a)}),e=Ss(96,96,(r,o,a)=>{r.clearRect(0,0,o,a);for(let l=0;l<16;l++){const c=o/2+(Math.random()-.5)*o*.55,h=a/2+(Math.random()-.5)*a*.55,u=6+Math.random()*20,d=r.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,"rgba(150,12,10,0.85)"),d.addColorStop(.6,"rgba(90,6,6,0.45)"),d.addColorStop(1,"rgba(60,0,0,0)"),r.fillStyle=d,r.beginPath(),r.arc(c,h,u,0,Math.PI*2),r.fill()}}),n=Ss(128,128,(r,o,a)=>{r.clearRect(0,0,o,a),r.translate(o/2,a/2);const l=7;for(let h=0;h<l;h++){r.save(),r.rotate(h/l*Math.PI*2+h%2*.22);const u=h%2===0?60:34,d=r.createLinearGradient(0,0,0,-u);d.addColorStop(0,"rgba(255,245,210,1)"),d.addColorStop(.5,"rgba(255,190,80,0.85)"),d.addColorStop(1,"rgba(255,120,20,0)"),r.fillStyle=d,r.beginPath(),r.moveTo(-7,0),r.lineTo(0,-u),r.lineTo(7,0),r.closePath(),r.fill(),r.restore()}const c=r.createRadialGradient(0,0,0,0,0,34);c.addColorStop(0,"rgba(255,255,245,1)"),c.addColorStop(.35,"rgba(255,220,140,0.95)"),c.addColorStop(1,"rgba(255,140,30,0)"),r.fillStyle=c,r.beginPath(),r.arc(0,0,34,0,Math.PI*2),r.fill()}),i=Ss(64,64,(r,o,a)=>{r.clearRect(0,0,o,a),r.translate(o/2,a/2),r.strokeStyle="rgba(18,15,12,0.85)";for(let c=0;c<7;c++){const h=Math.random()*Math.PI*2,u=12+Math.random()*16;r.lineWidth=1+Math.random()*1.4,r.beginPath(),r.moveTo(Math.cos(h)*5,Math.sin(h)*5),r.lineTo(Math.cos(h+.15)*u*.6,Math.sin(h+.15)*u*.6),r.lineTo(Math.cos(h)*u,Math.sin(h)*u),r.stroke()}const l=r.createRadialGradient(0,0,0,0,0,13);l.addColorStop(0,"rgba(6,5,4,1)"),l.addColorStop(.55,"rgba(22,18,14,0.95)"),l.addColorStop(.8,"rgba(60,50,40,0.5)"),l.addColorStop(1,"rgba(60,50,40,0)"),r.fillStyle=l,r.beginPath(),r.arc(0,0,14,0,Math.PI*2),r.fill()});return{soft:s,dust:t,blood:e,flash:n,hole:i}}class Ig{constructor(t,e,n){this.scene=t,this.camera=e,this.audio=n,this.tex=Lg(),this.quality="high",this.onShake=null,this.time=0,this.sprites=[];for(let l=0;l<84;l++){const c=new Wr({map:this.tex.soft,transparent:!0,depthWrite:!1,opacity:0,blending:Zn}),h=new Ya(c);h.visible=!1,h.frustumCulled=!1,t.add(h),this.sprites.push({sp:h,active:!1,life:0,maxLife:1,vel:new C,size0:1,size1:1,opacity:1,gravity:0,drag:0,rotSpeed:0})}this.spriteCursor=0,this.tracers=[];const i=new Jt(.012,.012,1,5,1,!0);for(let l=0;l<28;l++){const c=new un({color:16765562,transparent:!0,opacity:0,blending:Zn,depthWrite:!1,fog:!1}),h=new re(i,c);h.visible=!1,h.frustumCulled=!1,t.add(h),this.tracers.push({mesh:h,active:!1,life:0,maxLife:.07})}this.tracerCursor=0,this.decals=[];const r=new We(.16,.16);for(let l=0;l<72;l++){const c=new un({map:this.tex.hole,transparent:!0,depthWrite:!1,opacity:.95,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,fog:!0}),h=new re(r,c);h.visible=!1,t.add(h),this.decals.push(h)}this.decalCursor=0,this.shells=[];const o=new Jt(.011,.012,.048,7),a=new vn({color:13211967,metalness:1,roughness:.3,envMapIntensity:1.2});for(let l=0;l<20;l++){const c=new re(o,a);c.visible=!1,t.add(c),this.shells.push({mesh:c,active:!1,life:0,vel:new C,angVel:new C,bounced:!1})}this.shellCursor=0,this.lights=[];for(let l=0;l<4;l++){const c=new il(16756832,0,12,2);c.visible=!1,t.add(c),this.lights.push({light:c,life:0,maxLife:.06,intensity:0})}this.lightCursor=0}setQuality(t){this.quality=t,this.lowFx=t==="low"}_spawnLight(t,e,n,i,r){const o=this.lights[this.lightCursor++%this.lights.length];o.light.position.copy(t),o.light.color.setHex(e),o.light.intensity=n,o.light.distance=i,o.light.visible=!0,o.life=r,o.maxLife=r,o.intensity=n}spawnSprite(t){const e=this.sprites[this.spriteCursor++%this.sprites.length];e.active=!0,e.life=0,e.maxLife=t.life??.5,e.vel.copy(t.vel||new C),e.size0=t.size0??.3,e.size1=t.size1??t.size0??.3,e.opacity=t.opacity??.8,e.gravity=t.gravity??0,e.drag=t.drag??0,e.rotSpeed=t.rotSpeed??Wt(-1.5,1.5);const n=e.sp;return n.position.copy(t.pos),n.scale.setScalar(e.size0),n.material.map=t.tex||this.tex.soft,n.material.color.setHex(t.color??16777215),n.material.blending=t.additive===!1?yi:Zn,n.material.rotation=Math.random()*Math.PI*2,n.material.opacity=e.opacity,n.visible=!0,e}impact(t,e,n="stone",i={}){const r=i.pan??0,o=i.volume??1;this.audio&&this.audio.impact(n,r,o);const a=n==="metal",l=this.lowFx?2:a?5:4,c=n==="wood"?11569754:n==="metal"?16767392:n==="sand"?14269842:13483944;this.spawnSprite({pos:t.clone().addScaledVector(e,.06),vel:e.clone().multiplyScalar(Wt(.5,1.4)).add(new C(Wt(-.3,.3),.5,Wt(-.3,.3))),size0:.16,size1:a?.35:.7,life:Wt(.45,.8),color:c,tex:this.tex.dust,opacity:a?.3:.7,additive:a,drag:2.2});for(let h=0;h<l;h++){const u=e.clone().multiplyScalar(Wt(.8,2.4));u.x+=Wt(-1,1),u.y+=Wt(-.2,1.4),u.z+=Wt(-1,1),this.spawnSprite({pos:t.clone().addScaledVector(e,.03),vel:u,size0:a?.06:.07,size1:.015,life:Wt(.18,.4),color:a?16761962:c,tex:this.tex.soft,opacity:a?1:.85,additive:a,gravity:5.5,drag:1.2})}this.lowFx||this.spawnSprite({pos:t.clone().addScaledVector(e,.12),vel:e.clone().multiplyScalar(.55).add(new C(0,.7,0)),size0:.2,size1:1,life:1.1,color:12035469,tex:this.tex.dust,opacity:.32,additive:!1,drag:1.4}),this.decal(t,e)}decal(t,e){const n=this.decals[this.decalCursor++%this.decals.length];n.position.copy(t).addScaledVector(e,.012),n.quaternion.setFromUnitVectors(new C(0,0,1),e),n.rotateZ(Math.random()*Math.PI*2);const i=Wt(.75,1.25);n.scale.set(i,i,1),n.visible=!0}tracer(t,e,n=16765562){if(this.lowFx)return;const i=this.tracers[this.tracerCursor++%this.tracers.length],r=new C().subVectors(e,t),o=r.length();if(o<.2)return;const a=new C().addVectors(t,e).multiplyScalar(.5);i.mesh.position.copy(a),i.mesh.quaternion.setFromUnitVectors(new C(0,1,0),r.normalize()),i.mesh.scale.set(1,o,1),i.mesh.material.color.setHex(n),i.mesh.material.opacity=.9,i.mesh.visible=!0,i.active=!0,i.life=0,i.maxLife=.065}muzzleLight(t,e=16757865,n=26){this._spawnLight(t,e,n,9,.06)}muzzleFlash(t,e,n={}){const i=n.scale??.7,r=n.color??16765578,o=t.clone().addScaledVector(e,.15);this.spawnSprite({pos:o,vel:e.clone().multiplyScalar(1.5),size0:i*.7,size1:i*1.15,life:.055,color:r,tex:this.tex.flash,opacity:1,additive:!0,rotSpeed:4}),this.spawnSprite({pos:o,vel:new C(0,.4,0),size0:i*.35,size1:i*.8,life:.35,color:1322e4,tex:this.tex.dust,opacity:.35,additive:!1,drag:2.5}),this.lowFx||this._spawnLight(t,16756832,18,8,.06)}blood(t,e){if(this.lowFx)return;const n=t.clone();this.spawnSprite({pos:n,vel:e.clone().multiplyScalar(.6),size0:.25,size1:.65,life:.28,color:11542552,tex:this.tex.blood,opacity:.9,additive:!1,drag:1.5});for(let i=0;i<4;i++){const r=e.clone().multiplyScalar(Wt(.8,2.6));r.x+=Wt(-1.2,1.2),r.y+=Wt(-.2,1.2),r.z+=Wt(-1.2,1.2),this.spawnSprite({pos:n,vel:r,size0:.075,size1:.02,life:Wt(.25,.45),color:10229778,tex:this.tex.soft,opacity:.95,additive:!1,gravity:7,drag:.8})}}dustBurst(t,e=4,n=14073239,i=1){const r=this.lowFx?Math.min(2,e):e;for(let o=0;o<r;o++)this.spawnSprite({pos:t.clone().add(new C(Wt(-.25,.25),Wt(0,.2),Wt(-.25,.25))),vel:new C(Wt(-.6,.6),Wt(.3,.9),Wt(-.6,.6)),size0:.25*i,size1:1*i,life:Wt(.5,.9),color:n,tex:this.tex.dust,opacity:.4,additive:!1,drag:2})}shell(t,e){const n=this.shells[this.shellCursor++%this.shells.length];n.mesh.position.copy(t),n.vel.copy(e),n.angVel.set(Wt(-14,14),Wt(-10,10),Wt(-14,14)),n.mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),n.mesh.visible=!0,n.active=!0,n.life=0,n.bounced=!1}explosion(t,e=9){this.audio&&this.audio.explosion(),this.onShake&&this.onShake(1),this.spawnSprite({pos:t.clone().add(new C(0,.5,0)),size0:1,size1:e*1.9,life:.22,color:16765066,tex:this.tex.flash,opacity:1,additive:!0,rotSpeed:1}),this.spawnSprite({pos:t.clone().add(new C(0,.6,0)),size0:1.4,size1:e*1.5,life:.4,color:16751690,tex:this.tex.soft,opacity:.9,additive:!0}),this._spawnLight(t.clone().add(new C(0,1.2,0)),16752720,900,e*4,.35);const n=this.lowFx?8:22;for(let r=0;r<n;r++){const o=Math.random()*Math.PI*2,a=Wt(1.5,7.5);this.spawnSprite({pos:t.clone().add(new C(Math.cos(o)*.4,Wt(.1,.6),Math.sin(o)*.4)),vel:new C(Math.cos(o)*a,Wt(1.5,6.5),Math.sin(o)*a),size0:Wt(.1,.3),size1:.03,life:Wt(.35,.9),color:16756821,tex:this.tex.soft,opacity:1,additive:!0,gravity:8,drag:.7})}const i=this.lowFx?4:12;for(let r=0;r<i;r++){const o=Math.random()*Math.PI*2,a=Wt(.3,2.4);this.spawnSprite({pos:t.clone().add(new C(Math.cos(o)*a,Wt(.3,1.6),Math.sin(o)*a)),vel:new C(Math.cos(o)*1.2,Wt(.8,2.2),Math.sin(o)*1.2),size0:1.2,size1:Wt(3.5,6.5),life:Wt(1.4,2.6),color:6050891,tex:this.tex.dust,opacity:.65,additive:!1,drag:1})}this.decal(t.clone().setY(.025),new C(0,1,0))}update(t){this.time+=t;for(const e of this.sprites){if(!e.active)continue;e.life+=t;const n=e.life/e.maxLife;if(n>=1){e.active=!1,e.sp.visible=!1;continue}e.drag>0&&e.vel.multiplyScalar(Math.exp(-e.drag*t)),e.vel.y-=e.gravity*t,e.sp.position.addScaledVector(e.vel,t),e.sp.position.y<.02&&(e.sp.position.y=.02,e.vel.y=Math.abs(e.vel.y)*.25,e.vel.x*=.6,e.vel.z*=.6);const i=e.size0+(e.size1-e.size0)*Math.sqrt(n);e.sp.scale.setScalar(i);const r=n<.15?n/.15:1-(n-.15)/.85;e.sp.material.opacity=e.opacity*Math.max(0,r),e.sp.material.rotation+=e.rotSpeed*t}for(const e of this.tracers)if(e.active){if(e.life+=t,e.life>=e.maxLife){e.active=!1,e.mesh.visible=!1;continue}e.mesh.material.opacity=.9*(1-e.life/e.maxLife)}for(const e of this.shells)if(e.active){if(e.life+=t,e.life>3.2){e.active=!1,e.mesh.visible=!1;continue}e.vel.y-=12*t,e.mesh.position.addScaledVector(e.vel,t),e.mesh.rotation.x+=e.angVel.x*t,e.mesh.rotation.y+=e.angVel.y*t,e.mesh.rotation.z+=e.angVel.z*t,e.mesh.position.y<.025&&(e.mesh.position.y=.025,e.bounced?(e.vel.y=0,e.vel.x*=.8,e.vel.z*=.8,e.angVel.set(0,0,0)):(e.bounced=!0,e.vel.y=Math.abs(e.vel.y)*.32,e.vel.x*=.5,e.vel.z*=.5,e.angVel.multiplyScalar(.4),this.audio&&Math.random()<.6&&this.audio.impact("metal",0,.12)))}for(const e of this.lights)e.life<=0||(e.life-=t,e.life<=0?(e.light.visible=!1,e.light.intensity=0):e.light.intensity=e.intensity*be(e.life/e.maxLife,0,1))}reset(){for(const t of this.sprites)t.active=!1,t.sp.visible=!1;for(const t of this.tracers)t.active=!1,t.mesh.visible=!1;for(const t of this.decals)t.visible=!1;for(const t of this.shells)t.active=!1,t.mesh.visible=!1}}const Ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class bi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ug=new sl(-1,1,1,-1,0,1);class Ng extends Re{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}}const Fg=new Ng;class Yr{constructor(t){this._mesh=new re(Fg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ug)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class yh extends bi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=jn.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Yr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sc extends bi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Og extends bi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class zg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yh(Ur),this.copyPass.material.blending=zn,this.clock=new Cd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sc!==void 0&&(o instanceof Sc?n=!0:o instanceof Og&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Bg extends bi{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Kt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const kg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Kt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class cs extends bi{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new Kt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(r,o,{type:Mn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new nn(r,o,{type:Mn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new nn(r,o,{type:Mn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=kg;this.highPassUniforms=jn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new it(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=jn.clone(Ur.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader,blending:Zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Kt,this._oldClearAlpha=1,this._basic=new un,this._fsQuad=new Yr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new it(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}cs.BlurDirectionX=new it(1,0);cs.BlurDirectionY=new it(0,1);const Er={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Hg extends bi{constructor(){super(),this.uniforms=jn.clone(Er.uniforms),this.material=new vd({name:Er.name,uniforms:this.uniforms,vertexShader:Er.vertexShader,fragmentShader:Er.fragmentShader}),this._fsQuad=new Yr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ac?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Cc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===za?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ar={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new it(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Cr={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new it(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},zo={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new it(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};class Gg extends bi{constructor(){super(),this._edgesRT=new nn(1,1,{depthBuffer:!1,type:Mn}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new nn(1,1,{depthBuffer:!1,type:Mn}),this._weightsRT.texture.name="SMAAPass.weights";const t=this,e=new Image;e.src=this._getAreaTexture(),e.onload=function(){t._areaTexture.needsUpdate=!0},this._areaTexture=new Oe,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=e,this._areaTexture.minFilter=yn,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const n=new Image;n.src=this._getSearchTexture(),n.onload=function(){t._searchTexture.needsUpdate=!0},this._searchTexture=new Oe,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=en,this._searchTexture.minFilter=en,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=jn.clone(Ar.uniforms),this._materialEdges=new Le({defines:Object.assign({},Ar.defines),uniforms:this._uniformsEdges,vertexShader:Ar.vertexShader,fragmentShader:Ar.fragmentShader}),this._uniformsWeights=jn.clone(Cr.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Le({defines:Object.assign({},Cr.defines),uniforms:this._uniformsWeights,vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader}),this._uniformsBlend=jn.clone(zo.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Le({uniforms:this._uniformsBlend,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader}),this._fsQuad=new Yr(null)}render(t,e,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,t.setRenderTarget(this._edgesRT),this.clear&&t.clear(),this._fsQuad.render(t),this._fsQuad.material=this._materialWeights,t.setRenderTarget(this._weightsRT),this.clear&&t.clear(),this._fsQuad.render(t),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this._fsQuad.render(t))}setSize(t,e){this._edgesRT.setSize(t,e),this._weightsRT.setSize(t,e),this._materialEdges.uniforms.resolution.value.set(1/t,1/e),this._materialWeights.uniforms.resolution.value.set(1/t,1/e),this._materialBlend.uniforms.resolution.value.set(1/t,1/e)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const Vg={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.026},uVignette:{value:.42},uAberration:{value:.45},uDamage:{value:0},uSat:{value:1.04},uContrast:{value:1.045},uSharpen:{value:.3},uResolution:{value:new it(1920,1080)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uGrain;
    uniform float uVignette;
    uniform float uAberration;
    uniform float uDamage;
    uniform float uSat;
    uniform float uContrast;
    uniform float uSharpen;
    uniform vec2 uResolution;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);
      vec2 texel = 1.0 / max(uResolution, vec2(1.0));
      // subtle photographic local clarity (unsharp mask, 4 taps) before aberration
      vec3 base = texture2D(tDiffuse, uv).rgb;
      vec3 blur = (
        texture2D(tDiffuse, uv + vec2(texel.x, 0.0)).rgb +
        texture2D(tDiffuse, uv - vec2(texel.x, 0.0)).rgb +
        texture2D(tDiffuse, uv + vec2(0.0, texel.y)).rgb +
        texture2D(tDiffuse, uv - vec2(0.0, texel.y)).rgb
      ) * 0.25;
      base += (base - blur) * uSharpen;
      // subtle lens chromatic aberration, stronger toward the edges
      vec2 off = c * r2 * uAberration * 0.012;
      vec3 col;
      col.r = base.r + (texture2D(tDiffuse, uv + off).r - texture2D(tDiffuse, uv).r);
      col.g = base.g;
      col.b = base.b + (texture2D(tDiffuse, uv - off).b - texture2D(tDiffuse, uv).b);

      // restrained photographic grade: faint cool shadows, warm highlights
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(lum), col, uSat);
      col = (col - 0.5) * uContrast + 0.5;
      col += vec3(0.005, 0.010, 0.017) * (1.0 - smoothstep(0.0, 0.5, lum));
      col += vec3(0.018, 0.008, -0.010) * smoothstep(0.5, 1.0, lum);

      // vignette
      float vig = smoothstep(0.95, 0.28, length(c * vec2(1.02, 1.0)));
      col *= mix(1.0, vig, uVignette);

      // film grain
      float g = hash(uv * uResolution + fract(uTime) * 137.13) - 0.5;
      col += g * uGrain * (0.65 + 0.5 * (1.0 - lum));

      // damage vignette
      float edge = smoothstep(0.22, 0.72, length(c));
      col = mix(col, vec3(0.55, 0.02, 0.015), clamp(uDamage, 0.0, 1.0) * edge * 0.85);
      // slight desaturation while hurt
      float dl = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, vec3(dl), clamp(uDamage, 0.0, 1.0) * 0.25);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},Bo={low:{composer:!1,bloom:!1,smaa:!1,bloomStrength:0,grain:.02,sharpen:0},medium:{composer:!0,bloom:!0,smaa:!1,bloomStrength:.16,grain:.024,sharpen:.18},high:{composer:!0,bloom:!0,smaa:!0,bloomStrength:.2,grain:.026,sharpen:.3},ultra:{composer:!0,bloom:!0,smaa:!0,bloomStrength:.24,grain:.03,sharpen:.36}};class Wg{constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n,this.quality="high",this.enabled=!0,this.composer=new zg(t),this.renderPass=new Bg(e,n),this.composer.addPass(this.renderPass),this.bloomPass=new cs(new it(960,540),.26,.55,.86),this.composer.addPass(this.bloomPass),this.outputPass=new Hg,this.composer.addPass(this.outputPass),this.gradePass=new yh(Vg),this.composer.addPass(this.gradePass),this.smaaPass=new Gg(960,540),this.composer.addPass(this.smaaPass),this.preset=Bo.high}setQuality(t){this.quality=t,this.preset=Bo[t]||Bo.high,this.enabled=this.preset.composer,this.bloomPass.enabled=this.preset.bloom,this.bloomPass.strength=this.preset.bloomStrength,this.smaaPass.enabled=this.preset.smaa,this.gradePass.uniforms.uGrain.value=this.preset.grain,this.gradePass.uniforms.uSharpen.value=this.preset.sharpen}setSize(t,e,n){this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(n),this.composer.setSize(t,e);const i=n;this.gradePass.uniforms.uResolution.value.set(t*i,e*i),this.bloomPass.resolution.set(Math.max(2,Math.floor(t*i*.4)),Math.max(2,Math.floor(e*i*.4)))}setDamage(t){this.gradePass.uniforms.uDamage.value=t}render(t,e){this.gradePass.uniforms.uTime.value=e,this.enabled?this.composer.render(t):this.renderer.render(this.scene,this.camera)}}const Yi=1.68,bc=.56;class Xg{constructor(t,e,n,i){this.camera=t,this.camera.rotation.order="YXZ",this.world=e,this.audio=n,this.input=i,this.pos=new C(0,0,-20.9),this.vel=new C,this.yaw=Math.PI,this.pitch=0,this.radius=.36,this.baseFov=78,this.fov=78,this.targetFov=78,this.onGround=!0,this.vy=0,this.crouch=0,this.eyeY=Yi,this.health=100,this.armor=0,this.helmet=!1,this.alive=!0,this.deadT=0,this.deathRoll=0,this.moveSpeed=0,this.moving=!1,this.walking=!1,this.bobPhase=0,this.bobAmount=0,this.stepDist=0,this.kickPitch=0,this.kickYaw=0,this.kickRoll=0,this.kickPitchVel=0,this.kickYawVel=0,this.kickRollVel=0,this.flinch=0,this.flinchVel=0,this.landDip=0,this.landVel=0,this.strafeRoll=0,this.walkMod=1,this.adsFactor=0,this.speedScale=1,this.lookScale=1,this.sensitivity=1,this.active=!1,this.lastDamageTime=-100,this.lastAttacker=null,this.onDamage=null,this.onDeath=null,this.onFootstep=null}resetForRound(t){this.pos.set(t.x,0,t.z),this.vel.set(0,0,0),this.yaw=t.yaw,this.pitch=0,this.health=100,this.alive=!0,this.deadT=0,this.deathRoll=0,this.crouch=0,this.eyeY=Yi,this.onGround=!0,this.vy=0,this.kickPitch=this.kickYaw=this.kickRoll=0,this.kickPitchVel=this.kickYawVel=this.kickRollVel=0,this.flinch=0,this.flinchVel=0,this.landDip=0,this.landVel=0,this.bobAmount=0,this.bobPhase=0,this.stepDist=0,this.moveSpeed=0,this.moving=!1,this.targetFov=this.baseFov,this.fov=this.baseFov,this.adsFactor=0,this.lastAttacker=null,this.lastDamageTime=-100,this.applyCamera(0)}setBaseFov(t){this.baseFov=t}get eyePos(){return this.camera.position}getCapsule(){return{cx:this.pos.x,cz:this.pos.z,y0:this.pos.y+.1,y1:this.pos.y+Yi-bc*this.crouch+.02,radius:.34}}addRecoil(t,e,n=0){this.pitch=be(this.pitch+t*.42,-1.35,1.35),this.yaw+=e*.35,this.kickPitch+=t*.58,this.kickYaw+=e*.65,this.kickRoll+=n,this.kickPitchVel+=t*6,this.kickYawVel+=e*5,this.kickRollVel+=n*6}addShake(t){this.kickPitchVel+=(Math.random()-.5)*t*18,this.kickYawVel+=(Math.random()-.5)*t*18,this.kickRollVel+=(Math.random()-.5)*t*12}jump(){return!this.alive||!this.onGround||this.crouch>.6?!1:(this.vy=5.15,this.onGround=!1,!0)}takeDamage(t,e={}){if(!this.alive)return 0;let n=t;if(!!e.isHead&&(n*=this.helmet?2.15:4.2),this.armor>0)if(e.isExplosion){const r=n*.4;this.armor=Math.max(0,this.armor-r*.7),n-=r}else{const r=e.armorPen??.72,o=n*(1-r)*.55;this.armor=Math.max(0,this.armor-o),n-=o}return n=Math.max(1,n),this.health=Math.max(0,this.health-n),this.lastDamageTime=performance.now()/1e3,this.lastAttacker=e.fromPos||null,this.flinchVel+=2.2+Math.min(3,n*.04),this.audio&&this.audio.hitBody(),this.onDamage&&this.onDamage(n,e),this.health<=0&&this.die(),n}die(){this.alive&&(this.alive=!1,this.health=0,this.deadT=0,this.deathRoll=(Math.random()<.5?-1:1)*.55,this.onDeath&&this.onDeath())}respawnAt(t){const e=this.armor,n=this.helmet;this.resetForRound(t),this.armor=e,this.helmet=n}update(t,e){const n=this.input;if(this.active=e,this.alive){if(e){const{dx:l,dy:c}=n.consumeMouse(),h=this.targetFov<40?.28:this.targetFov<65?.78:1,u=.0021*this.sensitivity*h*this.lookScale;this.yaw-=l*u,this.pitch-=c*u,this.pitch=be(this.pitch,-1.36,1.36);const d=(n.isDown("KeyW")?1:0)-(n.isDown("KeyS")?1:0),f=(n.isDown("KeyD")?1:0)-(n.isDown("KeyA")?1:0);this.walking=n.isDown("ShiftLeft")||n.isDown("ShiftRight");const g=n.isDown("ControlLeft")||n.isDown("KeyC");this.crouch=le(this.crouch,g?1:0,11,t);const x=Math.sin(this.yaw),m=Math.cos(this.yaw);let p=-x*d+m*f,w=-m*d-x*f;const S=Math.hypot(p,w);S>1e-4&&(p/=S,w/=S);const _=4.85*this.walkMod*this.speedScale*(this.walking?.58:1)*(1-.38*this.crouch)*(1-.3*this.adsFactor),R=this.onGround?13.5:2.8;this.vel.x=le(this.vel.x,p*_,R,t),this.vel.z=le(this.vel.z,w*_,R,t);const L=2;for(let P=0;P<L;P++)this.pos.x+=this.vel.x*t/L,this.pos.z+=this.vel.z*t/L,this.resolveCollisions();this.resolveCollisions();const T=this.world.getGroundAt(this.pos.x,this.pos.z,this.radius,this.pos.y);if(this.onGround&&(T<this.pos.y-.09?(this.onGround=!1,this.vy=0):(this.pos.y=le(this.pos.y,T,24,t),Math.abs(this.pos.y-T)<.004&&(this.pos.y=T))),!this.onGround&&(this.vy-=15.5*t,this.pos.y+=this.vy*t,this.pos.y<=T)){const P=-this.vy;this.pos.y=T,this.onGround=!0,this.vy=0,P>2&&(this.landVel-=Math.min(.14,P*.022),this.audio&&this.audio.land())}}else this.vel.x=le(this.vel.x,0,12,t),this.vel.z=le(this.vel.z,0,12,t),n.consumeMouse();const o=Math.hypot(this.vel.x,this.vel.z);this.moveSpeed=o,this.moving=o>.6&&this.onGround;const a=this.moving?(this.walking?.45:.85)*(1-.35*this.crouch)*(1-.7*this.adsFactor):0;if(this.bobAmount=le(this.bobAmount,a,9,t),this.bobPhase+=o*t*1.75,this.moving){this.stepDist+=o*t;const l=this.walking?2.1:this.crouch>.5?2.2:2.35;if(this.stepDist>l){this.stepDist=0;const h=this.world.getZone(this.pos.x,this.pos.z)==="T 出生点"?"sand":"stone",u=this.crouch>.5?.22:this.walking?.45:.95;this.audio&&this.audio.footstep(h,u),this.onFootstep&&this.onFootstep(this.pos,u)}}this.strafeRoll=le(this.strafeRoll,-this.vel.x*Math.cos(this.yaw)*.004-this.vel.z*Math.sin(this.yaw)*.004,8,t)}else n.consumeMouse(),this.deadT+=t,this.vel.x=le(this.vel.x,0,8,t),this.vel.z=le(this.vel.z,0,8,t);const i=(o,a,l,c,h)=>(a+=(-o*l-a*c)*h,o+=a*h,[o,a]);[this.kickPitch,this.kickPitchVel]=i(this.kickPitch,this.kickPitchVel,150,19,t),[this.kickYaw,this.kickYawVel]=i(this.kickYaw,this.kickYawVel,150,19,t),[this.kickRoll,this.kickRollVel]=i(this.kickRoll,this.kickRollVel,130,17,t),[this.flinch,this.flinchVel]=i(this.flinch,this.flinchVel,110,16,t),[this.landDip,this.landVel]=i(this.landDip,this.landVel,150,16,t);const r=le(this.fov,this.targetFov,13,t);Math.abs(r-this.fov)>.002&&(this.fov=r,this.camera.fov=this.fov,this.camera.updateProjectionMatrix()),this.applyCamera(t)}resolveCollisions(){const t=this.radius,e=this.pos.y,n=e+1.72-.55*this.crouch;for(let i=0;i<2;i++)for(let r=0;r<this.world.colliders.length;r++){const o=this.world.colliders[r];if(o.maxY<=e+.24||o.minY>=n||o.stepOver&&o.maxY<=e+.68)continue;const a=be(this.pos.x,o.minX,o.maxX),l=be(this.pos.z,o.minZ,o.maxZ);let c=this.pos.x-a,h=this.pos.z-l;const u=c*c+h*h;if(!(u>=t*t))if(u>1e-8){const d=Math.sqrt(u),f=t-d;this.pos.x+=c/d*f,this.pos.z+=h/d*f}else{const d=this.pos.x-o.minX,f=o.maxX-this.pos.x,g=this.pos.z-o.minZ,x=o.maxZ-this.pos.z,m=Math.min(d,f,g,x);m===d?this.pos.x=o.minX-t:m===f?this.pos.x=o.maxX+t:m===g?this.pos.z=o.minZ-t:this.pos.z=o.maxZ+t}}}applyCamera(t){const e=this.camera;if(this.alive){const n=Yi-bc*this.crouch;this.eyeY=le(this.eyeY,n,14,t);const i=Math.cos(this.bobPhase)*.022*this.bobAmount,r=Math.sin(this.bobPhase*2)*.015*this.bobAmount;e.position.set(this.pos.x+i*Math.cos(this.yaw),this.pos.y+this.eyeY+r-this.landDip,this.pos.z-i*Math.sin(this.yaw));const o=this.strafeRoll*(1-.5*this.adsFactor);e.rotation.set(be(this.pitch+this.kickPitch+this.flinch*.035,-1.52,1.52),this.yaw+this.kickYaw,this.kickRoll+o+this.flinch*.03,"YXZ")}else{const n=Ji(0,.9,this.deadT);e.position.set(this.pos.x,this.pos.y+Yi+(.32-Yi)*n,this.pos.z),e.rotation.set(this.pitch*(1-n*.7)+.12*n,this.yaw,this.deathRoll*n,"YXZ")}}}const bs=new C;function cn(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;bs.copy(t),bs[n]=0,bs.normalize();const c=.5*o/(o+a),h=1-bs.angleTo(s)/l;return Math.sign(bs[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Zr extends Ct{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new C,c=new C,h=new C(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new C,m=.5/o;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[w+0]=cn(x,c,"z","y",r,n),f[w+1]=1-cn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[w+0]=1-cn(x,c,"z","y",r,n),f[w+1]=1-cn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[w+0]=1-cn(x,c,"x","z",r,t),f[w+1]=cn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[w+0]=1-cn(x,c,"x","z",r,t),f[w+1]=1-cn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[w+0]=1-cn(x,c,"x","y",r,t),f[w+1]=1-cn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[w+0]=cn(x,c,"x","y",r,t),f[w+1]=1-cn(x,c,"y","x",r,e);break}}static fromJSON(t){return new Zr(t.width,t.height,t.depth,t.segments,t.radius)}}const ee=(s,t,e,n=.01,i=2)=>new Zr(s,t,e,i,Math.min(n,s/2,t/2,e/2)),Ut=(s,t,e)=>new Ct(s,t,e),Hn=(s,t,e,n=14)=>new Jt(s,t,e,n),ae=(s,t,e,n=14)=>{const i=new Jt(s,t,e,n);return i.rotateX(Math.PI/2),i},$n=(s,t=12)=>new dn(s,t,Math.max(6,Math.floor(t*.66)));function Z(s,t,e,n=[0,0,0],i=[0,0,0]){s.push({geo:t,mat:e,pos:n,rot:i})}function ks(s,t){const e=new $a;e.moveTo(s[0][0],s[0][1]);for(let i=1;i<s.length;i++)e.lineTo(s[i][0],s[i][1]);e.closePath();const n=new Xr(e,{depth:t,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:2,steps:1});return n.translate(0,0,-t/2),n.rotateY(Math.PI/2),n}function ol(s,t,e,n,i,r=10){const o=new C(t[0],t[1],t[2]),a=new C(e[0],e[1],e[2]),l=a.clone().sub(o),c=l.length(),h=new Jt(n*.86,n,c,r),u=new Rn().setFromUnitVectors(new C(0,1,0),l.normalize()),d=o.clone().add(a).multiplyScalar(.5);s.push({geo:h,mat:i,matrix:new he().compose(d,u,new C(1,1,1))})}function qg(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");t.translate(64,64);for(let i=0;i<7;i++){t.save(),t.rotate(i/7*Math.PI*2+i%2*.2);const r=i%2===0?62:36,o=t.createLinearGradient(0,0,0,-r);o.addColorStop(0,"rgba(255,246,214,1)"),o.addColorStop(.45,"rgba(255,188,84,0.9)"),o.addColorStop(1,"rgba(255,110,20,0)"),t.fillStyle=o,t.beginPath(),t.moveTo(-7,0),t.lineTo(0,-r),t.lineTo(7,0),t.closePath(),t.fill(),t.restore()}const e=t.createRadialGradient(0,0,0,0,0,36);e.addColorStop(0,"rgba(255,255,246,1)"),e.addColorStop(.4,"rgba(255,218,136,0.95)"),e.addColorStop(1,"rgba(255,140,30,0)"),t.fillStyle=e,t.beginPath(),t.arc(0,0,36,0,Math.PI*2),t.fill();const n=new ti(s);return n.colorSpace=De,n}function Gs(s,t,e,n){const[i,r,o]=e;Z(s,ee(.064,.09,.08,.022),t.gunGlove,[i+.02,r,o],[.28,0,.12]),Z(s,ee(.048,.03,.048,.012),t.gunGlovePad,[i+.006,r+.033,o-.034],[.22,0,.1]);for(let a=0;a<4;a++)Z(s,ee(.022,.021,.072,.008),t.gunGlove,[i-.028,r+.034-a*.022,o-.036],[.26,.04,.08]);Z(s,ee(.024,.024,.062,.009),t.gunGlove,[i-.004,r+.044,o-.058],[.2,-.55,.1]),Z(s,$n(.054,10),t.gunGlove,[i+.036,r-.034,o+.036]),ol(s,[i+.04,r-.04,o+.045],n,.052,t.ctFatigue,10)}function Kr(s,t,e,n,i={}){const[r,o,a]=e;Z(s,ee(.07,.056,.095,.02),t.gunGlove,[r,o,a],[.1,0,.08]);for(let l=0;l<4;l++)Z(s,ee(.022,.074,.028,.008),t.gunGlove,[r-.04,o+.03,a-.046+l*.03],[.1,0,.17]);Z(s,ee(.026,.024,.064,.009),t.gunGlove,[r+.035,o+.04,a-.02],[.15,0,0]),i.pad&&Z(s,ee(.05,.026,.06,.012),t.gunGlovePad,[r-.002,o-.03,a],[.1,0,.08]),Z(s,$n(.052,10),t.gunGlove,[r-.022,o-.03,a+.025]),ol(s,[r-.025,o-.035,a+.035],n,.05,t.ctFatigue,10)}function Vs(s,t={},e=null){const n=new ze,i=me(s,{cast:!1,receive:!1});n.add(i),t.mag&&n.add(t.mag),t.bolt&&n.add(t.bolt);const r=new Ce;if(r.position.set(...t.muzzle),n.add(r),e){const o=new Wr({map:t.flashTex,color:16769192,transparent:!0,opacity:0,blending:Zn,depthTest:!1,depthWrite:!1}),a=new Ya(o);a.position.set(...t.muzzle),a.scale.setScalar(.42),a.visible=!1,a.renderOrder=20,n.add(a),t.flash=a}return{group:n,...t}}function Yg(s,t){const e=[];Z(e,ee(.058,.084,.34,.01),s.gunmetal,[0,.05,0]),Z(e,ee(.052,.032,.29,.013),s.gunmetal,[0,.098,.005]),Z(e,Ut(.04,.022,.06),s.gunDark,[0,.118,-.115]),Z(e,Ut(.02,.016,.022),s.gunDark,[0,.133,-.125]),Z(e,Ut(.05,.008,.1),s.gunmetal,[0,.086,-.12]),Z(e,ae(.012,.012,.38,12),s.gunmetal,[0,.064,-.36]),Z(e,ae(.011,.011,.27,10),s.gunmetal,[0,.104,-.3]),Z(e,Ut(.034,.056,.046),s.gunmetal,[0,.086,-.438]),Z(e,Ut(.03,.048,.036),s.gunmetal,[0,.086,-.505]),Z(e,Hn(.006,.006,.052,8),s.gunDark,[0,.137,-.51]),Z(e,Ut(.008,.056,.03),s.gunmetal,[-.017,.136,-.51]),Z(e,Ut(.008,.056,.03),s.gunmetal,[.017,.136,-.51]),Z(e,ae(.021,.018,.07,14),s.gunDark,[0,.064,-.558]),Z(e,ae(.014,.014,.014,12),s.gunmetal,[0,.064,-.596]),Z(e,ee(.064,.07,.25,.022),s.gunWood,[0,.045,-.295]),Z(e,ee(.052,.038,.22,.017),s.gunWood,[0,.1,-.285]),Z(e,Ut(.068,.078,.02),s.gunmetal,[0,.07,-.425]),Z(e,Ut(.05,.018,.025),s.gunDark,[0,.062,-.265]),Z(e,ks([[-.17,.088],[-.17,.03],[-.43,-.018],[-.435,.07],[-.3,.092],[-.2,.098]],.042),s.gunWood),Z(e,Ut(.048,.108,.02),s.gunmetal,[0,.022,.436]),Z(e,Ut(.03,.02,.045),s.gunmetal,[0,.075,.185]),Z(e,ee(.042,.128,.062,.014),s.gunWood,[0,-.055,.07],[.3,0,0]),Z(e,Ut(.012,.01,.105),s.gunmetal,[0,-.038,.01]),Z(e,Ut(.012,.05,.01),s.gunmetal,[0,-.018,-.04],[.2,0,0]),Z(e,Ut(.01,.038,.012),s.gunSteel,[0,-.012,.012],[.3,0,0]),Z(e,ae(.008,.008,.055,8),s.gunSteel,[.036,.08,-.02]),Z(e,$n(.011,8),s.gunSteel,[.038,.08,-.048]),Z(e,Ut(.004,.03,.085),s.gunDark,[.03,.076,0]),Z(e,Ut(.006,.02,.1),s.gunSteel,[-.032,.048,.045],[0,0,.15]);for(const[r,o]of[[.03,-.07],[.03,.02],[.075,.06],[.03,.11],[.075,-.09]])Z(e,$n(.006,6),s.gunSteel,[-.03,r,o]);Z(e,new ls(.016,.004,5,10),s.gunSteel,[-.032,.08,-.49],[0,Math.PI/2,0]),Gs(e,s,[.008,-.062,.075],[.27,-.46,.6]),Kr(e,s,[-.004,-.012,-.3],[-.3,-.44,.46],{pad:!0});const n=[];Z(n,ks([[-.034,0],[.034,0],[.052,-.075],[.08,-.17],[.095,-.225],[.042,-.232],[.02,-.14],[.002,-.07]],.032),s.gunmetal),Z(n,Ut(.036,.016,.07),s.gunDark,[.026,-.228,.068],[.12,0,0]);for(let r=0;r<3;r++)Z(n,Ut(.034,.008,.09),s.gunDark,[.004,-.055-r*.055,.02+r*.024],[.25,0,0]);const i=me(n,{cast:!1,receive:!1});return i.position.set(0,-.004,-.06),Vs(e,{muzzle:[0,.064,-.6],flashTex:t,mag:i,magBaseY:i.position.y,bolt:null,basePos:[.215,-.2,-.43],baseRot:[.015,.06,-.02],adsPos:[.004,-.108,-.37]},s)}function Zg(s,t){const e=[];Z(e,ee(.054,.064,.31,.01),s.gunmetal,[0,.076,0]),Z(e,ee(.05,.058,.24,.009),s.gunmetal,[0,.034,.015]),Z(e,ee(.058,.08,.09,.008),s.gunmetal,[0,.002,-.06]),Z(e,Ut(.03,.012,.34),s.gunDark,[0,.115,-.05]);for(let r=0;r<11;r++)Z(e,Ut(.032,.006,.014),s.gunDark,[0,.124,-.2+r*.03]);Z(e,ae(.039,.039,.27,8),s.gunDark,[0,.07,-.31],[0,0,Math.PI/8]),Z(e,Ut(.03,.012,.26),s.gunDark,[0,.112,-.31]),Z(e,ee(.012,.036,.21,.005),s.gunTan,[-.04,.07,-.31]),Z(e,ee(.012,.036,.21,.005),s.gunTan,[.04,.07,-.31]),Z(e,ee(.034,.012,.21,.005),s.gunTan,[0,.028,-.31]),Z(e,Ut(.07,.08,.018),s.gunmetal,[0,.072,-.45]),Z(e,ae(.011,.011,.24,12),s.gunmetal,[0,.07,-.52]),Z(e,Ut(.022,.03,.03),s.gunmetal,[0,.1,-.56]),Z(e,Ut(.008,.045,.014),s.gunmetal,[0,.14,-.56]),Z(e,Hn(.005,.005,.04,8),s.gunDark,[0,.145,-.56]),Z(e,ae(.017,.019,.075,12),s.gunDark,[0,.07,-.66]),Z(e,ae(.011,.011,.012,10),s.gunDark,[0,.07,-.7]),Z(e,ae(.021,.021,.26,12),s.gunmetal,[0,.064,.25]),Z(e,ee(.052,.092,.19,.02),s.gunTan,[0,.038,.33],[-.05,0,0]),Z(e,ee(.046,.026,.13,.012),s.gunTan,[0,.095,.31]),Z(e,Ut(.058,.115,.026),s.gunDark,[0,.026,.432]),Z(e,ee(.03,.025,.08,.01),s.gunDark,[0,.062,.19]),Z(e,ee(.04,.125,.058,.014),s.gunPolymer,[0,-.055,.07],[.32,0,0]),Z(e,Ut(.012,.01,.1),s.gunmetal,[0,-.038,.015]),Z(e,Ut(.012,.05,.01),s.gunmetal,[0,-.018,-.035],[.2,0,0]),Z(e,Ut(.01,.036,.012),s.gunSteel,[0,-.012,.016],[.3,0,0]),Z(e,Ut(.062,.016,.022),s.gunDark,[0,.104,.17]),Z(e,Ut(.02,.016,.055),s.gunDark,[0,.104,.195]),Z(e,Ut(.004,.03,.08),s.gunDark,[.028,.08,0]),Z(e,Hn(.009,.009,.05,8),s.gunmetal,[.03,.075,.105],[0,0,0]),Z(e,Ut(.008,.018,.03),s.gunSteel,[-.029,.042,.04]),Z(e,Hn(.008,.008,.01,8),s.gunSteel,[-.027,.036,-.025],[0,0,Math.PI/2]),Z(e,$n(.012,8),s.gunDark,[.02,.12,.1]),Gs(e,s,[.008,-.064,.075],[.27,-.46,.6]),Kr(e,s,[-.004,-.012,-.3],[-.3,-.44,.46],{pad:!0});const n=[];Z(n,ks([[-.03,.02],[.03,.02],[.048,-.09],[.06,-.19],[.005,-.196],[-.008,-.09]],.03),s.gunDark),Z(n,Ut(.034,.016,.075),s.gunTan,[.026,-.2,.03]),Z(n,Ut(.008,.11,.05),s.gunmetal,[-.012,-.09,.02],[.15,0,0]);const i=me(n,{cast:!1,receive:!1});return i.position.set(0,-.032,-.06),Vs(e,{muzzle:[0,.07,-.71],flashTex:t,mag:i,magBaseY:i.position.y,bolt:null,basePos:[.215,-.205,-.43],baseRot:[.015,.06,-.018],adsPos:[.004,-.112,-.37]},s)}function Kg(s,t){const e=[];Z(e,ae(.031,.031,.3,14),s.gunmetal,[0,.088,-.01]),Z(e,ee(.052,.062,.25,.012),s.gunPolymer,[0,.036,.005]),Z(e,ee(.058,.062,.21,.022),s.gunPolymer,[0,.048,-.275]);for(const r of[-.03,.03])for(let o=0;o<3;o++)Z(e,Ut(.006,.02,.035),s.gunDark,[r,.05,-.32+o*.05]);Z(e,ae(.015,.015,.12,12),s.gunmetal,[0,.062,-.42]),Z(e,ae(.022,.02,.045,12),s.gunDark,[0,.062,-.48]),Z(e,ae(.017,.017,.24,10),s.gunmetal,[0,.108,-.25]),Z(e,ae(.006,.006,.05,8),s.gunSteel,[.04,.108,-.29]),Z(e,$n(.015,8),s.gunDark,[.07,.108,-.29]),Z(e,new ls(.031,.006,6,14),s.gunDark,[0,.118,-.38]),Z(e,Hn(.005,.005,.045,8),s.gunSteel,[0,.125,-.38]),Z(e,Ut(.04,.038,.042),s.gunDark,[0,.12,.055]),Z(e,new ls(.02,.005,6,12),s.gunDark,[0,.132,.03]),Z(e,ae(.008,.008,.27,8),s.gunmetal,[-.026,.072,.25]),Z(e,ae(.008,.008,.27,8),s.gunmetal,[.026,.072,.25]),Z(e,ee(.056,.11,.028,.012),s.gunPolymer,[0,.04,.385]),Z(e,ee(.05,.022,.12,.008),s.gunPolymer,[0,.1,.33]),Z(e,ee(.042,.12,.056,.014),s.gunPolymer,[0,-.055,.09],[.32,0,0]),Z(e,Ut(.012,.01,.1),s.gunmetal,[0,-.04,.035]),Z(e,Ut(.012,.048,.01),s.gunmetal,[0,-.018,-.015],[.2,0,0]),Z(e,Ut(.01,.036,.012),s.gunSteel,[0,-.012,.032],[.3,0,0]),Z(e,Ut(.008,.02,.075),s.gunSteel,[-.031,.05,.02]),Z(e,Ut(.004,.028,.07),s.gunDark,[.029,.085,0]),Gs(e,s,[.008,-.064,.095],[.27,-.46,.62]),Kr(e,s,[-.004,-.008,-.28],[-.3,-.44,.46],{pad:!0});const n=[];Z(n,ks([[-.026,.02],[.026,.02],[.045,-.09],[.062,-.21],[.01,-.22],[-.004,-.1]],.027),s.gunDark),Z(n,Ut(.03,.014,.06),s.gunSteel,[.025,-.222,.03]);for(let r=0;r<3;r++)Z(n,Ut(.029,.007,.06),s.gunmetal,[.006,-.04-r*.055,.012+r*.017],[.2,0,0]);const i=me(n,{cast:!1,receive:!1});return i.position.set(0,-.025,-.065),Vs(e,{muzzle:[0,.062,-.51],flashTex:t,mag:i,magBaseY:i.position.y,bolt:null,basePos:[.215,-.195,-.42],baseRot:[.015,.06,-.018],adsPos:[.004,-.11,-.36]},s)}function jg(s,t){const e=[];Z(e,ks([[.24,.112],[.24,.06],[.1,.025],[.045,-.03],[-.28,-.03],[-.45,-.062],[-.45,.082],[-.3,.1],[-.12,.108]],.056),s.gunOlive),Z(e,ee(.062,.028,.19,.012),s.gunDark,[0,.118,.25]),Z(e,Ut(.06,.12,.026),s.gunDark,[0,.015,.452]),Z(e,ae(.029,.029,.27,14),s.gunmetal,[0,.078,-.02]),Z(e,ee(.052,.056,.22,.012),s.gunmetal,[0,.048,-.01]),Z(e,ae(.014,.017,.62,14),s.gunmetal,[0,.086,-.56]),Z(e,ae(.021,.023,.085,14),s.gunDark,[0,.086,-.895]);for(const r of[-.03,0,.03])Z(e,Ut(.046,.012,.014),s.dark,[0,.086,-.885+r]);Z(e,ae(.01,.01,.016,10),s.dark,[0,.086,-.94]),Z(e,ae(.026,.026,.3,16),s.gunDark,[0,.168,0]),Z(e,ae(.038,.038,.125,16),s.gunDark,[0,.168,-.2]),Z(e,ae(.035,.035,.008,16),s.gunLens,[0,.168,-.265]),Z(e,ae(.033,.035,.11,16),s.gunDark,[0,.168,.19]),Z(e,ae(.03,.03,.008,16),s.gunLens,[0,.168,.248]),Z(e,ae(.031,.031,.028,16),s.gunmetal,[0,.168,-.13]),Z(e,ae(.031,.031,.028,16),s.gunmetal,[0,.168,.12]),Z(e,Ut(.036,.06,.032),s.gunmetal,[0,.118,-.13]),Z(e,Ut(.036,.06,.032),s.gunmetal,[0,.118,.12]),Z(e,Hn(.017,.017,.04,12),s.gunDark,[0,.207,0]),Z(e,Hn(.017,.017,.04,12),s.gunDark,[.036,.168,0],[0,0,Math.PI/2]),Z(e,Ut(.028,.018,.02),s.gunSteel,[0,.222,0]),Z(e,ae(.008,.008,.28,8),s.gunDark,[-.028,.048,-.61]),Z(e,ae(.008,.008,.28,8),s.gunDark,[.028,.048,-.61]),Z(e,Ut(.08,.03,.03),s.gunDark,[0,.05,-.75]),Z(e,Ut(.014,.012,.11),s.gunmetal,[0,-.036,.02]),Z(e,Ut(.014,.05,.012),s.gunmetal,[0,-.015,-.035],[.2,0,0]),Z(e,Ut(.012,.04,.014),s.gunSteel,[0,-.01,.018],[.3,0,0]),Z(e,ee(.046,.075,.095,.01),s.gunDark,[0,-.002,-.045]),Z(e,ee(.042,.125,.06,.014),s.gunPolymer,[0,-.05,.075],[.3,0,0]),Gs(e,s,[.008,-.06,.08],[.27,-.46,.62]),Kr(e,s,[-.004,-.018,-.22],[-.3,-.44,.46],{pad:!0});const n=[];Z(n,ae(.012,.012,.13,10),s.gunSteel,[.035,.078,.06]),Z(n,Hn(.008,.008,.075,8),s.gunSteel,[.075,.064,.09],[.3,0,-1.05]),Z(n,$n(.018,10),s.gunDark,[.108,.05,.09]);const i=me(n,{cast:!1,receive:!1});return i.position.set(0,0,0),Vs(e,{muzzle:[0,.086,-.95],flashTex:t,mag:null,bolt:i,basePos:[.215,-.2,-.42],baseRot:[.012,.06,-.02],adsPos:[.004,-.168,-.38]},s)}function Jg(s,t){const e=[];Z(e,ee(.035,.046,.205,.009),s.gunmetal,[0,.062,-.05]);for(let n=0;n<5;n++)Z(e,Ut(.037,.034,.008),s.gunDark,[0,.062,-.128+n*.012]),Z(e,Ut(.037,.034,.008),s.gunDark,[0,.062,.032+n*.012]);Z(e,Ut(.012,.008,.055),s.dark,[.004,.085,-.035]),Z(e,ae(.011,.011,.06,12),s.gunSteel,[0,.064,-.15]),Z(e,ae(.013,.013,.014,12),s.gunDark,[0,.064,-.183]),Z(e,ee(.033,.032,.175,.008),s.gunPolymer,[0,.029,-.03]),Z(e,Ut(.03,.012,.07),s.gunDark,[0,.011,-.085]),Z(e,ee(.035,.13,.06,.014),s.gunPolymer,[0,-.047,.05],[.24,0,0]),Z(e,ee(.038,.07,.046,.012),s.gunGlovePad,[0,-.05,.052],[.24,0,0]),Z(e,Ut(.038,.014,.066),s.gunmetal,[0,-.112,.068],[.24,0,0]),Z(e,Ut(.012,.01,.085),s.gunPolymer,[0,-.004,.002]),Z(e,Ut(.012,.042,.01),s.gunPolymer,[0,.012,-.04],[.2,0,0]),Z(e,Ut(.01,.034,.012),s.gunSteel,[0,.012,-.002],[.3,0,0]),Z(e,Ut(.008,.012,.014),s.gunDark,[0,.09,-.14]),Z(e,Ut(.01,.012,.016),s.gunDark,[-.011,.091,.042]),Z(e,Ut(.01,.012,.016),s.gunDark,[.011,.091,.042]),Z(e,Ut(.012,.024,.02),s.gunmetal,[0,.082,.06],[-.4,0,0]),Z(e,Ut(.006,.014,.06),s.gunSteel,[-.019,.047,.005]),Z(e,Hn(.008,.008,.008,8),s.gunSteel,[-.02,.045,-.04],[0,0,Math.PI/2]),Gs(e,s,[.012,-.064,.07],[.27,-.46,.58]),Z(e,ee(.06,.078,.085,.022),s.gunGlove,[-.022,-.062,.045],[.24,.15,.2]);for(let n=0;n<4;n++)Z(e,ee(.022,.022,.075,.008),s.gunGlove,[-.03,-.03-n*.02,.012],[.24,-.12,.12]);return Z(e,ee(.024,.026,.065,.009),s.gunGlove,[-.038,-.014,.045],[.1,.35,.2]),Z(e,$n(.052,10),s.gunGlove,[-.045,-.1,.085]),ol(e,[-.052,-.105,.095],[-.32,-.46,.5],.05,s.ctFatigue,10),Vs(e,{muzzle:[0,.064,-.2],flashTex:t,mag:null,bolt:null,basePos:[.175,-.165,-.38],baseRot:[.02,.05,-.015],adsPos:[.004,-.086,-.34]},s)}function Qg(s){const t=qg(),e=s;return{ak:Yg(e,t),m4:Zg(e,t),smg:Kg(e,t),awp:jg(e,t),pistol:Jg(e,t)}}class $g{constructor(t,e,n,i,r,o){this.camera=t,this.player=e,this.audio=i,this.effects=r,this.input=o,this.root=new ze,this.root.name="weaponRoot",t.add(this.root),this.models=Qg(n);for(const a of Object.keys(this.models))this.models[a].group.visible=!1,this.root.add(this.models[a].group);this.flashLight=new il(16756832,0,9,2),this.flashLight.position.set(.12,-.05,-.65),this.root.add(this.flashLight),this.inventory={primary:null,pistol:{id:"pistol",ammo:12,reserve:48}},this.slot=2,this.currentId="pistol",this.heCount=0,this.reloading=!1,this.reloadT=0,this.reloadDur=1,this.reloadStage=0,this.drawT=0,this.drawDur=.35,this.nextFire=0,this.autoReloadAt=0,this.dryAt=-10,this.shotSpread=0,this.shotIndex=0,this.ads=0,this.scopedAmount=0,this.flashT=0,this.boltT=0,this.boltDur=1,this.kick={z:0,pitch:0,yaw:0,roll:0},this.sway={x:0,y:0},this.prevYaw=e.yaw,this.prevPitch=e.pitch,this.time=0,this.visible=!0,this.onFire=null,this.onDryFire=null,this.currentModel=null,this.equip(2,0,!0)}getDef(){return Ze[this.currentId]}getSlotData(){return this.slot===1&&this.inventory.primary?this.inventory.primary:this.inventory.pistol}hasPrimary(){return!!this.inventory.primary}givePrimary(t,e=0){const n=Ze[t];n&&(this.inventory.primary={id:t,ammo:n.mag,reserve:n.reserve},this.equip(1,e))}refillAmmo(){if(this.inventory.primary){const t=Ze[this.inventory.primary.id];this.inventory.primary.ammo=t.mag,this.inventory.primary.reserve=t.reserve}this.inventory.pistol.ammo=Ze.pistol.mag,this.inventory.pistol.reserve=Ze.pistol.reserve}resetForRound(t,e=0){t&&(this.inventory.primary=null,this.heCount=0),this.refillAmmo(),this.reloading=!1,this.reloadT=0,this.shotSpread=0,this.shotIndex=0,this.ads=0,this.scopedAmount=0,this.flashT=0,this.boltT=0,this.kick={z:0,pitch:0,yaw:0,roll:0},this.sway={x:0,y:0},this.prevYaw=this.player.yaw,this.prevPitch=this.player.pitch;const n=this.inventory.primary?1:2;this.equip(n,e,!0)}equip(t,e,n=!1){let i=t;i===1&&!this.inventory.primary&&(i=2),i===2?(this.currentId="pistol",this.slot=2):(this.currentId=this.inventory.primary.id,this.slot=1);for(const o of Object.keys(this.models))this.models[o].group.visible=!1;this.currentModel=this.models[this.currentId],this.currentModel.group.visible=!0;const r=this.getDef();this.reloading=!1,this.reloadT=0,this.shotSpread=0,this.shotIndex=0,this.ads=0,this.scopedAmount=0,this.flashT=0,this.boltT=0,this.autoReloadAt=0,this.drawDur=n?0:r.draw,this.drawT=this.drawDur,this.nextFire=e+this.drawDur,!n&&this.audio&&this.audio.weaponSwitch()}switchTo(t,e){this.reloading||t!==this.slot&&(t===1&&!this.inventory.primary||this.equip(t,e,!1))}toggleSlot(t){this.slot===1?this.equip(2,t,!1):this.inventory.primary&&this.equip(1,t,!1)}setVisible(t){this.visible=t,this.root.visible=t}computeSpread(){const t=this.getDef(),e=this.player;let n=t.spreadHip*(1-this.ads)+t.spreadAds*this.ads;const i=be(e.moveSpeed/4.85,0,1.25);return n+=t.spreadMove*i*(1-.55*this.ads),e.onGround||(n+=.075),e.crouch>.5&&(n*=.78),t.scope&&(this.ads<.85&&(n=Math.max(n,.05-.03*this.ads)),(e.moveSpeed>1.5||!e.onGround)&&(n+=.055)),n+=this.shotSpread,n}startReload(t){const e=this.getDef(),n=this.getSlotData();return this.reloading||this.drawT>0||n.ammo>=e.mag||n.reserve<=0?!1:(this.reloading=!0,this.reloadT=0,this.reloadDur=e.reload,this.reloadStage=0,this.ads=0,this.audio&&this.audio.reload(0),!0)}tryFire(t){const e=this.getDef(),n=this.getSlotData();if(this.reloading||this.drawT>0||t<this.nextFire)return!1;if(n.ammo<=0)return this.startReload(t)||t>this.dryAt+.28&&(this.dryAt=t,this.audio&&this.audio.dryFire()),!1;n.ammo-=1,this.nextFire=t+60/e.rpm;const i=this.computeSpread();this.shotSpread=Math.min(e.spreadMax,this.shotSpread+e.spreadPerShot);const r=1-.15*this.ads,o=e.recoilYaw*(Math.random()*2-1)*(.65+.35*Math.sin(this.shotIndex*1.7));this.player.addRecoil(e.recoilPitch*r,o,(Math.random()-.5)*e.recoilRoll*1.4),this.shotIndex+=1,this.kick.z=Math.min(.16,this.kick.z+e.kickBack),this.kick.pitch=Math.min(.14,this.kick.pitch+e.kickUp),this.kick.yaw+=(Math.random()-.5)*.03,this.kick.roll+=(Math.random()-.5)*.035,this.flashT=.055,this.randomizeFlash(),this.audio&&this.audio.shoot(e.sound,{volume:.92});const a=this.getMuzzleWorld();return this.effects&&this.effects.muzzleLight(a,16756832,30),this.ejectShell(),e.sound==="awp"&&(this.boltDur=60/e.rpm,this.boltT=this.boltDur),n.ammo===0?this.autoReloadAt=t+.3:this.autoReloadAt=0,this.onFire&&this.onFire(e,i),!0}getMuzzleWorld(t=new C){const e=this.camera,n=new C().setFromMatrixColumn(e.matrixWorld,0),i=new C().setFromMatrixColumn(e.matrixWorld,1),r=new C().setFromMatrixColumn(e.matrixWorld,2).negate(),o=this.ads;return t.copy(e.position).addScaledVector(n,.2-.17*o).addScaledVector(i,-.16+.1*o).addScaledVector(r,.72)}ejectShell(){if(!this.effects)return;const t=this.camera,e=new C().setFromMatrixColumn(t.matrixWorld,0),n=new C().setFromMatrixColumn(t.matrixWorld,1),i=new C().setFromMatrixColumn(t.matrixWorld,2).negate(),r=t.position.clone().addScaledVector(e,.16-.1*this.ads).addScaledVector(n,-.11+.05*this.ads).addScaledVector(i,.42),o=e.clone().multiplyScalar(Wt(1.5,2.3)).addScaledVector(n,Wt(1,1.8)).addScaledVector(i,Wt(-.2,.25));o.x+=this.player.vel.x,o.z+=this.player.vel.z,this.effects.shell(r,o)}randomizeFlash(){const t=this.currentModel&&this.currentModel.flash;if(!t)return;const e=Wt(.85,1.35);t.scale.set(e*.9,e*1.1,1),t.material.rotation=Math.random()*Math.PI*2,t.material.opacity=1,t.visible=!0}update(t,e,n,i){this.time+=t;const r=this.getDef(),o=this.getSlotData(),a=this.player,l=this.input,c=n&&a.alive&&l.mouseDown(2)&&!this.reloading&&this.drawT<=0;this.ads=le(this.ads,c?1:0,r.scope?11:16,t),Math.abs(this.ads-(c?1:0))<.002&&(this.ads=c?1:0),this.scopedAmount=r.scope?Ji(.5,.82,this.ads):0,a.adsFactor=this.ads*(r.scope?.85:.65),a.walkMod=r.moveMult;const h=this.ads*this.ads*(3-2*this.ads),u=a.baseFov+(r.adsFov-a.baseFov)*h;if(n&&a.alive&&(a.targetFov=u),this.reloading){this.reloadT+=t;const Ot=this.reloadT/this.reloadDur,Xt=Ot<.16?0:Ot<.42?1:Ot<.68?2:3;if(Xt>this.reloadStage&&(this.reloadStage=Xt,this.audio&&this.audio.reload(Xt)),this.reloadT>=this.reloadDur){const at=r.mag-o.ammo,mt=Math.min(at,o.reserve);o.ammo+=mt,o.reserve-=mt,this.reloading=!1,this.reloadT=0}}this.drawT>0&&(this.drawT=Math.max(0,this.drawT-t));const d=1/Math.max(.055,r.spreadRecover*.62);this.shotSpread=le(this.shotSpread,0,d,t),this.shotSpread<2e-4&&(this.shotSpread=0),o.ammo===0&&!this.reloading&&this.autoReloadAt>0&&e>=this.autoReloadAt&&o.reserve>0&&(this.autoReloadAt=0,this.startReload(e)),n&&i&&a.alive&&!this.reloading&&this.drawT<=0&&e>=this.nextFire&&(r.auto?l.mouseDown(0):l.mouseWasPressed(0))&&this.tryFire(e);let f=0;if(this.boltT>0){this.boltT=Math.max(0,this.boltT-t);const Ot=1-this.boltT/this.boltDur;Ot<.3?f=Ji(0,.3,Ot):Ot<.42?f=1:Ot<.78?f=1-Ji(.42,.78,Ot):f=0}const g=As(this.prevYaw,a.yaw),x=a.pitch-this.prevPitch;this.prevYaw=a.yaw,this.prevPitch=a.pitch;const m=1-.7*this.ads;this.sway.x=le(this.sway.x,be(x*2.2,-.035,.035)*m,10,t),this.sway.y=le(this.sway.y,be(g*2.2,-.04,.04)*m,10,t),this.kick.z=le(this.kick.z,0,16,t),this.kick.pitch=le(this.kick.pitch,0,14,t),this.kick.yaw=le(this.kick.yaw,0,14,t),this.kick.roll=le(this.kick.roll,0,13,t),this.flashT=Math.max(0,this.flashT-t),this.flashLight.intensity=this.flashT>0?26*(this.flashT/.055):0;const p=this.currentModel&&this.currentModel.flash;p&&(p.visible=this.flashT>0,this.flashT>0&&(p.material.opacity=Math.min(1,this.flashT/.03)));const w=this.currentModel,S=w.basePos,_=w.baseRot,R=w.adsPos,L=a.bobAmount*(1-.8*this.ads),T=Math.cos(a.bobPhase)*.013*L,P=Math.abs(Math.sin(a.bobPhase))*.011*L,M=Math.sin(this.time*1.55)*.0022*m,b=Math.sin(this.time*1.1+.6)*.003*m;let U=0,H=0,K=0,tt=0;if(this.reloading){const Ot=this.reloadT/this.reloadDur,Xt=Math.sin(Math.min(1,Ot/.86)*Math.PI);U=.13*Xt,H=.38*Xt,K=.42*Xt,Ot>.16&&Ot<.42?tt=Ji(.16,.42,Ot):Ot>=.42&&Ot<.52?tt=1:Ot>=.52&&Ot<.72?tt=1-Ji(.52,.72,Ot):tt=0}let X=0,J=0;if(this.drawT>0&&this.drawDur>0){const Ot=this.drawT/this.drawDur,Xt=Ot*Ot;X=.26*Xt,J=.55*Xt}const rt=S[0]+(R[0]-S[0])*h+T+M+this.sway.y*.4-U*.25+this.kick.yaw*.3,j=S[1]+(R[1]-S[1])*h-P+b-U-X-this.kick.pitch*.25,yt=S[2]+(R[2]-S[2])*h+this.kick.z*.45,Et=_[0]*(1-h)+this.kick.pitch+this.sway.x-H-J+b*1.2,Dt=_[1]*(1-h)+this.kick.yaw+this.sway.y,Yt=_[2]*(1-h)+this.kick.roll+this.sway.y*.5-K-J*.4+Math.cos(a.bobPhase)*.012*L;this.root.position.set(rt,j,yt),this.root.rotation.set(Et,Dt,Yt,"YXZ"),w.mag&&(w.mag.position.y=w.magBaseY-tt*.3,w.mag.position.z=-.06+tt*.05,w.mag.visible=tt<.97),w.bolt&&(w.bolt.position.z=f*.085,w.bolt.position.x=f*.012);const jt=r.scope&&this.ads>.62;for(const Ot of Object.keys(this.models))this.models[Ot].group.visible=!1;w.group&&(w.group.visible=!jt),this.currentModel=w}}const Bt=(s,t,e,n=.01,i=2)=>new Zr(s,t,e,i,Math.min(n,s/2,t/2,e/2)),bn=(s,t,e)=>new Ct(s,t,e),mi=(s,t,e,n=12)=>new Jt(s,t,e,n),wc=(s,t,e,n=12)=>{const i=new Jt(s,t,e,n);return i.rotateX(Math.PI/2),i};function Tt(s,t,e,n=[0,0,0],i=[0,0,0],r=null){s.push({geo:t,mat:e,pos:n,rot:i,scale:r})}function Zi(s,t,e,n,i,r=8){const o=new C(t[0],t[1],t[2]),a=new C(e[0],e[1],e[2]),l=a.clone().sub(o),c=l.length(),h=new Jt(n*.88,n,c,r),u=new Rn().setFromUnitVectors(new C(0,1,0),l.normalize()),d=o.clone().add(a).multiplyScalar(.5);s.push({geo:h,mat:i,matrix:new he().compose(d,u,new C(1,1,1))})}function tv(s,t){const e=new $a;e.moveTo(s[0][0],s[0][1]);for(let i=1;i<s.length;i++)e.lineTo(s[i][0],s[i][1]);e.closePath();const n=new Xr(e,{depth:t,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:1,steps:1});return n.translate(0,0,-t/2),n.rotateY(Math.PI/2),n}function Na(s,t,e,n=1){let i=s*.082,r=t*.114,o=e*.098;const a=Math.max(0,-e);if(t<0){const l=-t;i*=1-.34*l*(.5+.5*a),o+=.012*l*a,t<-.55&&a>.5&&(o+=.009*(-t-.55)*a)}if(t>.25&&e>0&&(o+=.008*(t-.25)*e),a>.5&&t>.12&&t<.34&&(o-=.008*Math.sin((t-.12)/.22*Math.PI)*a),a>.55&&t>-.06&&t<.16){const l=Math.exp(-Math.pow((Math.abs(s)-.42)/.22,2)-Math.pow((t-.06)/.12,2));o+=.011*l*a}if(a>.7&&Math.abs(s)<.22&&t>-.3&&t<.18){const l=Math.exp(-Math.pow(s/.11,2))*Math.sin((t+.3)/.48*Math.PI);o-=.024*l*a}if(a>.4&&t>-.22&&t<.08){const l=Math.exp(-Math.pow((Math.abs(s)-.6)/.22,2)-Math.pow((t+.06)/.14,2));i+=Math.sign(s)*.004*l,o-=.005*l*a}return t>.15&&t<.45&&Math.abs(s)>.75&&(i*=.97),[i*n,r*n,o*n]}function hi(s,t,e=1,n=24,i=16){const r=new dn(1,n,i,0,Math.PI*2,s,t),o=r.attributes.position;for(let a=0;a<o.count;a++){const[l,c,h]=Na(o.getX(a),o.getY(a),o.getZ(a),e);o.setXYZ(a,l,c,h)}return r.computeVertexNormals(),r}function Ki(s=1,t=.92,e=.01,n=.085){const r=[],o=[],a=[];for(let c=0;c<=16;c++){const h=c/16,u=-t+h*t*2,d=Math.sin(u),f=-Math.cos(u),[g,x,m]=Na(d,e,f,s),[p,w,S]=Na(d,n,f,s);r.push(g,x,m,p,w,S),o.push(h,0,h,1)}for(let c=0;c<16;c++){const h=c*2;a.push(h,h+1,h+2,h+1,h+3,h+2)}const l=new Re;return l.setAttribute("position",new ue(r,3)),l.setAttribute("uv",new ue(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function ev(){const s=document.createElement("canvas");s.width=64,s.height=64;const t=s.getContext("2d");t.clearRect(0,0,64,64),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(32,50),t.lineTo(10,16),t.lineTo(24,16),t.lineTo(32,30),t.lineTo(40,16),t.lineTo(54,16),t.closePath(),t.fill();const e=new ti(s);return e.colorSpace=De,e}let ko=null;function nv(s,t){const e=[],n=s==="T",i=n?t.gunmetal:t.gunDark,r=n?t.gunWood:t.gunTan;Tt(e,Bt(.055,.08,.34,.012),i,[0,.05,0]),Tt(e,Bt(.05,.036,.27,.014),n?t.gunmetal:t.gunDark,[0,.098,0]),Tt(e,wc(.012,.012,.36,10),t.gunmetal,[0,.062,-.34]),Tt(e,wc(.02,.018,.07,10),t.gunDark,[0,.062,-.53]),Tt(e,Bt(.06,.066,.24,.022),r,[0,.048,-.28]),n?(Tt(e,Bt(.05,.032,.2,.014),r,[0,.098,-.27]),Tt(e,bn(.03,.06,.04),t.gunmetal,[0,.085,-.42]),Tt(e,mi(.006,.006,.05,6),t.gunDark,[0,.135,-.49])):(Tt(e,bn(.03,.016,.27),t.gunDark,[0,.105,-.28]),Tt(e,Bt(.012,.036,.2,.005),t.gunTan,[-.04,.07,-.28]),Tt(e,Bt(.012,.036,.2,.005),t.gunTan,[.04,.07,-.28]),Tt(e,bn(.024,.04,.03),t.gunmetal,[0,.11,-.55]),Tt(e,mi(.005,.005,.04,6),t.gunDark,[0,.145,-.55])),Tt(e,Bt(.046,.088,.26,.022),r,[0,.028,.28],[-.06,0,0]),Tt(e,bn(.05,.1,.022),t.gunDark,[0,.012,.415],[-.06,0,0]),Tt(e,Bt(.042,.12,.056,.014),t.gunPolymer,[0,-.055,.07],[.3,0,0]),Tt(e,bn(.012,.01,.1),t.gunDark,[0,-.038,.015]),Tt(e,bn(.012,.05,.01),t.gunDark,[0,-.018,-.035],[.2,0,0]),Tt(e,bn(.004,.028,.075),t.dark,[.028,.076,0]),Tt(e,tv([[-.032,0],[.032,0],[.055,-.09],[.085,-.2],[.035,-.21],[.01,-.1]],.03),t.gunDark,[0,-.01,-.065]);const o=me(e),a=new ze;a.add(o);const l=new Ce;return l.position.set(0,.062,-.6),a.add(l),a.userData.muzzle=l,a}function iv(s,t,e){const n=t,i=s==="CT",r=[n.skinA,n.skinB,n.skinC][e%3],o=i?n.ctFatigue:n.tFatigue,a=i?n.ctVest:n.tVest,l=i?n.ctVestLight:n.tWrap,c=i?n.armbandCT:n.armbandT,h=new ze;function u(T){const P=new ze;P.position.set(T*.098,.94,0),P.add(me([{geo:Bt(.145,.45,.165,.032),mat:o,pos:[0,-.22,0]},{geo:Bt(.125,.145,.055,.012),mat:o,pos:[T*.025,-.19,-.085]},{geo:Bt(.13,.018,.06,.006),mat:a,pos:[T*.025,-.118,-.088]},{geo:Bt(.05,.09,.03,.008),mat:n.boot,pos:[T*.06,.01,.055]},{geo:Bt(.02,.14,.012,.004),mat:l,pos:[T*.06,-.02,.075]}]));const M=new ze;return M.position.set(0,-.45,0),P.add(M),M.add(me([{geo:Bt(.125,.41,.14,.028),mat:o,pos:[0,-.2,0]},{geo:Bt(.142,.07,.16,.016),mat:a,pos:[0,-.085,-.012]},{geo:Bt(.12,.028,.142,.01),mat:n.glove,pos:[0,-.085,-.02]},{geo:Bt(.13,.15,.15,.022),mat:n.boot,pos:[0,-.33,0]},{geo:Bt(.135,.11,.26,.022),mat:n.boot,pos:[0,-.415,-.042]},{geo:Bt(.14,.032,.275,.01),mat:n.dark,pos:[0,-.478,-.042]},{geo:Bt(.11,.012,.13,.004),mat:l,pos:[0,-.27,-.077]}])),{leg:P,shin:M}}const d=u(-1),f=u(1);h.add(d.leg,f.leg);const g=new ze;g.position.y=.94,h.add(g);const x=[];Tt(x,Bt(.32,.21,.2,.035),o,[0,.08,0]),Tt(x,Bt(.34,.055,.215,.014),n.boot,[0,.165,0]),Tt(x,Bt(.07,.02,.025,.005),n.gunmetal,[0,.165,-.115]),Tt(x,Bt(.08,.1,.045,.01),a,[-.145,.14,-.11]),Tt(x,Bt(.08,.1,.045,.01),a,[.145,.14,-.11]),Tt(x,Bt(.35,.26,.21,.04),o,[0,.28,0]),Tt(x,Bt(.39,.24,.225,.045),o,[0,.47,0]),Tt(x,Bt(.37,.36,.255,.032),a,[0,.4,-.005]),Tt(x,Bt(.39,.055,.24,.015),l,[0,.575,0]);for(let T=0;T<4;T++)Tt(x,bn(.34,.012,.008),l,[0,.27+T*.075,-.132]);for(const T of[-.14,-.07,0,.07,.14])Tt(x,bn(.012,.28,.008),l,[T,.345,-.134]);for(const T of[-.13,0,.13])Tt(x,Bt(.085,.14,.055,.01),l,[T,.31,-.155]),Tt(x,Bt(.09,.025,.06,.006),a,[T,.38,-.158]);Tt(x,Bt(.17,.09,.06,.01),l,[0,.185,-.145]),Tt(x,Bt(.055,.085,.04,.008),n.dark,[-.16,.46,-.13]),Tt(x,mi(.004,.004,.17,6),n.dark,[-.16,.58,-.13]),Tt(x,Bt(.08,.05,.2,.015),l,[-.2,.55,0]),Tt(x,Bt(.08,.05,.2,.015),l,[.2,.55,0]);const m=i?n.ctVest:n.tVest;Tt(x,Bt(.28,.36,.13,.024),m,[0,.38,.17]),Tt(x,Bt(.24,.1,.06,.014),l,[0,.51,.21]),Tt(x,Bt(.22,.16,.05,.012),m,[0,.33,.245]),Tt(x,mi(.045,.045,.27,10),n.tWrap,[0,.59,.18],[0,0,Math.PI/2]);for(const T of[-.1,.1])Tt(x,Bt(.024,.32,.01,.004),n.boot,[T,.38,-.012]);Tt(x,mi(.056,.064,.085,12),r,[0,.628,0]),i?Tt(x,mi(.068,.082,.085,12),n.balaclava,[0,.585,.002]):(Tt(x,Bt(.235,.068,.215,.03),n.tScarf,[0,.588,0]),Tt(x,Bt(.2,.048,.2,.024),n.tScarf,[0,.628,.01],[.07,0,.05]),Tt(x,Bt(.095,.2,.04,.015),n.tScarf,[.085,.465,-.148],[.08,.14,.1]));const p=[.1,.38,-.2];Zi(x,[.215,.535,0],[.18,.36,-.06],.062,o,10),Zi(x,[.18,.36,-.06],[.12,.315,-.14],.052,o,10),Tt(x,Bt(.1,.065,.1,.014),a,[.18,.36,-.06]),Tt(x,Bt(.065,.06,.075,.016),n.glove,[.115,.31,-.135]),Zi(x,[-.215,.535,0],[-.04,.42,-.21],.062,o,10),Zi(x,[-.04,.42,-.21],[.075,.35,-.43],.052,o,10),Tt(x,Bt(.1,.065,.1,.014),a,[-.04,.42,-.21]),Tt(x,Bt(.065,.06,.075,.016),n.glove,[.08,.345,-.445]),Zi(x,[.21,.5,-.01],[.195,.44,-.035],.066,c,10),Zi(x,[-.21,.5,-.01],[-.17,.455,-.075],.066,c,10),g.add(me(x));const w=new ze;w.position.set(0,.735,0),g.add(w);const S=[];if(i){Tt(S,hi(0,Math.PI,1,26,20),n.balaclava),Tt(S,hi(Math.PI*.34,Math.PI*.66,1.015,22,14),n.balaclava),Tt(S,Ki(1.006,.95,.005,.235),n.dark),Tt(S,Ki(1.042,.95,.03,.195),n.goggleLens),Tt(S,Ki(1.048,.52,.135,.188),n.lensSheen),Tt(S,hi(0,Math.PI*.435,1.095,26,14),n.ctHelmet),Tt(S,Bt(.15,.016,.05,.006),n.ctHelmet,[0,.024,-.106],[.2,0,0]);for(const T of[-1,1])Tt(S,Bt(.016,.028,.11,.005),n.dark,[T*.098,.028,-.005]),Tt(S,mi(.04,.04,.022,10),n.dark,[T*.096,-.005,.005],[0,0,Math.PI/2]),Tt(S,Bt(.012,.012,.07,.004),n.boot,[T*.08,-.07,-.045],[.2,T*.3,0]);Tt(S,Bt(.038,.03,.018,.004),n.dark,[0,.058,-.097]),Tt(S,bn(.006,.006,.085),n.dark,[.075,-.05,-.105],[.1,-.45,0])}else{Tt(S,hi(0,Math.PI,1,26,20),r),Tt(S,hi(Math.PI*.54,Math.PI*.46,1.018,22,14),n.tWrap),Tt(S,Bt(.062,.028,.038,.012),n.tWrap,[0,-.003,-.084],[-.12,0,0]),Tt(S,Ki(1.02,.96,.03,.255),n.dark),Tt(S,Ki(1.045,.95,.055,.225),n.goggleAmber),Tt(S,Ki(1.05,.44,.16,.215),n.lensSheen);for(const T of[-1,1])Tt(S,Bt(.018,.048,.032,.008),r,[T*.084,-.005,.005],[0,T*.25,0]);Tt(S,hi(0,Math.PI*.42,1.065,24,12),n.tWrap),Tt(S,Bt(.174,.032,.19,.012),n.tWrap,[0,.052,.006],[.14,0,.07]),Tt(S,Bt(.166,.028,.178,.012),n.tWrap,[0,.084,.01],[-.1,0,-.06]),Tt(S,Bt(.115,.17,.03,.012),n.tWrap,[.02,-.03,.098],[.18,0,.06]),e%3===0&&Tt(S,hi(0,Math.PI*.38,1.075,22,12),n.tVest)}w.add(me(S));const _=nv(s,n);_.position.set(p[0],p[1],p[2]),g.add(_),ko||(ko=ev());const R=new Wr({map:ko,color:6928127,transparent:!0,opacity:.8,depthWrite:!1,depthTest:!0,sizeAttenuation:!0}),L=new Ya(R);return L.position.set(0,2.12,0),L.scale.set(.22,.22,1),h.add(L),{root:h,torso:g,head:w,gun:_,muzzle:_.userData.muzzle,marker:L,legL:d.leg,legR:f.leg,shinL:d.shin,shinR:f.shin}}class Tc{constructor(t){this.id=t.id,this.name=t.name,this.team=t.team,this.index=t.index,this.game=t.game,this.world=t.world,this.audio=t.audio,this.effects=t.effects,this.parts=iv(this.team,t.mats,this.index),this.group=this.parts.root,this.group.rotation.order="YXZ",t.scene.add(this.group);const e=new We(.92,.92);e.rotateX(-Math.PI/2),this.shadow=new re(e,t.mats.botShadow),this.shadow.renderOrder=4,this.shadow.visible=!1,t.scene.add(this.shadow),this.pos=new C,this.yaw=0,this.hp=100,this.armor=100,this.helmet=this.team==="CT"?!0:this.index%2===0,this.alive=!1,this.deadT=0,this.deathSign=1,this.state="wait",this.resumeState="hold",this.path=null,this.pathIdx=0,this.tag="",this.arrived=!0,this.pendingArrival=!1,this.stuckT=0,this.lastMoveCheck=new C,this.holdYaw=0,this.holdPhase=Math.random()*10,this.visibleTarget=null,this.lastSeen=null,this.lastSeenTime=-99,this.nextPerceive=0,this.alertedUntil=0,this.noisePos=null,this.noiseUntil=0,this.reactT=0,this.burstLeft=0,this.nextShot=0,this.burstRestUntil=0,this.firstShot=!0,this.lastShotAt=-99,this.spottedUntil=0,this.walkPhase=Math.random()*6,this.moveAmount=0,this.aimPitch=0,this.flinch=0,this.recoil=0,this.time=Math.random()*10,this.carryingBomb=!1,this.plantT=0,this.defuseT=0,this.defusing=!1,this.cancelDefuse=!1,this.kills=0,this.deaths=0,this.money=fe.startMoney,this.weaponId=this.team==="T"?"ak":"m4",this.weaponDmg=this.team==="T"?23:27,this.killer=null,this.deathTime=0,this._tmp=new C,this._tmp2=new C,this._muzzleWorld=new C}get difficulty(){return this.game.difficulty}spawn(t,e){this.pos.set(t.x,0,t.z),this.yaw=e,this.group.position.set(this.pos.x,0,this.pos.z),this.group.rotation.set(0,e,0,"YXZ"),this.hp=100,this.armor=100,this.alive=!0,this.deadT=0,this.state="wait",this.resumeState="hold",this.path=null,this.pathIdx=0,this.tag="",this.arrived=!0,this.pendingArrival=!1,this.holdYaw=e,this.stuckT=0,this.visibleTarget=null,this.lastSeen=null,this.lastSeenTime=-99,this.alertedUntil=0,this.noisePos=null,this.noiseUntil=0,this.reactT=0,this.burstLeft=0,this.nextShot=0,this.burstRestUntil=0,this.lastShotAt=-99,this.spottedUntil=0,this.carryingBomb=!1,this.plantT=0,this.defuseT=0,this.defusing=!1,this.cancelDefuse=!1,this.flinch=0,this.recoil=0,this.aimPitch=0,this.moveAmount=0,this.group.visible=!0,this.parts.marker.visible=!1,this.group.position.y=0,this.shadow.visible=!0,this.shadow.scale.setScalar(1),this.shadow.position.set(this.pos.x,.032,this.pos.z)}hide(){this.alive=!1,this.group.visible=!1,this.parts.marker.visible=!1,this.shadow.visible=!1}eyePos(t=new C){return t.set(this.pos.x,this.pos.y+1.68,this.pos.z)}getCapsule(){return{cx:this.pos.x,cz:this.pos.z,y0:this.pos.y+.1,y1:this.pos.y+1.72,radius:.34}}hitTest(t,e,n){let i=null;const r=new C(this.pos.x,this.pos.y+1.67,this.pos.z),o=Ia(t,e,r,.185,n);o!==null&&(i={t:o,part:"head"});const a=Ua(t,e,this.pos.x,this.pos.y+.78,this.pos.y+1.46,this.pos.z,.29,i?i.t:n);a!==null&&(!i||a<i.t)&&(i={t:a,part:"body"});const l=Ua(t,e,this.pos.x,this.pos.y+.08,this.pos.y+.78,this.pos.z,.21,i?i.t:n);return l!==null&&(!i||l<i.t)&&(i={t:l,part:"legs"}),i}takeDamage(t,e={},n=null){if(!this.alive)return{dealt:0,killed:!1,part:e.part||"body"};const i=e.part||"body";let r=t;if(i==="head"?r*=this.helmet?2:4:i==="legs"&&(r*=.78),this.armor>0)if(e.isExplosion){const o=r*.38;this.armor=Math.max(0,this.armor-o*.6),r-=o}else{const o=e.armorPen??.72,a=r*(1-o)*.5;this.armor=Math.max(0,this.armor-a*.85),r-=a}return r=Math.max(1,r),this.hp-=r,this.flinch=Math.min(1,this.flinch+.45),this.alertedUntil=this.game.time+5,n&&n.alive&&(this.lastSeen=new C(n.pos.x,n.pos.y+1.5,n.pos.z),this.lastSeenTime=this.game.time,this.state==="plant"?(this.plantT=0,this.resumeState="plant",this.state="engage",this.reactT=.12):this.state==="defuse"?(this.defusing=!1,this.defuseT=0,this.cancelDefuse=!0,this.resumeState="defuse",this.state="engage",this.reactT=.12):this.state!=="engage"?(this.resumeState=this.state==="move"?"move":"hold",this.state="engage",this.reactT=.12):this.visibleTarget||(this.reactT=Math.min(this.reactT,.12)),this.visibleTarget||(this.visibleTarget=n)),this.hp<=0?(this.die(n,i),{dealt:r,killed:!0,part:i}):{dealt:r,killed:!1,part:i}}die(t,e="body"){if(this.alive){if(this.alive=!1,this.deaths+=1,this.state="dead",this.deadT=0,this.deathTime=this.game.time,this.killer=t||null,this.path=null,this.defusing=!1,this.parts.marker.visible=!1,t&&t.pos){const n=-Math.sin(this.yaw),i=-Math.cos(this.yaw),r=(t.pos.x-this.pos.x)*n+(t.pos.z-this.pos.z)*i;this.deathSign=r>0?1:-1}else this.deathSign=1;this.game&&this.game.onBotDeath&&this.game.onBotDeath(this,t,e)}}moveTo(t,e,n=""){const i={x:this.pos.x,z:this.pos.z},r={x:t,z:e},o=this.world.findPath(i,r);if(this.tag=n,this.path=o&&o.length?o:null,this.pathIdx=0,this.arrived=!this.path,this.pendingArrival=!this.path,this.stuckT=0,this.lastMoveCheck.copy(this.pos),this.state==="engage"?this.resumeState="move":this.state!=="plant"&&this.state!=="defuse"&&(this.state="move",this.resumeState="move"),this.path){const a=this.path[0];Math.hypot(a.x-this.pos.x,a.z-this.pos.z)<.3&&this.path.length>1&&(this.pathIdx=1)}}holdAt(t=null){this.state="hold",this.resumeState="hold",t!==null&&(this.holdYaw=t),this.arrived=!0,this.path=null}startPlant(){this.state="plant",this.plantT=0,this.defusing=!1}startDefuse(){this.state="defuse",this.defusing=!0,this.defuseT=0,this.cancelDefuse=!1}hearNoise(t){this.noisePos=new C(t.x,t.y,t.z),this.noiseUntil=this.game.time+1.8,this.alertedUntil=Math.max(this.alertedUntil,this.game.time+2.2)}update(t,e){if(this.time+=t,!this.alive){this.updateDeath(t);return}this.flinch=le(this.flinch,0,10,t),this.recoil=le(this.recoil,0,14,t),this.reactT>0&&(this.reactT=Math.max(0,this.reactT-t)),e>=this.nextPerceive&&(this.nextPerceive=e+.09+this.index%4*.012,this.perceive(e)),this.visibleTarget&&!this.visibleTarget.alive&&(this.visibleTarget=null,this.state==="engage"&&(this.lastSeenTime=Math.min(this.lastSeenTime,e-.9)));const n=this.state==="move";switch(this.state){case"engage":this.updateEngage(t,e);break;case"move":this.pendingArrival?(this.pendingArrival=!1,this.game.onBotArrived&&this.game.onBotArrived(this,this.tag)):this.followPath(t,e);break;case"plant":this.updatePlant(t,e);break;case"defuse":this.updateDefuse(t,e);break;case"hold":case"wait":default:this.updateHold(t,e);break}this.pos.y=0,this.animate(t,e,n)}updateDeath(t){this.deadT+=t;const e=be(this.deadT/.62,0,1),n=e*e*(3-2*e);this.group.position.set(this.pos.x,Math.sin(e*Math.PI)*.07,this.pos.z),this.group.rotation.set(this.deathSign*n*Math.PI*.48,this.yaw,0,"YXZ"),this.shadow.position.set(this.pos.x,.032,this.pos.z),this.shadow.scale.setScalar(1+n*.35),this.parts.legL.rotation.x=-.25*n,this.parts.legR.rotation.x=.2*n,this.parts.shinL.rotation.x=.35*n,this.parts.shinR.rotation.x=.3*n}perceive(t){const e=this.difficulty,n=Math.cos(e.fov*.5),i=t<this.alertedUntil,r=i?e.sightRange:Math.min(e.sightRange,this.team==="T"?19:26),o=this.game.getEnemiesFor(this),a=this.eyePos(this._tmp2),l=-Math.sin(this.yaw),c=-Math.cos(this.yaw);let h=null,u=1/0;for(const d of o){if(!d.alive)continue;const f=d.pos.x-this.pos.x,g=d.pos.z-this.pos.z,x=Math.hypot(f,g);if(x>r||x>3.2&&!i&&(f*l+g*c)/(x||1)<n)continue;const m=d.getCapsule(),p=this._tmp.set(m.cx,m.y0+(m.y1-m.y0)*.68,m.cz);let w=this.world.lineOfSight(a,p);if(!w){const S=this._tmp.set(m.cx,m.y1-.13,m.cz);w=this.world.lineOfSight(a,S)}w&&x<u&&(h=d,u=x)}if(h){this.spottedUntil=t+1.25;const d=this.visibleTarget===h&&this.state==="engage";this.lastSeen=new C(h.pos.x,h.pos.y+1.5,h.pos.z),this.lastSeenTime=t,this.visibleTarget=h,d||(this.state==="plant"?u<11&&(this.plantT=0,this.resumeState="plant",this.state="engage",this.reactT=Wt(e.reactionMin,e.reactionMax)*.85,this.firstShot=!0,this.burstLeft=0,this.game.onBotSpotted&&this.game.onBotSpotted(this,h)):this.state==="defuse"?u<9.5&&(this.defusing=!1,this.defuseT=0,this.cancelDefuse=!0,this.resumeState="defuse",this.state="engage",this.reactT=Wt(e.reactionMin,e.reactionMax)*.85,this.firstShot=!0,this.burstLeft=0,this.game.onBotSpotted&&this.game.onBotSpotted(this,h)):this.state!=="engage"&&(this.resumeState=this.state==="move"?"move":"hold",this.state="engage",this.reactT=Wt(e.reactionMin,e.reactionMax)*(u>24?1.2:1),this.firstShot=!0,this.burstLeft=0,this.burstRestUntil=0,this.game.onBotSpotted&&this.game.onBotSpotted(this,h)))}else this.state==="engage"&&t-this.lastSeenTime>1.35&&(this.visibleTarget=null,this.state=this.resumeState||"hold",this.state==="defuse"?(this.defusing=!0,this.defuseT=0,this.cancelDefuse=!1):this.state==="plant"&&(this.plantT=0))}updateEngage(t,e){const n=this.visibleTarget,i=n&&n.alive?n.pos:this.lastSeen;if(i){const r=n&&n.alive?n.pos.y+1.45:i.y;this.turnToward(i.x,i.z,t,10);const o=Math.hypot(i.x-this.pos.x,i.z-this.pos.z),a=Math.atan2(r-(this.pos.y+1.36),Math.max(.5,o));this.aimPitch=le(this.aimPitch,be(a,-.8,.8),12,t)}if(n&&n.alive){if(this.reactT<=0&&this.tryShoot(e),sv(this.pos,n.pos)>9&&this.team==="T"&&this.plantT===0){const r=Math.sin(this.time*1.7+this.index)*.55;this.tryMoveDelta(r*t,Math.cos(this.time*1.3+this.index)*.4*t)}}else this.burstLeft=0,this.aimPitch=le(this.aimPitch,0,6,t)}tryMoveDelta(t,e){this.pos.x+=t,this.pos.z+=e,this.resolveCollisions()}tryShoot(t){if(!(!this.visibleTarget||!this.visibleTarget.alive)&&!(t<this.nextShot)){if(this.burstLeft<=0){if(t<this.burstRestUntil)return;const e=this.difficulty;this.burstLeft=Math.floor(Wt(e.burstMin,e.burstMax+.99)),this.firstShot=!0}if(this.fireShot(t),this.burstLeft-=1,this.nextShot=t+.105+Math.random()*.03,this.burstLeft<=0){const e=this.difficulty;this.burstRestUntil=t+Wt(e.restMin,e.restMax)}}}fireShot(t){const e=this.visibleTarget;if(!e||!e.alive)return;const n=this.difficulty,i=this.parts.muzzle;this.group.updateMatrixWorld(!0),i.getWorldPosition(this._muzzleWorld);const r=this.eyePos(new C),o=e.getCapsule(),a=Math.hypot(o.cx-this.pos.x,o.cz-this.pos.z),c=new C(o.cx+Wt(-.08,.08),o.y0+(o.y1-o.y0)*.74+Wt(-.05,.07),o.cz+Wt(-.08,.08)).clone().sub(r).normalize();let h=n.aimError*(this.firstShot?.72:1);a<5&&(h*=.75),e.isPlayer&&(this.game.player.moveSpeed>3.2&&(h*=1.22),this.game.player.onGround||(h*=1.35),this.game.player.crouch>.5&&(h*=.92));const u=new C().crossVectors(c,new C(0,1,0)).normalize(),d=new C().crossVectors(u,c).normalize();c.addScaledVector(u,Hr()*h).addScaledVector(d,Hr()*h).normalize();const f=this.world.raycastWorld(r,c,90),g=f?f.t:90,x=this.game.getEnemiesFor(this);let m=null,p=null,w=g;for(const M of x){if(!M.alive)continue;const b=M.isPlayer?rv(M,r,c,w):M.hitTest(r,c,w);b&&b.t<w&&(m=b,p=M,w=b.t)}const S=r.clone().addScaledVector(c,m?m.t:f?f.t:60);this.effects.tracer(i,S,this.team==="T"?16762218:16766346),this.effects.muzzleFlash(this._muzzleWorld,c.clone(),{scale:.62});const _=this.game.camera,R=this._tmp.copy(this.pos).sub(_.position),L=R.length(),T=new C().setFromMatrixColumn(_.matrixWorld,0),P=be(R.clone().normalize().dot(T),-1,1);if(this.audio&&this.audio.shoot(this.team==="T"?"botAk":"botM4",{volume:.9,pan:P,distance:L}),m&&p){const M=this.weaponDmg*n.damageMult,b={isHead:m.part==="head",armorPen:.72,fromPos:this.pos.clone(),attacker:this};p.isPlayer?p.takeDamage(M,b):p.takeDamage(M,{...b,part:m.part},this),this.effects.blood(S,c.clone()),this.audio&&this.audio.flesh(P,.7)}else if(f){const M=f.tag==="truck"||f.tag==="barrel"||f.tag==="roof"?"metal":f.tag==="crate"?"wood":"stone";this.effects.impact(f.point,f.normal,M,{pan:P,volume:.7})}this.recoil=Math.min(.12,this.recoil+.045),this.lastShotAt=t,this.firstShot=!1}followPath(t,e){if(!this.path||this.pathIdx>=this.path.length){this.path&&(this.path=null,this.arrived=!0,this.game.onBotArrived&&this.game.onBotArrived(this,this.tag));return}const n=this.path[this.pathIdx];let i=n.x-this.pos.x,r=n.z-this.pos.z,o=Math.hypot(i,r);const l=this.pathIdx===this.path.length-1?.32:.5;if(o<l){this.pathIdx+=1,this.pathIdx>=this.path.length&&(this.path=null,this.arrived=!0,this.game.onBotArrived&&this.game.onBotArrived(this,this.tag));return}let c=this.team==="T"?3.45:3.35;this.carryingBomb&&(c*=.97);let h=i/o*c,u=r/o*c;for(const f of this.game.allBots()){if(f===this||!f.alive)continue;const g=this.pos.x-f.pos.x,x=this.pos.z-f.pos.z,m=Math.hypot(g,x);if(m<1.15&&m>.001){const p=(1.15-m)*2.2;h+=g/m*p,u+=x/m*p}}this.pos.x+=h*t,this.pos.z+=u*t,this.resolveCollisions();const d=Math.atan2(-h,-u);if(this.yaw+=As(this.yaw,d)*(1-Math.exp(-9*t)),this.aimPitch=le(this.aimPitch,0,5,t),this.walkPhase+=c*t*2.35,this.stuckT+=t,this.stuckT>1.1){if(Math.hypot(this.pos.x-this.lastMoveCheck.x,this.pos.z-this.lastMoveCheck.z)<.35){const g=this.world.findPath({x:this.pos.x,z:this.pos.z},{x:n.x,z:n.z});g&&g.length&&(this.path=g,this.pathIdx=0)}this.lastMoveCheck.copy(this.pos),this.stuckT=0}}updateHold(t,e){this.aimPitch=le(this.aimPitch,0,6,t);let n=this.holdYaw+Math.sin(e*.42+this.holdPhase)*.22;this.noisePos&&e<this.noiseUntil&&(n=Math.atan2(-(this.noisePos.x-this.pos.x),-(this.noisePos.z-this.pos.z))),this.yaw+=As(this.yaw,n)*(1-Math.exp(-4.5*t)),this.moveAmount=le(this.moveAmount,0,8,t)}updatePlant(t,e){this.yaw+=As(this.yaw,0)*(1-Math.exp(-5*t)),this.aimPitch=le(this.aimPitch,-.45,6,t),this.moveAmount=le(this.moveAmount,0,10,t),this.plantT+=t,this.game.onBotPlantProgress&&this.game.onBotPlantProgress(this,this.plantT/this.game.plantTime),this.plantT>=this.game.plantTime&&(this.plantT=0,this.game.onBotPlanted(this))}updateDefuse(t,e){const n=this.game.bomb;if(!n||!n.planted){this.defusing=!1,this.state="hold";return}const i=n.position.x,r=n.position.z;if(Math.hypot(i-this.pos.x,r-this.pos.z)>2.1){this.defusing=!1,this.defuseT=0,this.state="move",this.moveTo(i,r,"defuse");return}this.turnToward(i,r,t,8),this.aimPitch=le(this.aimPitch,-.7,8,t),this.moveAmount=le(this.moveAmount,0,10,t),this.defusing=!0,this.defuseT+=t,this.game.onBotDefuseProgress&&this.game.onBotDefuseProgress(this,this.defuseT/this.game.defuseTime),this.defuseT>=this.game.defuseTime&&(this.defuseT=0,this.defusing=!1,this.game.onBotDefused(this))}turnToward(t,e,n,i=8){const r=Math.atan2(-(t-this.pos.x),-(e-this.pos.z));this.yaw+=As(this.yaw,r)*(1-Math.exp(-i*n))}resolveCollisions(){for(let e=0;e<2;e++)for(let n=0;n<this.world.colliders.length;n++){const i=this.world.colliders[n];if(i.maxY<=.3||i.minY>=1.75)continue;const r=be(this.pos.x,i.minX,i.maxX),o=be(this.pos.z,i.minZ,i.maxZ),a=this.pos.x-r,l=this.pos.z-o,c=a*a+l*l;if(!(c>=.38*.38))if(c>1e-8){const h=Math.sqrt(c),u=.38-h;this.pos.x+=a/h*u,this.pos.z+=l/h*u}else{const h=this.pos.x-i.minX,u=i.maxX-this.pos.x,d=this.pos.z-i.minZ,f=i.maxZ-this.pos.z,g=Math.min(h,u,d,f);g===h?this.pos.x=i.minX-.38:g===u?this.pos.x=i.maxX+.38:g===d?this.pos.z=i.minZ-.38:this.pos.z=i.maxZ+.38}}}animate(t,e,n){this.shadow.position.set(this.pos.x,.032,this.pos.z);const i=this.parts;if(i.marker&&(i.marker.visible=this.team==="CT"&&this.alive,i.marker.visible)){const c=this.game.camera.position.distanceTo(this.pos);i.marker.material.opacity=be(1.15-c/38,0,.82),i.marker.position.y=2.1+Math.sin(this.time*2.2)*.015}this.state==="move"||n?this.moveAmount=le(this.moveAmount,this.state==="move"?1:0,9,t):this.moveAmount=le(this.moveAmount,0,9,t);const r=this.moveAmount,o=Math.sin(this.walkPhase)*.62*r;i.legL.rotation.x=o,i.legR.rotation.x=-o,i.shinL.rotation.x=-Math.max(0,Math.sin(this.walkPhase+.7))*.85*r-.05*r,i.shinR.rotation.x=-Math.max(0,Math.sin(this.walkPhase+Math.PI+.7))*.85*r-.05*r;const a=Math.sin(this.time*1.6)*.006,l=Math.abs(Math.sin(this.walkPhase))*.03*r;i.torso.position.y=.94+l+a,i.torso.rotation.x=-this.aimPitch*.22+this.flinch*.22+Math.sin(this.walkPhase*2)*.012*r,i.torso.rotation.z=Math.sin(this.walkPhase)*.025*r+Math.sin(this.time*.9)*.008,i.torso.rotation.y=Math.sin(this.walkPhase)*.05*r,i.head.rotation.x=this.aimPitch*.55-this.flinch*.12,i.head.rotation.y=Math.sin(this.time*.55+this.holdPhase)*.12*(1-this.moveAmount)*(this.state==="hold"?1:.3),i.gun.position.z=-.2+this.recoil*.35,i.gun.rotation.x=this.aimPitch+this.recoil*.9,i.gun.rotation.z=Math.sin(this.walkPhase)*.02*r,this.group.position.x=this.pos.x,this.group.position.z=this.pos.z,this.group.rotation.set(0,this.yaw,0,"YXZ")}}function sv(s,t){return Math.hypot(s.x-t.x,s.z-t.z)}function rv(s,t,e,n){const i=s.getCapsule(),r=Ua(t,e,i.cx,i.y0,i.y1,i.cz,i.radius+.02,n);if(r===null)return null;const o=t.y+e.y*r,a=o>i.y1-.29?"head":o<i.y0+.6?"legs":"body";return{t:r,part:a}}const ov={armor:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M32 6l20 7v15c0 13-8.5 23.5-20 28C20.5 51.5 12 41 12 28V13z"/><path d="M22 30l7 7 13-15"/><path d="M24 17c3-4 13-4 16 0"/></svg>',he:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><circle cx="30" cy="38" r="15"/><path d="M22 25v-5h16v5M27 20v-5h6v5M38 20c6 2 9 7 9 12M21 34c4 3 14 3 18 0M22 44c4 3 12 3 16 0"/><path d="M45 17l5 5"/></svg>',smg:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 26h38v9H32l-2 5H18v-5h-4v6H8v-6H6z"/><path d="M24 31v10l-3 14h7l3-14M44 28h10v6H44M14 26v-4h6v4M34 23h8v3h-8M44 31l6 4"/></svg>',ak:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 27h40l4-3h9v5h-4v5H38l-2 4h-9v-4h-5l-2 7h-7l1-8H4z"/><path d="M31 38c1 6 5 12 10 15l4-2c-4-4-7-8-8-13M17 38l-2 13h7l2-13M11 23h8v3h-8M29 21h10v3H29"/><path d="M53 29h6"/></svg>',m4:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 28h34v9H24l-2 5h-8v-5h-3v6H6v-7H3z"/><path d="M37 29h13l3 2h7v4h-6v2H38M37 31l6-4 9 1v5H44M48 24h5v4h-5M12 24h7v4h-7"/><path d="M26 37l-2 14h6l2-14M48 37l2 8h5l-2-8"/></svg>',awp:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M2 31h46v5h-7v4H26l-3-4h-4l-2 8h-7l1-9H2z"/><path d="M55 31h7M48 30l3-1 3 1M28 28c1 4 5 9 9 11M9 32h9"/><rect x="25" y="18" width="20" height="6" rx="2"/><path d="M21 21h5M44 21h5M32 18v-3h6v3M30 24l-2 4M42 24l2 4M46 36l2 5"/></svg>'},Ye=s=>document.getElementById(s);class av{constructor(t){this.game=t,this.el={};for(const e of["hud","screen-loading","screen-menu","screen-pause","screen-buy","screen-match","scoreboard","modal-help","loading-fill","loading-text","timer","round-label","bomb-indicator","bomb-timer","score-ct","score-t","pips-ct","pips-t","radar","radar-zone","killfeed","crosshair","hitmarker","damage-dirs","hud-bottom-left","health-val","armor-val","money-val","helmet-tag","weapon-name","ammo-mag","ammo-reserve","ammo-row","slot-primary","slot-pistol","slot-he","center-banner","banner-kicker","banner-title","banner-sub","progress-wrap","progress-label","progress-fill","progress-hint","interact-hint","low-ammo","radio-box","radio-speaker","radio-text","spectate-box","spectate-name","round-overlay","ro-kicker","ro-title","ro-reason","ro-ct","ro-t","ro-count","scope-overlay","toast","fade-layer","buy-grid","buy-money","buy-time","buy-notice","buy-owned-summary","sb-round","sb-score-ct","sb-score-t","sb-ct-rows","sb-t-rows","match-kicker","match-title","match-desc","match-ct","match-t","match-stats","difficulty-desc","out-sens","out-fov"])this.el[e]=Ye(e);this.currentScreen="loading",this.buyOpen=!1,this.helpOpen=!1,this.bannerTimer=null,this.toastTimer=null,this.radioQueue=[],this.radioBusy=!1,this.lastValues={},this.cache={},this.radarBase=null,this.pipState={ct:"",t:""},this.buyRendered="",this._bind()}_bind(){const t=this.game,e=(r,o)=>{const a=Ye(r);a&&a.addEventListener("click",l=>{t.audio&&t.audio.uiClick(),o(l)})};e("btn-start",()=>t.startFromMenu()),e("btn-help",()=>this.openHelp()),e("btn-help-close",()=>this.closeHelp()),e("btn-resume",()=>t.resume()),e("btn-restart",()=>t.restartMatch()),e("btn-quit",()=>t.quitToMenu()),e("btn-again",()=>t.restartMatch()),e("btn-menu",()=>t.quitToMenu());const n=(r,o)=>{const a=Ye(r);a&&a.addEventListener("click",l=>{const c=l.target.closest("button[data-value]");c&&(t.audio&&t.audio.uiClick(),o(c.dataset.value))})};n("seg-difficulty",r=>{t.settings.difficulty=r,t.applySettings(),this.syncSettings()}),n("seg-quality",r=>{t.settings.quality=r,t.applySettings(),this.syncSettings()}),n("pause-quality",r=>{t.settings.quality=r,t.applySettings(),this.syncSettings()});const i=(r,o,a,l,c)=>{const h=Ye(r);h&&h.addEventListener("input",()=>{const u=parseFloat(h.value);t.settings[a]=c?c(u):u;const d=Ye(o);d&&(d.textContent=l(t.settings[a])),t.applySettings()})};i("range-sens","out-sens","sensitivity",r=>r.toFixed(2)),i("pause-sens","pause-out-sens","sensitivity",r=>r.toFixed(2)),i("range-fov","out-fov","fov",r=>r.toFixed(0)),i("pause-vol","pause-out-vol","volume",r=>Math.round(r*100),r=>r),this.el["buy-grid"].addEventListener("click",r=>{const o=r.target.closest(".buy-card");o&&t.buyItem(o.dataset.id)}),document.querySelectorAll(".btn, .seg button, .buy-card").forEach(r=>{r.addEventListener("mouseenter",()=>{t.audio&&t.audio.ctx&&t.audio.uiHover()})}),this._bindRadarClick=null}syncSettings(){const t=this.game.settings,e=(l,c)=>{const h=Ye(l);h&&h.querySelectorAll("button").forEach(u=>u.classList.toggle("active",u.dataset.value===c))};e("seg-difficulty",t.difficulty),e("seg-quality",t.quality),e("pause-quality",t.quality);const n=this.el["difficulty-desc"];n&&(n.textContent=(xi[t.difficulty]||xi.regular).desc);const i=Ye("range-sens");i&&(i.value=t.sensitivity);const r=Ye("pause-sens");r&&(r.value=t.sensitivity);const o=Ye("range-fov");o&&(o.value=t.fov);const a=Ye("pause-vol");a&&(a.value=t.volume),this.el["out-sens"]&&(this.el["out-sens"].textContent=Number(t.sensitivity).toFixed(2)),Ye("pause-out-sens")&&(Ye("pause-out-sens").textContent=Number(t.sensitivity).toFixed(2)),this.el["out-fov"]&&(this.el["out-fov"].textContent=Number(t.fov).toFixed(0)),Ye("pause-out-vol")&&(Ye("pause-out-vol").textContent=Math.round(t.volume*100))}setLoading(t,e){this.el["loading-fill"]&&(this.el["loading-fill"].style.width=`${Math.round(t*100)}%`),e&&this.el["loading-text"]&&(this.el["loading-text"].textContent=e)}setScreen(t){this.currentScreen=t;const e=this.el;e["screen-loading"].classList.toggle("active",t==="loading"),e["screen-menu"].classList.toggle("active",t==="menu"),e["screen-pause"].classList.toggle("active",t==="pause"),e["screen-buy"].classList.toggle("active",t==="buy"),e["screen-match"].classList.toggle("active",t==="match"),e.hud.classList.toggle("hidden",t==="loading"||t==="menu"||t==="match"),t!=="game"&&e.scoreboard.classList.remove("show"),this.buyOpen=t==="buy"}fade(t){this.el["fade-layer"].classList.toggle("on",t)}openHelp(){this.helpOpen=!0,this.el["modal-help"].classList.add("show")}closeHelp(){this.helpOpen=!1,this.el["modal-help"].classList.remove("show")}showBanner(t,e,n="",i=3,r=!1){const o=this.el["center-banner"];this.el["banner-kicker"].textContent=t||"",this.el["banner-title"].textContent=e||"",this.el["banner-sub"].textContent=n||"",o.classList.toggle("danger",!!r),o.classList.add("show"),clearTimeout(this.bannerTimer),i>0&&(this.bannerTimer=setTimeout(()=>o.classList.remove("show"),i*1e3))}hideBanner(){clearTimeout(this.bannerTimer),this.el["center-banner"].classList.remove("show")}showRoundOverlay(t){const e=this.el["round-overlay"];e.classList.add("show"),e.classList.toggle("ct",t.winner==="CT"),e.classList.toggle("t",t.winner==="T"),this.el["ro-kicker"].textContent=t.kicker||"回合结束",this.el["ro-title"].textContent=t.title,this.el["ro-reason"].textContent=t.reason,this.el["ro-ct"].textContent=t.scoreCT,this.el["ro-t"].textContent=t.scoreT,this.el["ro-count"].textContent=Math.ceil(t.count)}setRoundCount(t){this.el["ro-count"].textContent=Math.max(0,Math.ceil(t))}hideRoundOverlay(){this.el["round-overlay"].classList.remove("show")}hitmarker(t=!1,e=!1){const n=this.el.hitmarker;n.classList.remove("show","head","kill"),t&&n.classList.add("head"),e&&n.classList.add("kill"),n.offsetWidth,n.classList.add("show")}damageDirection(t){const e=document.createElement("div");e.className="dmg-dir",e.style.transform=`rotate(${t.toFixed(1)}deg) translateY(-150px)`,this.el["damage-dirs"].appendChild(e),setTimeout(()=>e.remove(),1050)}addKill({killer:t,victim:e,weapon:n,headshot:i=!1,killerTeam:r="CT",victimTeam:o="T",me:a=!1}){const l=document.createElement("div");for(l.className="kf"+(a?" me":""),l.innerHTML=`<span class="${r==="CT"?"ct":"t"}">${t}</span><span class="kf-weapon">${n}</span><span class="${o==="CT"?"ct":"t"}">${e}</span>${i?'<span class="kf-hs">爆头</span>':""}`,this.el.killfeed.appendChild(l);this.el.killfeed.children.length>5;)this.el.killfeed.firstChild.remove();setTimeout(()=>{l.classList.add("out"),setTimeout(()=>l.remove(),420)},5600)}queueRadio(t,e,n="CT"){this.radioQueue.push({speaker:t,text:e,team:n}),this.radioBusy||this._nextRadio()}_nextRadio(){if(!this.radioQueue.length){this.radioBusy=!1,this.el["radio-box"].classList.remove("show");return}this.radioBusy=!0;const t=this.radioQueue.shift(),e=this.el["radio-box"];this.el["radio-speaker"].textContent=`${t.speaker} //`,this.el["radio-text"].textContent=t.text,e.classList.toggle("t",t.team==="T"),e.classList.add("show"),this.game.audio&&this.game.audio.radio(),setTimeout(()=>{e.classList.remove("show"),setTimeout(()=>this._nextRadio(),260)},2400)}toast(t,e="",n=1800){const i=this.el.toast;i.textContent=t,i.className="show "+e,clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>i.classList.remove("show"),n)}renderBuy(t,e,n,i="info"){const r=e.map(a=>`${a.id}:${a.owned?1:0}:${a.affordable?1:0}`).join("|");this.buyRendered!==r&&(this.buyRendered=r,this.el["buy-grid"].innerHTML=e.map(a=>{const l=a.def,c=l.stats?`<div class="buy-stats">${Object.entries(l.stats).map(([u,d])=>`<div class="buy-stat"><span>${u}</span><i style="--v:${d}%"></i></div>`).join("")}</div>`:"";return`<button class="${`buy-card${a.owned?" owned":""}${!a.affordable&&!a.owned?" cant":""}`}" data-id="${l.id}" type="button">
          <div class="buy-icon">${ov[l.id]||""}</div>
          <div class="buy-info">
            <h4>${l.name}</h4>
            <span class="buy-sub">${l.sub}</span>
            <p class="buy-desc">${l.desc}</p>
            ${c}
          </div>
          <span class="buy-price">${a.owned?"已拥有":"$"+l.price}</span>
          <span class="buy-key">[${l.hotkey}]</span>
        </button>`}).join("")),this.el["buy-money"].textContent=t;const o=this.el["buy-notice"];o.textContent=n,o.className="buy-notice"+(i==="warn"?" warn":i==="error"?" error":"")}setBuyTime(t){const e=this.el["buy-time"];e&&(e.textContent=Math.max(0,Math.ceil(t)))}setBuySummary(t){this.el["buy-owned-summary"]&&(this.el["buy-owned-summary"].textContent=t)}updateScoreboard(t){this.el["sb-round"].textContent=`第 ${t.roundNo} 回合`,this.el["sb-score-ct"].textContent=t.scoreCT,this.el["sb-score-t"].textContent=t.scoreT;const e=(n,i)=>`<div class="sb-row${n.me?" me":""}${n.alive?"":" dead"}">
      <span class="name">${n.name}${n.me?"<em>你</em>":""}${n.bomb?"<em>C4</em>":""}</span>
      <span>${n.kills}</span><span>${n.deaths}</span><span>$${n.money}</span><span>${n.weapon}</span>
      <span class="${n.alive?"status-alive":"status-dead"}">${n.alive?"存活":"阵亡"}</span></div>`;this.el["sb-ct-rows"].innerHTML=t.ct.map(n=>e(n)).join(""),this.el["sb-t-rows"].innerHTML=t.t.map(n=>e(n)).join("")}setScoreboard(t){this.el.scoreboard.classList.toggle("show",t)}showMatchEnd(t){this.el["match-kicker"].textContent=t.win?"MISSION ACCOMPLISHED":"MISSION FAILED",this.el["match-title"].textContent=t.win?"任务完成":"任务失败",this.el["match-title"].style.color=t.win?"#d6ecff":"#ffcdbf",this.el["match-desc"].textContent=t.desc,this.el["match-ct"].textContent=t.scoreCT,this.el["match-t"].textContent=t.scoreT,this.el["match-stats"].innerHTML=t.stats.map(e=>`<div><b>${e.value}</b><span>${e.label}</span></div>`).join(""),this.setScreen("match")}_buildRadarBase(){const e=document.createElement("canvas");e.width=360,e.height=360;const n=e.getContext("2d"),i=this.game.world,r=360/(Ht*oe),o=l=>360/2+l*r,a=l=>360/2+l*r;n.clearRect(0,0,360,360),n.fillStyle="rgba(20, 22, 24, 0.55)",n.fillRect(0,0,360,360);for(let l=0;l<Ht;l++)for(let c=0;c<Ht;c++){const h=i.cells[l][c],u=o((c-An)*oe-oe/2),d=a((l-An)*oe-oe/2),f=oe*r+.6;h===0?n.fillStyle="rgba(196, 170, 132, 0.17)":h===4?n.fillStyle="rgba(92, 88, 80, 0.78)":h===3?n.fillStyle="rgba(128, 118, 104, 0.8)":h===5?n.fillStyle="rgba(74, 64, 52, 0.86)":h===2?n.fillStyle="rgba(170, 134, 88, 0.82)":n.fillStyle="rgba(150, 124, 88, 0.82)",n.fillRect(u,d,f,f)}n.strokeStyle="rgba(255,255,255,0.045)",n.lineWidth=1;for(let l=0;l<=8;l++){const c=45*l;n.beginPath(),n.moveTo(c,0),n.lineTo(c,360),n.stroke(),n.beginPath(),n.moveTo(0,c),n.lineTo(360,c),n.stroke()}for(const l of[i.sites.A,i.sites.B])n.beginPath(),n.arc(o(l.x),a(l.z),1.95*r*1.5,0,Math.PI*2),n.fillStyle="rgba(255, 120, 40, 0.12)",n.fill(),n.strokeStyle="rgba(255, 150, 70, 0.55)",n.lineWidth=2,n.setLineDash([6,5]),n.stroke(),n.setLineDash([]),n.fillStyle="rgba(255, 205, 160, 0.95)",n.font="700 24px Rajdhani, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(l.id,o(l.x),a(l.z)-1);this.radarBase=e}drawRadar(t){const e=this.el.radar;if(!e)return;const n=e.getContext("2d");this.radarBase||this._buildRadarBase();const i=360,r=i/(Ht*oe),o=l=>i/2+l*r,a=l=>i/2+l*r;if(n.clearRect(0,0,i,i),n.drawImage(this.radarBase,0,0),t.playerAlive){const l=t.playerPos,c=t.playerYaw,h=-Math.sin(c),u=-Math.cos(c),d=Math.atan2(u,h),f=n.createRadialGradient(o(l.x),a(l.z),2,o(l.x),a(l.z),42*r);f.addColorStop(0,"rgba(255, 240, 210, 0.22)"),f.addColorStop(1,"rgba(255, 240, 210, 0)"),n.fillStyle=f,n.beginPath(),n.moveTo(o(l.x),a(l.z)),n.arc(o(l.x),a(l.z),42*r,d-.55,d+.55),n.closePath(),n.fill()}if(t.bomb&&(t.bomb.planted||t.bomb.dropped)){const l=t.bomb.position,c=.65+.35*Math.sin(performance.now()/150);n.save(),n.translate(o(l.x),a(l.z)),n.fillStyle=`rgba(255, 70, 48, ${.55+.4*c})`,n.strokeStyle="rgba(255, 220, 200, 0.95)",n.lineWidth=2,n.beginPath(),n.moveTo(0,-9),n.lineTo(9,0),n.lineTo(0,9),n.lineTo(-9,0),n.closePath(),n.fill(),n.stroke(),n.restore()}for(const l of t.entities){if(!l.alive)continue;const c=o(l.x),h=a(l.z);if(l.team==="CT")n.fillStyle="#69b6ff",n.beginPath(),n.arc(c,h,6.2,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(8, 14, 22, 0.9)",n.lineWidth=2,n.stroke(),l.name&&(n.fillStyle="rgba(200, 228, 255, 0.85)",n.font="600 15px Rajdhani, Arial, sans-serif",n.textAlign="center",n.fillText(l.name,c,h-11));else if(l.spotted){const u=.7+.3*Math.sin(performance.now()/110+l.x);n.fillStyle=`rgba(255, 86, 62, ${u})`,n.beginPath(),n.arc(c,h,6.2,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(30, 6, 2, 0.9)",n.lineWidth=2,n.stroke()}}if(t.playerAlive){const l=t.playerPos;n.save(),n.translate(o(l.x),a(l.z)),n.rotate(-t.playerYaw),n.fillStyle="#ffffff",n.strokeStyle="rgba(10, 12, 14, 0.95)",n.lineWidth=2.5,n.beginPath(),n.moveTo(0,-12),n.lineTo(8,8),n.lineTo(0,4),n.lineTo(-8,8),n.closePath(),n.fill(),n.stroke(),n.restore()}n.strokeStyle="rgba(255,255,255,0.07)",n.lineWidth=1.5;for(const l of[60,120,180])n.beginPath(),n.arc(180,180,l,0,Math.PI*2),n.stroke()}_set(t,e,n,i="textContent"){e&&this.cache[t]!==n&&(this.cache[t]=n,e[i]=n)}updateHud(t){const e=this.el;this._set("timer",e.timer,t.timerText),e.timer.classList.toggle("urgent",!!t.timerUrgent),this._set("roundLabel",e["round-label"],t.roundLabel),this._set("scoreCT",e["score-ct"],String(t.scoreCT)),this._set("scoreT",e["score-t"],String(t.scoreT)),e["bomb-indicator"].classList.toggle("show",!!t.bombPlanted),t.bombPlanted&&this._set("bombTimer",e["bomb-timer"],String(Math.max(0,Math.ceil(t.bombTime))));const n=t.aliveCT.map(h=>h?"1":"0").join("");n!==this.pipState.ct&&(this.pipState.ct=n,e["pips-ct"].innerHTML=t.aliveCT.map(h=>`<span class="pip${h?"":" dead"}"></span>`).join(""));const i=t.aliveT.map(h=>h?"1":"0").join("");i!==this.pipState.t&&(this.pipState.t=i,e["pips-t"].innerHTML=t.aliveT.map(h=>`<span class="pip${h?"":" dead"}"></span>`).join("")),this._set("health",e["health-val"],String(Math.max(0,Math.ceil(t.health)))),this._set("armor",e["armor-val"],String(Math.max(0,Math.ceil(t.armor)))),this._set("money",e["money-val"],String(t.money)),e["hud-bottom-left"].classList.toggle("low",t.health<=30&&t.alive);const r=t.helmet?"头盔 + 护甲":t.armor>0?"仅护甲":"无护甲";this._set("helmetTag",e["helmet-tag"],r),e["helmet-tag"].classList.toggle("on",t.helmet),this._set("weaponName",e["weapon-name"],t.weaponName),this._set("ammoMag",e["ammo-mag"],String(t.ammoMag)),this._set("ammoReserve",e["ammo-reserve"],String(t.ammoReserve)),e["ammo-row"].classList.toggle("low",t.ammoMag<=Math.max(1,Math.floor(t.magSize*.2))),this._set("slotPrimary",e["slot-primary"],t.primaryName?`<b>1</b> ${t.primaryName}`:"<b>1</b> 主武器","innerHTML"),e["slot-primary"].classList.toggle("empty",!t.primaryName),e["slot-primary"].classList.toggle("active",t.slot===1),e["slot-pistol"].classList.toggle("active",t.slot===2),this._set("slotHe",e["slot-he"],`<b>G</b> 手雷 ×${t.heCount}`,"innerHTML");const o=e.crosshair,a=t.showCrosshair&&t.alive&&!t.paused;if(o.classList.toggle("show",a),a){const h=Math.max(3,Math.min(46,t.spreadPx));this.cache.chGap!==h&&(this.cache.chGap=h,o.style.setProperty("--gap",`${h.toFixed(1)}px`))}e["scope-overlay"].classList.toggle("show",t.scope>.35&&t.alive),this._set("zone",e["radar-zone"],t.zone),e["low-ammo"].classList.toggle("show",t.lowAmmo&&t.alive&&!t.reloading&&!t.scoped),e["interact-hint"].classList.toggle("show",!!t.interactHint&&t.alive);const l=e["progress-wrap"];l.classList.toggle("show",!!t.progress),t.progress&&(this._set("progLabel",e["progress-label"],t.progress.label),this._set("progHint",e["progress-hint"],t.progress.hint),l.classList.toggle("defuse",!!t.progress.defuse),e["progress-fill"].style.width=`${Math.round(Math.max(0,Math.min(1,t.progress.value))*100)}%`),e["spectate-box"].classList.toggle("show",!!t.spectatingName),t.spectatingName&&this._set("specName",e["spectate-name"],t.spectatingName),this.buyOpen&&(this._set("buyMoney",e["buy-money"],String(t.money)),this.setBuyTime(t.buyTime))}}const _h="sandstorm-protocol-settings-v1";function lv(){const s={...vc};try{const t=localStorage.getItem(_h);if(t){const e=JSON.parse(t);for(const n of Object.keys(vc))n in e&&(s[n]=e[n])}}catch{}return xi[s.difficulty]||(s.difficulty="regular"),["low","medium","high","ultra"].includes(s.quality)||(s.quality="high"),s.sensitivity=be(Number(s.sensitivity)||1,.2,3),s.fov=be(Number(s.fov)||78,60,100),s.volume=be(Number(s.volume),0,1),s.adaptive=s.adaptive!==!1,s}function ws(){return new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0)))}const cv={crate:"wood",barrel:"metal",truck:"metal",roof:"metal",pole:"metal",ground:"sand",sandbag:"stone",lowwall:"stone",wall:"stone"};class hv{constructor(){this.canvas=document.getElementById("game-canvas"),this.settings=lv(),this.params=new URLSearchParams(location.search),this.noLock=this.params.has("nolock"),this.autostart=this.params.has("autostart"),this.audio=new Dg,this.audio.setVolume(this.settings.volume),this.input=new Pg,this.input.locked=!1,this.state="loading",this.prevState="menu",this.time=0,this.menuT=0,this.menuReady=!1,this.transitioning=!1,this.difficulty=xi[this.settings.difficulty]||xi.regular,this.plantTime=fe.plantTime,this.defuseTime=fe.defuseTime,this.scoreCT=0,this.scoreT=0,this.roundNo=0,this.money=fe.startMoney,this.lossStreak={CT:0,T:0},this.stats={kills:0,deaths:0,headshots:0,damage:0,shots:0,hits:0},this.playerDiedThisRound=!0,this.roundTime=fe.roundTime,this.buyTimer=0,this.buyExpired=!1,this.phaseTime=0,this.roundWinner=null,this.roundReason="",this.lastTSite=null,this.tSite="A",this.roundOrdersIssued=!1,this.bomb={planted:!1,dropped:!1,state:"carried",timer:0,position:new C,carrier:null},this.bombBeepT=0,this.bombMesh=null,this.bombLed=null,this.defusing=!1,this.defuseT=0,this.defuseTickT=0,this.retakeCheckT=0,this.grenades=[],this.grenadeGeo=null,this.grenadeMat=null,this.shotCounter=0,this.lastPlayerWeapon=null,this.playerKillWeapon=null,this._lastHit=null,this._skipCheck=!1,this.spectateIndex=0,this.spectateName=null,this.damageFlash=0,this.nextRadioAt=0,this.renderScale=1,this.fpsFrames=0,this.fpsTime=0,this.fpsValue=60,this.fpsEl=document.getElementById("fps-counter"),this.radarT=0,this.sbT=0,this._lockTimer=null,this._lockFailCount=0,this.freeMouse=!1,this.lastFrame=performance.now(),this.botPlans=new Map,this.ctBots=[],this.tBots=[],this.allBotsArr=[],this.loop=this.loop.bind(this),window.addEventListener("resize",()=>{this.postfx&&this.applyRenderSize()}),document.addEventListener("pointerlockchange",()=>this.onPointerLockChange()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="live"&&!this.noLock&&this.pause()})}async boot(){this.ui=new av(this),this.ui.setScreen("loading"),this.ui.syncSettings(),this.ui.setLoading(.02,"正在初始化渲染器…"),await ws();let t;try{t=new dg({canvas:this.canvas,antialias:this.settings.quality==="low",powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(h){this.ui.setLoading(1,"无法初始化 WebGL2，请使用支持硬件加速的 Chrome / Edge 浏览器"),console.error(h);return}t.outputColorSpace=De,t.toneMapping=za,t.toneMappingExposure=1.09,t.shadowMap.enabled=!0,t.shadowMap.type=Oa,t.setClearColor(658189,1),this.renderer=t;const e=new Uu;e.fog=new qa(14070153,.0047),this.scene=e;const n=new tn(this.settings.fov,window.innerWidth/Math.max(1,window.innerHeight),.05,520);n.rotation.order="YXZ",e.add(n),this.camera=n;const i=new C(-.88,.31,.23).normalize(),r=new ql(16763276,3.55);r.position.copy(i).multiplyScalar(75),r.target.position.set(0,0,0),r.castShadow=!0,r.shadow.mapSize.set(1536,1536),r.shadow.camera.left=-33,r.shadow.camera.right=33,r.shadow.camera.top=33,r.shadow.camera.bottom=-33,r.shadow.camera.near=10,r.shadow.camera.far=150,r.shadow.bias=-9e-4,r.shadow.normalBias=.045,e.add(r),e.add(r.target),this.sun=r;const o=new wd(10336488,10714709,.92);e.add(o),this.hemi=o;const a=new ql(16767152,.34);a.position.set(.7,.35,-.6).multiplyScalar(40),e.add(a),this.fill=a;let l,c;try{const h=await bg(t,u=>{this.ui.setLoading(.05+u*.6,`正在加载写实材质 ${Math.round(u*100)}%`)});l=h.mats,c=h.skyTexture}catch(h){console.error(h),this.ui.setLoading(1,"材质加载失败，请刷新页面重试");return}this.mats=l,this.skyInfo=wg(e,c,t),this.ui.setLoading(.7,"正在构建沙漠城镇…"),await ws(),this.world=Rg(e,l),this.world.group.traverse(h=>{if(!h.isMesh)return;const u=h.material;if(u&&u.transparent){h.receiveShadow=!0;return}if(h.receiveShadow=!0,h.geometry){h.geometry.boundingBox||h.geometry.computeBoundingBox();const d=h.geometry.boundingBox;d&&d.max.y-d.min.y>.45&&(h.castShadow=!0)}}),this.ui.setLoading(.82,"正在部署战术小队…"),await ws(),this.effects=new Ig(e,n,this.audio),this.effects.setQuality(this.settings.quality),this.effects.onShake=h=>{this.player&&this.player.alive&&this.player.addShake(h*.5)},this.postfx=new Wg(t,e,n),this.postfx.setQuality(this.settings.quality),this.player=new Xg(n,this.world,this.audio,this.input),this.player.isPlayer=!0,this.player.name="你",this.player.team="CT",this.player.sensitivity=this.settings.sensitivity,this.player.setBaseFov(this.settings.fov),this.player.targetFov=this.settings.fov,this.weapons=new $g(n,this.player,l,this.audio,this.effects,this.input),this.weapons.setVisible(!1),this.ctBots=fg.map((h,u)=>new Tc({id:"ct"+u,name:h,team:"CT",index:u,game:this,world:this.world,audio:this.audio,effects:this.effects,mats:l,scene:e})),this.tBots=pg.map((h,u)=>new Tc({id:"t"+u,name:h,team:"T",index:u+4,game:this,world:this.world,audio:this.audio,effects:this.effects,mats:l,scene:e})),this.allBotsArr=[...this.ctBots,...this.tBots];for(const h of this.allBotsArr)h.hide(),h.group.traverse(u=>{u.isMesh&&(u.castShadow=!0)});this.grenadeGeo=new dn(.062,10,8),this.grenadeMat=new vn({color:3819056,roughness:.55,metalness:.55}),this.buildBombMesh(),this.bindCallbacks(),this.canvas.addEventListener("click",()=>{this.state==="live"&&!this.input.locked&&!this.noLock&&!this.freeMouse&&this.lockPointer()}),this.ui.setLoading(.95,"正在校准武器与界面…"),await ws(),this.ui.setLoading(1,"部署完成"),await ws(),this.applySettings(),this.enterMenu(),this.lastFrame=performance.now(),requestAnimationFrame(this.loop),this.autostart&&setTimeout(()=>{this.state==="menu"&&this.startFromMenu()},120)}buildBombMesh(){const t=new ze,e=new vn({color:12890762,roughness:.86,metalness:.05}),n=new vn({color:2303530,roughness:.85,metalness:.1}),i=new vn({color:1447963,roughness:.55,metalness:.35});for(let d=0;d<3;d++){const f=new re(new Ct(.085,.085,.21),e);f.position.set((d-1)*.092,.045,0),f.castShadow=!0,t.add(f)}const r=new re(new Ct(.3,.03,.24),n);r.position.set(0,.074,0),t.add(r);const o=new re(new Ct(.3,.03,.24),n);o.position.set(0,.02,0),t.add(o);const a=new re(new Ct(.13,.03,.12),i);a.position.set(.03,.1,.02),t.add(a);const l=new re(new Ct(.055,.008,.03),new un({color:4863255}));l.position.set(0,.118,.035),t.add(l);const c=new re(new dn(.015,8,6),new un({color:16722456}));c.position.set(.075,.12,.03),t.add(c);const h=new re(new Jt(.006,.006,.16,5),new vn({color:12071455,roughness:.7}));h.rotation.z=Math.PI/2,h.position.set(-.1,.095,.06),t.add(h);const u=new re(new Jt(.006,.006,.14,5),new vn({color:2903989,roughness:.7}));u.rotation.x=Math.PI/2,u.position.set(-.11,.09,.02),t.add(u),t.visible=!1,this.scene.add(t),this.bombMesh=t,this.bombLed=c}bindCallbacks(){const t=this.player;t.onDamage=(e,n)=>{if(this._lastHit={attacker:n.attacker||null,isHead:!!n.isHead,weapon:n.weapon||null},this.damageFlash=Math.min(1,this.damageFlash+.32+Math.min(.35,e/110)),n.fromPos){const i=n.fromPos.x-t.pos.x,r=n.fromPos.z-t.pos.z,o=-Math.sin(t.yaw),a=-Math.cos(t.yaw),l=Math.cos(t.yaw),c=-Math.sin(t.yaw),h=i*l+r*c,u=i*o+r*a,d=Math.atan2(h,u)*180/Math.PI;this.ui.damageDirection(d)}},t.onDeath=()=>{this.stats.deaths+=1;const e=this._lastHit||{},n=e.attacker,i=e.weapon||(n?Ze[n.weaponId||"ak"].short:"C4"),r=n?n.name:e.weapon?"你":"C4";this.ui.addKill({killer:r,victim:"你",weapon:i,headshot:!!e.isHead,killerTeam:"T",victimTeam:"CT",me:!1}),n&&n.team==="T"&&(n.kills+=1,n.money=Math.min(fe.maxMoney,n.money+300)),t.targetFov=t.baseFov,this.weapons.setVisible(!1),this.spectateIndex=0,this.spectateName=null,this.state==="live"&&this.ui.showBanner("K.I.A.","你已阵亡","正在观战队友 · 点击鼠标左键切换视角",2.8,!0),this.checkRoundEnd()},t.onFootstep=(e,n)=>{this.emitNoise(e,2.5+n*8)},this.weapons.onFire=(e,n)=>this.onPlayerFire(e,n),this.weapons.onDryFire=()=>{this.audio.dryFire()}}applySettings(){const t=this.settings;this.difficulty=xi[t.difficulty]||xi.regular,this.player&&(this.player.sensitivity=t.sensitivity,this.player.setBaseFov(t.fov),(this.state==="live"||this.state==="roundEnd")&&(this.player.targetFov=t.fov)),this.audio.setVolume(t.volume),this.postfx&&this.postfx.setQuality(t.quality),this.effects&&this.effects.setQuality(t.quality),this.sun&&(this.sun.castShadow=t.quality==="high"||t.quality==="ultra"),this.postfx&&this.applyRenderSize();try{localStorage.setItem(_h,JSON.stringify(t))}catch{}}applyRenderSize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix();const n=window.devicePixelRatio||1,i=this.settings.quality;let r=1;i==="low"?r=Math.min(n,1):i==="medium"?r=Math.min(n,1.15):i==="high"?r=Math.min(n,1.5):r=Math.min(n,2);const o=Math.max(.5,r*this.renderScale);this.postfx.setSize(t,e,o)}onPointerLockChange(){const t=document.pointerLockElement===this.canvas;if(this.noLock||this.freeMouse){this.input.locked=!0;return}this.input.locked=t,t?(this._lockFailCount=0,clearTimeout(this._lockTimer)):(this.input.reset(),this.state==="live"&&this.pause())}lockPointer(){if(this.noLock||this.freeMouse){this.input.locked=!0;return}try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}clearTimeout(this._lockTimer),this._lockTimer=setTimeout(()=>{this.state==="live"&&!this.input.locked&&(this._lockFailCount+=1,this._lockFailCount>=2?(this.freeMouse=!0,this.input.locked=!0,this.ui.toast("鼠标锁定不可用，已切换为自由鼠标模式（按 ESC 暂停）","warn",3600)):this.pause())},650)}pause(){this.state==="live"&&(this.prevState="live",this.state="paused",this.input.locked=!1,this.input.capture=!1,this.input.reset(),this.ui.setScoreboard(!1),this.ui.setScreen("pause"),this.ui.syncSettings(),this.audio.setAmbientLevel(.25),this.weapons.setVisible(!1),document.pointerLockElement===this.canvas&&document.exitPointerLock())}resume(){this.state==="paused"&&(this.audio.init(),this.audio.uiClick(),this.state="live",this.ui.setScreen("game"),this.weapons.setVisible(this.player.alive),this.audio.setAmbientLevel(.8),this.input.reset(),this.lockPointer())}enterMenu(){this.state="menu",this.prevState="menu",this.menuT=0,this.menuReady=!0,this.transitioning=!1,this.input.locked=!1,this.input.capture=!1,this.input.reset(),document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.weapons.setVisible(!1);for(const t of this.allBotsArr)t.hide();this.effects.reset(),this.clearGrenades(),this.bombMesh.visible=!1,this.bomb.planted=!1,this.bomb.dropped=!1,this.damageFlash=0,this.defusing=!1,this.defuseT=0,this.camera.fov=58,this.camera.updateProjectionMatrix(),this.postfx.setDamage(0),this.audio.setAmbientLevel(.85),this.ui.closeHelp(),this.ui.hideRoundOverlay(),this.ui.hideBanner(),this.ui.setScoreboard(!1),this.ui.setScreen("menu"),this.ui.syncSettings(),this.ui.fade(!1),this.resetFpsCounter()}resetMatch(){this.scoreCT=0,this.scoreT=0,this.roundNo=0,this.money=fe.startMoney,this.lossStreak={CT:0,T:0},this.stats={kills:0,deaths:0,headshots:0,damage:0,shots:0,hits:0},this.playerDiedThisRound=!0,this.roundTime=fe.roundTime,this.buyTimer=0,this.buyExpired=!1,this.phaseTime=0,this.roundWinner=null,this.lastTSite=null,this.roundOrdersIssued=!1,this.defusing=!1,this.defuseT=0,this.defuseTickT=0,this.shotCounter=0,this.lastPlayerWeapon=null,this.playerKillWeapon=null,this._lastHit=null,this.time=0,this.damageFlash=0,this.nextRadioAt=0,this.spectateIndex=0,this.spectateName=null,this.renderScale=1,this.bomb.planted=!1,this.bomb.dropped=!1,this.bomb.state="carried",this.bomb.timer=0,this.bomb.carrier=null,this.bombMesh.visible=!1,this.player.armor=0,this.player.helmet=!1,this.weapons.inventory.primary=null,this.weapons.heCount=0,this.weapons.refillAmmo();for(const t of this.allBotsArr)t.kills=0,t.deaths=0,t.money=fe.startMoney,t.carryingBomb=!1,t.hide();this.botPlans.clear(),this.clearGrenades(),this.effects.reset(),this.applyRenderSize(),this.resetFpsCounter()}startFromMenu(){!this.world||this.state!=="menu"||this.transitioning||(this.transitioning=!0,this.audio.init(),this.audio.setVolume(this.settings.volume),this.audio.uiClick(),this.ui.fade(!0),setTimeout(()=>{this.transitioning=!1,this.resetMatch(),this.startRound(),this.ui.fade(!1)},240))}restartMatch(){this.world&&(this.audio.init(),this.audio.setVolume(this.settings.volume),this.audio.uiClick(),this.ui.closeHelp(),this.ui.hideRoundOverlay(),this.ui.hideBanner(),this.ui.setScoreboard(!1),this.resetMatch(),this.startRound())}quitToMenu(){this.world&&(this.audio.uiClick(),this.enterMenu())}startRound(){this.roundNo+=1,this.roundTime=fe.roundTime,this.buyTimer=this.roundNo===1?fe.firstBuyTime:fe.buyTime,this.buyExpired=!1,this.roundOrdersIssued=!1,this.state="buy",this.prevState="live",this.phaseTime=0,this.bomb.planted=!1,this.bomb.dropped=!1,this.bomb.state="carried",this.bomb.timer=0,this.bomb.carrier=null,this.bombMesh.visible=!1,this.bombBeepT=0,this.defusing=!1,this.defuseT=0,this.defuseTickT=0,this.retakeCheckT=0,this.spectateIndex=0,this.spectateName=null,this.damageFlash=0,this.playerKillWeapon=null,this._lastHit=null,this._skipCheck=!1,this.clearGrenades(),this.effects.reset();const t=this.player;t.resetForRound(this.world.spawns.player),this.playerDiedThisRound&&(t.armor=0,t.helmet=!1),t.targetFov=t.baseFov,this.camera.fov=t.baseFov,this.camera.updateProjectionMatrix(),this.weapons.resetForRound(this.playerDiedThisRound,this.time),this.weapons.setVisible(!1),this.playerDiedThisRound=!1;const e=this.world.spawns;this.ctBots.forEach((i,r)=>{const o=e.ctBots[r];i.spawn(o,o.yaw),i.state="wait",i.holdYaw=o.yaw}),this.tBots.forEach((i,r)=>{const o=e.tBots[r];i.spawn(o,o.yaw),i.state="wait",i.holdYaw=o.yaw,i.carryingBomb=r===0});let n=Math.random()<.5?"A":"B";n===this.lastTSite&&Math.random()<.65&&(n=n==="A"?"B":"A"),this.lastTSite=n,this.tSite=n,this.botPlans.clear(),this.tBots.forEach((i,r)=>{this.botPlans.set(i,{route:e.tRoutes[n][r],idx:0,site:n,hold:e.tHoldOffsets[n][r],pickup:!1})}),this.ctBots.forEach((i,r)=>{this.botPlans.set(i,{holdYaw:e.ctHolds[r].yaw,site:e.ctHolds[r].site})}),this.audio.roundStart(),this.openBuyScreen(!0),this.updateBuyUI()}issueRoundOrders(){const t=this.world.spawns;this.ctBots.forEach((e,n)=>{const i=t.ctHolds[n],r=this.botPlans.get(e)||{};r.holdYaw=i.yaw,r.site=i.site,this.botPlans.set(e,r),e.moveTo(i.x,i.z,"ctHold")}),this.tBots.forEach(e=>{const n=this.botPlans.get(e);if(!n)return;n.idx=0,n.pickup=!1;const i=n.route[0];e.moveTo(i.x,i.z,"route")})}enterLiveFirstTime(){this.roundOrdersIssued||(this.roundOrdersIssued=!0,this.issueRoundOrders(),this.ui.showBanner(`第 ${this.roundNo} 回合`,"行动开始","守住 A / B 包点 · 消灭所有恐怖分子",2.8))}inBuyZone(){if(!this.world)return!1;const t=this.world.buyZone,e=this.player.pos;return e.x>=t.minX&&e.x<=t.maxX&&e.z>=t.minZ&&e.z<=t.maxZ}canBuyNow(){return!this.player.alive||!this.inBuyZone()?!1:this.state==="live"?this.buyTimer>0:this.state==="buy"?this.prevState==="roundEnd"?!0:this.buyTimer>0:this.state==="roundEnd"}isOwned(t){return t.kind==="armor"?this.player.helmet&&this.player.armor>=100:t.kind==="he"?this.weapons.heCount>=1:t.kind==="weapon"?!!(this.weapons.inventory.primary&&this.weapons.inventory.primary.id===t.weapon):!1}buySummary(){const t=this.weapons.inventory.primary,e=this.player.helmet?"头盔 + 护甲":this.player.armor>0?"仅护甲":"无护甲";return`当前：${t?Ze[t.id].name:"无主武器"} · ${e} · 手雷 ×${this.weapons.heCount}`}updateBuyUI(){if(!this.world)return;const t=Sr.map(r=>({def:r,id:r.id,owned:this.isOwned(r),affordable:this.money>=r.price}));let e=this.buyNotice||"仅在出生点购买阶段可购买 · 点击卡片或按数字键快速购买",n=this.buyNoticeType||"info";const i=this.prevState==="live"&&this.buyTimer<=0;!this.buyNotice&&this.prevState==="roundEnd"?(e="下一回合准备阶段 · 现在可以提前购买装备",n="info"):!this.buyNotice&&(this.buyExpired||i)&&(e="购买时间已结束 · 按 B 或 ESC 进入战斗",n="warn"),this.ui.renderBuy(this.money,t,e,n),this.ui.setBuyTime(this.prevState==="live"?Math.max(0,this.buyTimer):fe.buyTime),this.ui.setBuySummary(this.buySummary())}buyItem(t){if(!this.world)return;const e=Sr.find(i=>i.id===t);if(!e)return;const n=i=>{this.buyNotice=i,this.buyNoticeType="error",this.audio.denied(),this.updateBuyUI()};if(!this.canBuyNow()){n(this.inBuyZone()?"购买时间已结束，无法购买":"只能在自己出生点的购买区域内购买装备");return}if(this.isOwned(e)){n(`已拥有 ${e.name}`);return}if(this.money<e.price){n(`资金不足，还差 $${e.price-this.money}`);return}this.money-=e.price,e.kind==="armor"?(this.player.armor=100,this.player.helmet=!0):e.kind==="he"?this.weapons.heCount=Math.min(1,this.weapons.heCount+1):e.kind==="weapon"&&this.weapons.givePrimary(e.weapon,this.time),this.audio.buy(),this.buyNotice=`已购买：${e.name}（-$${e.price}）`,this.buyNoticeType="info",this.updateBuyUI(),this.ui.toast(`已购买 ${e.name}`,"good",1400)}openBuyScreen(t){if(!this.world)return;if(!t&&!(this.player.alive&&this.inBuyZone()&&(this.state==="roundEnd"||this.state==="live"&&this.buyTimer>0))){this.audio.denied(),this.ui.toast(this.inBuyZone()?"购买时间已结束，下回合开始时可再次购买":"只能在出生点购买区域内打开装备终端","warn",2e3);return}const e=this.state==="roundEnd";this.prevState=e?"roundEnd":"live",this.state="buy",this.buyNotice=null,this.buyNoticeType="info",this.input.capture=!1,this.input.locked=!1,this.input.reset(),this.ui.setScoreboard(!1),this.ui.setScreen("buy"),this.updateBuyUI(),document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.weapons.setVisible(!1)}closeBuy(){if(this.state!=="buy")return;this.audio.uiClick();const t=this.prevState;this.ui.setScreen("game"),t==="roundEnd"?(this.state="roundEnd",this.lockPointer()):(this.state="live",this.weapons.setVisible(this.player.alive),this.enterLiveFirstTime(),this.lockPointer())}updateBuy(t){this.prevState==="live"&&(this.buyTimer-=t,this.buyTimer<=0&&(this.buyTimer=0,this.buyExpired||(this.buyExpired=!0,this.audio.denied()))),this.updateBuyUI()}surfaceFor(t){return cv[t]||"stone"}emitNoise(t,e){for(const n of this.tBots){if(!n.alive)continue;Math.hypot(n.pos.x-t.x,n.pos.z-t.z)<e&&n.hearNoise(t)}}onPlayerFire(t,e){const n=this.camera;n.updateMatrixWorld(!0);const i=n.position.clone(),r=new C;n.getWorldDirection(r);const o=new C().setFromMatrixColumn(n.matrixWorld,0),a=new C().setFromMatrixColumn(n.matrixWorld,1),l=r.clone().addScaledVector(o,be(Hr(),-2.4,2.4)*e).addScaledVector(a,be(Hr(),-2.4,2.4)*e).normalize(),c=this.world.raycastWorld(i,l,200),h=c?c.t:200;let u=null,d="body",f=h;for(const m of this.tBots){if(!m.alive)continue;const p=m.hitTest(i,l,f);p&&p.t<f&&(u=m,d=p.part,f=p.t)}const g=i.clone().addScaledVector(l,u?f:c?c.t:90),x=this.weapons.getMuzzleWorld(new C);if(this.shotCounter+=1,this.shotCounter%(t.tracerEvery||1)===0&&this.effects.tracer(x,g,t.tracer||16766346),this.stats.shots+=1,this.emitNoise(i,32),u){let m=t.damage;if(f>t.falloffStart){const w=be((f-t.falloffStart)/(t.falloffStart*1.6),0,1);m*=mg(1,t.falloffMin,w)}this.playerKillWeapon=t.short,this.lastPlayerWeapon=t.short;const p=u.takeDamage(m,{part:d,armorPen:t.armorPen},this.player);this.stats.damage+=p.dealt,this.stats.hits+=1,this.effects.blood(g,l),this.audio.flesh(0,.8),this.audio.hitmarker(d==="head",p.killed),this.ui.hitmarker(d==="head",p.killed)}else c&&this.effects.impact(c.point,c.normal,this.surfaceFor(c.tag),{pan:0,volume:.85})}getEnemiesFor(t){if(t.team==="T"){const e=this.ctBots.filter(n=>n.alive);return this.player.alive&&e.push(this.player),e}return this.tBots.filter(e=>e.alive)}allBots(){return this.allBotsArr}onBotSpotted(t,e){if(t.team==="CT"&&e&&e.team==="T"&&(e.spottedUntil=this.time+3.2,this.time>this.nextRadioAt)){this.nextRadioAt=this.time+5.5;const n=this.world.getZone(e.pos.x,e.pos.z);this.ui.queueRadio(t.name,`发现敌人 · ${n}`,"CT")}}onBotArrived(t,e){if(this.state!=="live")return;const n=this.botPlans.get(t);if(t.team==="T")if(e==="route"){if(!n)return;if(n.idx+=1,n.idx<n.route.length){const i=n.route[n.idx];t.moveTo(i.x,i.z,"route")}else if(t.carryingBomb)t.startPlant();else{const i=n.hold;t.moveTo(i.x,i.z,"hold")}}else if(e==="hold")t.holdAt(n&&n.hold?n.hold.yaw:null);else if(e==="pickup")if(this.bomb.dropped&&t.alive){this.pickupBomb(t);const i=this.world.sites[this.tSite]||this.world.sites.A;t.moveTo(i.plant.x,i.plant.z,"plantSite")}else t.alive&&t.holdAt(null);else e==="plantSite"&&t.carryingBomb&&t.alive&&t.startPlant();else e==="ctHold"?t.holdAt(n&&n.holdYaw!=null?n.holdYaw:null):e==="defuse"&&(this.bomb.planted&&t.alive?t.startDefuse():t.alive&&t.holdAt(n&&n.holdYaw!=null?n.holdYaw:null))}onBotPlantProgress(t,e){}onBotPlanted(t){this.plantBomb(t)}onBotDefuseProgress(t,e){}onBotDefused(t){this.state==="live"&&this.roundWin("CT",`C4 已被 ${t.name} 成功拆除`)}onBotDeath(t,e,n){const i=e===this.player,r=i?"你":e&&e.name?e.name:e===null?"C4":"环境",o=i?"CT":e?e.team:"T",a=i?this.playerKillWeapon||"P-12":e&&e.weaponId?Ze[e.weaponId].short:"C4";if(this.ui.addKill({killer:r,victim:t.name,weapon:a,headshot:n==="head",killerTeam:o,victimTeam:t.team,me:i}),i){this.stats.kills+=1,n==="head"&&(this.stats.headshots+=1);const c=(Ze[this.weapons.currentId]||Ze.pistol).killReward||300;this.money=Math.min(fe.maxMoney,this.money+c),this.ui.toast(`击杀 ${t.name} · +$${c}`,"good",1300)}else e&&e.team==="T"&&e!==this.player&&(e.kills+=1,e.money=Math.min(fe.maxMoney,e.money+300));t.carryingBomb&&!this.bomb.planted&&this.dropBomb(t),this.checkRoundEnd()}plantBomb(t){const e=this.tSite,n=this.world.sites[e].plant;this.bomb.planted=!0,this.bomb.dropped=!1,this.bomb.state="planted",this.bomb.carrier=null,this.bomb.position.set(n.x,0,n.z),this.bomb.timer=fe.bombTime,this.bombBeepT=.35,this.retakeCheckT=.8,t&&(t.carryingBomb=!1),this.bombMesh.position.set(n.x,.02,n.z),this.bombMesh.visible=!0,this.bombLed.visible=!0,this.audio.bombPlanted(),this.ui.showBanner("C4 已安放",`${e} 包点`,`引爆倒计时 ${fe.bombTime} 秒 · 立即回防拆除`,3.4,!0),this.ui.queueRadio("指挥中心",`C4 已在 ${e} 包点安放，所有单位立即回防！`,"CT");for(const i of this.tBots)i.money=Math.min(fe.maxMoney,i.money+fe.plantReward)}pickupBomb(t){this.bomb.dropped=!1,this.bomb.state="carried",this.bomb.carrier=t,t.carryingBomb=!0,this.bombMesh.visible=!1}dropBomb(t){t.carryingBomb=!1,this.bomb.planted=!1,this.bomb.dropped=!0,this.bomb.state="dropped",this.bomb.carrier=null,this.bomb.position.set(t.pos.x,.08,t.pos.z),this.bombMesh.position.set(t.pos.x,.02,t.pos.z),this.bombMesh.visible=!0,this.bombLed.visible=!0;let e=null,n=1/0;for(const i of this.tBots){if(!i.alive||i===t)continue;const r=Math.hypot(i.pos.x-t.pos.x,i.pos.z-t.pos.z);r<n&&(n=r,e=i)}if(e){const i=this.botPlans.get(e);i&&(i.pickup=!0),e.moveTo(t.pos.x,t.pos.z,"pickup"),this.ui.queueRadio(e.name,"C4 掉落，正在回收！","T")}}orderCtRetake(){if(!this.bomb.planted)return;const t=this.bomb.position.x,e=this.bomb.position.z,n=this.ctBots.filter(i=>i.alive&&!i.defusing&&i.state!=="plant").map(i=>({b:i,d:Math.hypot(i.pos.x-t,i.pos.z-e)})).sort((i,r)=>i.d-r.d).slice(0,3);for(const{b:i}of n)i.defusing||i.moveTo(t,e,"defuse")}updateBomb(t,e){const n=this.bomb;if(n.planted){n.timer-=t;const i=n.timer>10?3:n.timer>5?7:15;if(this.bombLed.visible=Math.floor(e*i)%2===0,this.bombBeepT-=t,this.bombBeepT<=0){const r=n.timer>10?1:n.timer>5?.55:.22;this.bombBeepT=r,this.audio.bombBeep(n.timer<=10)}this.retakeCheckT-=t,this.retakeCheckT<=0&&(this.retakeCheckT=1.8,this.ctBots.some(o=>o.alive&&(o.state==="defuse"||o.tag==="defuse"&&(o.state==="move"||o.resumeState==="move")))||this.orderCtRetake()),n.timer<=0&&(n.timer=0,this.explodeBomb())}else if(n.dropped){for(const i of this.tBots)if(i.alive&&Math.hypot(i.pos.x-n.position.x,i.pos.z-n.position.z)<.95){this.pickupBomb(i);const r=this.world.sites[this.tSite]||this.world.sites.A;i.moveTo(r.plant.x,r.plant.z,"plantSite");break}}}explodeBomb(){const t=this.bomb,e=t.position.clone();t.planted=!1,t.state="exploded",this.bombMesh.visible=!1,this.damageFlash=1,this._skipCheck=!0,this.effects.explosion(e,15);const n=15,i=r=>18+540*Math.pow(Math.max(0,1-r/n),1.35);if(this.player.alive){const r=Math.hypot(this.player.pos.x-e.x,this.player.pos.y+1-e.y,this.player.pos.z-e.z);r<n&&this.player.takeDamage(i(r),{isExplosion:!0,fromPos:e})}for(const r of this.allBotsArr){if(!r.alive)continue;const o=Math.hypot(r.pos.x-e.x,.9-e.y,r.pos.z-e.z);o<n&&r.takeDamage(i(o),{isExplosion:!0,part:"body"},null)}this._skipCheck=!1,this.emitNoise(e,42),this.roundWin("T","C4 已引爆 · 目标区域被摧毁")}clearGrenades(){for(const t of this.grenades)this.scene.remove(t.mesh);this.grenades.length=0}throwGrenade(){if(!this.player.alive||this.weapons.heCount<=0||this.state!=="live")return;this.weapons.heCount-=1;const t=this.camera;t.updateMatrixWorld(!0);const e=new C;t.getWorldDirection(e);const n=new C().setFromMatrixColumn(t.matrixWorld,0),i=t.position.clone().addScaledVector(e,.45).addScaledVector(n,.22).add(new C(0,-.1,0)),r=e.clone().multiplyScalar(15.5).addScaledVector(n,1.1).add(new C(0,3.6,0)).addScaledVector(this.player.vel,.6),o=new re(this.grenadeGeo,this.grenadeMat);o.position.copy(i),o.castShadow=!0,this.scene.add(o),this.grenades.push({mesh:o,pos:i,vel:r,fuse:2.2,spin:new C(Wt(-10,10),Wt(-10,10),Wt(-10,10))}),this.audio.pin(),this.emitNoise(i,5)}updateGrenades(t){for(let e=this.grenades.length-1;e>=0;e--){const n=this.grenades[e];n.fuse-=t,n.vel.y-=15.5*t;const i=n.vel.length();if(i>1e-4){const r=n.vel.clone().multiplyScalar(1/i),o=i*t,a=this.world.raycastWorld(n.pos,r,o+.07);if(a){const l=a.normal;n.pos.copy(a.point).addScaledVector(l,.07);const c=n.vel.dot(l);c<0&&(n.vel.addScaledVector(l,-1.45*c),n.vel.multiplyScalar(.72),Math.abs(c)>1.6&&(this.audio.bounce(),this.effects.dustBurst(n.pos,2,14073239,.5)))}else n.pos.addScaledVector(n.vel,t)}n.pos.y<.07&&(n.pos.y=.07,n.vel.y<0&&(n.vel.y<-2&&this.audio.bounce(),n.vel.y=-n.vel.y*.38,n.vel.x*=.62,n.vel.z*=.62)),n.mesh.position.copy(n.pos),n.mesh.rotation.x+=n.spin.x*t,n.mesh.rotation.y+=n.spin.y*t,n.mesh.rotation.z+=n.spin.z*t,n.fuse<=0&&(this.scene.remove(n.mesh),this.grenades.splice(e,1),this.explodeGrenade(n.pos.clone()))}}explodeGrenade(t){this.effects.explosion(t,9),this.playerKillWeapon="M67 手雷";for(const e of this.tBots){if(!e.alive)continue;const n=Math.hypot(e.pos.x-t.x,e.pos.y+.9-t.y,e.pos.z-t.z);if(n<9.5){const i=18+165*Math.pow(Math.max(0,1-n/9.5),1.25);e.takeDamage(i,{isExplosion:!0,part:"body"},this.player)}}if(this.player.alive){const e=Math.hypot(this.player.pos.x-t.x,this.player.pos.y+1-t.y,this.player.pos.z-t.z);e<8.5&&(this._lastHit={attacker:null,isHead:!1,weapon:"M67 手雷"},this.player.takeDamage(18+135*Math.pow(Math.max(0,1-e/8.5),1.25),{isExplosion:!0,fromPos:t}))}this.emitNoise(t,36),this.checkRoundEnd()}checkRoundEnd(){if(this.state!=="live"||this._skipCheck)return;const t=this.player.alive||this.ctBots.some(n=>n.alive),e=this.tBots.some(n=>n.alive);t?!e&&!this.bomb.planted?this.roundWin("CT","恐怖分子已被全部消灭"):!e&&this.bomb.planted&&this.orderCtRetake():this.roundWin("T",this.bomb.planted?"反恐精英已被全部消灭 · C4 即将引爆":"反恐精英已被全部消灭")}roundWin(t,e){if(this.state!=="live")return;this.state="roundEnd",this.phaseTime=fe.roundEndTime,this.roundWinner=t,this.roundReason=e,t==="CT"?(this.scoreCT+=1,this.lossStreak.T+=1,this.lossStreak.CT=0):(this.scoreT+=1,this.lossStreak.CT+=1,this.lossStreak.T=0);const n=r=>{if(r===t)return fe.winReward;const o=this.lossStreak[r];return fe.lossBase+Math.min(fe.lossMaxBonus,Math.max(0,o-1)*fe.lossStep)},i=n("CT");this.money=Math.min(fe.maxMoney,this.money+i);for(const r of this.ctBots)r.money=Math.min(fe.maxMoney,r.money+n("CT"));for(const r of this.tBots)r.money=Math.min(fe.maxMoney,r.money+n("T"));this.playerDiedThisRound=!this.player.alive,this.player.targetFov=this.player.baseFov,this.defusing=!1,this.defuseT=0,this.spectateName=null,this.input.reset(),this.weapons.setVisible(!1),this.ui.setScoreboard(!1),this.ui.hideBanner(),this.ui.showRoundOverlay({winner:t,kicker:"回合结束",title:t==="CT"?"反恐精英获胜":"恐怖分子获胜",reason:e,scoreCT:this.scoreCT,scoreT:this.scoreT,count:this.phaseTime}),this.audio.roundEnd(t==="CT"),this.ui.toast(`回合结算：${t==="CT"?"获胜":"落败"} +$${i}`,t==="CT"?"good":"warn",2600)}updateRoundEnd(t){this.phaseTime-=t,this.ui.setRoundCount(this.phaseTime),this.player.update(t,!1),this.weapons.update(t,this.time,!1,!1),this.effects.update(t),this.world.updateDust(t,this.time,this.camera),this.damageFlash=Math.max(0,this.damageFlash-t*1.1),this.updateScoreboard(t),this.phaseTime<=0&&(this.scoreCT>=fe.roundsToWin||this.scoreT>=fe.roundsToWin||this.roundNo>=fe.maxRounds?this.endMatch():this.startRound())}endMatch(){const t=this.scoreCT>this.scoreT;this.state="matchEnd",this.weapons.setVisible(!1),this.input.reset(),this.input.locked=!1,this.input.capture=!1,document.pointerLockElement===this.canvas&&document.exitPointerLock();const e=this.stats.shots>0?Math.round(this.stats.hits/this.stats.shots*100):0;this.ui.hideRoundOverlay(),this.ui.hideBanner(),this.ui.setScoreboard(!1),this.ui.showMatchEnd({win:t,desc:t?"反恐精英成功守住了沙丘遗迹，C4 威胁已被解除。":"恐怖分子攻陷了包点，沙丘遗迹失守。",scoreCT:this.scoreCT,scoreT:this.scoreT,stats:[{value:this.stats.kills,label:"击杀"},{value:this.stats.headshots,label:"爆头"},{value:this.stats.deaths,label:"阵亡"},{value:Math.round(this.stats.damage),label:"造成伤害"},{value:`${e}%`,label:"命中率"},{value:this.roundNo,label:"回合数"}]}),this.audio.matchEnd(t)}handleGlobalKeys(){const t=this.input;if(this.state==="buy"){for(let e=0;e<Sr.length;e++)t.wasPressed("Digit"+(e+1))&&this.buyItem(Sr[e].id);(t.wasPressed("KeyB")||t.wasPressed("Escape"))&&(t.pressed.delete("KeyB"),t.pressed.delete("Escape"),this.closeBuy())}else this.state==="live"?t.wasPressed("Escape")&&(this.noLock||this.freeMouse)&&this.pause():this.state==="menu"&&t.wasPressed("Enter")&&this.menuReady&&!this.transitioning&&this.startFromMenu()}handlePlayerActions(t,e){const n=this.input,i=this.player;if(n.wasPressed("Space")&&i.alive&&i.jump(),!i.alive){(n.mouseWasPressed(0)||n.wasPressed("KeyE"))&&this.cycleSpectate();return}n.wasPressed("KeyR")&&this.weapons.startReload(e),n.wasPressed("Digit1")&&this.weapons.switchTo(1,e),n.wasPressed("Digit2")&&this.weapons.switchTo(2,e),n.wasPressed("KeyQ")&&this.weapons.toggleSlot(e),n.wasPressed("KeyG")&&this.throwGrenade(),n.wasPressed("KeyB")&&(this.player.alive&&this.inBuyZone()&&this.buyTimer>0?this.openBuyScreen(!1):(this.audio.denied(),this.ui.toast(this.inBuyZone()?"购买时间已结束，下回合开始时可再次购买":"只能在出生点购买区域内打开装备终端","warn",1900)))}cycleSpectate(){if(this.player.alive)return;const t=this.ctBots.filter(e=>e.alive);t.length&&(this.spectateIndex=(this.spectateIndex+1)%t.length)}updateSpectateCamera(){const t=this.ctBots.filter(l=>l.alive);if(!t.length){this.spectateName=null;return}this.spectateIndex>=t.length&&(this.spectateIndex=0);const e=t[this.spectateIndex];this.spectateName=e.name;const n=this.camera,i=-Math.sin(e.yaw),r=-Math.cos(e.yaw),o=Math.cos(e.yaw),a=-Math.sin(e.yaw);n.position.set(e.pos.x-i*.92+o*.26,1.86,e.pos.z-r*.92+a*.26),n.rotation.set(e.aimPitch*.82,e.yaw,0,"YXZ")}updateDefuse(t){const e=this.player,n=this.bomb;let i=!1;if(n.planted&&e.alive&&this.state==="live"&&Math.hypot(e.pos.x-n.position.x,e.pos.z-n.position.z)<2.35&&this.input.isDown("KeyE")&&(i=!0,this.defuseT+=t,this.defuseTickT-=t,this.defuseTickT<=0&&(this.defuseTickT=.34,this.audio.defuseTick()),this.defuseT>=this.defuseTime)){this.defuseT=0,this.defusing=!1,this.roundWin("CT","C4 已被你成功拆除");return}i||(this.defuseT=Math.max(0,this.defuseT-t*2.6)),this.defusing=i}updateLive(t){this.time+=t;const e=this.time,n=this.player;if(this.buyTimer>0&&(this.buyTimer-=t,this.buyTimer<=0&&(this.buyTimer=0,this.ui.toast("购买时间结束","warn",1500))),this.handlePlayerActions(t,e),this.state!=="live")return;const i=n.alive&&!this.input.isDown("Tab");n.update(t,n.alive),this.weapons.setVisible(n.alive),this.weapons.update(t,e,n.alive,i);for(const r of this.allBotsArr)r.update(t,e);this.updateBomb(t,e),this.updateGrenades(t),this.updateDefuse(t),n.alive||this.updateSpectateCamera(),!this.bomb.planted&&this.state==="live"&&(this.roundTime-=t,this.roundTime<=0&&(this.roundTime=0,this.roundWin("T","回合时间耗尽 · 目标未被拆除"))),this.effects.update(t),this.world.updateDust(t,e,this.camera),this.damageFlash=Math.max(0,this.damageFlash-t*1.15),this.updateScoreboard(t)}updateScoreboard(t){const e=this.input.isDown("Tab")&&(this.state==="live"||this.state==="roundEnd");this.ui.setScoreboard(e),e&&(this.sbT-=t,this.sbT<=0&&(this.sbT=.25,this.ui.updateScoreboard(this.buildScoreboard())))}buildScoreboard(){const t=this.weapons.inventory.primary,e=[{name:"你",me:!0,bomb:!1,kills:this.stats.kills,deaths:this.stats.deaths,money:this.money,weapon:t?Ze[t.id].short:"P-12",alive:this.player.alive}];for(const i of this.ctBots)e.push({name:i.name,me:!1,bomb:!1,kills:i.kills,deaths:i.deaths,money:i.money,weapon:Ze[i.weaponId].short,alive:i.alive});const n=this.tBots.map(i=>({name:i.name,me:!1,bomb:i.carryingBomb,kills:i.kills,deaths:i.deaths,money:i.money,weapon:Ze[i.weaponId].short,alive:i.alive}));return{roundNo:this.roundNo,scoreCT:this.scoreCT,scoreT:this.scoreT,ct:e,t:n}}updateHud(){if(!this.world)return;const t=this.player,e=this.weapons,n=this.bomb,i=e.getDef(),r=e.getSlotData(),o=this.state==="buy"||this.state==="live"&&this.buyTimer>0;let a,l=!1,c=`第 ${this.roundNo} 回合`;if(o){const m=this.state==="buy"?this.prevState==="live"?this.buyTimer:fe.buyTime:this.buyTimer;a=yc(Math.max(0,m)),l=m<=3.5,c=`第 ${this.roundNo} 回合 · 购买阶段`}else a=yc(Math.max(0,this.roundTime)),l=this.state==="live"&&!n.planted&&this.roundTime<=10;const h=t.fov*Math.PI/180,u=Math.tan(e.computeSpread())/Math.max(.05,Math.tan(h/2))*(window.innerHeight/2),f=n.planted&&t.alive&&this.state==="live"&&Math.hypot(t.pos.x-n.position.x,t.pos.z-n.position.z)<2.4&&!this.defusing;let g=null;if(this.defusing&&t.alive)g={label:"正在拆除 C4",hint:"按住 E 不放 · 松开将中断",defuse:!0,value:this.defuseT/this.defuseTime};else if(!t.alive){const m=this.ctBots.find(p=>p.alive&&p.defusing);m&&(g={label:`${m.name} 正在拆除 C4`,hint:"",defuse:!0,value:m.defuseT/this.defuseTime})}const x=!t.alive&&this.state==="live"&&this.spectateName?this.spectateName:null;this.ui.updateHud({timerText:a,timerUrgent:l,roundLabel:c,scoreCT:this.scoreCT,scoreT:this.scoreT,bombPlanted:n.planted,bombTime:n.timer,aliveCT:[t.alive,...this.ctBots.map(m=>m.alive)],aliveT:this.tBots.map(m=>m.alive),health:t.health,armor:t.armor,money:this.money,helmet:t.helmet,weaponName:i.name,ammoMag:r.ammo,ammoReserve:r.reserve,magSize:i.mag,primaryName:e.inventory.primary?Ze[e.inventory.primary.id].short:null,slot:e.slot,heCount:e.heCount,showCrosshair:e.scopedAmount<.35,alive:t.alive,paused:this.state==="paused",spreadPx:u,scope:e.scopedAmount,zone:this.world.getZone(t.pos.x,t.pos.z),lowAmmo:r.ammo<=Math.max(1,Math.floor(i.mag*.2))&&r.reserve>0,reloading:e.reloading,scoped:e.scopedAmount>.35,interactHint:f,progress:g,spectatingName:x,buyTime:this.state==="buy"?this.prevState==="live"?this.buyTimer:fe.buyTime:0})}updateRadar(t){if(this.radarT-=t,this.radarT>0)return;this.radarT=1/30;const e=this.player,n=[];for(const i of this.ctBots)i.alive&&n.push({alive:!0,x:i.pos.x,z:i.pos.z,team:"CT",name:i.name,spotted:!1});for(const i of this.tBots){if(!i.alive)continue;(this.time<i.spottedUntil||!!i.visibleTarget)&&n.push({alive:!0,x:i.pos.x,z:i.pos.z,team:"T",name:i.name,spotted:!0})}this.ui.drawRadar({playerAlive:e.alive&&this.state!=="roundEnd",playerPos:e.pos,playerYaw:e.yaw,entities:n,bomb:{planted:this.bomb.planted,dropped:this.bomb.dropped,position:this.bomb.position}})}updateMenuCamera(){const t=this.menuT,e=t*.042+.7,n=this.camera;n.position.set(Math.cos(e)*20,16+Math.sin(t*.17)*.9,Math.sin(e)*13-2),n.lookAt(0,.8,-4),n.fov!==58&&(n.fov=58,n.updateProjectionMatrix())}resetFpsCounter(){this.fpsFrames=0,this.fpsTime=0,this.fpsValue=60,this.fpsEl&&(this.fpsEl.textContent="-- FPS",this.fpsEl.classList.remove("low"))}updateFps(t){if(this.fpsFrames+=1,this.fpsTime+=t,this.fpsTime>=1){const e=this.fpsFrames/this.fpsTime;this.fpsValue=e,this.fpsEl&&(this.fpsEl.textContent=`${Math.round(e)} FPS`,this.fpsEl.classList.toggle("low",e<40)),this.settings.adaptive&&(this.state==="live"||this.state==="buy")&&(e<50&&this.renderScale>.56?(this.renderScale=Math.max(.55,this.renderScale-.08),this.applyRenderSize()):e>76&&this.renderScale<1&&(this.renderScale=Math.min(1,this.renderScale+.04),this.applyRenderSize())),this.fpsFrames=0,this.fpsTime=0}}loop(t){requestAnimationFrame(this.loop);const e=Math.max(0,(t-this.lastFrame)/1e3);this.lastFrame=t;const n=be(e,0,.05);if(this.world){this.input.capture=this.state==="live"||this.state==="roundEnd";try{switch(this.handleGlobalKeys(),this.state){case"menu":{this.menuT+=n,this.updateMenuCamera(),this.world.updateDust(n,this.menuT,this.camera),this.effects.update(n),this.postfx.setDamage(0),this.postfx.render(n,this.menuT);break}case"buy":{this.updateBuy(n),this.updateHud(),this.updateRadar(n),this.postfx.setDamage(this.damageFlash),this.postfx.render(0,this.time);break}case"live":{this.updateLive(n),this.updateHud(),this.updateRadar(n);const i=this.player.alive?(1-this.player.health/100)*.22:.35;this.postfx.setDamage(Math.min(1,this.damageFlash+i)),this.postfx.render(n,this.time);break}case"roundEnd":{this.updateRoundEnd(n),this.updateHud(),this.updateRadar(n),this.postfx.setDamage(this.damageFlash),this.postfx.render(n,this.time);break}case"paused":case"matchEnd":{this.postfx.render(0,this.time);break}default:break}}catch(i){this._loopErrCount=(this._loopErrCount||0)+1,(!this._loopErrLogged||this._loopErrCount%300===1)&&(this._loopErrLogged=!0,console.error("frame error:",i))}finally{this.updateFps(e),this.input.endFrame()}}}}const Mh=new hv;window.__game=Mh;Mh.boot().catch(s=>{console.error(s);const t=document.getElementById("loading-text");t&&(t.textContent="初始化失败："+(s&&s.message?s.message:s))});

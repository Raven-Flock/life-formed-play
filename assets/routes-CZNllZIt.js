const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-Br-PD5i8.js","assets/BufferGeometryUtils-CCK58UVw.js"])))=>i.map(i=>d[i]);
import{a as e,c as t,n,o as r,r as i,s as a,t as o}from"./index-CytBzaLa.js";var s=n(`undo-2`,[[`path`,{d:`M9 14 4 9l5-5`,key:`102s5s`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11`,key:`f3b9sd`}]]),c=n(`volume-2`,[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`,key:`1q6k2b`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`,key:`ijwkga`}]]),l=n(`volume-x`,[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`line`,{x1:`22`,x2:`16`,y1:`9`,y2:`15`,key:`1ewh16`}],[`line`,{x1:`16`,x2:`22`,y1:`9`,y2:`15`,key:`5ykzw1`}]]),u=t(r()),d=`attached`,f=1e3,p=1001,m=1002,h=1003,g=1004,_=1005,v=1006,y=1007,b=1008,x=1009,S=1010,C=1011,w=1012,T=1013,E=1014,D=1015,O=1016,ee=1017,k=1018,te=1020,ne=35902,A=35899,re=1021,j=1022,ie=1023,ae=1026,oe=1027,se=1028,ce=1029,le=1030,ue=1031,de=1033,M=33776,fe=33777,pe=33778,me=33779,he=35840,ge=35841,_e=35842,ve=35843,ye=36196,be=37492,xe=37496,Se=37488,Ce=37489,we=37490,Te=37491,Ee=37808,De=37809,Oe=37810,ke=37811,Ae=37812,je=37813,Me=37814,Ne=37815,Pe=37816,Fe=37817,N=37818,Ie=37819,Le=37820,Re=37821,P=36492,ze=36494,F=36495,I=36283,Be=36284,Ve=36285,He=36286,Ue=2200,We=2201,Ge=2202,Ke=2300,qe=2301,Je=2302,Ye=2303,Xe=2400,Ze=2401,Qe=2402,$e=2500,et=2501,tt=3200,nt=3201,rt=`srgb`,it=`srgb-linear`,at=`linear`,ot=`srgb`,st=7680,ct=35044,lt=35048,ut=2e3;function dt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ft(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function pt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function mt(){let e=pt(`canvas`);return e.style.display=`block`,e}var ht={};function gt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _t(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=_t(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=_t(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vt(...e){let t=e.join(` `);t in ht||(ht[t]=!0,L(...e))}function yt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var bt={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},xt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},St=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ct=1234567,wt=Math.PI/180,Tt=180/Math.PI;function Et(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(St[e&255]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]+`-`+St[t&255]+St[t>>8&255]+`-`+St[t>>16&15|64]+St[t>>24&255]+`-`+St[n&63|128]+St[n>>8&255]+`-`+St[n>>16&255]+St[n>>24&255]+St[r&255]+St[r>>8&255]+St[r>>16&255]+St[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function Dt(e,t){return(e%t+t)%t}function Ot(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function kt(e,t,n){return e===t?0:(n-e)/(t-e)}function At(e,t,n){return(1-n)*e+n*t}function jt(e,t,n,r){return At(e,t,1-Math.exp(-n*r))}function Mt(e,t=1){return t-Math.abs(Dt(e,t*2)-t)}function Nt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ft(e,t){return e+Math.floor(Math.random()*(t-e+1))}function It(e,t){return e+Math.random()*(t-e)}function Lt(e){return e*(.5-Math.random())}function Rt(e){e!==void 0&&(Ct=e);let t=Ct+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zt(e){return e*wt}function Bt(e){return e*Tt}function Vt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ht(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ut(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Wt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Gt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function Kt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var qt={DEG2RAD:wt,RAD2DEG:Tt,generateUUID:Et,clamp:z,euclideanModulo:Dt,mapLinear:Ot,inverseLerp:kt,lerp:At,damp:jt,pingpong:Mt,smoothstep:Nt,smootherstep:Pt,randInt:Ft,randFloat:It,randFloatSpread:Lt,seededRandom:Rt,degToRad:zt,radToDeg:Bt,isPowerOfTwo:Vt,ceilPowerOfTwo:Ht,floorPowerOfTwo:Ut,setQuaternionFromProperEuler:Wt,normalize:Kt,denormalize:Gt},B=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yt.copy(this).projectOnVector(e),this.sub(Yt)}reflect(e){return this.sub(Yt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yt=new V,Xt=new Jt,H=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Zt.makeScale(e,t)),this}rotate(e){return vt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Zt.makeRotation(-e)),this}translate(e,t){return vt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Zt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zt=new H,Qt=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$t=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function en(){let e={enabled:!0,workingColorSpace:it,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=tn(e.r),e.g=tn(e.g),e.b=tn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nn(e.r),e.g=nn(e.g),e.b=nn(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?at:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return vt(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return vt(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[it]:{primaries:t,whitePoint:r,transfer:at,toXYZ:Qt,fromXYZ:$t,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rt},outputColorSpaceConfig:{drawingBufferColorSpace:rt}},[rt]:{primaries:t,whitePoint:r,transfer:ot,toXYZ:Qt,fromXYZ:$t,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rt}}}),e}var U=en();function tn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rn,an=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rn===void 0&&(rn=pt(`canvas`)),rn.width=e.width,rn.height=e.height;let t=rn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tn(t[e]/255)*255):t[e]=tn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},on=0,sn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:on++}),this.uuid=Et(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(cn(r[t].image)):e.push(cn(r[t]))}else e=cn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function cn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?an.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var ln=0,un=new V,dn=class e extends xt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=p,i=p,a=v,o=b,s=ie,c=x,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ln++}),this.uuid=Et(),this.name=``,this.source=new sn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(un).x}get height(){return this.source.getSize(un).y}get depth(){return this.source.getSize(un).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){L(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case f:e.x-=Math.floor(e.x);break;case p:e.x=e.x<0?0:1;break;case m:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case f:e.y-=Math.floor(e.y);break;case p:e.y=e.y<0?0:1;break;case m:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null,dn.DEFAULT_MAPPING=300,dn.DEFAULT_ANISOTROPY=1;var fn=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pn=class extends xt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:v,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fn(0,0,e,t),this.scissorTest=!1,this.viewport=new fn(0,0,e,t),this.textures=[];let r=new dn({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:v,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mn=class extends pn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hn=class extends dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=h,this.minFilter=h,this.wrapR=p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gn=class extends dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=h,this.minFilter=h,this.wrapR=p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_n.setFromMatrixColumn(e,0).length(),i=1/_n.setFromMatrixColumn(e,1).length(),a=1/_n.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yn,e,bn)}lookAt(e,t,n){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),xn.crossVectors(n,Cn),xn.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),xn.crossVectors(n,Cn)),xn.normalize(),Sn.crossVectors(Cn,xn),r[0]=xn.x,r[4]=Sn.x,r[8]=Cn.x,r[1]=xn.y,r[5]=Sn.y,r[9]=Cn.y,r[2]=xn.z,r[6]=Sn.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],re=r[7],j=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*re,i[8]=a*C+o*D+s*te+c*j,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*re,i[9]=l*C+u*D+d*te+f*j,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*re,i[10]=p*C+m*D+h*te+g*j,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*re,i[11]=_*C+v*D+y*te+b*j,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_n.set(r[0],r[1],r[2]).length(),o=_n.set(r[4],r[5],r[6]).length(),s=_n.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vn.copy(this);let c=1/a,l=1/o,u=1/s;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=l,vn.elements[5]*=l,vn.elements[6]*=l,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,t.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ut,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ut,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_n=new V,vn=new W,yn=new V(0,0,0),bn=new V(1,1,1),xn=new V,Sn=new V,Cn=new V,wn=new W,Tn=new Jt,En=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tn.setFromEuler(this),this.setFromQuaternion(Tn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER=`XYZ`;var Dn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},On=0,kn=new V,An=new Jt,jn=new W,Mn=new V,Nn=new V,Pn=new V,Fn=new Jt,In=new V(1,0,0),Ln=new V(0,1,0),Rn=new V(0,0,1),zn={type:`added`},Bn={type:`removed`},Vn={type:`childadded`,child:null},Hn={type:`childremoved`,child:null},Un=class e extends xt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:On++}),this.uuid=Et(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new En,r=new Jt,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new H}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return An.setFromAxisAngle(e,t),this.quaternion.multiply(An),this}rotateOnWorldAxis(e,t){return An.setFromAxisAngle(e,t),this.quaternion.premultiply(An),this}rotateX(e){return this.rotateOnAxis(In,e)}rotateY(e){return this.rotateOnAxis(Ln,e)}rotateZ(e){return this.rotateOnAxis(Rn,e)}translateOnAxis(e,t){return kn.copy(e).applyQuaternion(this.quaternion),this.position.add(kn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(In,e)}translateY(e){return this.translateOnAxis(Ln,e)}translateZ(e){return this.translateOnAxis(Rn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mn.copy(e):Mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Nn,Mn,this.up):jn.lookAt(Mn,Nn,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),An.setFromRotationMatrix(jn),this.quaternion.premultiply(An.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zn),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bn),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zn),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,e,Pn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,Fn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Un.DEFAULT_UP=new V(0,1,0),Un.DEFAULT_MATRIX_AUTO_UPDATE=!0,Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=class extends Un{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Gn={type:`move`},Kn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Yn={h:0,s:0,l:0};function Xn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,U.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=U.workingColorSpace){return this.r=e,this.g=t,this.b=n,U.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=U.workingColorSpace){if(e=Dt(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Xn(i,r,e+1/3),this.g=Xn(i,r,e),this.b=Xn(i,r,e-1/3)}return U.colorSpaceToWorking(this,r),this}setStyle(e,t=rt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let n=qn[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}copyLinearToSRGB(e){return this.r=nn(e.r),this.g=nn(e.g),this.b=nn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return U.workingToColorSpace(Zn.copy(this),e),Math.round(z(Zn.r*255,0,255))*65536+Math.round(z(Zn.g*255,0,255))*256+Math.round(z(Zn.b*255,0,255))}getHexString(e=rt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=U.workingColorSpace){U.workingToColorSpace(Zn.copy(this),t);let n=Zn.r,r=Zn.g,i=Zn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=U.workingColorSpace){return U.workingToColorSpace(Zn.copy(this),t),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=rt){U.workingToColorSpace(Zn.copy(this),e);let t=Zn.r,n=Zn.g,r=Zn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Yn);let n=At(Jn.h,Yn.h,t),r=At(Jn.s,Yn.s,t),i=At(Jn.l,Yn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new G;G.NAMES=qn;var Qn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},$n=class extends Un{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},er=new V,tr=new V,nr=new V,rr=new V,ir=new V,ar=new V,or=new V,sr=new V,cr=new V,lr=new V,ur=new fn,dr=new fn,fr=new fn,pr=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),er.subVectors(e,t),r.cross(er);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){er.subVectors(r,t),tr.subVectors(n,t),nr.subVectors(e,t);let a=er.dot(er),o=er.dot(tr),s=er.dot(nr),c=tr.dot(tr),l=tr.dot(nr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rr)!==null&&rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,rr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,rr.x),s.addScaledVector(a,rr.y),s.addScaledVector(o,rr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ur.setScalar(0),dr.setScalar(0),fr.setScalar(0),ur.fromBufferAttribute(e,t),dr.fromBufferAttribute(e,n),fr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ur,i.x),a.addScaledVector(dr,i.y),a.addScaledVector(fr,i.z),a}static isFrontFacing(e,t,n,r){return er.subVectors(n,t),tr.subVectors(e,t),er.cross(tr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return er.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),er.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ir.subVectors(r,n),ar.subVectors(i,n),sr.subVectors(e,n);let s=ir.dot(sr),c=ar.dot(sr);if(s<=0&&c<=0)return t.copy(n);cr.subVectors(e,r);let l=ir.dot(cr),u=ar.dot(cr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ir,a);lr.subVectors(e,i);let f=ir.dot(lr),p=ar.dot(lr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ar,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return or.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(or,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ir,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,gr):gr.fromBufferAttribute(r,t),gr.applyMatrix4(e.matrixWorld),this.expandByPoint(gr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gr),gr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),Tr.subVectors(this.max,wr),vr.subVectors(e.a,wr),yr.subVectors(e.b,wr),br.subVectors(e.c,wr),xr.subVectors(yr,vr),Sr.subVectors(br,yr),Cr.subVectors(vr,br);let t=[0,-xr.z,xr.y,0,-Sr.z,Sr.y,0,-Cr.z,Cr.y,xr.z,0,-xr.x,Sr.z,0,-Sr.x,Cr.z,0,-Cr.x,-xr.y,xr.x,0,-Sr.y,Sr.x,0,-Cr.y,Cr.x,0];return!Or(t,vr,yr,br,Tr)||(t=[1,0,0,0,1,0,0,0,1],!Or(t,vr,yr,br,Tr))?!1:(Er.crossVectors(xr,Sr),t=[Er.x,Er.y,Er.z],Or(t,vr,yr,br,Tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hr=[new V,new V,new V,new V,new V,new V,new V,new V],gr=new V,_r=new mr,vr=new V,yr=new V,br=new V,xr=new V,Sr=new V,Cr=new V,wr=new V,Tr=new V,Er=new V,Dr=new V;function Or(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Dr.fromArray(e,a);let o=i.x*Math.abs(Dr.x)+i.y*Math.abs(Dr.y)+i.z*Math.abs(Dr.z),s=t.dot(Dr),c=n.dot(Dr),l=r.dot(Dr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var kr=new V,Ar=new B,jr=0,K=class extends xt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ct,this.updateRanges=[],this.gpuType=D,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix4(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyNormalMatrix(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.transformDirection(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),r=Kt(r,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},Mr=class extends K{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Nr=class extends K{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Pr=class extends K{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fr=new mr,Ir=new V,Lr=new V,Rr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Fr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ir,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Lr)),this.expandByPoint(Ir.copy(e.center).sub(Lr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zr=0,Br=new W,Vr=new Un,Hr=new V,Ur=new mr,Wr=new mr,Gr=new V,Kr=class e extends xt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zr++}),this.uuid=Et(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(dt(e)?Nr:Mr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Br.makeRotationFromQuaternion(e),this.applyMatrix4(Br),this}rotateX(e){return Br.makeRotationX(e),this.applyMatrix4(Br),this}rotateY(e){return Br.makeRotationY(e),this.applyMatrix4(Br),this}rotateZ(e){return Br.makeRotationZ(e),this.applyMatrix4(Br),this}translate(e,t,n){return Br.makeTranslation(e,t,n),this.applyMatrix4(Br),this}scale(e,t,n){return Br.makeScale(e,t,n),this.applyMatrix4(Br),this}lookAt(e){return Vr.lookAt(e),Vr.updateMatrix(),this.applyMatrix4(Vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Pr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ur.setFromBufferAttribute(n),this.morphTargetsRelative?(Gr.addVectors(this.boundingBox.min,Ur.min),this.boundingBox.expandByPoint(Gr),Gr.addVectors(this.boundingBox.max,Ur.max),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(Ur.min),this.boundingBox.expandByPoint(Ur.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Ur.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Wr.setFromBufferAttribute(n),this.morphTargetsRelative?(Gr.addVectors(Ur.min,Wr.min),Ur.expandByPoint(Gr),Gr.addVectors(Ur.max,Wr.max),Ur.expandByPoint(Gr)):(Ur.expandByPoint(Wr.min),Ur.expandByPoint(Wr.max))}Ur.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Gr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Gr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Gr.fromBufferAttribute(a,t),o&&(Hr.fromBufferAttribute(e,t),Gr.add(Hr)),r=Math.max(r,n.distanceToSquared(Gr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new K(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let c=new V,l=new V,u=new V,d=new B,f=new B,p=new B,m=new V,h=new V;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new V,y=new V,b=new V,x=new V;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new K(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gr.fromBufferAttribute(e,t),Gr.normalize(),e.setXYZ(t,Gr.x,Gr.y,Gr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new K(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ct,this.updateRanges=[],this.version=0,this.uuid=Et()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Et()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Et()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Jr=new V,Yr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix4(e),this.setXYZ(t,Jr.x,Jr.y,Jr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyNormalMatrix(e),this.setXYZ(t,Jr.x,Jr.y,Jr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.transformDirection(e),this.setXYZ(t,Jr.x,Jr.y,Jr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),r=Kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),r=Kt(r,this.array),i=Kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){gt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new K(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xr=new V,Zr=new V,Qr=new H,$r=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Xr.subVectors(n,t).cross(Zr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qr.getNormalMatrix(e),r=this.coplanarPoint(Xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ei=0,ti=class extends xt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=Et(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=st,this.stencilZFail=st,this.stencilZPass=st,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){L(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new $r().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ni=class extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ri,ii=new V,ai=new V,oi=new V,si=new B,ci=new B,li=new W,ui=new V,di=new V,fi=new V,pi=new B,mi=new B,hi=new B,gi=class extends Un{constructor(e=new ni){if(super(),this.isSprite=!0,this.type=`Sprite`,ri===void 0){ri=new Kr;let e=new qr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ri.setIndex([0,1,2,0,2,3]),ri.setAttribute(`position`,new Yr(e,3,0,!1)),ri.setAttribute(`uv`,new Yr(e,2,3,!1))}this.geometry=ri,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ai.setFromMatrixScale(this.matrixWorld),li.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ai.multiplyScalar(-oi.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;_i(ui.set(-.5,-.5,0),oi,a,ai,r,i),_i(di.set(.5,-.5,0),oi,a,ai,r,i),_i(fi.set(.5,.5,0),oi,a,ai,r,i),pi.set(0,0),mi.set(1,0),hi.set(1,1);let o=e.ray.intersectTriangle(ui,di,fi,!1,ii);if(o===null&&(_i(di.set(-.5,.5,0),oi,a,ai,r,i),mi.set(0,1),o=e.ray.intersectTriangle(ui,fi,di,!1,ii),o===null))return;let s=e.ray.origin.distanceTo(ii);s<e.near||s>e.far||t.push({distance:s,point:ii.clone(),uv:pr.getInterpolation(ii,ui,di,fi,pi,mi,hi,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _i(e,t,n,r,i,a){si.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ci.copy(si):(ci.x=a*si.x-i*si.y,ci.y=i*si.x+a*si.y),e.copy(t),e.x+=ci.x,e.y+=ci.y,e.applyMatrix4(li)}var vi=new V,yi=new V,bi=new V,xi=new V,Si=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yi.copy(e).add(t).multiplyScalar(.5),bi.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(yi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bi),o=xi.dot(this.direction),s=-xi.dot(bi),c=xi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yi).addScaledVector(bi,d),f}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),r=vi.dot(vi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let re=S/w,j=C/w,ie=1/w,ae=T-re*D,oe=E-j*D,se=O-re*k,ce=ee-j*k,le=te-re*A,ue=ne-j*A,de=le*ce-ue*se,M=ae*ue-oe*le,fe=se*oe-ce*ae;if(r){if(de<0||M<0||fe<0)return null}else if((de<0||M<0||fe<0)&&(de>0||M>0||fe>0))return null;let pe=de+M+fe;if(pe===0)return null;let me=ie*(de*D+M*k+fe*A);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ci=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wi=new W,Ti=new Si,Ei=new Rr,Di=new V,Oi=new V,ki=new V,Ai=new V,ji=new V,Mi=new V,Ni=new V,Pi=new V,q=class extends Un{constructor(e=new Kr,t=new Ci){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Mi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ji.fromBufferAttribute(s,e),a?Mi.addScaledVector(ji,r):Mi.addScaledVector(ji.sub(t),r))}t.add(Mi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ei.copy(n.boundingSphere),Ei.applyMatrix4(i),Ti.copy(e.ray).recast(e.near),!(Ei.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Ei,Di)===null||Ti.origin.distanceToSquared(Di)>(e.far-e.near)**2))&&(wi.copy(i).invert(),Ti.copy(e.ray).applyMatrix4(wi),(n.boundingBox===null||Ti.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ii(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ii(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ii(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ii(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Fi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Pi.copy(s),Pi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Pi);return l<n.near||l>n.far?null:{distance:l,point:Pi.clone(),object:e}}function Ii(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Oi),e.getVertexPosition(c,ki),e.getVertexPosition(l,Ai);let u=Fi(e,t,n,r,Oi,ki,Ai,Ni);if(u){let e=new V;pr.getBarycoord(Ni,Oi,ki,Ai,e),i&&(u.uv=pr.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=pr.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=pr.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};pr.getNormal(Oi,ki,Ai,t.normal),u.face=t,u.barycoord=e}return u}var Li=new fn,Ri=new fn,zi=new fn,Bi=new fn,Vi=new W,Hi=new V,Ui=new Rr,Wi=new W,Gi=new Si,Ki=class extends q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=d,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Hi),this.boundingBox.expandByPoint(Hi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Hi),this.boundingSphere.expandByPoint(Hi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ui.copy(this.boundingSphere),Ui.applyMatrix4(r),e.ray.intersectsSphere(Ui)!==!1&&(Wi.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(Wi),(this.boundingBox===null||Gi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Gi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new fn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ri.fromBufferAttribute(r.attributes.skinIndex,e),zi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Li.copy(t),t.set(0,0,0,0)):(Li.set(...t,1),t.set(0,0,0)),Li.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=zi.getComponent(e);if(r!==0){let i=Ri.getComponent(e);Vi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Bi.copy(Li).applyMatrix4(Vi),r)}}return t.isVector4&&(t.w=Li.w),t.applyMatrix4(this.bindMatrixInverse)}},qi=class extends Un{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ji=class extends dn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=h,l=h,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yi=new W,Xi=new W,Zi=class e{constructor(e=[],t=[]){this.uuid=Et(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Xi;Yi.multiplyMatrices(i,t[r]),Yi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ji(t,e,e,ie,D);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new qi),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Qi=class extends K{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$i=new W,ea=new W,ta=[],na=new mr,ra=new W,ia=new q,aa=new Rr,oa=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ra)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),na.copy(e.boundingBox).applyMatrix4($i),this.boundingBox.union(na)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),aa.copy(e.boundingSphere).applyMatrix4($i),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),e.ray.intersectsSphere(aa)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,$i),ea.multiplyMatrices(n,$i),ia.matrixWorld=ea,ia.raycast(e,ta);for(let e=0,n=ta.length;e<n;e++){let n=ta[e];n.instanceId=i,n.object=this,t.push(n)}ta.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(r*this.count),r,this.count,se,D));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sa=new Rr,ca=new B(.5,.5),la=new V,ua=class{constructor(e=new $r,t=new $r,n=new $r,r=new $r,i=new $r,a=new $r){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ut,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sa)}intersectsSprite(e){return sa.center.set(0,0,0),sa.radius=.7071067811865476+ca.distanceTo(e.center),sa.applyMatrix4(e.matrixWorld),this.intersectsSphere(sa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(la.x=r.normal.x>0?e.max.x:e.min.x,la.y=r.normal.y>0?e.max.y:e.min.y,la.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},da=new W,fa=class e{constructor(){this.coordinateSystem=ut,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];da.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ua),n[e].setFromProjectionMatrix(da,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ua),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function pa(e,t){return e-t}function ma(e,t){return e.z-t.z}function ha(e,t){return t.z-e.z}var ga=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},_a=new W,va=new G(1,1,1),ya=new ua,ba=new fa,xa=new mr,Sa=new Rr,Ca=new V,wa=new V,Ta=new V,Ea=new ga,Da=new q,Oa=[];function ka(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function Aa(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var ja=class extends q{constructor(e,t,n=t*2,r){super(new Kr,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Ji(new Float32Array(e*e*4),e,e,ie,D);this._matricesTexture=t}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Ji(new Uint32Array(e*e),e,e,ce,E);this._indirectTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Ji(new Float32Array(e*e*4).fill(1),e,e,ie,D);t.colorSpace=U.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new K(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new K(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mr);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,_a),this.getBoundingBoxAt(r,xa).applyMatrix4(_a),e.union(xa)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,_a),this.getBoundingSphereAt(r,Sa).applyMatrix4(_a),e.union(Sa)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(pa),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;_a.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(va.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex();if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);let o;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(pa),o=this._availableGeometryIds.shift(),i[o]=r):(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);ka(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new mr,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(Ca.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new Rr;this.getBoundingBoxAt(e,xa),xa.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),Ca.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(Ca))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(pa);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);Aa(this._multiDrawCounts,r),Aa(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,s=this._colorsTexture;a.dispose(),this._initIndirectTexture(),Aa(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),Aa(o.image.data,this._matricesTexture.image.data),s&&(s.dispose(),this._initColorsTexture(),Aa(s.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Kr,this._initializeGeometry(r));let i=this.geometry;r.index&&Aa(r.index.array,i.index.array);for(let e in r.attributes)Aa(r.attributes[e].array,i.attributes[e].array)}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;Da.material=this.material,Da.geometry.index=a.index,Da.geometry.attributes=a.attributes,Da.geometry.boundingBox===null&&(Da.geometry.boundingBox=new mr),Da.geometry.boundingSphere===null&&(Da.geometry.boundingSphere=new Rr);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];Da.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,Da.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,Da.geometry.boundingBox),this.getBoundingSphereAt(o,Da.geometry.boundingSphere),Da.raycast(e,Oa);for(let e=0,n=Oa.length;e<n;e++){let n=Oa[e];n.object=this,n.batchId=a,t.push(n)}Oa.length=0}Da.material=null,Da.geometry.index=null,Da.geometry.attributes={},Da.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,r,i){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=r.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,s=1;i.wireframe&&(s=2,o=r.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,d=this._geometryInfo,f=this.perObjectFrustumCulled,p=this._indirectTexture,m=p.image.data,h=n.isArrayCamera?ba:ya;f&&(n.isArrayCamera?h.setFromArrayCamera(n):(_a.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),h.setFromProjectionMatrix(_a,n.coordinateSystem,n.reversedDepth)));let g=0;if(this.sortObjects){_a.copy(this.matrixWorld).invert(),Ca.setFromMatrixPosition(n.matrixWorld).applyMatrix4(_a),wa.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(_a);for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex;this.getMatrixAt(e,_a),this.getBoundingSphereAt(t,Sa).applyMatrix4(_a);let n=!1;if(f&&(n=!h.intersectsSphere(Sa)),!n){let n=d[t],r=Ta.subVectors(Sa.center,Ca).dot(wa);Ea.push(n.start,n.count,r,e)}}let e=Ea.list,t=this.customSort;t===null?e.sort(i.transparent?ha:ma):t.call(this,e,n);for(let t=0,n=e.length;t<n;t++){let n=e[t];l[g]=n.start*o*s,u[g]=n.count*s,m[g]=n.index,g++}Ea.reset()}else for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex,n=!1;if(f&&(this.getMatrixAt(e,_a),this.getBoundingSphereAt(t,Sa).applyMatrix4(_a),n=!h.intersectsSphere(Sa)),!n){let n=d[t];l[g]=n.start*o*s,u[g]=n.count*s,m[g]=e,g++}}p.needsUpdate=!0,this._multiDrawCount=g,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeShadow(e,t,n,r,i,a){this.onBeforeRender(e,null,r,i,a)}},Ma=class extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Na=new V,Pa=new V,Fa=new W,Ia=new Si,La=new Rr,Ra=new V,za=new V,Ba=class extends Un{constructor(e=new Kr,t=new Ma){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Na.fromBufferAttribute(t,e-1),Pa.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Na.distanceTo(Pa);e.setAttribute(`lineDistance`,new Pr(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),La.radius+=i,e.ray.intersectsSphere(La)===!1)return;Fa.copy(r).invert(),Ia.copy(e.ray).applyMatrix4(Fa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Va(this,e,Ia,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Va(this,e,Ia,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Va(this,e,Ia,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Va(this,e,Ia,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Va(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Na.fromBufferAttribute(s,i),Pa.fromBufferAttribute(s,a),n.distanceSqToSegment(Na,Pa,Ra,za)>r)return;Ra.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ra);if(!(c<t.near||c>t.far))return{distance:c,point:za.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ha=new V,Ua=new V,Wa=class extends Ba{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ha.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ha.distanceTo(Ua);e.setAttribute(`lineDistance`,new Pr(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ga=class extends Ba{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Ka=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qa=new W,Ja=new Si,Ya=new Rr,Xa=new V,Za=class extends Un{constructor(e=new Kr,t=new Ka){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Ya.radius+=i,e.ray.intersectsSphere(Ya)===!1)return;qa.copy(r).invert(),Ja.copy(e.ray).applyMatrix4(qa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Xa.fromBufferAttribute(l,n),Qa(Xa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Xa.fromBufferAttribute(l,a),Qa(Xa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Qa(e,t,n,r,i,a,o){let s=Ja.distanceSqToPoint(e);if(s<n){let n=new V;Ja.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $a=class extends dn{constructor(e,t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},eo=class extends $a{constructor(e,t,n,r,i,a){super(e,t,n,i,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=p,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},to=class extends $a{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,301),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},no=class extends dn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ro=class extends dn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},io=class extends dn{constructor(e,t,n=E,r,i,a,o=h,s=h,c,l=ae,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ao=class extends io{constructor(e,t=E,n=301,r,i,a=h,o=h,s,c=ae){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oo=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},so=class e extends Kr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Pr(c,3)),this.setAttribute(`normal`,new Pr(l,3)),this.setAttribute(`uv`,new Pr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},co=class e extends Kr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Pr(o,3)),this.setAttribute(`normal`,new Pr(s,3)),this.setAttribute(`uv`,new Pr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},lo=class e extends Kr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Pr(a,3)),this.setAttribute(`normal`,new Pr(o,3)),this.setAttribute(`uv`,new Pr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},uo=class e extends Kr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Pr(u,3)),this.setAttribute(`normal`,new Pr(d,3)),this.setAttribute(`uv`,new Pr(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fo=class e extends Kr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Pr(i,3)),this.setAttribute(`normal`,new Pr(i.slice(),3)),this.setAttribute(`uv`,new Pr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},po=class e extends fo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},mo=class e extends fo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ho=class e extends Kr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Pr(p,3)),this.setAttribute(`normal`,new Pr(m,3)),this.setAttribute(`uv`,new Pr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},go=class e extends Kr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Pr(s,3)),this.setAttribute(`normal`,new Pr(c,3)),this.setAttribute(`uv`,new Pr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_o=class e extends Kr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Pr(p,3)),this.setAttribute(`normal`,new Pr(m,3)),this.setAttribute(`uv`,new Pr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vo=class e extends Kr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Pr(c,3)),this.setAttribute(`normal`,new Pr(l,3)),this.setAttribute(`uv`,new Pr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function yo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(xo(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(xo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function bo(e){let t={};for(let n=0;n<e.length;n++){let r=yo(e[n]);for(let e in r)t[e]=r[e]}return t}function xo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function So(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Co(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:U.workingColorSpace}var wo={clone:yo,merge:bo},To=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Do=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=To,this.fragmentShader=Eo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=So(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oo=class extends Do{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ko=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ao=class extends ko{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},jo=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=tt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mo=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function No(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Po(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Fo(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Io(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Lo(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Ro=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},zo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xe,endingEnd:Xe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ze:i=e,o=2*t-n;break;case Qe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ze:a=e,s=2*n-t;break;case Qe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Bo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Vo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ho=class extends Ro{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Go(n,t,g,y,r);i[p]=Uo(x,o,_,b,m)}return i}};function Uo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Wo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Go(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Uo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Wo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ko=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Po(e.settings)&&(n.settings={inTangents:No(e.settings.inTangents,Array),outTangents:No(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ke:t=this.InterpolantFactoryMethodDiscrete;break;case qe:t=this.InterpolantFactoryMethodLinear;break;case Je:t=this.InterpolantFactoryMethodSmooth;break;case Ye:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ke;case this.InterpolantFactoryMethodLinear:return qe;case this.InterpolantFactoryMethodSmooth:return Je;case this.InterpolantFactoryMethodBezier:return Ye}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Po(this.settings)&&(qo(this.settings.inTangents,e),qo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ft(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Je,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Po(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function qo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ko.prototype.ValueTypeName=``,Ko.prototype.TimeBufferType=Float32Array,Ko.prototype.ValueBufferType=Float32Array,Ko.prototype.DefaultInterpolation=qe;var Jo=class extends Ko{constructor(e,t,n){super(e,t,n)}};Jo.prototype.ValueTypeName=`bool`,Jo.prototype.ValueBufferType=Array,Jo.prototype.DefaultInterpolation=Ke,Jo.prototype.InterpolantFactoryMethodLinear=void 0,Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}};Yo.prototype.ValueTypeName=`color`;var Xo=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName=`number`;var Zo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Jt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Qo=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};Qo.prototype.ValueTypeName=`quaternion`,Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Ko{constructor(e,t,n){super(e,t,n)}};$o.prototype.ValueTypeName=`string`,$o.prototype.ValueBufferType=Array,$o.prototype.DefaultInterpolation=Ke,$o.prototype.InterpolantFactoryMethodLinear=void 0,$o.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}};es.prototype.ValueTypeName=`vector`;var ts=class{constructor(e=``,t=-1,n=[],r=$e){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Et(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(rs(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Ko.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Fo(o);o=Io(o,1,c),s=Io(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Xo(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ns(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Xo;case`vector`:case`vector2`:case`vector3`:case`vector4`:return es;case`color`:return Yo;case`quaternion`:return Qo;case`bool`:case`boolean`:return Jo;case`string`:return $o}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function rs(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=ns(e.type);if(e.times===void 0){let t=[],n=[];Lo(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Po(e.settings)&&(n.settings={inTangents:No(e.settings.inTangents,Float32Array),outTangents:No(e.settings.outTangents,Float32Array)}),n}var is={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(as(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!as(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function as(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var os=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ss=class{constructor(e){this.manager=e===void 0?os:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ss.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var cs={},ls=class extends Error{constructor(e,t){super(e),this.response=t}},us=class extends ss{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=is.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:r});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=cs[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ls(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{is.add(`file:${e}`,t);let n=cs[e];delete cs[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=cs[e];if(n===void 0)throw this.manager.itemError(e),t;delete cs[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ds=new WeakMap,fs=class extends ss{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=is.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ds.get(a);e===void 0&&(e=[],ds.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=pt(`img`);function s(){l(),t&&t(this);let n=ds.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ds.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),is.remove(`image:${e}`);let n=ds.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ds.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),is.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},ps=class extends ss{constructor(e){super(e)}load(e,t,n,r){let i=new dn,a=new fs(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ms=class extends Un{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hs=class extends ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gs=new W,_s=new V,vs=new V,ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=x,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_s.setFromMatrixPosition(e.matrixWorld),t.position.copy(_s),vs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bs=new V,xs=new Jt,Ss=new V,Cs=class extends Un{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=ut,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bs,xs,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bs,xs,Ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bs,xs,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bs,xs,Ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ws=new V,Ts=new B,Es=new B,Ds=class extends Cs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tt*2*Math.atan(Math.tan(wt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,Ts,Es),t.subVectors(Es,Ts)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=class extends ys{constructor(){super(new Ds(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Tt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ks=class extends ms{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Os}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},As=class extends ys{constructor(){super(new Ds(90,1,.5,500)),this.isPointLightShadow=!0}},js=class extends ms{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new As}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends Cs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ns=class extends ys{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new Ns}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Fs=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Is=new WeakMap,Ls=class extends ss{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=is.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Is.has(a)===!0?(r&&r(Is.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return is.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Is.set(s,t),is.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});is.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Rs=-90,zs=1,Bs=class extends Un{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ds(Rs,zs,e,t);r.layers=this.layers,this.add(r);let i=new Ds(Rs,zs,e,t);i.layers=this.layers,this.add(i);let a=new Ds(Rs,zs,e,t);a.layers=this.layers,this.add(a);let o=new Ds(Rs,zs,e,t);o.layers=this.layers,this.add(o);let s=new Ds(Rs,zs,e,t);s.layers=this.layers,this.add(s);let c=new Ds(Rs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vs=class extends Ds{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Hs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Us.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Us(){this._document.hidden===!1&&this.reset()}var Ws=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){Jt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;Jt.multiplyQuaternionsFlat(e,a,e,t,e,n),Jt.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Gs=`\\[\\]\\.:\\/`,Ks=RegExp(`[\\[\\]\\.:\\/]`,`g`),qs=`[^\\[\\]\\.:\\/]`,Js=`[^`+Gs.replace(`\\.`,``)+`]`,Ys=`((?:WC+[\\/:])*)`.replace(`WC`,qs),Xs=`(WCOD+)?`.replace(`WCOD`,Js),Zs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,qs),Qs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,qs),$s=RegExp(`^`+Ys+Xs+Zs+Qs+`$`),ec=[`material`,`materials`,`bones`,`map`],tc=class{constructor(e,t,n){let r=n||nc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ks,``)}static parseTrackName(e){let t=$s.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ec.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;R(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nc.Composite=tc,nc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nc.prototype.GetterByBindingType=[nc.prototype._getValue_direct,nc.prototype._getValue_array,nc.prototype._getValue_arrayElement,nc.prototype._getValue_toArray],nc.prototype.SetterByBindingTypeAndVersioning=[[nc.prototype._setValue_direct,nc.prototype._setValue_direct_setNeedsUpdate,nc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nc.prototype._setValue_array,nc.prototype._setValue_array_setNeedsUpdate,nc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nc.prototype._setValue_arrayElement,nc.prototype._setValue_arrayElement_setNeedsUpdate,nc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nc.prototype._setValue_fromArray,nc.prototype._setValue_fromArray_setNeedsUpdate,nc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rc=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:Xe,endingEnd:Xe};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=We,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case et:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case $e:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===Ge;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));handle_stop:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break handle_stop}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Ze,r.endingEnd=Ze):(r.endingStart=e?this.zeroSlopeAtStart?Ze:Xe:Qe,r.endingEnd=t?this.zeroSlopeAtEnd?Ze:Xe:Qe)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},ic=new Float32Array(1),ac=class extends xt{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if(u=a[e],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new Ws(nc.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Bo(new Float32Array(2),new Float32Array(2),1,ic),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?ts.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?$e:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new rc(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?ts.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},oc=new W,sc=class{constructor(e,t,n=0,r=1/0){this.ray=new Si(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Dn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return oc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oc),this}intersectObject(e,t=!0,n=[]){return lc(e,this,n,t),n.sort(cc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)lc(e[r],this,n,t);return n.sort(cc),n}};function cc(e,t){return e.distance-t.distance}function lc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)lc(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function uc(e,t,n,r){let i=dc(r);switch(n){case re:return e*t;case se:return e*t/i.components*i.byteLength;case ce:return e*t/i.components*i.byteLength;case le:return e*t*2/i.components*i.byteLength;case ue:return e*t*2/i.components*i.byteLength;case j:return e*t*3/i.components*i.byteLength;case ie:return e*t*4/i.components*i.byteLength;case de:return e*t*4/i.components*i.byteLength;case M:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:case ve:return Math.max(e,16)*Math.max(t,8)/4;case he:case _e:return Math.max(e,8)*Math.max(t,8)/2;case ye:case be:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xe:case we:case Te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case De:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Oe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ke:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ne:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Pe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Fe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case N:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ie:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Le:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Re:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case P:case ze:case F:return Math.ceil(e/4)*Math.ceil(t/4)*16;case I:case Be:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ve:case He:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function dc(e){switch(e){case x:case S:return{byteLength:1,components:1};case w:case C:case O:return{byteLength:2,components:1};case ee:case k:return{byteLength:2,components:4};case E:case T:case D:return{byteLength:4,components:1};case ne:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function fc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Y={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},mc={basic:{uniforms:bo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:bo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:bo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:bo([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:bo([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:bo([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:bo([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:bo([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:bo([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:bo([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:bo([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:bo([Y.common,Y.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:bo([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};mc.physical={uniforms:bo([mc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var hc={r:0,b:0,g:0},gc=new W,_c=new H;_c.set(-1,0,0,0,1,0,0,0,1);function vc(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new q(new so(1,1,1),new Do({name:`BackgroundCubeMaterial`,uniforms:yo(mc.backgroundCube.uniforms),vertexShader:mc.backgroundCube.vertexShader,fragmentShader:mc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_c),l.material.toneMapped=U.getTransfer(i.colorSpace)!==ot,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new ho(2,2),new Do({name:`BackgroundMaterial`,uniforms:yo(mc.background.uniforms),vertexShader:mc.background.vertexShader,fragmentShader:mc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=U.getTransfer(i.colorSpace)!==ot,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(hc,Co(e)),n.buffers.color.setClear(hc.r,hc.g,hc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function yc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function bc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function xc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Sc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new $r,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cc=4,wc=6,Tc=20,Ec=256,Dc=new Ms,Oc=new G,kc=null,Ac=0,jc=0,Mc=!1,Nc=new V,Pc=new V,Fc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Nc}=i;kc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(kc,Ac,jc),this._renderer.xr.enabled=Mc,e.scissorTest=!1,Rc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:v,minFilter:v,generateMipmaps:!1,type:O,format:ie,colorSpace:it,depthBuffer:!1},r=Lc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ic(r)),this._blurMaterial=Bc(r,e,t),this._ggxMaterial=zc(r,e,t)}return r}_compileMaterial(e){let t=new q(new Kr,e);this._renderer.compile(t,Dc)}_sceneToCubeUV(e,t,n,r,i){let a=new Ds(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Oc),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new q(new so,new Ci({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Oc),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Rc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Rc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Dc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Cc?n-d+Cc:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Rc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Dc),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Rc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Dc)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];Rc(t,3*l*(r>this._lodMax-Cc?r-this._lodMax+Cc:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Dc)}};function Ic(e){let t=[],n=[],r=e,i=e-Cc+1+wc;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Pc.set(1,r,n):e===1?Pc.set(-n,1,-r):e===2?Pc.set(-n,r,1):e===3?Pc.set(-1,r,-n):e===4?Pc.set(-n,-1,r):Pc.set(n,r,-1),Pc.toArray(l,(e*6+t)*3)}}let u=new Kr;u.setAttribute(`position`,new K(c,3)),u.setAttribute(`outputDirection`,new K(l,3)),n.push(new q(u,null)),r>Cc&&r--}return{lodMeshes:n,sizeLods:t}}function Lc(e,t,n){let r=new mn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Rc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function zc(e,t,n){return new Do({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Ec,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Uc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bc(e,t,n){return new Do({name:`SphericalGaussianBlur`,defines:{SAMPLES:Tc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Uc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vc(){return new Do({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Hc(){return new Do({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Uc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Wc=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new no(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new so(5,5,5),i=new Do({name:`CubemapFromEquirect`,uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=v),new Bs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Gc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Wc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Fc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Fc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Kc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function qc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Nr:Mr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Jc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Yc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Xc(e,t,n){let r=new WeakMap,i=new fn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new hn(h,p,m,u);g.type=D,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Zc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Qc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function $c(e,t,n,r,i,a){let o=new mn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new Kr;l.setAttribute(`position`,new Pr([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new Pr([0,2,0,0,2,0],2));let u=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new q(l,u),f=new Ms(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new mn(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}),c=new mn(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},U.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=Qc[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var el=new dn,tl=new io(1,1),nl=new hn,rl=new gn,il=new no,al=[],ol=[],sl=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function ul(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=al[i];if(a===void 0&&(a=new Float32Array(i),al[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pl(e,t){let n=ol[t];n===void 0&&(n=new Int32Array(t),ol[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ml(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dl(n,t))return;e.uniform2fv(this.addr,t),fl(n,t)}}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dl(n,t))return;e.uniform3fv(this.addr,t),fl(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dl(n,t))return;e.uniform4fv(this.addr,t),fl(n,t)}}function vl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fl(n,t)}else{if(dl(n,r))return;ll.set(r),e.uniformMatrix2fv(this.addr,!1,ll),fl(n,r)}}function yl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fl(n,t)}else{if(dl(n,r))return;cl.set(r),e.uniformMatrix3fv(this.addr,!1,cl),fl(n,r)}}function bl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fl(n,t)}else{if(dl(n,r))return;sl.set(r),e.uniformMatrix4fv(this.addr,!1,sl),fl(n,r)}}function xl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dl(n,t))return;e.uniform2iv(this.addr,t),fl(n,t)}}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dl(n,t))return;e.uniform3iv(this.addr,t),fl(n,t)}}function wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dl(n,t))return;e.uniform4iv(this.addr,t),fl(n,t)}}function Tl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function El(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dl(n,t))return;e.uniform2uiv(this.addr,t),fl(n,t)}}function Dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dl(n,t))return;e.uniform3uiv(this.addr,t),fl(n,t)}}function Ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dl(n,t))return;e.uniform4uiv(this.addr,t),fl(n,t)}}function kl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(tl.compareFunction=n.isReversedDepthBuffer()?518:515,a=tl):a=el,n.setTexture2D(t||a,i)}function Al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rl,i)}function jl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||il,i)}function Ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||nl,i)}function Nl(e){switch(e){case 5126:return ml;case 35664:return hl;case 35665:return gl;case 35666:return _l;case 35674:return vl;case 35675:return yl;case 35676:return bl;case 5124:case 35670:return xl;case 35667:case 35671:return Sl;case 35668:case 35672:return Cl;case 35669:case 35673:return wl;case 5125:return Tl;case 36294:return El;case 36295:return Dl;case 36296:return Ol;case 35678:case 36198:case 36298:case 36306:case 35682:return kl;case 35679:case 36299:case 36307:return Al;case 35680:case 36300:case 36308:case 36293:return jl;case 36289:case 36303:case 36311:case 36292:return Ml}}function Pl(e,t){e.uniform1fv(this.addr,t)}function Fl(e,t){let n=ul(t,this.size,2);e.uniform2fv(this.addr,n)}function Il(e,t){let n=ul(t,this.size,3);e.uniform3fv(this.addr,n)}function Ll(e,t){let n=ul(t,this.size,4);e.uniform4fv(this.addr,n)}function Rl(e,t){let n=ul(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function zl(e,t){let n=ul(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Bl(e,t){let n=ul(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Vl(e,t){e.uniform1iv(this.addr,t)}function Hl(e,t){e.uniform2iv(this.addr,t)}function Ul(e,t){e.uniform3iv(this.addr,t)}function Wl(e,t){e.uniform4iv(this.addr,t)}function Gl(e,t){e.uniform1uiv(this.addr,t)}function Kl(e,t){e.uniform2uiv(this.addr,t)}function ql(e,t){e.uniform3uiv(this.addr,t)}function Jl(e,t){e.uniform4uiv(this.addr,t)}function Yl(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?tl:el;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Xl(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rl,a[e])}function Zl(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||il,a[e])}function Ql(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||nl,a[e])}function $l(e){switch(e){case 5126:return Pl;case 35664:return Fl;case 35665:return Il;case 35666:return Ll;case 35674:return Rl;case 35675:return zl;case 35676:return Bl;case 5124:case 35670:return Vl;case 35667:case 35671:return Hl;case 35668:case 35672:return Ul;case 35669:case 35673:return Wl;case 5125:return Gl;case 36294:return Kl;case 36295:return ql;case 36296:return Jl;case 35678:case 36198:case 36298:case 36306:case 35682:return Yl;case 35679:case 36299:case 36307:return Xl;case 35680:case 36300:case 36308:case 36293:return Zl;case 36289:case 36303:case 36311:case 36292:return Ql}}var eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nl(t.type)}},tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$l(t.type)}},nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;function iu(e,t){e.seq.push(t),e.map[t.id]=t}function au(e,t,n){let r=e.name,i=r.length;for(ru.lastIndex=0;;){let a=ru.exec(r),o=ru.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){iu(n,l===void 0?new eu(s,e,t):new tu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new nu(s),iu(n,e)),n=e}}}var ou=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);au(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function su(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cu=37297,lu=0;function uu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var du=new H;function fu(e){U._getMatrix(du,U.workingColorSpace,e);let t=`mat3( ${du.elements.map(e=>e.toFixed(4))} )`;switch(U.getTransfer(e)){case at:return[t,`LinearTransferOETF`];case ot:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function pu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+uu(e.getShaderSource(t),r)}return i}function mu(e,t){let n=fu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var hu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function gu(e,t){let n=hu[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var _u=new V;function vu(){return U.getLuminanceCoefficients(_u),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_u.x.toFixed(4)}, ${_u.y.toFixed(4)}, ${_u.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function yu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Su).join(`
`)}function bu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function xu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Su(e){return e!==``}function Cu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(e){return e.replace(Tu,Ou)}var Du=new Map;function Ou(e,t){let n=J[t];if(n===void 0){let e=Du.get(t);if(e!==void 0)n=J[e],L(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Eu(n)}var ku=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(e){return e.replace(ku,ju)}function ju(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Mu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Nu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Pu(e){return Nu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Fu={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Iu(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Fu[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Lu={302:`ENVMAP_MODE_REFRACTION`};function Ru(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Lu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var zu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Bu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:zu[e.combine]||`ENVMAP_BLENDING_NONE`}function Vu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Hu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Pu(n),l=Iu(n),u=Ru(n),d=Bu(n),f=Vu(n),p=yu(n),m=bu(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Su).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Su).join(`
`),_.length>0&&(_+=`
`)):(g=[Mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Su).join(`
`),_=[Mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:gu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,mu(`linearToOutputTexel`,n.outputColorSpace),vu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Su).join(`
`)),o=Eu(o),o=Cu(o,n),o=wu(o,n),s=Eu(s),s=Cu(s,n),s=wu(s,n),o=Au(o),s=Au(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=su(i,i.VERTEX_SHADER,y),S=su(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=pu(i,x,`vertex`),n=pu(i,S,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ou(i,h),T=xu(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,cu)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lu++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Uu=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gu(e),t.set(e,n)),n}},Gu=class{constructor(e){this.id=Uu++,this.code=e,this.usedTimes=0}};function Ku(e){return e===1030||e===37490||e===36285}function qu(e,t,n,r,i,a){let o=new Dn,s=new Wu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,ee,k;if(C){let e=mc[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=h.isInstancedMesh===!0,re=h.isBatchedMesh===!0,j=!!i.map,ie=!!i.matcap,ae=!!x,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,M=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=pe&&!!i.anisotropyMap,xe=me&&!!i.clearcoatMap,Se=me&&!!i.clearcoatNormalMap,Ce=me&&!!i.clearcoatRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,De=ve&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ye&&!!i.transmissionMap,Me=ye&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,Fe=i.alphaTest>0,N=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Le=e.toneMapping);let Re={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:re,batchingColor:re&&h._colorsTexture!==null,instancing:A,instancingColor:A&&h.instanceColor!==null,instancingMorph:A&&h.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:U.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapCubeUVHeight:S,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&Ku(i.normalMap.format),metalnessMap:M,roughnessMap:fe,anisotropy:pe,anisotropyMap:be,clearcoat:me,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ye,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Fe,alphaHash:N,combine:i.combine,mapUv:j&&m(i.map.channel),aoMapUv:oe&&m(i.aoMap.channel),lightMapUv:se&&m(i.lightMap.channel),bumpMapUv:ce&&m(i.bumpMap.channel),normalMapUv:le&&m(i.normalMap.channel),displacementMapUv:ue&&m(i.displacementMap.channel),emissiveMapUv:de&&m(i.emissiveMap.channel),metalnessMapUv:M&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:be&&m(i.anisotropyMap.channel),clearcoatMapUv:xe&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&m(i.sheenRoughnessMap.channel),specularMapUv:Oe&&m(i.specularMap.channel),specularColorMapUv:ke&&m(i.specularColorMap.channel),specularIntensityMapUv:Ae&&m(i.specularIntensityMap.channel),transmissionMapUv:je&&m(i.transmissionMap.channel),thicknessMapUv:Me&&m(i.thicknessMap.channel),alphaMapUv:Pe&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(j||Pe),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&U.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&U.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=mc[t];n=wo.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Hu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Ju(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Yu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Yu),r.length>1&&r.sort(t||Xu),i.length>1&&i.sort(t||Xu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Qu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Zu,e.set(t,[i])):n>=r.length?(i=new Zu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function $u(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new G};break;case`SpotLight`:n={position:new V,direction:new V,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function ed(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var td=0;function nd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function rd(e){let t=new $u,n=ed(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new W,o=new W;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(nd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=td++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function id(e){let t=new rd(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function ad(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new id(e),t.set(n,[a])):r>=i.length?(a=new id(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var od=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sd=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cd=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],ld=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ud=new W,dd=new V,fd=new V;function pd(e,t,n){let r=new ua,i=new B,a=new B,o=new fn,s=new jo,c=new Mo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Do({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:od,fragmentShader:sd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Kr;m.setAttribute(`position`,new K(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new q(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new mn(i.x,i.y,{format:le,type:O,minFilter:v,magFilter:v,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new io(i.x,i.y,D),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ae,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h}else l.isPointLight?(d.map=new Wc(i.x),d.map.depthTexture=new ao(i.x,E)):(d.map=new mn(i.x,i.y),d.map.depthTexture=new io(i.x,i.y,E)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ae,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=v,d.map.depthTexture.magFilter=v):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<_;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),dd.setFromMatrixPosition(l.matrixWorld),e.position.copy(dd),fd.copy(e.position),fd.add(cd[t]),e.up.copy(ld[t]),e.lookAt(fd),e.updateMatrixWorld(),n.makeTranslation(-dd.x,-dd.y,-dd.z),ud.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ud,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new mn(i.x,i.y,{format:le,type:O}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function md(e,t){function n(){let t=!1,n=new fn,r=null,i=new fn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?M(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=bt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?M(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,re=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=re>=1);let ie=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new fn().fromArray(oe),le=new fn().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),M(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),M(e.CULL_FACE),ve(0);function M(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(fe(e.BLEND),g=!1);return}if(g===!1&&(M(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):M(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?M(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function xe(t){t===0?fe(e.CULL_FACE):(M(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function Se(t){t!==ee&&(A&&e.lineWidth(t),ee=t)}function Ce(t,n,r){t?(M(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?M(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+ne-1),ie!==t&&(e.activeTexture(t),ie=t)}function Ee(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ne-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function De(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Fe(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function N(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ie(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Le(t){return d[t]===void 0?e.getParameter(t):d[t]}function Re(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function P(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function F(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function I(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,ae={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:M,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:N,texImage3D:Ie,pixelStorei:Re,getParameter:Le,updateUBOMapping:F,uniformBlockBinding:I,texStorage2D:Pe,texStorage3D:Fe,texSubImage2D:Ae,texSubImage3D:je,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:P,viewport:ze,reset:Be}}function hd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):pt(`canvas`)}function T(e,t,n){let r=1,i=Le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?at:U.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function te(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=e.target;t.removeEventListener(`dispose`,ne),re(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),ie(t)}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ie(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let ae=0;function se(){ae=0}function ce(){return ae}function le(e){ae=e}function ue(){let e=ae;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e}function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function M(t,i){let a=r.get(t);if(t.isVideoTexture&&N(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){Se(a,t,i);return}t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){Se(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function me(t,i){let a=r.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){Ce(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let he={[f]:e.REPEAT,[p]:e.CLAMP_TO_EDGE,[m]:e.MIRRORED_REPEAT},ge={[h]:e.NEAREST,[g]:e.NEAREST_MIPMAP_NEAREST,[_]:e.NEAREST_MIPMAP_LINEAR,[v]:e.LINEAR,[y]:e.LINEAR_MIPMAP_NEAREST,[b]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,he[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=de(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ye(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=U.getPrimaries(U.workingColorSpace),r=o.colorSpace===``?null:U.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=T(o.image,!1,i.maxTextureSize);t=Ie(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=ee(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ve(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=f.__version===void 0||l===!0,y=u.dataReady,b=te(o,t);if(o.isDepthTexture)m=k(o.format===oe,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&xe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=uc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=uc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Le(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=Le(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);E(o)&&D(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,o,s){if(o.image.length!==6)return;let c=ye(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=U.getPrimaries(U.workingColorSpace),r=o.colorSpace===``?null:U.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ie(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=ee(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=te(o,h);ve(e.TEXTURE_CUBE_MAP,o);let C;if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Le(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(o)&&D(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=ee(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=ee(o.internalFormat,c,l,o.normalized,o.colorSpace);Fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,(!l.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,ne)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ve(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else M(i.depthTexture,0);let u=l.__webglTexture,d=Pe(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ee(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?Ee(i.__webglFramebuffer[0],t,0):Ee(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Te(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Te(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(t,n,i){let a=r.get(t);n!==void 0&&we(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&De(t)}function ke(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,A);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ve(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)we(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)&&D(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ve(c,a),we(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),E(a)&&D(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ve(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else we(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)&&D(r),n.unbindTexture()}t.depthBuffer&&De(t)}function Ae(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}}let je=[],Me=[];function Ne(t){if(t.samples>0){if(Fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(je.length=0,Me.length=0,je.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(je.push(l),Me.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Me)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Pe(e){return Math.min(i.maxSamples,e.samples)}function Fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function N(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Ie(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(U.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ue,this.resetTextureUnits=se,this.getTextureUnits=ce,this.setTextureUnits=le,this.setTexture2D=M,this.setTexture2DArray=fe,this.setTexture3D=pe,this.setTextureCube=me,this.rebindTextures=Oe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Fe,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function gd(e,t){function n(n,r=``){let i,a=U.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var _d=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vd=`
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

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Do({vertexShader:_d,fragmentShader:vd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new ho(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends xt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new yd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],S=[],C=new B,w=null,T=null,D=new Ds;D.viewport=new fn;let O=new Ds;O.viewport=new fn;let ee=[D,O],k=new Vs,ne=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Kn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Kn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Kn,b[e]=t),t.getHandSpace()};function re(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<b.length;e++){let t=S[e];t!==null&&(S[e]=null,b[e].disconnect(t))}ne=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,se),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?oe:ae,a=_.stencil?te:E);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new mn(d.textureWidth,d.textureHeight,{format:ie,type:x,depthTexture:new io(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mn(f.framebufferWidth,f.framebufferHeight,{format:ie,type:x,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let ce=new V,le=new V;function ue(e,t,n){ce.setFromMatrixPosition(t.matrixWorld),le.setFromMatrixPosition(n.matrixWorld);let r=ce.distanceTo(le),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=O.near=D.near=t,k.far=O.far=D.far=n,(ne!==k.near||A!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ne=k.near,A=k.far),k.layers.mask=e.layers.mask|6,D.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;de(k,i);for(let e=0;e<a.length;e++)de(a[e],i);a.length===2?ue(k,D,O):k.projectionMatrix.copy(D.projectionMatrix),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),M(e,k,i)};function M(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let fe=null;function pe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=ee[n];o===void 0&&(o=new Ds,o.layers.enable(n),o.viewport=new fn,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new oo,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=S[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}fe&&fe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let me=new fc;me.setAnimationLoop(pe),this.setAnimationLoop=function(e){fe=e},this.dispose=function(){}}},xd=new W,Sd=new H;Sd.set(-1,0,0,0,1,0,0,0,1);function Cd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Co(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(xd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Sd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function wd(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return R(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Td=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ed=null;function Dd(){return Ed===null&&(Ed=new Ji(Td,16,16,le,O),Ed.name=`DFG_LUT`,Ed.minFilter=v,Ed.magFilter=v,Ed.wrapS=p,Ed.wrapT=p,Ed.generateMipmaps=!1,Ed.needsUpdate=!0),Ed}var Od=class{constructor(e={}){let{canvas:t=mt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=x}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([de,ue,ce]),g=new Set([x,E,w,te,ee,k]),_=new Uint32Array(4),v=new Int32Array(4),y=new V,S=null,C=null,T=[],D=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,re=!1,j=null,ie=null,ae=null,oe=null;this._outputColorSpace=rt;let se=0,le=0,M=null,fe=-1,pe=null,me=new fn,he=new fn,ge=null,_e=new G(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new fn(0,0,ye,be),Te=new fn(0,0,ye,be),Ee=!1,De=new ua,Oe=!1,ke=!1,Ae=new W,je=new V,Me=new fn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return M===null?xe:1}let N=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,P,ze,F,I,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),N===null){let t=`webgl2`;if(N=Ie(t,e),N===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),R(`WebGLRenderer: `+e.message),e}function it(){Le=new Kc(N),Le.init(),et=new gd(N,Le),Re=new xc(N,Le,e,et),P=new md(N,Le),Re.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),ie=N.createFramebuffer(),ae=N.createFramebuffer(),oe=N.createFramebuffer(),ze=new Yc(N),F=new Ju,I=new hd(N,Le,P,F,Re,et,ze),Be=new Gc(A),Ve=new pc(N),tt=new yc(N,Ve),He=new qc(N,Ve,ze,tt),Ue=new Zc(N,He,Ve,tt,ze),Ze=new Xc(N,Re,I),Je=new Sc(F),We=new qu(A,Be,Le,Re,tt,Je),Ge=new Cd(A,F),Ke=new Qu,qe=new ad(Le),Xe=new vc(A,Be,P,Ue,p,s),Ye=new pd(A,Ue,Re),nt=new wd(N,ze,Re,P),Qe=new bc(N,Le,ze),$e=new Jc(N,Le,ze),ze.programs=We.programs,A.capabilities=Re,A.extensions=Le,A.properties=F,A.renderLists=Ke,A.shadowMap=Ye,A.state=P,A.info=ze}m!==1009&&(ne=new $c(m,t.width,t.height,o,r,i));let at=new bd(A,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){if(at.isPresenting){L(`WebGLRenderer: Can't change size while VR device is presenting.`);return}ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009){R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(xe).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(xe).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Xe.dispose(),Ke.dispose(),qe.dispose(),F.dispose(),Be.dispose(),Ue.dispose(),tt.dispose(),nt.dispose(),We.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,vt),at.removeEventListener(`sessionend`,bt),xt.stop()};function ot(e){e.preventDefault(),gt(`WebGLRenderer: Context Lost.`),re=!0}function st(){gt(`WebGLRenderer: Context Restored.`),re=!1;let e=ze.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;it(),ze.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function ct(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),dt(t)}function dt(e){ft(e),F.remove(e)}function ft(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Ve.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),Oe===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,z(e,t,r),e.side=0,e.needsUpdate=!0,z(e,t,r),e.side=2):z(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),C=qe.get(n),C.init(t),D.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),j!==null&&j.updateLights(C.state.lightsArray),ke=this.localClippingEnabled,Oe=Je.init(this.clippingPlanes,ke),Oe===!0&&Je.setGlobalState(this.clippingPlanes,t),j!==null&&Ye.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),C=D.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function _t(e){ht&&ht(e)}function vt(){xt.stop()}function bt(){xt.start()}let xt=new fc;xt.setAnimationLoop(_t),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){ht=e,at.setAnimationLoop(e),e===null?xt.stop():xt.start()},at.addEventListener(`sessionstart`,vt),at.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;j!==null&&j.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=ne!==null&&(M===null||n)&&ne.begin(A,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,M),C=qe.get(e,D.length),C.init(t),C.state.textureUnits=I.getTextureUnits(),D.push(C),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),De.setFromProjectionMatrix(Ae,ut,t.reversedDepth),ke=this.localClippingEnabled,Oe=Je.init(this.clippingPlanes,ke),S=Ke.get(e,T.length),S.init(),T.push(S),at.enabled===!0&&at.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,A.sortObjects)}St(e,t,0,A.sortObjects),S.finish(),j!==null&&j.updateLights(C.state.lightsArray),A.sortObjects===!0&&S.sort(Se,Ce),Pe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Pe&&Xe.addToRenderList(S,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Je.beginShadows();let i=C.state.shadowsArray;if(Ye.render(i,e,t),Oe===!0&&Je.endShadows(),(r&&ne.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];wt(n,r,e,a)}Pe&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(S,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Pe&&Xe.render(e),Ct(S,e,t)}M!==null&&le===0&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),r&&ne.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),tt.resetDefaultState(),fe=-1,pe=null,D.pop(),D.length>0?(C=D[D.length-1],I.setTextureUnits(C.state.textureUnits),Oe===!0&&Je.setGlobalState(A.clippingPlanes,C.state.camera)):C=null,T.pop(),S=T.length>0?T[T.length-1]:null,j!==null&&j.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)C.pushLightProbeGrid(e);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(De)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ue.update(e),a=e.material;a.visible&&S.push(e,i,a,n,Me.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(De))){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,Me.z,s,t)}}else a.visible&&S.push(e,i,a,n,Me.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),Oe===!0&&Je.setGlobalState(A.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new mn(1,1,{generateMipmaps:!0,type:e?O:x,minFilter:b,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:U.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(_e),ve=A.getClearAlpha(),ve<1&&A.setClearColor(16777215,.5),A.clear(),Pe&&Xe.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),Oe===!0&&Je.setGlobalState(A.clippingPlanes,r),Tt(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(_e,ve),d!==void 0&&(r.viewport=d),A.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function z(e,t,n){t.isScene!==!0&&(t=Ne);let r=F.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=We.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,A),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),Ot(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=C.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ou.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}function At(e,t,n,r,i){t.isScene!==!0&&(t=Ne),I.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?A.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:U.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=C.state.lights;if(Oe===!0&&(ke===!0||e!==pe)){let t=e===pe&&r.id===fe;Je.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=C.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=z(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,x,v));let S=!1,w=!1,T=!1,E=x.getUniforms(),D=v.uniforms;if(P.useProgram(x.program)&&(S=!0,w=!0,T=!0),r.id!==fe&&(fe=r.id,w=!0),v.needsLights){let e=kt(C.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(S||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(N,`sunShadowMap`,y.state.sunShadowMap,I),y.state.directionalShadowMap.length>0&&E.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,I),y.state.spotShadowMap.length>0&&E.setValue(N,`spotShadowMap`,y.state.spotShadowMap,I),y.state.pointShadowMap.length>0&&E.setValue(N,`pointShadowMap`,y.state.pointShadowMap,I)),i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,I),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,I),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,I));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&Ze.update(i,n,x),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Dd()),w){if(E.setValue(N,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&jt(D,T),a&&r.fog===!0&&Ge.refreshFogUniforms(D,a),Ge.refreshMaterialUniforms(D,r,xe,be,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;D.probesSH.value=e.texture,D.probesMin.value.copy(e.boundingBox.min),D.probesMax.value.copy(e.boundingBox.max),D.probesResolution.value.copy(e.resolution)}ou.upload(N,Dt(v),D,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ou.upload(N,Dt(v),D,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,x),nt.bind(n,x)}}return x}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,se=t,le=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).floor(),he.copy(Te).multiplyScalar(xe).floor(),ge=Ee;if(n!==0&&(r=ie),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function Nt(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yt(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,o,s,f,p,o,s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ae),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,o,s,f,p,o,s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){se=0,le=0,M=null,P.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ut}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=U._getDrawingBufferColorSpace(e),t.unpackColorSpace=U._getUnpackColorSpace()}};function kd(e){let t=new Map,n=new Map,r=e.clone();return Ad(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Ad(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Ad(e.children[r],t.children[r],n)}var jd=[.6,.8],Md=[40,43,49,52],Nd={lift:.5,back:1.5,look:2},Pd={lift:.3,back:.8,look:.6};function Fd(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Id(e,t){let n=1-Fd(jd[0],jd[1],e);if(n===0)return 0;let[r,i,a,o]=Md;return n*Fd(r,i,t)*(1-Fd(a,o,t))}function Ld(e,t,n){let r=Id(t,n);return{lift:e.lift*r,back:e.back*r,look:e.look*r}}function Rd(e,t){return`${(e||`/`).replace(/\/+$/,``)}/${t.replace(/^\/+/,``)}`}var zd=`/life-formed-play/basis/`,Bd=null,Vd=null,Hd=!1,Ud=new Map,Wd=new Map;function Gd(e){Bd=e,Qd?.(),Zd=Qd=null}function Kd(){let e=Bd;return e?(Vd??=Promise.all([o(()=>import(`./GLTFLoader-Br-PD5i8.js`),__vite__mapDeps([0,1])),o(()=>import(`./KTX2Loader-B49MCMZb.js`),[]),o(()=>import(`./meshopt_decoder.module-DXTYc6wn.js`),[])]).then(([{GLTFLoader:t},{KTX2Loader:n},{MeshoptDecoder:r}])=>{let i=new n().setTranscoderPath(zd).setWorkerLimit(2);return i.detectSupport(e),Hd||=(r.useWorkers?.(2),!0),{gltf:new t().setKTX2Loader(i).setMeshoptDecoder(r),ktx2:i}}),Vd):Promise.reject(Error(`assets: call initAssets(renderer) before loadGLB`))}function qd(e){let t=Ud.get(e);return t||(t=Kd().then(t=>t.gltf.loadAsync(e)),t.catch(()=>Ud.delete(e)),Ud.set(e,t)),t}var Jd=`LF_ASSET_ABSENT`,Yd=null;function Xd(){return Yd??=fetch(`/life-formed-play/assets/manifest.json`).then(e=>e.ok?e.json():{entries:[]}).then(e=>new Set((e.entries??[]).map(e=>Rd(`/life-formed-play/`,e.dest??``)))).catch(()=>new Set),Yd}var Zd=null,Qd=null;function $d(){return Bd?Promise.resolve():(Zd??=new Promise(e=>Qd=e),Zd)}function ef(e){let t=Wd.get(e);return t||(t=Xd().then(t=>{if(!t.has(e))throw Object.assign(Error(`${e} is not in assets/manifest.json`),{code:Jd});return $d().then(Kd).then(t=>t.ktx2.loadAsync(e))}),t.catch(()=>Wd.delete(e)),Wd.set(e,t)),t}function tf(){Vd?.then(e=>e.ktx2.dispose()).catch(()=>{}),Vd=null,Bd=null,Ud.clear(),Wd.clear()}var nf={bed:`lifeformed-creek-bed`,mature:`lifeformed-creek-bed-mature`,chime:`lifeformed-done-chime`,creek:`lifeformed-creek-water`,trickle:`lifeformed-creek-water-alt`},rf={shelter:`craft_shelter_weave`,water:`craft_leaf_mat_lift`,stone:`craft_stone_seat`,sprig:`craft_sprig_tuck`,rest:`craft_birds_settle`},af=`craft_hold_texture`,of=-44.3,sf=-49.8,cf=-24,lf=.9;function uf(e,t){return e-t>=4}function df(e,t){return 10**(((t?sf:of)+e-cf)/20)/lf}var ff=1238156,pf=ff/44100,mf=1024,hf={[nf.bed]:ff,[nf.mature]:ff,[nf.chime]:37485,[nf.creek]:ff,[nf.trickle]:ff},gf=.12,_f=.5;function vf(e){let t=Math.min(1,Math.max(0,Number.isFinite(e)?e:0));return gf*t*t*(3-2*t)}var yf=.08,bf=3.5,xf=.5,Sf=1.5,Cf=.3,wf=1.2,Tf=.4;function Ef(e){let t=Math.hypot(e.x,e.z),n=t>24?24/t:1;return{x:e.x*n,y:0,z:-e.z*n}}function Df(e){let[t,n]=e>.5?[1e3,5e3]:[400,4e3],r=Math.sqrt(t*n);return{lo:t,hi:n,f:r,q:r/(n-t)}}function Of(e,t){return`/life-formed-play/audio/${e}.${t}?v=3`}var kf=new Set([nf.trickle]);function Af(e,t){let n=[];return t===`opus`&&n.push(Of(e,`opus`)),n.push(Of(e,`m4a`)),kf.has(e)||n.push(Of(e,`wav`)),n}var jf=954;function Mf(e,t,n){let r=hf[t];return!/\.m4a(\?|$)/.test(e)||r===void 0?0:Math.round(n*44100)-r>=jf?mf/44100:0}function Nf(){let e=globalThis;return e.AudioContext??e.webkitAudioContext}var Pf=class{ctx=null;master=null;sfx=null;duckGain=null;nature=null;bedGain=null;matureGain=null;chimeBuf=null;bedBuf=null;matureBuf=null;creekBuf=null;routeT=0;lastCreekTarget=-1;chimeLoading=null;bedT0=0;started=!1;faded=!1;lastChime=-10;duckHeld=!1;ext=`wav`;lead=new WeakMap;settlePending=!1;muted=!1;cueGain=null;cuePanner=null;cueFilter=null;cueWant=null;cueReduced=!1;cueOn=!1;cueBandF=0;cueLoading=null;craftBufs=new Map;craftLoading=new Map;craftVoice=null;craftHoldVoice=null;setWaterRoute(e){if(this.routeT=e,!this.ctx||!this.nature||!this.creekBuf)return;let t=vf(e),n=t===0||t===.12;if(t===this.lastCreekTarget||!n&&Math.abs(t-this.lastCreekTarget)<.002)return;this.lastCreekTarget=t;let r=this.ctx.currentTime;this.nature.gain.cancelScheduledValues(r),this.nature.gain.setTargetAtTime(t,r,_f)}setFarCue(e,t){this.cueWant=e,this.cueReduced=t,e&&!this.cueLoading&&this.started&&(this.cueLoading=this.whenRunning().then(()=>this.startCue())),this.applyCue()}applyCue(){let e=this.ctx;if(!e||!this.cueGain||!this.cuePanner||!this.cueFilter)return;let t=e.currentTime,n=this.cueWant,r=Df(this.routeT);if(r.f!==this.cueBandF&&(this.cueBandF=r.f,this.cueFilter.frequency.setTargetAtTime(r.f,t,_f),this.cueFilter.Q.setTargetAtTime(r.q,t,_f)),n){let e=this.cuePanner,r=Ef(n);e.positionX?(e.positionX.setTargetAtTime(r.x,t,Tf),e.positionY.setTargetAtTime(r.y,t,Tf),e.positionZ.setTargetAtTime(r.z,t,Tf)):e.setPosition(r.x,r.y,r.z)}let i=n!=null;if(i===this.cueOn)return;this.cueOn=i;let a=this.cueGain.gain;a.cancelScheduledValues(t),i?a.setTargetAtTime(yf,t,this.cueReduced?Sf:xf):(a.setTargetAtTime(0,t,Cf),a.setValueAtTime(0,t+wf))}async startCue(){let e=this.ctx;if(e&&e.state===`running`&&this.duckGain&&!this.cueGain)try{let t=await this.load(nf.trickle);if(!t||!this.ctx||!this.duckGain||this.cueGain)return;let n=e.createBiquadFilter();n.type=`bandpass`;let r=Df(this.routeT);n.frequency.value=r.f,n.Q.value=r.q,this.cueBandF=r.f;let i=e.createGain();i.gain.value=0;let a=e.createPanner();a.panningModel=`equalpower`,a.distanceModel=`inverse`,a.refDistance=bf,a.rolloffFactor=1,a.maxDistance=24,n.connect(i),i.connect(a),a.connect(this.duckGain),this.cueFilter=n,this.cueGain=i,this.cuePanner=a;let o=e.currentTime+.05,s=((o-this.bedT0)%pf+pf)%pf;this.loop(t,n,o,s),this.cueOn=!1,this.applyCue()}catch{}}onVis=()=>{document.visibilityState===`visible`&&this.resume()};unlock(){let e=Nf();if(e){try{let e=navigator.audioSession;e&&(e.type=`playback`)}catch{}if(!this.ctx){let t=new e;this.ctx=t;try{this.ext=new Audio().canPlayType(`audio/ogg; codecs=opus`)===``?`wav`:`opus`}catch{this.ext=`wav`}this.master=t.createGain(),this.sfx=t.createGain(),this.duckGain=t.createGain(),this.nature=t.createGain(),this.bedGain=t.createGain(),this.matureGain=t.createGain(),this.sfx.gain.value=.9,this.duckGain.gain.value=1,this.nature.gain.value=0,this.bedGain.gain.value=0,this.matureGain.gain.value=0,this.bedGain.connect(this.duckGain),this.matureGain.connect(this.duckGain),this.nature.connect(this.duckGain),this.duckGain.connect(this.master),this.sfx.connect(this.master),this.master.connect(t.destination),this.master.gain.value=+!this.muted,document.addEventListener(`visibilitychange`,this.onVis)}this.resume(),this.chimeLoading||=this.decodeChime()}}retryArmed=!1;onRetryGesture=()=>{this.resume()};armRetry(e){if(e===this.retryArmed)return;this.retryArmed=e;let t=e?document.addEventListener:document.removeEventListener;t.call(document,`pointerup`,this.onRetryGesture,!0),t.call(document,`touchend`,this.onRetryGesture,!0)}resume(){let e=this.ctx;if(!e)return;let t=e.state;if(t===`running`||t===`closed`){this.armRetry(!1);return}this.armRetry(!0),e.resume().catch(e=>console.warn(`[audio] resume rejected`,e)).then(()=>{console.info(`[audio] ctx.state`,e.state);let t=e.state;(t===`running`||t===`closed`)&&this.armRetry(!1)})}begin(e){if(this.unlock(),this.started){e&&this.snapMature();return}this.startBeds(e)}candidates(e){return Af(e,this.ext)}async load(e){let t=this.ctx;if(!t)return null;for(let n of this.candidates(e))try{let r=await fetch(n);if(r.ok){let i=await t.decodeAudioData(await r.arrayBuffer()),a=Mf(n,e,i.duration);return a>0&&this.lead.set(i,a),i}}catch{}return null}whenRunning(){let e=this.ctx;return!e||e.state===`running`?Promise.resolve():new Promise(t=>{let n=()=>{(this.ctx!==e||e.state===`running`||e.state===`closed`)&&(e.removeEventListener(`statechange`,n),t())};e.addEventListener(`statechange`,n)})}async decodeChime(){this.ctx&&(this.chimeBuf=await this.load(nf.chime))}async startBeds(e){if(this.ctx&&!this.started)try{let t=await this.load(nf.bed);if(!t||!this.ctx||this.started||!this.bedGain)return;let n=e||this.settlePending;this.settlePending=!1,this.bedBuf=t,this.started=!0;let r=this.ctx.currentTime+.05;this.bedT0=r,this.loop(this.bedBuf,this.bedGain,r,0),this.bedGain.gain.setValueAtTime(n?0:.25,r),this.whenRunning().then(()=>this.startMature(n)).then(()=>this.startCreek())}catch{}}async startMature(e){if(this.ctx&&this.ctx.state===`running`&&this.matureGain)try{let t=await this.load(nf.mature);if(!t||!this.ctx||!this.matureGain||!this.bedBuf)return;this.matureBuf=t;let n=this.ctx.currentTime+.05,r=((n-this.bedT0)%pf+pf)%pf;this.loop(this.matureBuf,this.matureGain,n,r);let i=this.ctx.currentTime;this.faded||(e?this.snapMature():this.matureGain.gain.setValueAtTime(0,i))}catch{}}async startCreek(){if(this.ctx&&this.ctx.state===`running`&&this.nature&&!this.creekBuf)try{let e=await this.load(nf.creek);if(!e||!this.ctx||!this.nature||this.creekBuf)return;this.creekBuf=e;let t=this.ctx.currentTime+.05,n=((t-this.bedT0)%pf+pf)%pf;this.loop(e,this.nature,t,n),this.lastCreekTarget=-1,this.setWaterRoute(this.routeT)}catch{}}snapMature(){if(!this.ctx||!this.bedGain||!this.matureGain)return;let e=this.ctx.currentTime;this.bedGain.gain.cancelScheduledValues(e),this.matureGain.gain.cancelScheduledValues(e),this.bedGain.gain.setValueAtTime(0,e),this.matureGain.gain.setValueAtTime(.18,e),this.faded=!0}crossfadeMature(){if(this.faded)return;if(!this.started){this.settlePending=!0;return}if(!this.ctx||!this.bedGain||!this.matureGain)return;this.faded=!0;let e=this.ctx.currentTime+.5,t=new Float32Array(64),n=new Float32Array(64);for(let e=0;e<64;e++){let r=e/63;t[e]=.25*Math.cos(r*Math.PI/2),n[e]=.18*Math.sin(r*Math.PI/2)}this.bedGain.gain.cancelScheduledValues(e),this.matureGain.gain.cancelScheduledValues(e),this.bedGain.gain.setValueCurveAtTime(t,e,2),this.matureGain.gain.setValueCurveAtTime(n,e,2)}duck(){if(!this.ctx||!this.duckGain||this.muted||this.duckHeld)return;let e=this.ctx.currentTime,t=this.duckGain.gain;t.cancelScheduledValues(e),t.setValueAtTime(Math.max(.05,t.value),e),t.linearRampToValueAtTime(.6,e+.1),t.setValueAtTime(.6,e+.26),t.linearRampToValueAtTime(1,e+.46)}duckHold(e){if(!this.ctx||!this.duckGain||this.muted){this.duckHeld=e;return}this.duckHeld=e;let t=this.ctx.currentTime,n=this.duckGain.gain;n.cancelScheduledValues(t),n.setValueAtTime(Math.max(.05,n.value),t),e?n.linearRampToValueAtTime(.6,t+.1):n.linearRampToValueAtTime(1,t+.2)}chime(){if(!this.ctx||!this.sfx||this.muted||!this.chimeBuf)return!1;let e=this.ctx.currentTime;if(e-this.lastChime<.7)return!1;this.lastChime=e;let t=this.ctx.createBufferSource();t.buffer=this.chimeBuf,t.loop=!1;let n=this.ctx.createGain(),r=Math.min(.8,this.chimeBuf.duration);return n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.85,e+.02),n.gain.exponentialRampToValueAtTime(1e-4,e+r),t.connect(n),n.connect(this.sfx),t.start(e,this.lead.get(this.chimeBuf)??0),t.stop(e+this.chimeBuf.duration+.02),t.onended=()=>{t.disconnect(),n.disconnect()},!0}loadCraftBuf(e){if(this.craftBufs.has(e))return Promise.resolve(this.craftBufs.get(e)??null);let t=this.craftLoading.get(e);if(t)return t;let n=this.load(e).then(t=>{let n=t??this.silentPlaceholder(.1);return this.craftBufs.set(e,n),this.craftLoading.delete(e),n});return this.craftLoading.set(e,n),n}silentPlaceholder(e){if(!this.ctx)return null;let t=Math.max(1,Math.floor(this.ctx.sampleRate*e));return this.ctx.createBuffer(1,t,this.ctx.sampleRate)}preloadCraftCue(e){this.ctx&&(this.loadCraftBuf(rf[e]),e!==`rest`&&this.loadCraftBuf(af))}playCraftCue(e){if(!this.ctx||!this.sfx||this.muted||this.ctx.state!==`running`)return!1;let t=this.ctx.currentTime;if(!uf(t,this.lastChime)||this.craftVoice)return!1;let n=rf[e],r=this.craftBufs.get(n);if(!r)return this.loadCraftBuf(n),!1;let i=this.ctx.createBufferSource();i.buffer=r,i.loop=!1;let a=this.ctx.createGain();return a.gain.setValueAtTime(df(-20,this.faded),t),i.connect(a),a.connect(this.sfx),this.craftVoice={src:i,gain:a},i.onended=()=>{i.disconnect(),a.disconnect(),this.craftVoice?.src===i&&(this.craftVoice=null)},i.start(t,this.lead.get(r)??0),!0}startCraftHold(){if(!this.ctx||!this.sfx||this.muted||this.ctx.state!==`running`)return!1;if(this.craftHoldVoice)return!0;let e=this.craftBufs.get(af);if(!e)return this.loadCraftBuf(af),!1;let t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=e,n.loop=!0;let r=this.ctx.createGain(),i=df(-28,this.faded);return r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(i,t+.15),n.connect(r),r.connect(this.sfx),this.craftHoldVoice={src:n,gain:r},n.start(t,this.lead.get(e)??0),!0}stopCraftHold(){let e=this.craftHoldVoice;if(!e)return;if(this.craftHoldVoice=null,!this.ctx){try{e.src.stop()}catch{}e.src.disconnect(),e.gain.disconnect();return}let t=this.ctx.currentTime;e.gain.gain.cancelScheduledValues(t),e.gain.gain.setValueAtTime(e.gain.gain.value,t),e.gain.gain.linearRampToValueAtTime(0,t+.12);try{e.src.stop(t+.13)}catch{}e.src.onended=()=>{e.src.disconnect(),e.gain.disconnect()}}setMuted(e){if(this.muted=e,e&&(this.stopCraftHold(),this.craftVoice)){try{this.craftVoice.src.stop()}catch{}this.craftVoice.src.disconnect(),this.craftVoice.gain.disconnect(),this.craftVoice=null}if(!this.master||!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setValueAtTime(+!e,t)}dispose(){document.removeEventListener(`visibilitychange`,this.onVis),this.armRetry(!1),this.ctx?.close(),this.ctx=null,this.started=!1}loop(e,t,n,r){if(!this.ctx)return;let i=this.ctx.createBufferSource();i.buffer=e,i.loop=!0;let a=this.lead.get(e)??0;i.loopStart=a,i.loopEnd=a+Math.min(pf,e.duration-a),i.connect(t),i.start(n,a+r)}},Ff=class{audio;scrubStop=null;lastSplash=-10;constructor(e){this.audio=e}play(e){if(e===`scrub`){this.scrub(!0);return}if(e===`splash`){let e=this.audio.ctx;if(!e||e.currentTime-this.lastSplash<1.5)return;this.lastSplash=e.currentTime}this.burst(e)}scrub(e){if(!e){this.scrubStop?.(),this.scrubStop=null;return}if(this.scrubStop)return;let t=this.audio.ctx,n=this.audio.sfx;if(!t||!n||this.audio.muted)return;let r=this.noise(t,1.2,!0),i=t.createBiquadFilter();i.type=`bandpass`,i.frequency.value=900,i.Q.value=.7;let a=t.createGain();a.gain.value=.03;let o=t.createOscillator();o.frequency.value=7;let s=t.createGain();s.gain.value=.02,o.connect(s),s.connect(a.gain),r.connect(i),i.connect(a),a.connect(n),r.start(),o.start(),this.scrubStop=()=>{let e=t.currentTime;a.gain.cancelScheduledValues(e),a.gain.setValueAtTime(Math.max(1e-4,a.gain.value),e),a.gain.linearRampToValueAtTime(1e-4,e+.12),r.stop(e+.14),o.stop(e+.14),window.setTimeout(()=>{r.disconnect(),i.disconnect(),a.disconnect(),o.disconnect()},200)}}burst(e){let t=this.audio.ctx,n=this.audio.sfx;if(!t||!n||this.audio.muted)return;let r=t.currentTime;if(e===`pickup`)this.noiseEnv(t,n,r,`bandpass`,1600,.12,.07,.8);else if(e===`drop`)this.noiseEnv(t,n,r,`bandpass`,260,.16,.09,.8),this.sine(t,n,r,110,.12,.05);else if(e===`dig`)this.noiseEnv(t,n,r,`lowpass`,500,.3,.08,.7),this.sine(t,n,r,90,.18,.06);else if(e===`wood`)this.noiseEnv(t,n,r,`bandpass`,2200,.04,.05,1.2),this.sine(t,n,r,220,.22,.06);else if(e===`splash`)this.noiseEnv(t,n,r,`bandpass`,1400,.3,.05,.6),this.sine(t,n,r,150,.1,.03);else if(e===`plant`)this.noiseEnv(t,n,r,`lowpass`,700,.18,.05,.8),this.sine(t,n,r,440,.25,.025);else if(e===`shoo`){let e=this.noise(t,.32,!1),i=t.createBiquadFilter();i.type=`bandpass`,i.Q.value=.8,i.frequency.setValueAtTime(600,r),i.frequency.linearRampToValueAtTime(1400,r+.3);let a=t.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.exponentialRampToValueAtTime(.05,r+.02),a.gain.exponentialRampToValueAtTime(1e-4,r+.3),e.connect(i),i.connect(a),a.connect(n),e.start(r),e.stop(r+.34)}}noise(e,t,n){let r=Math.max(1,Math.floor(e.sampleRate*(n?1:t))),i=e.createBuffer(1,r,e.sampleRate),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=Math.random()*2-1;let o=e.createBufferSource();return o.buffer=i,o.loop=n,o}noiseEnv(e,t,n,r,i,a,o,s){let c=this.noise(e,a+.05,!1),l=e.createBiquadFilter();l.type=r,l.frequency.value=i,l.Q.value=s;let u=e.createGain();u.gain.setValueAtTime(1e-4,n),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),n+.02),u.gain.exponentialRampToValueAtTime(1e-4,n+a),c.connect(l),l.connect(u),u.connect(t),c.start(n),c.stop(n+a+.03)}sine(e,t,n,r,i,a){let o=e.createOscillator();o.type=`sine`,o.frequency.value=r;let s=e.createGain();s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),n+.02),s.gain.exponentialRampToValueAtTime(1e-4,n+i),o.connect(s),s.connect(t),o.start(n),o.stop(n+i+.02)}},If={parchment:16117990,ink:1841431,sky:8102824,amber:13935988,sage:9416331,soil:12892324,willow:6713930,"willow-tip":13022346,mulefat:9278072,"mulefat-tip":16249834,cattail:4089924,"cattail-tip":7163446,spike:8297052,"spike-tip":13018474,sedge:6060148,"sedge-tip":9270092,mansa:5139280,"mansa-tip":16052454,monkey:4088892,"monkey-tip":12733234,rose:5138500,"rose-tip":13663628,deer:10135178,"deer-tip":14998728,rye:8227956,"rye-tip":12891274,needle:7109202,"needle-tip":8020600,eye:6059088,"eye-tip":5137039,deep:5932428,"deep-tip":4088940,foam:15262940,silt:11049088,wetrock:7240312,rockmoss:8034930,gravel:10129540,sand:13812388,snag:9073494,"snag-tip":12892324,tule:4024390,"tule-tip":13022346,azolla:6195810,"azolla-tip":11033160,wetsoil:7234132,loose:9073494,"loose-tip":7033664,duff:6048312,"duff-tip":4089924,dg:12888194,"dg-tip":9077884,clay:10910818,"clay-tip":8018504,dryrock:9078140,barley:9085038,"barley-tip":13943946,bluerye:7242872,"bluerye-tip":13022346,brome:8231512,"brome-tip":12759162,melic:10136184,"melic-tip":14998728,lepida:8030808,"lepida-tip":12891274,giant:8359810,"giant-tip":14275524,awn:9075282,"awn-tip":9069176,cress:5208638,"cress-tip":16249834,arundo:6982216,"arundo-tip":14998728,tam:8030840,"tam-tip":13929114,castor:3103288,"castor-tip":9058866,palm:4086836,"palm-tip":9073494,pampas:9083506,"pampas-tip":16052454,fountain:8030792,"fountain-tip":12872328,bermuda:6982216,"bermuda-tip":13022346,kikuyu:5140024,"kikuyu-tip":15262940,tobacco:9083528,"tobacco-tip":13939274},Lf={"grass-deep":7049064,"grass-tip":11060384,fog:11124152,"sun-key":15255968,"deep-80":4745840},X={...If,...Lf},Rf=new Set([`amber`]);function zf(e){return typeof e==`string`&&Object.prototype.hasOwnProperty.call(X,e)}function Bf(e){for(let t in X)if(X[t]===e)return t;return null}function Vf(e){let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,n=t((e>>16&255)/255),r=t((e>>8&255)/255),i=t((e&255)/255),a=(.4124*n+.3576*r+.1805*i)/.95047,o=.2126*n+.7152*r+.0722*i,s=(.0193*n+.1192*r+.9505*i)/1.08883,c=e=>e>.008856?Math.cbrt(e):7.787*e+16/116;return[116*c(o)-16,500*(c(a)-c(o)),200*(c(o)-c(s))]}function Hf(e,t){let n=Vf(e),r=Vf(t);return Math.hypot(n[0]-r[0],n[1]-r[1],n[2]-r[2])}function Uf(e,t){let n=Bf(e);if(n&&!Rf.has(n))return{key:n,dE:0};let r=null;for(let n in X){let i=n;if(Rf.has(i)||i===`sun-key`||i===`fog`)continue;let a=Hf(e,X[i]);a<=t&&(!r||a<r.dE)&&(r={key:i,dE:a})}return r}var Wf={matte:.9,skin:.66,satin:.5},Gf=null,Kf=[],qf=new Set;function Jf(e){if(Gf=e,!e)return;let t=Kf.splice(0);for(let e of t)e()}function Yf(e,t){qf.has(e)||(qf.add(e),console.warn(`[art] texture unavailable, keeping procedural fallback: ${e}`,t))}function Xf(e,t){return new Promise(n=>{let r=()=>{let r=Gf;if(r.has&&!r.has(e))return n(null);r.load(e,{colorSpace:t}).then(e=>{e.colorSpace=t===`srgb`?rt:``,n(e)},t=>{t?.code!==`LF_ASSET_ABSENT`&&Yf(e,t),n(null)})};Gf?r():Kf.push(r)})}function Zf(e,t){let n=t.repeat??[1,1],r=e=>(e.wrapS=e.wrapT=f,e.repeat.set(n[0],n[1]),e.anisotropy=4,e);t.base&&Xf(t.base,`srgb`).then(t=>{t&&(e.map=r(t),e.color.set(16777215),e.needsUpdate=!0)}),t.normal&&Xf(t.normal,`linear`).then(n=>{n&&(e.normalMap=r(n),e.normalScale.setScalar(t.normalScale??.6),e.needsUpdate=!0)}),t.orm&&Xf(t.orm,`linear`).then(t=>{t&&(r(t),e.aoMap=t,e.roughnessMap=t,e.roughness=1,e.needsUpdate=!0)})}var Qf={value:0},$f={grass:{amp:{value:0},period:{value:4.5},spread:{value:.3},ampMax:{value:0}},shrub:{amp:{value:0},period:{value:5.5},spread:{value:.3},ampMax:{value:0}},canopy:{amp:{value:0},period:{value:6.5},spread:{value:.3},ampMax:{value:0}},bush:{amp:{value:0},period:{value:4.5},spread:{value:.2},ampMax:{value:0}}};function ep(e){Qf.value=e}function tp(e,t,n,r,i){$f[e].amp.value=Math.max(0,t),n&&($f[e].period.value=n),r!==void 0&&($f[e].spread.value=Math.max(0,r)),i!==void 0&&($f[e].ampMax.value=Math.max(0,i))}var np=`
uniform float uTime;
uniform float uSwayAmp;
uniform float uSwayPeriod;
uniform float uSwaySpread;
uniform float uSwayAmpMax;
uniform float uSwayHeight;
#ifdef LF_SWAY_ATTR
attribute float swayWeight;
#endif
`,rp=`
{
#ifdef LF_SWAY_ATTR
  float lfW = clamp( swayWeight, 0.0, 1.0 );
#else
  float lfW = clamp( position.y / max( uSwayHeight, 1e-3 ), 0.0, 1.0 );
#endif
  lfW *= lfW;
  vec4 lfPivot = vec4( 0.0, 0.0, 0.0, 1.0 );
  vec4 lfAxis = vec4( 1.0, 0.0, 0.0, 0.0 );
#ifdef USE_INSTANCING
  lfPivot = instanceMatrix * lfPivot;
  lfAxis = instanceMatrix * lfAxis;
#endif
#ifdef USE_BATCHING
  lfPivot = batchingMatrix * lfPivot; // BatchedMesh: per-instance phase seed (PR4a)
  lfAxis = batchingMatrix * lfAxis;
#endif
  lfPivot = modelMatrix * lfPivot;
  // Offset is object space, so the world tip is amp · instance scale; uSwayAmpMax > 0 caps that.
  float lfScale = max( length( lfAxis.xyz ), 1e-3 );
  float lfAmp = uSwayAmp;
  if ( uSwayAmpMax > 0.0 ) lfAmp = min( lfAmp, uSwayAmpMax / lfScale );
  float lfSeed = fract( sin( dot( lfPivot.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
  float lfPeriod = uSwayPeriod * ( 1.0 - 0.5 * uSwaySpread + uSwaySpread * lfSeed );
  float lfPh = uTime * ( 6.2831853 / lfPeriod ) + lfSeed * 6.2831853;
  transformed.xz += vec2( sin( lfPh ), 0.6 * cos( lfPh * 0.83 + 1.7 ) ) * ( lfAmp * lfW );
}
`;function ip(e,t){let n=e.userData.lfPatches??=[];n.push(t),e.onBeforeCompile=e=>{for(let t of n)t.apply(e)};let r=n.map(e=>e.key).join(`+`);e.customProgramCacheKey=()=>r}function ap(e,t){let n=$f[t.class],r={value:t.height};t.weights===`attribute`&&(e.defines={...e.defines??{},LF_SWAY_ATTR:``}),ip(e,{key:`lf-sway-${t.weights}`,apply:e=>{e.uniforms.uTime=Qf,e.uniforms.uSwayAmp=n.amp,e.uniforms.uSwayPeriod=n.period,e.uniforms.uSwaySpread=n.spread,e.uniforms.uSwayAmpMax=n.ampMax,e.uniforms.uSwayHeight=r,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${np}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${rp}`)}}),e.userData.sway={class:t.class,height:t.height,weights:t.weights}}var op=.5,sp=`
#ifdef USE_ALPHATEST
  if ( diffuseColor.a < alphaTest * opacity ) discard;
  diffuseColor.a = opacity;
#endif
`;function cp(e){let t=new ko(e);return Object.defineProperty(t,"transparent",{get:()=>!1,set:()=>{},configurable:!0}),t.alphaTest=op,t.alphaHash=!0,t.side=2,t.shadowSide=2,t.userData.foliage=!0,ip(t,{key:`lf-foliage`,apply:e=>{e.fragmentShader=e.fragmentShader.replace(`#include <alphatest_fragment>`,sp)}}),t}var lp={roughness:.16,opacity:.9,core:X[`deep-tip`],edge:X.deep,murk:X.wetsoil,murkMax:.35,foam:X.foam,foamMax:.3},up=null;function dp(){if(up)return up;let e=new ko({color:16777215,roughness:lp.roughness,metalness:0,transparent:!0,opacity:lp.opacity,depthWrite:!1,fog:!0}),t=e=>new G(e);e.uniforms={uTime:{value:0},uClarity:{value:.15},uFoam:{value:1}};let n={uLfWaterCore:{value:t(lp.core)},uLfWaterEdge:{value:t(lp.edge)},uLfWaterMurk:{value:t(lp.murk)},uLfWaterFoam:{value:t(lp.foam)}};return ip(e,{key:`lf-water`,apply:t=>{Object.assign(t.uniforms,e.uniforms,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vLfWaterUv;
attribute float across;
varying float vLfAcross;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLfWaterUv = uv;
vLfAcross = across;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vLfWaterUv;
varying float vLfAcross;
uniform float uTime;
uniform float uClarity;
uniform float uFoam;
uniform vec3 uLfWaterCore;
uniform vec3 uLfWaterEdge;
uniform vec3 uLfWaterMurk;
uniform vec3 uLfWaterFoam;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  float lfAcross = clamp( vLfAcross, 0.0, 1.0 );
  vec3 lfCol = mix( uLfWaterCore, uLfWaterEdge, smoothstep( 0.35, 1.0, lfAcross ) );
  lfCol = mix( lfCol, uLfWaterMurk, ${lp.murkMax.toFixed(3)} * ( 1.0 - clamp( uClarity, 0.0, 1.0 ) ) );
  float lfFoam = smoothstep( 0.72, 1.0, lfAcross ) * uFoam * ( 0.9 + 0.1 * sin( uTime * 1.5708 ) );
  lfCol = mix( lfCol, uLfWaterFoam, lfFoam * ${lp.foamMax.toFixed(3)} );
  diffuseColor.rgb *= lfCol;
}`)}}),e.name=`lf-water`,e.userData.paletteKey=`deep-tip`,up=e,e}var fp=new Map,pp=0;function mp(e){if(!e)return null;let t=e===!0?{}:e;return{class:t.class??`shrub`,height:t.height??1,weights:t.weights??`height`}}function hp(e,t,n,r){return[typeof e==`number`?`#${e.toString(16).padStart(6,`0`)}`:e,t.variant??`matte`,n.toFixed(3),t.foliage?`foliage`:``,r?`sway:${r.class}:${r.height}:${r.weights}`:``,t.side??``,t.maps?JSON.stringify(t.maps):``].join(`|`)}function gp(e,t={}){let n=typeof e==`number`?Bf(e):e;if(n&&Rf.has(n))throw Error(`[art] ${n} is reserved for interact ghosts, not lit albedo`);if(typeof e==`string`&&!zf(e))throw Error(`[art] unknown palette key ${e}`);let r=typeof e==`number`?e:X[e],i=t.variant??`matte`,a=t.roughness??Wf[i],o=mp(t.sway),s=hp(e,t,a,o);if(!t.exclusive){let e=fp.get(s);if(e)return e}let c={color:r,roughness:a,metalness:0};t.side!==void 0&&(c.side=t.side);let l=t.foliage?cp(c):new ko(c);return t.side!==void 0&&(l.side=t.side),o&&ap(l,o),t.maps&&Zf(l,t.maps),l.name=s,l.userData.paletteKey=typeof e==`number`?null:e,t.exclusive?pp++:fp.set(s,l),l}var _p={world:10,keeper:3},vp=[],yp=new Set,bp=new Set([6056520,9416331]);function xp(e,t){return t===`world`?`matte`:e<.6?`satin`:e<.75?`skin`:`matte`}function Sp(e,t,n){let r=xp(t,n),i=Uf(e,_p[n]);if(i&&!yp.has(i.key))for(let t of yp){let r=Hf(e,X[t]);r<=_p[n]&&r<=i.dE+.5&&!Rf.has(t)&&(i={key:t,dE:r})}if(i&&yp.add(i.key),i)return{color:i.key,dE:i.dE,variant:r};let a=-1,o=1/0;for(let t of vp){let n=Hf(e,t);n<o&&(a=t,o=n)}return a>=0&&o<=3?{color:a,dE:o,variant:r}:(vp.push(e),{color:e,dE:0,variant:r})}function Cp(e,t,n){let r=Sp(e,t,n);return gp(r.color,{variant:r.variant,exclusive:n===`world`&&bp.has(e)})}function wp(e){return e<0?0:e<.4?e/.4*.16:.16+(1-(1-Math.min(1,Math.max(0,(e-.4)/2.5)))**3)*.84}function Tp(e,t,n){if(n)return 0;let r=4.2+t%7*.42,i=(2+t%4*.55)/100;return Math.sin(e/r*Math.PI*2+t*1.7)*i}function Ep(e,t,n){return Math.max(t,Math.min(n,e))}function Dp(e,t,n,r){return e+(t-e)*(1-Math.exp(-n*r))}function Op(e){return 1-(1-Ep(e,0,1))**3}function kp(e){let t=Ep(e,0,1);return t*t*(3-2*t)}var Ap=.001;function jp(e,t,n=Ap){let r=[],i=new Map;for(let t of e)i.has(t.name)&&r.push(`duplicate bone "${t.name}"`),i.set(t.name,t);let a=new Set(t.map(e=>e.name));for(let e of t){let t=i.get(e.name);if(!t){r.push(`missing bone "${e.name}"`);continue}(e.parent===null?t.parent===null||!a.has(t.parent):t.parent===e.parent)||r.push(`"${e.name}" parent is "${t.parent}", expected "${e.parent}"`);let o=Math.hypot(t.offset[0]-e.offset[0],t.offset[1]-e.offset[1],t.offset[2]-e.offset[2]);if(o<=n||r.push(`"${e.name}" offset [${t.offset.join(`, `)}] is ${(o*1e3).toFixed(2)} mm from [${e.offset.join(`, `)}]`),t.world&&e.world){let i=Math.hypot(...t.world.map((t,n)=>t-e.world[n]));i<=n||r.push(`"${e.name}" world position is ${(i*1e3).toFixed(2)} mm off`)}for(let[n,i]of[[`candidate`,t.rotation],[`rig`,e.rotation]]){if(!i)continue;let t=i[3]<0?-1:1;Math.max(Math.abs(i[0]),Math.abs(i[1]),Math.abs(i[2]),Math.abs(t*i[3]-1))<=1e-4||r.push(`"${e.name}" ${n} rest rotation [${i.join(`, `)}] is not identity`)}}return r}var Mp=.12,Np=.25;function Pp(e){return e>=.12?Np+.75*Math.min(1,(e-Mp)/.88):0}var Fp={loco:.2,locoReduced:.16,stop:.25,stopReduced:.18,prepare:.28,settle:.32,actExit:.32,actReduced:.16},Ip=[`hips`,`spine`,`chest`,`neck`,`head`,`hair`,`armUL`,`armLL`,`handL`,`armUR`,`armLR`,`handR`,`legUL`,`legLL`,`footL`,`legUR`,`legLR`,`footR`,`panelL`,`panelR`],Lp=.9,Rp=`/life-formed-play/models/keeper/female/keeper_female.glb`;function zp(e=typeof window>`u`?``:window.location.search){return Rp}var Bp={walk:1.4,jog:1.6,wade:1,carry:1.2},Vp={walk:1.35,jog:2,wade:.85,carry:1.1},Hp=new Jt,Up=new En;function Wp(e,t,n,r){Up.set(e,t,n),Hp.setFromEuler(Up),r.push(Hp.x,Hp.y,Hp.z,Hp.w)}function Gp(e,t){let n=t-Math.floor(t),r=0;for(;r<e.length-1&&e[r+1][0]<n;)r++;let i=e[r],a=e[Math.min(r+1,e.length-1)],o=a[0]-i[0],s=o>0?(n-i[0])/o:0,c=s*s*(3-2*s);return i[1]+(a[1]-i[1])*c}var Kp=[[0,-1],[.15,-.55],[.32,.05],[.48,.62],[.58,.9],[.72,.05],[.86,-.72],[1,-1]],qp=[[0,.16],[.15,.38],[.32,.14],[.48,.3],[.58,.62],[.72,1],[.86,.4],[1,.16]],Jp=[[0,.2],[.15,.02],[.32,0],[.48,-.22],[.58,-.06],[.72,.28],[.86,.2],[1,.2]],Yp=.08,Xp=.2,Zp=.4,Qp=.2,$p=.2;function em(e){let t=e-Yp-Math.floor(e-Yp),n;if(t<=.32)return 1;if(t<.52)n=1-(t-Zp+Yp)/Qp;else if(t>.8)n=(t-.8)/Xp;else return 0;return n*n*(3-2*n)}var tm=[`legUL`,`legLL`,`footL`,`legUR`,`legLR`,`footR`],nm=.065,rm=.01,im=.895,am=.01,om=.3,sm=.3,cm=e=>{let t=Ep(e,0,1);return t*t*(3-2*t)};function lm(e,t,n,r,i){let a=e-Yp-Math.floor(e-Yp),o=.32;if(a>.8)return nm;let s=Math.min(a,o),c=n+nm-i*s+rm*s/o,l=cm(a/am),u=cm((a-.31)/am);return(nm+(c-t-nm)*l)*(1-u)+(c-r)*u}function um(e,t,n){let r=Gp(Kp,e);return{unit:r,thigh:r*t,shin:.1+Gp(qp,e)*n,foot:Gp(Jp,e)}}function dm(e,t){let n=e.parent.getWorldQuaternion(new Jt),r=e.getWorldQuaternion(new Jt);e.quaternion.copy(n.invert().multiply(t).multiply(r))}function fm(e,t,n){let r=Math.cos(n),i=Math.sin(n);return Math.hypot(e.y+t.y*r-t.z*i,e.z+t.y*i+t.z*r)}var pm=class{root=new Wn;visualOffset=new Wn;groundSnap=!0;bones=new Map;socketL=new Un;socketR=new Un;socketTwo=new Un;mixer;yaw=0;speed=0;proceduralActions=new Map;embeddedActions=new Map;actions=this.proceduralActions;embeddedActive=!1;lastLocomotion=`idle`;kneelHold=null;soleSamples=null;soleUndo=[];locomotionFadeLeft=0;current=`idle`;locked=!1;costume=[];hair=new qi;rest=[];skins=[];reduced=!1;phase=0;holdL=!1;holdR=!1;tmp=new V;tmp2=new V;plantAt=[new V,new V];footRestY=Lp;plantUndo=null;walkTracks=null;pinStride=1;pinK=1;pinRef=null;walkSince=-1/0;secondaryHook=null;fades=[];constructor(){this.buildRig(),this.buildClips(),this.mixer=new ac(this.root);for(let[e,t]of this.clipList){let n=this.mixer.clipAction(t);n.clampWhenFinished=!Sm.has(e),n.setLoop(Sm.has(e)?We:Ue,Sm.has(e)?1/0:1),this.proceduralActions.set(e,n)}this.mixer.addEventListener(`finished`,e=>{if(!this.embeddedActive||!gm.has(this.current)||e.action!==this.embeddedActions.get(this.current)||this.kneelHold===`holding`)return;let t=this.kneelHold===`rising`;this.clearKneelHold(),this.locked=!1;let n=this.speed>=.15?this.lastLocomotion:`idle`;this.fadeTo(n,t?vm:this.reduced?Fp.actReduced:vm,!0)}),this.applyCostume(),this.fadeTo(`idle`,0,!0)}clipList=[];applyCostume(){let e=this.skins.length>0;for(let t of this.costume)t.visible=!e;for(let e of this.skins)e.visible=!0}restPose(){return this.rest.map(e=>({...e,offset:[...e.offset],world:e.world&&[...e.world],rotation:e.rotation&&[...e.rotation]}))}get skinned(){return this.skins.length>0}get embedded(){return this.embeddedActive}boneCount(){let e=0;return this.root.traverse(t=>{t.isBone&&e++}),e}embeddedClipNames(){return this.embeddedActive?[...this.embeddedActions.keys()]:[]}resetRigToRest(){this.plantUndo=null,this.soleUndo=[],this.locomotionFadeLeft=0;for(let e of this.rest){let t=this.bones.get(e.name);t&&(t.position.set(e.offset[0],e.offset[1],e.offset[2]),t.quaternion.identity(),t.scale.set(1,1,1))}this.root.updateMatrixWorld(!0)}adoptModel(e,t){if(this.skins.length)return!1;let n=[];if(e.traverse(e=>{e.isSkinnedMesh&&n.push(e)}),!n.length)return console.warn(`[keeper] model has no SkinnedMesh; keeping box costume`),!1;e.updateMatrixWorld(!0);let r=new Map;for(let e of n)for(let t of e.skeleton.bones)r.set(t.name,t);let i=jp([...r.values()].map(e=>({name:e.name,parent:e.parent?.isBone?e.parent.name:null,offset:[e.position.x,e.position.y,e.position.z]})),this.rest),a=new Map;for(let e of this.rest){let t=e.parent?a.get(e.parent):new V;a.set(e.name,t.clone().add(new V(...e.offset)))}let o=new V;for(let t of Ip){let n=r.get(t);if(!n)continue;let s=2*Math.acos(Math.min(1,Math.abs(n.quaternion.w)));s>.01&&i.push(`"${t}" rest rotation is ${s.toFixed(3)} rad, expected identity`),e.worldToLocal(n.getWorldPosition(o));let c=o.distanceTo(a.get(t));c>.001&&i.push(`"${t}" model-space rest position is ${(c*1e3).toFixed(2)} mm off (armature transform?)`)}if(i.length)return console.warn(`[keeper] model rejected; keeping box costume:
  `+i.join(`
  `)),!1;this.resetRigToRest();for(let e of n){let t=e.skeleton;for(let e of t.bones){let t=e.parent?this.bones.get(e.parent.name):void 0;!this.bones.has(e.name)&&t&&r.get(e.parent.name)===e.parent&&t.add(e)}let n=t.bones.map(e=>this.bones.get(e.name)??e);e.bind(new Zi(n,t.boneInverses),e.bindMatrix),e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!0,this.visualOffset.add(e)}return this.skins.push(...n),this.requestGroundSnap(),this.applyCostume(),t&&t.length>0&&this.bindEmbeddedClips(t),!0}bindEmbeddedClips(e){let t=new Map;try{for(let n of mm){let r=ts.findByName([...e],n);if(!r)throw Error(`Missing female keeper clip: ${n}`);for(let e of r.tracks){let t=nc.parseTrackName(e.name).nodeName;if(!this.root.getObjectByName(t))throw Error(`Unresolved track: ${n} / ${e.name}`)}let i=this.mixer.clipAction(r,this.root),a=hm.has(n);i.setLoop(a?We:Ue,a?1/0:1),i.clampWhenFinished=!a,t.set(n,i)}}catch(e){console.warn(`[keeper] embedded clips unavailable; using procedural fallback:`,e);for(let e of t.values())e.stop();return this.useProceduralFallback(),!1}this.clearKneelHold();for(let e of this.proceduralActions.values())e.stop();for(let e of this.embeddedActions.values())e.stop();this.resetRigToRest(),this.embeddedActions=t,this.actions=this.embeddedActions,this.embeddedActive=!0;let n=this.resolveClip(this.current),r=hm.has(n);return this.current=``,this.fadeTo(n,0,r),!0}useProceduralFallback(){this.clearKneelHold();for(let e of this.embeddedActions.values())e.stop();this.embeddedActions.clear(),this.embeddedActive=!1,this.actions=this.proceduralActions,this.resetRigToRest();let e=this.proceduralActions.has(this.current)?this.current:`idle`;this.current=``,this.fadeTo(e,0,Sm.has(e))}resolveClip(e){return!this.embeddedActive||this.embeddedActions.has(e)?e:e===`carry_front_twohand`||e===`carry_side_onehand`?`carry`:e===`jog`||e===`wade_walk`?`walk`:e===`reach_pickup`||e===`place_down`||e===`place_plank`||e===`place_stone`||e===`pull_tug`?`bend`:e===`kneel_down`||e===`kneel_up`||e===`kneel_idle`||e===`kneel_scrub_loop`||e===`dig_loop`||e===`place_marker`||e===`plant_set`||e===`hammer_soft_oneshot`?`kneel`:`idle`}setReduced(e){this.reduced=e}clearKneelHold(){if(!this.kneelHold)return;this.kneelHold=null;let e=this.embeddedActions.get(`kneel`);e&&(e.timeScale=1)}canContinueKneel(e){return this.embeddedActive&&this.kneelHold===`holding`&&_m.has(e)}continueKneel(){let e=this.embeddedActions.get(`kneel`);return!e||this.current!==`kneel`?!1:this.kneelHold===`holding`?(this.locked=!0,!0):!e.enabled||!e.isScheduled()||e.paused?!1:(e.timeScale>=0&&e.time>xm&&(e.time=Math.max(0,e.getClip().duration-e.time)),e.timeScale=1,this.kneelHold=`holding`,this.locked=!0,!0)}startHeldKneel(e){this.clearKneelHold(),this.locked=!0,this.fadeTo(`kneel`,this.reduced?Fp.actReduced:e,!1),this.embeddedActions.get(`kneel`).timeScale=1,this.kneelHold=`holding`}riseFromKneel(){this.kneelHold=`rising`;let e=this.embeddedActions.get(`kneel`);e.paused=!1,e.timeScale=e.time<ym?-1:1,this.locked=!0}play(e,t,n=vm){let r=this.resolveClip(e);if(this.actions.has(r)){if(this.embeddedActive&&_m.has(e)){if(e===`kneel`&&!this.kneelHold&&this.current===`kneel`&&this.embeddedActions.get(`kneel`).isRunning()){this.locked=!0;return}if(this.continueKneel())return;if(t&&(e===`kneel_scrub_loop`||e===`dig_loop`)||e===`kneel_down`){this.startHeldKneel(n);return}}if(this.embeddedActive&&gm.has(r)){this.kneelHold&&(this.clearKneelHold(),this.current===r&&(this.embeddedActions.get(`kneel`).paused=!0)),this.locked=!0,this.fadeTo(r,this.reduced?Fp.actReduced:n,!1);return}this.locked=!t||!wm.has(r),t||(this.locked=!0),(wm.has(r)||r===`idle`||r===`kneel_idle`||r===`kneel_scrub_loop`||r===`dig_loop`||r===`wade_walk`)&&(this.locked=r!==`idle`&&!wm.has(r)&&r!==`wade_walk`),this.fadeTo(r,this.reduced?Math.min(.18,n):n,t||Sm.has(r))}}playOnce(e,t=vm){let n=this.resolveClip(e);if(this.actions.has(n)){if(this.embeddedActive&&_m.has(e)){if(e===`kneel`&&!this.kneelHold&&this.current===`kneel`&&this.embeddedActions.get(`kneel`).isRunning()){this.locked=!0;return}if(this.continueKneel())return;if(e===`kneel_down`){this.startHeldKneel(t);return}}if(this.embeddedActive&&this.kneelHold){if(e===`kneel_up`||e===`stand_brush_off`||e===`idle`){this.kneelHold===`holding`&&this.riseFromKneel();return}this.clearKneelHold(),this.current===n&&(this.embeddedActions.get(n).paused=!0)}this.locked=!0,this.fadeTo(n,this.reduced?Fp.actReduced:t,!1)}}release(){if(this.embeddedActive&&this.kneelHold){this.kneelHold===`holding`&&this.riseFromKneel(),this.locked=!0;return}this.locked=!1}get lockedInAction(){return this.locked}clipName(){return this.current}setGait(e,t,n){if(this.speed=e,this.locked){this.embeddedActive&&this.kneelHold===`rising`&&(this.lastLocomotion=e<.15?`idle`:n?`carry`:`walk`);return}let r=`idle`;e>=.15?r=n===`two`?this.embeddedActive?`carry`:`carry_front_twohand`:n===`side`?this.embeddedActive?`carry`:`carry_side_onehand`:t===`jog`?this.embeddedActive?`walk`:`jog`:t===`wade`?this.embeddedActive?`walk`:`wade_walk`:`walk`:n&&(r=`idle`),this.lastLocomotion=r;let i=r===`idle`&&wm.has(this.current),a=!wm.has(this.current)&&this.current!==`idle`&&!this.current.startsWith(`turn_`),o=this.reduced?Fp.locoReduced:this.embeddedActive?vm:Fp.loco;a?o=this.reduced?Fp.actReduced:this.embeddedActive?vm:Fp.actExit:i&&(o=this.reduced?Fp.stopReduced:this.embeddedActive?vm:Fp.stop),r!==this.current&&this.fadeTo(r,o,!0);let s=this.actions.get(this.current);if(!s)return;if(e<.15||r===`idle`){s.timeScale=+(r===`idle`);return}let c=Cm(r);if(this.embeddedActive){s.timeScale=Ep(e/Vp[c],.5,1.35);return}let l=(Bp[c]??1.4)*this.root.scale.x,u=s.getClip().duration;s.timeScale=Ep(e/(l*Ep(e/Vp[c],.55,1))*u,.35,1.4),r===`walk`&&(this.pinStride=e/this.root.scale.x*u/s.timeScale,this.pinK=Ep(e/Vp[c],.55,1))}update(e,t,n){if(this.embeddedActive){for(let e of this.soleUndo)e.bone.quaternion.copy(e.q);if(this.soleUndo=[],this.kneelHold===`holding`){let t=this.embeddedActions.get(`kneel`);t.timeScale=e>0?Ep((bm-t.time)/e,0,1):0}this.mixer.update(e);let t=this.actions.get(this.current);if(t&&wm.has(this.current)){let e=Math.max(.001,t.getClip().duration);this.phase=t.time%e/e}this.holdL=!1,this.holdR=!1,!this.locked&&this.speed<.15&&wm.has(this.current)&&this.fadeTo(`idle`,this.reduced?Fp.stopReduced:vm,!0),this.groundCrossfadeFeet(e);return}if(this.plantUndo){let e=this.plantUndo;tm.forEach((t,n)=>this.bones.get(t).quaternion.copy(e.q[n])),this.bones.get(`hips`).position.y=e.hipY,this.plantUndo=null}this.mixer.update(e),this.secondaryHook?.(e);let r=this.actions.get(this.current);if(r&&wm.has(this.current)){let e=Math.max(.001,r.getClip().duration);if(this.phase=r.time%e/e,this.speed>=.15){let e=Ep(this.speed/Vp[Cm(this.current)],.55,1);this.scaleLegs(e),this.plantFeet()}else this.holdL=!1,this.holdR=!1}else this.holdL=!1,this.holdR=!1;this.plantWalk(),this.secondary(e,t,n),this.speed<.15&&this.current.startsWith(`carry`)===!1&&this.locked,!this.locked&&this.speed<.15&&(this.current===`walk`||this.current===`jog`||this.current===`wade_walk`)&&this.fadeTo(`idle`,this.reduced?Fp.stopReduced:Fp.stop,!0)}scaleLegs(e){let t=(t,n)=>{let r=this.bones.get(t);r&&(r.rotation.x=n+(r.rotation.x-n)*e)};t(`legUL`,0),t(`legUR`,0),t(`legLL`,.12),t(`legLR`,.12),t(`footL`,0),t(`footR`,0)}requestGroundSnap(){this.groundSnap=!0}updateGroundOffset(e,t,n,r=!1){let i=this.visualOffset.position,a=Ep(e===null?0:e-t,-.02,.1);if(this.groundSnap)i.y=a,this.groundSnap=!1;else if(!r&&n>0){let e=i.y;i.y+=(a-i.y)*(1-Math.exp(-n/.08)),Math.abs(a-i.y)<1e-5&&(i.y=a);let t=.18*n;i.y=e+Ep(i.y-e,-t,t)}}get holdingKneel(){return this.kneelHold===`holding`||this.locked&&this.kneelHold!==`rising`&&this.current.includes(`kneel`)}feet(){let e=this.speed>=.15&&wm.has(this.current),t=(t,n)=>{let r=this.bones.get(t),i=new V;return r&&(r.updateWorldMatrix(!0,!1),r.getWorldPosition(i)),{x:i.x,y:i.y,z:i.z,contact:!e||n}};return{L:t(`footL`,this.holdL),R:t(`footR`,this.holdR)}}gait(){let e=this.actions.get(this.current),t=e?e.timeScale:0,n=e?Math.max(.001,e.getClip().duration):1,r=wm.has(this.current)&&this.speed>=.15;return{speed:this.speed,clip:this.current,timeScale:t,cycleHz:r?t/n:0}}animLog(){return this.fades.slice()}lookAt(e){let t=this.bones.get(`head`),n=this.bones.get(`neck`);if(!t||!n||!e||this.reduced)return;t.updateWorldMatrix(!0,!1),t.getWorldPosition(this.tmp),this.tmp2.copy(e).sub(this.tmp);let r=Math.atan2(this.tmp2.x,this.tmp2.z)-this.yaw,i=Math.atan2(Math.sin(r),Math.cos(r));t.rotation.y=Ep(i,-.6,.6),t.rotation.x=Ep(-this.tmp2.y*.15,-.25,.2)}plantFeet(){this.holdL=this.phase<.55,this.holdR=this.phase>=.5||this.phase<.05}plantWalk(){let e=this.actions.get(`walk`),t=e&&e.enabled&&e.isScheduled()?e.getEffectiveWeight():0,n=this.bones.get(`hips`),r=n?.parent;if(!e||!n||!r||!(t>0))return;let i=Math.max(.001,e.getClip().duration),a=e.time%i/i,o=t*t*(3-2*t),s=[[`legUL`,`legLL`,`footL`,em(a)],[`legUR`,`legLR`,`footR`,em(a+.5)]],c=this.pinRefs(e,r,i),l=o*cm((this.mixer.time-this.walkSince-om)/sm),u=[0,0];this.plantUndo={hipY:n.position.y,q:tm.map(e=>this.bones.get(e).quaternion.clone())};let d=t<1?this.sampleWalk(e,e.time,this.pinK):null;this.root.updateMatrixWorld(!0);let f=0,p=0;for(let e=0;e<2;e++){let[t,n,i,o]=s[e],d=this.bones.get(t),m=this.bones.get(i),h=r.worldToLocal(m.getWorldPosition(this.plantAt[e])),g=r.worldToLocal(d.getWorldPosition(this.tmp)),_=lm(a+.5*e,h.z,c.z0[e],c.z1[e],this.pinStride);u[e]=_*l*l*l;let v=fm(this.bones.get(n).position,m.position,$p),y=e=>o*(g.y-this.footRestY-Math.sqrt(Math.max(0,v*v-((h.x-g.x)**2+(e-g.z)**2))));p=Math.max(p,y(h.z)),f=Math.max(f,y(h.z+o*_))}if(f=Math.max(f,n.position.y-im),f=p*t+l*(f-p),d){d(),this.root.updateMatrixWorld(!0);for(let e=0;e<2;e++)r.worldToLocal(this.bones.get(s[e][2]).getWorldPosition(this.plantAt[e]))}n.position.y-=f,n.updateMatrixWorld(!0);for(let e=0;e<2;e++){let[r,i,a,c]=s[e];if(!(f>0)&&!(c>0))continue;let d=this.bones.get(r),p=this.bones.get(i),m=this.bones.get(a),h=this.plantAt[e],g=[d.rotation.x,p.rotation.x,m.rotation.x],_=this.solveLeg(d,p,m,h),v=d.rotation.x+p.rotation.x+m.rotation.x;h.y=this.footRestY,h.z+=c*u[e];let y=this.solveLeg(d,p,m,h);d.rotation.x=_.thigh+(y.thigh-_.thigh)*c,p.rotation.x=_.knee+(y.knee-_.knee)*c,m.rotation.x=v*(1-c)-d.rotation.x-p.rotation.x,d.rotation.z-=n.rotation.z*c*l*l*l,t<1&&(d.rotation.x=g[0]+(d.rotation.x-g[0])*o,p.rotation.x=g[1]+(p.rotation.x-g[1])*o,m.rotation.x=g[2]+(m.rotation.x-g[2])*o)}}pinRefs(e,t,n){let r=this.pinK;if(this.pinRef?.k===r)return this.pinRef;let i=[],a=[];for(let o=0;o<2;o++)for(let[s,c]of[[Yp,i],[Zp,a]]){let i=this.sampleWalk(e,(s+.5*o)%1*n,r);this.root.updateMatrixWorld(!0),c.push(t.worldToLocal(this.bones.get(o?`footR`:`footL`).getWorldPosition(this.tmp)).z),i()}return this.pinRef={k:r,z0:i,z1:a}}sampleWalk(e,t=e.time,n=1){this.walkTracks??=e.getClip().tracks.flatMap(e=>{let[t,n]=e.name.split(`.`),r=this.bones.get(t);if(!r||t!==`hips`&&!tm.includes(t))return[];let i=e.createInterpolant();return n===`quaternion`||n===`position`?[{to:r[n],at:i}]:[]});let r=this.walkTracks.map(({to:e})=>e.toArray());for(let{to:e,at:n}of this.walkTracks)e.fromArray(n.evaluate(t));return n<1&&this.scaleLegs(n),()=>this.walkTracks.forEach(({to:e},t)=>e.fromArray(r[t]))}solveLeg(e,t,n,r){let i=e.parent,a=i.worldToLocal(i.parent.localToWorld(this.tmp2.copy(r))).sub(e.position),o=Math.hypot(t.position.y,t.position.z),s=Math.hypot(n.position.y,n.position.z),c=Math.atan2(t.position.z,t.position.y)-Math.atan2(n.position.z,n.position.y),l=Ep(Math.hypot(a.y,a.z),Math.abs(o-s)+1e-4,fm(t.position,n.position,$p)),u=c+Math.acos(Ep((l*l-o*o-s*s)/(2*o*s),-1,1)),d=Math.cos(u),f=Math.sin(u),p=Math.atan2(a.z,a.y)-Math.atan2(t.position.z+n.position.y*f+n.position.z*d,t.position.y+n.position.y*d-n.position.z*f);return{thigh:Math.atan2(Math.sin(p),Math.cos(p)),knee:u}}secondary(e,t,n){let r=this.bones.get(`hair`);if(this.reduced)return;let i=Math.hypot(t,n);if(r&&!this.secondaryHook){let t=-Ep(i*.08,0,.22),n=1-Math.exp(-e/.28);r.rotation.x+=(t-r.rotation.x)*n*.8,r.rotation.z+=(Math.sin(performance.now()*.002)*.04-r.rotation.z)*n}if(this.current===`idle`&&!this.locked){let e=this.bones.get(`chest`);if(e){let t=Math.sin(performance.now()/3500*Math.PI*2)*.012;e.position.y=.2+t}}}fadeTo(e,t,n){let r=this.actions.get(e);if(!r)return;if(this.embeddedActive&&this.kneelHold&&e!==`kneel`&&this.clearKneelHold(),this.current===e&&r.isRunning()){r.setLoop(n?We:Ue,n?1/0:1),r.clampWhenFinished=!n;return}let i=this.actions.get(this.current);if(this.fades.push({t:Math.round(performance.now()),from:this.current,to:e,fadeMs:Math.round(Math.max(.05,t)*1e3)}),this.fades.length>256&&this.fades.shift(),r.reset(),e===`walk`&&(this.walkSince=this.mixer.time),r.setLoop(n?We:Ue,n?1/0:1),r.clampWhenFinished=!n,r.enabled=!0,t>0){let e=Math.max(.05,t);r.fadeIn(e).play(),i&&i!==r&&i.fadeOut(e)}else r.setEffectiveWeight(1),r.play(),i&&i!==r&&i.stop();this.current=e;let a=this.embeddedActive&&t>0&&!!i&&i!==r&&(e===`walk`||e===`carry`||e===`idle`&&(i===this.embeddedActions.get(`walk`)||i===this.embeddedActions.get(`carry`)));this.locomotionFadeLeft=a?Math.max(.05,t):0}groundCrossfadeFeet(e){if(this.locomotionFadeLeft<=0)return;if(this.locomotionFadeLeft-=Math.max(0,e),this.locomotionFadeLeft<=1e-6){this.locomotionFadeLeft=0;return}let t=this.bones.get(`hips`)?.parent;if(!t||!this.skins.length)return;this.root.updateMatrixWorld(!0),this.soleSamples||=this.cacheSoleSamples();let n=t.matrixWorld.clone().invert(),r=t.getWorldScale(new V).y||1;for(let e=0;e<2;e++){let i=e===0?`L`:`R`,a=this.bones.get(`legU`+i),o=this.bones.get(`legL`+i),s=this.bones.get(`foot`+i),c=this.soleSamples[e];if(!c.length)continue;let l=()=>{let e=1/0,t=new V,r=new V,i=new Map;for(let a of c){t.set(0,0,0);for(let e of a){let a=i.get(e.bone);a||(a=new W().multiplyMatrices(n,e.bone.matrixWorld),i.set(e.bone,a)),t.addScaledVector(r.copy(e.point).applyMatrix4(a),e.weight)}t.y<e&&(e=t.y)}return e},u=l();for(let e=0;e<2&&u<-.0021;e++){if(e===0)for(let e of[a,o,s])this.soleUndo.push({bone:e,q:e.quaternion.clone()});let n=a.getWorldPosition(new V),i=o.getWorldPosition(new V),c=s.getWorldPosition(new V),d=s.getWorldQuaternion(new Jt),f=new V(0,1,0).applyQuaternion(t.getWorldQuaternion(new Jt)),p=c.clone().addScaledVector(f,(-.002-u)*r),m=n.distanceTo(i),h=i.distanceTo(c),g=p.clone().sub(n),_=Ep(g.length(),Math.abs(m-h)+1e-5,m+h-1e-5);g.normalize();let v=(m*m-h*h+_*_)/(2*_),y=i.clone().sub(n);y.addScaledVector(g,-y.dot(g)),y.lengthSq()<1e-8&&(y.set(0,0,1).applyQuaternion(t.getWorldQuaternion(new Jt)),y.addScaledVector(g,-y.dot(g))),y.normalize();let b=n.clone().addScaledVector(g,v).addScaledVector(y,Math.sqrt(Math.max(0,m*m-v*v)));dm(a,new Jt().setFromUnitVectors(i.clone().sub(n).normalize(),b.clone().sub(n).normalize())),a.updateMatrixWorld(!0);let x=o.getWorldPosition(new V),S=s.getWorldPosition(new V);dm(o,new Jt().setFromUnitVectors(S.sub(x).normalize(),p.clone().sub(x).normalize())),o.updateMatrixWorld(!0),s.quaternion.copy(o.getWorldQuaternion(new Jt).invert().multiply(d)),s.updateMatrixWorld(!0),u=l()}}}cacheSoleSamples(){let e=[[],[]];for(let t of this.skins){let n=t.geometry,r=n.getAttribute(`position`),i=n.getAttribute(`skinIndex`),a=n.getAttribute(`skinWeight`);if(r&&i&&a)for(let n=0;n<r.count;n++){let o=-1,s=0;for(let e=0;e<4;e++){let t=a.getComponent(n,e);t>s&&(s=t,o=i.getComponent(n,e))}let c=t.skeleton.bones[o]?.name,l=c===`footL`||c===`toeL`?0:c===`footR`||c===`toeR`?1:-1;if(l<0)continue;let u=new V().fromBufferAttribute(r,n).applyMatrix4(t.bindMatrix),d=[];for(let e=0;e<4;e++){let r=a.getComponent(n,e);if(r===0)continue;let o=i.getComponent(n,e);d.push({bone:t.skeleton.bones[o],point:u.clone().applyMatrix4(t.skeleton.boneInverses[o]),weight:r})}e[l].push(d)}}return e}buildRig(){let e=new Wn;this.visualOffset.name=`keeper-visual-offset`,this.root.add(this.visualOffset),this.visualOffset.add(e);let t=this.bone(`hips`,e,0,Lp,0),n=this.bone(`spine`,t,0,.16,0),r=this.bone(`chest`,n,0,.2,0),i=this.bone(`neck`,r,0,.18,0),a=this.bone(`head`,i,0,.1,0);this.hair=this.bone(`hair`,a,0,.12,.02);let o=this.bone(`armUL`,r,.175,.14,0),s=this.bone(`armLL`,o,0,-.26,0),c=this.bone(`handL`,s,0,-.24,0),l=this.bone(`armUR`,r,-.175,.14,0),u=this.bone(`armLR`,l,0,-.26,0),d=this.bone(`handR`,u,0,-.24,0),f=this.bone(`legUL`,t,.09,-.02,0),p=this.bone(`legLL`,f,0,-.4,0),m=this.bone(`footL`,p,0,-.38,.02),h=this.bone(`legUR`,t,-.09,-.02,0),g=this.bone(`legLR`,h,0,-.4,0);this.bone(`footR`,g,0,-.38,.02),this.footRestY=this.rest.find(e=>e.name===`footL`).world[1],this.bone(`panelL`,r,.16,.02,.08),this.bone(`panelR`,r,-.16,.02,.08),this.socketL.position.set(0,-.02,.04),this.socketR.position.set(0,-.02,.04),this.socketTwo.position.set(0,.02,.22),c.add(this.socketL),d.add(this.socketR),r.add(this.socketTwo),this.dress(r,t,a,o,l,s,u,f,h,p,g,m,this.bones.get(`footR`));let _=new q(new lo(.28,16),new Ci({color:1841431,transparent:!0,opacity:.16,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.02,_.name=`contact-shadow`,this.visualOffset.add(_)}bone(e,t,n,r,i){let a=new qi;a.name=e,a.position.set(n,r,i),t.add(a);let o=t.isBone?this.rest.find(e=>e.name===t.name):void 0,s=o?.world??[0,0,0],c=a.quaternion;return this.rest.push({name:e,parent:o?o.name:null,offset:[n,r,i],world:[s[0]+n,s[1]+r,s[2]+i],rotation:[c.x,c.y,c.z,c.w]}),this.bones.set(e,a),a}mat(e,t){return Cp(e,t,`keeper`)}box(e,t,n,r,i){let a=new q(new so(...t),this.mat(r,i));return a.position.set(...n),a.castShadow=!0,a.receiveShadow=!0,e.add(a),this.costume.push(a),a}sphere(e,t,n,r,i){let a=new q(new _o(t,14,10),this.mat(r,i));return a.position.set(...n),a.castShadow=!0,e.add(a),this.costume.push(a),a}dress(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=12098180;this.box(e,[.4,.34,.2],[0,.02,0],8824450,.9),this.box(e,[.16,.1,.04],[0,.12,.1],8955268,.9),this.box(e,[.09,.07,.02],[-.1,.04,.11],8232312,.92),this.box(e,[.09,.07,.02],[.1,.04,.11],8232312,.92),this.box(t,[.3,.1,.18],[0,.08,.01],8824450,.9),this.box(t,[.32,.04,.19],[0,.02,0],4077875,.94),this.box(t,[.34,.22,.2],[0,-.1,0],9274486,.92),this.box(t,[.08,.08,.04],[-.16,-.02,.08],9078140,.93),this.box(t,[.02,.14,.03],[.14,-.02,.08],6051406,.8),this.box(r,[.09,.24,.09],[.02,-.12,0],8824450,.9),this.box(i,[.09,.24,.09],[-.02,-.12,0],8824450,.9),this.box(a,[.08,.22,.08],[0,-.12,0],p,.66),this.box(o,[.08,.22,.08],[0,-.12,0],p,.66),this.box(s,[.12,.22,.12],[0,-.16,0],9274486,.92),this.box(c,[.12,.22,.12],[0,-.16,0],9274486,.92),this.box(l,[.1,.2,.1],[0,-.16,0],p,.66),this.box(u,[.1,.2,.1],[0,-.16,0],p,.66),this.box(l,[.11,.08,.11],[0,-.28,0],12892324,.9),this.box(u,[.11,.08,.11],[0,-.28,0],12892324,.9),this.box(d,[.1,.08,.18],[0,-.02,.04],4736063,.9),this.box(f,[.1,.08,.18],[0,-.02,.04],4736063,.9),this.sphere(n,.12,[0,.04,0],p,.64),this.sphere(this.hair,.09,[0,.04,0],3877924,.9),this.box(this.hair,[.02,.08,.02],[.06,-.02,.04],3877924,.9),this.eye(n,-.045),this.eye(n,.045)}eye(e,t){this.sphere(e,.012,[t,.02,.1],16117990,.5),this.sphere(e,.007,[t,.02,.11],4873288,.45)}buildClips(){let e=(e,t,n)=>{this.clipList.push([e,this.makeClip(e,t,n)])};e(`idle`,4,[{t:0,pose:{spine:[.02,0,0]},bob:0},{t:.5,pose:{spine:[.03,.04,.02],armUL:[.04,0,.08]},bob:.01},{t:1,pose:{spine:[.02,0,0]},bob:0}]),e(`walk`,1.4/1.35,this.loco(.49,.84,.28,.02,.05)),e(`jog`,1.6/2,this.loco(.62,1.05,.38,.028,.08)),e(`wade_walk`,1/.85,this.loco(.32,.55,.18,.015,.035)),e(`carry_front_twohand`,1.2/1.1,this.loco(.4,.7,.05,.016,.04,Tm)),e(`carry_side_onehand`,1.2/1.1,this.loco(.4,.7,.16,.016,.04,Em)),e(`turn_in_place_L`,.42,[{t:0,pose:{}},{t:.5,pose:{hips:[0,.4,0],legUL:[-.3,0,0],spine:[0,.2,0]}},{t:1,pose:{}}]),e(`turn_in_place_R`,.42,[{t:0,pose:{}},{t:.5,pose:{hips:[0,-.4,0],legUR:[-.3,0,0],spine:[0,-.2,0]}},{t:1,pose:{}}]);let t={legUL:[-.95,.06,.03],legLL:[-1.2,0,0],legUR:[-1.05,-.05,-.02],legLR:[-1.35,0,0],spine:[.26,0,0],chest:[.14,0,0],neck:[.1,0,0],armUL:[-.5,.14,.1],armLL:[-.65,0,0],armUR:[-.45,-.12,-.08],armLR:[-.6,0,0]},n={spine:[.1,0,0],chest:[.04,0,0],legUL:[-.28,.03,0],legLL:[-.4,0,0],legUR:[-.12,0,0],legLR:[-.18,0,0],armUL:[-.18,.04,.06],armUR:[-.12,-.04,-.04]},r={legUL:[-.65,.05,.02],legLL:[-.9,0,0],legUR:[-.72,-.03,-.02],legLR:[-1.05,0,0],spine:[.2,0,0],chest:[.1,0,0],armUL:[-.35,.1,.08],armLL:[-.5,0,0],armUR:[-.3,-.08,-.06],armLR:[-.45,0,0]},i=.58;e(`kneel_down`,.34,[{t:0,pose:{},hip:Lp},{t:.35,pose:n,hip:.82},{t:.7,pose:r,hip:.68},{t:1,pose:t,hip:i}]),e(`kneel_up`,.36,[{t:0,pose:t,hip:i},{t:.3,pose:r,hip:.68},{t:.65,pose:n,hip:.82},{t:1,pose:{},hip:Lp}]),e(`kneel_idle`,1.2,[{t:0,pose:t,hip:i},{t:.5,pose:{...t,spine:[.3,.02,0]},hip:i},{t:1,pose:t,hip:i}]),e(`kneel_scrub_loop`,.8,[{t:0,pose:{...t,armUL:[-.75,.16,.08],armLL:[-.45,0,0]},hip:i},{t:.5,pose:{...t,armUL:[-.95,.2,.1],armLL:[-.75,0,0]},hip:i},{t:1,pose:{...t,armUL:[-.75,.16,.08],armLL:[-.45,0,0]},hip:i}]);let a={spine:[.22,0,0],chest:[.1,0,0],legUL:[-.55,.03,0],legLL:[-.85,0,0],legUR:[-.5,-.03,0],legLR:[-.8,0,0],armUL:[-.7,.14,.08],armLL:[-.4,0,0],armUR:[-.65,-.14,-.08],armLR:[-.35,0,0]},o={spine:[.32,0,0],chest:[.12,0,0],legUL:[-.72,.04,0],legLL:[-1.05,0,0],legUR:[-.66,-.04,0],legLR:[-1,0,0],armUL:[-.95,.16,.08],armLL:[-.5,0,0],armUR:[-.9,-.16,-.08],armLR:[-.45,0,0]};e(`reach_pickup`,.5,[{t:0,pose:{}},{t:.34,pose:a,hip:.74},{t:.62,pose:o,hip:.66},{t:.84,pose:{...Tm,legUL:[-.22,0,0],legLL:[-.35,0,0],legUR:[-.18,0,0],legLR:[-.3,0,0],spine:[.1,0,0]},hip:.82},{t:1,pose:{...Tm}}]),e(`place_down`,.38,[{t:0,pose:{...Tm},hip:Lp},{t:.4,pose:{...a,armUL:Tm.armUL,armLL:Tm.armLL,armUR:Tm.armUR,armLR:Tm.armLR},hip:.72},{t:.75,pose:o,hip:.66},{t:1,pose:{}}]),e(`release_toss_soft`,.4,[{t:0,pose:{armUL:[-.8,.2,.2],armLL:[-.6,0,0]}},{t:.45,pose:{armUL:[-.3,.1,.3],armLL:[-.2,0,0],spine:[-.05,0,0]}},{t:1,pose:{}}]),e(`shoo_calm`,.5,[{t:0,pose:{}},{t:.6,pose:{armUL:[-.4,0,1],armLL:[-.2,0,0],armUR:[-.4,0,-1],armLR:[-.2,0,0],spine:[-.08,0,0]}},{t:1,pose:{armUL:[-.2,0,.7],armUR:[-.2,0,-.7]}}]),e(`place_plank`,.32,[{t:0,pose:{...Tm}},{t:.7,pose:{spine:[.35,0,0],...Tm,armUL:[-.9,.3,.2],armUR:[-.9,-.3,-.2]}},{t:1,pose:{}}]),e(`place_stone`,.4,[{t:0,pose:{...Tm},hip:Lp},{t:.45,pose:a,hip:.72},{t:.72,pose:o,hip:.66},{t:1,pose:{}}]),e(`place_marker`,.45,[{t:0,pose:{armUR:[-.6,-.2,-.2],armLR:[-.4,0,0]}},{t:.6,pose:{...t,armUR:[-1.1,-.1,-.1],armLR:[-.3,0,0]},hip:.52},{t:1,pose:t,hip:.52}]),e(`plant_set`,.4,[{t:0,pose:t,hip:.5},{t:.7,pose:{...t,spine:[.55,0,0],armUL:[-1.2,.1,.05],armLL:[-.3,0,0]},hip:.48},{t:1,pose:t,hip:.5}]),e(`hammer_soft_oneshot`,.35,[{t:0,pose:{armUR:[-.4,-.2,-.2],armLR:[-.8,0,0]}},{t:.35,pose:{armUR:[-1.4,-.15,-.25],armLR:[-.4,0,0],spine:[-.05,0,0]}},{t:.62,pose:{armUR:[-.55,-.2,-.15],armLR:[-.7,0,0],spine:[.12,0,0]}},{t:1,pose:{armUR:[-.45,-.2,-.2]}}]),e(`dig_loop`,.95,[{t:0,pose:{...t,armUL:[-.7,.15,.1],armLL:[-.4,0,0]},hip:.62},{t:.45,pose:{...t,spine:[.7,0,0],armUL:[-1.3,.1,.05],armLL:[-.2,0,0]},hip:.55},{t:1,pose:{...t,armUL:[-.7,.15,.1],armLL:[-.4,0,0]},hip:.62}]),e(`pull_tug`,.75,[{t:0,pose:{spine:[.4,0,0],armUL:[-1,.2,.15],armUR:[-1,-.2,-.15],armLL:[-.4,0,0],armLR:[-.4,0,0]}},{t:.55,pose:{spine:[-.25,0,0],armUL:[-.6,.25,.2],armUR:[-.6,-.25,-.2],legUL:[.15,0,0],legUR:[.1,0,0]}},{t:1,pose:{spine:[.05,0,0]}}]),e(`stand_brush_off`,.45,[{t:0,pose:{armUL:[-.5,.4,.4],armLL:[-1.1,0,0]}},{t:.5,pose:{armUL:[-.3,.5,.6],armLL:[-1.3,0,0]}},{t:1,pose:{}}]),e(`idle_look_water`,2.2,[{t:0,pose:{neck:[.05,.3,0],head:[.05,.2,0]}},{t:.5,pose:{neck:[.08,.45,0],head:[.1,.25,0],spine:[.02,.1,0]}},{t:1,pose:{neck:[.04,.2,0]}}]),e(`step_back_idle`,.48,[{t:0,pose:{legUL:[.25,0,0],legUR:[-.1,0,0]}},{t:.5,pose:{legUL:[.45,0,0],legLL:[-.4,0,0],spine:[-.06,0,0]}},{t:1,pose:{}}])}loco(e,t,n,r,i,a){let o=[];for(let s=0;s<=8;s++){let c=s/8,l=um(c,e,t),u=um(c+.5,e,t),d=Math.sin(c*Math.PI*2),f={legUL:[l.thigh,0,0],legLL:[l.shin,0,0],footL:[l.foot,0,0],legUR:[u.thigh,0,0],legLR:[u.shin,0,0],footR:[u.foot,0,0],spine:[i,0,-l.unit*.045],chest:[i*.35,0,l.unit*.03],hips:[0,0,l.unit*.035],armUL:[-l.unit*n,0,.08],armLL:[-.12-Math.max(0,l.unit)*.28,0,0],armUR:[l.unit*n,0,-.08],armLR:[-.12-Math.max(0,-l.unit)*.28,0,0]};a&&Object.assign(f,a),o.push({t:c,pose:f,bob:(.3+.7*Math.abs(d))*r})}return o}makeClip(e,t,n){let r=[];for(let e of Ip){let i=[],a=[];for(let r of n){i.push(r.t*t);let n=r.pose[e]??[0,0,0];Wp(n[0],n[1],n[2],a)}r.push(new Qo(`${e}.quaternion`,i,a))}let i=n.map(e=>e.t*t),a=[];for(let e of n)a.push(0,e.hip??Lp+(e.bob??0),0);return r.push(new es(`hips.position`,i,a)),new ts(e,t,r)}},mm=[`idle`,`walk`,`bend`,`kneel`,`carry`],hm=new Set([`idle`,`walk`,`carry`]),gm=new Set([`bend`,`kneel`]),_m=new Set([`kneel`,`kneel_down`,`kneel_idle`,`kneel_scrub_loop`,`dig_loop`,`place_marker`,`plant_set`,`hammer_soft_oneshot`]),vm=.2,ym=1,bm=29/24,xm=34/24,Sm=new Set([`idle`,`walk`,`jog`,`wade_walk`,`carry`,`carry_front_twohand`,`carry_side_onehand`,`kneel_idle`,`kneel_scrub_loop`,`dig_loop`,`idle_look_water`]);function Cm(e){return e.startsWith(`carry`)?`carry`:e===`jog`?`jog`:e===`wade_walk`?`wade`:`walk`}var wm=new Set([`walk`,`jog`,`wade_walk`,`carry`,`carry_front_twohand`,`carry_side_onehand`]),Tm={armUL:[-1.15,.32,.22],armLL:[-.65,0,.05],armUR:[-1.15,-.32,-.22],armLR:[-.65,0,-.05],spine:[.06,0,0]},Em={armUR:[-.55,-.45,-.35],armLR:[-.9,0,0],armUL:[.25,0,.12],spine:[.03,0,0]};new V,new V;var Dm=new WeakMap;function Om(e,t){if(e.skinned)return Promise.resolve(!0);let n=zp();if(!n)return Promise.resolve(!1);let r=Dm.get(e);if(r)return r;let i=qd(n).then(t=>{let n=kd(t.scene);return e.adoptModel(n,t.animations)}).catch(t=>(console.warn(`[keeper] model ${n} failed; keeping box costume`,t),Dm.delete(e),!1));return Dm.set(e,i),i}var km=.55,Am=[[46.5,47.8],[52.2,54]],jm=1.5,Mm={P1:{z:[27,34],lat:[-4.2,-2]},P2:{z:[37.2,38.8],lat:[2,4.2]},P3:{z:[43,47],lat:[-5,-2.3]}},Nm=.377,Pm=.3,Fm=.9,Im=.40700000000000003,Lm=[.15,.45],Rm=.4,zm=.05,Bm=.04,Vm=.18,Hm=.12,Um=.4,Wm=.15,Gm=[[0,1/3],[.25,.75],[.5,1]],Km=[`board1`,`board2`,`board3`,`rope`],qm=[.04,.06],Jm=[-.45,.1],Ym=(qm[1]-qm[0])/Vm,Xm=.25,Zm=e=>Math.min(1,Math.max(0,e));function Qm(e,t,n){let r=Zm((n-e)/(t-e));return r*r*(3-2*r)}function $m(e,t){return Math.min(e,Math.max(Um,1-Wm*t))}function eh(e){return Km.filter(t=>e.includes(t)).length}function th(e){return e.pondT>0&&(e.creekOnNewRoute||e.jobs.J7.phase===`settle`||e.jobs.J7.phase===`done`)}function nh(e,t){return Math.max(0,e-Um*t/6)}function rh(e){let t=e.jobs.J7.phase;if(t===`settle`||t===`done`||e.creekOnNewRoute||(e.creekRouteT??0)>=1||e.paradiseSettled)return 0;let n=e.jobs.J3.phase;return n===`settle`||n===`done`?Um:$m(1,eh(e.staged??[]))}function ih(e,t){return typeof e==`number`&&Number.isFinite(e)?Zm(e):rh(t)}function ah(e,t=!1){let n=Zm(e);if(n>=.4)return[n,n,n];let r=1-n/Um,i=(e,t)=>Um*(1-Qm(e,t,r));if(t){let e=i(0,2/6);return[e,e,e]}return[i(Gm[0][0],Gm[0][1]),i(Gm[1][0],Gm[1][1]),i(Gm[2][0],Gm[2][1])]}function oh(e,t,n){return t>=e.z[0]&&t<=e.z[1]&&n>=e.lat[0]&&n<=e.lat[1]}function sh(e,t,n){return Math.hypot(Math.max(e.z[0]-t,0,t-e.z[1]),Math.max(e.lat[0]-n,0,n-e.lat[1]))}function ch(e,t,n){return oh(e,t,n)?Math.min(t-e.z[0],e.z[1]-t,n-e.lat[0],e.lat[1]-n):0}function lh(e,t,n){let r=Math.min(e,t),i=Math.abs(e-t);if(n<=0||i>=n)return r;let a=1-i/n;return r+.5*i*a*a*Qm(0,n,r)}function uh(e,t,n){if(n<=0)return Math.min(e,t);let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n/4}function dh(e,t){let n=Mm.P2;if(!oh(n,e,t))return 0;let r=lh(e-n.z[0],n.z[1]-e,Rm),i=Math.min(t-n.lat[0],n.lat[1]-t);return Math.max(0,uh(r,i,zm))}function fh(e,t){return Qm(0,Fm,dh(e,t))}function ph(e,t,n){let r=Mm.P2,i=-e,a=Lm[1];if(t<r.z[0]-a||t>r.z[1]+a||i<r.lat[0]-a||i>r.lat[1]+a)return n;if(oh(r,t,i)){let e=fh(t,i);return e>0?n-Math.max(0,n-.07700000000000001)*e:n}let o=sh(r,t,i);return o>=a?n:n+Math.max(0,Im-n)*(1-Qm(Lm[0],a,o))}function mh(e,t){let n=Mm.P2,r=-e;if(oh(n,t,r))return 1;let i=sh(n,t,r);return i>=Lm[1]?0:1-Qm(Lm[0],Lm[1],i)}function hh(e,t,n,r){let i=-e,[a,o,s]=ah(r);return[a>0&&oh(Mm.P1,t,i)?n+Bm+Vm*a:NaN,o>0&&oh(Mm.P2,t,i)?Nm-Pm*(1-o):NaN,s>0&&oh(Mm.P3,t,i)?n+Hm*s:NaN]}function gh(e,t,n,r,i){if(!(i>0))return 0;let a=0;for(let o of hh(e,t,r,i))o===o&&(a=Math.max(a,o-n));return Math.max(0,a)}function _h(e,t,n,r,i){if(!(i>0))return;let a;for(let o of hh(e,t,r,i))o===o&&o>n&&(a===void 0||o>a)&&(a=o);return a}function vh(e){return Qm(0,Ym,e)}var yh=.004;function bh(e){return vh(e)>yh}function xh(e,t,n){let r=-e;return oh(Mm.P1,t,r)&&bh(n[0])||oh(Mm.P2,t,r)&&bh(n[1])||oh(Mm.P3,t,r)&&bh(n[2])}function Sh(e,t){return e||!t}function Ch(e,t,n){if(!e)return[t[0],t[1],t[2]];let r=1-Math.exp(-Math.max(0,n)/Xm);return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function wh(e,t,n){return Math.hypot(e.x-t.x,e.z-t.z)<n}var Th=[{z:0,lat:0,y:0},{z:20,lat:1.5,y:.2},{z:40,lat:.5,y:.4},{z:50,lat:0,y:.5},{z:70,lat:-1,y:.3},{z:90,lat:.5,y:.2},{z:100,lat:1,y:.1}],Eh=e=>Math.min(1,Math.max(0,e));function Dh(e){let t=Eh(e);return t*t*(3-2*t)}function Z(e,t,n){let r=Eh((n-e)/(t-e));return r*r*(3-2*r)}var Oh=(e,t,n)=>e+(t-e)*n;function kh(e,t){return(Math.sin(e*.37+t*.21)*.5+Math.sin(e*.11-t*.17)*.5)*.5+.5}function Ah(e,t,n){let r=Math.max(n-Math.abs(e-t),0)/n;return Math.max(e,t)+r*r*n/4}function jh(e,t,n,r){return 1-Z(n,n+r,Math.abs(e-t))}function Mh(e){let t=Th;if(e<=t[0].z)return{...t[0]};if(e>=t[t.length-1].z)return{...t[t.length-1]};let n=0;for(;n<t.length-2&&t[n+1].z<e;)n++;let r=t[Math.max(0,n-1)],i=t[n],a=t[n+1],o=t[Math.min(t.length-1,n+2)],s=(e-i.z)/Math.max(1e-4,a.z-i.z),c=(e,t,n,r)=>{let i=s*s,a=i*s;return .5*(2*t+(-e+n)*s+(2*e-5*t+4*n-r)*i+(-e+3*t-3*n+r)*a)};return{z:e,lat:c(r.lat,i.lat,a.lat,o.lat),y:c(r.y,i.y,a.y,o.y)}}var Nh=3.5,Ph=[{c:31,flat:3,taper:6},{c:86,flat:2,taper:6}];function Fh(e){if(e<=40||e>=60)return 0;let t=(e-40)/20;return Math.sin(t*Math.PI)*5.7*Z(0,.15,t)*Z(0,.15,1-t)}var Ih=e=>-6+Math.sin(e*.17)*.25;function Lh(e,t){let n=jh(e,t.c,t.flat,t.taper);return n<=0?0:(Mh(e).lat-Nh-Ih(e))*n}function Rh(e){let t=Ah(Ah(Lh(e,Ph[0]),Fh(e),1.5),Lh(e,Ph[1]),1.5);return Ih(e)+t}var zh={base:-7.25,amp:.25,freq:.21,peel:[18,22],join:[36,44],bendPeel:-.25};function Bh(e){return Eh(1-Z(zh.peel[0],zh.peel[1],e)+Z(zh.join[0],zh.join[1],e))}function Vh(e){let t=Bh(e);return t>=1?Rh(e):Oh(zh.base+zh.amp*Math.sin(zh.freq*e),Rh(e),t)}var Hh={zMid:35.1,latApex:-9.01,sag:1,half:3.15,w:.51,wEnd:.2,tilt:.1,depth:.15,rimSlope:.55,ease:.19,blend:.03,noise:.03};function Uh(e,t){let n=Hh,r=(n.half*n.half+n.sag*n.sag)/(2*n.sag),i=n.latApex+r,a=e-n.zMid,o=t-n.latApex,s=Math.cos(n.tilt),c=Math.sin(n.tilt),l=a*s+o*c,u=-a*c+o*s+n.latApex-i,d=n.half/r,f=Math.sqrt(1-d*d),p=Math.hypot(l,u);if(u<0&&Math.abs(l)/p<=d){let e=Math.asin(Math.abs(l)/p)/Math.asin(d);return Math.abs(p-r)-(n.wEnd+(n.w-n.wEnd)*(1-e*e))}return Math.hypot(Math.abs(l)-r*d,u+r*f)-n.wEnd}function Wh(e,t,n){let r=Hh,i=-e,a=Math.sin(e*.83+t*.61)*Math.sin(t*.97-e*.53),o=Math.sin(e*.71-t*.89+1.3)*Math.sin(t*.57+e*.66+.4),s=Uh(t,i)+r.noise/r.rimSlope*a,c=r.rimSlope,l=r.ease,u=s<=0?0:s<l?c*s*s/(2*l):c*(s-l/2),d=Z(0,1,Math.hypot(t-35,i+9.05));return n-r.depth+u-r.noise*.5*(1+o)*d}function Gh(e,t){let n=Dh(t);return Rh(e)*(1-n)+Vh(e)*n}function Kh(e){return Z(.35,.85,Math.max(jh(e,31,3,6),jh(e,86,2,6),Fh(e)/5.7))}function qh(e){let t=Bh(e);return t>=1?Kh(e):Oh(zh.bendPeel,Kh(e),t)}var Jh=-.38,Yh=.0025,Xh=[-3,11,25,40,56,70,84.5,99],Zh=.28,Qh=e=>Jh+Yh*(50-e),$h=Yh*6;function eg(e){let t=Xh;if(e<t[0]||e>=t[t.length-1])return null;let n=0;for(;n<t.length-2&&t[n+1]<=e;)n++;let r=t[n],i=t[n+1]-r;return{c0:r,L:i,u:(e-r)/i}}function tg(e,t=0){let n=eg(e);return n?Qh(n.c0)-Yh*n.L*Z(0,Zh,n.u)+$h:Qh(e)+$h}function ng(e){let t=eg(e);return t?Z(.22,.45,t.u)*(1-Z(.86,1,t.u)):.5}var rg=e=>Z(41,45,e)*(1-Z(55,59,e));function ig(e,t){let n=Dh(t),r=ng(e),i=Oh(Kh(e),qh(e),n),a=rg(e),o=Oh(.11,Oh(.45,.6,Math.abs(i)),r),s=Oh(1.25,1.5,r);o=Oh(o,.82,a),s=Oh(s,1.72,a);let c=.3*i*Math.max(r,a),l=o<.12?.2:o<.35?Oh(.2,.12,Z(.12,.2,o)):Oh(.12,.06,Z(.35,.5,o));return{W:s,D:o,off:c,bend:i,pw:Math.max(r,a),flow:l}}function ag(e,t,n,r){let i=Math.max(0,t.bend),a=Math.max(0,-t.bend),o=Math.min(.55,Math.max(.15,n-.12)),s=Math.min(.65,Math.max(.35,n-.1));if(e<t.W){let n=Oh(Oh(2.5,2,t.pw),4,i);return{h:-(t.D*(1-(Math.max(0,e)/t.W)**+n)),zone:`riffle`,cut:0,undercut:0,top:0,qTop:0}}let c=1+1.5*a,l=1.9*(1-i-a)+.34*i+(c+1.4)*a,u=l>r?Math.max(.15,r)/l:1,d=(e-t.W)/u,f=d<.5?.08*Z(0,.5,d):.08+(o-.08)*Z(.5,1.9,d),p=d<.12?d/.12*.05:.05+(s-.05)*Z(.12,.34,d),m=1+1.5*a,h=d<m?.02+d/m*.1:.12+(o-.12)*Z(m,m+1.4,d),g=f*(1-i-a)+p*i+h*a,_=o*(1-i)+s*i,v=l*u,y;y=i>.5?d<.12?`wetMargin`:d<.34?`cutBank`:`shoulder`:a>.5?d<m?`bar`:d<m+1.4?`bank`:`shoulder`:d<.5?`wetMargin`:d<1.9?`bank`:`shoulder`;let b=i*Z(.06,.14,d)*(1-Z(.3,.4,d));return{h:g,zone:y,cut:b,undercut:b>0?Oh(.1,.25,i)*(1-Z(.12,.2,d)):0,top:_,qTop:v}}function og(e,t,n){let r=Math.max(0,-t.bend),i=Math.max(0,t.bend);if(e<t.W){let n=Oh(Oh(2.5,2,t.pw),4,r);return{h:-(t.D*(1-(Math.max(0,e)/t.W)**+n)),zone:`riffle`,cut:0,undercut:0,top:0,qTop:0}}let a=e-t.W,o=1.1+.3*Math.sin(n*.13),s=2.4+.45*Math.sin(n*.045),c=Oh(1,2.5,i),l,u,d=c+.3;a<c?(l=.02+a/c*.1,u=`bar`):a<d?(l=Oh(.12,.16,(a-c)/.3),u=`wetMargin`):(l=.16+(o-.16)*Z(d,d+1.8,a),u=a<d+1.8?`farBank`:`wall`),l+=Z(0,11,a-d-1.8)*s;let f,p;a<.12?(f=a/.12*.05,p=`wetMargin`):a<.34?(f=.05+.55*Z(.12,.34,a),p=`cutBank`):(f=.6+(o-.6)*Z(.34,1.84,a),p=a<1.84?`farBank`:`wall`),f+=Z(0,11,a-1.84)*s;let m=r*Z(.06,.14,a)*(1-Z(.3,.4,a));return{h:Oh(l,f,r),zone:r>.5?p:u,cut:m,undercut:m>0?Oh(.1,.25,r)*(1-Z(.12,.2,a)):0,top:o,qTop:0}}var sg=1.5,cg=.5,lg=.4,ug=jm,dg=47.35,fg=52.9,pg=.015;function mg(e,t){let n=Math.abs(e-0),r=1-Z(ug,ug+cg,n);if(r<=0)return{w:0,end:!1,side:0,wz:0};let i={z0:Am[0][0],z1:Am[0][1]},a={z0:Am[1][0],z1:Am[1][1]},o=0,s=!1;return t>=i.z0-sg&&t<=i.z1+lg?t<i.z0?(o=Z(i.z0-sg,i.z0,t),s=!0):o=t<=i.z1?1:1-Z(i.z1,i.z1+lg,t):t>=a.z0-lg&&t<=a.z1+sg&&(t>a.z1?(o=1-Z(a.z1,a.z1+sg,t),s=!0):o=t>=a.z0?1:Z(a.z0-lg,a.z0,t)),{w:o*r,end:s,side:r,wz:o}}function hg(e){return 1-Z(jm,jm+.1,Math.abs(e-0))}function gg(e,t){let n=Math.abs(e-0);return(1-Z(ug,ug+.1,n))*(1-Z(0,.4,t<50?Math.max(0,dg-t):Math.max(0,t-fg)))}function _g(e,t){let n=Math.min(1,Math.abs(e-0)/jm),r=Math.sin(e*4.1+t*2.3)*Math.sin(t*3.7-e*1.9);return(pg*(1-n*n)+.004*r)*(1-gg(e,t))}var vg={halfWidth:1.15,z:[[44,47.8],[52.2,57]],clearance:.05};function yg(e,t){let[[n,r],[i,a]]=vg.z;return t>=n&&t<=r||t>=i&&t<=a?Math.abs(e+Mh(t).lat)<=vg.halfWidth:!1}function bg(e,t,n){let[[r,i],[a,o]]=vg.z,s=Math.max(Z(r-1,r,t)*(1-Z(i,i+.2,t)),Z(a-.2,a,t)*(1-Z(o,o+1,t)));if(s<=0)return 0;let c=vg.halfWidth+.05;return s*(1-Z(c,c+.6,Math.abs(e-n)))}function xg(e){return Z(47.599999999999994,47.849999999999994,e)*(1-Z(52.150000000000006,52.400000000000006,e))}function Sg(e,t,n,r,i){let a=(kh(e,t)-.5)*.22,o=n+Z(2.4,15,r)*(3.6+Math.sin(t*.045)*.55)*.85+a;if(r<1.7&&t>=-1&&t<=101){let e=Z(.9,1.7,r);o=Oh(o,n*(1-e)+o*e,i)}return o}function Cg(e,t=0){let n=Mh(Math.min(102,Math.max(-2,e))),r=-n.lat,i=-Gh(e,t),a=ig(e,t),o=Math.sign(r-i)||-1;return{z:e,routeT:t,c:n,xc:i,ws:tg(e,t),ch:a,cw:Z(-2,2.5,e)*(1-Z(97.5,102,e)),sgn:o,dcT:Math.abs(r-i),thalwegX:i+a.off*o,gap:xg(e),st:Dh(t)}}function wg(e,t,n){return Tg(Cg(t,n),e)}function Tg(e,t){let{z:n,c:r,xc:i,ws:a,ch:o,cw:s,sgn:c,dcT:l,thalwegX:u,gap:d}=e,f=(t-i)*c,p=l-f,m=f-o.off,h=l-.9-o.off,g=r.y-a,_=n>=-1&&n<=101?1-d:0,v=Math.min(1.7,Math.max(1.25,l-1.25)),y,b,x=0,S=0;if(m>=0){let e=h-o.W-.15,i=Z(.1,.9,d),s=Math.max(e,9),c=t=>{if(i<=0)return ag(t,o,g,e);if(i>=1)return ag(t,o,g,s);let n=ag(t,o,g,e),r=ag(t,o,g,s);return{...i<.5?n:r,h:Oh(n.h,r.h,i),qTop:Oh(n.qTop,r.qTop,i),cut:Oh(n.cut,r.cut,i),undercut:Oh(n.undercut,r.undercut,i)}},l=c(m),u=a+l.h;b=l.zone,x=l.cut,S=l.undercut;let f=o.W+l.qTop,C=m>f?c(f).h:l.h;if(p>0){if(m>f){let e=r.y-.04-.015*Math.max(0,h-.8-m),i=Z(f,f+Math.min(1.4,Math.max(.3,h-.8-f)),m);u=Oh(a+C,Math.max(a+C,e),i),u+=(kh(t,n)-.5)*.08*Z(.3,1.5,m-f)*Z(1.7,2.6,p)}if(p<v){let e=Z(.9,v,p);u=Oh(u,r.y*(1-e)+u*e,_),p<1.1&&_>.5?b=`tread`:m>f&&(b=`shoulder`)}}else{let e=Sg(t,n,r.y,-p,_),i=m>f?a+C+1.6*(m-f):u,o=_*(1-Z(.9,1.7,-p));u=Oh(Math.min(e,i),e,o),(o>.5||u===e)&&(b=-p<1.1&&_>.5?`tread`:-p<1.9?`shoulder`:`wall`)}p>0&&p<1.7&&!(n>=-1&&n<=101)&&(u=Oh(Sg(t,n,r.y,p,0),u,Z(.9,1.7,p))),y=u}else{let e=og(-m,o,n);if(y=a+e.h,b=e.zone,x=e.cut,S=e.undercut,p>0&&p<v){let e=Z(.9,v,p);y=Oh(y,r.y*(1-e)+y*e,_),p<1.1&&_>.5&&(b=`tread`)}}if(s<1&&(y=Oh(Math.max(y,a+.25+(kh(t,n)-.5)*.1),y,s)),e.st>0&&n>30&&n<42&&t>6.5&&t<12.5){let r=Hh,i=Wh(t,n,a);if(i<y+r.blend){let t=r.blend,n=Math.max(t-Math.abs(y-i),0)/t;y=Oh(y,Math.min(y,i)-n*n*t/4,e.st)}}let C=mh(t,n);C>0&&(y=ph(t,n,y));let w=mg(t,n);if(w.w>0){let e=km-.015+_g(t,n)+.015*gg(t,n),r=Oh(y,e,w.w),i=w.end?Z(0,.35,w.wz):Z(.65,1,w.wz);r=Oh(r,Math.max(r,a+.05),hg(t)*i),w.w>.5&&(b=`tread`),y=r}let T=bg(t,n,-r.lat);if(T>0){let e=a+vg.clearance;y<e&&(y=Oh(y,e,T),T>.5&&w.w<=.5&&(b=p>-1.1&&p<1.1&&_>.5?`tread`:`bank`,x=0,S=0))}return{y,zone:b,dThalweg:m,ws:a,ch:o,cut:x,undercut:S,thalwegX:u,healed:(w.w,0),pad:w.w,p2:C}}function Eg(e,t,n=0){return wg(e,t,n).y}function Dg(e,t){let n=Mh(Math.min(102,Math.max(-2,e))),r=-Gh(e,t),i=Math.sign(-n.lat-r)||-1;return r+ig(e,t).off*i}function Og(e,t,n=0,r=0){let i=wg(e,t,n),a=.1,o=Eg(e+a,t,n)-Eg(e-a,t,n),s=Eg(e,t+a,n)-Eg(e,t-a,n),c=-o,l=2*a,u=-s,d=Math.hypot(c,l,u)||1,f=Math.acos(Math.min(1,l/d))*(180/Math.PI),p=r>0?gh(e,t,i.y,i.ws,r):0,m=Math.max(0,i.ws-i.y,p),h=i.zone;m>0?h=m>.35?`pool`:m>.12?`run`:`riffle`:(h===`riffle`||h===`run`||h===`pool`)&&(h=`wetMargin`);let g=Dg(t+.5,n)-Dg(t-.5,n),_=Math.hypot(g,1);return{y:i.y,normal:[c/d,l/d,u/d],zone:h,dThalweg:i.dThalweg,ws:i.ws,depth:m,flowDir:[g/_,1/_],slopeDeg:f,cutBank:i.cut,undercut:i.undercut,flowSpeed:i.ch.flow,halfWidth:i.ch.W,thalwegDepth:i.ch.D,...p>0?{pondSurface:_h(e,t,i.y,i.ws,r)}:{}}}var kg=[{id:`BRUSH_S0_A`,along:6,lat:0,job:`J1`,snap:0,critical:!0},{id:`SIGN_S0`,along:9,lat:1.6,snap:0},{id:`BRUSH_S0_B`,along:14,lat:1,job:`J1`,snap:0,critical:!0},{id:`FOL_S1_R`,along:21,lat:2.6,job:`J9`,snap:0},{id:`LIMB_S0`,along:24,lat:-.6,snap:0,critical:!0},{id:`LIMB_DROP`,along:24.5,lat:-3.2,snap:0},{id:`JAM_S1`,along:40,lat:-3,snap:0,critical:!0},{id:`DEBRIS_BOARDS`,along:20,lat:-.8,y:.1,job:`J3`,snap:`legacy`},{id:`STAGE_S0`,along:44.5,lat:2,job:`J3`,snap:0,critical:!0},{id:`ARMOR_S1`,along:43,lat:-1.6,job:`J4`,snap:`both`,critical:!0},{id:`STONE_PILE`,along:38,lat:-1.6,job:`J7`,snap:0,critical:!0},{id:`FLOW_BLOCK_S1`,along:36,lat:-3.6,job:`J7`,snap:`both`,critical:!0},{id:`PLUG_S1`,along:24.5,lat:-3.8,snap:0},{id:`REROUTE_DIG_S2`,along:25.5,lat:-6.2,job:`J7`,snap:`both`,critical:!0},{id:`TRASH_S0_1`,along:28,lat:-1.4,job:`J2`,snap:`both`,critical:!0},{id:`TRASH_S0_2`,along:33,lat:1.8,job:`J2`,snap:`both`,critical:!0},{id:`TRASH_S0_BKT`,along:37,lat:-1.2,job:`J2`,snap:`both`,critical:!0},{id:`BIN_S0`,along:31,lat:2.6,job:`J2`,snap:`both`,critical:!0},{id:`INV_S2_A`,along:30,lat:-3,job:`J6`,snap:`both`,critical:!0},{id:`INV_S2_B`,along:35,lat:3.2,job:`J6`,snap:`both`,critical:!0},{id:`TRASH_S2_1`,along:41.5,lat:-2,job:`J12`,snap:`both`},{id:`PEST_SPAWN_S0`,along:14,lat:1.5,y:0,job:`J11`,snap:`legacy`},{id:`PEST_SAFE_S0`,along:6,lat:4,y:0,job:`J11`,snap:`legacy`},{id:`FIND`,along:39.5,lat:2.2,snap:1},{id:`NESTBOX_POST`,along:42.5,lat:2.4,snap:1,critical:!0},{id:`POST_CACHE`,along:42.5,lat:2.4,snap:1},{id:`GRASS_S1`,along:36.5,lat:3.4,snap:1},{id:`DIP_S1`,along:43.5,lat:-.9,snap:1,critical:!0},{id:`RELEASE_S1`,along:42.5,lat:2.4,snap:1},{id:`BRIDGE_STAGE`,along:46.8,lat:.9,snap:0,critical:!0},{id:`BRIDGE_SPAN`,along:50,lat:0,y:.55,job:`J5`,snap:`deck`},{id:`PLANK_SOCK_1`,along:49,lat:0,y:.55,job:`J5`,snap:`deck`},{id:`PLANK_SOCK_2`,along:50,lat:0,y:.55,job:`J5`,snap:`deck`},{id:`PLANK_SOCK_3`,along:51,lat:0,y:.55,job:`J5`,snap:`deck`},{id:`ROPE_SOCK`,along:50,lat:.55,y:.9,job:`J5`,snap:`deck`},{id:`POST_CACHE2`,along:58.5,lat:2,job:`J10`,snap:`indep`,critical:!0},{id:`MARK_S1_A`,along:62,lat:1.2,job:`J10`,snap:`indep`,critical:!0},{id:`MARK_S1_B`,along:72,lat:-1.8,job:`J10`,snap:`indep`,critical:!0},{id:`MARK_S3_A`,along:84,lat:1.4,job:`J10`,snap:`indep`,critical:!0},{id:`CUT_LOG`,along:67,lat:-1.6,job:`cutThrough`,snap:`indep`,critical:!0},{id:`CUT_PATH`,along:68.5,lat:-2.6,job:`cutThrough`,snap:`indep`,critical:!0},{id:`TAMP_S3`,along:78,lat:-.8,snap:`indep`,critical:!0},{id:`FOL_S2`,along:80,lat:3,snap:`indep`},{id:`BIN_S2`,along:80,lat:2.5,y:.2,job:`J12`,snap:`legacy`},{id:`BED_S2_OPT`,along:68,lat:2.5,y:.25,snap:`legacy`},{id:`BED_S3_A`,along:92,lat:-3,job:`J8`,snap:`indep`,critical:!0},{id:`BED_S3_B`,along:95,lat:-2,job:`J8`,snap:`indep`,critical:!0},{id:`BED_S3_C`,along:98,lat:-3.5,job:`J8`,snap:`indep`,critical:!0},{id:`BED_SEEP`,along:89,lat:2.5,snap:`indep`}];function Ag(e,t){let n=e.snap??`legacy`;if(n===`deck`||n===`legacy`)return e.y??0;let r=t??(n===`both`||n===`indep`?0:n);return Eg(-e.lat,e.along,r)}var jg=kg.map(e=>({...e,y:Ag(e)})),Mg=[{id:`duff`,along:5.5,lat:1.7,y:.05,kind:`duff`,line:`Leave the duff. It feeds the soil.`},{id:`cobble0`,along:11,lat:-2.4,y:-.05,kind:`cobble`,line:`Leave this cobble. The creek put it here.`},{id:`cobble1`,along:33,lat:-2.6,y:.05,kind:`cobble`,line:`Leave this cobble. The creek put it here.`},{id:`moss`,along:36,lat:2.15,y:.25,kind:`moss`,line:`Leave the moss in the crack.`},{id:`nest1`,along:41,lat:2.7,y:.35,kind:`nest`,line:`Leave the nest. Work around it.`},{id:`nest2`,along:66,lat:1.6,y:.25,kind:`nest`,line:`Leave the nest. Work around it.`},{id:`burrow`,along:74,lat:-1.15,y:.15,kind:`burrow`,line:`Leave the burrow. Work around it.`}];function Ng(e){let t=jg.find(t=>t.id===e);if(!t)throw Error(`missing socket ${e}`);return t}function Pg(e,t,n){return new V(-t,n,e)}function Fg(e){return e<25?0:e<55?1:e<90?2:3}var Ig=1.15,Lg={y:km,zMin:47.6,zMax:52.4,halfWidth:1.15};function Rg(e){return e>Lg.zMin&&e<Lg.zMax}function zg(e,t=0){return tg(e,t)}function Bg(e){let t=Math.max(0,Math.min(3,e|0));return Lg.zMin+(Lg.zMax-Lg.zMin)*t/3}function Vg(e,t,n){return Rg(e)?n?!0:e<Bg(t):!1}function Hg(e,t,n,r){return Vg(t,n,r)&&Math.abs(e-0)<Lg.halfWidth}function Ug(e,t,n,r){return Vg(t,n,r)&&Math.abs(e-0)<=.85}function Wg(e){if(e.bridgeBuilt&&e.onDeck)return!1;if(e.depth!==void 0)return e.depth>0;if(e.z<=5||e.z>=95||e.dc>=1.15)return!1;let t=zg(e.z);return e.groundY<t&&e.footY<t}var Gg={rockA:{height:.3877,embedFraction:[.3,.5],tiltDeg:[0,12],half:[.4343,.3317],contour:[[-.367,.028,.211],[-.361,.02,.103],[-.337,.021,-.139],[-.313,.025,-.201],[-.164,.034,-.276],[.168,.035,-.29],[.287,.026,-.26],[.425,.037,-.088],[.4,.031,.118],[.325,.034,.275],[.231,.039,.313],[-.251,.033,.314]]},rockB:{height:.7588,embedFraction:[.3,.5],tiltDeg:[0,12],half:[.5186,.3167],contour:[[-.373,.04,.183],[-.351,.025,.008],[-.343,.025,-.039],[-.33,.026,-.073],[-.312,.027,-.101],[-.289,.028,-.125],[-.23,.03,-.163],[-.154,.033,-.186],[-.106,.034,-.192],[-.042,.035,-.196],[.119,.035,-.196],[.182,.035,-.192],[.229,.034,-.185],[.269,.034,-.174],[.333,.033,-.142],[.377,.035,-.095],[.391,.036,-.067],[.399,.038,-.033],[.287,.027,.187],[.248,.033,.215],[-.021,.02,.267],[-.224,.034,.293],[-.258,.032,.278],[-.285,.031,.258]]},rockC:{height:.4216,embedFraction:[.3,.5],tiltDeg:[0,12],half:[.4885,.3997],contour:[[-.419,.035,.205],[-.406,.028,-.167],[-.315,.018,-.247],[-.302,.018,-.257],[-.295,.018,-.262],[-.279,.018,-.271],[-.271,.018,-.275],[-.253,.019,-.282],[-.243,.019,-.285],[-.222,.019,-.291],[-.211,.019,-.293],[-.198,.019,-.295],[-.171,.019,-.299],[.183,.028,-.333],[.336,.027,-.27],[.372,.025,-.188],[.342,.03,.267],[.153,.026,.334],[-.16,.015,.301],[-.19,.015,.297],[-.203,.015,.295],[-.227,.015,.29],[-.248,.015,.284],[-.267,.016,.277]]},rockD:{height:.4067,embedFraction:[.3,.5],tiltDeg:[0,12],half:[.5249,.2537],contour:[[-.439,.019,-.014],[-.416,.02,-.08],[-.364,.023,-.132],[-.285,.028,-.171],[-.183,.035,-.195],[.14,.021,-.155],[.219,.025,-.132],[.277,.028,-.097],[.312,.03,-.051],[.321,.031,.008],[.303,.032,.065],[.261,.032,.107],[.198,.032,.135],[.121,.032,.151],[-.238,.031,.201],[-.33,.025,.17],[-.396,.021,.124],[-.432,.019,.065]]}},Kg={x:[5,6.6],z:[28,32]},qg=[`rockA`,`rockB`,`rockC`,`rockD`];function Jg(e,t){let[n,r]=Gg[e].half;return Math.hypot(n,r)*t}function Yg(e,t,n){let r=Kg,i=Math.max(r.x[0]-e,0,e-r.x[1]),a=Math.max(r.z[0]-t,0,t-r.z[1]);return Math.hypot(i,a)<n}var Xg=new V(0,1,0),Zg=new V;function Qg(e,t,n,r,i,a){let o=Gg[e],s=new V(...a.normal(t,n)).normalize(),c=qt.degToRad(o.tiltDeg[1]),l=Xg.angleTo(s),u=new Jt;if(l>1e-6){let e=new V().crossVectors(Xg,s).normalize();u.setFromAxisAngle(e,Math.min(l,c))}let d=u.multiply(new Jt().setFromAxisAngle(Xg,i)),f=new V(r,r,r),p=new W().compose(new V(t,0,n),d,f),m=1/0,h=-1/0;for(let e of o.contour){Zg.set(e[0],e[1],e[2]).applyMatrix4(p);let t=Zg.y-a.y(Zg.x,Zg.z);m=Math.min(m,t),h=Math.max(h,t)}let g=-(m+h)/2;return new W().compose(new V(t,g,n),d,f)}function $g(e,t){let n=Gg[e.variant],r=[];for(let i of n.contour)Zg.set(i[0],i[1],i[2]).applyMatrix4(e.matrix),r.push(Zg.y-t.y(Zg.x,Zg.z));Zg.set(0,n.height,0).applyMatrix4(e.matrix);let i=Zg.y-t.y(Zg.x,Zg.z);return{min:Math.min(...r),max:Math.max(...r),topAbove:i}}function e_(e,t){let n=[];for(let r=0;r<18;r++){let i=qg[r%qg.length],a=.85+r*7%5*.08,o=3+r*5.4,s=Jg(i,a),c=.6+r*2.39,l=t=>-e(t).lat+(r%2==0?-2.8:3.1),u=null,d=1/0;search:for(let e of[0,.3,-.3,.6,-.6])for(let n=0;n<=16;n++){let f=o+(n%2?1:-1)*Math.ceil(n/2)*.25,p=l(f)+e;if(Yg(p,f,s))continue;let m={id:`rock-${String(r).padStart(2,`0`)}`,variant:i,x:p,z:f,scale:a,matrix:Qg(i,p,f,a,c,t)},h=$g(m,t),g=Math.max(-h.min,h.max);if(g<d&&([u,d]=[m,g]),g<=.024)break search}n.push(u)}return n}function t_(e,t,n=0){let r=[];for(let n of e){let e=Gg[n.variant],i=t.ws(n.x,n.z),a=Zg.set(0,0,0).applyMatrix4(n.matrix).y,o=Zg.set(0,e.height,0).applyMatrix4(n.matrix).y;if(!(a<i&&o>i))continue;let s=Math.max(...e.contour.map(e=>Math.hypot(e[0],e[2])))*n.scale;r.push({id:n.id,variant:n.variant,x:+n.x.toFixed(3),z:+n.z.toFixed(3),r:+s.toFixed(3),ws:+i.toFixed(4),topAboveWS:+(o-i).toFixed(3)})}return{schema:`lf-emergent-rocks/v1`,status:`pr4a`,routeT:n,rocks:r}}var n_=.7;function r_(e,t){let n=[];for(let r=4;r<98&&n.length<70;r+=4.2)for(let i of[-1,1]){if(n.length>=70)break;let a=n.length,o=e(r).lat+i*(2.4+a%4*.35);n.push({x:-o,y:t(-o,r),z:r,scale:n_+a%5*.12,rotY:a*1.7})}return n}var Q={poolCap:32,actionParticleCap:16,bloomCap:72,splash:{debounceMs:180,enterDroplets:8,exitDroplets:5,maxConcurrent:3,dropletLife:.45,life:.5},chip:{life:.7,minGap:0},wake:{maxRibbons:2,alpha:.28,lifeMin:.8,lifeMax:1.2,width:.25,points:24,minStep:.04,minInterval:.05,minSpeed:.15},ghost:{pulseScale:1.04,pulseMs:280,breathePeriod:1.2},ring:{slots:4,rippleLife:.5,reducedHold:.3,reducedFade:.15},bloom:{petals:8}},i_={chip:12892324,droplet:14016738,critter:6050632,petals:[12892324,16117990,12876422,14202016,9416331],craftPetals:{sage:9416331,soil:12892324,parchment:16117990}},a_={chip:0,droplet:1,petal:2,critter:3,fade:4},o_=.4,s_=.6,c_=-2,l_=`attribute float lfFade;
varying float vLfFade;`,u_=`varying float vLfFade;`;function d_(){let e=new mo(1,0);return e.name=`lf-fx-pool`,e}var f_=class{mesh;craftMesh;splitCraft;craftFade;cap;actionCap;persistentCap;total;gravity;px;py;pz;vx;vy;vz;sx;sy;sz;life;born;spin;kind;tag;fade;persistentUsed=0;transientLive=0;actionLive=0;recycledTotal=0;viewer=null;dirty=!0;warned=!1;m=new W;q=new Jt;e=new En;p=new V;s=new V;c=new G;constructor(e={}){this.cap=e.cap??Q.poolCap,this.actionCap=Math.min(this.cap,e.actionCap??Q.actionParticleCap),this.persistentCap=e.persistentCap??Q.bloomCap,this.gravity=e.gravity??3,this.total=this.cap+this.persistentCap;let t=this.total;this.px=new Float32Array(t),this.py=new Float32Array(t),this.pz=new Float32Array(t),this.vx=new Float32Array(t),this.vy=new Float32Array(t),this.vz=new Float32Array(t),this.sx=new Float32Array(t),this.sy=new Float32Array(t),this.sz=new Float32Array(t),this.life=new Float32Array(t),this.born=new Float32Array(t),this.spin=new Float32Array(t),this.kind=new Uint8Array(t),this.tag=new Int32Array(t).fill(-1);let n=gp(16777215,{roughness:.75,exclusive:!0});n.name=`lf-fx-pool`,n.alphaHash=!0;let r=n.onBeforeCompile,i=n.customProgramCacheKey.bind(n);n.onBeforeCompile=(e,t)=>{r.call(n,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${l_}\nattribute float lfSplitCraft;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLfFade = lfFade;`).replace(`#include <project_vertex>`,`#include <project_vertex>
if (lfSplitCraft > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${u_}`).replace(`#include <alphamap_fragment>`,`diffuseColor.a *= vLfFade;
#include <alphamap_fragment>`)},n.customProgramCacheKey=()=>`${i()}+lf-fx-pool-fade-split`;let a=gp(16777215,{roughness:.75,exclusive:!0});a.name=`lf-fx-craft-petals`,a.transparent=!0,a.depthWrite=!0,a.alphaHash=!0;let o=a.onBeforeCompile,s=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(e,t)=>{o.call(a,e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+l_).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLfFade = lfFade;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+u_).replace(`#include <alphamap_fragment>`,`diffuseColor.a *= vLfFade;
#include <alphamap_fragment>`).replace(`#include <alphahash_fragment>`,`#include <alphahash_fragment>
diffuseColor.a = 1.0;`)},a.customProgramCacheKey=()=>s()+`+lf-fx-craft-petals-fade`;let c=d_();this.fade=new Qi(new Float32Array(t).fill(1),1),this.fade.setUsage(lt),c.setAttribute(`lfFade`,this.fade),this.mesh=new oa(c,n,t),this.mesh.name=`lf-fx-pool`,this.mesh.instanceMatrix.setUsage(lt),this.c.setRGB(1,1,1);for(let e=0;e<t;e++)this.mesh.setColorAt(e,this.c);this.mesh.instanceColor.setUsage(lt),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.renderOrder=1,this.mesh.visible=!1,this.splitCraft=new Qi(new Float32Array(t),1),this.splitCraft.setUsage(lt),c.setAttribute(`lfSplitCraft`,this.splitCraft);let l=d_();this.craftFade=new Qi(new Float32Array(t).fill(1),1),this.craftFade.setUsage(lt),l.setAttribute(`lfFade`,this.craftFade),this.craftMesh=new oa(l,a,t),this.craftMesh.name=`lf-fx-craft-petals`,this.craftMesh.instanceMatrix.setUsage(lt);for(let e=0;e<t;e++)this.craftMesh.setColorAt(e,this.c);this.craftMesh.instanceColor.setUsage(lt),this.craftMesh.count=0,this.craftMesh.frustumCulled=!1,this.craftMesh.castShadow=!1,this.craftMesh.receiveShadow=!1,this.craftMesh.renderOrder=2,this.craftMesh.visible=!1}actionCount(){return this.actionLive}fadingCount(){return this.transientLive-this.actionLive}recycledCount(){return this.recycledTotal}setViewer(e){this.viewer=e}persistentCount(){return this.persistentUsed}liveCount(){return this.persistentUsed+this.transientLive}forEachTag(e){let t=this.persistentUsed+this.transientLive;for(let n=this.persistentUsed;n<t;n++)this.tag[n]>=0&&e(this.tag[n])}countKind(e){let t=0,n=a_[e];for(let e=0;e<this.persistentUsed+this.transientLive;e++)this.kind[e]===n&&t++;return t}spawn(e,t,n,r,i,a,o,s,c,l,u,d,f=-1){if(this.actionLive>=this.actionCap||this.transientLive>=this.cap)return-1;let p=this.persistentUsed+this.transientLive;return this.transientLive++,this.actionLive++,this.write(p,a_[e],t,n,r,i,a,o,c,l,u,s,0,d,f),this.spin[p]=(t*7.3+r*3.1)%6.283,p}addPersistent(e,t,n,r,i,a,o,s=-1){if(this.persistentUsed>=this.persistentCap){let c=s>=100;if(c&&this.transientLive>=this.cap)return-1;let l=e===`petal`?this.pickRecycle(a,s):-1;return l<0?(!c&&!this.warned&&console.warn(`[fx] bloom region full (${this.persistentCap}); ${e} skipped`),c||(this.warned=!0),-1):(this.startFade(l),this.write(l,a_.petal,t,n,r,0,0,0,i,i*.7,i,0,a,o,s),this.recycledTotal++,l)}let c=this.persistentUsed;return this.transientLive>0&&this.copy(c,c+this.transientLive),this.persistentUsed++,this.write(c,a_[e],t,n,r,0,0,0,i,i*(e===`petal`?.7:1),i,0,a,o,s),c}pickRecycle(e,t=-1){let n=t>=100,r=n?t%100:-1,i=!1;for(let e=0;e<this.persistentUsed;e++)if(this.kind[e]===a_.petal&&this.tag[e]>=100&&(!n||this.tag[e]%100!==r)){i=!0;break}if(n&&!i)return-1;let a=n||i,o=0,s=0,c=0,l=this.viewer;if(l){let e=l.matrixWorld.elements;o=e[12],s=e[13],c=e[14]}let u=0,d=0;for(let t=0;t<this.persistentUsed;t++)this.kind[t]===a_.petal&&(a&&(this.tag[t]<100||n&&this.tag[t]%100===r)||(u=Math.max(u,e-this.born[t]),l&&(d=Math.max(d,Math.hypot(this.px[t]-o,this.py[t]-s,this.pz[t]-c)))));let f=-1,p=-1/0,m=-1/0;for(let t=0;t<this.persistentUsed;t++){if(this.kind[t]!==a_.petal||a&&(this.tag[t]<100||n&&this.tag[t]%100===r))continue;let i=e-this.born[t],h=l?Math.hypot(this.px[t]-o,this.py[t]-s,this.pz[t]-c):0,g=(u>0?i/u:0)+(d>0?h/d:0);(g>p+1e-9||Math.abs(g-p)<=1e-9&&i>m)&&(f=t,p=g,m=i)}return f}startFade(e){if(this.transientLive>=this.cap)return;let t=this.tag[e]>=100,n=this.persistentUsed+this.transientLive;this.transientLive++,this.copy(e,n),this.kind[n]=a_.fade,this.life[n]=t?s_:o_,this.vx[n]=0,this.vy[n]=0,this.vz[n]=0,this.tag[n]=t?c_:-1}slotTag(e){return this.tag[e]??-1}slotFade(e){return this.fade.array[e]??1}update(e,t){let n=this.dirty;this.dirty=!1;let r=this.persistentUsed;for(;r<this.persistentUsed+this.transientLive;){if(this.life[r]-=e,this.life[r]<=0){this.kind[r]!==a_.fade&&this.actionLive--;let e=this.persistentUsed+this.transientLive-1;r!==e&&this.copy(e,r),this.tag[e]=-1,this.transientLive--,n=!0;continue}if(this.kind[r]===a_.fade){n=!0,r++;continue}e>0&&(this.vy[r]-=this.gravity*e,this.px[r]+=this.vx[r]*e,this.py[r]+=this.vy[r]*e,this.pz[r]+=this.vz[r]*e,this.spin[r]+=e*6,n=!0),r++}let i=this.persistentUsed+this.transientLive,a=this.fade.array;for(let e=0;e<i;e++){let r=this.kind[e],i=1,o=this.py[e];if(r===a_.fade){if(this.tag[e]===c_){let t=Math.min(1,Math.max(0,1-this.life[e]/s_));a[e]=Math.max(0,1-Op(t))}else a[e]=Math.max(0,this.life[e]/o_);n=!0}else r===a_.petal&&this.tag[e]>=200?(a[e]=kp((t-this.born[e])/1),n=!0):a[e]=1;r===a_.petal?(i=this.tag[e]>=200?1:wp(t-this.born[e]),n=!0):r===a_.critter&&(o+=Math.sin(t*2)*.01,n=!0),n&&(this.p.set(this.px[e],o,this.pz[e]),this.s.set(this.sx[e]*i,this.sy[e]*i,this.sz[e]*i),r===a_.chip?this.q.setFromEuler(this.e.set(this.spin[e],this.spin[e]*.7,0)):this.q.identity(),this.m.compose(this.p,this.q,this.s),this.mesh.setMatrixAt(e,this.m))}this.mesh.count=i,this.mesh.visible=i>0;{let e=this.splitCraft.array,t=this.mesh.instanceMatrix.array,r=this.mesh.instanceColor.array,o=this.craftMesh.instanceMatrix.array,s=this.craftMesh.instanceColor.array,c=this.craftFade.array,l=0;for(let n=0;n<i;n++){let i=this.tag[n],u=this.kind[n],d=u===a_.petal&&i>=100||u===a_.fade&&i===c_;if(e[n]=+!!d,d){for(let e=0;e<16;e++)o[l*16+e]=t[n*16+e];for(let e=0;e<3;e++)s[l*3+e]=r[n*3+e];c[l]=a[n],l++}}(n||l!==this.craftMesh.count)&&(this.splitCraft.needsUpdate=!0,l>0&&(this.craftMesh.instanceMatrix.needsUpdate=!0,this.craftMesh.instanceColor.needsUpdate=!0,this.craftFade.needsUpdate=!0)),this.craftMesh.count=l,this.craftMesh.visible=l>0,this.mesh.visible=i>l}n&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.fade.needsUpdate=!0)}write(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){this.kind[e]=t,this.px[e]=n,this.py[e]=r,this.pz[e]=i,this.vx[e]=a,this.vy[e]=o,this.vz[e]=s,this.sx[e]=c,this.sy[e]=l,this.sz[e]=u,this.life[e]=d,this.born[e]=f,this.tag[e]=m,this.mesh.setColorAt(e,this.c.setHex(p)),this.dirty=!0}copy(e,t){this.kind[t]=this.kind[e],this.px[t]=this.px[e],this.py[t]=this.py[e],this.pz[t]=this.pz[e],this.vx[t]=this.vx[e],this.vy[t]=this.vy[e],this.vz[t]=this.vz[e],this.sx[t]=this.sx[e],this.sy[t]=this.sy[e],this.sz[t]=this.sz[e],this.life[t]=this.life[e],this.born[t]=this.born[e],this.spin[t]=this.spin[e],this.tag[t]=this.tag[e],this.mesh.getColorAt(e,this.c),this.mesh.setColorAt(t,this.c),this.dirty=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose(),this.craftMesh.geometry.dispose(),this.craftMesh.material.dispose(),this.craftMesh.dispose()}},p_=class{mesh;mat;pulseT=-1;pulseAt=new V;reduced=!1;constructor(){this.mat=new Ci({color:X.amber,transparent:!0,opacity:.55,depthWrite:!1}),this.mat.name=`lf-fx-ghost`;let e=new vo(.55,.025,6,32);e.rotateX(Math.PI/2),this.mesh=new q(e,this.mat),this.mesh.name=`lf-fx-ghost`,this.mesh.visible=!1,this.mesh.renderOrder=3}setReduced(e){this.reduced=e}show(e,t){if(this.pulseT>=0)return;if(!e){this.mesh.visible=!1;return}this.mesh.visible=!0,this.mesh.position.set(e.x,e.y+.08,e.z),this.mesh.scale.setScalar(1);let n=Math.sin(t*Math.PI*2/Q.ghost.breathePeriod)*.5+.5;this.mat.opacity=this.reduced?.5:.4+n*.35}pulse(e){this.pulseAt.set(e.x,e.y+.08,e.z),this.mesh.position.copy(this.pulseAt),this.mesh.scale.setScalar(1),!this.reduced&&(this.pulseT=0)}update(e){if(this.pulseT<0)return;this.pulseT+=e;let t=this.pulseT/(Q.ghost.pulseMs/1e3);if(t>=1){this.pulseT=-1,this.mesh.scale.setScalar(1);return}this.mesh.visible=!0,this.mesh.position.copy(this.pulseAt),this.mesh.scale.setScalar(1+(Q.ghost.pulseScale-1)*Math.sin(Math.PI*t)),this.mat.opacity=.55*(1-.5*t)}scale(){return this.mesh.scale.x}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}},m_={inner:.6,outer:1,featherIn:.3,featherOut:.3},h_=`attribute float lfAlpha;
varying float vLfAlpha;
varying vec2 vLfRingP;`,g_=`varying float vLfAlpha;
varying vec2 vLfRingP;`,__=`vLfAlpha = lfAlpha;
vLfRingP = position.xz;`,v_=e=>Number.isInteger(e)?e.toFixed(1):String(e),y_=`{
  float lfRingT = ( length( vLfRingP ) - ${v_(m_.inner)} ) / ${v_(m_.outer-m_.inner)};
  float lfRingF = smoothstep( 0.0, ${v_(m_.featherIn)}, lfRingT ) * ( 1.0 - smoothstep( ${v_(1-m_.featherOut)}, 1.0, lfRingT ) );
  diffuseColor.a *= vLfAlpha * lfRingF;
}`,b_=.4,x_=.18,S_=class{mesh;alpha;life=new Float32Array(Q.ring.slots);still=new Uint8Array(Q.ring.slots);x=new Float32Array(Q.ring.slots);y=new Float32Array(Q.ring.slots);z=new Float32Array(Q.ring.slots);wet=!1;reduced=!1;m=new W;c=new G;dirty=!0;constructor(){let e=new go(m_.inner,m_.outer,24,1);e.rotateX(-Math.PI/2);let t=Q.ring.slots;this.alpha=new Qi(new Float32Array(t),1),this.alpha.setUsage(lt),e.setAttribute(`lfAlpha`,this.alpha);let n=gp(16777215,{exclusive:!0,side:2});n.transparent=!0,n.forceSinglePass=!0,n.depthWrite=!1,n.name=`lf-fx-rings`,n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${h_}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${__}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${g_}`).replace(`#include <alphamap_fragment>`,`${y_}\n#include <alphamap_fragment>`)},n.customProgramCacheKey=()=>`lf-fx-rings-feather`,this.mesh=new oa(e,n,t),this.mesh.name=`lf-fx-rings`,this.mesh.instanceMatrix.setUsage(lt);for(let e=0;e<t;e++)this.mesh.setColorAt(e,this.c.setHex(e===0?X.sky:X.foam));this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1,this.mesh.count=t}setReduced(e){this.reduced=e}setWet(e,t,n,r){e!==this.wet&&(this.dirty=!0),this.wet=e,e&&(this.x[0]=t,this.y[0]=r+.04,this.z[0]=n,this.dirty=!0)}ripple(e,t,n){for(let r=1;r<Q.ring.slots;r++)if(!(this.life[r]>0))return this.still[r]=+!!this.reduced,this.life[r]=this.reduced?Q.ring.reducedHold+Q.ring.reducedFade:Q.ring.rippleLife,this.x[r]=e,this.y[r]=n+.05,this.z[r]=t,this.dirty=!0,!0;return!1}activeRipples(){let e=0;for(let t=1;t<Q.ring.slots;t++)this.life[t]>0&&e++;return e}update(e){let t=!1,n=this.alpha.array;this.wet?(t=!0,n[0]=.35,this.m.makeScale(.34,1,.34).setPosition(this.x[0],this.y[0],this.z[0])):(n[0]=0,this.m.makeScale(0,0,0)),this.mesh.setMatrixAt(0,this.m);for(let r=1;r<Q.ring.slots;r++){if(this.life[r]<=0){n[r]=0,this.m.makeScale(0,0,0),this.mesh.setMatrixAt(r,this.m);continue}t=!0,this.life[r]-=e;let i;if(this.still[r]){i=x_;let e=Q.ring.reducedHold+Q.ring.reducedFade-this.life[r],t=e<=Q.ring.reducedHold?1:1-(e-Q.ring.reducedHold)/Q.ring.reducedFade;n[r]=b_*Math.max(0,Math.min(1,t)),this.life[r]<=0&&(n[r]=0,i=0)}else{let e=Math.min(1,1-this.life[r]/Q.ring.rippleLife);i=.09*(1+e*4),n[r]=b_*(1-e)}this.m.makeScale(i,1,i).setPosition(this.x[r],this.y[r],this.z[r]),this.mesh.setMatrixAt(r,this.m)}this.mesh.visible=t,(t||this.dirty)&&(this.mesh.instanceMatrix.needsUpdate=!0,this.alpha.needsUpdate=!0),this.dirty=!1}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}},C_=class{lastAt=-1/0;seq=0;until;cfg;constructor(e=Q.splash){this.cfg=e,this.until=new Float64Array(e.maxConcurrent).fill(-1/0)}live(e){let t=0;for(let n=0;n<this.until.length;n++)this.until[n]>e&&t++;return t}request(e,t,n,r){if((e-this.lastAt)*1e3<this.cfg.debounceMs)return null;let i=-1;for(let t=0;t<this.until.length;t++)if(this.until[t]<=e){i=t;break}if(i<0)return null;this.lastAt=e,this.until[i]=e+this.cfg.life;let a=t?this.cfg.enterDroplets:this.cfg.exitDroplets,o=r?0:Math.max(0,Math.min(a,n));return{id:++this.seq,droplets:o,ringOnly:r}}reset(){this.lastAt=-1/0,this.until.fill(-1/0)}};function w_(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var T_=1.35,E_=1/240,D_={hair:{bone:`hair`,tip:[0,-.49,0],freqHz:2.2,zeta:.8,lagWalk:.04,maxWalk:.05,maxJog:.08}},O_=new Set([`hips`,`spine`,`chest`,`daypack`,`pack`]);function k_(e){let t=2*Math.PI*e.freqHz,n=e.lagWalk*t*t/T_,r=Math.max(0,2*e.zeta*t-n);return{omega:t,kd:n,c:r,zetaEffective:(r+n)/(2*t)}}var A_=class{p=new Float64Array(3);v=new Float64Array(3);prevT=new Float64Array(3);offset=new Float64Array(3);speed=0;init=!1;omega;kd;c;spec;constructor(e){this.spec=e;let t=k_(e);this.omega=t.omega,this.kd=t.kd,this.c=t.c}reset(e,t,n){this.p[0]=this.prevT[0]=e,this.p[1]=this.prevT[1]=t,this.p[2]=this.prevT[2]=n,this.v.fill(0),this.offset.fill(0),this.speed=0,this.init=!0}maxOffset(){let e=Math.min(1,Math.max(0,(this.speed-T_)/.6499999999999999));return this.spec.maxWalk+(this.spec.maxJog-this.spec.maxWalk)*e}step(e,t,n,r){if(!this.init)return this.reset(t,n,r),this.offset;if(!(e>0))return this.offset;let i=t-this.prevT[0],a=n-this.prevT[1],o=r-this.prevT[2];if(i*i+a*a+o*o>.5625)return this.reset(t,n,r),this.offset;let s=i/e,c=a/e,l=o/e,u=Math.max(1,Math.ceil(e/E_-1e-9)),d=e/u,f=this.omega*this.omega,p=this.p,m=this.v;for(let e=1;e<=u;e++){let t=(e-1)/u,n=this.prevT[0]+i*t,r=this.prevT[1]+a*t,h=this.prevT[2]+o*t,g=f*(n-p[0])+this.c*(s-m[0])-this.kd*m[0],_=f*(r-p[1])+this.c*(c-m[1])-this.kd*m[1],v=f*(h-p[2])+this.c*(l-m[2])-this.kd*m[2];m[0]+=g*d,m[1]+=_*d,m[2]+=v*d,p[0]+=m[0]*d,p[1]+=m[1]*d,p[2]+=m[2]*d}this.prevT[0]=t,this.prevT[1]=n,this.prevT[2]=r;let h=Math.hypot(s,l);this.speed+=(h-this.speed)*(1-Math.exp(-e/.2));let g=p[0]-t,_=p[1]-n,v=p[2]-r,y=Math.hypot(g,_,v),b=this.maxOffset();if(y>b){let e=b/y;g*=e,_*=e,v*=e,p[0]=t+g,p[1]=n+_,p[2]=r+v}return this.offset[0]=g,this.offset[1]=_,this.offset[2]=v,this.offset}},j_=class{keeper;entries=[];reduced=!1;resolveT=0;T=new V;O=new V;P=new V;a=new V;b=new V;qL=new Jt;inv=new W;constructor(e,t={}){this.keeper=e;let n=t.keys??Object.keys(D_);for(let e of n){let n={...D_[e],...t.specs?.[e]??{}};if(t.names?.[e]&&(n.bone=t.names[e]),O_.has(n.bone)){console.warn(`[fx] spring on "${n.bone}" refused: torso and daypack are bone-rigid`);continue}this.entries.push({key:e,spec:n,bone:null,tipLocal:new V(...n.tip),tip:new A_(n),baseQ:new Jt,appliedQ:new Jt,applied:!1,cm:0})}this.resolve()}setReduced(e){this.reduced=e}resolve(){for(let e of this.entries)e.bone||=this.keeper.bones.get(e.spec.bone)??this.keeper.root.getObjectByName(e.spec.bone)??null}step(e){this.resolveT+=e,this.resolveT>1&&(this.resolveT=0,this.entries.some(e=>!e.bone)&&this.resolve());for(let t of this.entries){let n=t.bone;if(!n)continue;if(t.applied&&=(n.quaternion.equals(t.appliedQ)&&n.quaternion.copy(t.baseQ),!1),this.reduced){t.tip.init=!1,t.cm=0;continue}t.baseQ.copy(n.quaternion),n.updateWorldMatrix(!0,!1),this.O.setFromMatrixPosition(n.matrixWorld),this.T.copy(t.tipLocal).applyMatrix4(n.matrixWorld);let r=t.tip.step(e,this.T.x,this.T.y,this.T.z);if(Math.abs(r[0])+Math.abs(r[1])+Math.abs(r[2])<1e-7){t.cm=0;continue}this.a.subVectors(this.T,this.O).normalize();let i=r[0],a=r[1],o=r[2],s=i*this.a.x+a*this.a.y+o*this.a.z,c=i-s*this.a.x,l=a-s*this.a.y,u=o-s*this.a.z,d=Math.hypot(i,a,o),f=Math.hypot(c,l,u);if(f>.25*d){let e=d/f;c*=e,l*=e,u*=e}this.P.set(this.T.x+c,this.T.y+l,this.T.z+u),this.inv.copy(n.matrixWorld).invert(),this.b.copy(this.P).applyMatrix4(this.inv).normalize(),this.a.copy(t.tipLocal).normalize(),this.qL.setFromUnitVectors(this.a,this.b),n.quaternion.multiply(this.qL),t.appliedQ.copy(n.quaternion),t.applied=!0,n.updateWorldMatrix(!1,!0),this.P.copy(t.tipLocal).applyMatrix4(n.matrixWorld),t.cm=this.P.distanceTo(this.T)*100}}info(){let e={};for(let t of this.entries)t.bone&&(e[t.key]=+t.cm.toFixed(2));return(this.keeper.bones.get(`daypack`)??this.keeper.root.getObjectByName(`daypack`))&&(e.daypack=0),e}},M_={grass:{tip:.04,period:4.8,spread:.3},shrub:{tip:.025,period:5.4,spread:.3},canopy:{tip:.03,period:6,spread:.3},bush:{tip:.03,period:4.5,spread:.2,worldTip:.03}},N_=Math.hypot(1,.6);function P_(e,t){return t?0:M_[e].tip/N_}function F_(e){for(let t of Object.keys(M_)){let n=M_[t];tp(t,P_(t,e),n.period,n.spread,(n.worldTip??0)/N_)}}function I_(e,t){ep(t?0:e)}var L_=class{mesh;ribbons;points;pos;col;px;py;pz;pt;head;size;lastT;lifeOf;reduced=!1;tmp=new V;constructor(e=Q.wake.maxRibbons,t=Q.wake.points){this.ribbons=Math.min(e,Q.wake.maxRibbons),this.points=t;let n=this.ribbons*t;this.px=new Float32Array(n),this.py=new Float32Array(n),this.pz=new Float32Array(n),this.pt=new Float32Array(n),this.head=new Int32Array(this.ribbons),this.size=new Int32Array(this.ribbons),this.lastT=new Float32Array(this.ribbons).fill(-1e9),this.lifeOf=new Float32Array(this.ribbons);for(let e=0;e<this.ribbons;e++)this.lifeOf[e]=Q.wake.lifeMin+(Q.wake.lifeMax-Q.wake.lifeMin)*(e===0?.45:.6);let r=n*2,i=new Kr;this.pos=new K(new Float32Array(r*3),3),this.col=new K(new Float32Array(r*4).fill(1),4),this.pos.setUsage(lt),this.col.setUsage(lt),i.setAttribute(`position`,this.pos),i.setAttribute(`color`,this.col);let a=[];for(let e=0;e<this.ribbons;e++)for(let n=0;n<t-1;n++){let r=(e*t+n)*2;a.push(r,r+2,r+1,r+1,r+2,r+3)}i.setIndex(a),i.name=`lf-fx-wake`;for(let e=0;e<r;e++)this.col.setW(e,0);let o=gp(`foam`,{exclusive:!0,side:2});o.vertexColors=!0,o.transparent=!0,o.forceSinglePass=!0,o.depthWrite=!1,o.name=`lf-fx-wake`,this.mesh=new q(i,o),this.mesh.name=`lf-fx-wake`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1}setReduced(e){this.reduced=e,e&&this.size.fill(0)}emit(e,t,n,r,i){if(this.reduced||e<0||e>=this.ribbons)return;let a=this.points,o=e*a;if(this.size[e]>0){let n=i-this.lastT[e];if(n>=0&&n<Q.wake.minInterval)return;let a=o+this.head[e],s=t-this.px[a],c=r-this.pz[a];if(s*s+c*c<Q.wake.minStep*Q.wake.minStep&&n>=0&&n<Q.wake.minInterval*4)return}let s=this.size[e]===0?0:(this.head[e]+1)%a;this.head[e]=s,this.size[e]=Math.min(a,this.size[e]+1);let c=o+s;this.px[c]=t,this.py[c]=n+.006,this.pz[c]=r,this.pt[c]=i,this.lastT[e]=i}emitFrom(e,t,n){for(let r=0;r<Math.min(e.length,this.ribbons);r++){let i=e[r];i&&(i.getWorldPosition(this.tmp),this.emit(r,this.tmp.x,t(this.tmp.z),this.tmp.z,n))}}activeCount(e){let t=0;for(let n=0;n<this.ribbons;n++)this.liveIn(n,e)>0&&t++;return t}liveIn(e,t){let n=0,r=this.points;for(let i=0;i<this.size[e];i++){let a=e*r+(this.head[e]-i+r)%r;t-this.pt[a]<this.lifeOf[e]&&n++}return n}update(e){let t=this.points,n=this.pos.array,r=this.col.array,i=!1;for(let a=0;a<this.ribbons;a++){let o=this.lifeOf[a],s=0,c=0,l=0,u=0;for(let i=0;i<t;i++){let d=(a*t+i)*2,f=s,p=c,m=l,h=0,g=0,_=0,v=0;if(i<this.size[a]){let n=a*t+(this.head[a]-i+t)%t,r=e-this.pt[n];if(r<o&&r>=0){f=this.px[n],p=this.py[n],m=this.pz[n];let e=r/o;h=Q.wake.alpha*(1-e)*Math.min(1,r/.08+.35),v=Q.wake.width*.5*(.8+.4*e);let s=Math.min(this.size[a]-1,i+1),c=Math.max(0,i-1),l=a*t+(this.head[a]-s+t)%t,d=a*t+(this.head[a]-c+t)%t,y=this.px[d]-this.px[l],b=this.pz[d]-this.pz[l],x=Math.hypot(y,b);x>1e-5?(y/=x,b/=x):(y=0,b=1),g=-b,_=y,u++}}u===0&&i===0&&(s=f,c=p,l=m),n[d*3]=f+g*v,n[d*3+1]=p,n[d*3+2]=m+_*v,n[d*3+3]=f-g*v,n[d*3+4]=p,n[d*3+5]=m-_*v,r[d*4+3]=h,r[d*4+7]=h,h>0&&(s=f,c=p,l=m)}u>0&&(i=!0)}this.mesh.visible=i,(i||this.wasVisible)&&(this.pos.needsUpdate=!0,this.col.needsUpdate=!0),this.wasVisible=i}wasVisible=!1;dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},R_=.12,z_=[[.1,5/3],[.235,1],[.5,.5]];z_.map(([e,t])=>[e,t*R_]);var B_=.8,V_={full:.12,zero:.2,gain:1.8,octaveWeight:.28},H_={full:.015,zero:.03};function U_(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++){let[r,i]=e[n];if(t<=r){let[a,o]=e[n-1];return o+(i-o)*(t-a)/(r-a)}}return e[e.length-1][1]}function W_(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:R_}function G_(e,t=R_){return e==null||!Number.isFinite(e)||e<0?t:t*U_(z_,Math.min(e,B_))}function K_(e,t=R_){if(!e||e.length===0)return t;let n=0,r=0;for(let i=0;i<e.length;i++){let a=e[i];a>=H_.zero&&(n+=G_(a,t),r++)}return r?n/r:t}var q_=8102824,J_=5932428,Y_=4745840,X_=11049088,Z_=[[.12,q_],[.35,J_],[.8,Y_]],Q_=[[0,.05],[.03,.28],[.11,.45],[.13,.56],[.34,.75],[.36,.8],[.8,.92]],$_={width:256,height:1024,acrossHalf:2,ring:.08,downstream:.55,inside:.03,minR:.04,maxRocks:256};function ev(e=$_.width,t=$_.height){return new Uint8Array(e*t)}function tv(e,t,n,r=$_.width,i=$_.height){n.fill(0);let a=t.zMax-t.zMin,o=2*t.acrossHalf/r,s=a/i,c=$_.ring,l=0,u=Math.min(e.length,$_.maxRocks);for(let a=0;a<u;a++){let u=e[a];if(!(u.r>=$_.minR)||!Number.isFinite(u.x)||!Number.isFinite(u.z))continue;let d=(t.acrossSign??1)*(u.x-t.centerX(u.z)),f=u.r+c,p=u.r+c/$_.downstream;if(Math.abs(d)-f>t.acrossHalf||u.z+p<t.zMin||u.z-f>t.zMax)continue;let m=Math.max(0,Math.floor((d-f+t.acrossHalf)/o)),h=Math.min(r-1,Math.ceil((d+f+t.acrossHalf)/o)),g=Math.max(0,Math.floor((u.z-f-t.zMin)/s)),_=Math.min(i-1,Math.ceil((u.z+p-t.zMin)/s)),v=!1;for(let e=g;e<=_;e++){let i=t.zMin+(e+.5)*s-u.z;for(let a=m;a<=h;a++){let s=-t.acrossHalf+(a+.5)*o-d,l=Math.sqrt(s*s+i*i),f=l-u.r;if(f<-$_.inside||(f>0&&i>0&&(f*=1-(1-$_.downstream)*(i/l)),f>c))continue;let p=f<=0?0:f/c,m=1-p*p*(3-2*p),h=Math.round(m*255),g=e*r+a;h>n[g]&&(n[g]=h),v=!0}}v&&l++}return l}function nv(e,t,n,r,i,a,o,s=new Float32Array(o.length)){let c=o.length,l=0,u=0,d=0,f=0;for(let o=0;o<e;o++){let e=n(o);if(!(e>=i&&e<=a))continue;let s=t(o),c=r(o);l+=s*c,u+=s,d+=c,f++}if(!f)return 0;let p=l/f-u/f*(d/f)<0?-1:1;o.fill(0),s.fill(0);let m=(a-i)/c;for(let l=0;l<e;l++){let e=n(l);if(!(e>=i&&e<=a))continue;let u=Math.min(c-1,Math.floor((e-i)/m));o[u]+=t(l)-p*r(l),s[u]+=1}let h=-1;for(let e=0;e<c;e++)if(s[e]){o[e]=o[e]/s[e];for(let t=h+1;t<e;t++)o[t]=h<0?o[e]:o[h]+(o[e]-o[h])*(t-h)/(e-h);h=e}for(let e=h+1;e<c;e++)o[e]=o[h];return p}var rv={roughness:.58,reflect:.6,normal:1},iv=.7,av=e=>Number.isInteger(e)?e.toFixed(1):String(+e.toFixed(5));function ov(e,t){let n=`float ${e}( float x ) {\n  if ( x <= ${av(t[0][0])} ) return ${av(t[0][1])};\n`;for(let e=1;e<t.length;e++){let[r,i]=t[e-1],[a,o]=t[e];n+=`  if ( x <= ${av(a)} ) return mix( ${av(i)}, ${av(o)}, ( x - ${av(r)} ) / ${av(a-r)} );\n`}return n+`  return ${av(t[t.length-1][1])};\n}\n`}function sv(){let e=Z_,t=e=>{let t=new G(e);return`vec3( ${av(t.r)}, ${av(t.g)}, ${av(t.b)} )`},n=`vec3 lfFxBandColor( float x ) {\n  if ( x <= ${av(e[0][0])} ) return ${t(e[0][1])};\n`;for(let r=1;r<e.length;r++)n+=`  if ( x <= ${av(e[r][0])} ) return mix( ${t(e[r-1][1])}, ${t(e[r][1])}, ( x - ${av(e[r-1][0])} ) / ${av(e[r][0]-e[r-1][0])} );\n`;return n+`  return ${t(e[e.length-1][1])};\n}\n`}var cv=`
varying vec3 vLfFxW;
varying vec2 vLfFxFlow;
uniform float uLfFxHalfWidth;
#ifdef LF_FX_DEPTH
attribute float depth;
varying float vLfFxDepth;
#endif
`,lv=`
{
  vec4 lfFxWp = modelMatrix * vec4( transformed, 1.0 );
  vLfFxW = lfFxWp.xyz;
#if defined( LF_FX_UV_METRIC )
  vLfFxFlow = uv; // PR3: x = signed across m from the thalweg, y = arc length m
#else
  vLfFxFlow = vec2( ( uv.x - 0.5 ) * 2.0 * uLfFxHalfWidth, lfFxWp.z );
#endif
#ifdef LF_FX_DEPTH
  vLfFxDepth = depth;
#endif
}
`;function uv(){return`
varying vec3 vLfFxW;
varying vec2 vLfFxFlow;
#ifdef LF_FX_DEPTH
varying float vLfFxDepth;
#endif
uniform float uLfFxTime;
uniform float uLfFxNormal;
uniform float uLfFxReflect;
uniform float uLfFxFlowBase; // Terrain's run speed (m/s)
uniform sampler2D uLfFoamMask;
uniform vec4 uLfFoamFrame; // acrossHalf, zMin, zLen, foamMax
uniform vec3 uLfFxSilt;
uniform float uDeepDark; // channel-core darkening (Textures, C2 p5): fraction removed at depth >= 0.7 m
uniform vec3 uLfFxFoam;
float lfFxHash( vec2 p ) {
  p = fract( p * vec2( 123.34, 456.21 ) );
  p += dot( p, p + 45.32 );
  return fract( p.x * p.y );
}
// Value noise with analytic derivatives: (value, d/dx, d/dy).
vec3 lfFxNoiseD( vec2 p ) {
  vec2 i = floor( p );
  vec2 fr = fract( p );
  vec2 u = fr * fr * ( 3.0 - 2.0 * fr );
  vec2 du = 6.0 * fr * ( 1.0 - fr );
  float a = lfFxHash( i );
  float b = lfFxHash( i + vec2( 1.0, 0.0 ) );
  float c = lfFxHash( i + vec2( 0.0, 1.0 ) );
  float d = lfFxHash( i + vec2( 1.0, 1.0 ) );
  float k = a - b - c + d;
  return vec3( a + ( b - a ) * u.x + ( c - a ) * u.y + k * u.x * u.y, du * ( vec2( b - a, c - a ) + k * u.yx ) );
}
// Slope (d height / d across, d height / d along) of one rotated, stretched layer.
vec2 lfFxLayer( vec2 p, float ang, vec2 lam ) {
  float c = cos( ang );
  float s = sin( ang );
  vec2 r = vec2( c * p.x - s * p.y, s * p.x + c * p.y );
  vec2 g = lfFxNoiseD( r / lam ).yz / lam;
  return vec2( c * g.x + s * g.y, -s * g.x + c * g.y );
}
${ov(`lfFxFlowMult`,z_)}
${ov(`lfFxBandAlpha`,Q_)}
${sv()}
// Dual-phase flow: every term is a function of fract( t / ${av(8)} ), so the surface loops seamlessly.
vec2 lfFxSlope( vec2 fl, float speed, float t, float rif ) {
  vec2 g = vec2( 0.0 );
  for ( int i = 0; i < 2; i++ ) {
    float ph = fract( t / ${av(8)} + float( i ) * 0.5 );
    float w = 1.0 - abs( 2.0 * ph - 1.0 );
    vec2 q = vec2( fl.x, fl.y - speed * ${av(8)} * ph ) + float( i ) * vec2( 3.7, 11.3 );
    // Two low-frequency layers, +6° and −6° off the flow axis (12° apart), stretched along the flow.
    vec2 s = 0.025 * lfFxLayer( q, 0.10472, vec2( 0.9, 2.2 ) )
           + 0.03 * lfFxLayer( q + vec2( 5.1, 1.7 ), -0.10472, vec2( 1.3, 3.0 ) );
    if ( rif > 0.0 ) {
      // Riffle: third, higher-frequency octave at ≤ ${V_.octaveWeight*100} % weight.
      vec2 o = 0.01 * lfFxLayer( q + vec2( 2.3, 7.9 ), 0.35, vec2( 0.3, 0.45 ) );
      s = mix( s, o, ${av(V_.octaveWeight)} * rif );
    }
    g += w * s;
  }
  return g;
}
`}var dv=`
float lfFxD = -1.0;
#ifdef LF_FX_DEPTH
lfFxD = max( vLfFxDepth, 0.0 );
{
  float lfFxClar = clamp( ( uClarity - 0.12 ) / 0.78, 0.0, 1.0 );
  float lfFxDc = min( lfFxD, ${av(B_)} ); // the deep ravine pool stays pool-dark
  vec3 lfFxBand = mix( lfFxBandColor( lfFxDc ), uLfFxSilt, mix( 0.40, 0.08, lfFxClar ) );
  diffuseColor.rgb = lfFxBand * diffuse;
  // channel core only (depth 0.5 -> 0.7 m, on the clamped depth): base colour, before foam
  diffuseColor.rgb *= 1.0 - uDeepDark * smoothstep( 0.5, 0.7, lfFxDc );
  diffuseColor.a = lfFxBandAlpha( lfFxDc ) * opacity / 0.9;
}
#endif
{
  float lfFxBank = 0.0;
#ifdef LF_FX_DEPTH
  lfFxBank = 1.0 - smoothstep( ${av(H_.full)}, ${av(H_.zero)}, lfFxD );
#endif
  vec2 lfFxMaskUv = vec2( vLfFxFlow.x / ( 2.0 * uLfFoamFrame.x ) + 0.5, ( vLfFxW.z - uLfFoamFrame.y ) / uLfFoamFrame.z );
  float lfFxStone = texture2D( uLfFoamMask, lfFxMaskUv ).r;
  float lfFxBreath = 1.0 + 0.1 * sin( uLfFxTime * 1.5707963 ); // ±10 % over 4 s
  float lfFxFoam = clamp( max( lfFxBank, lfFxStone ) * uFoam * lfFxBreath, 0.0, 1.0 ) * uLfFoamFrame.w;
  diffuseColor.rgb = mix( diffuseColor.rgb, uLfFxFoam, lfFxFoam );
  diffuseColor.a = max( diffuseColor.a, lfFxFoam );
}
`,fv=`
{
  float lfFxRif = lfFxD < 0.0 ? 0.0 : 1.0 - smoothstep( ${av(V_.full)}, ${av(V_.zero)}, lfFxD );
  float lfFxSpeed = uLfFxFlowBase * ( lfFxD < 0.0 ? 1.0 : lfFxFlowMult( min( lfFxD, ${av(B_)} ) ) );
  vec2 lfFxG = lfFxSlope( vLfFxFlow, lfFxSpeed, uLfFxTime, lfFxRif ) * uLfFxNormal * mix( 1.0, ${av(V_.gain)}, lfFxRif );
  // across ≈ world x, along ≈ world z (the creek runs down +Z).
  normal = normalize( ( viewMatrix * vec4( normalize( vec3( -lfFxG.x, 1.0, -lfFxG.y ) ), 0.0 ) ).xyz );
}
`,pv=`
reflectedLight.indirectSpecular *= uLfFxReflect;
`;function mv(e,t){let n=t?.userData?.lfFlowUvMetric===!0||e.userData?.lfFlowUvMetric===!0;return{depth:e.hasAttribute(`depth`),uvMetric:n&&e.hasAttribute(`uv`)}}var hv=class{uniforms={uLfFxTime:{value:0},uLfFxNormal:{value:rv.normal},uLfFxReflect:{value:rv.reflect},uLfFxFlowBase:{value:R_},uLfFxHalfWidth:{value:Ig},uLfFoamMask:{value:null},uLfFoamFrame:{value:new fn($_.acrossHalf,5,90,lp.foamMax)},uLfFxSilt:{value:new G(X_)},uDeepDark:{value:iv},uLfFxFoam:{value:new G(lp.foam)}};mask=ev();maskTexture;mesh=null;features={depth:!1,uvMetric:!1};base=R_;baseFromTerrain=!1;refX=null;refHits=null;refSign=1;refGeometry=null;refVersion=-1;depthVersion=-1;depthAttr=null;meanSpeed=R_;rocks=[];rocksUsed=0;centerX=()=>0;bakedRoute=NaN;bakeT=-1/0;reduced=!1;constructor(){let e=new Ji(this.mask,$_.width,$_.height,se,x);e.magFilter=v,e.minFilter=v,e.wrapS=e.wrapT=p,e.generateMipmaps=!1,e.colorSpace=``,e.needsUpdate=!0,e.name=`lf-foam-mask`,this.maskTexture=e,this.uniforms.uLfFoamMask.value=e}attach(e){this.mesh=e;let t=e.material;if(t.userData.lfFx)return;t.userData.lfFx=!0,t.roughness=rv.roughness;let n=t.onBeforeCompile,r=t.customProgramCacheKey,i=this.uniforms,a=uv();t.onBeforeCompile=function(e,t){n.call(this,e,t),Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${cv}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${lv}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${a}`).replace(`#include <alphamap_fragment>`,`${dv}\n#include <alphamap_fragment>`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${fv}`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${pv}`)},t.customProgramCacheKey=()=>`${r.call(t)}+lf-fx-water-1`,this.applyFeatures(mv(e.geometry,e))}setChannel(e){this.centerX=e,this.bakedRoute=NaN}setFoamRocks(e){this.rocks=e.slice(0,$_.maxRocks),this.bakedRoute=NaN}setReduced(e){this.reduced=e}update(e,t){let n=this.mesh;if(!n)return;let r=n.material,i=this.reduced?0:e;this.uniforms.uLfFxTime.value=i,this.reduced&&r.uniforms?.uTime&&(r.uniforms.uTime.value=0);let a=mv(n.geometry,n);(a.depth!==this.features.depth||a.uvMetric!==this.features.uvMetric)&&this.applyFeatures(a);let o=W_(n.userData?.scrollSpeed),s=o===n.userData?.scrollSpeed;if((o!==this.base||s!==this.baseFromTerrain)&&(this.base=o,this.baseFromTerrain=s,this.uniforms.uLfFxFlowBase.value=o,this.depthVersion=-1,a.depth||(this.meanSpeed=o)),a.depth){let e=n.geometry.getAttribute(`depth`),t=e.version??0;if(e!==this.depthAttr||t!==this.depthVersion){this.depthAttr=e,this.depthVersion=t;let n=new Float32Array(e.count);for(let t=0;t<e.count;t++)n[t]=e.getX(t);this.meanSpeed=K_(n,this.base),this.bakedRoute=NaN}}(!(Math.abs(t-this.bakedRoute)<.02)||(t===0||t===1)&&t!==this.bakedRoute)&&(e-this.bakeT>=.25||Number.isNaN(this.bakedRoute)||e<this.bakeT)&&this.bake(t,e)}metricReference(){let e=this.mesh;if(!e||!this.features.uvMetric)return!1;let t=e.geometry,n=t.getAttribute(`position`),r=t.getAttribute(`uv`),i=(n.version??0)*7919+(r.version??0);if(t===this.refGeometry&&i===this.refVersion&&this.refX)return this.refSign!==0;this.refGeometry=t,this.refVersion=i,this.refX??=new Float32Array($_.height),this.refHits??=new Float32Array($_.height),e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,o=e=>a[0]*n.getX(e)+a[4]*n.getY(e)+a[8]*n.getZ(e)+a[12],s=e=>a[2]*n.getX(e)+a[6]*n.getY(e)+a[10]*n.getZ(e)+a[14];return this.refSign=nv(n.count,o,s,e=>r.getX(e),5,95,this.refX,this.refHits),this.refSign!==0}bake(e,t){let n=this.metricReference(),r=this.refX,i=$_.height,a=n&&r?{centerX:e=>r[Math.min(i-1,Math.max(0,Math.floor((e-5)/90*i)))],zMin:5,zMax:95,acrossHalf:$_.acrossHalf,acrossSign:this.refSign}:{centerX:t=>this.centerX(t,e),zMin:5,zMax:95,acrossHalf:$_.acrossHalf};this.rocksUsed=this.rocks.length?tv(this.rocks,a,this.mask):(this.mask.fill(0),0),this.maskTexture.needsUpdate=!0,this.bakedRoute=e,this.bakeT=t}applyFeatures(e){this.features=e;let t=this.mesh?.material;if(!t)return;let n={...t.defines??{}};delete n.LF_FX_DEPTH,delete n.LF_FX_UV_METRIC,e.depth&&(n.LF_FX_DEPTH=``),e.uvMetric&&(n.LF_FX_UV_METRIC=``),t.defines=n,t.needsUpdate=!0,this.refGeometry=null,this.bakedRoute=NaN,e.depth||(this.depthAttr=null,this.depthVersion=-1,this.meanSpeed=this.base)}info(){return{scrollSpeed:+this.base.toFixed(4),scrollSource:this.baseFromTerrain?`terrain`:`default`,meanFlow:+this.meanSpeed.toFixed(4),foamRocks:this.rocksUsed,features:{...this.features},loopSeconds:8,reduced:this.reduced}}dispose(){this.maskTexture.dispose()}},gv=i_.craftPetals,_v={shelter:{index:0,petals:[{f:.3,a:-.22,hex:gv.sage},{f:.36,a:-.14,hex:gv.parchment},{f:.23,a:-.29,hex:gv.soil}]},water:{index:1,petals:[{f:.3,a:.18,hex:gv.sage},{f:.36,a:.09,hex:gv.soil}]},stone:{index:2,petals:[{f:.27,a:-.07,hex:gv.sage},{f:.31,a:.05,hex:gv.parchment}]},sprig:{index:3,petals:[{f:.22,a:-.1,hex:gv.parchment},{f:.28,a:.01,hex:gv.sage},{f:.21,a:.11,hex:gv.soil}]},rest:{index:4,petals:[{f:.35,a:-.1,hex:gv.soil},{f:.37,a:.04,hex:gv.sage}]}},vv=class{pool;ghost=new p_;rings=new S_;wake=new L_;water=new hv;springs=null;keeper=null;legs=[null,null];gate=new C_;rand=w_(24301);reduced=!1;wet=!1;time=0;bloomCount=0;constructor(e){this.pool=new f_,e.add(this.pool.mesh,this.pool.craftMesh,this.ghost.mesh,this.rings.mesh,this.wake.mesh),F_(!1)}attachWater(e){this.water.attach(e)}setCamera(e){this.pool.setViewer(e)}setChannel(e){this.water.setChannel(e)}setFoamRocks(e){this.water.setFoamRocks(e)}attachKeeper(e,t={}){this.keeper=e,this.springs=new j_(e,t),this.springs.setReduced(this.reduced);let n=this.springs;e.secondaryHook=e=>n.step(e);let r=(t,n)=>e.bones.get(t)??e.bones.get(n)??null;this.legs=[r(`footL`,`legLL`),r(`footR`,`legLR`)]}setReduced(e){this.reduced=e,this.ghost.setReduced(e),this.rings.setReduced(e),this.wake.setReduced(e),this.water.setReduced(e),this.springs?.setReduced(e),F_(e)}update(e,t,n){this.time=t,this.water.update(t,n),I_(t,this.reduced);let r=this.keeper;this.wet&&r&&!this.reduced&&r.speed>=Q.wake.minSpeed&&this.wake.emitFrom(this.legs,zg,t),this.wake.update(t),this.pool.update(e,t),this.rings.update(e),this.ghost.update(e)}showGhost(e,t){this.ghost.show(e,t)}pulse(e){this.ghost.pulse(e)}bloom(e){let t=Q.bloom.petals;for(let n=0;n<t;n++){let r=n/t*Math.PI*2,i=1.1+n%3*.35,a=i_.petals[n%i_.petals.length];this.pool.addPersistent(`petal`,e.x+Math.cos(r)*i,e.y,e.z+Math.sin(r)*i,.08,this.time,a)}this.bloomCount++===0&&this.pool.addPersistent(`critter`,e.x+1.4,e.y+.15,e.z+.4,.06,this.time,i_.critter)}craftCluster(e,t,n={}){let r=_v[e],i=w_(50351+r.index),a=(n.trailLat?-n.trailLat(t.z):0)-t.x,o=a===0?0:a>0?1:-1,s=n.restored?this.time-2.9:this.time,c=(this.reduced?200:100)+r.index,l=0;for(let e of r.petals){let r=(i()*2-1)*.005,a=(i()*2-1)*.005,u=t.x+(e.f+r)*o,d=t.z+e.a+a,f=(n.heightAt?n.heightAt(u,d):t.y)+.034;this.pool.addPersistent(`petal`,u,f,d,.04,s,e.hex,c)>=0&&l++}return l}chip(e){let t=this.rand;this.pool.spawn(`chip`,e.x,e.y+.4,e.z,(t()-.5)*.8,1.1+t()*.4,(t()-.5)*.8,Q.chip.life,.028,.015,.022,i_.chip)}ripple(e,t,n){return this.rings.ripple(e,t,n)}splash(e,t,n,r){let i=this.pool.actionCap-this.pool.actionCount(),a=this.gate.request(this.time,r,i,this.reduced);if(!a)return!1;this.rings.ripple(e,t,n);let o=this.rand;for(let r=0;r<a.droplets;r++)this.pool.spawn(`droplet`,e,n+.1,t,(o()-.5)*1.2,1.4+o()*.3,(o()-.5)*1.2,Q.splash.dropletLife,.03,.03,.03,i_.droplet,a.id);return!0}setWet(e,t,n,r){this.wet=e,this.rings.setWet(e,t,n,r)}fxInfo(){let e=new Set,t=0;this.pool.forEachTag(n=>{t++,e.add(n)});let n=Math.max(e.size,this.gate.live(this.time)),r=this.wake.activeCount(this.time),i=yv(this.pool.mesh)+yv(this.pool.craftMesh)+yv(this.ghost.mesh)+yv(this.rings.mesh)+yv(this.wake.mesh);return{splashes:n,particles:this.pool.actionCount(),droplets:t,wakes:r,drawCalls:i,blooms:this.pool.persistentCount(),bloomFading:this.pool.fadingCount(),bloomRecycled:this.pool.recycledCount(),poolCap:this.pool.cap,reduced:this.reduced}}waterInfo(){return this.water.info()}springsInfo(){return this.springs?.info()??{}}dispose(){this.keeper&&(this.keeper.secondaryHook=null),this.pool.dispose(),this.ghost.dispose(),this.rings.dispose(),this.wake.dispose(),this.water.dispose()}};function yv(e){if(!e.visible||e.isInstancedMesh&&e.count===0)return 0;let t=Array.isArray(e.material)?e.material:[e.material],n=0;for(let e of t)n+=e.transparent&&e.side===2&&!e.forceSinglePass?2:1;return n}var bv=.015,xv=[{id:`TRAP_S1`,along:28,lat:-6.8,stand:{along:28,lat:-5.4}},{id:`TRAP_S2`,along:31,lat:-6.9,stand:{along:31,lat:-5}},{id:`TRAP_S3`,along:37.5,lat:-6.75,stand:{along:37.5,lat:-4.75}},{id:`BUCKET_S0`,along:29.5,lat:-4.8},{id:`CRATE_S0`,along:4.5,lat:-1.8}],Sv={alongMin:33.5,alongMax:36.5,latNear:-8.6,latFar:-9.6,pads:6},Cv=[`lily_a`,`lily_b`,`lily_c`];function wv(){let{alongMin:e,alongMax:t,latNear:n,latFar:r}=Sv,i=[],a=[.12,-.18,.05,.2,-.1,-.03];for(let r=0;r<6;r++){let o=r%3,s=Math.floor(r/3),c=e+.5+o*((t-e-1)/2)+a[r],l=n-.25-s*.5+a[(r+2)%6]*.5;i.push({along:c,lat:l,yaw:r*1.7,node:Cv[r%3]})}return i}var Tv=[{id:`FROG_BANK_A`,along:30,lat:-10},{id:`FROG_BANK_B`,along:36.5,lat:-10.4}];function Ev(e){let t=xv.find(t=>t.id===e);if(!t)throw Error(`unknown Ch5 socket ${e}`);return t}var Dv={dragonfly:{"+x_fore":{root_A:[.00772,.004,-.0334],root_B:[.00887,.00301,-.0264],H_mid:[.0083,.00351,-.0299],D_unit:[.1611,-.1372,.9773],root_edge_len_mm:7.16,D_angle_to_z_deg:12.22,root_verts_max_dist_to_axis_mm:.381,root_to_nearest_body_vert_mm:1.58,root_verts_min_depth_inside_body_mm:.35,root_verts_all_inside_body:!0},"+x_hind":{root_A:[.00772,.0044,-.0276],root_B:[.00887,.00341,-.0206],H_mid:[.0083,.0039,-.0241],D_unit:[.1609,-.1382,.9772],root_edge_len_mm:7.17,D_angle_to_z_deg:12.25,root_verts_max_dist_to_axis_mm:.381,root_to_nearest_body_vert_mm:1.08,root_verts_min_depth_inside_body_mm:.35,root_verts_all_inside_body:!0},"-x_fore":{root_A:[-.00772,.004,-.0334],root_B:[-.00887,.00301,-.0264],H_mid:[-.0083,.00351,-.0299],D_unit:[-.1611,-.1372,.9773],root_edge_len_mm:7.16,D_angle_to_z_deg:12.22,root_verts_max_dist_to_axis_mm:.381,root_to_nearest_body_vert_mm:1.58,root_verts_min_depth_inside_body_mm:.35,root_verts_all_inside_body:!0},"-x_hind":{root_A:[-.00772,.0044,-.0276],root_B:[-.00887,.00341,-.0206],H_mid:[-.0083,.0039,-.0241],D_unit:[-.1609,-.1382,.9772],root_edge_len_mm:7.17,D_angle_to_z_deg:12.25,root_verts_max_dist_to_axis_mm:.381,root_to_nearest_body_vert_mm:1.08,root_verts_min_depth_inside_body_mm:.35,root_verts_all_inside_body:!0},z_ranges:{fore:[-.03981,-.02286],hind:[-.0283,-.01137],clean_z_threshold_exists:!1},plane_split:{key:`k = 0.0446*|x| + 0.9901*y + 0.1329*z (mean r1d fore/hind card-plane normal, unit)`,fore:[-696e-6,253e-6],hind:[65e-5,.001592],threshold:451e-6,margin_mm:[.199,.199],fore_count:16,hind_count:16},thorax_abs_x_max:.00922},damselfly:{"card_x-0.00105":{kind:`hind`,n_verts:8,hinge_edge_dist_to_shared_H_mm:1.094,per_card_H:[-.00105,.0017,-.019],hinge_edge_dist_to_per_card_H_mm:.003},"card_x-0.00045":{kind:`fore`,n_verts:8,hinge_edge_dist_to_shared_H_mm:.452,per_card_H:[-45e-5,.002,-.019],hinge_edge_dist_to_per_card_H_mm:.005},"card_x+0.00045":{kind:`fore`,n_verts:8,hinge_edge_dist_to_shared_H_mm:.449,per_card_H:[45e-5,.002,-.019],hinge_edge_dist_to_per_card_H_mm:.005},"card_x+0.00105":{kind:`hind`,n_verts:8,hinge_edge_dist_to_shared_H_mm:1.09,per_card_H:[.00105,.0017,-.019],hinge_edge_dist_to_per_card_H_mm:.003},"split_abs_x_0.00075":{fore_abs_x_max:45e-5,hind_abs_x_min:.00105,margins_mm:[.298,.297],fore_verts:16,hind_verts:16}}},Ov=2.5,kv={dragonfly:.3,damselfly:.35,body:1},Av=[0,.0872,.9962],jv=[.18,.17,.16,.15,.08],Mv={x:.0446,y:.9901,z:.1329,at:451e-6},Nv=75e-5,Pv=[{t:2,kind:`dragonfly`,slot:0},{t:5,kind:`dragonfly`,slot:1},{t:10,kind:`damselfly`,slot:0},{t:12,kind:`frog`,slot:0,pad:0},{t:14,kind:`frog`,slot:1,pad:2},{t:15,kind:`damselfly`,slot:1},{t:16,kind:`frog`,slot:2,pad:4},{t:20,kind:`frog`,slot:3,bank:`A`},{t:24,kind:`frog`,slot:4,bank:`B`}];function Fv(e){let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)}function Iv(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function Lv(e){return Math.min(1,Math.max(0,e))*40}function Rv(e,t){return Lv(e)+1e-6>=t}function zv(e,t){return Pv.filter(n=>n.kind===t&&Rv(e,n.t))}function Bv(e,t=!1){if(t)return 0;let n=Lv(e);if(n>=40)return jv[4];let r=Math.min(3,Math.floor(n/10)),i=(n-r*10)/10;return jv[r]+(jv[r+1]-jv[r])*i}function Vv(e){let t=Math.max(0,Math.ceil(9*Math.max(0,e)-1e-9));if(t<=0)return{clouds:0,specksPerCloud:0,instances:0};let n=Math.max(8,Math.round(40*Math.min(1,e/.25)));return{clouds:t,specksPerCloud:n,instances:Math.min(360,t*n)}}function Hv(e,t){return e===5||t<1}function Uv(e,t,n,r){let i=e;return t>=5&&i<1&&(i=Math.min(1,i+Math.max(0,n)/40)),{creekLifeT:i,ch5Settled:r||i>=1}}function Wv(e,t,n){let r=t?Fv(n):Iv(n);return e+((t?30:0)-e)*r}function Gv(e){let t=new Set(e);return t.has(`_WEIGHTS`)?`_WEIGHTS`:t.has(`uv1`)?`uv1`:null}function Kv(){let e=Dv.dragonfly,t=Dv.damselfly;return{dragonfly:{fore:{Hp:e[`+x_fore`].H_mid,Dp:e[`+x_fore`].D_unit,Hn:e[`-x_fore`].H_mid,Dn:e[`-x_fore`].D_unit},hind:{Hp:e[`+x_hind`].H_mid,Dp:e[`+x_hind`].D_unit,Hn:e[`-x_hind`].H_mid,Dn:e[`-x_hind`].D_unit}},damselfly:{foreP:t[`card_x+0.00045`].per_card_H,foreN:t[`card_x-0.00045`].per_card_H,hindP:t[`card_x+0.00105`].per_card_H,hindN:t[`card_x-0.00105`].per_card_H,D:Av}}}var qv=`491b7cb6e5be4d3378bfd37f4ade3d0ef10d5f0d`,Jv={trap:`/life-formed-play/models/life-formed/ch5/ch5-trap.glb`,bucket:`/life-formed-play/models/life-formed/ch5/ch5-bucket.glb`,crate:`/life-formed-play/models/life-formed/ch5/ch5-crate.glb`,lily:`/life-formed-play/models/life-formed/ch5/ch5-lily.glb`},Yv={base:`/life-formed-play/textures/life-formed/ch5-props-atlas/ch5-basecolor.ktx2`,normal:`/life-formed-play/textures/life-formed/ch5-props-atlas/ch5-normal.ktx2`,orm:`/life-formed-play/textures/life-formed/ch5-props-atlas/ch5-orm.ktx2`},Xv={atlas_wood:{mask:!1,nodes:[`ch5-trap.glb:trap`,`ch5-crate.glb:crate`,`ch5-crate.glb:lid`]},atlas_wood_rope:{mask:!1,nodes:[`ch5-trap.glb:rope`,`ch5-trap.glb:rope_s3`]},atlas_cutout_mesh:{mask:!0,nodes:[`ch5-trap.glb:trap_mesh`]},atlas_litter:{mask:!1,nodes:[`ch5-trap.glb:bait`]},atlas_litter_float:{mask:!1,nodes:[`ch5-trap.glb:float`]},atlas_litter_bucket:{mask:!1,nodes:[`ch5-bucket.glb:bucket`,`ch5-bucket.glb:lid`,`ch5-bucket.glb:handle`]},atlas_foliage_lily:{mask:!0,nodes:[`ch5-lily.glb:lily_a`,`ch5-lily.glb:lily_b`,`ch5-lily.glb:lily_c`]}},Zv={trap:[`trap`,`trap_mesh`,`bait`,`rope`,`float`,`rope_s3`],bucket:[`bucket`,`lid`,`handle`],crate:[`crate`,`lid`],lily:[`lily_a`,`lily_b`,`lily_c`]};function Qv(e,t){let n=`${Jv[e].split(`/`).pop()}:${t}`;for(let[e,t]of Object.entries(Xv))if(t.nodes.includes(n))return e;return null}function $v(e){return gp(16777215,{foliage:Xv[e].mask,maps:{...Yv}})}function ey(e,t){let n=t.clone(),r=new Set;n.traverse(t=>{let n=t;if(!n.isMesh)return;let i=Qv(e,n.name);i&&(r.add(n.name),n.material=$v(i),n.castShadow=!1,n.receiveShadow=!0)});let i=Zv[e].filter(e=>!r.has(e));if(i.length)throw Error(`ch5-${e}.glb is missing ${i.join(`, `)}`);return n}var ty=new V(0,.286,0),ny=new V(.32,.496,.18).clone().sub(ty),ry=ny.length(),iy=ny.clone().normalize(),ay=new W().makeTranslation(-ty.x,-ty.y,-ty.z),oy=new V,sy=new V,cy=new Jt,ly=new V;function uy(e,t,n,r,i){oy.copy(n).sub(t);let a=Math.max(.05,oy.length());return oy.multiplyScalar(1/a),sy.copy(iy).applyQuaternion(r),cy.setFromUnitVectors(sy,oy).multiply(r),ly.setScalar(i?a/ry:0),e.compose(t,cy,ly).multiply(ay)}var dy=[`TRAP_S1`,`TRAP_S2`,`TRAP_S3`],fy=.6,py=2,my=class{group=new Wn;traps=[];trapMeshes=[];bait;float;rope;ropeS3;ropeS3M=new W;ropeSpan=1;ropeAxis=new V(0,1,0);floatLocal=new V(.32,.32,.18);anchorLocal=new V(0,.286,0);bucket=null;crate=null;open=!1;loaded=!1;dummy=new Un;waterOf=()=>0;groundOf=()=>0;ropeQ=new Jt;draws=0;constructor(){this.group.name=`ch5-stage`;for(let e of dy){let t=xv.find(t=>t.id===e),n=_y(t),r=new V(-t.lat,0,t.along).clone().sub(n);r.y=0,r.lengthSq()<1e-8&&r.set(1,0,0),r.normalize(),this.traps.push({state:0,ready:!1,from:n,to:n.clone(),pos:n.clone(),u:1,yaw:new Jt().setFromUnitVectors(new V(1,0,0),r)})}}setTrapState(e,t,n){let r=this.traps[e];if(!r)return;let i=xv.find(t=>t.id===dy[e]),a=this.seated(_y(i)),o=this.seated(new V(-i.lat,0,i.along)),s=t===1?o:a;r.state!==t&&(r.from.copy(r.pos),r.to.copy(s),r.u=0),r.state=t,r.ready=t===1&&n}trapReady(e){return this.traps[e]?.ready??!1}mount(e,t,n){this.waterOf=n,this.groundOf=t,e.add(this.group);for(let e of this.traps){let n=t(e.pos.x,e.pos.z);e.pos.y=n,e.from.y=n,e.to.y=n}this.load(t)}async load(e){try{let t=ey(`trap`,(await qd(Jv.trap)).scene),n=e=>t.getObjectByName(e),r=n(`trap`),i=n(`trap_mesh`),a=n(`bait`),o=n(`rope`),s=n(`rope_s3`),c=n(`float`);if(!r||!i||!a||!o||!s||!c)throw Error(`trap nodes missing`);let l=e=>{e.castShadow=!1,e.receiveShadow=!0,e.frustumCulled=!1,e.count=3,this.group.add(e),this.trapMeshes.push(e)};l(new oa(r.geometry,r.material,3)),l(new oa(i.geometry,i.material,3)),this.bait=new oa(a.geometry,a.material,3),this.float=new oa(c.geometry,c.material,3),this.rope=new oa(o.geometry,o.material,3);for(let e of[this.bait,this.float,this.rope])e.castShadow=!1,e.receiveShadow=!0,e.frustumCulled=!1,e.count=3,this.group.add(e);this.rope.count=2,this.ropeS3=new oa(s.geometry,s.material,1),this.ropeS3.castShadow=!1,this.ropeS3.receiveShadow=!0,this.ropeS3.frustumCulled=!1,this.ropeS3.count=1,this.group.add(this.ropeS3);let u=new mr().setFromBufferAttribute(o.geometry.getAttribute(`position`)).getSize(new V);u.x>=u.y&&u.x>=u.z?(this.ropeAxis.set(1,0,0),this.ropeSpan=Math.max(.05,u.x)):u.y>=u.z?(this.ropeAxis.set(0,1,0),this.ropeSpan=Math.max(.05,u.y)):(this.ropeAxis.set(0,0,1),this.ropeSpan=Math.max(.05,u.z)),c.position.lengthSq()>0&&this.floatLocal.copy(c.position),this.bucket=await this.one(`bucket`,gy(`BUCKET_S0`),e),this.crate=await this.one(`crate`,gy(`CRATE_S0`),e);let d=await this.lilies();d&&this.group.add(d),this.loaded=!0,this.applyVisible(),this.draws=this.countDraws()}catch(e){console.warn(`[ch5] props failed to load`,e)}}async one(e,t,n){let r=ey(e,(await qd(Jv[e])).scene);return r.position.copy(t),r.position.y=n(t.x,t.z),r.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!1,t.receiveShadow=!0)}),this.group.add(r),r}seated(e){return e.y=this.groundOf(e.x,e.z),e}async lilies(){let e=ey(`lily`,(await qd(Jv.lily)).scene),{mergeGeometries:t}=await o(async()=>{let{mergeGeometries:e}=await import(`./BufferGeometryUtils-CCK58UVw.js`);return{mergeGeometries:e}},[]),n=[],r=null;for(let t of wv()){let i=e.getObjectByName(t.node);if(!i?.isMesh)continue;let a=i.geometry.clone(),o=-t.lat,s=t.along,c=new W().compose(new V(o,this.waterOf(s)+bv,s),new Jt().setFromAxisAngle(new V(0,1,0),t.yaw),new V(1,1,1));a.applyMatrix4(c),n.push(a),r=i.material}if(!n.length||!r)return null;let i=t(n,!1);if(!i)return null;let a=new q(i,r);return a.name=`ch5-lilies`,a.castShadow=!1,a.receiveShadow=!0,a.frustumCulled=!1,a}setOpen(e){this.open=e,this.applyVisible()}applyVisible(){let e=this.open&&this.loaded;for(let t of this.trapMeshes)t.visible=e;this.bait&&(this.bait.visible=e),this.float&&(this.float.visible=e),this.rope&&(this.rope.visible=e),this.ropeS3&&(this.ropeS3.visible=e),this.bucket&&(this.bucket.visible=e),this.crate&&(this.crate.visible=e)}update(e){if(this.loaded)for(let t=0;t<this.traps.length;t++){let n=this.traps[t];n.u<1&&(n.u=Math.min(1,n.u+e/fy)),n.pos.lerpVectors(n.from,n.to,Fv(n.u));let r=n.state===1;this.dummy.position.copy(n.pos),this.dummy.quaternion.copy(n.yaw),this.dummy.scale.set(1,1,1),this.dummy.updateMatrix();for(let e of this.trapMeshes)e.setMatrixAt(t,this.dummy.matrix),e.instanceMatrix.needsUpdate=!0;this.dummy.scale.setScalar(+!!r),this.dummy.updateMatrix(),this.bait.setMatrixAt(t,this.dummy.matrix),this.bait.instanceMatrix.needsUpdate=!0;let i=this.floatLocal.clone().applyQuaternion(n.yaw).add(n.pos);i.y=this.waterOf(i.z)+bv,this.dummy.position.copy(i),this.dummy.quaternion.copy(n.yaw),this.dummy.scale.setScalar(+!!r),this.dummy.updateMatrix(),this.float.setMatrixAt(t,this.dummy.matrix),this.float.instanceMatrix.needsUpdate=!0;let a=this.anchorLocal.clone().applyQuaternion(n.yaw).add(n.pos);if(t===py){this.ropeS3.setMatrixAt(0,uy(this.ropeS3M,a,i,n.yaw,r)),this.ropeS3.instanceMatrix.needsUpdate=!0;continue}let o=i.clone().sub(a),s=Math.max(.05,o.length());o.multiplyScalar(1/s);let c=this.ropeQ.setFromUnitVectors(this.ropeAxis,o);this.dummy.position.copy(a).add(i).multiplyScalar(.5),this.dummy.quaternion.copy(c);let l=s/this.ropeSpan;this.dummy.scale.set(this.ropeAxis.x?l:1,this.ropeAxis.y?l:1,this.ropeAxis.z?l:1),r||this.dummy.scale.setScalar(0),this.dummy.updateMatrix(),this.rope.setMatrixAt(t,this.dummy.matrix),this.rope.instanceMatrix.needsUpdate=!0}}trapPose(e){let t=this.traps[e];return t?{x:t.pos.x,y:t.pos.y,z:t.pos.z,qx:t.yaw.x,qy:t.yaw.y,qz:t.yaw.z,qw:t.yaw.w}:null}info(){return{draws:this.open&&this.loaded?this.countDraws():0,ready:this.traps.map(e=>e.ready),open:this.open}}countDraws(){let e=this.trapMeshes.length+4;return this.bucket&&(e+=hy(this.bucket)),this.crate&&(e+=hy(this.crate)),e+=1,e}};function hy(e){let t=0;return e.traverse(e=>{e.isMesh&&t++}),t}function gy(e){let t=xv.find(t=>t.id===e);return new V(-t.lat,0,t.along)}function _y(e){let t=new V(-e.lat,0,e.along),n=(e.stand?new V(-e.stand.lat,0,e.stand.along):t.clone().add(new V(-1,0,0))).clone().sub(t);return n.y=0,n.lengthSq()<1e-8&&n.set(-1,0,0),n.setLength(.5),t.add(n)}var vy=[`shelter`,`water`,`stone`,`sprig`,`rest`],yy={shelter:{node:`shelter`,id:`CRAFT_SHELTER`,along:22.4,lat:-.4,x:.4,y:.181,verb:`Weave`,whisper:`Cut stems could shelter small lives.`,reusable:!1},water:{node:`water`,id:`CRAFT_EDDY`,along:28.2,lat:-3,x:3,y:.209,verb:`Lift`,whisper:`Old leaves still mat the dry bed.`,reusable:!0},stone:{node:`stone`,id:`CRAFT_STONE`,along:43.8,lat:3.5,x:-3.5,y:.5,verb:`Seat`,whisper:`This stone has tipped.`,reusable:!0},sprig:{node:`sprig`,id:`CRAFT_SPRIG`,along:32.6,lat:3.6,x:-3.6,y:.318,verb:`Plant`,whisper:`A sprig lies loose on the bare bank.`,reusable:!0},rest:{node:`rest`,id:`CRAFT_REST`,along:60.7,lat:2.2,x:-2.2,y:.434,verb:null,whisper:`A flat stone. A good place to be still.`,reusable:!1}},by=2.2,xy=1.5,Sy=1200,Cy=1e3;function wy(){return{shelter:!1,water:!1,stone:!1,sprig:!1,rest:!1}}function Ty(e){let t=wy();if(!e||typeof e!=`object`)return t;let n=e;for(let e of vy)t[e]=n[e]===!0;return t}function Ey(e,t){let n=e.jobs[t].phase;return n===`done`||n===`settle`}function Dy(e,t){switch(t){case`shelter`:return e.brushB>=1&&Ey(e,`J9`);case`water`:return e.creekRouteT>=1||e.creekOnNewRoute;case`stone`:return Ey(e,`J4`);case`sprig`:return Ey(e,`J2`)&&Ey(e,`J6`);case`rest`:return e.bridgeWalkable===!0}}function Oy(e,t){return!e.craft?.[t]&&Dy(e,t)}function ky(e,t){return!!e.craft?.[t]&&yy[t].reusable}var Ay=class{shelterRevealed=!1;holdNode=null;holdT=0;holdIsReuse=!1;restT=0;restBirds=!1;reuseCuePlayed=new Set;reset(e){this.shelterRevealed=!!e?.craft?.shelter,this.holdNode=null,this.holdT=0,this.holdIsReuse=!1,this.restT=0,this.restBirds=!1,this.reuseCuePlayed.clear()}syncShelterVisibility(e,t){return e.craft?.shelter?(this.shelterRevealed=!0,!0):Oy(e,`shelter`)?(!this.shelterRevealed&&!t&&(this.shelterRevealed=!0),this.shelterRevealed):(this.shelterRevealed=!1,!1)}isShelterVisible(e){return!!e.craft?.shelter||this.shelterRevealed}isHolding(){return this.holdNode!==null}activeHoldNode(){return this.holdNode}birdsSettling(){return this.restBirds}cancelHold(){let e=this.holdNode;return this.holdNode=null,this.holdT=0,this.holdIsReuse=!1,e}nearestVerb(e,t,n,r){let i=null;for(let a of vy){let o=yy[a];if(!o.verb||a===`shelter`&&!this.isShelterVisible(e))continue;let s=Oy(e,a),c=!s&&ky(e,a);if(!s&&!c)continue;let l=Math.hypot(t-o.x,n-o.along);l>r||(!i||l<i.dist)&&(i={node:a,verb:o.verb,isReuse:c,dist:l})}return i}checkWhisper(e,t,n){let r=null;for(let i of vy){if(!Oy(e,i)||i===`shelter`&&!this.isShelterVisible(e))continue;let a=yy[i];if(e.whisperSeen[a.id])continue;let o=Math.hypot(t-a.x,n-a.along);o>=3.6||(!r||o<r.dist)&&(r={def:a,dist:o})}return r?(e.whisperSeen[r.def.id]=!0,{node:r.def.node,socket:r.def.id,text:r.def.whisper}):null}stepHold(e,t,n,r,i,a){let o=r?this.nearestVerb(e,t,n,2):null;if(!o){let e=this.cancelHold();return e?{kind:`cancelled`,node:e}:{kind:`none`}}let s=!1;if((this.holdNode!==o.node||this.holdIsReuse!==o.isReuse)&&(this.holdNode=o.node,this.holdIsReuse=o.isReuse,this.holdT=0,s=!0),this.holdT+=Math.max(0,i),this.holdT>=2.2){let t=o.node,n=o.isReuse;if(this.cancelHold(),!n)return e.craft||=wy(),e.craft[t]=!0,{kind:`learned`,node:t,playCue:!0};let r=!this.reuseCuePlayed.has(t);return this.reuseCuePlayed.add(t),{kind:`reused`,node:t,playCue:r}}return{kind:`holding`,node:o.node,isReuse:o.isReuse,progress:Math.min(1,this.holdT/by),started:s}}stepRest(e,t,n,r,i){let a=yy.rest;return Math.hypot(t-a.x,n-a.along)>2?(this.restT=0,this.restBirds=!1,{learned:!1,birdsSettling:!1,inside:!1}):e.craft?.rest?(this.restBirds=!0,{learned:!1,birdsSettling:!0,inside:!0}):Oy(e,`rest`)?(this.restT+=Math.max(0,r),this.restBirds=this.restT>=xy,this.restT>=4?(e.craft||=wy(),e.craft.rest=!0,this.restT=0,this.restBirds=!0,{learned:!0,birdsSettling:!0,inside:!0}):{learned:!1,birdsSettling:this.restBirds,inside:!0}):(this.restT=0,this.restBirds=!1,{learned:!1,birdsSettling:!1,inside:!0})}},jy=[`drySoil`,`wetBank`,`gravel`,`moss`,`grass`],My={base:`/life-formed-play/textures/terrain/terrain-basecolor.ktx2`,normal:`/life-formed-play/textures/terrain/terrain-normal.ktx2`,orm:`/life-formed-play/textures/terrain/terrain-orm.ktx2`},Ny=[2.5,2.2,2,2.6,3],Py=e=>new G(e),Fy={drySoil:[X.dg,X.soil,X.clay],wetBank:[X.wetsoil,X.wetrock],gravel:[X.gravel,X.sand],moss:[X.rockmoss,X.rockmoss],grass:[X[`grass-deep`],X[`grass-tip`]]},Iy=[1,1,1,.82,.49],Ly=.7,Ry=.8,zy=[.2,.5],By=[20,35],Vy=[35,39],Hy=`
attribute vec4 splatA;
attribute vec4 splatB;
#ifndef USE_COLOR
attribute vec3 color;
#endif
varying vec4 vLfSplatA;
varying vec4 vLfSplatB;
varying vec3 vLfWorld;
varying vec3 vLfNormalW;
varying vec3 vLfColor;
// TODO(PR3): Terrain writes per-vertex slope (degrees) and cut-bank (0..1). createTerrainMesh
// turns these on when the geometry has the attributes; until then both are derived.
#ifdef LF_SLOPE_ATTR
attribute float terrainSlope;
varying float vLfSlope;
#endif
#ifdef LF_CUTBANK_ATTR
attribute float cutBank;
varying float vLfCutBank;
#endif
#ifdef LF_CORE_ATTR
attribute float channelCore;
varying float vLfCore;
#endif
`,Uy=`
vLfSplatA = splatA;
vLfSplatB = splatB;
vLfColor = color;
vLfWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
vLfNormalW = normalize( mat3( modelMatrix ) * objectNormal );
#ifdef LF_SLOPE_ATTR
vLfSlope = terrainSlope;
#endif
#ifdef LF_CUTBANK_ATTR
vLfCutBank = cutBank;
#endif
#ifdef LF_CORE_ATTR
vLfCore = channelCore;
#endif
`,Wy=`
varying vec4 vLfSplatA;
varying vec4 vLfSplatB;
varying vec3 vLfWorld;
varying vec3 vLfNormalW;
varying vec3 vLfColor;
uniform vec3 uLfDryA; uniform vec3 uLfDryB; uniform vec3 uLfClay;
uniform vec3 uLfWetA; uniform vec3 uLfWetB;
uniform vec3 uLfGravA; uniform vec3 uLfGravB;
uniform vec3 uLfMoss;
uniform vec3 uLfGrassA; uniform vec3 uLfGrassB;
uniform float uLfGrassRoot; uniform vec2 uLfGrassRootBand;
uniform float uLfVertexTint;
uniform float uLfTile[5];
uniform float uLfGain[5];
uniform vec2 uLfSlopeFade;
uniform vec2 uLfTriplanar;
uniform float uTexMix; // 0 = procedural, 1 = KTX2 arrays
#ifdef LF_SLOPE_ATTR
varying float vLfSlope;
#endif
#ifdef LF_CUTBANK_ATTR
varying float vLfCutBank;
#endif
#ifdef LF_CORE_ATTR
varying float vLfCore;
uniform float uLfCoreDark;
#endif
// Detail amplitude (0 = layer mean) for the current fragment, set once in main.
float lfDetailG = 1.0;
#ifdef LF_TERRAIN_TEX
uniform highp sampler2DArray uLfBase;
uniform highp sampler2DArray uLfNormal;
uniform highp sampler2DArray uLfOrm;
#endif

float lfHash( vec2 p ) {
  vec3 p3 = fract( vec3( p.xyx ) * 0.1031 );
  p3 += dot( p3, p3.yzx + 33.33 );
  return fract( ( p3.x + p3.y ) * p3.z );
}
float lfNoise( vec2 p ) {
  vec2 i = floor( p );
  vec2 f = fract( p );
  vec2 u = f * f * ( 3.0 - 2.0 * f );
  float a = lfHash( i );
  float b = lfHash( i + vec2( 1.0, 0.0 ) );
  float c = lfHash( i + vec2( 0.0, 1.0 ) );
  float d = lfHash( i + vec2( 1.0, 1.0 ) );
  return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y );
}
// Layer detail noise, faded toward its mean (0.5) by the slope fade.
float lfD( vec2 p ) {
  return mix( 0.5, lfNoise( p ), lfDetailG );
}
// Two octaves, the second rotated ~37° so the value-noise lattice never lines up into cells.
float lfSoft( vec2 p ) {
  vec2 q = mat2( 0.8, -0.6, 0.6, 0.8 ) * p * 2.3 + 5.1;
  return mix( 0.5, 0.64 * lfNoise( p ) + 0.36 * lfNoise( q ), lfDetailG );
}
// Clay strata on cut-banks: thin, uneven layers (not a sine stripe), wobbling with xz.
float lfStrata( vec3 p ) {
  float y = p.y * 5.5 + ( lfNoise( p.xz * 0.8 ) - 0.5 ) * 1.6;
  float layer = floor( y );
  float t = fract( y );
  float thick = 0.18 + 0.3 * lfHash( vec2( layer, 7.0 ) );
  float on = step( 0.45, lfHash( vec2( layer, 3.0 ) ) );
  return on * smoothstep( 0.0, 0.08, t ) * ( 1.0 - smoothstep( thick, thick + 0.08, t ) );
}
vec3 lfHue( vec3 c, float radians ) {
  // rotate chroma in YIQ
  const mat3 toYIQ = mat3( 0.299, 0.596, 0.211, 0.587, -0.274, -0.523, 0.114, -0.322, 0.312 );
  const mat3 toRGB = mat3( 1.0, 1.0, 1.0, 0.956, -0.272, -1.106, 0.621, -0.647, 1.703 );
  vec3 yiq = toYIQ * c;
  float s = sin( radians ), co = cos( radians );
  yiq.yz = vec2( yiq.y * co - yiq.z * s, yiq.y * s + yiq.z * co );
  return max( toRGB * yiq, vec3( 0.0 ) );
}
#ifdef LF_TERRAIN_TEX
// Layer 0 (drySoil): ~4 m domain warp (0.25 uv) breaks the 2.5 m tile repeat.
float lfVN( vec2 x ) {
  vec2 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
  vec2 k = vec2( 127.1, 311.7 );
  float a = fract( sin( dot( i, k ) ) * 43758.5453 ), b = fract( sin( dot( i + vec2( 1, 0 ), k ) ) * 43758.5453 );
  float c = fract( sin( dot( i + vec2( 0, 1 ), k ) ) * 43758.5453 ), d = fract( sin( dot( i + vec2( 1, 1 ), k ) ) * 43758.5453 );
  return mix( mix( a, b, f.x ), mix( c, d, f.x ), f.y );
}
vec2 lfTopUV( vec3 p, float layer, float tile ) {
  vec2 uv = p.xz / tile;
  if ( layer < 0.5 ) {
    vec2 q = p.xz / 4.0;
    uv += 0.25 * ( vec2( lfVN( q ), lfVN( q + vec2( 37.2, 17.9 ) ) ) * 2.0 - 1.0 );
  }
  return uv;
}
// Triplanar sample of layer i; tri = 0 is top projection only.
vec4 lfTri( highp sampler2DArray s, float layer, vec3 p, vec3 bw, float tri, float tile ) {
  vec4 top = texture( s, vec3( lfTopUV( p, layer, tile ), layer ) );
  if ( tri < 0.01 ) return top;
  vec4 sx = texture( s, vec3( p.zy / tile, layer ) );
  vec4 sz = texture( s, vec3( p.xy / tile, layer ) );
  vec4 side = sx * bw.x + sz * bw.z + top * bw.y;
  return mix( top, side, tri );
}
vec3 lfTriNormal( float layer, vec3 p, vec3 bw, float tri, float tile ) {
  vec2 t = texture( uLfNormal, vec3( lfTopUV( p, layer, tile ), layer ) ).xy * 2.0 - 1.0;
  vec3 d = vec3( t.x, 0.0, t.y );
  if ( tri >= 0.01 ) {
    vec2 tx = texture( uLfNormal, vec3( p.zy / tile, layer ) ).xy * 2.0 - 1.0;
    vec2 tz = texture( uLfNormal, vec3( p.xy / tile, layer ) ).xy * 2.0 - 1.0;
    vec3 side = vec3( 0.0, tx.y, tx.x ) * bw.x + vec3( tz.x, tz.y, 0.0 ) * bw.z + d * bw.y;
    d = mix( d, side, tri );
  }
  return d;
}
void lfTexLayer( float w, float layer, float tile, float gain, vec3 p, vec3 bw, float tri, inout vec3 alb, inout float rough, inout float occ, inout vec3 dn ) {
  if ( w <= 0.02 ) { occ += w; rough += 0.9 * w; return; }
  vec4 b = lfTri( uLfBase, layer, p, bw, tri, tile );
  vec4 o = lfTri( uLfOrm, layer, p, bw, tri, tile );
  if ( layer < 0.5 ) {
    // High-pass: strip low-frequency tile-scale tone, keep the layer mean.
    vec2 huv = lfTopUV( p, layer, tile );
    vec3 lp = textureLod( uLfBase, vec3( huv, layer ), 4.0 ).rgb;
    vec3 mean = textureLod( uLfBase, vec3( 0.5, 0.5, layer ), 12.0 ).rgb;
    // Warmth back: 25% of the (warped) low-pass, plus a luminance-neutral 7 m macro-noise warm tint (not z-periodic).
    float wn = lfVN( p.xz / 7.0 + vec2( 11.3, 5.7 ) );
    b.rgb = max( b.rgb - 0.75 * ( lp - mean ), vec3( 0.0 ) ) * mix( vec3( 1.0 ), vec3( 1.05, 0.985, 0.95 ), 0.3 + 0.5 * wn );
  }
  // Slope fade: toward the layer mean (the 1×1 mip), so stretched texels never show.
  b = mix( textureLod( uLfBase, vec3( 0.5, 0.5, layer ), 12.0 ), b, lfDetailG );
  o = mix( textureLod( uLfOrm, vec3( 0.5, 0.5, layer ), 12.0 ), o, lfDetailG );
  alb += b.rgb * gain * w;
  rough += o.g * w;
  occ += o.r * w;
  dn += lfTriNormal( layer, p, bw, tri, tile ) * lfDetailG * w;
}
#endif
`,Gy=`
vec3 lfP = vLfWorld;
vec3 lfN = normalize( vLfNormalW );
float lfSum = max( 1e-4, dot( vLfSplatA, vec4( 1.0 ) ) + vLfSplatB.x );
float lfW0 = vLfSplatA.x / lfSum;
float lfW1 = vLfSplatA.y / lfSum;
float lfW2 = vLfSplatA.z / lfSum;
float lfW3 = vLfSplatA.w / lfSum;
float lfW4 = vLfSplatB.x / lfSum;
float lfWet = clamp( vLfSplatB.y, 0.0, 1.0 );
#ifdef LF_CUTBANK_ATTR
float lfClayW = clamp( vLfCutBank, 0.0, 1.0 );
#else
float lfClayW = clamp( vLfSplatB.w, 0.0, 1.0 );
#endif
float lfFw = length( fwidth( lfP ) );
float lfFine = 1.0 - smoothstep( 0.015, 0.09, lfFw );
#ifdef LF_SLOPE_ATTR
float lfSlope = vLfSlope;
#else
float lfSlope = degrees( acos( clamp( abs( lfN.y ), 0.0, 1.0 ) ) );
#endif
// Top projection fades its detail out from 20° to 35°; triplanar takes over from 35°
// and brings detail back (from 0 at 37° to full at 39°), so the hand-off is at zero.
float lfTriW = smoothstep( uLfTriplanar.x, uLfTriplanar.y, lfSlope );
lfDetailG = lfTriW > 0.5 ? smoothstep( 0.5, 1.0, lfTriW ) : 1.0 - smoothstep( uLfSlopeFade.x, uLfSlopeFade.y, lfSlope );
vec3 lfBw = pow( abs( lfN ), vec3( 4.0 ) );
lfBw /= max( 1e-4, dot( lfBw, vec3( 1.0 ) ) );
// Fallback detail UVs: top plane, or the dominant side plane once triplanar owns the slope.
vec2 lfUV = lfTriW > 0.5 ? ( lfBw.x > lfBw.z ? lfP.zy : lfP.xy ) : lfP.xz;
float lfSunLit = 0.5;
#if NUM_DIR_LIGHTS > 0
lfSunLit = clamp( dot( lfN, normalize( ( vec4( directionalLights[ 0 ].direction, 0.0 ) * viewMatrix ).xyz ) ), 0.0, 1.0 );
#endif
vec3 lfAlb = vec3( 0.0 );
float lfRough = 0.0;
float lfAOt = 1.0;
vec3 lfNW = lfN;
#ifdef LF_TERRAIN_TEX
vec3 lfDN = vec3( 0.0 );
float lfOcc = 0.0;
vec3 lfAlbT = vec3( 0.0 );
float lfRoughT = 0.0;
lfTexLayer( lfW0, 0.0, uLfTile[ 0 ], uLfGain[ 0 ], lfP, lfBw, lfTriW, lfAlbT, lfRoughT, lfOcc, lfDN );
lfTexLayer( lfW1, 1.0, uLfTile[ 1 ], uLfGain[ 1 ], lfP, lfBw, lfTriW, lfAlbT, lfRoughT, lfOcc, lfDN );
lfTexLayer( lfW2, 2.0, uLfTile[ 2 ], uLfGain[ 2 ], lfP, lfBw, lfTriW, lfAlbT, lfRoughT, lfOcc, lfDN );
lfTexLayer( lfW3, 3.0, uLfTile[ 3 ], uLfGain[ 3 ], lfP, lfBw, lfTriW, lfAlbT, lfRoughT, lfOcc, lfDN );
lfTexLayer( lfW4, 4.0, uLfTile[ 4 ], uLfGain[ 4 ], lfP, lfBw, lfTriW, lfAlbT, lfRoughT, lfOcc, lfDN );
float lfAOtT = mix( 1.0, lfOcc, 0.8 );
vec3 lfNWT = normalize( lfN + lfDN * 0.7 );
// clay banding on cut-bank soil stays procedural (texture-independent)
lfAlbT = mix( lfAlbT, lfAlbT * ( uLfClay / max( uLfDryA, vec3( 1e-3 ) ) ), lfClayW * lfStrata( lfP ) * lfW0 * 0.25 );
#endif
// Procedural fallback: always on before the textures land, skipped once the fade is done.
if ( uTexMix < 0.999 ) {
  if ( lfW0 > 0.02 ) {
    // Soft, low-contrast patches on the tread: two rotated octaves, wide smoothstep, and
    // half the DG ↔ Soil Wet range (patches sit at ±25% around the mid tone).
    float n1 = lfSoft( lfUV * 0.9 );
    float n2 = lfD( lfUV * 9.0 + 3.7 );
    vec3 c = mix( uLfDryA, uLfDryB, 0.25 + 0.5 * smoothstep( 0.15, 0.85, n1 ) );
    c *= 1.0 + ( n2 - 0.5 ) * 0.08 * lfFine;
    c = mix( c, uLfClay, lfClayW * lfStrata( lfP ) * 0.25 );
    lfAlb += c * uLfGain[ 0 ] * lfW0; lfRough += 0.92 * lfW0;
  }
  if ( lfW1 > 0.02 ) {
    vec3 c = mix( uLfWetA, uLfWetB, lfSoft( lfUV * 0.9 + 11.0 ) );
    c *= 1.0 + ( lfD( lfUV * 6.0 ) - 0.5 ) * 0.10 * lfFine;
    lfAlb += c * uLfGain[ 1 ] * lfW1; lfRough += 0.72 * lfW1;
  }
  if ( lfW2 > 0.02 ) {
    // Gravel ↔ sand patch mix held near the textured layer's mean (Visual Polish, PR3 gate):
    // the full 0..1 swing on a ~2.9 m octave set each station's gravel mean by where the noise
    // happened to sit (t = 0.11 at C5, 0.46 at C2 -> -11.7 % / +10.3 %). Keep the patches,
    // compress them to ±15 % around t = 0.275.
    vec3 c = mix( uLfGravA, uLfGravB, 0.275 + 0.15 * ( smoothstep( 0.3, 0.8, lfSoft( lfUV * 0.35 + 5.0 ) ) - 0.3 ) );
    float peb = lfD( lfUV * 14.0 );
    float gap = lfD( lfUV * 14.0 + 7.3 );
    c *= 1.0 + ( ( smoothstep( 0.55, 0.75, peb ) - 0.4 ) * 0.22 - smoothstep( 0.72, 0.9, gap ) * 0.12 ) * lfFine * lfDetailG;
    lfAlb += c * uLfGain[ 2 ] * lfW2; lfRough += 0.85 * lfW2;
  }
  if ( lfW3 > 0.02 ) {
    vec3 c = uLfMoss * ( 0.85 + 0.3 * lfD( lfUV * 3.0 + 1.9 ) );
    lfAlb += c * uLfGain[ 3 ] * lfW3; lfRough += 0.9 * lfW3;
  }
  if ( lfW4 > 0.02 ) {
    float streak = lfD( vec2( lfUV.x * 5.0 + lfUV.y * 1.3, lfUV.y * 1.6 - lfUV.x * 0.4 ) );
    float tip = smoothstep( 0.55, 0.9, streak ) * ( 0.25 + 0.6 * lfSunLit );
    vec3 c = mix( uLfGrassA, uLfGrassB, tip * 0.35 );
    c *= 1.0 + ( lfD( lfUV * 11.0 + 2.1 ) - 0.5 ) * 0.1 * lfFine;
    // root / inner-clump zone: the gaps between streaks go dark; tips (streak > 0.55) untouched
    c *= 1.0 - uLfGrassRoot * ( 1.0 - smoothstep( uLfGrassRootBand.x, uLfGrassRootBand.y, streak ) );
    lfAlb += c * uLfGain[ 4 ] * lfW4; lfRough += 0.9 * lfW4;
  }
  lfAlb = mix( lfAlb, vLfColor * mix( uLfGain[ 4 ], uLfGain[ 0 ], clamp( lfW0 + lfW2, 0.0, 1.0 ) ), uLfVertexTint );
}
#ifdef LF_TERRAIN_TEX
// Soft hand-off (uTexMix 0 -> 1 over TEX_FADE_S): same lighting, only the surface inputs blend.
lfAlb = mix( lfAlb, lfAlbT, uTexMix );
lfRough = mix( lfRough, lfRoughT, uTexMix );
lfAOt = mix( 1.0, lfAOtT, uTexMix );
lfNW = normalize( mix( lfN, lfNWT, uTexMix ) );
#endif
// macro variation: ~9 m and ~2.2 m octaves, value +-8%, hue +-3 deg
float lfM1 = lfNoise( lfP.xz / 9.0 + 41.0 );
float lfM2 = lfD( lfUV / 2.2 + 17.0 ); // 2.2 m octave follows the detail fade (no wall streaks)
lfAlb *= 1.0 + ( lfM1 - 0.5 ) * 0.11 + ( lfM2 - 0.5 ) * 0.055;
lfAlb = lfHue( lfAlb, ( lfM1 - 0.5 ) * 0.105 );
// wetness: -30% albedo, roughness toward 0.55
lfAlb *= mix( 1.0, 0.7, lfWet );
lfRough = mix( lfRough, 0.55, lfWet );
#ifdef LF_CORE_ATTR
lfAlb *= 1.0 - uLfCoreDark * clamp( vLfCore, 0.0, 1.0 ); // channel-core bed (depth 0.5 -> 0.7 m)
#endif
diffuseColor.rgb = lfAlb;
float lfAO = clamp( vLfSplatB.z, 0.0, 1.0 ) * lfAOt;
`;function Ky(e={}){let t=new ko({color:16777215,roughness:.9,metalness:0});t.name=`lf-terrain`;let n={uLfDryA:{value:Py(Fy.drySoil[0])},uLfDryB:{value:Py(Fy.drySoil[1])},uLfClay:{value:Py(Fy.drySoil[2])},uLfWetA:{value:Py(Fy.wetBank[0])},uLfWetB:{value:Py(Fy.wetBank[1])},uLfGravA:{value:Py(Fy.gravel[0])},uLfGravB:{value:Py(Fy.gravel[1])},uLfMoss:{value:Py(Fy.moss[0])},uLfGrassA:{value:Py(Fy.grass[0])},uLfGrassB:{value:Py(Fy.grass[1])},uLfGrassRoot:{value:Ry},uLfGrassRootBand:{value:new B(...zy)},uLfCoreDark:{value:Ly},uLfVertexTint:{value:.15},uLfTile:{value:[...Ny]},uLfGain:{value:[...Iy]},uLfSlopeFade:{value:new B(...By)},uLfTriplanar:{value:new B(...Vy)},uLfBase:{value:null},uLfNormal:{value:null},uLfOrm:{value:null},uTexMix:{value:0}};if(t.userData.terrainUniforms=n,t.userData.texFade={start:-1,frozen:null,reduced:!1},t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Hy}`).replace(`#include <fog_vertex>`,`#include <fog_vertex>\n${Uy}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Wy}`).replace(`#include <map_fragment>`,Gy).replace(`#include <color_fragment>`,``).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = lfRough;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize( ( viewMatrix * vec4( lfNW, 0.0 ) ).xyz );`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= lfAO;
reflectedLight.indirectSpecular *= lfAO;`)},t.customProgramCacheKey=()=>[`lf-terrain`,...Object.keys(t.defines??{}).sort()].join(`|`),e.textures!==!1){let e=ob();t.userData.texFrames=e,t.addEventListener(`dispose`,()=>e.stop())}return e.textures===`deferred`?t.userData.deferredTextures=!0:e.textures!==!1&&lb(t),t}function qy(e,t){return e.userData.deferredTextures?(e.userData.deferredTextures=!1,lb(e,t)):null}function Jy(e){let t=e;return(t.isCompressedArrayTexture||t.isDataArrayTexture)&&(t.image?.depth??0)>=jy.length}var Yy=.5;function Xy(e,t=!1){if(e<0)return 0;if(t)return 1;let n=Math.min(1,e/Yy);return n*n*(3-2*n)}function Zy(e){let t=new URLSearchParams(e);if(!t.has(`qa`)||!t.has(`texmix`))return null;let n=t.get(`texmix`);if(n===null||n.trim()===``)return null;let r=Number(n);return Number.isFinite(r)?Math.min(1,Math.max(0,r)):null}function Qy(e){return e.userData.texFade}function $y(e,t){let n=Qy(e);n&&(t.frozen!==void 0&&(n.frozen=t.frozen),t.reduced!==void 0&&(n.reduced=t.reduced),tb(e,eb()))}var eb=()=>(typeof performance<`u`?performance.now():Date.now())/1e3;function tb(e,t){let n=Qy(e),r=e.userData.terrainUniforms;if(!n||!r)return 0;let i=e.defines?.LF_TERRAIN_TEX!==void 0,a=i&&n.start>=0?Xy(t-n.start,n.reduced):0;return n.frozen!==null&&i&&(a=n.frozen),r.uTexMix.value=a,a}function nb(e){if(!e.length)return NaN;let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2}function rb(e,t){return t.length<1?!1:e.length<5?nb(t)>250:nb(t)>3*nb(e)}function ib(e){let t=e.userData.terrainUniforms;if(e.defines&&`LF_TERRAIN_TEX`in e.defines){let{LF_TERRAIN_TEX:t,...n}=e.defines;e.defines=n,e.needsUpdate=!0}let n=Qy(e);n&&(n.start=-1),t&&(t.uTexMix.value=0)}var ab=class{cap;t;dt;n=0;head=0;constructor(e=512){this.cap=e,this.t=new Float64Array(e),this.dt=new Float32Array(e)}get size(){return this.n}push(e,t){this.t[this.head]=e,this.dt[this.head]=t,this.head=(this.head+1)%this.cap,this.n<this.cap&&this.n++}slot(e){return(this.head-this.n+e+this.cap)%this.cap}since(e){let t=[];for(let n=0;n<this.n;n++){let r=this.slot(n);this.t[r]>=e&&t.push(this.dt[r])}return t}last(e,t=0){if(!this.n)return[];let n=this.t[this.slot(this.n-1)]-e*1e3,r=this.n;for(;r>0&&(this.t[this.slot(r-1)]>=n||this.n-r<t);)r--;let i=[];for(;r<this.n;r++)i.push(this.dt[this.slot(r)]);return i}};function ob(){let e=new ab,t=typeof requestAnimationFrame==`function`,n=-1,r=i=>{t&&(n>=0&&e.push(i,i-n),n=i,requestAnimationFrame(r))};return t&&requestAnimationFrame(r),{ring:e,stop(){t=!1}}}function sb(e){return new Promise(t=>setTimeout(t,e*1e3))}async function cb(e,t){let n=new ko({color:e.color,roughness:e.roughness,metalness:e.metalness});n.name=e.name,n.defines={...e.defines??{},LF_TERRAIN_TEX:``},n.onBeforeCompile=e.onBeforeCompile,n.customProgramCacheKey=()=>[`lf-terrain`,...Object.keys(n.defines??{}).sort()].join(`|`);let r=new q(t.geometry,n);r.receiveShadow=!0;try{let e=t.renderer;typeof e.compileAsync==`function`?await e.compileAsync(r,t.camera,t.scene):e.compile(r,t.camera,t.scene)}catch(e){Yf(`terrain-precompile`,e)}return n}async function lb(e,t){let n=e.userData.texFrames??ob(),r=!1;try{let[i,a,o]=await Promise.all([Xf(My.base,`srgb`),Xf(My.normal,`linear`),Xf(My.orm,`linear`)]);if(!i||!a||!o)return!1;for(let[e,t]of[[i,My.base],[a,My.normal],[o,My.orm]]){if(!Jy(e))return Yf(t,Error(`expected a 5-layer texture array`)),!1;e.wrapS=e.wrapT=f,e.anisotropy=4,e.needsUpdate=!0}let s=e.userData.terrainUniforms;s.uLfBase.value=i,s.uLfNormal.value=a,s.uLfOrm.value=o,s.uTexMix.value=0;let c=n.ring.last(2,5),l=t?await cb(e,t):null;e.defines={...e.defines??{},LF_TERRAIN_TEX:``},e.needsUpdate=!0;let u=Qy(e);if(u&&(u.start=eb()),tb(e,eb()),l&&setTimeout(()=>l.dispose(),1500),typeof requestAnimationFrame==`function`){r=!0;let t=performance.now()+1e3,i=r=>{let a=n.ring.since(t);if(a.length<5&&r>0&&(a.length===0||r>16))return void sb(1).then(()=>i(r-1));n.stop();let o=u?.frozen==null&&rb(c,a);if(e.userData.texGuard={pre:nb(c),post:nb(a),preN:c.length,postN:a.length,tripped:o},!o){console.debug(`[terrain] KTX2 frame-time guard kept textures: median ${nb(a).toFixed(1)} ms (${a.length} frames) vs ${nb(c).toFixed(1)} ms (${c.length}) before`);return}ib(e),console.warn(`[terrain] KTX2 frame-time guard: median ${nb(a).toFixed(1)} ms (${a.length} frames) vs ${nb(c).toFixed(1)} ms (${c.length}) before; textures off`)};sb(3).then(()=>i(20))}return!0}finally{r||n.stop()}}var ub={tread:[1,0,0,0,0],shoulder:[.25,0,0,0,.75],bank:[.3,.1,0,0,.6],cutBank:[.85,0,0,.15,0],wetMargin:[0,.85,.05,.1,0],bar:[0,.2,.8,0,0],riffle:[0,.4,.6,0,0],run:[0,.5,.5,0,0],pool:[0,.6,.4,0,0],farBank:[.3,.1,0,0,.6],wall:[.35,0,.15,.02,.48]},db=[.3,.3,0,0,.4];function fb(e){let t=Math.max(0,-e.rel);return t>.35?`pool`:t>.12?`run`:t>0?`riffle`:e.rel<.08&&e.dThalweg!==null?e.slopeDeg<8&&e.rel<.06?`bar`:`wetMargin`:e.trailDist<1.3?`tread`:e.slopeDeg>55?`cutBank`:e.dThalweg!==null&&e.dThalweg<0?Math.abs(e.dThalweg)>4?`wall`:`farBank`:e.dThalweg===null&&e.trailDist>7?`wall`:e.trailDist<2.1?`shoulder`:`bank`}var pb=Py(7049064),mb=Py(X.soil),hb=Py(X.wetrock),gb=Py(X.dryrock),_b=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function vb(e,t={}){let n=t.ws??(()=>-.38),r=e.getAttribute(`position`),i=e.getAttribute(`color`),a=e.getAttribute(`normal`),o=r.count,s=e.getAttribute(`splatA`),c=e.getAttribute(`splatB`);(!s||s.count!==o)&&(s=new K(new Float32Array(o*4),4),e.setAttribute(`splatA`,s)),(!c||c.count!==o)&&(c=new K(new Float32Array(o*4),4),e.setAttribute(`splatB`,c));let l=e.parameters,u=l?.widthSegments?l.widthSegments+1:o,d=Math.max(1,Math.round(o/u)),f=s.array,p=c.array,m=new Uint8Array(o),h=new G,g=new G;if(i)for(let e=0;e<o;e++){let t=r.getX(e),n=r.getZ(e);h.copy(pb),Math.abs(t+Mh(n).lat)<1.3&&n>0&&n<100&&h.lerp(mb,.75),g.copy(h).lerp(hb,.65),Math.abs(t)>8&&(h.lerp(gb,.45),g.lerp(gb,.45));let a=i.getX(e),o=i.getY(e),s=i.getZ(e),c=(a-h.r)**2+(o-h.g)**2+(s-h.b)**2,l=(a-g.r)**2+(o-g.g)**2+(s-g.b)**2;m[e]=+(l<c)}let _=new Float32Array(d).fill(NaN);for(let e=0;e<d;e++){let t=0,n=0;for(let i=0;i<u;i++){let a=e*u+i;a<o&&m[a]&&(t+=r.getX(a),n++)}n&&(_[e]=t/n)}for(let e=0;e<o;e++){let t=r.getX(e),i=r.getY(e),s=r.getZ(e),c=Math.floor(e/u),l=a?Math.min(1,Math.abs(a.getY(e))):1,m=Math.acos(l)*180/Math.PI,h=-Mh(s).lat,g=Math.abs(t-h),v=i-n(s),y=_[Math.min(d-1,c)],b=!Number.isNaN(y)&&Math.abs(t-y)<4.5,x=b?(t-y)*(Math.sign(h-y)||-1):null,S=fb({rel:v,trailDist:g,slopeDeg:m,dThalweg:v<.08&&!b&&i>-.6?null:x}),C=ub[S];if(S===`bank`||S===`farBank`){let e=_b(.08,.45,v);C=db.map((t,n)=>t+(ub.bank[n]-t)*e)}let w=C[0]+C[1]+C[2]+C[3]+C[4]||1,T=v<=0?1:(b||i<-.6?1:0)*(1-_b(0,.45,v)),E=_b(35,60,m),D=S===`cutBank`?E:0,O=1;if(u<o){let t=e%u,n=0,a=0;t>0&&(n+=r.getY(e-1),a++),t<u-1&&(n+=r.getY(e+1),a++),c>0&&(n+=r.getY(e-u),a++),c<d-1&&(n+=r.getY(e+u),a++),a&&(O=1-Math.min(.45,Math.max(0,(n/a-i)*1.2)))}S===`wetMargin`&&(O*=.88),f[e*4]=C[0]/w,f[e*4+1]=C[1]/w,f[e*4+2]=C[2]/w,f[e*4+3]=C[3]/w,p[e*4]=C[4]/w,p[e*4+1]=T,p[e*4+2]=O,p[e*4+3]=D}s.needsUpdate=!0,c.needsUpdate=!0}function yb(e,t={}){let n=Ky(t);e.hasAttribute(`terrainSlope`)&&(n.defines={...n.defines??{},LF_SLOPE_ATTR:``}),e.hasAttribute(`cutBank`)&&(n.defines={...n.defines??{},LF_CUTBANK_ATTR:``}),e.hasAttribute(`channelCore`)&&(n.defines={...n.defines??{},LF_CORE_ATTR:``});let r=new q(e,n);if(r.onBeforeRender=()=>void tb(n,eb()),!e.hasAttribute(`splatA`)){vb(e);let t=()=>e.getAttribute(`color`)?.version??0,i=t();r.onBeforeRender=()=>{tb(n,eb());let r=t();r!==i&&(i=r,vb(e))}}return r}var bb={x0:-18,x1:37.2,z0:-4,z1:115.2},xb=[-4,101.2],Sb={bandDx:.25,bandDz:.4,outerDx:1.6,outerDz:.8},Cb={bandDx:.3,bandDz:.5,outerDx:1.6,outerDz:.8},wb=[45,46.5,47.6,47.8,52.2,52.4,54,55.5],Tb={drySoil:12824983,wetBank:7106151,gravel:11116172,moss:7770989,grass:7048808},Eb=[.3,.3,0,0,.4],Db=[.12,.03,0,.05,.8],Ob=[.55,0,.45,0,0],kb=[1,0,0,0,0],Ab=[.6,.4,0,0,0],jb={z:[36.4,39.6],x:[-4.8,-1.4]},Mb=8,Nb=.75,Pb=.5,Fb=.8,Ib=.75,Lb=.7,Rb=new V(14,5,2).normalize(),zb=3;function Bb(e,t){let n=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=n(r,i)+(n(r+1,i)-n(r,i))*s;return l+(n(r,i+1)+(n(r+1,i+1)-n(r,i+1))*s-l)*c}var Vb=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Hb(e){let t=-Rh(e),n=-Vh(e),r=e>=jb.z[0]&&e<=jb.z[1],i=-Mh(Math.min(102,Math.max(-2,e))).lat,a=Math.min(t,n),o=Math.max(t,n);return{L:Math.min(a-3.2,i-2.2,r?jb.x[0]:1/0),R:o+3.8,spine:t,step:e=>r&&e>=jb.x[0]&&e<=jb.x[1]||e>=t-3.2&&e<=t+2.6||e>=n-2.6&&e<=n+3.8?1:Math.abs(e-i)<=2.2?2:4}}function Ub(e){let t=[];for(let n=bb.z0;n<xb[0]-1e-6;n+=e.outerDz)t.push(+n.toFixed(4));let n=Math.round((xb[1]-xb[0])/e.bandDz);for(let r=0;r<=n;r++){let i=xb[0]+r*(xb[1]-xb[0])/n;wb.some(t=>Math.abs(t-i)<.45*e.bandDz)||t.push(+i.toFixed(4))}t.push(...wb);for(let n=xb[1]+e.outerDz;n<bb.z1+1e-6;n+=e.outerDz)t.push(+Math.min(bb.z1,n).toFixed(4));t[t.length-1]<bb.z1&&t.push(bb.z1),t.sort((e,t)=>e-t);let r=[];for(let t=bb.x0;t<bb.x1-.4;t+=e.outerDx)r.push(+t.toFixed(4));r.push(bb.x1);let i=[],a=[];for(let n of t){if(a.push(i.length),n<xb[0]-1e-6||n>xb[1]+1e-6){i.push(...r);continue}let{L:t,R:o,spine:s,step:c}=Hb(n),l=Math.ceil((t-s)/e.bandDx),u=Math.floor((o-s)/e.bandDx),d=s+l*e.bandDx,f=s+u*e.bandDx;for(let t of r)t<d-.5*e.outerDx&&i.push(t);for(let t=l;t<=u;t++){let n=s+t*e.bandDx;(t===l||t===u||(t%c(n)+4)%4==0||t%c(n)===0)&&i.push(n)}for(let t of r)t>f+.5*e.outerDx&&i.push(t)}a.push(i.length);let o=0;for(let e=0;e<t.length-1;e++)o+=a[e+1]-a[e]-1+(a[e+2]-a[e+1]-1);return{rows:Float64Array.from(t),rowStart:Int32Array.from(a),xs:Float32Array.from(i),tris:o}}function Wb(e){let t=new Uint32Array(e.tris*3),n=0;for(let r=0;r<e.rows.length-1;r++){let i=e.rowStart[r],a=e.rowStart[r+1]-i,o=e.rowStart[r+1],s=e.rowStart[r+2]-o,c=0,l=0;for(;c<a-1||l<s-1;)l>=s-1||c<a-1&&e.xs[i+c+1]<=e.xs[o+l+1]?(t[n++]=i+c,t[n++]=o+l,t[n++]=i+c+1,c++):(t[n++]=i+c,t[n++]=o+l,t[n++]=o+l+1,l++)}return t}function Gb(){if(typeof window>`u`)return!1;let e=typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches,t=typeof navigator<`u`&&/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);return e||t}function Kb(e,t=0){let n=Ub(e),r=n.xs.length,i=new Kr;return i.userData.layout=n,i.setAttribute(`position`,new K(new Float32Array(r*3),3)),i.setAttribute(`normal`,new K(new Float32Array(r*3),3)),i.setAttribute(`color`,new K(new Float32Array(r*3),3)),i.setAttribute(`splatA`,new K(new Float32Array(r*4),4)),i.setAttribute(`splatB`,new K(new Float32Array(r*4),4)),i.setAttribute(`terrainSlope`,new K(new Float32Array(r),1)),i.setAttribute(`cutBank`,new K(new Float32Array(r),1)),i.setAttribute(`channelCore`,new K(new Float32Array(r),1)),i.setIndex(new K(Wb(n),1)),Xb(i,t),i.computeBoundingBox(),i.computeBoundingSphere(),i}function qb(e,t,n){let r=e.userData.layout,i=e.getAttribute(`position`),a=e.getIndex();if(!a||r.rows.length<2||n<Math.fround(r.rows[0])||n>Math.fround(r.rows[r.rows.length-1]))return null;let o=0,s=r.rows.length-1;for(;s-o>1;){let e=o+s>>1;Math.fround(r.rows[e])<=n?o=e:s=e}let c=0;for(let e=0;e<o;e++)c+=r.rowStart[e+1]-r.rowStart[e]-1+(r.rowStart[e+2]-r.rowStart[e+1]-1);let l=r.rowStart[o+1]-r.rowStart[o]-1+(r.rowStart[o+2]-r.rowStart[o+1]-1),u=new V,d=new V,f=new V,p=new V(t,0,n),m=new pr(u,d,f);for(let e=c*3;e<(c+l)*3;e+=3){let n=[a.getX(e),a.getX(e+1),a.getX(e+2)],[r,o,s]=n;if(t<Math.min(i.getX(r),i.getX(o),i.getX(s))||t>Math.max(i.getX(r),i.getX(o),i.getX(s)))continue;u.set(i.getX(r),0,i.getZ(r)),d.set(i.getX(o),0,i.getZ(o)),f.set(i.getX(s),0,i.getZ(s));let c=m.getBarycoord(p,new V);if(c&&c.x>=-1e-8&&c.y>=-1e-8&&c.z>=-1e-8)return{indices:n,weights:c}}return null}var Jb={drySoil:.8,wetBank:1,gravel:1,moss:1,grass:.8},Yb=jy.map(e=>new G(Tb[e]).multiplyScalar(Jb[e]));function Xb(e,t){let n=e.userData.layout,r=e.getAttribute(`position`).array,i=e.getAttribute(`color`).array,a=e.getAttribute(`splatA`).array,o=e.getAttribute(`splatB`).array,s=e.getAttribute(`terrainSlope`).array,c=e.getAttribute(`cutBank`).array,l=e.getAttribute(`channelCore`),u=n.xs.length,d=Array(u),f=new Float32Array(u),p=new Uint8Array(u),m=new Float32Array(u),h=new Float32Array(u),g=new Float32Array(u),_=new Float32Array(u);for(let e=0;e<n.rows.length;e++){let i=Math.fround(n.rows[e]),a=Cg(i,t);for(let t=n.rowStart[e];t<n.rowStart[e+1];t++){let e=n.xs[t],o=Tg(a,e);r[t*3]=e,r[t*3+1]=o.y,r[t*3+2]=i;let s=o.ws-o.y;l&&(l.array[t]=Vb(.5,.7,Math.max(0,s)));let u=o.zone;s>0?u=s>.35?`pool`:s>.12?`run`:`riffle`:(u===`riffle`||u===`run`||u===`pool`)&&(u=`wetMargin`),d[t]=u,f[t]=-s,p[t]=+(Math.abs(e-o.thalwegX)<o.ch.W+3&&a.cw>.5),c[t]=o.cut,m[t]=o.undercut,h[t]=o.healed,g[t]=o.pad,_[t]=o.p2}}e.getAttribute(`position`).needsUpdate=!0,e.computeVertexNormals();let v=e.getAttribute(`normal`).array,y=new Float32Array(u).fill(1);for(let e=1;e<n.rows.length-1;e++)for(let t=n.rowStart[e]+1;t<n.rowStart[e+1]-1;t++){let e=r[t*3+1],n=(r[(t-1)*3+1]+r[(t+1)*3+1])/2;y[t]=1-Math.min(.45,Math.max(0,(n-e)*1.6))}let b=[0,0,0,0,0];for(let e=0;e<u;e++){let t=Math.min(1,Math.abs(v[e*3+1])),n=Math.acos(t)*180/Math.PI;s[e]=n;let l=d[e],u=ub[l],x=f[e];if(l===`bank`||l===`farBank`){let e=Vb(.08,.45,x);for(let t=0;t<5;t++)b[t]=Eb[t]+(ub.bank[t]-Eb[t])*e}else for(let e=0;e<5;e++)b[e]=u[e];let S=h[e];if(S>0)for(let e=0;e<5;e++)b[e]=b[e]+(Db[e]-b[e])*S;let C=g[e];if(C>0)for(let e=0;e<5;e++)b[e]=b[e]+(Ob[e]-b[e])*C;let w=_[e];if(w>0){let t=Vb(0,Pm,Nm-r[e*3+1]);for(let e=0;e<5;e++)b[e]=b[e]+(kb[e]+(Ab[e]-kb[e])*t-b[e])*w}let T=0;if(l===`bar`){T=(1-Vb(6,Mb,Math.abs(r[e*3+2]-50)))*(.55+.45*Bb(r[e*3]/1.6,r[e*3+2]/1.6));for(let e=0;e<5;e++)b[e]=b[e]+(ub.wetMargin[e]-b[e])*T}let E=b[0]+b[1]+b[2]+b[3]+b[4]||1;for(let e=0;e<5;e++)b[e]=b[e]/E;let D=0;if(p[e]&&C<=0&&w<=0&&x>-.05&&n>15&&(l===`cutBank`||l===`wall`||l===`farBank`||l===`bank`)){let t=v[e*3]*Rb.x+v[e*3+1]*Rb.y+v[e*3+2]*Rb.z;if(D=(1-Vb(Pb,Fb,x))*Vb(15,30,n)*(1-Vb(.2,.5,t)),D>0){for(let e=0;e<5;e++)b[e]=b[e]+(ub.wetMargin[e]-b[e])*D*.7;let e=b[0]+b[1]+b[2]+b[3]+b[4]||1;for(let t=0;t<5;t++)b[t]=b[t]/e}}let O=Math.max(x<=0?1:p[e]?1-Vb(0,Ib,x):0,.6*T,D),ee=y[e];if(l===`wetMargin`&&(ee*=.88),ee*=1-.35*D,ee*=1-Math.min(.4,m[e]*1.6),(l===`cutBank`||(l===`wall`||l===`farBank`||l===`bank`)&&n>15)&&(ee*=1-Nb*(1-Vb(.3,2.5,x))*Vb(15,35,n)*(1-w)),(l===`wall`||l===`farBank`||l===`bank`||l===`shoulder`)&&n>8){let t=v[e*3]*Rb.x+v[e*3+1]*Rb.y+v[e*3+2]*Rb.z,i=r[e*3+2],a=Vb(zb,4,Math.abs(r[e*3]+Mh(Math.min(102,Math.max(-2,i))).lat));ee*=1-Lb*(1-Vb(0,.2,t))*Vb(8,20,n)*a*b[4]}a[e*4]=b[0],a[e*4+1]=b[1],a[e*4+2]=b[2],a[e*4+3]=b[3],o[e*4]=b[4],o[e*4+1]=O*(1-S*.8),o[e*4+2]=ee,o[e*4+3]=l===`cutBank`?c[e]:0;let k=Iy[4]+(Iy[0]-Iy[4])*Math.min(1,b[0]+b[2]),te=0,ne=0,A=0;for(let e=0;e<5;e++){let t=b[e]*Iy[e]/k;te+=Yb[e].r*t,ne+=Yb[e].g*t,A+=Yb[e].b*t}i[e*3]=te,i[e*3+1]=ne,i[e*3+2]=A}l&&(l.needsUpdate=!0);for(let t of[`color`,`splatA`,`splatB`,`terrainSlope`,`cutBank`,`normal`])e.getAttribute(t).needsUpdate=!0}function Zb(e){return e.castShadow=!0,e.receiveShadow=!0,e}var Qb=`/life-formed-play/models/life-formed/soft-craft.glb`,$b={shelter:`CRAFT_SHELTER`,water:`CRAFT_EDDY`,stone:`CRAFT_STONE`,sprig:`CRAFT_SPRIG`,rest:`CRAFT_REST`};function ex(e,t){let n={value:1};e.vertexColors=!0,e.roughness=.9,e.metalness=0,t?(e.transparent=!0,e.blending=1,e.alphaHash=!1,e.depthWrite=!1,e.polygonOffset=!0,e.polygonOffsetFactor=-1,e.polygonOffsetUnits=-1):(e.alphaHash=!0,e.transparent=!1,e.depthWrite=!0);let r=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(t,i)=>{r.call(e,t,i),t.uniforms.uCraftAlpha=n,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uCraftAlpha;`).replace(`#include <alphamap_fragment>`,`diffuseColor.a *= uCraftAlpha;
#include <alphamap_fragment>`)},e.customProgramCacheKey=()=>`${i()}+lf-soft-craft-${t?`d2`:`d1`}`,e.needsUpdate=!0,n}function tx(e,t){return{obj:e,alpha:t,baseY:e.position.y,basePosition:e.position.clone(),baseQuaternion:e.quaternion.clone()}}function nx(e,t){if(e!==`stone`&&e!==`sprig`)return null;let n=$b[e],r=t.before.find(e=>e.obj.name===n+`_before`),i=t.after.find(e=>e.obj.name===n+`_after`);return r&&i?[r,i]:null}function rx(e){e.obj.position.copy(e.basePosition),e.obj.quaternion.copy(e.baseQuaternion)}function ix(e,t,n){return e<=t?0:e>=n?1:Op((e-t)/(n-t))}function ax(e,t){let[n,r,i]=t.indices;return e.getY(n)*t.weights.x+e.getY(r)*t.weights.y+e.getY(i)*t.weights.z}var ox=class{group=new Wn;buckets={shelter:{before:[],after:[],shared:[]},water:{before:[],after:[],shared:[]},stone:{before:[],after:[],shared:[]},sprig:{before:[],after:[],shared:[]},rest:{before:[],after:[],shared:[]}};anim=new Map;loaded=!1;terrain=null;root=null;placedDecals=[];terrainFaces=new Map;heights=new Map(vy.map(e=>[e,yy[e].y]));constructor(){this.group.name=`soft-craft-props`}mount(e,t){this.terrain=t??null,e.add(this.group),qd(Qb).then(e=>this.attachScene(e.scene)).catch(e=>{console.warn(`[soft-craft] ${Qb} failed; props not placed`,e)})}attachScene(e){let t=[];e.traverse(e=>{let n=e;if(!n.isMesh)return;n.castShadow=!1,n.receiveShadow=!1;let r=e.name||``,i=n.material,a=i?.name===`Mat_SoftCraft_Decal`||r.includes(`_decal_`);a&&(n.renderOrder=0);for(let e of vy){let o=$b[e];if(!r.startsWith(o))continue;let s=i.clone(),c=ex(s,a);n.material=s;let l;r.includes(`_before`)?(l=tx(n,c),this.buckets[e].before.push(l)):r.includes(`_after`)?(l=tx(n,c),this.buckets[e].after.push(l)):this.buckets[e].shared.push(n),a&&r.startsWith(o+`_`)&&t.push({mesh:n,id:e,entry:l});break}});for(let t of vy){let n=yy[t],r=e.getObjectByName($b[t]);r&&r.position.set(n.x,n.y,n.along)}this.group.add(e),this.group.updateMatrixWorld(!0);let n=e.matrixWorld.clone().invert();for(let{mesh:r,id:i,entry:a}of t){let t=yy[i],o=e.getObjectByName($b[i]),s=r.parent,c=!1;for(;s;)s===o&&(c=!0),s=s.parent;if(c)continue;let l=o?o.matrixWorld.clone():e.matrixWorld.clone().multiply(new W().makeTranslation(t.x,t.y,t.along)),u=n.clone().multiply(r.matrixWorld);(r.parent?r.parent.matrixWorld.clone().invert().multiply(l).multiply(u):l.multiply(u)).decompose(r.position,r.quaternion,r.scale),r.updateMatrixWorld(!0),a&&(a.baseY=r.position.y,a.basePosition.copy(r.position),a.baseQuaternion.copy(r.quaternion)),this.placedDecals.push({mesh:r,id:i,entry:a})}this.group.updateMatrixWorld(!0),this.root=e,this.loaded=!0,this.snapToTerrain()}snapToTerrain(){let e=this.terrain,t=this.root;if(!e||!t)return;let n=e.geometry,r=n.getAttribute(`position`);for(let e of this.placedDecals){if(e.vertices)continue;let{mesh:t,id:r}=e,i=this.decalBaseMatrix(e),a=t.geometry.getAttribute(`position`);t.geometry=t.geometry.clone();let o=new V;e.vertices=[];for(let s=0;s<a.count;s++)t.getVertexPosition(s,o).applyMatrix4(i),e.vertices.push({x:o.x,z:o.z,offset:o.y-yy[r].y,face:qb(n,o.x,o.z)})}for(let e of vy){let i=yy[e],a=this.terrainFaces.get(e);if(!a){let t=qb(n,i.x,i.along);if(!t)continue;a=t,this.terrainFaces.set(e,a)}let o=ax(r,a),s=o-this.heights.get(e);if(s===0)continue;let c=t.getObjectByName($b[e]);c&&(c.position.y=o);for(let t of this.placedDecals)t.id===e&&(t.mesh.position.y+=s,t.entry&&(t.entry.basePosition.y+=s,t.entry.baseY=t.entry.basePosition.y));this.heights.set(e,o)}this.group.updateMatrixWorld(!0);let i=new V;for(let e of this.placedDecals){if(!e.vertices)continue;let t=this.decalBaseMatrix(e).invert(),n=e.mesh.geometry.getAttribute(`position`),a=!1;for(let o=0;o<e.vertices.length;o++){let s=e.vertices[o];if(!s.face)continue;i.set(s.x,ax(r,s.face)+s.offset,s.z).applyMatrix4(t);let c=Math.fround(i.x),l=Math.fround(i.y),u=Math.fround(i.z);(n.getX(o)!==c||n.getY(o)!==l||n.getZ(o)!==u)&&(n.setXYZ(o,c,l,u),a=!0)}a&&(n.needsUpdate=!0,e.mesh.geometry.computeBoundingBox(),e.mesh.geometry.computeBoundingSphere())}}decalBaseMatrix(e){let t=e.mesh,n=e.entry?e.entry.basePosition:t.position,r=new W().compose(n,t.quaternion,t.scale);return t.parent&&r.premultiply(t.parent.matrixWorld),r}triggerUnlock(e,t){this.anim.set(e,{ms:0,reduced:t})}sync(e,t,n,r){if(this.loaded)for(let i of vy){let a=this.buckets[i],o=!!e.craft?.[i];if(i===`shelter`&&!t&&!o||i===`water`&&!o&&e.creekRouteT<1&&!e.creekOnNewRoute){for(let e of a.before)e.obj.visible=!1;for(let e of a.after)e.obj.visible=!1;for(let e of a.shared)e.visible=!1;continue}for(let e of a.shared)e.visible=!0;let s=this.anim.get(i);if(s){s.ms+=n*1e3;let e=s.reduced||r?Cy:Sy;if(s.ms>=e)this.anim.delete(i);else{this.applyTransition(i,a,s.ms,s.reduced||r);continue}}let c=nx(i,a);if(c)for(let e of c)rx(e);for(let e of a.before)e.obj.visible=!o,e.alpha.value=+!o,e.obj.position.y=e.baseY;for(let e of a.after)e.obj.visible=o,e.alpha.value=+!!o,e.obj.position.y=e.baseY}}applyTransition(e,t,n,r){if(r){let r=nx(e,t);if(r)for(let e of r)rx(e);let i=kp(n/Cy);for(let e of t.before)e.obj.visible=i<1,e.alpha.value=1-i,e.obj.position.y=e.baseY;for(let e of t.after)e.obj.visible=i>0,e.alpha.value=i,e.obj.position.y=e.baseY;return}let i=e===`shelter`?500:e===`water`?900:e===`rest`?800:1200,a=e===`shelter`||e===`water`?300:e===`rest`?400:0,o=ix(n,0,i),s=ix(n,a,Sy);for(let n of t.before)n.obj.visible=o<1,n.alpha.value=1-o,n.obj.position.y=e===`water`?n.baseY+.06*o:n.baseY;for(let e of t.after)e.obj.visible=s>0,e.alpha.value=s,e.obj.position.y=e.baseY;let c=nx(e,t);if(c){let[e,t]=c,r=ix(n,0,Sy);for(let n of c)n.obj.quaternion.slerpQuaternions(e.baseQuaternion,t.baseQuaternion,r),n.obj.position.lerpVectors(e.basePosition,t.basePosition,r)}}},sx={songbird:`/life-formed-play/models/life-formed/ambient/ambient_g1_songbird_r1.glb`,skimmer:`/life-formed-play/models/life-formed/ambient/ambient_g2_skimmer_r1.glb`},$={maxBirds:3,maxSkimmers:6,camCull:2.5,fadeS:.8,keeperPrefer:8,despawnFar:40,hop:{maxDist:.4,h:[.08,.12],antic:.1,arc:[.28,.34],land:.14,every:[12,30]},flight:{maxDist:3,rise:[.25,.4],lift:.2,glide:[.45,.7],settle:.22,every:[25,60],flapHz:8},flapDeg:4,flutterHz:2.5,breath:{amp:.006,hz:.45,rmHz:.3},skate:{min:.1,max:.35,rm:.08,noiseDeg:15,pause:[1,3],every:[2,5]}};function cx(e,t=!1){return t||e>=8?3:e>=5?2:+(e>=3)}function lx(e,t,n=!1){return e>.15?4:n||t>=10?2:3}var ux=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)};function dx(e,t){let n=ux(e);return{s:n,y:4*t*n*(1-n)}}var fx=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),px=(e,t,n,r)=>Math.hypot(e-r.x,t-r.y,n-r.z),mx=12139,hx=()=>(mx=mx*1664525+1013904223>>>0,mx/4294967296),gx=e=>e[0]+(e[1]-e[0])*hx(),_x=()=>({live:!1,alpha:0,want:!1,x:0,y:0,z:0,yaw:0,state:`perch`,t:0,from:{x:0,z:0},to:{x:0,z:0},h:0,dur:[],nextHop:0,nextFlight:0,phase:hx()*6.28,lift:0,flap:0}),vx=()=>({live:!1,alpha:0,want:!1,z:0,off:0,heading:0,speed:.2,pause:0,travel:0,nextPause:3,noiseT:0,yaw:0,y:0,x:0});function yx(e){let t=new ko({color:16777215,roughness:e,metalness:0,vertexColors:!0,transparent:!0});return t.color.set(16777215),t.name=`ambient-guest`,t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aWing;
attribute float aAlpha;
attribute float aFlap;
varying float vAlpha;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.y += aWing * abs(transformed.x) * tan(aFlap);
vAlpha = aAlpha;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vAlpha;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.a *= vAlpha;`)},t.customProgramCacheKey=()=>`ambient-guest-v1`,t}function bx(e){let t=e.geometry,n=new Kr,r=(e,r=e,i)=>{let a=t.getAttribute(e);if(!a)return null;let o=i??a.itemSize,s=new Float32Array(a.count*o);for(let e=0;e<a.count;e++)for(let t=0;t<o;t++)s[e*o+t]=a.getComponent(e,t);return n.setAttribute(r,new K(s,o)),a.count},i=r(`position`)??0;return r(`normal`),r(`color`,`color`,3),r(`color_1`,`aWing`,1)||n.setAttribute(`aWing`,new K(new Float32Array(i),1)),t.index&&n.setIndex(Array.from(t.index.array)),e.updateWorldMatrix(!0,!1),n.applyMatrix4(e.matrixWorld),n}var xx=new W,Sx=new Jt,Cx=new V,wx=new V,Tx=new V(0,1,0),Ex=class{group=new Wn;birds=Array.from({length:$.maxBirds},_x);skimmers=Array.from({length:$.maxSkimmers},vx);birdMesh=null;skimMesh=null;birdCount=0;time=0;reduced=!1;mutex=-1;world;constructor(e){this.world=e,this.group.name=`ambient-guests`}setMeshes(e,t){let n=(e,t,n,r)=>{let i=bx(e);i.setAttribute(`aAlpha`,new Qi(new Float32Array(t),1)),i.setAttribute(`aFlap`,new Qi(new Float32Array(t),1));let a=new oa(i,yx(n),t);a.name=r,a.castShadow=!1,a.receiveShadow=!1,a.frustumCulled=!1,a.visible=!1;for(let e=0;e<t;e++)a.setMatrixAt(e,xx.makeScale(0,0,0));return this.group.add(a),a};e&&(this.birdMesh=n(e,$.maxBirds,.85,`ambient-g1-songbirds`)),t&&(this.skimMesh=n(t,$.maxSkimmers,.92,`ambient-g2-skimmers`))}setReduced(e){this.reduced=e}setBirdCount(e){this.birdCount=Math.max(0,Math.min($.maxBirds,Math.floor(e)))}drawCalls(){return+!!this.birdMesh?.visible+ +!!this.skimMesh?.visible}info(){return{birds:this.birds.filter(e=>e.live&&e.alpha>0).length,skimmers:this.skimmers.filter(e=>e.live&&e.alpha>0).length,drawCalls:this.drawCalls(),reduced:this.reduced}}clear(e,t,n,r){return px(e,r,t,n)<$.camCull+.5?!1:this.world.keepOut.every(n=>Math.hypot(e-n.x,t-n.z)>=n.r)}findPerch(e,t){let n=e.keeperPos;for(let r=0;r<24;r++){let r=Math.min(this.world.zMax+4,Math.max(2,n.z+(hx()*2-1)*24)),i=hx()<.5?-1:1,a=this.world.trailX(r)+i*(7+hx()*3),o={x:a,z:r},s=fx(o,n);if(!(s<$.keeperPrefer||s>30)&&!(Math.abs(a-this.world.creekX(r,e.creekRouteT))<this.world.waterHalf+.6)&&this.clear(a,r,e.camPos,this.world.groundAt(a,r))&&!this.birds.some(e=>e!==t&&e.live&&fx(e,o)<3))return o}return null}findWater(e,t){let n=e.keeperPos,r=this.world;for(let i=0;i<24;i++){let i=n.z+(hx()*2-1)*26;if(i<r.zMin+1||i>r.zMax-1)continue;let a=(hx()*2-1)*r.waterHalf*.7,o=r.creekX(i,e.creekRouteT)+a,s=fx({x:o,z:i},n);if(!(s<4||s>30)&&this.clear(o,i,e.camPos,e.waterHeightAt({x:o,z:i}))&&!this.skimmers.some(e=>e!==t&&e.live&&Math.abs(e.z-i)<1.2))return{z:i,off:a}}return null}update(e,t){e=Math.min(e,.1),this.time+=e,this.reduced=t.reducedMotion;let n=e/$.fadeS;this.birdMesh&&this.updateBirds(e,n,t),this.skimMesh&&this.updateSkimmers(e,n,t)}faceAway(e,t,n){let r=Math.atan2(-(t.x-e.x),-(t.z-e.z)),i=fx(e,t)<12,a=Math.atan2(Math.sin(e.yaw-r),Math.cos(e.yaw-r));if(i&&Math.abs(a)<50*Math.PI/180){let t=r+Math.PI;a=Math.atan2(Math.sin(t-e.yaw),Math.cos(t-e.yaw)),e.yaw+=a*Math.min(1,n*(this.reduced?20:1.5))}}updateBirds(e,t,n){let r=n.keeperPos,i=n.reducedMotion;this.birds.forEach((i,a)=>{let o=a<this.birdCount;if(!i.live&&o){let e=this.findPerch(n,i);e&&(Object.assign(i,{live:!0,alpha:0,x:e.x,z:e.z,state:`perch`,t:0}),i.y=this.world.groundAt(e.x,e.z),i.yaw=Math.atan2(e.x-r.x,e.z-r.z)+Math.PI,i.nextHop=gx($.hop.every),i.nextFlight=gx($.flight.every))}if(i.live){if(i.want=o&&fx(i,r)<=$.despawnFar,i.alpha=Math.min(1,Math.max(0,i.alpha+(i.want?t:-t))),!i.want&&i.alpha<=0&&i.state===`perch`){i.live=!1,this.mutex===a&&(this.mutex=-1);return}this.stepBird(i,a,e,n)}}),this.writeBirds(n,i)}stepBird(e,t,n,r){let i=r.reducedMotion,a=r.keeperPos;if(e.lift=0,e.flap=0,e.state===`perch`){if(this.faceAway(e,a,n),i||!e.want||e.alpha<1||(e.nextHop-=n,e.nextFlight-=n,this.mutex!==-1))return;if(e.nextFlight<=0){e.nextFlight=gx($.flight.every);let n=this.flightTarget(e,r);n&&this.begin(e,t,`flight`,n,gx($.flight.rise),[$.flight.lift,gx($.flight.glide),$.flight.settle])}else if(e.nextHop<=0){e.nextHop=gx($.hop.every);let n=e.yaw+(hx()*2-1)*.5,i=.2+hx()*($.hop.maxDist-.2),o={x:e.x-Math.sin(n)*i,z:e.z-Math.cos(n)*i};this.clear(o.x,o.z,r.camPos,this.world.groundAt(o.x,o.z))&&fx(o,a)>=fx(e,a)-.05&&this.begin(e,t,`hop`,o,gx($.hop.h),[$.hop.antic,gx($.hop.arc),$.hop.land])}return}if(i){e.x=e.to.x,e.z=e.to.z,e.y=this.world.groundAt(e.x,e.z),e.state=`perch`,this.mutex=-1;return}e.t+=n;let[o,s,c]=e.dur,l=(e,t)=>this.world.groundAt(e,t);if(e.state===`hop`){if(e.t<o)e.y=l(e.from.x,e.from.z)-.008*ux(e.t/o);else if(e.t<o+s){let{s:t,y:n}=dx((e.t-o)/s,e.h);e.x=e.from.x+(e.to.x-e.from.x)*t,e.z=e.from.z+(e.to.z-e.from.z)*t,e.y=l(e.x,e.z)-.008*(1-t)+n}else e.t<o+s+c?(e.x=e.to.x,e.z=e.to.z,e.y=l(e.x,e.z)):this.end(e);return}let u=$.flapDeg*Math.PI/180,d=t=>l(e.from.x+(e.to.x-e.from.x)*t,e.from.z+(e.to.z-e.from.z)*t);if(e.t<o)e.lift=e.h*ux(e.t/o),e.y=d(0)+e.lift,e.flap=u*Math.sin(this.time*Math.PI*2*$.flight.flapHz);else if(e.t<o+s){let t=ux((e.t-o)/s);e.x=e.from.x+(e.to.x-e.from.x)*t,e.z=e.from.z+(e.to.z-e.from.z)*t,e.y=d(t)+e.h}else e.t<o+s+c?(e.x=e.to.x,e.z=e.to.z,e.y=d(1)+e.h*(1-ux((e.t-o-s)/c)),e.flap=u*Math.sin(this.time*Math.PI*2*$.flight.flapHz)*(1-(e.t-o-s)/c)):this.end(e)}flightTarget(e,t){let n=t.keeperPos;for(let r=0;r<6;r++){let r=hx()*Math.PI*2,i=1.2+hx()*($.flight.maxDist-1.2),a={x:e.x+Math.sin(r)*i,z:e.z+Math.cos(r)*i},o=Math.abs(a.x-this.world.creekX(a.z,t.creekRouteT))>=this.world.waterHalf+.6;for(let r=0;o&&r<=6;r++){let i=r/6,s=e.x+(a.x-e.x)*i,c=e.z+(a.z-e.z)*i;fx({x:s,z:c},n)<$.keeperPrefer?o=!1:this.clear(s,c,t.camPos,this.world.groundAt(s,c)+.3)||(o=!1)}if(o&&!this.birds.some(t=>t!==e&&t.live&&fx(t,a)<3))return a}return null}begin(e,t,n,r,i,a){this.mutex=t,e.state=n,e.t=0,e.from={x:e.x,z:e.z},e.to=r,e.h=i,e.dur=a}end(e){e.state=`perch`,e.y=this.world.groundAt(e.x,e.z),this.mutex=-1}writeBirds(e,t){let n=this.birdMesh,r=n.geometry.getAttribute(`aAlpha`),i=n.geometry.getAttribute(`aFlap`),a=!1,o=$.flapDeg*Math.PI/180;this.birds.forEach((s,c)=>{if(!(s.live&&s.alpha>0&&px(s.x,s.y,s.z,e.camPos)>=$.camCull)){n.setMatrixAt(c,xx.makeScale(0,0,0)),r.setX(c,0);return}a=!0;let l=t?0:$.breath.amp*Math.sin(this.time*Math.PI*2*$.breath.hz+s.phase),u=!t&&s.state===`perch`?o*.5*Math.sin(this.time*Math.PI*2*$.flutterHz+s.phase):0;wx.set(s.x,s.y+(s.state===`perch`?l:0),s.z),Sx.setFromAxisAngle(Tx,s.yaw),Cx.set(1,1,1),n.setMatrixAt(c,xx.compose(wx,Sx,Cx)),r.setX(c,s.alpha),i.setX(c,t?0:Math.max(-o,Math.min(o,s.flap||u)))}),n.visible=a,n.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0,i.needsUpdate=!0}updateSkimmers(e,t,n){let r=this.world,i=n.keeperPos,a=Math.min($.maxSkimmers,lx(n.pondT,n.chapter,n.paradise)),o=this.skimMesh,s=o.geometry.getAttribute(`aAlpha`),c=!1;this.skimmers.forEach((l,u)=>{let d=u<a;if(!l.live&&d){let e=this.findWater(n,l);e&&(Object.assign(l,{live:!0,alpha:0,z:e.z,off:e.off,heading:hx()*Math.PI*2,pause:0,travel:0}),l.speed=$.skate.min+hx()*($.skate.max-$.skate.min),l.nextPause=gx($.skate.every))}if(l.live){let e=r.creekX(l.z,n.creekRouteT)+l.off;l.want=d&&fx({x:e,z:l.z},i)<=$.despawnFar&&r.keepOut.every(t=>Math.hypot(e-t.x,l.z-t.z)>=t.r),l.alpha=Math.min(1,Math.max(0,l.alpha+(l.want?t:-t))),!l.want&&l.alpha<=0&&(l.live=!1)}if(!l.live){o.setMatrixAt(u,xx.makeScale(0,0,0)),s.setX(u,0);return}let f=n.reducedMotion?0:l.speed;if(l.pause>0)l.pause-=e;else if(f>0){l.noiseT-=e,l.noiseT<=0&&(l.noiseT=2,l.heading+=(hx()*2-1)*$.skate.noiseDeg*Math.PI/180);let t=r.waterHalf*.75;Math.abs(l.off)>t&&(l.heading=Math.atan2(-Math.sign(l.off)*.5,Math.cos(l.heading))),(l.z<r.zMin+1||l.z>r.zMax-1)&&(l.heading=Math.atan2(Math.sin(l.heading),l.z<r.zMin+1?1:-1));let i=f*e,a=l.z+Math.cos(l.heading)*i,o=Math.max(-r.waterHalf*.85,Math.min(r.waterHalf*.85,l.off+Math.sin(l.heading)*i)),s=r.creekX(a,n.creekRouteT)+o;r.keepOut.every(e=>Math.hypot(s-e.x,a-e.z)>=e.r)?(l.z=a,l.off=o,l.travel+=i):l.heading+=Math.PI*.5,l.travel>=l.nextPause&&(l.travel=0,l.nextPause=gx($.skate.every),l.pause=gx($.skate.pause))}if(l.x=r.creekX(l.z,n.creekRouteT)+l.off,l.y=n.waterHeightAt({x:l.x,z:l.z}),px(l.x,l.y,l.z,n.camPos)<$.camCull){o.setMatrixAt(u,xx.makeScale(0,0,0)),s.setX(u,0);return}c=!0,l.yaw=Math.atan2(-Math.sin(l.heading),-Math.cos(l.heading)),wx.set(l.x,l.y,l.z),Sx.setFromAxisAngle(Tx,l.yaw),Cx.set(1,1,1),o.setMatrixAt(u,xx.compose(wx,Sx,Cx)),s.setX(u,l.alpha)}),o.visible=c,o.instanceMatrix.needsUpdate=!0,s.needsUpdate=!0}},Dx={frog:`/life-formed-play/models/life-formed/ch5-fauna/ch5_frog_r1.glb`,dragonfly:`/life-formed-play/models/life-formed/ch5-fauna/ch5_dragonfly_r1.glb`,damselfly:`/life-formed-play/models/life-formed/ch5-fauna/ch5_damselfly_r1.glb`,crawfish:`/life-formed-play/models/life-formed/ch5-fauna/ch5_crawfish_r1.glb`},Ox=`/life-formed-play/textures/life-formed/ch5-fauna/wing_veins_128.png`,kx=[`frog`,`dragonfly`,`damselfly`,`crawfish`],Ax={frog:0,dragonfly:1,damselfly:2,crawfish:3},jx=17;function Mx(e){return e.toFixed(5)}function Nx(){let e=Kv(),t=e=>`vec3(${Mx(e[0])}, ${Mx(e[1])}, ${Mx(e[2])})`,n=e.dragonfly,r=e.damselfly;return`
attribute vec2 _WEIGHTS;
uniform sampler2D uFauna;
uniform float uTime;
uniform float uReduced;
vec3 ch5Rotate(vec3 p, vec3 axis, float ang) {
  vec3 a = normalize(axis);
  float c = cos(ang);
  float s = sin(ang);
  return p * c + cross(a, p) * s + a * dot(a, p) * (1.0 - c);
}
void ch5Hinge(inout vec3 pos, inout vec3 nrm, float fid) {
  if (_WEIGHTS.x < 0.5) return;
  vec4 inst = texelFetch(uFauna, ivec2(int(fid), 0), 0);
  float kind = inst.g;
  float phase = inst.r;
  float stateT = inst.b;
  float side = sign(pos.x);
  bool neg = pos.x < 0.0;
  bool dragon = kind > 0.5 && kind < 1.5;
  bool damsel = kind > 1.5 && kind < 2.5;
  if (!dragon && !damsel) return;
  bool hind = dragon
    ? (${Mx(Mv.x)} * abs(pos.x) + ${Mx(Mv.y)} * pos.y + ${Mx(Mv.z)} * pos.z > ${Mx(Mv.at)})
    : abs(pos.x) > ${Mx(Nv)};
  vec3 H;
  vec3 D;
  float open = 0.0;
  float flapAmp = 0.0;
  float hz = 12.0;
  if (dragon) {
    H = hind ? (neg ? ${t(n.hind.Hn)} : ${t(n.hind.Hp)}) : (neg ? ${t(n.fore.Hn)} : ${t(n.fore.Hp)});
    D = hind ? (neg ? ${t(n.hind.Dn)} : ${t(n.hind.Dp)}) : (neg ? ${t(n.fore.Dn)} : ${t(n.fore.Dp)});
    flapAmp = uReduced > 0.5 ? 0.0 : radians(12.0);
  } else {
    H = hind ? (neg ? ${t(r.hindN)} : ${t(r.hindP)}) : (neg ? ${t(r.foreN)} : ${t(r.foreP)});
    D = ${t(r.D)};
    open = radians(30.0) * clamp(stateT, 0.0, 1.0);
    flapAmp = uReduced > 0.5 ? 0.0 : radians(12.0) * clamp(stateT, 0.0, 1.0);
    hz = 8.0;
  }
  float ang = side * (open + flapAmp * sin(6.2831853 * hz * uTime + phase + (hind ? 1.5707963 : 0.0))) * _WEIGHTS.x;
  vec3 p = pos - H;
  pos = H + ch5Rotate(p, D, ang);
  nrm = ch5Rotate(nrm, D, ang);
}
`}var Px=Nx();function Fx(e,t,n,r,i){let a=e.getAttribute(t);if(!a)return!1;let o=new Float32Array(a.count*n);for(let e=0;e<a.count;e++)for(let t=0;t<n;t++)o[e*n+t]=t<a.itemSize?a.getComponent(e,t):+(t===3);return r.setAttribute(i,new K(o,n)),!0}function Ix(e,t){let n=Object.keys(e.attributes),r=Gv(n);console.info(`[creek-life] ${t} attributes: ${n.join(`, `)||`(none)`}; weights=${r??`MISSING`}`);let i=new Kr;if(Fx(e,`position`,3,i,`position`),Fx(e,`normal`,3,i,`normal`),e.getAttribute(`uv`)?Fx(e,`uv`,2,i,`uv`):i.setAttribute(`uv`,new K(new Float32Array(e.getAttribute(`position`).count*2),2)),e.getAttribute(`color`))Fx(e,`color`,4,i,`color`);else{let t=e.getAttribute(`position`).count,n=new Float32Array(t*4);n.fill(1),i.setAttribute(`color`,new K(n,4))}if(Fx(e,r??`_WEIGHTS`,2,i,`_WEIGHTS`)||i.setAttribute(`_WEIGHTS`,new K(new Float32Array(e.getAttribute(`position`).count*2),2)),e.index)i.setIndex(Array.from(e.index.array));else{let t=e.getAttribute(`position`).count,n=Array(t);for(let e=0;e<t;e++)n[e]=e;i.setIndex(n)}return i}function Lx(){let e=new ps().load(Ox);return e.colorSpace=rt,e.flipY=!1,e.magFilter=v,e.minFilter=b,e.wrapS=p,e.wrapT=p,e}function Rx(e){let t=new ko({color:16777215,map:e,vertexColors:!0,alphaHash:!0,alphaToCoverage:!0,transparent:!1,depthWrite:!0,roughness:.86,metalness:0});return t.customProgramCacheKey=()=>`ch5-fauna-alphahash-hinge-1`,t}function zx(e,t,n,r){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Px}\nvec3 ch5Pos;\n${n}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
{
  float fid = ${t};
  ch5Pos = position;
  ch5Hinge(ch5Pos, objectNormal, fid);
  ${r?`objectNormal = mat3( ch5Mat(aBatch) ) * objectNormal;
  ch5Pos = ( ch5Mat(aBatch) * vec4( ch5Pos, 1.0 ) ).xyz;`:``}
}`).replace(`#include <begin_vertex>`,`vec3 transformed = ch5Pos;
#ifdef USE_ALPHAHASH
	vPosition = ch5Pos;
#endif`)}var Bx=class{group=new Wn;data=new Float32Array(68);dataTex;drawCalls=0;path=`unloaded`;reduced=!1;slots=[];mesh=null;shader=null;time=0;calls=[];ready=!1;m4=new W;q1=new Jt;v1=new V;up=new V(0,1,0);multiDraw;constructor(e){this.multiDraw=e,this.group.name=`ch5-creek-life`,this.dataTex=new Ji(this.data,jx,1,ie,D),this.dataTex.magFilter=h,this.dataTex.minFilter=h,this.dataTex.wrapS=p,this.dataTex.wrapT=p,this.dataTex.generateMipmaps=!1,this.dataTex.colorSpace=``,this.dataTex.needsUpdate=!0,this.load()}async load(){try{let e=Rx(Lx()),t=await Promise.all(kx.map(e=>qd(Dx[e]).then(t=>({k:e,g:t})))),n=[];for(let{k:e,g:r}of t){let t=[];r.scene.traverse(e=>{let n=e;n.isMesh&&t.push(n)}),t.forEach((t,r)=>{let i=Ix(t.geometry,`${e}#${r} ${t.name}`),a=(e===`dragonfly`||e===`damselfly`)&&r>0;n.push({kind:e,wing:a,geo:i})})}this.build(n,e),console.info(`[creek-life] assets ${qv} path=${this.path} draws=${this.drawCalls} wingα dragonfly ${kv.dragonfly} damselfly ${kv.damselfly}`)}catch(e){console.warn(`[creek-life] fauna failed to load; Draw C stays empty`,e)}}build(e,t){let n=this.homes(),r=[];for(let e of n)r.push(e);for(let e=0;e<3;e++)r.push({kind:`crawfish`,index:e,home:new V,yaw:0});if(this.multiDraw){let n=0,i=0;for(let t of e)n+=t.geo.getAttribute(`position`).count,i+=t.geo.index?.count??0;let a=new ja(jx,n,i,t);a.name=`ch5-fauna-batched`,a.sortObjects=!1,a.castShadow=!1,a.receiveShadow=!0,a.frustumCulled=!1,a.perObjectFrustumCulled=!1;let o=new Map;for(let t of e)o.set(`${t.kind}:${t.wing?`w`:`b`}`,a.addGeometry(t.geo));let s=new Un;s.scale.setScalar(0),s.updateMatrix();let c=0;for(let t of r){let n=e.filter(e=>e.kind===t.kind),r={kind:t.kind,index:t.index,batch:-1,wingBatch:-1,phase:((t.index+1)*1.7+Ax[t.kind])%(Math.PI*2),stateT:0,fromDeg:0,lifting:!1,tt:0,home:t.home.clone(),yaw:t.yaw,quat:null};for(let e of n){let t=a.addInstance(o.get(`${e.kind}:${e.wing?`w`:`b`}`));a.setMatrixAt(t,s.matrix),e.wing?r.wingBatch=t:r.batch=t,c=t}r.batch<0&&(r.batch=c),this.slots.push(r)}t.onBeforeCompile=e=>{e.uniforms.uFauna={value:this.dataTex},e.uniforms.uTime={value:0},e.uniforms.uReduced={value:0},zx(e,`getIndirectIndex( gl_DrawID )`,``,!1),this.shader=e},this.mesh=a,this.path=`batched`}else{let n=[],i=0;for(let t of r){let r=e.filter(e=>e.kind===t.kind),a=[];for(let e of r)a.push(e.geo);let o=Vx(a,i);n.push(o),this.slots.push({kind:t.kind,index:t.index,batch:i,wingBatch:-1,phase:((t.index+1)*1.7+Ax[t.kind])%(Math.PI*2),stateT:0,fromDeg:0,lifting:!1,tt:0,home:t.home.clone(),yaw:t.yaw,quat:null}),i++}let a=new q(Vx(n,-1),t);a.name=`ch5-fauna-collapsed`,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!0;let o=new Float32Array(272),s=new Ji(o,68,1,ie,D);s.magFilter=h,s.minFilter=h,s.generateMipmaps=!1,s.colorSpace=``,s.needsUpdate=!0,a.userData.mats=o,a.userData.matTex=s,t.onBeforeCompile=e=>{e.uniforms.uFauna={value:this.dataTex},e.uniforms.uTime={value:0},e.uniforms.uReduced={value:0},e.uniforms.uMat={value:s},zx(e,`aBatch`,`
attribute float aBatch;
uniform sampler2D uMat;
mat4 ch5Mat(float i) {
  int size = textureSize(uMat, 0).x;
  int j = int(i) * 4;
  int x = j % size;
  int y = j / size;
  vec4 v1 = texelFetch(uMat, ivec2(x, y), 0);
  vec4 v2 = texelFetch(uMat, ivec2(x + 1, y), 0);
  vec4 v3 = texelFetch(uMat, ivec2(x + 2, y), 0);
  vec4 v4 = texelFetch(uMat, ivec2(x + 3, y), 0);
  return mat4(v1, v2, v3, v4);
}`,!0),this.shader=e},this.mesh=a,this.path=`kind-collapse`}this.drawCalls=1,this.group.add(this.mesh),this.ready=!0,console.info(`[creek-life] built ${this.slots.length} animals, path ${this.path}`)}homes(){let e=wv(),t=Tv,n=[];[{pad:e[0],bank:null},{pad:e[2],bank:null},{pad:e[4],bank:null},{pad:null,bank:t[0]},{pad:null,bank:t[1]}].forEach((e,t)=>{let r=e.pad?e.pad.along:e.bank.along,i=e.pad?e.pad.lat:e.bank.lat;n.push({kind:`frog`,index:t,home:new V(-i,0,r),yaw:e.pad?e.pad.yaw:0})});let r=[29,33,34.6,36.2];return[`dragonfly`,`dragonfly`,`damselfly`,`damselfly`].forEach((e,t)=>{n.push({kind:e,index:t<2?t:t-2,home:new V(0,0,r[t]),yaw:t*.6})}),n}onFrogCall(e,t){this.calls.push({idx:e,gain:t}),this.calls.length>8&&this.calls.shift()}update(e,t){if(this.reduced=t.reducedMotion,this.time+=e,!this.ready||!this.mesh)return;for(let n of this.slots){if(n.kind===`crawfish`){let e=t.trapPose(n.index);if(e)n.home.set(e.x,e.y+.035,e.z),n.quat??=new Jt,n.quat.set(e.qx,e.qy,e.qz,e.qw);else{let e=Ev([`TRAP_S1`,`TRAP_S2`,`TRAP_S3`][n.index]);n.home.set(-e.lat,t.groundY(-e.lat,e.along)+.035,e.along),n.quat=null}}else if(n.kind===`frog`){let e=n.index<3?t.waterY(n.home.z)+bv:t.groundY(n.home.x,n.home.z);n.home.y=e}else{let e=n.kind===`dragonfly`?.55:.28;n.home.x=t.creekX(n.home.z)+(n.index===0?.35:-.45),n.home.y=t.waterY(n.home.z)+e}let r=n.kind===`crawfish`?t.traps[n.index]===2:zv(t.creekLifeT,n.kind).some(e=>e.slot===n.index),i=Math.hypot(n.home.x-t.camPos.x,n.home.y-t.camPos.y,n.home.z-t.camPos.z)<Ov,a=r&&!i;if(n.kind===`damselfly`){let r=!t.reducedMotion&&!(t.onStand&&n.index===0);r!==n.lifting&&(n.fromDeg=n.stateT*30,n.lifting=r,n.tt=0),n.tt+=e;let i=n.lifting?.2:.25,a=Math.min(1,n.tt/i),o=t.reducedMotion?0:Wv(n.fromDeg,n.lifting,a);n.stateT=Math.min(1,Math.max(0,o/30))}let o=(jx>n.batch?n.batch:0)*4;if(this.data[o]=n.phase,this.data[o+1]=Ax[n.kind],this.data[o+2]=n.stateT,this.data[o+3]=+!!a,this.writeMatrix(n,a,n.batch),n.wingBatch>=0){let e=n.wingBatch*4;this.data[e]=n.phase,this.data[e+1]=Ax[n.kind],this.data[e+2]=n.stateT,this.data[e+3]=+!!a,this.writeMatrix(n,a,n.wingBatch)}}this.dataTex.needsUpdate=!0,this.shader&&(this.shader.uniforms.uTime.value=this.time,this.shader.uniforms.uReduced.value=+!!t.reducedMotion);let n=this.mesh.userData.matTex;n&&(n.needsUpdate=!0)}writeMatrix(e,t,n){let r=this.m4;if(!t)r.makeScale(0,0,0);else{if(e.quat&&e.kind===`crawfish`)this.q1.copy(e.quat);else{let t=e.kind===`dragonfly`||e.kind===`damselfly`?this.time*.15:0;this.q1.setFromAxisAngle(this.up,e.yaw+t)}this.v1.set(1,1,1),r.compose(e.home,this.q1,this.v1)}if(this.mesh instanceof ja)this.mesh.setMatrixAt(n,r);else if(this.mesh){let e=this.mesh.userData.mats;if(!e)return;let t=r.elements,i=n*16;for(let n=0;n<4;n++)e[i+n*4]=t[n*4],e[i+n*4+1]=t[n*4+1],e[i+n*4+2]=t[n*4+2],e[i+n*4+3]=t[n*4+3]}}info(){let e=e=>this.slots.filter(t=>t.kind===e&&this.data[t.batch*4+3]>.5).length;return{flyers:e(`dragonfly`)+e(`damselfly`),frogs:e(`frog`),crawfish:e(`crawfish`),drawCalls:this.ready?this.drawCalls:0,reduced:this.reduced,path:this.path,calls:this.calls.length}}};function Vx(e,t){let n=0,r=0;for(let t of e){let e=t.getAttribute(`position`).count;n+=e,r+=t.index?t.index.count:e}let i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*2),s=new Float32Array(n*4),c=new Float32Array(n*2),l=new Float32Array(n),u=new Uint32Array(r),d=0,f=0;for(let n of e){let e=n.getAttribute(`position`),r=n.getAttribute(`normal`),p=n.getAttribute(`uv`),m=n.getAttribute(`color`),h=n.getAttribute(`_WEIGHTS`),g=n.getAttribute(`aBatch`);for(let n=0;n<e.count;n++)i[(d+n)*3]=e.getX(n),i[(d+n)*3+1]=e.getY(n),i[(d+n)*3+2]=e.getZ(n),a[(d+n)*3]=r.getX(n),a[(d+n)*3+1]=r.getY(n),a[(d+n)*3+2]=r.getZ(n),o[(d+n)*2]=p.getX(n),o[(d+n)*2+1]=p.getY(n),s[(d+n)*4]=m.getX(n),s[(d+n)*4+1]=m.getY(n),s[(d+n)*4+2]=m.getZ(n),s[(d+n)*4+3]=m.getW(n),c[(d+n)*2]=h.getX(n),c[(d+n)*2+1]=h.getY(n),l[d+n]=t<0&&g?g.getX(n):t;if(n.index)for(let e=0;e<n.index.count;e++)u[f++]=n.index.getX(e)+d;else for(let t=0;t<e.count;t++)u[f++]=t+d;d+=e.count}let p=new Kr;return p.setAttribute(`position`,new K(i,3)),p.setAttribute(`normal`,new K(a,3)),p.setAttribute(`uv`,new K(o,2)),p.setAttribute(`color`,new K(s,4)),p.setAttribute(`_WEIGHTS`,new K(c,2)),p.setAttribute(`aBatch`,new K(l,1)),p.setIndex(new K(u,1)),p}var Hx=.028,Ux=class{mesh;dummy=new Un;tmp=new V;seeds=[];drawCalls=0;mosq=0;clouds=0;specksPerCloud=0;constructor(){let e=new ho(Hx,Hx),t=new Ci({color:3815988,transparent:!0,opacity:.55,depthWrite:!1,side:2});this.mesh=new oa(e,t,360),this.mesh.name=`ch5-mosquitoes`,this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1;for(let e=0;e<360;e++)this.seeds.push({ang:e*2.399%(Math.PI*2),rad:3.2+e%7*.55,y:.9+e%5*.18,spin:e*.17})}update(e,t){this.mosq=t.mosq;let n=Vv(t.mosq);this.clouds=n.clouds,this.specksPerCloud=n.specksPerCloud;let r=n.instances;if(this.mesh.count=r,this.drawCalls=+(r>0),this.mesh.visible=r>0,!r)return;let i=t.camPos,a=t.keeperPos,o=t.reducedMotion?0:t.time*.35;for(let e=0;e<r;e++){let n=this.seeds[e],r=this.clouds>0?e%this.clouds:0,s=n.ang+r*.7+o,c=a.x+Math.cos(s)*n.rad,l=a.z+Math.sin(s)*(n.rad*.72),u=a.y+n.y+Math.sin(t.time*1.3+n.spin)*(t.reducedMotion?0:.05);this.dummy.position.set(c,u,l),this.tmp.set(i.x,i.y,i.z),this.dummy.lookAt(this.tmp),this.dummy.updateMatrix(),this.mesh.setMatrixAt(e,this.dummy.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}info(){return{mosq:this.mosq,clouds:this.clouds,specksPerCloud:this.specksPerCloud,drawCalls:this.drawCalls}}},Wx=[`C1b`,`C2c`,`C7a`,`C8c`,`C9b`],Gx=[`none`,`carried`,`crated`],Kx=[`none`,`found`,`sheltered`,`tended1`,`tended2`,`tended3`,`released`];function qx(){return{chapter:1,pondT:1,mudT:1,mosq:.55,traps:[0,0,0],bucket:`none`,creekLifeT:0,ch5Settled:!1,swallow:`none`,steps:Jx()}}function Jx(){return{C1b:!1,C2c:!1,C7a:!1,C8c:!1,C9b:!1}}var Yx=(e,t)=>e.s.jobs[t].phase===`done`,Xx=(e,t)=>Kx.indexOf(e.f.swallow)>=Kx.indexOf(t),Zx=[{n:1,name:`Arrival`,optional:[],critical:[{id:`C1a`,name:`Part the reeds`,job:`J1`,done:e=>e.s.brushA>=1},{id:`C1b`,name:`Right the trail sign`,done:e=>e.f.steps.C1b}]},{n:2,name:`Clear path`,optional:[],critical:[{id:`C2a`,name:`Clear the brush`,job:`J1`,done:e=>e.s.brushB>=1},{id:`C2b`,name:`Trim the overgrowth`,job:`J9`,done:e=>Yx(e,`J9`)},{id:`C2c`,name:`Lift the fallen limb`,done:e=>e.f.steps.C2c}]},{n:3,name:`Drain & reroute`,optional:[],critical:[{id:`C3a`,name:`Break the debris jam`,job:`J3`,done:e=>Yx(e,`J3`)},{id:`C3b`,name:`Stake the bank`,job:`J4`,done:e=>Yx(e,`J4`)},{id:`C3c`,name:`Open the channel`,job:`J7`,done:e=>Yx(e,`J7`)}]},{n:4,name:`Trash & invasive plants`,optional:[{id:`C4o`,job:`J12`}],critical:[{id:`C4a`,name:`Bin the trash`,job:`J2`,done:e=>Yx(e,`J2`)},{id:`C4b`,name:`Pull the invasives`,job:`J6`,done:e=>Yx(e,`J6`)}]},{n:5,name:`Crawfish & creek life`,optional:[],critical:[{id:`C5a`,name:`Set 3 traps`,done:e=>e.f.traps.every(e=>e>=1)},{id:`C5b`,name:`Check the traps`,done:e=>e.f.traps.every(e=>e===2)},{id:`C5c`,name:`Bucket to the pickup crate`,done:e=>e.f.bucket===`crated`}]},{n:6,name:`Tree swallow`,optional:[{id:`J11`,job:`J11`}],critical:[{id:`C6a`,name:`Find & shelter`,done:e=>Xx(e,`sheltered`)},{id:`C6b`,name:`Tend x3`,done:e=>Xx(e,`tended3`)},{id:`C6c`,name:`Release`,done:e=>e.f.swallow===`released`}]},{n:7,name:`Bridge`,optional:[],critical:[{id:`C7a`,name:`Carry staged boards (J3 reuse)`,done:e=>e.f.steps.C7a},{id:`C7b`,name:`Lay & hammer planks + tie rope`,job:`J5`,done:e=>Yx(e,`J5`)}]},{n:8,name:`Trail work`,optional:[{id:`C8o`}],critical:[{id:`C8a`,name:`Set marker posts`,job:`J10`,done:e=>Yx(e,`J10`)},{id:`C8b`,name:`Close the cut-through`,job:`cutThrough`,done:e=>Yx(e,`cutThrough`)},{id:`C8c`,name:`Tamp the tread`,done:e=>e.f.steps.C8c}]},{n:9,name:`Natives into paradise`,optional:[],critical:[{id:`C9a`,name:`Plant 3 beds`,job:`J8`,done:e=>Yx(e,`J8`)},{id:`C9b`,name:`Plant the spring seep`,done:e=>e.f.steps.C9b}]}],Qx=(e,t,n)=>e.critical.every(e=>e.done({s:t,f:n}));function $x(e,t){for(let n of Zx)if(!Qx(n,e,t))return n.n;return 10}var eS=(e,t)=>typeof e==`number`&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):t;function tS(e,t){let n=qx();if(e){n.pondT=eS(e.pondT,n.pondT),n.mudT=eS(e.mudT,n.mudT),n.mosq=eS(e.mosq,n.mosq),n.creekLifeT=eS(e.creekLifeT,n.creekLifeT),Array.isArray(e.traps)&&e.traps.length===3&&(n.traps=e.traps.map(e=>e===1||e===2?e:0)),Gx.includes(e.bucket)&&(n.bucket=e.bucket),e.ch5Settled===!0&&(n.ch5Settled=!0),Kx.includes(e.swallow)&&(n.swallow=e.swallow);let t=e.steps;if(t&&typeof t==`object`)for(let e of Wx)n.steps[e]=t[e]===!0}return typeof t.pondT==`number`&&(n.pondT=eS(t.pondT,n.pondT)),(!e||e.steps===void 0)&&(t.brushA>=1&&(n.steps.C1b=!0),t.brushB>=1&&t.jobs.J9.phase===`done`&&(n.steps.C2c=!0),t.jobs.J5.phase===`done`&&(n.steps.C7a=!0),t.jobs.J10.phase===`done`&&t.jobs.cutThrough.phase===`done`&&(n.steps.C8c=!0),t.jobs.J8.phase===`done`&&(n.steps.C9b=!0)),n.creekLifeT>=1&&(n.ch5Settled=!0),n.chapter=$x(t,n),n}function nS(e){return{traps:e.traps,bucket:e.bucket,creekLifeT:e.creekLifeT,mosq:e.mosq,ch5Settled:e.ch5Settled}}var rS=1024,iS={base:`/life-formed-play/textures/life-formed/props-atlas/props-basecolor.ktx2`,normal:`/life-formed-play/textures/life-formed/props-atlas/props-normal.ktx2`,orm:`/life-formed-play/textures/life-formed/props-atlas/props-orm.ktx2`},aS={"props/bin/s0":{x:196,y:392,w:32,h:12},"props/bin/s1":{x:244,y:392,w:32,h:12},"props/bin/s2":{x:388,y:392,w:28,h:12},"props/bin/s3":{x:432,y:392,w:28,h:12},"props/bin/s4":{x:292,y:392,w:32,h:12},"props/bin/s5":{x:340,y:392,w:32,h:12},"props/bin/s6":{x:16,y:420,w:28,h:12},"props/bin/s7":{x:60,y:420,w:28,h:12},"props/dumped/rock/side":{x:672,y:192,w:92,h:92},"props/dumped/bag/side":{x:16,y:736,w:64,h:64},"props/brushA/card1":{x:528,y:732,w:80,h:64},"props/brushA/card2":{x:748,y:732,w:76,h:60},"props/brushA/card3":{x:840,y:732,w:48,h:60},"props/brushB/card1":{x:704,y:812,w:56,h:48},"props/brushB/card2":{x:776,y:812,w:52,h:48},"props/brushB/card3":{x:916,y:812,w:52,h:44},"props/pile0/card1":{x:888,y:940,w:36,h:24},"props/pile0/card2":{x:940,y:940,w:36,h:24},"props/pile0/card3":{x:696,y:984,w:32,h:20},"props/invA/card1":{x:608,y:644,w:36,h:72},"props/invA/card2":{x:948,y:644,w:36,h:68},"props/invA/card3":{x:660,y:644,w:36,h:72},"props/invB/card1":{x:528,y:812,w:44,h:56},"props/invB/card2":{x:588,y:812,w:44,h:52},"props/invB/card3":{x:648,y:812,w:40,h:52},"props/invPile/card1":{x:600,y:984,w:32,h:20},"props/invPile/card2":{x:648,y:984,w:32,h:20},"props/invPile/card3":{x:744,y:984,w:28,h:20},"props/foliage/card1":{x:792,y:528,w:64,h:76},"props/foliage/card2":{x:872,y:528,w:60,h:76},"props/foliage/card3":{x:528,y:644,w:64,h:72}};function oS(e,t){let n=e.getAttribute(`uv`);for(let e=0;e<n.count;e++){let r=qt.clamp(n.getX(e),0,1),i=qt.clamp(n.getY(e),0,1);n.setXY(e,(t.x+r*t.w)/rS,(t.y+(1-i)*t.h)/rS)}return n.needsUpdate=!0,e}var sS=.18,cS=.15;function lS(e){let t=qt.clamp(e/cS,0,1);return 1-sS*(1-t*t*(3-2*t))}function uS(e,t=0){let n=e.getAttribute(`position`),r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=typeof t==`number`?t:t(n.getX(e),n.getZ(e));r.fill(lS(n.getY(e)-i),e*3,e*3+3)}return e.setAttribute(`color`,new K(r,3)),e}function dS(e,t){let n=Math.round(e*1e3)*7919+17,r=()=>(n=n*16807%2147483647)/2147483647,i=[];for(let n=0;n<7;n++){let a=e*(n===0?1:.6+.4*r()),o=oS(new ho(.26+.14*r(),a,1,2),t[n%3]),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++){let t=s.getY(e)/a+.5;s.setX(e,s.getX(e)*(1-.6*t))}o.translate(0,a/2,0);let c=n/7*Math.PI*2+(r()-.5)*.9,l=qt.degToRad(n===0?14:18+24*r()+(n%3==0?10:0));o.rotateY(Math.PI/2+(r()-.5)*.8),o.rotateZ(-l),o.translate(.08+.07*r(),0,0),o.rotateY(c),o.computeVertexNormals(),i.push(o)}let a=hS(i);a.computeBoundingBox();let o=a.boundingBox;return a.translate(0,-o.min.y,0),a.scale(1,e/(o.max.y-o.min.y),1),a.computeBoundingBox(),a.computeBoundingSphere(),a}function fS(e){let t=e.getAttribute(`position`),n=e.index;if(!n)return[];let r=Uint32Array.from({length:t.count},(e,t)=>t),i=e=>{for(;r[e]!==e;)e=r[e]=r[r[e]];return e};for(let e=0;e<n.count;e+=3){let t=i(n.getX(e)),a=i(n.getX(e+1)),o=i(n.getX(e+2));r[t]=o,r[a]=o}let a=new Map;for(let e=0;e<t.count;e++){let t=i(e);(a.get(t)??a.set(t,[]).get(t)).push(e)}let o=[];for(let e of a.values()){let n=0,r=0;for(let i of e)n+=t.getX(i),r+=t.getZ(i);n/=e.length,r/=e.length;let i=0,a=0,s=0;for(let o of e){let e=t.getX(o)-n,c=t.getZ(o)-r;i+=e*e,a+=c*c,s+=e*c}o.push(.5*Math.atan2(2*s,i-a))}return o}function pS(e,t,n=22,r=30){if(!t.length)return 0;let i=qt.degToRad(n),a=e=>t.every(t=>{let n=t-e,r=Math.abs(Math.abs(Math.cos(n-Math.PI/2)));return Math.acos(Math.min(1,r))>=i});if(a(e))return 0;for(let t=1;t<=r;t++)for(let n of[1,-1])if(a(e+qt.degToRad(t*n)))return qt.degToRad(t*n);return 0}function mS(e){let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=e.getAttribute(`uv`);if(!r)return e;let i=1/0,a=-1/0,o=1/0,s=-1/0,c=1/0,l=-1/0,u=1/0,d=-1/0,f=1/0,p=-1/0;for(let e=0;e<t.count;e++)i=Math.min(i,r.getX(e)),a=Math.max(a,r.getX(e)),o=Math.min(o,r.getY(e)),s=Math.max(s,r.getY(e)),c=Math.min(c,t.getX(e)),l=Math.max(l,t.getX(e)),u=Math.min(u,t.getY(e)),d=Math.max(d,t.getY(e)),f=Math.min(f,t.getZ(e)),p=Math.max(p,t.getZ(e));let m=Math.max(l-c,1e-6),h=Math.max(d-u,1e-6),g=Math.max(p-f,1e-6),_=a-i,v=s-o,y=Math.min(_,v)/Math.max(m,h,g),b=new Float32Array(t.count*2);for(let e=0;e<t.count;e++){let r=t.getX(e),a=t.getY(e),s=t.getZ(e),l=0,d=1,p=0;n&&(l=n.getX(e),d=n.getY(e),p=n.getZ(e));let m=Math.abs(l),h=Math.abs(d),g=Math.abs(p),x,S;h>=m&&h>=g?(x=(r-c)*y,S=(s-f)*y):m>=g?(x=(s-f)*y,S=(a-u)*y):(x=(r-c)*y,S=(a-u)*y),b[e*2]=i+Math.min(Math.max(x,0),_*.999),b[e*2+1]=o+Math.min(Math.max(S,0),v*.999)}return e.setAttribute(`uv`,new K(b,2)),e}function hS(e){let t=e.map(e=>e.index?e.toNonIndexed():e),n=[`position`,`normal`,`uv`,`color`].filter(e=>t.every(t=>t.getAttribute(e))),r=new Kr;for(let e of n){let n=t[0].getAttribute(e).itemSize,i=t.reduce((t,n)=>t+n.getAttribute(e).count,0),a=new Float32Array(i*n),o=0;for(let r of t){let t=r.getAttribute(e);for(let e=0;e<t.count;e++)for(let r=0;r<n;r++)a[o++]=t.getComponent(e,r)}r.setAttribute(e,new K(a,n))}return r.computeBoundingSphere(),r}var gS={exposure:.92,envIntensity:.4,hemiIntensity:.55,sunIntensity:1.15,sunOffset:[14,5,6],fogDensity:.02,shadowMapDesktop:2048,shadowMapCoarse:1024,shadowRadius:3,zenith:X.sky,horizon:X.parchment,ground:X.soil,fog:X.fog,sun:X[`sun-key`]},_S=.15;function vS(e){let t=new URLSearchParams(e);if(!t.has(`qa`)||!t.has(`sat`))return null;let n=Number(t.get(`sat`));return Number.isFinite(n)?Math.min(_S,Math.max(0,n)):null}function yS(e){return new G(e)}function bS(e,t=new G){let n=yS(gS.zenith),r=yS(gS.horizon),i=yS(gS.ground);if(e>=0){let i=qt.smoothstep(e,0,.52);return t.copy(r).lerp(n,i**.55)}let a=qt.smoothstep(-e,0,.3);return t.copy(r).lerp(i,a)}function xS(e=256,t=128){let n=new Float32Array(e*t*4),r=new G;for(let i=0;i<t;i++){bS(((i+.5)/t-.5)*Math.PI,r);for(let t=0;t<e;t++){let a=(i*e+t)*4;n[a]=r.r,n[a+1]=r.g,n[a+2]=r.b,n[a+3]=1}}let i=new Ji(n,e,t,ie,D);return i.mapping=303,i.colorSpace=it,i.magFilter=v,i.minFilter=v,i.generateMipmaps=!1,i.needsUpdate=!0,i}function SS(e=256){let t=new Uint8Array(4*e*4),n=new G;for(let r=0;r<e;r++){bS(((r+.5)/e-.5)*Math.PI,n);let i=n.clone().convertLinearToSRGB();for(let e=0;e<4;e++){let n=(r*4+e)*4;t[n]=Math.round(i.r*255),t[n+1]=Math.round(i.g*255),t[n+2]=Math.round(i.b*255),t[n+3]=255}}let r=new Ji(t,4,e,ie,x);return r.mapping=303,r.colorSpace=rt,r.magFilter=v,r.minFilter=v,r.generateMipmaps=!1,r.needsUpdate=!0,r}function CS(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches}function wS(e,t){e.shadowMap.enabled=!0,e.shadowMap.type=1,e.outputColorSpace=rt,e.toneMapping=4,e.toneMappingExposure=gS.exposure;let n=xS(),r=new Fc(e),i=r.fromEquirectangular(n);r.dispose(),n.dispose();let a=i.texture;t.environment=a,t.environmentIntensity=gS.envIntensity,t.background=SS(),t.backgroundBlurriness=0,t.backgroundIntensity=1;let o=new Qn(gS.fog,gS.fogDensity);t.fog=o;let s=new hs(X.sky,X.soil,gS.hemiIntensity),c=new Ps(gS.sun,gS.sunIntensity),[l,u,d]=gS.sunOffset;c.position.set(l,u,d+2),c.target.position.set(0,0,4),c.castShadow=!0;let f=CS()?gS.shadowMapCoarse:gS.shadowMapDesktop;return c.shadow.mapSize.set(f,f),c.shadow.camera.near=-24,c.shadow.camera.far=48,c.shadow.camera.left=-20,c.shadow.camera.right=20,c.shadow.camera.top=20,c.shadow.camera.bottom=-20,c.shadow.bias=-4e-4,c.shadow.normalBias=.02,c.shadow.radius=gS.shadowRadius,{hemi:s,sun:c,fog:o,environment:a,dispose(){i.dispose()}}}var TS=[5,95],ES=.5,DS=.04,OS=[Am[0][1],Am[1][0]],kS=.002;function AS(){let e=[],t=[],n=Math.round((TS[1]-TS[0])/ES),r=[];for(let e=0;e<=n;e++)r.push(TS[0]+e*ES);for(let e of OS)for(let t=r.length-1;t>=0;t--)Math.abs(r[t]-e)<.2&&r.splice(t,1);let i=[...r.map(e=>({z:e,brk:!1})),...OS.flatMap(e=>[{z:e-kS,brk:!0},{z:e+kS,brk:!1}])];i.sort((e,t)=>e.z-t.z);for(let n of i)e.push(n.z),t.push(+!n.brk);return t[t.length-1]=0,{zs:Float64Array.from(e),joinNext:Uint8Array.from(t)}}var jS=(e,t)=>Tg(e,t).y;function MS(e){let t=e.ws,n=e.thalwegX,r=NaN;if(jS(e,n)<t)r=n;else for(let i=.1;i<=3.2&&Number.isNaN(r);i+=.1)jS(e,n-i)<t?r=n-i:jS(e,n+i)<t&&(r=n+i);if(Number.isNaN(r))return{xl:n,xr:n,wet:!1};let i=n=>{let i=r,a=r;for(let o=.05;o<6&&(a=r+n*o,!(jS(e,a)>=t));o+=.05)i=a;for(let n=0;n<6;n++){let n=(i+a)/2;jS(e,n)<t?i=n:a=n}return(i+a)/2};return{xl:i(-1),xr:i(1),wet:!0}}function NS(e=0){let t=AS(),n=t.zs.length,r=n*9,i=new Kr;i.userData.ribbon=t,i.setAttribute(`position`,new K(new Float32Array(r*3),3)),i.setAttribute(`normal`,new K(new Float32Array(r*3),3)),i.setAttribute(`uv`,new K(new Float32Array(r*2),2)),i.setAttribute(`depth`,new K(new Float32Array(r),1)),i.setAttribute(`flowSpeed`,new K(new Float32Array(r),1)),i.setAttribute(`across`,new K(new Float32Array(r),1)),i.userData.lfFlowUvMetric=!0;let a=[];for(let e=0;e<n-1;e++)if(t.joinNext[e])for(let t=0;t<8;t++){let n=e*9+t,r=n+9;a.push(n,r,n+1,n+1,r,r+1)}i.setIndex(a);let o=i.getAttribute(`normal`).array;for(let e=0;e<r;e++)o[e*3+1]=1;return PS(i,e),i}function PS(e,t){let n=e.userData.ribbon,r=e.getAttribute(`position`).array,i=e.getAttribute(`uv`).array,a=e.getAttribute(`depth`).array,o=e.getAttribute(`flowSpeed`).array,s=e.getAttribute(`across`).array,c=0,l=0,u=0,d=NaN,f=NaN,p=1/0,m=-1/0,h=1/0,g=-1/0,_=Array.from(n.zs,e=>Cg(e,t)),v=_.map(MS);for(let e=0;e<v.length;e++){if(v[e].wet)continue;let t=NaN;for(let n=1;n<v.length&&Number.isNaN(t);n++){let r=e-n,i=e+n;r>=0&&v[r].wet?t=(v[r].xl+v[r].xr)/2:i<v.length&&v[i].wet&&(t=(v[i].xl+v[i].xr)/2)}Number.isNaN(t)||(v[e]={xl:t,xr:t,wet:!1})}for(let e=0;e<n.zs.length;e++){let t=n.zs[e],y=_[e],b=v[e],x=b.wet?b.xl-DS:b.xl,S=b.wet?b.xr+DS:b.xr;if(!Number.isNaN(d)){let e=Math.hypot(y.thalwegX-d,t-f);u+=e,b.wet&&(c+=e,l+=e*y.ch.flow)}d=y.thalwegX,f=t;for(let n=0;n<9;n++){let c=y.thalwegX>x&&y.thalwegX<S?y.thalwegX:(x+S)/2,l=n<=4?x+(c-x)*n/4:c+(S-c)*(n-4)/4,d=e*9+n;r[d*3]=l,r[d*3+1]=y.ws,r[d*3+2]=t;let f=l-y.thalwegX;i[d*2]=f,i[d*2+1]=u,a[d]=Math.max(0,y.ws-jS(y,l)),o[d]=y.ch.flow;let _=n<4?c-x:S-c;s[d]=n===4?0:_>1e-4?Math.min(1,Math.abs(l-c)/_):1,p=Math.min(p,l),m=Math.max(m,l),h=Math.min(h,y.ws),g=Math.max(g,y.ws)}}e.userData.scrollSpeed=c>0?Math.round(l/c*1e3)/1e3:0;for(let t of[`position`,`uv`,`depth`,`flowSpeed`,`across`])e.getAttribute(t).needsUpdate=!0;e.boundingBox=new mr(new V(p,h,TS[0]),new V(m,g,TS[1])),e.boundingSphere=e.boundingBox.getBoundingSphere(new Rr)}var FS={P1:[14,5],P2:[4,5],P3:[8,6]},IS=.75,LS=.58,RS=-10;function zS(e,t){let n=MS(Cg(t,0));return n.wet?Math.min(e-n.xl,n.xr-e):RS}function BS(){let e=[],t=[],n=[],r=[],i=[],a=[],o=[],s=[[Mm.P1,FS.P1,0],[Mm.P2,FS.P2,1],[Mm.P3,FS.P3,2]];for(let[c,[l,u],d]of s){let s=e.length/3;for(let o=0;o<=l;o++){let s=c.z[0]+(c.z[1]-c.z[0])*o/l,f=tg(s);for(let o=0;o<=u;o++){let l=c.lat[0]+(c.lat[1]-c.lat[0])*o/u,p=-l,m=d===0?f+Bm:d===1?Nm-Pm:f;e.push(p,m,s),t.push(d),n.push(m),r.push(d===0?Vm:d===1?Pm:Hm),i.push(1-Math.min(1,ch(c,s,l)/IS)),a.push(d===0?zS(p,s):RS)}}for(let e=0;e<l;e++)for(let t=0;t<u;t++){let n=s+e*(u+1)+t,r=n+u+1,i=n+1,a=r+1;o.push(n,i,r,r,i,a)}}let c=new Kr,l=e.length/3;c.setAttribute(`position`,new K(new Float32Array(e),3));let u=new Float32Array(l*3);for(let e=0;e<l;e++)u[e*3+1]=1;return c.setAttribute(`normal`,new K(u,3)),c.setAttribute(`pondId`,new K(new Float32Array(t),1)),c.setAttribute(`pondBase`,new K(new Float32Array(n),1)),c.setAttribute(`pondRise`,new K(new Float32Array(r),1)),c.setAttribute(`across`,new K(new Float32Array(i),1)),c.setAttribute(`pondRibbonSd`,new K(new Float32Array(a),1)),c.setIndex(o),c.boundingBox=new mr(new V(-5.2,-1,26.8),new V(-1.8,1,47.2)),c.boundingSphere=c.boundingBox.getBoundingSphere(new Rr),c}var VS=`
attribute float pondId;
attribute float pondBase;
attribute float pondRise;
attribute float pondRibbonSd;
attribute float across;
uniform vec3 uLfPondLevel;
uniform vec3 uLfPondSheet;
varying float vLfAcross;
varying float vLfSheet;
varying float vLfRibbonSd;`,HS=`
float lfLvl = pondId < 0.5 ? uLfPondLevel.x : ( pondId < 1.5 ? uLfPondLevel.y : uLfPondLevel.z );
vLfSheet = pondId < 0.5 ? uLfPondSheet.x : ( pondId < 1.5 ? uLfPondSheet.y : uLfPondSheet.z );
transformed.y = pondBase + pondRise * lfLvl;
vLfAcross = across;
vLfRibbonSd = pondRibbonSd;`,US=`
varying float vLfAcross;
varying float vLfSheet;
varying float vLfRibbonSd;
uniform float uTime;
uniform float uClarity;
uniform float uFoam;
uniform float uLfPondOverlap;
uniform vec3 uLfWaterCore;
uniform vec3 uLfWaterEdge;
uniform vec3 uLfWaterMurk;
uniform vec3 uLfWaterFoam;`,WS=`
{
  float lfAcross = clamp( vLfAcross, 0.0, 1.0 );
  vec3 lfCol = mix( uLfWaterCore, uLfWaterEdge, smoothstep( 0.35, 1.0, lfAcross ) );
  lfCol = mix( lfCol, uLfWaterMurk, ${lp.murkMax.toFixed(3)} * ( 1.0 - clamp( uClarity, 0.0, 1.0 ) ) );
  float lfFoam = smoothstep( 0.72, 1.0, lfAcross ) * uFoam * ( 0.9 + 0.1 * sin( uTime * 1.5708 ) );
  lfCol = mix( lfCol, uLfWaterFoam, lfFoam * ${lp.foamMax.toFixed(3)} );
  diffuseColor.rgb *= lfCol;
  float lfMask = smoothstep( ${Jm[0].toFixed(3)}, ${Jm[1].toFixed(3)}, vLfRibbonSd );
  float lfEdge = 1.0 - smoothstep( 0.667, 1.0, lfAcross );
  diffuseColor.a *= vLfSheet * ( 1.0 - lfMask * ( 1.0 - uLfPondOverlap ) ) * lfEdge;
}`;function GS(){let e=new ko({color:16777215,roughness:LS,metalness:0,transparent:!0,opacity:lp.opacity,depthWrite:!1,fog:!0});e.uniforms={uTime:{value:0},uClarity:{value:.15},uFoam:{value:1},uLfPondLevel:{value:new V(1,1,1)},uLfPondSheet:{value:new V(1,1,1)},uLfPondOverlap:{value:0}};let t={uLfWaterCore:{value:new G(lp.core)},uLfWaterEdge:{value:new G(lp.edge)},uLfWaterMurk:{value:new G(lp.murk)},uLfWaterFoam:{value:new G(lp.foam)}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,e.uniforms,t),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\n${VS}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${HS}`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\n${US}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${WS}`)},e.customProgramCacheKey=()=>`lf-pond-water-1`,e.name=`lf-pond-water`,e}function KS(){let e=new q(BS(),GS());return e.name=`ponds`,e.castShadow=!1,e.receiveShadow=!1,e.frustumCulled=!1,e.renderOrder=3,e}function qS(e,t,n,r){let i=e.material.uniforms;i.uTime.value=n,i.uClarity.value=r,i.uLfPondLevel.value.set(t[0],t[1],t[2]);let a=[vh(t[0]),vh(t[1]),vh(t[2])];i.uLfPondSheet.value.set(a[0],a[1],a[2]),e.visible=a[0]>.004||a[1]>.004||a[2]>.004}var JS={sky:X.sky,soil:X.soil,grass:X[`grass-deep`],tip:X[`grass-tip`],rock:X.dryrock,wet:X.wetrock,moss:X.rockmoss,water:X.deep,foam:X.foam,ink:X.ink};function YS(e,t){return Math.abs(e-0)>1.5?!1:Am.some(([e,n])=>t>=e&&t<=n)}var XS=class{renderer;scene=new $n;camera;keeper;anchors=new Map;hemi;sun;terrain;water;ponds;pondShown=null;props=new Map;effects;motes;bridge;planks=[];rockSpots=[];rockFallback=new Wn;ropeRail;mouse;mouseT=0;reduced=!1;sat=0;qaSat=vS(typeof window>`u`?``:window.location.search);baseHemi=new G(8102824);baseGround=new G(12892324);fog;plantAge={};staticParts=[];bushMesh=null;ch5;craftProps=new ox;creekLife;mosquitoes;constructor(e){this.renderer=new Od({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,nC())),this.renderer.setSize(e.clientWidth||1,e.clientHeight||1,!1);let t=wS(this.renderer,this.scene);this.camera=new Ds(48,1,.15,520),this.fog=t.fog,this.hemi=t.hemi,this.sun=t.sun,this.scene.add(this.hemi,this.sun,this.sun.target),this.terrain=this.makeTerrain(),this.scene.add(this.terrain),$y(this.terrain.material,{frozen:Zy(typeof window>`u`?``:window.location.search)}),this.water=this.makeWater(),this.scene.add(this.water),this.ponds=KS(),this.scene.add(this.ponds),this.scene.add(this.makeFarArc()),this.bridge=this.makeBridge(),this.scene.add(this.bridge),this.scatterDressing(),this.makeSockets(),this.makeJobProps(),this.effects=new vv(this.scene),this.effects.attachWater(this.water),this.effects.setChannel((e,t)=>-Gh(e,t)),this.effects.setCamera(this.camera),this.motes=this.makeMotes(),this.scene.add(this.motes);let n=Pg(48,-2.2,-.15);n.y=this.heightAt(n.x,n.z,0)+.28*.795-.03;let r=n.clone().add(new V(.3,0,.1));r.y=this.heightAt(r.x,r.z,0)+.09-.02,this.addStatic(new po(.28,0),`props/dumped/rock/side`,n),this.addStatic(new so(.35,.18,.22),`props/dumped/bag/side`,r),this.scene.add(this.makeStaticProps()),this.keeper=new pm,this.keeper.root.position.set(0,0,2),this.scene.add(this.keeper.root),Gd(this.renderer),Jf({load:ef}),Om(this.keeper,this.sun),this.mouse=new q(new co(.05,.1,4,6),QS(7234136,.8)),this.mouse.rotation.z=Math.PI/2,this.scene.add(this.mouse),this.ropeRail=this.bridge.getObjectByName(`rope`),this.effects.attachKeeper(this.keeper),this.effects.setFoamRocks(t_(this.rockSpots,oC).rocks),this.loadPR4aMeshes(),this.loadPR4bBushes(),this.loadAmbientGuests(),this.ch5=new my,this.mosquitoes=new Ux,this.creekLife=new Bx(this.renderer.extensions.has(`WEBGL_multi_draw`)),this.scene.add(this.creekLife.group,this.mosquitoes.mesh),this.ch5.mount(this.scene,(e,t)=>Eg(e,t,1),e=>zg(e,1)),this.addCh5Anchors(),this.craftProps.mount(this.scene,this.terrain)}addStatic(e,t,n){oS(e,aS[t]),e.translate(n.x,n.y,n.z),this.staticParts.push(e)}makeStaticProps(){let e=uS(hS(this.staticParts),(e,t)=>this.heightAt(e,t,0));this.staticParts=[];let t=gp(16777215,{exclusive:!0,maps:{...iS}});t.vertexColors=!0;let n=new q(e,t);return n.name=`props-static`,n.receiveShadow=!0,n}loadPR4bBushes(){qd(aC).then(e=>{let t=[];for(let n of[`bushA`,`bushB`]){let r=e.scene.getObjectByName(n);if(!r?.isMesh)throw Error(`vegetation.glb is missing ${n}`);t.push(sC(r.geometry))}this.buildBushes(t)}).catch(e=>console.warn(`[world] ${aC} failed; keeping placeholder bush cards`,e))}addCh5Anchors(){xv.forEach(e=>{if(!e.stand||!e.id.startsWith(`TRAP_`))return;let t=Number(e.id.slice(-1))-1,n=new Un;n.position.set(-e.stand.lat,0,e.stand.along),n.name=`CH5_STAND_${t}`,this.anchors.set(n.name,n),this.scene.add(n)});for(let[e,t]of[[`BUCKET_S0`,`CH5_BUCKET`],[`CRATE_S0`,`CH5_CRATE`]]){let n=Ev(e),r=new Un;r.position.set(-n.lat,0,n.along),r.name=t,this.anchors.set(t,r),this.scene.add(r)}}ambient=new Ex({groundAt:(e,t)=>Eg(e,t,this.lastRoute<0?0:this.lastRoute),creekX:(e,t)=>-Gh(e,t),trailX:e=>-Mh(e).lat,keepOut:[...jg.map(e=>({x:-e.lat,z:e.along,r:2.5})),...Mg.filter(e=>e.kind===`nest`).map(e=>({x:-e.lat,z:e.along,r:3})),...xv.map(e=>({x:-e.lat,z:e.along,r:3})),...wv().filter((e,t)=>t===0||t===2||t===4).map(e=>({x:-e.lat,z:e.along,r:1.5})),...Tv.map(e=>({x:-e.lat,z:e.along,r:1.5}))],waterHalf:Ig,zMin:5,zMax:95});chapterT=0;chapter=1;loadAmbientGuests(){this.scene.add(this.ambient.group);let e=e=>qd(e).then(t=>{let n=null;if(t.scene.updateMatrixWorld(!0),t.scene.traverse(e=>{!n&&e.isMesh&&(n=e)}),!n)throw Error(`${e} has no mesh`);return n}).catch(t=>(console.warn(`[world] ${e} failed; ambient guest not placed`,t),null));Promise.all([e(sx.songbird),e(sx.skimmer)]).then(([e,t])=>this.ambient.setMeshes(e,t))}syncSettle(e,t,n){let r=tS(nS(e),e),i=Uv(e.creekLifeT,r.chapter,t,e.ch5Settled);e.creekLifeT=i.creekLifeT,e.ch5Settled=i.ch5Settled,this.chapter=e.paradiseSettled?10:r.chapter,this.chapter>=5&&(e.mosq=Bv(e.creekLifeT,e.paradiseSettled)),this.ch5.setOpen(this.chapter>=5);for(let t=0;t<3;t++){let n=e.traps[t]??0;this.ch5.setTrapState(t,n,n===1)}this.ch5.update(t);let a=this.keeper.root.position,o=!1;for(let e=0;e<3;e++){let t=this.anchors.get(`CH5_STAND_${e}`);if(!t)continue;let n=t.position.x-a.x,r=t.position.z-a.z;n*n+r*r<4&&(o=!0)}let s=e.creekRouteT;this.creekLife.update(t,{creekLifeT:e.creekLifeT,reducedMotion:this.reduced,camPos:this.camera.position,waterY:e=>zg(e,s),groundY:(e,t)=>Eg(e,t,s),creekX:e=>-Gh(e,s),traps:e.traps,trapPose:e=>this.ch5.trapPose(e),onStand:o}),this.mosquitoes.update(t,{mosq:this.chapter>=5?e.mosq:0,reducedMotion:this.reduced,keeperPos:{x:a.x,y:a.y,z:a.z},camPos:this.camera.position,time:n})}syncAmbient(e,t){this.chapterT-=t,this.chapterT<=0&&(this.chapterT=.5,this.chapter=e.paradiseSettled?10:$x(e,tS(nS(e),e)),this.ambient.setBirdCount(cx(this.chapter,e.paradiseSettled)));let n=this.keeper.root.position,r=e.creekRouteT;this.ambient.update(t,{chapter:this.chapter,pondT:e.pondT,creekRouteT:r,reducedMotion:this.reduced,keeperPos:{x:n.x,z:n.z},camPos:this.camera.position,waterHeightAt:e=>zg(e.z,r),paradise:e.paradiseSettled})}loadPR4aMeshes(){qd(rC).then(async e=>{let{mergeGeometries:t}=await o(async()=>{let{mergeGeometries:e}=await import(`./BufferGeometryUtils-CCK58UVw.js`);return{mergeGeometries:e}},[]),n=new Map;e.scene.traverse(e=>{let t=e;t.isMesh&&n.set(t.name,sC(t.geometry))});let r=n.get(`rockA`);r&&mS(r);let i=t(this.rockSpots.map(e=>n.get(e.variant).clone().applyMatrix4(e.matrix)));if(!i)throw Error(`rock merge failed`);let a=new q(i,gp(16777215,{maps:{...iS}}));a.name=`rocks-merged`,a.castShadow=!0,a.receiveShadow=!0,this.scene.remove(this.rockFallback),this.scene.add(a)}).catch(e=>console.warn(`[world] ${rC} failed; keeping placeholder rocks`,e)),qd(iC).then(e=>{let t=QS(9073494,.88),n=QS(12892324,.8),r=e.scene.clone();r.position.set(0,0,50);let i=[];if(r.traverse(e=>{let r=e;if(!r.isMesh)return;r.material=r.name===`rope`?n:t,r.castShadow=r.name===`frame`||r.name.startsWith(`plank`),r.receiveShadow=!0;let a=[`plank1`,`plank2`,`plank3`].indexOf(r.name);a>=0&&(i[a]=r),(a>=0||r.name===`rope`)&&(r.visible=!1)}),i.length!==3||!r.getObjectByName(`rope`)||!r.getObjectByName(`broken`))throw Error(`bridge.glb is missing plank1-3, rope or broken`);this.bridge.clear(),this.bridge.add(r),this.planks=i,this.ropeRail=r.getObjectByName(`rope`)}).catch(e=>console.warn(`[world] ${iC} failed; keeping placeholder bridge`,e))}setSize(e,t){this.camera.aspect=Math.max(.1,e/Math.max(1,t)),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}startDeferredTextures(){qy(this.terrain.material,{renderer:this.renderer,camera:this.camera,scene:this.scene,geometry:this.terrain.geometry})}setReduced(e){this.reduced=e,this.keeper.setReduced(e),this.effects.setReduced(e),this.ambient.setReduced(e),$y(this.terrain.material,{reduced:e})}heightAt(e,t,n=0){return Eg(e,t,n)}deckY(e,t,n){return Hg(e,t,n.placedPlanks,n.bridgeWalkable)?km:this.heightAt(e,t,n.creekRouteT)}blocked(e,t,n){if(t<-1||t>103)return!0;let r=Mh(Math.min(100,Math.max(0,t))),i=-e;if(Math.abs(i-r.lat)>8.5||n.brushA<.85&&t>7.05&&t<9.35&&Math.abs(e+Mh(t).lat)<1.4||n.brushB<.85&&n.jobs.J1.phase!==`done`&&n.jobs.J1.phase!==`settle`&&t>15.05&&t<17.35&&Math.abs(e+Mh(t).lat)<1.4||t>25.2&&n.jobs.J1.phase!==`done`&&n.jobs.J1.phase!==`settle`)return!0;let a=t>47.8&&t<52.2,o=Ug(e,t,n.placedPlanks,n.bridgeWalkable);if(a&&!o||t>55.2&&!n.bridgeWalkable||t>90.2&&n.jobs.J6.phase!==`done`&&n.jobs.J6.phase!==`settle`)return!0;let s=-Gh(t,n.creekRouteT);return Math.abs(e-s)<.55&&t>6&&t<94&&!o&&!YS(e,t)&&!yg(e,t)}tryMove(e,t,n,r){this.blocked(t,n,r)?this.blocked(t,e.z,r)?this.blocked(e.x,n,r)||(e.z=n):e.x=t:(e.x=t,e.z=n),e.y=this.deckY(e.x,e.z,r)}isWet(e,t,n,r,i=n.pondT){let a=n.creekRouteT;return Wg({z:t,dc:Math.abs(e- -Gh(t,a)),groundY:this.heightAt(e,t,a),footY:r??this.deckY(e,t,n),onDeck:Hg(e,t,n.placedPlanks,n.bridgeWalkable),bridgeBuilt:n.bridgeWalkable||n.placedPlanks>0,depth:Og(e,t,a,i).depth})}fxWet(e,t,n,r){return this.isWet(e,t,n,r)?this.isWet(e,t,n,r,0)?!0:xh(e,t,this.pondShown??ah(n.pondT,this.reduced)):!1}lastRoute=-1;lastRouteWrite=-1/0;sync(e,t,n,r=!1){let i=e.creekRouteT,a=i<=0||i>=1;(this.lastRoute<0||Math.abs(i-this.lastRoute)>.002&&(a||t-this.lastRouteWrite>=.08))&&(this.lastRoute<0&&this.keeper.requestGroundSnap(),this.writeTerrain(i),PS(this.water.geometry,i),this.lastRoute=i,this.lastRouteWrite=t),this.writeWater(i,t,e),this.writePonds(e,t,n),this.syncProps(e,t,n),this.tickBits(n,t),this.effects.update(n,t,i),this.syncSettle(e,n,t),this.syncAmbient(e,n),this.syncKeeperGround(e,n,r);let o=this.saturation(e);this.applySat(o)}syncKeeperGround(e,t,n=!1){let r=this.keeper,{x:i,z:a}=r.root.position,o=this.lastRoute>=0?this.lastRoute:e.creekRouteT,s=null,c=0;if(!Hg(i,a,e.placedPlanks,e.bridgeWalkable)){let e=this.terrain.geometry,t=qb(e,i,a);if(t){let n=e.getAttribute(`position`);s=n.getY(t.indices[0])*t.weights.x+n.getY(t.indices[1])*t.weights.y+n.getY(t.indices[2])*t.weights.z,c=this.heightAt(i,a,o)}}r.updateGroundOffset(s,c,t,n||r.holdingKneel)}saturation(e){if(this.qaSat!==null)return this.qaSat;let t=0;e.jobs.J1.phase===`done`&&e.jobs.J2.phase===`done`&&e.jobs.J3.phase===`done`&&t++,e.bridgeWalkable&&e.wattle&&t++,e.jobs.J6.phase===`done`&&e.creekOnNewRoute&&t++,e.jobs.J8.phase===`done`&&t++;let n=Math.min(.14,t*.035);return e.paradiseSettled&&(n=.15),n}showGhost(e,t){this.effects.showGhost(e,t)}pulse(e){this.effects.pulse(e)}bloom(e){this.effects.bloom(e)}craftCluster(e,t,n=!1){let r=yy[e];return this.effects.craftCluster(e,{x:r.x,y:r.y,z:r.along},{restored:n,trailLat:e=>Mh(e).lat,heightAt:(e,n)=>Eg(e,n,t)})}triggerCraftUnlock(e){this.craftProps.triggerUnlock(e,this.reduced)}chip(e){this.effects.chip(e)}ripple(e,t,n){this.effects.ripple(e,t,n)}splash(e,t,n,r){return this.effects.splash(e,t,n,r)}setWet(e,t,n,r){this.effects.setWet(e,t,n,r)}fx(){return this.effects.fxInfo()}waterInfo(){let e=this.water.material,t=e=>`#${e.toString(16).padStart(6,`0`)}`,n=this.effects.waterInfo();return{...n,scrollSpeed:this.water.geometry.userData.scrollSpeed??n.scrollSpeed,bandsIn:`PR3`,material:e.name,type:e.type,colors:{core:t(lp.core),edge:t(lp.edge),murk:t(lp.murk),foam:t(lp.foam)},murkMax:lp.murkMax,foamMax:lp.foamMax,roughness:e.roughness,metalness:e.metalness,opacity:e.opacity,transparent:e.transparent,depthWrite:e.depthWrite,fog:e.fog,fogDensity:this.scene.fog instanceof Qn?this.scene.fog.density:null,envMapIntensity:e.envMapIntensity,uniforms:{uTime:e.uniforms.uTime.value,uClarity:e.uniforms.uClarity.value,uFoam:e.uniforms.uFoam.value},flowNormals:!0,depthBands:n.features.depth,ribbon:this.ribbonInfo()}}ribbonInfo(){let e=this.water.geometry,t=e.getAttribute(`flowSpeed`),n=e.getAttribute(`depth`),r=1/0,i=0,a=0;if(t)for(let e=0;e<t.count;e++)r=Math.min(r,t.getX(e)),i=Math.max(i,t.getX(e));if(n)for(let e=0;e<n.count;e++)a=Math.max(a,n.getX(e));return{source:`terrain/sample.ts wettedSpan`,lfFlowUvMetric:e.userData.lfFlowUvMetric===!0,attributes:[t?`flowSpeed`:null,n?`depth`:null].filter(Boolean),uvY:`m along the flow`,flowSpeedRange:t?[r,i]:null,maxDepth:n?a:null,tris:(e.index?.count??0)/3}}springsInfo(){return this.effects.springsInfo()}freshPlant(e){this.plantAge[e]=0}anchor(e){return this.anchors.get(e)??null}applySat(e){if(Math.abs(e-this.sat)<1e-4)return;this.sat=e;let t=new G(15255968);this.hemi.color.copy(this.baseHemi).lerp(t,e*.8),this.hemi.groundColor.copy(this.baseGround).lerp(new G(15391940),e),this.sun.intensity=1.15+e*1.1,this.fog.density=.02*(1-Math.min(.4,e*2.2)),this.fog.color.set(11124152).lerp(new G(14997444),e),this.renderer.toneMappingExposure=.92+e*.45}syncProps(e,t,n){let r=(e,t)=>{let n=this.props.get(e);n&&(n.visible=t)},i=this.props.get(`brushA`),a=this.props.get(`brushB`);i&&(i.visible=e.brushA<.98,ZS(i,1-e.brushA)),a&&(a.visible=e.brushB<.98,ZS(a,1-e.brushB));let o=this.props.get(`pile0`);o&&o.scale.setScalar(.3+e.brushA+e.brushB+e.foliage);for(let t of[`bottle`,`bag`,`bucket`,`can`]){let n=e.carried?.id===t,i=e.binned.includes(t);r(t,!n&&!i)}for(let t of[`board1`,`board2`,`board3`,`rope`]){let n=e.carried?.id===t,i=e.staged.includes(t),a=t.startsWith(`board`)?Number(t.slice(5))<=e.placedPlanks:e.ropeTied;r(t,!n&&!a);let o=this.props.get(t);if(o&&i&&!a&&!n){let e=this.anchors.get(`STAGE_S0`),n=[`board1`,`board2`,`board3`,`rope`].indexOf(t);o.position.set(e.position.x+n*.18,e.position.y+.08+n*.06,e.position.z),o.rotation.set(0,.2,0)}else if(o&&!i&&!n&&!a){let e=this.anchors.get(`DEBRIS_BOARDS`),n=[`board1`,`board2`,`board3`,`rope`].indexOf(t);o.position.set(e.position.x+(n-1)*.35,e.position.y+.06,e.position.z+n*.08),o.rotation.set(.1,n,.4)}}this.planks.forEach((t,n)=>{t.visible=n<e.placedPlanks}),this.bridge.traverse(t=>{t.name===`rope`&&(t.visible=e.ropeTied)});let s=this.bridge.getObjectByName(`broken`);s&&(s.visible=e.placedPlanks<1),r(`wattle`,e.wattle);let c=this.props.get(`stakes`);c&&(c.visible=e.stakeHits>0),c&&(c.scale.y=Math.max(.2,e.stakeHits/4)),r(`invA`,e.invA<3),r(`invB`,e.invB<3);let l=this.props.get(`invPile`);l&&(l.visible=e.invA>=3||e.invB>=3),l&&l.scale.setScalar(.4+(e.invA>=3?.6:0)+(e.invB>=3?.6:0));for(let t of[`stone1`,`stone2`,`stone3`]){let n=Number(t.slice(5));r(t,e.carried?.id!==t&&n>e.plug)}let u=this.props.get(`plug`);u&&(u.visible=e.plug>0,u.scale.setScalar(.4+e.plug*.35));for(let r of[`BED_S3_A`,`BED_S3_B`,`BED_S3_C`]){let i=this.props.get(r),a=e.beds.includes(r);if(i){if(i.visible=a,a){this.plantAge[r]??(this.plantAge[r]=8),this.plantAge[r]+=n;let e=wp(this.plantAge[r]),a=Tp(t,r.length*3,this.reduced);i.scale.setScalar(Math.max(.05,e)),i.position.x+=0,i.rotation.z=a*4}else this.plantAge[r]=0}}for(let t of[`postA`,`postB`,`postC`]){let n=t===`postA`?`MARK_S1_A`:t===`postB`?`MARK_S1_B`:`MARK_S3_A`,r=this.props.get(t);if(!r)continue;let i=e.carried?.id===t,a=e.marks.includes(n);r.visible=!i;let o=a?this.anchors.get(n):this.anchors.get(`POST_CACHE2`);if(!i){let e=[`postA`,`postB`,`postC`].indexOf(t);r.position.set(o.position.x+(a?0:(e-1)*.2),o.position.y,o.position.z)}}let d=this.props.get(`log`);if(d){let t=e.carried?.id===`log`;if(d.visible=!t,e.cutThrough&&!t){let e=this.anchors.get(`CUT_PATH`);d.position.copy(e.position),d.rotation.y=.6}}r(`foliage`,e.foliage<.95);let f=this.props.get(`foliage`);if(f&&f.scale.setScalar(1-e.foliage*.85),e.carried){let t=this.props.get(e.carried.id),n=e.carried.hand===`two`?this.keeper.socketTwo:this.keeper.socketR;t&&(t.visible=!0,n.updateWorldMatrix(!0,!1),t.position.setFromMatrixPosition(n.matrixWorld),t.quaternion.setFromRotationMatrix(n.matrixWorld))}let p=this.anchors.get(`PEST_SPAWN_S0`),m=this.anchors.get(`PEST_SAFE_S0`);e.mouse===`safe`?this.mouse.position.copy(m.position):e.whisperSeen.mouseGo?(this.mouseT=Math.min(1,this.mouseT+n/(this.reduced?.4:1.5)),this.mouse.position.lerpVectors(p.position,m.position,this.mouseT),this.mouseT>=1&&(e.mouse=`safe`)):(this.mouseT=0,this.mouse.position.copy(p.position)),this.mouse.position.y+=.06;let h=this.props.get(`binFill0`),g=this.props.get(`binFill2`);h&&(h.scale.y=.15+e.binned.filter(e=>e!==`can`).length*.22),g&&(g.scale.y=e.binned.includes(`can`)?.45:.05);for(let e of Mg){let n=this.props.get(`leave-${e.id}`);n&&!this.reduced&&(n.rotation.z=Tp(t,e.along,!1)*2)}}tickBits(e,t){let n=this.motes.geometry.getAttribute(`position`);for(let t=0;t<12;t++){let r=n.getY(t)+e*.05;r>3&&(r=.4),n.setY(t,r)}n.needsUpdate=!0}makeTerrain(){let e=yb(Kb(Gb()?Cb:Sb,0),{textures:`deferred`});return e.name=`terrain`,Zb(e)}writeTerrain(e){let t=this.terrain.geometry;Xb(t,e),t.computeBoundingBox(),t.computeBoundingSphere(),this.craftProps.snapToTerrain()}makeWater(){let e=dp(),t=new q(NS(0),e);return t.name=`water`,t.frustumCulled=!1,t.renderOrder=2,t}writeWater(e,t,n){let r=this.water.material.uniforms;r.uTime.value=t,r.uClarity.value=.12+e*.78+(n.paradiseSettled?.1:0),r.uFoam.value=(this.reduced,1)}writePonds(e,t,n){this.pondShown=Ch(this.pondShown,ah(e.pondT,this.reduced),n);let r=.12+e.creekRouteT*.78+(e.paradiseSettled?.1:0);qS(this.ponds,this.pondShown,this.reduced?0:t,r)}pondInfo(e){let t=this.pondShown??ah(e.pondT,this.reduced),n=this.ponds.geometry;return{pondT:e.pondT,levels:[...t],sheetVisible:this.ponds.visible,p1Alpha:vh(t[0])*0,p1SheetAlpha:vh(t[0]),draws:+!!this.ponds.visible,tris:(n.index?.count??0)/3,castShadow:this.ponds.castShadow,receiveShadow:this.ponds.receiveShadow}}makeFarArc(){let e=new q(new uo(400,400,28,24,1,!0,Math.PI*.85,Math.PI*.4),QS(10136488,1));return e.position.set(0,6,40),e}makeBridge(){let e=new Wn,t=QS(9073494,.88);for(let[n,r]of[[47.6,-.9],[47.6,.9],[52.4,-.9],[52.4,.9]]){let i=new q(new uo(.08,.1,1.5,6),t);i.position.set(r,.7,n),i.castShadow=!0,e.add(i);let a=new q(new so(.08,.08,1.3),t);a.position.set(r*.5,.35,(n+50)/2),a.lookAt(0,.35,50),e.add(a)}for(let n=0;n<3;n++){let r=new q(new so(2.1,.08,.7),t);r.position.set(0,.55,49+n),r.castShadow=!0,r.visible=!1,e.add(r),this.planks.push(r)}let n=new q(new uo(.02,.02,4.6,5),QS(12892324,.8));n.rotation.x=Math.PI/2,n.position.set(.85,.95,50),n.name=`rope`,n.visible=!1,e.add(n);let r=n.clone();r.position.x=-.85,e.add(r);let i=new q(new so(1.4,.08,.55),t);return i.position.set(.7,.15,49.2),i.rotation.set(.5,.4,.8),i.name=`broken`,e.add(i),e}makeSockets(){for(let e of jg){let t=new Un;t.position.copy(Pg(e.along,e.lat,e.y)),t.name=e.id,this.anchors.set(e.id,t),this.scene.add(t)}}makeJobProps(){let e=(e,t,n,r=0)=>{let i=this.anchors.get(n);i&&t.position.set(i.position.x,i.position.y+r,i.position.z),this.props.set(e,t),this.scene.add(t)},t=(e,t)=>{e.position.y=this.heightAt(e.position.x,e.position.z,0)+t},n=e=>e*.795-.02,r=$S(`brushA`,.7,!0);r.scale.set(2.8,1,2.2),e(`brushA`,r,`BRUSH_S0_A`,.05);let i=$S(`brushB`,.7,!0);i.scale.set(2.2,1,1.8),e(`brushB`,i,`BRUSH_S0_B`,.05);let a=$S(`pile0`,.6);e(`pile0`,a,`BRUSH_S0_A`,.1),a.position.x+=1.4,e(`bottle`,new q(new uo(.05,.06,.22,7),QS(8030856,.45)),`TRASH_S0_1`,.1),e(`bag`,new q(new so(.28,.16,.18),QS(9077880,.95)),`TRASH_S0_2`,.08),e(`bucket`,new q(new uo(.12,.1,.18,8),QS(7240312,.7)),`TRASH_S0_BKT`,.1),e(`can`,new q(new uo(.05,.05,.14,8),QS(9078140,.55)),`TRASH_S2_1`,.08),t(this.props.get(`can`),.06),this.props.set(`bin0`,this.binAt(`BIN_S0`,`binFill0`)),this.props.set(`bin2`,this.binAt(`BIN_S2`,`binFill2`));for(let t of[`board1`,`board2`,`board3`])e(t,new q(new so(1.05,.06,.22),QS(9073494,.86)),`DEBRIS_BOARDS`,.08);e(`rope`,new q(new vo(.16,.03,6,10),QS(12892324,.85)),`DEBRIS_BOARDS`,.12),e(`wattle`,new q(new so(1.4,.28,.18),QS(8022600,.92)),`ARMOR_S1`,.15);let o=new Wn;for(let e of[-.45,.45]){let t=new q(new uo(.03,.04,.7,5),QS(6969920,.9));t.position.set(e,.35,0),o.add(t)}e(`stakes`,o,`ARMOR_S1`,0),e(`invA`,$S(`invA`,1.5),`INV_S2_A`,.5),e(`invB`,$S(`invB`,1.2),`INV_S2_B`,.45),e(`invPile`,$S(`invPile`,.5),`INV_S2_A`,.1);for(let e of[`invA`,`invB`,`invPile`])t(this.props.get(e),0);for(let r of[`stone1`,`stone2`,`stone3`])e(r,new q(new po(.16,0),QS(JS.rock,.9)),`STONE_PILE`,.12),t(this.props.get(r),n(.16));e(`plug`,new q(new po(.35,0),QS(JS.wet,.85)),`FLOW_BLOCK_S1`,.1);for(let[t,n]of Object.entries({BED_S3_A:7049064,BED_S3_B:5139016,BED_S3_C:8030808})){let r=new Wn,i=[];for(let e=0;e<5;e++){let t=.35+e%3*.06,n=new ho(.08,t);n.translate(0,t/2,0),n.rotateZ(-qt.degToRad(12+e*5)),n.rotateY(e/5*Math.PI*2),i.push(n)}let a=new q(hS(i),QS(4089924,.8)),o=new q(new _o(.16,7,6),QS(n,.85));o.position.y=.48,r.add(a,o),e(t,r,t,0),r.visible=!1}for(let t of[`postA`,`postB`,`postC`])e(t,new q(new uo(.05,.06,.7,6),QS(6969920,.9)),`POST_CACHE2`,.35);e(`log`,new q(new uo(.1,.12,1.1,6),QS(6968128,.9)),`CUT_LOG`,.1),e(`foliage`,$S(`foliage`,1.8),`FOL_S1_R`,.7),t(this.props.get(`foliage`),0);for(let r of Mg){let i=r.kind===`moss`?JS.moss:r.kind===`duff`?6048312:r.kind===`cobble`?JS.rock:6969928,a=new q(r.kind===`cobble`?new po(.16,0):new _o(.18,6,5),QS(i,.92));e(`leave-${r.id}`,a,r.id in this.anchors?r.id:`BRUSH_S0_A`,.05),a.position.copy(Pg(r.along,r.lat,r.y)),r.kind===`cobble`&&t(a,n(.16))}}binAt(e,t){let n=new Wn,r=this.anchors.get(e);n.position.copy(r.position);let i=[[0,.22,.5,.04],[0,-.22,.5,.04],[.24,0,.04,.44],[-.24,0,.04,.44]],a=e===`BIN_S0`?0:4;i.forEach(([e,t,n,i],o)=>this.addStatic(new so(n,.42,i),`props/bin/s${a+o}`,r.position.clone().add(new V(e,.21,t))));let o=new q(new so(.36,.3,.3),QS(4867390,.95));return o.position.y=.08,o.scale.y=.1,o.name=t,n.add(o),this.props.set(t,o),this.scene.add(n),n}scatterDressing(){let e=new Kr,t=[];for(let e=0;e<3;e++){let n=new ho(.9,1.1);oS(n,aS[`props/foliage/card${e%3+1}`]),n.rotateY(e*Math.PI/3),t.push(n)}let n=tC(t);e.copy(n),this.buildBushes([e]),this.rockSpots=e_(Mh,oC),this.rockFallback=new Wn,this.rockSpots.forEach((e,t)=>{let n=new q(new po(.28+t%3*.08,0),QS(t%2?JS.rock:JS.wet,.9));n.position.setFromMatrixPosition(e.matrix).y+=.1,n.castShadow=!0,n.receiveShadow=!0,this.rockFallback.add(n)}),this.scene.add(this.rockFallback)}buildBushes(e){let t=r_(Mh,(e,t)=>this.heightAt(e,t,0)),n=e.every(e=>e.hasAttribute(`swayWeight`)),r=gp(16777215,{foliage:!0,maps:{...iS},sway:{class:`bush`,height:n?1.3:1.1,weights:n?`attribute`:`height`}}),i=this.renderer.extensions.has(`WEBGL_multi_draw`),a=new Un,o=e.map(e=>fS(e)),s=0,c=(t,n=s++)=>{let r=e.length>1?o[n%e.length]:[];return a.position.set(t.x,t.y,t.z),a.scale.setScalar(t.scale),a.rotation.set(0,t.rotY+pS(t.rotY,r),0),a.updateMatrix(),a.matrix},l;if(i){let n=0,i=0;for(let t of e)n+=t.getAttribute(`position`).count,i+=t.index?.count??0;let a=new ja(t.length,n,i,r),o=e.map(e=>a.addGeometry(e));t.forEach((e,t)=>a.setMatrixAt(a.addInstance(o[t%o.length]),c(e,t))),a.sortObjects=!1,a.castShadow=!0,a.customDepthMaterial=eC(r),l=a}else{let n=new Wn;e.forEach((i,a)=>{let o=t.map((e,t)=>[e,t]).filter(([,t])=>t%e.length===a),s=new oa(i,r,o.length);o.forEach(([e,t],n)=>s.setMatrixAt(n,c(e,t))),s.castShadow=!0,s.customDepthMaterial=eC(r),n.add(s)}),l=e.length===1?n.children[0]:n}l.name=i?`bushes-batched`:`bushes-instanced`,this.bushMesh&&this.scene.remove(this.bushMesh),this.bushMesh=l,this.scene.add(l)}makeMotes(){let e=new Float32Array(36);for(let t=0;t<12;t++)e[t*3]=(Math.random()-.5)*6,e[t*3+1]=.5+Math.random()*2,e[t*3+2]=Math.random()*20;let t=new Kr;return t.setAttribute(`position`,new K(e,3)),new Za(t,new Ka({color:15261904,size:.04,transparent:!0,opacity:.35,depthWrite:!1}))}socketList(){return jg}};function ZS(e,t){e.traverse(e=>{let n=e.material;n&&`opacity`in n&&(n.transparent=!0,n.opacity=t)})}function QS(e,t){return Cp(e,t,`world`)}function $S(e,t,n=!1){let r=t=>aS[`props/${e}/card${t}`],i=gp(16777215,{foliage:!0,maps:{...iS},exclusive:n}),a=new q(dS(t,[r(1),r(2),r(3)]),i);return a.name=e,a}function eC(e){return new jo({depthPacking:nt,map:e.map,alphaTest:e.alphaTest,side:2})}function tC(e){let t=0,n=0;for(let r of e){let e=r.getAttribute(`position`).count;t+=e,n+=r.index?r.index.count:e}let r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*2),o=Array(n),s=0,c=0;for(let t of e){let e=t.getAttribute(`position`),n=t.getAttribute(`normal`),l=t.getAttribute(`uv`);for(let t=0;t<e.count;t++)r[(s+t)*3]=e.getX(t),r[(s+t)*3+1]=e.getY(t),r[(s+t)*3+2]=e.getZ(t),i[(s+t)*3]=n.getX(t),i[(s+t)*3+1]=n.getY(t),i[(s+t)*3+2]=n.getZ(t),l&&(a[(s+t)*2]=l.getX(t),a[(s+t)*2+1]=l.getY(t));if(t.index)for(let e=0;e<t.index.count;e++)o[c++]=t.index.getX(e)+s;else for(let t=0;t<e.count;t++)o[c++]=t+s;s+=e.count}let l=new Kr;return l.setAttribute(`position`,new K(r,3)),l.setAttribute(`normal`,new K(i,3)),l.setAttribute(`uv`,new K(a,2)),l.setIndex(o),l}function nC(){let e=typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches,t=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);return e||t?1.5:2}var rC=`/life-formed-play/models/life-formed/rocks.glb`,iC=`/life-formed-play/models/life-formed/bridge.glb`,aC=`/life-formed-play/models/life-formed/vegetation.glb`,oC={y:(e,t)=>Og(e,t,0).y,normal:(e,t)=>Og(e,t,0).normal,ws:(e,t)=>Og(e,t,0).ws};function sC(e){let t=new Kr;for(let n of[`position`,`normal`,`uv`]){let r=e.getAttribute(n);if(!r)continue;let i=new Float32Array(r.count*r.itemSize);for(let e=0;e<r.count;e++)for(let t=0;t<r.itemSize;t++)i[e*r.itemSize+t]=r.getComponent(e,t);t.setAttribute(n,new K(i,r.itemSize))}let n=e.getAttribute(`_swayweight`)??e.getAttribute(`swayWeight`);if(n){let e=new Float32Array(n.count);for(let t=0;t<n.count;t++)e[t]=n.getX(t);t.setAttribute(`swayWeight`,new K(e,1))}return e.index&&t.setIndex(Array.from(e.index.array)),t}var cC=3.5,lC=.3,uC=.85,dC=1.2,fC=.42,pC=.06;function mC(e){return e===`touch`?40:32}function hC(e){return e.o2GlyphRetired===!0||e.successfulInteracts>=3}function gC(e,t,n){return hC(e)||n||t==null?!1:t<=cC}function _C(e,t){return!t||hC(e)?!1:(e.successfulInteracts=Math.min(3,e.successfulInteracts+1),e.successfulInteracts>=3&&(e.o2GlyphRetired=!0,!0))}var vC=[`act`,`prepare`,`done`,`settle`];function yC(e,t){return t.some(t=>{let n=e[t];return!!n&&(vC.includes(n.phase)||n.stepsDone>0)})}function bC(e,t,n){let r=uC/lC*n;return t?Math.min(uC,e+r):Math.max(0,e-r)}function xC(e,t){return t?1:1+pC*Math.sin(e/2*Math.PI*2)}function SC(e,t){let n=`#D4A574`;if(e.lineWidth=9,e.strokeStyle=n,e.fillStyle=`rgba(244, 236, 220, 0.9)`,e.beginPath(),t===`touch`?e.arc(64,64,48,0,Math.PI*2):t===`gamepad`?e.arc(64,64,50,0,Math.PI*2):e.roundRect(14,14,100,100,22),e.fill(),e.stroke(),t===`touch`){e.fillStyle=n,e.beginPath(),e.arc(64,64,18,0,Math.PI*2),e.fill();return}e.fillStyle=`#5a4632`,e.font=`600 64px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t===`gamepad`?`A`:`E`,64,68)}var CC=[`J1`,`J2`,`J3`,`J4`,`J5`,`J6`,`J7`,`J8`,`J9`,`J10`,`J11`,`J12`,`cutThrough`],wC=[`J1`,`J2`,`J4`,`J5`,`J6`,`J7`,`J8`],TC=[`J9`,`J10`,`J11`,`J12`],EC=`lifeformed.v1`;function DC(){let e={};for(let t of CC)e[t]={phase:t===`J1`?`discover`:`locked`,stepsDone:0};return e}function OC(){return{v:3,muted:!1,jobs:DC(),carried:null,creekRouteT:0,creekOnNewRoute:!1,bridgeWalkable:!1,paradiseSettled:!1,tutSeen:{walk:!1,act:!1,leave:!1},whisperSeen:{},brushA:0,brushB:0,binned:[],staged:[],placedPlanks:0,ropeTied:!1,stakeHits:0,wattle:!1,invA:0,invB:0,plug:0,notch:0,beds:[],marks:[],mouse:`path`,foliage:0,cutThrough:!1,successfulInteracts:0,o2GlyphRetired:!1,traps:[0,0,0],bucket:`none`,creekLifeT:0,mosq:.55,ch5Settled:!1,pondT:1,craft:wy()}}function kC(e){return e===`locked`||e===`discover`||e===`prepare`||e===`act`||e===`settle`||e===`done`}function AC(e){return JSON.parse(JSON.stringify(e))}function jC(e){let t=wC.every(t=>e.jobs[t].phase===`done`),n=TC.length,r=TC.filter(t=>e.jobs[t].phase===`done`).length;return t&&r>=Math.ceil(.5*n)&&e.bridgeWalkable&&e.creekOnNewRoute}function MC(e,t){return e.jobs[t].phase===`done`||e.jobs[t].phase===`settle`}function NC(e,t=0){return typeof e==`number`&&Number.isFinite(e)?e:t}function PC(e){return Array.isArray(e)?e.filter(e=>typeof e==`string`):[]}function FC(){let e=OC();if(typeof localStorage>`u`)return e;try{let t=localStorage.getItem(EC);return t?IC(JSON.parse(t)):e}catch{return e}}function IC(e){let t=OC();if(t.muted=!!e.muted,e.v!==3||!e.jobs||typeof e.jobs!=`object`)return t;let n=e.jobs;for(let e of CC){let r=n[e];if(!r||typeof r!=`object`)continue;let i=r;t.jobs[e]={phase:kC(i.phase)?i.phase:t.jobs[e].phase,stepsDone:NC(i.stepsDone)}}if(e.carried&&typeof e.carried==`object`){let n=e.carried;typeof n.id==`string`&&typeof n.job==`string`&&(n.hand===`two`||n.hand===`side`)&&(t.carried={id:n.id,job:n.job,hand:n.hand})}if(t.creekRouteT=Math.min(1,Math.max(0,NC(e.creekRouteT))),t.creekOnNewRoute=!!e.creekOnNewRoute,t.bridgeWalkable=!!e.bridgeWalkable,t.paradiseSettled=!!e.paradiseSettled,e.tutSeen&&typeof e.tutSeen==`object`){let n=e.tutSeen;t.tutSeen={walk:!!n.walk,act:!!n.act,leave:!!n.leave}}if(e.whisperSeen&&typeof e.whisperSeen==`object`)for(let[n,r]of Object.entries(e.whisperSeen))r&&(t.whisperSeen[n]=!0);return t.brushA=Math.min(1,Math.max(0,NC(e.brushA))),t.brushB=Math.min(1,Math.max(0,NC(e.brushB))),t.binned=PC(e.binned),t.staged=PC(e.staged),t.placedPlanks=NC(e.placedPlanks),t.ropeTied=!!e.ropeTied,t.stakeHits=NC(e.stakeHits),t.wattle=!!e.wattle,t.invA=NC(e.invA),t.invB=NC(e.invB),t.plug=NC(e.plug),t.notch=Math.min(1,Math.max(0,NC(e.notch))),t.beds=PC(e.beds),t.marks=PC(e.marks),t.mouse=e.mouse===`safe`?`safe`:`path`,t.foliage=Math.min(1,Math.max(0,NC(e.foliage))),t.cutThrough=!!e.cutThrough,t.successfulInteracts=Math.max(0,Math.floor(NC(e.successfulInteracts))),t.o2GlyphRetired=!!e.o2GlyphRetired,Array.isArray(e.traps)&&e.traps.length===3&&(t.traps=e.traps.map(e=>e===1||e===2?e:0)),(e.bucket===`carried`||e.bucket===`crated`)&&(t.bucket=e.bucket),t.creekLifeT=Math.min(1,Math.max(0,NC(e.creekLifeT))),typeof e.mosq==`number`&&Number.isFinite(e.mosq)&&(t.mosq=Math.min(1,Math.max(0,e.mosq))),t.ch5Settled=e.ch5Settled===!0||t.creekLifeT>=1,yC(t.jobs,wC)&&(t.o2GlyphRetired=!0),t.paradiseSettled&&(t.creekRouteT=1,t.creekOnNewRoute=!0,t.bridgeWalkable=!0),t.pondT=ih(e.pondT,t),t.craft=Ty(e.craft),t}function LC(e){return{v:3,muted:e.muted,jobs:e.jobs,carried:e.carried,creekRouteT:e.creekRouteT,creekOnNewRoute:e.creekOnNewRoute,bridgeWalkable:e.bridgeWalkable,paradiseSettled:e.paradiseSettled,tutSeen:e.tutSeen,whisperSeen:e.whisperSeen,brushA:e.brushA,brushB:e.brushB,binned:e.binned,staged:e.staged,placedPlanks:e.placedPlanks,ropeTied:e.ropeTied,stakeHits:e.stakeHits,wattle:e.wattle,invA:e.invA,invB:e.invB,plug:e.plug,notch:e.notch,beds:e.beds,marks:e.marks,mouse:e.mouse,foliage:e.foliage,cutThrough:e.cutThrough,successfulInteracts:e.successfulInteracts,o2GlyphRetired:e.o2GlyphRetired,traps:e.traps,bucket:e.bucket,creekLifeT:e.creekLifeT,mosq:e.mosq,ch5Settled:e.ch5Settled,pondT:e.pondT,craft:Ty(e.craft)}}function RC(e){typeof localStorage<`u`&&localStorage.setItem(EC,JSON.stringify(LC(e)))}var zC={J1:`Clear`,J2:`Carry`,J3:`Carry`,J4:`Build`,J5:`Build`,J6:`Pull`,J7:`Guide`,J8:`Plant`,J9:`Clear`,J10:`Mark`,J11:`Guide`,J12:`Carry`,cutThrough:`Carry`},BC={J2:`Carry what doesn't belong.`,J3:`These boards could cross the water.`,J4:`The toe of the bank is slipping. Stake it, then lay a wattle.`,J5:`The crossing is down. Rebuild it from bank to bank.`,J6:`Invasive plants are crowding the bank. Pull them.`,J7:`Guide the water home.`,J8:`The opened bank is bare. Plant natives above the water.`,J9:`Overgrowth is closing the view. Trim it back.`,J10:`Mark the trail with rock and log so feet stay off the plants.`,J11:`A small one is in the way. Guide it off the path.`,cutThrough:`A cut-through is trampling the new bank. Close it.`},VC=new Map;function HC(){VC.clear()}var UC=!1;function WC(e){UC=e}function GC(e,t){if(e<=0)return 0;if(t)return e;let n=0;for(let t=1;t<=e;t++)n+=t>=3?3:2;return n}var KC=[{id:`bottle`,socket:`TRASH_S0_1`,hand:`side`},{id:`bag`,socket:`TRASH_S0_2`,hand:`side`},{id:`bucket`,socket:`TRASH_S0_BKT`,hand:`side`}],qC=[`board1`,`board2`,`board3`,`rope`],JC=[`stone1`,`stone2`,`stone3`],YC=[{id:`postA`,socket:`MARK_S1_A`},{id:`postB`,socket:`MARK_S1_B`},{id:`postC`,socket:`MARK_S3_A`}],XC=[{id:`BED_S3_A`,species:`reed`},{id:`BED_S3_B`,species:`fern`},{id:`BED_S3_C`,species:`iris`}];function ZC(e,t){return e.includes(t)}function QC(e,t){switch(t){case`J1`:return!0;case`J2`:return e.brushA>=.5||MC(e,`J1`);case`J3`:case`J10`:case`J11`:return MC(e,`J1`);case`J4`:case`J9`:return MC(e,`J2`);case`J5`:return MC(e,`J3`);case`J6`:case`J12`:return MC(e,`J5`);case`J7`:return MC(e,`J4`)&&MC(e,`J5`);case`J8`:return MC(e,`J6`);case`cutThrough`:return MC(e,`J8`);default:return!1}}function $C(e,t){let n=Fg(t);return n===0?!0:n===1?MC(e,`J1`):n===2?e.bridgeWalkable:MC(e,`J6`)}function ew(e,t){if(t===`J11`&&Hv(sw(e),e.creekLifeT)||e.jobs[t].phase===`done`||e.jobs[t].phase===`settle`||!QC(e,t))return!1;let n=tw(e,t);return n?$C(e,Ng(n).along):!1}function tw(e,t){if(e.carried?.job===t){if(t===`J2`)return`BIN_S0`;if(t===`J3`)return`STAGE_S0`;if(t===`J5`)return e.carried.id===`rope`?`ROPE_SOCK`:nw(e.placedPlanks);if(t===`J7`)return`FLOW_BLOCK_S1`;if(t===`J10`)return YC.find(t=>t.id===e.carried?.id)?.socket??`MARK_S1_A`;if(t===`J12`)return`BIN_S2`;if(t===`cutThrough`)return`CUT_PATH`}switch(t){case`J1`:return e.brushA<1||!e.whisperSeen.j1upA?`BRUSH_S0_A`:`BRUSH_S0_B`;case`J2`:return KC.find(t=>!ZC(e.binned,t.id))?.socket??`BIN_S0`;case`J3`:return qC.find(t=>!ZC(e.staged,t))?`DEBRIS_BOARDS`:`STAGE_S0`;case`J4`:return`ARMOR_S1`;case`J5`:return!e.carried&&e.placedPlanks>0&&e.jobs.J5.stepsDone<GC(e.placedPlanks,UC)?nw(e.placedPlanks-1):e.placedPlanks<3?ZC(e.staged,`board${e.placedPlanks+1}`)?`STAGE_S0`:nw(e.placedPlanks):e.ropeTied?`ROPE_SOCK`:ZC(e.staged,`rope`)?`STAGE_S0`:`ROPE_SOCK`;case`J6`:return e.invA<3?`INV_S2_A`:`INV_S2_B`;case`J7`:return e.plug<3?e.carried?`FLOW_BLOCK_S1`:`STONE_PILE`:`REROUTE_DIG_S2`;case`J8`:return XC.find(t=>!ZC(e.beds,t.id))?.id??`BED_S3_A`;case`J9`:return`FOL_S1_R`;case`J10`:return e.carried?.job===`J10`?YC.find(t=>t.id===e.carried?.id)?.socket??`MARK_S1_A`:e.marks.length>=2?null:YC.find(t=>!ZC(e.marks,t.socket)&&$C(e,Ng(t.socket).along))?`POST_CACHE2`:null;case`J11`:return`PEST_SPAWN_S0`;case`J12`:return ZC(e.binned,`can`)?`BIN_S2`:`TRASH_S2_1`;case`cutThrough`:return e.carried?`CUT_PATH`:`CUT_LOG`;default:return null}}function nw(e){return e<=0?`PLANK_SOCK_1`:e===1?`PLANK_SOCK_2`:`PLANK_SOCK_3`}function rw(e,t){switch(t){case`J1`:return e.brushA<1||!e.whisperSeen.j1upA;case`J2`:return KC.some(t=>!ZC(e.binned,t.id));case`J3`:return qC.some(t=>!ZC(e.staged,t));case`J4`:return e.stakeHits<4||!e.wattle;case`J5`:return e.placedPlanks<3||!e.ropeTied;case`J6`:return e.invA<3||e.invB<3;case`J7`:return e.plug<3||e.notch<1;case`J8`:return XC.some(t=>!ZC(e.beds,t.id));case`J9`:return e.foliage<1||!e.whisperSeen.j9up;case`J10`:return e.marks.length<2;case`J11`:return e.mouse!==`safe`;case`J12`:return!ZC(e.binned,`can`);case`cutThrough`:return!e.cutThrough;default:return!1}}function iw(e,t,n,r,i,a,o){return{kind:`once`,clip:e,dur:t,earcon:n,socket:r,bend:i,apply:a,chain:o}}function aw(e,t,n){if(!ew(e,t)&&e.carried?.job!==t)return null;if(!rw(e,t)&&!e.carried)return`settle`;if(e.carried?.job===t)return t===`J2`?iw(`place_down`,.4,`drop`,`BIN_S0`,!0,e=>{e.carried&&=(e.binned=[...e.binned,e.carried.id],null)},`end`):t===`J3`?iw(`place_down`,.4,`wood`,`STAGE_S0`,!0,e=>{e.carried&&(e.staged=[...e.staged,e.carried.id],e.carried=null,e.pondT=$m(e.pondT,eh(e.staged)))},`end`):t===`J5`&&e.carried.id.startsWith(`board`)?iw(`place_plank`,.32,`wood`,nw(e.placedPlanks),!0,e=>{e.carried=null,e.placedPlanks+=1},`end`):t===`J5`&&e.carried.id===`rope`?iw(`place_plank`,.4,`wood`,`ROPE_SOCK`,!1,e=>{e.carried=null,e.ropeTied=!0},`end`):t===`J7`?iw(`place_stone`,.4,`drop`,`FLOW_BLOCK_S1`,!0,e=>{e.carried=null,e.plug+=1},`end`):t===`J10`?iw(`place_marker`,.45,`wood`,YC.find(t=>t.id===e.carried?.id)?.socket??`MARK_S1_A`,!0,e=>{let t=YC.find(t=>t.id===e.carried?.id)?.socket;e.carried=null,t&&!e.marks.includes(t)&&(e.marks=[...e.marks,t])},`end`):t===`J12`?iw(`place_down`,.4,`drop`,`BIN_S2`,!0,e=>{e.binned=[...e.binned,`can`],e.carried=null},`end`):t===`cutThrough`?iw(`place_down`,.45,`wood`,`CUT_PATH`,!0,e=>{e.carried=null,e.cutThrough=!0},`end`):{kind:`carry`,clip:e.carried.hand===`two`?`carry_front_twohand`:`carry_side_onehand`,dest:tw(e,t)??``};switch(t){case`J1`:{let t=e.brushA<1||!e.whisperSeen.j1upA?`A`:`B`,r=t===`A`?`brushA`:`brushB`,i=t===`A`?`BRUSH_S0_A`:`BRUSH_S0_B`,a=t===`A`?`j1upA`:`j1upB`,o=t===`A`?`j1knA`:`j1knB`;return e.whisperSeen[o]?e[r]<1?{kind:`hold`,clip:`kneel_scrub_loop`,earcon:`scrub`,socket:i,bend:!0,tick:(e,t)=>(e[r]=Math.min(1,e[r]+t/(n?.6:.8)),e[r]>=1)}:iw(`kneel_up`,.35,`drop`,i,!0,e=>{e.whisperSeen[a]=!0,e.jobs.J1.stepsDone+=1}):iw(`kneel_down`,.34,`none`,i,!0,e=>{e.whisperSeen[o]=!0})}case`J2`:{let t=KC.find(t=>!ZC(e.binned,t.id));return t?iw(`reach_pickup`,.5,`pickup`,t.socket,!0,e=>{e.carried={id:t.id,job:`J2`,hand:`side`}},`start`):`settle`}case`J3`:{let t=qC.find(t=>!ZC(e.staged,t));return t?iw(`reach_pickup`,.5,`pickup`,`DEBRIS_BOARDS`,!0,e=>{e.carried={id:t,job:`J3`,hand:`two`}},`start`):`settle`}case`J4`:return e.stakeHits<4?iw(`hammer_soft_oneshot`,n?.2:.35,`wood`,`ARMOR_S1`,!1,e=>{e.stakeHits=Math.min(4,e.stakeHits+(n?2:1))}):iw(`place_stone`,.42,`drop`,`ARMOR_S1`,!0,e=>{e.wattle=!0});case`J5`:{let t=GC(e.placedPlanks,n);if(e.placedPlanks>0&&e.jobs.J5.stepsDone<t)return iw(`hammer_soft_oneshot`,n?.18:.35,`wood`,nw(e.placedPlanks-1),!1,e=>{e.jobs.J5.stepsDone+=1});if(e.placedPlanks<3){let t=`board${e.placedPlanks+1}`;return iw(`reach_pickup`,.5,`pickup`,`STAGE_S0`,!0,e=>{e.staged=e.staged.filter(e=>e!==t),e.carried={id:t,job:`J5`,hand:`two`}},`start`)}return e.ropeTied?`settle`:iw(`reach_pickup`,.45,`pickup`,`STAGE_S0`,!1,e=>{e.staged=e.staged.filter(e=>e!==`rope`),e.carried={id:`rope`,job:`J5`,hand:`side`}},`start`)}case`J6`:{let t=e.invA<3?`invA`:`invB`,n=t===`invA`?`INV_S2_A`:`INV_S2_B`,r=e[t];return r===0?iw(`reach_pickup`,.4,`pickup`,n,!0,e=>{e[t]=1}):r<3?iw(`pull_tug`,.75,`dig`,n,!0,e=>{e[t]=Math.min(3,e[t]+1)}):`settle`}case`J7`:if(e.plug<3){let t=JC[e.plug]??`stone1`;return iw(`reach_pickup`,.5,`pickup`,`STONE_PILE`,!0,e=>{e.carried={id:t,job:`J7`,hand:`two`}},`start`)}return e.notch<1?{kind:`hold`,clip:`dig_loop`,earcon:`dig`,socket:`REROUTE_DIG_S2`,bend:!0,tick:(e,t)=>(e.notch=Math.min(1,e.notch+t/(n?1.1:6.5)),e.notch>=1)}:`settle`;case`J8`:{let t=XC.find(t=>!ZC(e.beds,t.id));if(!t)return`settle`;let r=`__dig_${t.id}`;return e.whisperSeen[r]?e.whisperSeen[`__kn_${t.id}`]?iw(`plant_set`,.4,`plant`,t.id,!0,e=>{e.beds=[...e.beds,t.id],e.jobs.J8.stepsDone+=1}):iw(`kneel_down`,.32,`none`,t.id,!0,e=>{e.whisperSeen[`__kn_${t.id}`]=!0}):{kind:`hold`,clip:`dig_loop`,earcon:`dig`,socket:t.id,bend:!0,tick:(e,t)=>{let i=Math.min(1,(VC.get(r)??0)+t/(n?.8:2.2));return VC.set(r,i),i>=1&&(e.whisperSeen[r]=!0,VC.delete(r),!0)}}}case`J9`:return e.foliage<=0&&e.jobs.J9.stepsDone===0?iw(`kneel_down`,.3,`none`,`FOL_S1_R`,!0,e=>{e.jobs.J9.stepsDone=1}):e.foliage<1?{kind:`hold`,clip:`kneel_scrub_loop`,earcon:`scrub`,socket:`FOL_S1_R`,bend:!0,tick:(e,t)=>(e.foliage=Math.min(1,e.foliage+t/(n?1:5)),e.foliage>=1)}:iw(`stand_brush_off`,.45,`drop`,`FOL_S1_R`,!1,e=>{e.whisperSeen.j9up=!0});case`J10`:{if(e.marks.length>=2)return`settle`;let t=YC.find(t=>!ZC(e.marks,t.socket)&&$C(e,Ng(t.socket).along));return t?iw(`reach_pickup`,.48,`pickup`,`POST_CACHE2`,!0,e=>{e.carried={id:t.id,job:`J10`,hand:`side`}},`start`):null}case`J11`:return e.mouse===`safe`?`settle`:e.whisperSeen.mouseGo?null:iw(`shoo_calm`,.5,`shoo`,`PEST_SPAWN_S0`,!1,e=>{e.whisperSeen.mouseGo=!0});case`J12`:return iw(`reach_pickup`,.5,`pickup`,`TRASH_S2_1`,!0,e=>{e.carried={id:`can`,job:`J12`,hand:`side`}},`start`);case`cutThrough`:return iw(`reach_pickup`,.5,`pickup`,`CUT_LOG`,!0,e=>{e.carried={id:`log`,job:`cutThrough`,hand:`two`}},`start`);default:return null}}function ow(e){for(let t of[...wC,...TC,`cutThrough`]){let n=e.jobs[t];if(n.phase===`done`||n.phase===`settle`)continue;if(!QC(e,t)){n.phase=`locked`;continue}let r=tw(e,t);if(r&&!$C(e,Ng(r).along)&&!rw(e,t)){n.phase=`locked`;continue}if(r&&!$C(e,Ng(r).along)&&t!==`J1`){rw(e,t)?n.phase===`locked`&&(n.phase=`locked`):n.phase=`settle`;continue}n.phase===`locked`&&(n.phase=rw(e,t)?`discover`:`settle`)}}function sw(e){return $x(e,tS({traps:e.traps,bucket:e.bucket,creekLifeT:e.creekLifeT,mosq:e.mosq,ch5Settled:e.ch5Settled},e))}var cw=1.5,lw=.6;function uw(e,t,n){if(n<5||n>5&&e.bucket===`crated`&&e.traps.every(e=>e===2))return null;let r=t?lw:cw;for(let t=0;t<3;t++)if(e.traps[t]===0){let e=t;return{id:`C5a`,kind:`hold`,socket:`CH5_STAND_${t}`,seconds:r,index:e,apply:t=>{let n=[...t.traps];n[e]=1,t.traps=n}}}for(let t=0;t<3;t++)if(e.traps[t]===1){let e=t;return{id:`C5b`,kind:`hold`,socket:`CH5_STAND_${t}`,seconds:r,index:e,apply:t=>{let n=[...t.traps];n[e]=2,t.traps=n}}}return e.bucket===`none`?{id:`C5c`,kind:`hold`,socket:`CH5_BUCKET`,seconds:r,index:null,apply:e=>{e.bucket=`carried`}}:e.bucket===`carried`?{id:`C5c`,kind:`hold`,socket:`CH5_CRATE`,seconds:r,index:null,apply:e=>{e.bucket=`crated`}}:null}var dw=3.5;function fw(){return{x:-Mh(dw).lat,z:dw}}var pw={x:0,z:1.6,yaw:0};function mw(e){return{cam:{x:e.x,y:e.y+3.15,z:e.z-7.5},look:{x:e.x,y:e.y+1.15,z:e.z}}}function hw(e){return e?16:10}function gw(e){return e?44:28}var _w=.08;function vw(e,t,n,r,i,a,o){return{id:e,x0:t,y0:n,t0:r,touch:i,travel:0,kind:`pending`,owner:a,onSocket:o}}function yw(e,t,n){return e.travel=Math.max(e.travel,Math.hypot(t-e.x0,n-e.y0)),e.kind===`pending`&&(!e.owner||e.travel>=hw(e.touch))&&(e.kind=`drag`),e.kind===`drag`}function bw(e,t){return typeof e!=`number`||!Number.isFinite(e)||e<=0||Math.abs(t-e)>6e4?t:Math.min(e,t)}function xw(e,t,n=0){return n>100||e.kind===`pending`&&e.owner&&e.onSocket&&t-e.t0>=250&&e.travel<16&&(e.kind=`hold`),e.kind}function Sw(e,t){return xw(e,t),e.kind!==`pending`||!e.owner?`none`:t-e.t0<350&&e.travel<hw(e.touch)?`tap`:`none`}var Cw=class{t=0;update(e,t){return this.t=t>.2?this.t+e:0,this.t>=_w}},ww=[Math.PI/6,Math.PI/3,Math.PI/2];function Tw(e,t,n,r,i){if(!e(t+r,n+i))return{x:t+r,z:n+i};if(r!==0&&!e(t+r,n))return{x:t+r,z:n};if(i!==0&&!e(t,n+i))return{x:t,z:n+i};for(let a of ww){let o=Math.cos(a);for(let s of[1,-1]){let c=Math.sin(a*s),l=(r*o-i*c)*o,u=(r*c+i*o)*o;if(!(Math.hypot(l,u)<1e-4)&&!e(t+l,n+u))return{x:t+l,z:n+u}}}return{x:t,z:n}}var Ew=class{t=0;ax=0;az=0;stopped=!1;px=0;pz=0;update(e,t,n,r,i=0){let a=Math.hypot(t-this.px,n-this.pz);return this.px=t,this.pz=n,!r||Math.hypot(t-this.ax,n-this.az)>.3||i>1e-4&&a>=.25*i?(this.ax=t,this.az=n,this.t=0,this.stopped=!1,`ok`):(this.t+=e,this.t>=1.5?(this.t=0,this.stopped=!1,`nudge`):this.t>=1&&!this.stopped?(this.stopped=!0,`stop`):`ok`)}},Dw=.4;function Ow(e,t){return e-t>=0?1:-1}function kw(e,t,n,r,i,a,o){let s=e(n,r),c=Math.max(2,Math.ceil(Math.hypot(i-n,a-r)/.05));for(let l=1;l<=c;l++){let u=l/c,d=n+(i-n)*u,f=r+(a-r)*u;if(!s&&e(d,f)||Ow(d,t(f))!==o)return!1}return!0}function Aw(e,t,n,r){if(!e(t,n))return e;let i=Ow(t,r(n));return(e,t)=>Ow(e,r(t))!==i}function jw(e,t,n,r){let i=Ow(t,r(n));for(let a=.4;a<=1.5001;a+=.1)for(let o=0;o<32;o++){let s=o/32*Math.PI*2,c=t+Math.sin(s)*a,l=n+Math.cos(s)*a;if(!(e(c,l)||Ow(c,r(l))!==i)&&kw(e,r,t,n,c,l,i))return{x:c,z:l}}return null}var Mw=class{pts=[];max;spacing;constructor(e=32,t=.2){this.max=e,this.spacing=t}push(e,t,n=0){let r=this.pts[this.pts.length-1];if(r&&Math.hypot(e-r.x,t-r.z)<this.spacing){r.t=n;return}this.pts.push({x:e,z:t,t:n}),this.pts.length>this.max&&this.pts.shift()}get length(){return this.pts.length}clear(){this.pts=[]}recentLength(e=0){let t=0;for(let n=this.pts.length-1;n>0&&!(e-this.pts[n-1].t>8);n--)t+=Math.hypot(this.pts[n].x-this.pts[n-1].x,this.pts[n].z-this.pts[n-1].z);return t}stepBack(e,t,n,r,i=0){let a=Ow(t,r(n)),o=t,s=n,c=0;for(let l=this.pts.length-1;l>=0;l--){let u=this.pts[l];if(i-u.t>8||(c+=Math.hypot(u.x-o,u.z-s),o=u.x,s=u.z,c>2+1e-9))break;if(!(Math.hypot(u.x-t,u.z-n)<.4)&&!e(u.x,u.z)&&Ow(u.x,r(u.z))===a)return{x:u.x,z:u.z}}return null}};function Nw(e,t,n,r,i){return Pw(e,t,n,r,i)??(e(t,n)?Pw(()=>!1,t,n,r,i):null)}function Pw(e,t,n,r,i){let a=Ow(t,r(n)),o=null,s=1/0;for(let c=-3;c<=3.000000001;c+=.25){let l=n+c,u=i(l),d=null;for(let t=0;t<=6+1e-9&&d===null;t+=.1)for(let n of t===0?[u]:[u-t,u+t])if(Ow(n,r(l))===a&&!e(n,l)){d=n;break}if(d===null)continue;let f=Math.hypot(d-t,l-n);if(f<.4||f>=s)continue;let p=!0;for(let e=1,i=Math.max(2,Math.ceil(f/.05));e<=i&&p;e++){let o=e/i;Ow(t+(d-t)*o,r(n+c*o))!==a&&(p=!1)}p&&(o={x:d,z:l},s=f)}return o}var Fw=class{t=0;fx;fz;tx;tz;constructor(e,t,n,r){this.fx=e,this.fz=t,this.tx=n,this.tz=r}step(e){this.t=Math.min(Dw,this.t+e);let t=this.t/Dw,n=t*t*(3-2*t);return{x:this.fx+(this.tx-this.fx)*n,z:this.fz+(this.tz-this.fz)*n,done:t>=1-1e-9}}};function Iw(e,t,n,r,i,a=0,o){return jw(e,t,n,r)||(i.recentLength(a)>=.5?i.stepBack(e,t,n,r,a):null)||(o?Nw(e,t,n,r,o):null)}function Lw(e){return!e.leaveFocused||e.socketNear?!1:e.dist<=2||e.dist<=3.5&&e.autoStepArmed}var Rw={startAfterS:12,spawnAhead:3,hop:3,hopS:.45,pauseS:1.5,leash:6,perchAt:3.5,cooldownS:30},zw=class{active=!1;x=0;z=0;arc=0;noGhostT=0;cool=0;wait=0;hopT=-1;from={x:0,z:0};to={x:0,z:0};update(e,t,n,r,i){if(this.cool=Math.max(0,this.cool-e),r||!n)return this.noGhostT=0,this.active&&(this.active=!1,this.cool=Rw.cooldownS),!1;if(this.noGhostT+=e,!this.active){if(this.noGhostT<Rw.startAfterS||this.cool>0)return!1;if(this.active=!0,this.arc=0,this.hopT=-1,this.wait=Rw.pauseS,i){let e=Vw(n,t,Rw.perchAt*.8);this.x=e.x,this.z=e.z}else{let e=Vw(t,n,Math.min(Rw.spawnAhead,Bw(t,n)));this.x=e.x,this.z=e.z}return!0}if(i)return!0;let a={x:this.x,z:this.z};if(this.hopT>=0){this.hopT+=e;let t=Math.min(1,this.hopT/Rw.hopS);return this.x=this.from.x+(this.to.x-this.from.x)*t,this.z=this.from.z+(this.to.z-this.from.z)*t,this.arc=Math.sin(Math.PI*t),t>=1&&(this.hopT=-1,this.arc=0,this.wait=Rw.pauseS),!0}this.wait-=e;let o=Bw(a,n);return this.wait>0||o<=Rw.perchAt||Bw(a,t)>Rw.leash||(this.from=a,this.to=Vw(a,n,Math.min(Rw.hop,o-Rw.perchAt+.01)),this.hopT=0,!0)}};function Bw(e,t){return Math.hypot(e.x-t.x,e.z-t.z)}function Vw(e,t,n){let r=Bw(e,t)||1;return{x:e.x+(t.x-e.x)/r*n,z:e.z+(t.z-e.z)/r*n}}var Hw={afterIdleS:17,maxRad:12*Math.PI/180,easeS:1.6,sceneQuietS:10};function Uw(e,t){let n=Math.atan2(Math.sin(t-e),Math.cos(t-e));return Math.max(-Hw.maxRad,Math.min(Hw.maxRad,n))}var Ww=new V(0,1,0),Gw=.3,Kw=2,qw=1.2,Jw=3.5,Yw=new Set([`J1`,`J5`,`J7`,`J8`]);function Xw(){let e=new URLSearchParams(window.location.search),t=e.get(`stats`)===`1`||e.get(`qa`)===`stats`;return t?{open:t}:null}var Zw=class{world;audio=new Pf;sfx;state;mode=`title`;keys=new Set;stick={x:0,y:0};act=!1;reduced=!1;undo=[];whisper=null;whisperT=0;whisperCool=new Map;busy=null;holdJob=null;kneelHandoff=!1;holdPrev=null;autoJob=null;moving=!1;moveCancel=new Cw;unstick=new Ew;nudgeTo=null;walked=new Mw;wallDt=0;frameGapMs=0;wren=new zw;wrenMesh=null;camNudge=0;cueOn=!1;cueFwd=new V;camNudged=!1;playT=0;settle=null;routing=!1;lastChime=-100;craft=new Ay;craftHudVerb=void 0;craftFrustum=new ua;craftProj=new W;craftPt=new V;craftRestored=!1;paradisePlayed=!1;pullT=0;pullOn=!1;interact=0;interactBack=0;orbit=0;orbitReturn=0;lookBias=0;lookT=0;yaw=0;camYaw=0;camHold=!1;walkTarget=null;presses=new Map;wasInWater=!1;lastSplash=0;idleT=0;ghostPulsed=!1;o2Sprite=null;o2Tex=new Map;o2Input=`keyboard`;o2Alpha=0;o2At=null;o2Shown=!1;o2T=0;clock=new Hs;ray=new sc;ndc=new B;tmp=new V;tmp2=new V;fwd=new V;right=new V;hudKey=``;qa=null;onHud;onRing;disposed=!1;stats=null;station=null;stationT=0;constructor(e,t,n){this.onHud=t,this.onRing=n,this.state=FC(),this.craft.reset(this.state),this.state.paradiseSettled&&(this.paradisePlayed=!0),this.reduced=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,window.matchMedia(`(pointer: coarse)`).matches&&(this.o2Input=`touch`),this.qa=new URLSearchParams(window.location.search).get(`qa`),this.qa?.startsWith(`cam=`)&&this.qa.slice(4),this.station=null,this.world=new XS(e),this.world.setReduced(this.reduced),this.sfx=new Ff(this.audio),this.audio.muted=this.state.muted,this.audio.setMuted(this.state.muted),ow(this.state),this.resize(),this.bind(e),this.expose();let r=Xw();r&&o(async()=>{let{StatsOverlay:e}=await import(`./stats-DZhK6RfJ.js`);return{StatsOverlay:e}},[]).then(({StatsOverlay:e})=>{this.disposed||(this.stats=new e(this.world.renderer,r.open))}),this.station&&this.station!==`C1`&&(this.mode=`play`,this.world.startDeferredTextures()),this.world.renderer.setAnimationLoop(()=>this.frame()),this.emit()}begin(){if(this.mode===`play`)return;this.mode=`play`,this.world.keeper.requestGroundSnap(),this.world.syncKeeperGround(this.state,0),this.world.startDeferredTextures(),this.yaw=0,this.camYaw=0,this.world.keeper.root.rotation.y=0;let e=this.world.keeper.root.position;this.world.camera.position.set(e.x,e.y+3.15,e.z-7.5),this.world.camera.lookAt(e.x,e.y+1.15,e.z),this.audio.begin(this.state.paradiseSettled),this.audio.setMuted(this.state.muted),this.audio.setWaterRoute(this.state.creekRouteT),this.state.tutSeen.walk||(this.pushWhisper(`Walk the trail.`,`tut-walk`),this.state.tutSeen.walk=!0),this.save(),this.emit()}toggleMute(){this.state.muted=!this.state.muted,this.audio.muted=this.state.muted,this.audio.setMuted(this.state.muted),this.state.muted&&this.sfx.scrub(!1),this.save(),this.emit()}setStick(e,t){this.stick.x=e,this.stick.y=t,Math.hypot(e,t)>.2&&this.cancelLook()}setAct(e){this.act=e}undoAction(){if(this.state.paradiseSettled||this.mode!==`play`)return;let e=this.undo.pop();if(!e)return;let t=this.state.muted,n=this.state.craft;this.state=e,this.state.muted=t,this.state.craft=n,this.craft.cancelHold(),this.audio.stopCraftHold(),this.busy=null,this.holdJob=null,this.settle=null,this.routing=!1,this.world.keeper.release(),this.sfx.scrub(!1),this.audio.duckHold(!1),HC(),ow(this.state),this.save(),this.emit()}destroy(){this.disposed=!0,this.world.renderer.setAnimationLoop(null);for(let e of this.o2Tex.values())e.dispose();this.o2Sprite?.material.dispose(),window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keyup`,this.onKeyUp),window.removeEventListener(`resize`,this.onResize),window.removeEventListener(`blur`,this.onBlur),window.removeEventListener(`pagehide`,this.onHide),this.audio.dispose(),this.stats?.dispose(),tf(),this.world.renderer.dispose()}frame(){if(this.disposed)return;if(this.station){this.stationFrame();return}this.clock.update();let e=this.clock.getDelta(),t=Math.min(.2,e);this.wallDt=Math.min(2,e),this.frameGapMs=e*1e3;let n=this.clock.getElapsed();WC(this.reduced),this.mode===`play`?(this.move(t),this.jobs(t),this.whispers(t)):(this.kneelHandoff&&(this.kneelHandoff=!1,this.world.keeper.release()),this.world.keeper.setGait(0,`idle`,null),this.world.keeper.update(t,0,0),this.titleCam());let r=this.mode===`play`&&(this.craft.isHolding()||this.ch5HoldSocket!=null||this.busy!=null||this.holdJob!=null||this.settle!=null||this.kneelHandoff);this.world.sync(this.state,n,t,r),this.mode===`play`&&this.maybeSaveSettle(),this.mode===`play`&&this.afterSync(t,n),this.mode===`play`&&this.followCam(t),this.world.renderer.render(this.world.scene,this.world.camera),this.stats?.frame()}move(e){let t=this.world.camera;t.getWorldDirection(this.fwd),this.fwd.y=0,this.fwd.lengthSq()<1e-6&&this.fwd.set(0,0,1),this.fwd.normalize(),this.right.crossVectors(this.fwd,Ww).normalize();let n=(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`)?1:0)-(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`)?1:0),r=(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`)?1:0)-(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`)?1:0);n+=this.stick.x,r+=-this.stick.y,this.camHold=!this.walkTarget&&(Math.abs(n)>Gw||r<=Gw),this.walkTarget&&Math.hypot(n,r)<.15?(this.tmp.copy(this.walkTarget).sub(this.world.keeper.root.position),this.tmp.y=0,this.tmp.length()<.45?this.walkTarget=null:(this.tmp.normalize(),n+=this.tmp.dot(this.right),r+=this.tmp.dot(this.fwd))):Math.hypot(n,r)>.2&&(this.walkTarget=null,this.autoJob=null),this.walkTarget||(this.autoJob=this.autoJob&&this.focusedJob()===this.autoJob?this.autoJob:null);let i=Math.min(1,Math.hypot(n,r));this.moving=i>.2,this.moving&&this.stopHold(),this.moveCancel.update(e,i)&&this.busy&&this.cancelBusy();let a=Pp(i);a>0&&(this.cancelLook(),this.whisper===`Walk the trail.`&&this.clearWhisper()),a>0&&this.world.keeper.lockedInAction&&!this.busy&&!this.settle&&!this.holdJob&&this.world.keeper.release();let o=this.busy!=null||this.settle!=null||this.holdJob!=null,s=this.world.keeper.root.position;if(this.nudgeTo){let t=this.nudgeTo.step(e);s.x=t.x,s.z=t.z,s.y=this.world.deckY(s.x,s.z,this.state),t.done&&(this.nudgeTo=null)}if(a===0||o){this.world.keeper.speed=0,o||this.world.keeper.setGait(0,`idle`,this.carryHand()),this.world.keeper.update(e,0,0),s.y=this.world.deckY(s.x,s.z,this.state),this.unstick.update(this.wallDt,s.x,s.z,!1),this.idleT+=e;return}this.idleT=0,this.ghostPulsed=!1;let c=this.carryHand(),l=!c&&(this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)||i>.92&&this.stick.x+this.stick.y!==0&&Math.hypot(this.stick.x,this.stick.y)>.9),u=this.world.isWet(s.x,s.z,this.state,s.y),d=l?2:1.35,f=l?`jog`:`walk`;c?(d=1.1,f=`carry`):u&&(d=.85,f=`wade`),this.world.heightAt(s.x+this.fwd.x*.6,s.z+this.fwd.z*.6,this.state.creekRouteT)>s.y+.12&&(d*=.85),this.right.multiplyScalar(n).add(this.fwd.multiplyScalar(r)),this.fwd.set(0,0,0),t.getWorldDirection(this.fwd),this.fwd.y=0,this.fwd.normalize(),this.right.crossVectors(this.fwd,Ww).normalize();let p=new V;p.addScaledVector(this.right,n),p.addScaledVector(this.fwd,r),p.lengthSq()>0&&p.normalize();let m=Math.atan2(p.x,p.z),h=Math.atan2(Math.sin(m-this.yaw),Math.cos(m-this.yaw));this.yaw=Dp(this.yaw,this.yaw+h,this.reduced?18:6.5,e),this.world.keeper.root.rotation.y=this.yaw;let g=d*a*e,_=(e,t)=>this.world.blocked(e,t,this.state),v=e=>-Gh(e,this.state.creekRouteT),y=e=>-Mh(Math.min(100,Math.max(0,e))).lat,b=Tw(Aw(_,s.x,s.z,v),s.x,s.z,p.x*g,p.z*g);s.x=b.x,s.z=b.z,s.y=this.world.deckY(s.x,s.z,this.state);let x=this.clock.getElapsed();this.nudgeTo||this.walked.push(s.x,s.z,x);let S=this.nudgeTo?`ok`:this.unstick.update(this.wallDt,s.x,s.z,!0,g);if(S===`stop`&&this.walkTarget||S===`nudge`){let e=Iw(_,s.x,s.z,v,this.walked,x,y);this.walkTarget&&(this.walkTarget=null,this.autoJob=null),e?this.nudgeTo=new Fw(s.x,s.z,e.x,e.z):this.world.ripple(s.x+p.x*.6,s.z+p.z*.6,s.y)}this.world.keeper.setGait(d*a,f,c),this.world.keeper.update(e,p.x*d,p.z*d),this.waterFeet(s)}carryHand(){return this.state.carried?.hand??null}waterFeet(e){let t=this.world.isWet(e.x,e.z,this.state,e.y),n=this.world.fxWet(e.x,e.z,this.state,e.y);if(this.world.setWet(n,e.x,e.z,e.y),n!==this.wasInWater){if(Sh(n,t)){let t=performance.now()/1e3;t-this.lastSplash>.18&&(this.world.splash(e.x,e.z,e.y,n)&&this.sfx.play(`splash`),this.lastSplash=t)}this.wasInWater=n}}jobs(e){if(this.kneelHandoff&&(this.kneelHandoff=!1,this.world.keeper.release()),this.settle){this.settle.t+=e;let t=this.reduced?.16:.36;if(this.settle.t>=t){let e=this.settle.job;this.settle=null,this.world.keeper.release(),this.state.jobs[e].phase=`done`,ow(this.state),this.finishParadise(),this.save()}}if(this.routing){let t=this.reduced?1.5:2.8;this.state.creekRouteT=Math.min(1,this.state.creekRouteT+e/t),this.audio.setWaterRoute(this.state.creekRouteT),this.state.creekRouteT>=1&&(this.state.creekRouteT=1,this.state.creekOnNewRoute=!0,this.routing=!1,this.finishParadise(),this.save())}if(th(this.state)&&(this.state.pondT=nh(this.state.pondT,e),this.state.pondT<=0&&this.save()),this.busy){this.busy.t+=e;let t=this.busy.step;if(t.kind===`once`&&this.busy.t>=t.dur){let e=this.busy.job;if(t.apply(this.state),t.clip===`plant_set`){let e=t.socket;this.world.freshPlant(e)}this.busy=null,this.preserveKneelForNextStep(e)||this.world.keeper.release(),this.state.jobs[e].phase=`act`,ow(this.state),this.noteStep(e),this.save()}return}let t=this.focusedJob();if(!t){if(this.ch5Interact(e)||this.craftInteract(e))return;let t=(this.act||this.pointerHolding())&&!this.moving&&!this.walkTarget?this.nearestEligible(Jw):null;t&&!this.state.carried?this.autoStepTo(t):this.act&&!this.moving&&this.leaveNear(),this.stopHold(),this.interactBack=1;return}let n=aw(this.state,t,this.reduced);if(n===`settle`){this.beginSettle(t);return}if(!n){this.stopHold();return}if(n.kind===`carry`){this.world.keeper.setGait(this.world.keeper.speed,`carry`,this.carryHand());return}let r=this.world.anchor(n.socket);if(!r)return;let i=this.tmp.copy(r.position).setY(this.world.keeper.root.position.y).distanceTo(this.world.keeper.root.position),a=this.autoJob===t&&!this.walkTarget;a&&(this.autoJob=null);let o=!this.moving&&(this.act||this.pointerHolding()||a&&n.kind===`once`);if(i>Kw){this.stopHold();return}if(!o){this.holdJob&&this.stopHold();return}if(n.kind===`hold`){this.holdJob!==t&&(this.pushUndo(),this.holdJob=t,this.holdPrev=this.state.jobs[t].phase,this.audio.duck(),this.audio.duckHold(!0),this.sfx.play(n.earcon),this.state.tutSeen.act||(this.state.tutSeen.act=!0,this.whisper===`Hold to clear what's in the way.`&&this.clearWhisper())),this.world.keeper.play(n.clip,!0,this.reduced?Fp.actReduced:Fp.prepare),this.interact=1;let i=n.tick(this.state,e,this.reduced);n.earcon===`scrub`&&Math.random()<e*8&&this.world.chip(r.position),i&&(this.stopHold(this.preserveKneelForNextStep(t)),this.holdPrev=null,this.state.jobs[t].phase=`act`,ow(this.state),this.noteStep(t),this.save());return}let s=n.chain!==`end`&&!this.state.paradiseSettled;this.pushUndo(!s),this.busy={job:t,step:n,t:0,prev:this.state.jobs[t].phase,undo:s},this.world.keeper.playOnce(n.clip,this.reduced?Fp.actReduced:Fp.prepare),this.interact=1,n.earcon!==`none`&&(this.audio.duck(),this.sfx.play(n.earcon)),this.state.tutSeen.act||(this.state.tutSeen.act=!0,this.whisper===`Hold to clear what's in the way.`&&this.clearWhisper()),this.state.jobs[t].phase=n.clip.includes(`kneel`)?`prepare`:`act`}afterSync(e,t){let n=this.focusedJob();n&&aw(this.state,n,this.reduced)===`settle`&&this.beginSettle(n);let r=this.nearestGhost();this.world.showGhost(r,t),this.o2Glyph(e,r),this.farCues(e,r!=null),this.idleT>8&&r&&!this.ghostPulsed&&(this.ghostPulsed=!0,this.world.pulse(r)),this.interact>0&&this.interactBack<=0&&!this.busy&&!this.holdJob&&(this.interactBack=.4),this.interactBack>0&&(this.interactBack-=e,this.interactBack<=0&&(this.interact=0)),this.lookT>0&&(this.lookT-=e,this.lookBias=this.lookT>0?this.lookBias:0);let i=this.world.keeper.root.position,a=this.nearestEligible(4);if(a&&!this.state.whisperSeen[a]&&BC[a]){let e=tw(this.state,a),t=e?this.world.anchor(e):null;t&&t.position.distanceTo(i)<3.6&&(this.state.whisperSeen[a]=!0,this.pushWhisper(BC[a],a),this.save())}if(this.craftAfterSync(e,i),!this.state.tutSeen.leave){for(let e of Mg)if(Pg(e.along,e.lat,e.y).distanceTo(i)<2.2){this.state.tutSeen.leave=!0,this.pushWhisper(`Leave what the creek put there.`,`tut-leave`),this.save();break}}let o=this.world.anchor(`STONE_PILE`);this.act&&o&&wh(i,o.position,Jw)&&this.world.isWet(i.x,i.z,this.state,i.y)&&!this.state.creekOnNewRoute&&this.state.jobs.J7.phase!==`settle`&&this.state.jobs.J7.phase!==`done`&&this.pushWhisper(`Haul the dumped pile. The water is not the job.`,`creek-pile`)}showLeave(e){this.world.keeper.playOnce(`step_back_idle`,.16),this.pushWhisper(e.line,e.id),this.act=!1}leaveNear(){let e=this.world.keeper.root.position,t=Mg.find(t=>Pg(t.along,t.lat,t.y).distanceTo(e)<1.8);if(!t)return;let n=Pg(t.along,t.lat,t.y).distanceTo(e);Lw({leaveFocused:!0,socketNear:this.nearestEligible(Jw)!=null,dist:n,autoStepArmed:!1})&&this.showLeave(t)}autoStepTo(e){let t=tw(this.state,e),n=t?this.world.anchor(t):null;if(!n)return;let r=this.world.keeper.root.position,i=this.tmp.copy(r).sub(n.position).setY(0),a=i.length();this.autoJob=e,this.walkTarget=a<=qw?null:n.position.clone().addScaledVector(i.normalize(),qw)}leaveAt(e,t,n){let r=this.world.keeper.root.position,i=gw(n);return Mg.find(n=>{let a=Pg(n.along,n.lat,n.y);if(a.distanceTo(r)>=1.8)return!1;let o=this.screenOf(a);return o.onScreen&&Math.hypot(o.x-e,o.y-t)<=i})??null}socketAt(e,t,n){let r=gw(n),i=null,a=r;for(let n of Object.keys(zC)){if(!ew(this.state,n)||!rw(this.state,n))continue;let r=tw(this.state,n),o=r?this.world.anchor(r):null;if(!r||!o)continue;let s=this.screenOf(o.position),c=Math.hypot(s.x-e,s.y-t);s.onScreen&&c<=a&&(a=c,i={job:n,socket:r,at:o.position})}return i}focusedJob(){return this.state.carried?this.state.carried.job:this.nearestEligible(Kw)}nearestEligible(e){let t=this.world.keeper.root.position,n=null,r=e,i=Object.keys(zC);for(let e of i){if(!ew(this.state,e)&&this.state.carried?.job!==e||!rw(this.state,e)&&this.state.jobs[e].phase!==`act`&&this.state.jobs[e].phase!==`prepare`&&this.state.jobs[e].phase!==`discover`)continue;let i=tw(this.state,e);if(!i)continue;let a=this.world.anchor(i);if(!a)continue;let o=a.position.distanceTo(t);o<r&&(r=o,n=e)}return n}nearestGhost(){let e=this.nearestEligible(Jw);if(!e)return null;let t=tw(this.state,e);if(!t)return null;let n=this.world.anchor(t);return n?n.position.clone():null}o2Glyph(e,t){this.o2T+=e,this.o2PollPad();let n=this.world.keeper.root.position,r=t?t.distanceTo(n):null;if(this.o2Shown=gC(this.state,r,this.pullOn),this.o2Shown&&t&&(this.o2At=t.clone()),this.o2Alpha=bC(this.o2Alpha,this.o2Shown,e),this.o2Alpha<=0||!this.o2At){this.o2Sprite&&(this.o2Sprite.visible=!1);return}let i=this.o2Sprite??this.o2Make(),a=this.o2Texture(this.o2Input);i.material.map!==a&&(i.material.map=a,i.material.needsUpdate=!0);let o=this.world.camera;this.right.setFromMatrixColumn(o.matrixWorld,0).setY(0).normalize(),i.position.copy(this.o2At).addScaledVector(this.right,fC),i.position.y=this.o2At.y+dC;let s=this.world.renderer.domElement.clientHeight||window.innerHeight,c=2*i.position.distanceTo(o.position)*Math.tan(qt.degToRad(o.fov)/2)/Math.max(1,s);i.scale.setScalar(mC(this.o2Input)*c*xC(this.o2T,this.reduced)),i.material.opacity=this.o2Alpha,i.visible=!0}o2PollPad(){let e=typeof navigator<`u`&&navigator.getGamepads?navigator.getGamepads():[];for(let t of e)if(t&&t.buttons.some(e=>e.pressed)){this.o2Input=`gamepad`;return}}o2Make(){let e=new gi(new ni({transparent:!0,depthWrite:!1,opacity:0}));return e.raycast=()=>{},e.renderOrder=10,this.world.scene.add(e),this.o2Sprite=e,e}o2Texture(e){let t=this.o2Tex.get(e);if(t)return t;let n=document.createElement(`canvas`);n.width=n.height=128,SC(n.getContext(`2d`),e);let r=new ro(n);return r.colorSpace=rt,this.o2Tex.set(e,r),r}beginSettle(e){if(this.settle||this.state.jobs[e].phase===`settle`||this.state.jobs[e].phase===`done`)return;this.state.jobs[e].phase=`settle`,this.settle={job:e,t:0},this.world.keeper.release(),this.world.keeper.playOnce(this.reduced?`idle`:`stand_brush_off`,Fp.settle),this.audio.duck();let t=tw(this.state,e)??`BRIDGE_SPAN`,n=this.world.anchor(t);n&&(this.world.bloom(n.position),this.world.pulse(n.position)),e===`J5`&&(this.state.bridgeWalkable=!0),e===`J7`&&(this.routing=!0),Yw.has(e)&&(e!==`J8`||this.state.beds.length>=3)&&this.tryChime(),this.lookT=this.reduced?0:1.7,this.lookBias=this.reduced?0:.12,this.interactBack=.4,ow(this.state),this.save(),this.emit()}finishParadise(){this.state.paradiseSettled||jC(this.state)&&(this.state.paradiseSettled=!0,this.undo=[],this.tryChime(),this.audio.crossfadeMature(),this.reduced||(this.pullOn=!0,this.pullT=2.6),this.save(),this.emit())}farCues(e,t){this.playT+=e;let n=this.world.keeper.root.position,r=t?null:this.nearestEligible(80),i=r?tw(this.state,r):null,a=i?this.world.anchor(i):null,o=a?{x:a.position.x,z:a.position.z}:null,s=this.wren.update(e,{x:n.x,z:n.z},o,t,this.reduced);if(s&&!this.wrenMesh){let e=new _o(.07,10,8);e.scale(1,.85,1.5),this.wrenMesh=new q(e,new ko({color:7298892,roughness:.9})),this.wrenMesh.castShadow=!1,this.world.scene.add(this.wrenMesh)}if(this.cueOn=t||!o?!1:this.cueOn||s,this.cueOn&&o){let e=this.world.camera.getWorldDirection(this.cueFwd).setY(0).normalize(),t=o.x-n.x,r=o.z-n.z;this.audio.setFarCue({x:t*-e.z+r*e.x,z:t*e.x+r*e.z},this.reduced)}else this.audio.setFarCue(null,this.reduced);if(this.wrenMesh&&(this.wrenMesh.visible=s,s)){let e=this.world.heightAt(this.wren.x,this.wren.z,this.state.creekRouteT);this.wrenMesh.position.set(this.wren.x,e+.08+this.wren.arc*.35,this.wren.z),this.wrenMesh.lookAt(n.x,e+.08,n.z)}if(this.idleT===0?(this.camNudge=0,this.camNudged=!1):!this.camNudged&&o&&s&&!this.reduced&&!this.pullOn&&this.playT>Hw.sceneQuietS&&this.idleT>=Hw.afterIdleS&&(this.camNudged=!0,this.camNudge=Uw(this.camYaw,Math.atan2(o.x-n.x,o.z-n.z))),this.camNudge!==0){let t=Hw.maxRad/Hw.easeS*e,n=Math.sign(this.camNudge)*Math.min(Math.abs(this.camNudge),t);this.camYaw+=n,this.camNudge-=n}}tryChime(){let e=performance.now()/1e3;e-this.lastChime<20||this.audio.chime()&&(this.lastChime=e)}noteStep(e){this.state.jobs[e].stepsDone+=0,_C(this.state,this.o2Shown||!hC(this.state)&&!this.pullOn),this.emit()}cancelBusy(){let e=this.busy;e&&(this.busy=null,this.state.jobs[e.job].phase=e.prev,e.undo&&(this.undo.pop(),this.emit()),this.world.keeper.release())}cancelAct(){if(this.busy&&this.cancelBusy(),this.holdJob){let e=this.holdJob;this.stopHold(),this.holdPrev&&(this.state.jobs[e].phase=this.holdPrev)}this.holdPrev=null}ownerPress(){for(let e of this.presses.values())if(e.owner)return e;return null}pointerHolding(){let e=this.ownerPress();return!!e&&e.target===`socket`&&xw(e,performance.now(),this.frameGapMs)===`hold`}stopHold(e=!1){this.holdJob&&(this.holdJob=null,this.sfx.scrub(!1),this.audio.duckHold(!1),e||this.world.keeper.release())}preserveKneelForNextStep(e){let t=aw(this.state,e,this.reduced);return!t||t===`settle`||t.kind===`carry`||this.moving||!(this.act||this.pointerHolding())||!this.world.keeper.canContinueKneel(t.clip)?!1:(this.kneelHandoff=!0,!0)}pushUndo(e=!1){e||this.state.paradiseSettled||(this.undo.push(AC(this.state)),this.undo.length>12&&this.undo.shift(),this.emit())}whispers(e){this.whisperT>0?(this.whisperT-=e,this.whisperT<=0&&this.clearWhisper()):this.mode===`play`&&!this.state.tutSeen.act&&this.state.tutSeen.walk&&!this.whisper&&this.pushWhisper(`Hold to clear what's in the way.`,`tut-act`)}pushWhisper(e,t){let n=performance.now()/1e3,r=this.whisperCool.get(t)??-100;!t.startsWith(`tut`)&&n-r<20||this.whisper||(this.whisper=e,this.whisperT=3.5,this.whisperCool.set(t,n),this.emit())}clearWhisper(){this.whisper&&(this.whisper=null,this.whisperT=0,this.emit())}stationFrame(){let e=this.stationT<1.5?1/60:0;this.stationT+=e;let t=this.world.keeper;this.station===`C2`&&(t.root.position.set(pw.x,this.world.deckY(pw.x,pw.z,this.state),pw.z),t.root.rotation.y=pw.yaw,this.yaw=pw.yaw),t.setGait(0,`idle`,null),t.update(e,0,0),this.station===`C1`&&this.titleCam(),this.world.sync(this.state,this.stationT,e);let n=this.world.camera,r=t.root.position,i=(e,t)=>this.world.heightAt(e,t,0);switch(this.station){case`C0-spawn`:case`C2`:{let e=mw(r);n.position.set(e.cam.x,e.cam.y,e.cam.z),n.lookAt(e.look.x,e.look.y,e.look.z);break}case`C3`:n.position.set(-4.2,2.4,10),n.lookAt(0,1.2,42);break;case`C4`:{let e=-Gh(12,0)-2.4;n.position.set(e,i(e,12)+1.6,12),n.lookAt(-Gh(26,0),-.38,26);break}case`C5`:{let e=-Mh(44).lat,t=Ld(Nd,n.aspect,44);n.position.set(e,i(e,44)+1.6+t.lift,44-t.back),n.lookAt(-Mh(50).lat,.2+t.look,50);break}case`C6`:{let e=t.root.getWorldDirection(new V).setY(0).normalize();n.position.set(r.x+e.z*3,r.y+.95,r.z-e.x*3),n.lookAt(r.x,r.y+.95,r.z);break}}this.station!==`C1`&&(this.world.sun.position.set(r.x+14,r.y+5,r.z+6),this.world.sun.target.position.set(r.x,r.y,r.z+4),this.world.sun.target.updateMatrixWorld()),this.world.renderer.render(this.world.scene,n),this.stats?.frame()}titleCam(){let e=this.world.keeper.root.position;this.world.camera.position.set(e.x-2.1,e.y+1.55,e.z-3.35),this.world.camera.lookAt(e.x+.05,e.y+.15,e.z+.15),this.world.keeper.root.rotation.y=.55,this.yaw=.55}followCam(e){if(this.qa===`plate`){this.world.camera.position.set(-4.2,2.4,10),this.world.camera.lookAt(0,1.2,42);return}let t=this.world.keeper.root.position;if(!this.camHold){let t=Math.atan2(Math.sin(this.yaw-this.camYaw),Math.cos(this.yaw-this.camYaw));this.camYaw+=t*(1-Math.exp(-3*e))}let n=new V(Math.sin(this.camYaw),0,Math.cos(this.camYaw)).multiplyScalar(-1),r=this.busy?.step.kind===`once`&&this.busy.step.bend||this.holdJob!=null,i=r?qt.clamp(this.orbit,-.4,.4):this.orbit;n.applyAxisAngle(Ww,i+this.lookBias);let a=7.5,o=3.15,s=this.interact>0&&this.interactBack<=0?1:+(this.interact>0);this.reduced?this.busy||this.holdJob:Dp(0,s,6,e),(this.busy||this.holdJob)&&(a*=.85,r||(o*=1.08)),this.pullOn&&(this.pullT-=e,a+=2.4*Math.max(0,this.pullT/2.6),this.pullT<=0&&(this.pullOn=!1));let c=this.world.camera,l=Ld(Pd,c.aspect,t.z);a+=l.back,o+=l.lift;let u=this.tmp2.set(t.x,t.y+o,t.z).addScaledVector(n,a);if(this.reduced)c.position.copy(u);else{let t=1-Math.exp(-4*e);c.position.lerp(u,t)}c.lookAt(t.x,t.y+1.15+l.look,t.z);let d=this.world.sun;d&&(d.position.set(t.x+14,t.y+5,t.z+6),d.target.position.set(t.x,t.y,t.z+4),d.target.updateMatrixWorld()),this.orbitReturn>0?(this.orbitReturn-=e,this.orbitReturn):this.presses.size||(this.orbit=Dp(this.orbit,0,1/1.5,e))}cancelLook(){this.lookBias=0,this.lookT=0,this.pullOn&&(this.pullOn=!1,this.pullT=0)}save(){RC(this.state)}emit(){let e=this.state.carried?.job??this.nearestEligible(Jw),t=this.world.keeper.root.position,n=this.mode===`play`&&!e&&!this.state.carried?this.craft.nearestVerb(this.state,t.x,t.z,Jw)?.verb??null:null,r={mode:this.mode,muted:this.state.muted,verb:this.mode===`play`?e?zC[e]:n:null,whisper:this.whisper,canUndo:this.undo.length>0&&!this.state.paradiseSettled&&this.mode===`play`,paradise:this.state.paradiseSettled},i=JSON.stringify(r);i!==this.hudKey&&(this.hudKey=i,this.onHud(r))}resize=()=>{let e=this.world.renderer.domElement,t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight;this.world.setSize(t,n)};onResize=()=>this.resize();onKeyDown=e=>{this.o2Input=`keyboard`,e.code===`KeyZ`&&!e.repeat&&!e.shiftKey&&!e.altKey&&(this.undoAction(),e.preventDefault()),(e.code===`Space`||e.code===`KeyE`)&&(this.act=!0,e.preventDefault()),this.keys.add(e.code),[`KeyA`,`KeyD`,`KeyW`,`KeyS`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Space`].includes(e.code)&&this.cancelLook()};onKeyUp=e=>{this.keys.delete(e.code),(e.code===`Space`||e.code===`KeyE`)&&(this.act=!1)};onBlur=()=>{this.keys.clear(),this.act=!1,this.stick.x=0,this.stick.y=0,this.craft.cancelHold()&&(this.world.keeper.release(),this.audio.stopCraftHold())};onHide=()=>this.save();bind(e){window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`resize`,this.onResize),window.addEventListener(`blur`,this.onBlur),window.addEventListener(`pagehide`,this.onHide);let t=e=>e.pointerType===`touch`||e.pointerType===`pen`;e.addEventListener(`pointerdown`,n=>{if(this.mode!==`play`)return;let r=t(n);this.o2Input=r?`touch`:`keyboard`;let i=!this.ownerPress(),a=i?this.socketAt(n.clientX,n.clientY,r)?`socket`:this.leaveAt(n.clientX,n.clientY,r)?`leave`:void 0:void 0,o=!!a,s=vw(n.pointerId,n.clientX,n.clientY,bw(n.timeStamp,performance.now()),r,i,o);s.target=a,this.presses.set(n.pointerId,s);try{e.setPointerCapture(n.pointerId)}catch{}i&&this.onRing(o?`amber`:`parchment`,n.clientX,n.clientY)}),e.addEventListener(`pointermove`,e=>{let t=this.presses.get(e.pointerId);if(!t)return;let n=t.lastX??t.x0;if(t.lastX=e.clientX,yw(t,e.clientX,e.clientY)){let t=e.clientX-n;this.orbit=qt.clamp(this.orbit-t*.005,-.61,.61),this.orbitReturn=1.5,this.cancelLook()}});let n=(e,t)=>{let n=this.presses.get(e.pointerId);if(!n)return;if(this.presses.delete(e.pointerId),t){n.owner&&n.kind===`hold`&&this.cancelAct();return}let r=bw(e.timeStamp,performance.now());if(n.owner&&n.kind===`pending`&&xw(n,r),n.owner&&n.kind===`hold`&&!this.holdJob&&!this.busy){let e=n.target===`leave`?this.leaveAt(n.x0,n.y0,n.touch):null;e&&this.showLeave(e)}Sw(n,r)===`tap`&&this.tap(e.clientX,e.clientY,n.touch)};e.addEventListener(`pointerup`,e=>n(e,!1)),e.addEventListener(`pointercancel`,e=>n(e,!0)),e.addEventListener(`lostpointercapture`,e=>n(e,!0))}tap(e,t,n){let r=this.socketAt(e,t,n),i=this.world.keeper.root.position;if(r){let e=this.tmp.copy(i).sub(r.at).setY(0),t=e.length();this.autoJob=r.job,this.walkTarget=t<=qw?null:r.at.clone().addScaledVector(e.normalize(),qw);return}let a=this.groundPoint(e,t);this.autoJob=null,a?(this.walkTarget=a,this.world.fxWet(a.x,a.z,this.state,a.y)&&this.world.ripple(a.x,a.z,a.y)):this.onRing(`parchment`,e,t)}groundPoint(e,t){let n=this.world.renderer.domElement.getBoundingClientRect();this.ndc.x=(e-n.left)/n.width*2-1,this.ndc.y=-((t-n.top)/n.height)*2+1,this.ray.setFromCamera(this.ndc,this.world.camera);let r=this.ray.intersectObject(this.world.terrain,!1);return r.length?r[0].point.clone():null}screenOf(e){let t=e.clone().project(this.world.camera),n=this.world.renderer.domElement.getBoundingClientRect();return{x:n.left+(t.x+1)/2*n.width,y:n.top+(1-t.y)/2*n.height,onScreen:t.z>-1&&t.z<1&&Math.abs(t.x)<=1&&Math.abs(t.y)<=1}}hitTargets(e,t){let n=[],r=this.world.keeper.root.position,i=this.focusedJob(),a=i?aw(this.state,i,this.reduced):null;if(i&&a&&a!==`settle`&&a.kind!==`carry`){let e=this.world.anchor(a.socket);e&&this.tmp.copy(e.position).setY(r.y).distanceTo(r)<=Kw&&n.push({kind:`socket`,id:a.socket,job:i,step:a.kind,anywhere:!1,screen:this.screenOf(e.position)})}let o=this.socketAt(e,t,!1);if(o)n.push({kind:`tap-socket`,job:o.job,socket:o.socket});else{let r=this.leaveAt(e,t,!1);r&&n.push({kind:`leave`,id:r.id})}let s=this.groundPoint(e,t);return s&&n.push({kind:`walk`,x:s.x,y:s.y,z:s.z,wet:this.world.isWet(s.x,s.z,this.state)}),n}ch5HoldT=0;ch5HoldSocket=null;savedLife=-1;ch5Interact(e){let t=tS(nS(this.state),this.state),n=uw(this.state,this.reduced,t.chapter);if(!n)return this.endCh5Hold(),!1;let r=this.world.anchor(n.socket);if(!r)return!1;let i=this.tmp.copy(r.position).setY(this.world.keeper.root.position.y).distanceTo(this.world.keeper.root.position),a=!this.moving&&(this.act||this.pointerHolding());if(i>1.75||!a)return this.endCh5Hold(),!1;if(this.ch5HoldSocket!==n.socket&&(this.ch5HoldSocket=n.socket,this.ch5HoldT=0),this.ch5HoldT+=e,this.world.keeper.play(`kneel_scrub_loop`,!0,this.reduced?Fp.actReduced:Fp.prepare),this.ch5HoldT>=n.seconds){n.apply(this.state);let e=n.index;e!==null&&this.world.ch5.setTrapState(e,this.state.traps[e],this.state.traps[e]===1),this.endCh5Hold(),this.world.keeper.release(),this.save()}return!0}endCh5Hold(){this.ch5HoldSocket&&this.world.keeper.release(),this.ch5HoldSocket=null,this.ch5HoldT=0}isCraftPointOnCamera(e,t,n){let r=this.world.camera;return r.updateMatrixWorld(),this.craftProj.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this.craftFrustum.setFromProjectionMatrix(this.craftProj),this.craftFrustum.containsPoint(this.craftPt.set(e,t,n))}craftInteract(e){if(this.state.carried)return this.craft.cancelHold()&&this.world.keeper.release(),!1;let t=this.world.keeper.root.position,n=!this.moving&&(this.act||this.pointerHolding()),r=this.craft.stepHold(this.state,t.x,t.z,n,e,this.reduced);return r.kind===`holding`?(r.started&&!r.isReuse&&this.audio.startCraftHold(),this.world.keeper.play(`kneel_scrub_loop`,!0,this.reduced?Fp.actReduced:Fp.prepare),!0):r.kind===`cancelled`?(this.audio.stopCraftHold(),this.world.keeper.release(),!1):r.kind===`learned`?(this.audio.stopCraftHold(),this.world.keeper.release(),this.onCraftLearned(r.node),this.save(),this.emit(),!0):r.kind===`reused`&&(this.audio.stopCraftHold(),this.world.keeper.release(),this.onCraftReused(r.node,r.playCue),!0)}craftAfterSync(e,t){if(!this.craftRestored){this.craftRestored=!0;for(let e of vy)this.state.craft?.[e]&&this.world.craftCluster(e,this.state.creekRouteT,!0)}let n=yy.shelter,r=this.craft.syncShelterVisibility(this.state,this.isCraftPointOnCamera(n.x,n.y,n.along));this.world.craftProps.sync(this.state,r,e,this.reduced);for(let e of vy){let n=yy[e];Math.hypot(t.x-n.x,t.z-n.along)<8&&this.audio.preloadCraftCue(e)}let i=this.craft.checkWhisper(this.state,t.x,t.z);i&&(this.pushWhisper(i.text,i.socket),this.save()),this.craft.stepRest(this.state,t.x,t.z,e,this.reduced).learned&&(this.onCraftLearned(`rest`),this.save());let a=this.craft.nearestVerb(this.state,t.x,t.z,Jw)?.verb??null;a!==this.craftHudVerb&&(this.craftHudVerb=a,this.emit())}onCraftLearned(e){this.world.triggerCraftUnlock(e),this.world.craftCluster(e,this.state.creekRouteT,!1),this.audio.playCraftCue(e)}onCraftReused(e,t){t&&this.audio.playCraftCue(e)}maybeSaveSettle(){let e=this.state.creekLifeT;if(this.savedLife<0){this.savedLife=e;return}(Math.abs(e-this.savedLife)>=.05||this.state.ch5Settled&&this.savedLife<1)&&(this.savedLife=e,this.save())}expose(){let e=this;if(this.qa!=null){let t=window;t.__lf={sockets:()=>jg.map(t=>{let n=e.world.anchor(t.id),r=Pg(t.along,t.lat,t.y),i=n?n.position:r,a=e.world.heightAt(i.x,i.z,e.state.creekRouteT),o=i.y-a;return{id:t.id,along:t.along,lat:t.lat,y:t.y,x:i.x,z:i.z,ground:a,dy:o,err:Math.abs(o)}}),state:()=>AC(e.state),info:()=>{let t=e.world.renderer;return{calls:t.info.render.calls,triangles:t.info.render.triangles,geometries:t.info.memory.geometries,textures:t.info.memory.textures,programs:t.info.programs?.length??0,dpr:t.getPixelRatio()}},pos:()=>{let t=e.world.keeper.root.position;return{x:+t.x.toFixed(2),y:+t.y.toFixed(2),z:+t.z.toFixed(2),yaw:+e.yaw.toFixed(2)}},keeper:()=>({skinned:e.world.keeper.skinned,embedded:e.world.keeper.embedded,clip:e.world.keeper.clipName(),bones:e.world.keeper.boneCount(),clips:e.world.keeper.embeddedClipNames(),locked:e.world.keeper.lockedInAction}),keeperKneel:()=>{let t=e.world.keeper,n=t,r=t.embedded?n.actions.get(`kneel`):void 0,i=n.actions.get(`idle`);return{clip:t.clipName(),locked:t.lockedInAction,time:r?.time??0,weight:r?.getEffectiveWeight()??0,idleWeight:i?.getEffectiveWeight()??0,hipY:t.bones.get(`hips`).position.y,mixerTime:t.mixer.time}},keeperPlay:t=>{let n=e.world.keeper;return t===`kneel_scrub_loop`||t===`dig_loop`?n.play(t,!0,.2):t===`release`?n.release():t===`bend`||t===`kneel`?n.playOnce(t,.2):t===`walk`?(n.release(),n.setGait(1.35,`walk`,null)):t===`carry`?(n.release(),n.setGait(1.1,`carry`,`two`)):(n.release(),n.setGait(0,`idle`,null)),{clip:n.clipName(),locked:n.lockedInAction}},cam:()=>{let t=e.world.camera.getWorldDirection(new V),n=e.world.camera.position;return{x:n.x,y:n.y,z:n.z,yaw:Math.atan2(t.x,t.z)}},feet:()=>e.world.keeper.feet(),keeperGround:()=>{let t=e.world.keeper,n=t.visualOffset.position.y,r=t.feet();return{offset:n,groundY:t.root.position.y,visualGroundY:t.root.position.y+n,feetAboveVisualGround:{L:r.L.y-t.root.position.y-n,R:r.R.y-t.root.position.y-n}}},gait:()=>e.world.keeper.gait(),animLog:()=>e.world.keeper.animLog(),fx:()=>e.world.fx(),ambient:()=>e.world.ambient.info(),creekLife:()=>e.world.creekLife.info(),mosq:()=>e.world.mosquitoes.info(),ch5:()=>e.world.ch5.info(),ponds:()=>e.world.pondInfo(e.state),water:()=>e.world.waterInfo(),springs:()=>e.world.springsInfo(),isWet:(t,n)=>e.world.isWet(t,n,e.state),jobs:()=>Object.keys(zC).map(t=>{let n=tw(e.state,t),r=ew(e.state,t),i=e.state.jobs[t].phase;return{id:t,state:i,sockets:jg.filter(e=>e.job===t).map(e=>({id:e.id,state:i===`done`?`done`:e.id===n?`focus`:`idle`,eligible:r&&e.id===n}))}}),hitTargets:(t,n)=>e.hitTargets(t,n),save:()=>localStorage.getItem(EC),placePlayer:(t,n)=>{let r=e.world.keeper.root.position;return e.walkTarget=null,e.nudgeTo=null,e.walked.clear(),r.set(t,0,n),r.y=e.world.deckY(t,n,e.state),e.world.keeper.requestGroundSnap(),e.world.syncKeeperGround(e.state,0),{x:r.x,y:r.y,z:r.z}},screenOf:(t,n)=>e.screenOf(new V(t,e.world.deckY(t,n,e.state),n))},t.__controlsTest={getYaw:()=>e.yaw,getSpeed:()=>e.world.keeper.speed,setKeys:t=>{e.keys=new Set(t)},setStick:(t,n)=>e.setStick(t,n),setSteer:()=>{},setAct:t=>e.setAct(t)}}let t=this.world.keeper.root.position,n=fw();t.set(n.x,0,n.z),t.y=this.world.deckY(t.x,t.z,this.state),this.world.keeper.requestGroundSnap(),this.world.syncKeeperGround(this.state,0)}},Qw=a({component:()=>nT}),$w=e(),eT=[{to:`/study`,label:`Study`},{to:`/palette`,label:`Native palette`},{to:`/bed`,label:`Creek bed`},{to:`/ground`,label:`Rock and soil`},{to:`/grasses`,label:`Grasses`},{to:`/invasives`,label:`Invasives`}];function tT(){return(0,$w.jsx)(`svg`,{width:`40`,height:`40`,viewBox:`0 0 48 48`,"aria-hidden":`true`,className:`text-ink`,children:(0,$w.jsx)(`path`,{fill:`currentColor`,d:`M6 31c7-1 11-8 15-15 1.5 5 2 8 .5 12 7-6 13-8 20-6-7 2-10 7-10 12 5 0 8 3 9 6-7-1-12-1-17 3-3 2-8 3-13 1 4-3 6-8 4-13-4 2-7 2-8.5 0z`})})}function nT(){let e=(0,u.useRef)(null),t=(0,u.useRef)(null),[n,r]=(0,u.useState)(null),[a,o]=(0,u.useState)(!1),[d,f]=(0,u.useState)({x:0,y:0,on:!1}),[p,m]=(0,u.useState)(!1),[h,g]=(0,u.useState)([]),[_,v]=(0,u.useState)(!1),y=(0,u.useRef)(null),b=(0,u.useRef)(0);(0,u.useEffect)(()=>{let n=e.current;if(!n)return;let i=new Zw(n,r,(e,t,n)=>{let r=++b.current;g(i=>[...i.slice(-2),{id:r,kind:e,x:t,y:n}]),window.setTimeout(()=>g(e=>e.filter(e=>e.id!==r)),e===`amber`?230:190)});t.current=i;let a=new URLSearchParams(window.location.search).get(`qa`);v(a===`plate`);let o=window.matchMedia(`(pointer: coarse), (max-width: 800px)`),s=()=>m(o.matches);return s(),o.addEventListener(`change`,s),()=>{o.removeEventListener(`change`,s),i.destroy(),t.current=null}},[]);let x=n?.mode===`play`,S=(0,u.useRef)(null);function C(e){e.stopPropagation(),S.current?.();let n=t.current,r=e.pointerId,i=()=>{window.removeEventListener(`pointerup`,a,!0),window.removeEventListener(`pointercancel`,a,!0),window.removeEventListener(`blur`,i),S.current=null,n?.setAct(!1)},a=e=>{e.pointerId===r&&i()};S.current=i,window.addEventListener(`pointerup`,a,!0),window.addEventListener(`pointercancel`,a,!0),window.addEventListener(`blur`,i),n?.setAct(!0)}let w=(0,u.useCallback)(e=>{if(e)return()=>S.current?.()},[]);function T(e){e.preventDefault(),e.stopPropagation(),y.current={x:e.clientX,y:e.clientY,id:e.pointerId},e.currentTarget.setPointerCapture(e.pointerId),f({x:0,y:0,on:!0})}function E(e){let n=y.current;if(!n||e.pointerId!==n.id)return;let r=e.clientX-n.x,i=e.clientY-n.y,a=Math.hypot(r,i),o=a>44?44/a:1,s=r*o/44,c=i*o/44;f({x:s,y:c,on:!0}),t.current?.setStick(s,c)}function D(e){y.current&&e.pointerId!==y.current.id||(y.current=null,f({x:0,y:0,on:!1}),t.current?.setStick(0,0))}return(0,$w.jsxs)(`main`,{className:`relative h-dvh touch-none overflow-hidden bg-parchment text-ink select-none`,children:[(0,$w.jsx)(`canvas`,{ref:e,className:`absolute inset-0 h-full w-full touch-none`,"aria-label":`Creek trail`}),_&&(0,$w.jsx)(`img`,{src:`/life-formed-play/art/span-worn.jpg`,alt:``,className:`pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40`}),h.map(e=>(0,$w.jsx)(`span`,{"aria-hidden":!0,className:e.kind===`amber`?`lf-ring-amber`:`lf-ring-parchment`,style:{left:e.x,top:e.y}},e.id)),!x&&(0,$w.jsx)(`div`,{className:`absolute inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-4`,children:(0,$w.jsxs)(`div`,{className:`flex w-full max-w-sm flex-col items-center rounded-soft bg-parchment/90 px-6 py-6 text-center shadow-none`,children:[(0,$w.jsx)(tT,{}),(0,$w.jsx)(`h1`,{className:`mt-4 font-display text-5xl font-medium text-balance text-ink`,children:`Life Formed`}),(0,$w.jsx)(`p`,{className:`mt-2 font-display text-xl text-ink/75`,children:`Shape the garden`}),(0,$w.jsx)(`p`,{className:`mt-6 max-w-xs text-pretty text-base leading-relaxed text-ink/80`,children:`Tend the Garden. Bring order to the chaos.`}),(0,$w.jsx)(`button`,{type:`button`,className:`mt-8 h-12 min-w-40 rounded-soft bg-ink px-8 text-parchment`,onClick:()=>t.current?.begin(),children:`Begin`}),(0,$w.jsx)(`button`,{type:`button`,className:`mt-4 inline-flex h-11 items-center text-sm text-ink/70`,onClick:()=>o(!0),children:`Field notes`}),(0,$w.jsxs)(`button`,{type:`button`,className:`mt-2 inline-flex h-11 items-center gap-2 text-sm text-ink/70`,onClick:()=>t.current?.toggleMute(),"aria-label":n?.muted?`Unmute`:`Mute`,"aria-pressed":n?.muted??!1,children:[n?.muted?(0,$w.jsx)(l,{size:18}):(0,$w.jsx)(c,{size:18}),n?.muted?`Muted`:`Sound`]}),(0,$w.jsx)(`p`,{className:`mt-8 text-xs text-ink/60`,children:`Raven Flock — Consider the ravens.`})]})}),a&&!x&&(0,$w.jsx)(`div`,{className:`absolute inset-0 z-30 flex items-center justify-center bg-ink/30 px-6`,children:(0,$w.jsxs)(`div`,{className:`w-full max-w-sm rounded-soft bg-parchment px-6 py-8`,children:[(0,$w.jsx)(`p`,{className:`font-display text-2xl text-ink`,children:`Field notes`}),(0,$w.jsx)(`ul`,{className:`mt-4`,children:eT.map(e=>(0,$w.jsx)(`li`,{children:(0,$w.jsx)(i,{to:e.to,className:`inline-flex h-11 items-center text-ink`,children:e.label})},e.to))}),(0,$w.jsx)(`button`,{type:`button`,className:`mt-4 h-11 text-sm text-ink/70`,onClick:()=>o(!1),children:`Close`}),(0,$w.jsx)(`p`,{className:`mt-6 text-xs text-ink/60`,children:`Raven Flock — Consider the ravens.`})]})}),x&&n?.whisper&&(0,$w.jsx)(`p`,{className:`pointer-events-none absolute inset-x-4 bottom-24 z-10 rounded-soft bg-parchment/90 px-4 py-2 text-center font-display text-lg text-balance text-ink`,children:n.whisper}),x&&n?.verb&&(0,$w.jsx)(`button`,{type:`button`,className:`absolute bottom-4 left-1/2 z-20 h-11 min-w-24 -translate-x-1/2 rounded-full bg-parchment/90 px-4 text-sm text-ink`,ref:w,onPointerDown:C,onPointerUp:e=>{e.stopPropagation(),S.current?.()},onPointerCancel:()=>S.current?.(),children:n.verb}),x&&(0,$w.jsx)(`button`,{type:`button`,className:`absolute top-3 right-3 z-20 inline-flex size-11 items-center justify-center rounded-full bg-parchment/80 text-ink`,onClick:()=>t.current?.toggleMute(),"aria-label":n?.muted?`Unmute`:`Mute`,"aria-pressed":n?.muted??!1,children:n?.muted?(0,$w.jsx)(l,{size:18}):(0,$w.jsx)(c,{size:18})}),x&&n?.canUndo&&(0,$w.jsxs)(`button`,{type:`button`,className:`absolute top-3 left-3 z-20 inline-flex h-11 items-center gap-1 rounded-full bg-parchment/80 px-3 text-sm text-ink`,onClick:()=>t.current?.undoAction(),children:[(0,$w.jsx)(s,{size:16}),`Undo`]}),p&&x&&(0,$w.jsx)(`div`,{className:`absolute bottom-6 left-4 z-20 size-24 touch-none rounded-full border border-ink/15 bg-parchment/70`,onPointerDown:T,onPointerMove:E,onPointerUp:D,onPointerCancel:D,role:`presentation`,"aria-hidden":`true`,children:(0,$w.jsx)(`span`,{className:`absolute top-1/2 left-1/2 size-11 rounded-full bg-ink/80`,style:{transform:`translate(calc(-50% + ${d.x*26}px), calc(-50% + ${d.y*26}px))`}})}),x&&(0,$w.jsx)(`p`,{className:`pointer-events-none absolute inset-x-0 top-3 z-10 text-center text-[10px] text-ink/45`,children:`Raven Flock — Consider the ravens.`})]})}export{Ds as $,Ma as A,Be as At,qt as B,A as Bt,oa as C,he as Ct,Ke as D,f as Dt,Ro as E,se as Et,y as F,Rr as Ft,ko as G,es as Gt,q as H,w as Ht,it as I,ks as It,_ as J,m as K,ss as L,dn as Lt,Wa as M,rt as Mt,v as N,Zi as Nt,qe as O,Ce as Ot,b as P,Ki as Pt,Ms as Q,Fs as R,ps as Rt,Qi as S,be as St,Yr as T,le as Tt,Ci as U,B as Ut,W as V,ne as Vt,Ao as W,V as Wt,Xo as X,g as Y,Un as Z,us as _,fe as _t,mr as a,Qo as at,O as b,F as bt,p as c,nT as component,I as ct,eo as d,Ee as dt,js as et,to as f,Ae as ft,Ps as g,_e as gt,Ji as h,ve as ht,qi as i,Jt as it,Ga as j,Te as jt,Ba as k,He as kt,G as l,we as lt,gn as m,xe as mt,kd as n,Ka as nt,K as o,Se as ot,$a as p,P as pt,h as q,ts as r,nc as rt,Kr as s,Ve as st,Qw as t,Za as tt,U as u,ie as ut,D as v,me as vt,qr as w,M as wt,Ls as x,ye as xt,Wn as y,j as yt,ti as z,x as zt};
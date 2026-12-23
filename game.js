(()=>{var Um=Object.defineProperty;var Fm=(i,t)=>{for(var e in t)Um(i,e,{get:t[e],enumerable:!0})};function of(i){if(!("serviceWorker"in navigator)||!location.protocol.startsWith("http"))return()=>{};let t=navigator.serviceWorker,e=null,n=0,s=0,r=()=>{if(!(!s||!i())){try{if(+sessionStorage.getItem("myitd-tried")>=s)return;sessionStorage.setItem("myitd-tried",s)}catch{return}location.reload()}},a=()=>caches.keys().then(l=>{let c=Math.max(0,...l.map(h=>+(/^myitd-v(\d+)$/.exec(h)||[])[1]||0));c>5&&(s=c,r())}).catch(()=>{}),o=()=>{r(),e&&!document.hidden&&Date.now()-n>1e4&&(n=Date.now(),e.update().catch(()=>{}))};return t.addEventListener("controllerchange",a),document.addEventListener("visibilitychange",o),addEventListener("pageshow",o),t.register("sw.js").then(l=>{e=l,l.active&&!l.installing&&!l.waiting&&a()}).catch(()=>{}),o}var lf=navigator.userAgent.includes("EduSemaiHubApp"),Om=matchMedia("(pointer: coarse)").matches,Ii=0,ca=!1,yh=0,oa=null,la=()=>!1,ha=!1,Uo=!1,vh=()=>history.state&&history.state.back||0;function Mh(){if(!(!oa||lf||ca))if(la())Ii&&(ca=!0,history.go(-Ii),clearTimeout(yh),yh=setTimeout(()=>{ca=!1,Ii=vh()},700));else for(;Ii<8;)history.pushState({back:++Ii},"")}function Bm(){Uo&&!document.fullscreenElement&&(Uo=!1,document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{})),setTimeout(Mh,30)}function cf(){ha=!0,setTimeout(()=>{ha=!1},1500),document.exitFullscreen().catch(()=>{})}function hf(i){if(oa=i.back,la=i.first||la,Ii=vh(),lf){window.hubBack=()=>(oa(),!0);return}addEventListener("popstate",()=>{let t=Ii;if(Ii=vh(),ca){ca=!1,clearTimeout(yh);return}Ii<t&&(oa(),la()&&Mh())});for(let t of["pointerup","click","keydown"])addEventListener(t,e=>{e.isTrusted&&(e.target.closest&&e.target.closest("[data-leave]")&&(Uo=!1),Bm())},!0);document.addEventListener("fullscreenchange",()=>{if(document.fullscreenElement){ha=!1;return}if(ha||!Om){ha=!1;return}setTimeout(()=>{document.hidden||document.fullscreenElement||(Uo=!0,oa(),la()&&Mh())},150)})}var Pi=window.parent!==window&&window.name==="all-games",fa=i=>window.parent.postMessage({allGames:i},"*"),ua=["../00-all-games/","../edusemaihub/"],Eh="",da=null;location.protocol.startsWith("http")?/\/\d\d-[^/]*\/[^/]*$/.test(location.pathname)||ua.reverse():ua.pop();function df(i){if(i>=ua.length)return;let t=new Image;t.onload=()=>{Eh=ua[i],da&&da()},t.onerror=()=>df(i+1),t.src=ua[i]+"here.png"}Pi||df(0);var Sh=!1,ff=()=>{Sh||(Sh=!0,setTimeout(()=>{Sh=!1},1500),Pi?fa("home"):location.href=Eh+"index.html")};function pf(i){da=()=>{da=null,i(ff)},(Pi||Eh)&&da()}var uf='fill="none" stroke-linecap="round" stroke-linejoin="round"',km=i=>`<path d="${i}" ${uf} stroke="#3a2413" stroke-width="19"/><path d="${i}" ${uf} stroke="#fffaf0" stroke-width="9"/>`,mf=i=>`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="9" width="90" height="82" rx="15" fill="#4fa3c7" stroke="#3a2413" stroke-width="6"/>${km(i)}</svg>`,zm=mf("M46 54 L24 75 M24 57 V75 H43 M54 46 L76 25 M57 25 H76 V43"),Hm=mf("M22 77 L43 57 M25 57 H43 V75 M78 23 L57 43 M57 25 V43 H75"),Oo=!!document.fullscreenElement,Bo=Pi||!!document.fullscreenEnabled,Fo=[],Vm=()=>{if(Pi)return fa("screen");document.fullscreenElement?cf():document.documentElement.requestFullscreen().catch(()=>{})};function Th(){Fo=Fo.filter(i=>i.fresh||i.b.isConnected);for(let i of Fo){let t=Oo?i.small:i.big,e=i.b.querySelector("i");if(e&&(e.innerHTML=Oo?Hm:zm),i.b.setAttribute("aria-label",t.replace(/<[^>]+>/g," ")),i.b.hidden=!Bo,i.b.style.display=Bo?"":"none",i.names){let n=i.b.querySelector("."+i.names);n||(n=document.createElement("span"),n.className=i.names,i.b.append(n)),n.innerHTML=t}}}function gf(i,{big:t="Full screen",small:e="Small screen",names:n=""}={}){if(!Bo)return null;let s={b:i(Vm),big:t,small:e,names:n,fresh:!0};return Fo.push(s),Th(),setTimeout(()=>{s.fresh=!1},1e3),s.b}document.addEventListener("fullscreenchange",()=>{Pi||(Oo=!!document.fullscreenElement,Th())});addEventListener("message",i=>{if(!(!Pi||i.source!==window.parent||!i.data)){if(i.data.allGames==="back"){fa("heard"),bh()?ff():xf();return}i.data.allGames==="state"&&(Oo=!!i.data.full,Bo=!!i.data.can,Th())}});var bh=()=>!!document.querySelector(".layer.title");function xf(){let i=[...document.querySelectorAll(".layer [data-back]"),...document.querySelectorAll(".layer .corner.l button")].find(t=>t.getClientRects().length&&!t.disabled);i&&i.click()}if(Pi)for(let i of["pointerup","click","keydown"])addEventListener(i,t=>{t.isTrusted&&fa("touch")},!0);else hf({back:()=>{bh()||xf()},first:bh});Pi&&fa("hello");var ip=0,uu=1,sp=2;var Hs=1,rp=2,Vr=3,cs=0,Ke=1,Ve=2,Vs=0,Gr=1,du=2,fu=3,pu=4,ap=5;var Gs=100,op=101,lp=102,cp=103,hp=104,up=200,dp=201,fp=202,pp=203,mu=204,gu=205,mp=206,gp=207,xp=208,_p=209,yp=210,vp=211,Mp=212,Sp=213,bp=214,_l=0,yl=1,vl=2,Er=3,Ml=4,Sl=5,bl=6,El=7,xu=0,Ep=1,Tp=2,Si=0,_u=1,yu=2,vu=3,Mu=4,Su=5,bu=6,Eu=7;var Tu=300,zi=301,hs=302,so=303,ro=304,Tr=1e3,pi=1001,Tl=1002,Ne=1003,jl=1004;var wu=1005;var _n=1006,wp=1007;var Ws=1008;var wn=1009,Au=1010,Ru=1011,Wr=1012,tc=1013,ii=1014,Sn=1015,si=1016,ec=1017,nc=1018,Xs=1020,Cu=35902,Iu=35899,Pu=1021,Lu=1022,ri=1023,gi=1026,bi=1027,Xr=1028,ic=1029,us=1030,sc=1031;var rc=1033,ao=33776,oo=33777,lo=33778,co=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,dc=37496,fc=37488,pc=37489,ho=37490,mc=37491,gc=37808,xc=37809,_c=37810,yc=37811,vc=37812,Mc=37813,Sc=37814,bc=37815,Ec=37816,Tc=37817,wc=37818,Ac=37819,Rc=37820,Cc=37821,Ic=36492,Pc=36494,Lc=36495,Dc=36283,Nc=36284,uo=36285,Uc=36286;var wa=2300,wl=2301,gl=2302,tu=2303,eu=2400,nu=2401,iu=2402;var Ap=3200;var Fc=0,Rp=1,Hi="",rn="srgb",Aa="srgb-linear",Ra="linear",Se="srgb";var xl=7680,Du=7681;var Nu=517;var Cp=519,Ip=512,Pp=513,Lp=514,Uu=515,Dp=516,Np=517,Fu=518,Ou=519,Bu=35044;var ku="300 es",Gn=2e3,wr=2001;function Gm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wm.Float16Array=Float16Array);function Xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){let i=Ca("canvas");return i.style.display="block",i}var _f={},Ar=null;function Ia(...i){let t="THREE."+i.shift();Ar?Ar("log",t,...i):console.log(t,...i)}function Fp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Fp(i);let t="THREE."+i.shift();if(Ar)Ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=Fp(i);let t="THREE."+i.shift();if(Ar)Ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mi(...i){let t=i.join(" ");t in _f||(_f[t]=!0,Wt(...i))}function Op(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bp={[_l]:_l,[vl]:bl,[Ml]:Ml,[Er]:Sl,[yl]:yl,[bl]:vl,[El]:El,[Sl]:Er},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wh=Math.PI/180,Al=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function qm(i,t){return(i%t+t)%t}function Ah(i,t,e){return(1-e)*i+e*t}function Oc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Xu=class Xu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xu.prototype.isVector2=!0;var at=Xu,He=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let x=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);x=Math.sin(x*y)/S,o=Math.sin(o*y)/S,l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+_*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qu=class qu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qu.prototype.isVector3=!0;var I=qu,Rh=new I,yf=new He,Yu=class Yu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],x=s[6],y=s[1],S=s[4],M=s[7],A=s[2],E=s[5],g=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*m+o*S+l*E,r[6]=a*x+o*M+l*g,r[1]=c*_+h*y+u*A,r[4]=c*m+h*S+u*E,r[7]=c*x+h*M+u*g,r[2]=d*_+f*y+p*A,r[5]=d*m+f*S+p*E,r[8]=d*x+f*M+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yu.prototype.isMatrix3=!0;var Zt=Yu,Ch=new Zt,vf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){let i={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Aa]:{primaries:t,whitePoint:n,transfer:Ra,toXYZ:vf,fromXYZ:Mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:vf,fromXYZ:Mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var fe=Ym();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,Rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rr===void 0&&(rr=Ca("canvas")),rr.width=t.width,rr.height=t.height;let s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$m=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ih(s[a].image)):r.push(Ih(s[a]))}else r=Ih(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Zm=0,Ph=new I,yn=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=_n,a=Ws,o=ri,l=wn,c=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ds(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Tu;yn.DEFAULT_ANISOTROPY=1;var $u=class $u{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,A=(x+1)/2,E=(h+d)/4,g=(u+_)/4,v=(p+m)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=g/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$u.prototype.isVector4=!0;var Ce=$u,Cl=class extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pa=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ql=class Ql{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ql().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),a=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jm,t,Km)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ji.crossVectors(n,In),Ji.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ji.crossVectors(n,In)),Ji.normalize(),ko.crossVectors(In,Ji),s[0]=Ji.x,s[4]=ko.x,s[8]=In.x,s[1]=Ji.y,s[5]=ko.y,s[9]=In.y,s[2]=Ji.z,s[6]=ko.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],x=n[14],y=n[3],S=n[7],M=n[11],A=n[15],E=s[0],g=s[4],v=s[8],R=s[12],w=s[1],L=s[5],k=s[9],N=s[13],z=s[2],U=s[6],Y=s[10],H=s[14],K=s[3],G=s[7],et=s[11],dt=s[15];return r[0]=a*E+o*w+l*z+c*K,r[4]=a*g+o*L+l*U+c*G,r[8]=a*v+o*k+l*Y+c*et,r[12]=a*R+o*N+l*H+c*dt,r[1]=h*E+u*w+d*z+f*K,r[5]=h*g+u*L+d*U+f*G,r[9]=h*v+u*k+d*Y+f*et,r[13]=h*R+u*N+d*H+f*dt,r[2]=p*E+_*w+m*z+x*K,r[6]=p*g+_*L+m*U+x*G,r[10]=p*v+_*k+m*Y+x*et,r[14]=p*R+_*N+m*H+x*dt,r[3]=y*E+S*w+M*z+A*K,r[7]=y*g+S*L+M*U+A*G,r[11]=y*v+S*k+M*Y+A*et,r[15]=y*R+S*N+M*H+A*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],x=t[15],y=l*f-c*d,S=o*f-c*u,M=o*d-l*u,A=a*f-c*h,E=a*d-l*h,g=a*u-o*h;return e*(_*y-m*S+x*M)-n*(p*y-m*A+x*E)+s*(p*S-_*A+x*g)-r*(p*M-_*E+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],x=t[15],y=e*o-n*a,S=e*l-s*a,M=e*c-r*a,A=n*l-s*o,E=n*c-r*o,g=s*c-r*l,v=h*_-u*p,R=h*m-d*p,w=h*x-f*p,L=u*m-d*_,k=u*x-f*_,N=d*x-f*m,z=y*N-S*k+M*L+A*w-E*R+g*v;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/z;return t[0]=(o*N-l*k+c*L)*U,t[1]=(s*k-n*N-r*L)*U,t[2]=(_*g-m*E+x*A)*U,t[3]=(d*E-u*g-f*A)*U,t[4]=(l*w-a*N-c*R)*U,t[5]=(e*N-s*w+r*R)*U,t[6]=(m*M-p*g-x*S)*U,t[7]=(h*g-d*M+f*S)*U,t[8]=(a*k-o*w+c*v)*U,t[9]=(n*w-e*k-r*v)*U,t[10]=(p*E-_*M+x*y)*U,t[11]=(u*M-h*E-f*y)*U,t[12]=(o*R-a*L-l*v)*U,t[13]=(e*L-n*R+s*v)*U,t[14]=(_*S-p*A-m*y)*U,t[15]=(h*A-u*S+d*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,m=a*u,x=o*u,y=l*c,S=l*h,M=l*u,A=n.x,E=n.y,g=n.z;return s[0]=(1-(_+x))*A,s[1]=(f+M)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+x))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+S)*g,s[9]=(m-y)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,u=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Gn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===wr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Gn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===wr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ql.prototype.isMatrix4=!0;var Kt=Ql,ar=new I,Qn=new Kt,Jm=new I(0,0,0),Km=new I(1,1,1),Ji=new I,ko=new I,In=new I,Sf=new Kt,bf=new He,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qm=0,Ef=new I,or=new He,Li=new Kt,zo=new I,pa=new I,jm=new I,tg=new He,Tf=new I(1,0,0),wf=new I(0,1,0),Af=new I(0,0,1),Rf={type:"added"},eg={type:"removed"},lr={type:"childadded",child:null},Lh={type:"childremoved",child:null},Dh=!0,Nh=!0,Je=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new vn,n=new He,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Zt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Dh,this.matrixWorldAutoUpdate=Nh,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return Ef.copy(t).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(pa,zo,this.up):Li.lookAt(zo,pa,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Li),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rf),lr.child=t,this.dispatchEvent(lr),lr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(eg),Lh.child=t,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rf),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,tg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh=t}};Je.DEFAULT_UP=new I(0,1,0);var ce=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},ng={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ng)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},As={h:0,s:0,l:0};function Uh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=qm(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Uh(a,r,t+1/3),this.g=Uh(a,r,t),this.b=Uh(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Hp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return fe.workingToColorSpace(fn.copy(this),t),Math.round(re(fn.r*255,0,255))*65536+Math.round(re(fn.g*255,0,255))*256+Math.round(re(fn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=rn){fe.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(As),jn.s===0&&(jn.h=As.h),As.s===0&&(As.h=jn.h);let n=Ah(jn.h,As.h,e),s=Ah(jn.s,As.s,e),r=Ah(jn.l,As.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Dt;Dt.NAMES=Hp;var La=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ts=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new I,Di=new I,Fh=new I,Ni=new I,cr=new I,hr=new I,Cf=new I,Oh=new I,Bh=new I,kh=new I,zh=new Ce,Hh=new Ce,Vh=new Ce,Pr=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Di.subVectors(n,e),Fh.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(Di),l=ti.dot(Fh),c=Di.dot(Di),h=Di.dot(Fh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return zh.setScalar(0),Hh.setScalar(0),Vh.setScalar(0),zh.fromBufferAttribute(t,e),Hh.fromBufferAttribute(t,n),Vh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zh,r.x),a.addScaledVector(Hh,r.y),a.addScaledVector(Vh,r.z),a}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Di.subVectors(t,e),ti.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ti.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;cr.subVectors(s,n),hr.subVectors(r,n),Oh.subVectors(t,n);let l=cr.dot(Oh),c=hr.dot(Oh);if(l<=0&&c<=0)return e.copy(n);Bh.subVectors(t,s);let h=cr.dot(Bh),u=hr.dot(Bh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(cr,a);kh.subVectors(t,r);let f=cr.dot(kh),p=hr.dot(kh);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(hr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Cf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Cf,o);let x=1/(m+_+d);return a=_*x,o=d*x,e.copy(n).addScaledVector(cr,a).addScaledVector(hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ma),Vo.subVectors(this.max,ma),ur.subVectors(t.a,ma),dr.subVectors(t.b,ma),fr.subVectors(t.c,ma),!Gh(ig,ur,dr,fr,Vo)))return!1;Ki.subVectors(dr,ur),Qi.subVectors(fr,dr),Rs.subVectors(ur,fr);let e=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-Rs.z,Rs.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,Rs.z,0,-Rs.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-Rs.y,Rs.x,0];return Gh(e,ur,dr,fr,Vo)?(Go.crossVectors(Ki,Qi),e=[Go.x,Go.y,Go.z],Gh(e,ur,dr,fr,Vo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new I,new I,new I,new I,new I,new I,new I,new I],ei=new I,Ho=new Mn,ur=new I,dr=new I,fr=new I,Ki=new I,Qi=new I,Rs=new I,ma=new I,Vo=new I,Go=new I,Cs=new I,ig=[1,0,0,0,1,0,0,0,1];function Gh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qe=new I,Wo=new at,sg=0,on=class extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zp(t,this.array)}};var Lr=class extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}},rg=new Mn,ga=new I,Wh=new I,es=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);let e=ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ga,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(Wh)),this.expandByPoint(ga.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ag=0,Vn=new Kt,Xh=new Je,pr=new I,Pn=new Mn,xa=new Mn,di=new I,Xo=new I,qo=new I,be=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gm(t)?Dr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Xh.lookAt(t),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xo.addVectors(this.boundingBox.min,Pn.min),qo.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Xo),this.boundingBox.expandByPoint(qo)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Xo.addVectors(Pn.min,xa.min),qo.addVectors(Pn.max,xa.max),Pn.expandByPoint(Xo),Pn.expandByPoint(qo)):(Pn.expandByPoint(xa.min),Pn.expandByPoint(xa.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)di.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(t,c),di.add(pr)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;let h=new I,u=new I,d=new I,f=new at,p=new at,_=new at,m=new I,x=new I;function y(R,w,L){c[R]=c[w]=c[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let k=1/(p.x*_.y-_.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(k),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(k),o[R].add(m),o[w].add(m),o[L].add(m),l[R].add(x),l[w].add(x),l[L].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,w=S.length;R<w;++R){let L=S[R],k=L.start,N=L.count;for(let z=k,U=Math.min(t.count,k+N);z<U;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new I,A=new I,E=new I,g=new I;function v(R){E.fromBufferAttribute(s,R),g.copy(E);let w=o[R];M.copy(w),M.sub(E.multiplyScalar(E.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),A.crossVectors(g,w);let k=A.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,k)}for(let R=0,w=n.count;R<w;++R)c[R]&&v(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new on(d,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Da=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=If(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=If(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function If(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ds()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var xn=new I,Nr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new on(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zp(t,this.data.array)}},qh=new I,og=new I,lg=new Zt,ni=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qh.subVectors(n,e).cross(og.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lg.getNormalMatrix(t),s=this.coplanarPoint(qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cg=0,Bi=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Gr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=gu,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ur=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mr,_a=new I,gr=new I,xr=new I,_r=new at,ya=new at,Vp=new Kt,Yo=new I,va=new I,$o=new I,Pf=new at,Yh=new at,Lf=new at,Na=class extends Je{constructor(t=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Da(e,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Nr(n,3,0,!1)),mr.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=mr,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Vp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Zo(Yo.set(-.5,-.5,0),xr,a,gr,s,r),Zo(va.set(.5,-.5,0),xr,a,gr,s,r),Zo($o.set(.5,.5,0),xr,a,gr,s,r),Pf.set(0,0),Yh.set(1,0),Lf.set(1,1);let o=t.ray.intersectTriangle(Yo,va,$o,!1,_a);if(o===null&&(Zo(va.set(-.5,.5,0),xr,a,gr,s,r),Yh.set(0,1),o=t.ray.intersectTriangle(Yo,$o,va,!1,_a),o===null))return;let l=t.ray.origin.distanceTo(_a);l<t.near||l>t.far||e.push({distance:l,point:_a.clone(),uv:Pr.getInterpolation(_a,Yo,va,$o,Pf,Yh,Lf,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Zo(i,t,e,n,s,r){_r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ya.x=r*_r.x-s*_r.y,ya.y=s*_r.x+r*_r.y):ya.copy(_r),i.copy(t),i.x+=ya.x,i.y+=ya.y,i.applyMatrix4(Vp)}var Fi=new I,$h=new I,Jo=new I,Ko=new I,Ua=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$h.copy(t).add(e).multiplyScalar(.5),Jo.copy(e).sub(t).normalize(),Ko.copy(this.origin).sub($h);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Jo),o=Ko.dot(this.direction),l=-Ko.dot(Jo),c=Ko.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($h).addScaledVector(Jo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,x=n.x-a.x,y=n.y-a.y,S=n.z-a.z,M=Math.abs(l),A=Math.abs(c),E=Math.abs(h),g,v,R,w,L,k,N,z,U,Y,H,K;if(M>=A&&M>=E?(R=l,k=u,U=p,K=x,l>=0?(g=c,v=h,w=d,L=f,N=_,z=m,Y=y,H=S):(g=h,v=c,w=f,L=d,N=m,z=_,Y=S,H=y)):A>=E?(R=c,k=d,U=_,K=y,c>=0?(g=h,v=l,w=f,L=u,N=m,z=p,Y=S,H=x):(g=l,v=h,w=u,L=f,N=p,z=m,Y=x,H=S)):(R=h,k=f,U=m,K=S,h>=0?(g=l,v=c,w=u,L=d,N=p,z=_,Y=x,H=y):(g=c,v=l,w=d,L=u,N=_,z=p,Y=y,H=x)),R===0)return null;let G=g/R,et=v/R,dt=1/R,st=w-G*k,Ht=L-et*k,D=N-G*U,V=z-et*U,Z=Y-G*K,rt=H-et*K,it=Z*V-rt*D,Rt=st*rt-Ht*Z,jt=D*Ht-V*st;if(s){if(it<0||Rt<0||jt<0)return null}else if((it<0||Rt<0||jt<0)&&(it>0||Rt>0||jt>0))return null;let Ut=it+Rt+jt;if(Ut===0)return null;let qt=dt*(it*k+Rt*U+jt*K);return(Ut>0?qt<0:qt>0)?null:this.at(qt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Df=new Kt,Is=new Ua,Qo=new es,Nf=new I,jo=new I,tl=new I,el=new I,Uf=new I,Ff=new I,Of=new I,nl=new at,il=new at,sl=new at,Zh=new Ce,rl=new Ce,Bf=new I,al=new I,pe=class extends Je{constructor(t=new be,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){rl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Zh.fromBufferAttribute(a[c],e),o?rl.addScaledVector(Zh,u):rl.addScaledVector(Zh.sub(n),u))}n.add(rl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(Qo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Qo,Nf)===null||Is.origin.distanceToSquared(Nf)>(t.far-t.near)**2))&&(Df.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Df),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=S;M<A;M+=3){let E=o.getX(M),g=o.getX(M+1),v=o.getX(M+2);s=ol(this,x,t,n,c,h,u,E,g,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let y=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=ol(this,a,t,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=S;M<A;M+=3){let E=M,g=M+1,v=M+2;s=ol(this,x,t,n,c,h,u,E,g,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let y=m,S=m+1,M=m+2;s=ol(this,a,t,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hg(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===cs,o),l===null)return null;al.copy(o),al.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(al);return c<e.near||c>e.far?null:{distance:c,point:al.clone(),object:i}}function ol(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,jo),i.getVertexAttribute("position",l,tl),i.getVertexAttribute("position",c,el);let h=hg(i,t,e,n,jo,tl,el,Bf);if(h){let u=new I;Pr.getBarycoord(Bf,jo,tl,el,u),s&&(i.getVertexAttribute("uv",o,nl),i.getVertexAttribute("uv",l,il),i.getVertexAttribute("uv",c,sl),h.uv=new at().addScaledVector(nl,u.x).addScaledVector(il,u.y).addScaledVector(sl,u.z)),r&&(i.getVertexAttribute("uv1",o,nl),i.getVertexAttribute("uv1",l,il),i.getVertexAttribute("uv1",c,sl),h.uv1=new at().addScaledVector(nl,u.x).addScaledVector(il,u.y).addScaledVector(sl,u.z)),a&&(i.getVertexAttribute("normal",o,Uf),i.getVertexAttribute("normal",l,Ff),i.getVertexAttribute("normal",c,Of),h.normal=new I().addScaledVector(Uf,u.x).addScaledVector(Ff,u.y).addScaledVector(Of,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Pr.getNormal(jo,tl,el,d.normal),h.face=d,h.barycoord=u}return h}var Ds=class extends yn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ne,h=Ne,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends on{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new Kt,kf=new Kt,ll=[],zf=new Mn,ug=new Kt,Ma=new pe,Sa=new es,Ns=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ug)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),zf.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(zf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),Sa.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(Sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),t.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),kf.multiplyMatrices(n,yr),Ma.matrixWorld=kf,Ma.raycast(t,ll);for(let a=0,o=ll.length;a<o;a++){let l=ll[a];l.instanceId=r,l.object=this,e.push(l)}ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,Xr,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new es,dg=new at(.5,.5),cl=new I,ns=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],x=r[11],y=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,x-p,A-y).normalize(),s[1].setComponents(c+a,f+h,x+p,A+y).normalize(),s[2].setComponents(c+o,f+u,x+_,A+S).normalize(),s[3].setComponents(c-o,f-u,x-_,A-S).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,x-m,A-M).normalize();else if(s[4].setComponents(c-l,f-d,x-m,A-M).normalize(),e===Gn)s[5].setComponents(c+l,f+d,x+m,A+M).normalize();else if(e===wr)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=dg.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hf=new Kt,Pl=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(Hf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fa=class extends yn{constructor(t=[],e=zi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Us=class extends yn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends yn{constructor(t,e,n=ii,s,r,a,o=Ne,l=Ne,c,h=gi,u=1){if(h!==gi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oa=class extends ki{constructor(t,e=ii,n=zi,s,r,a=Ne,o=Ne,l,c=gi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ba=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_i=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function p(_,m,x,y,S,M,A,E,g,v,R){let w=M/g,L=A/v,k=M/2,N=A/2,z=E/2,U=g+1,Y=v+1,H=0,K=0,G=new I;for(let et=0;et<Y;et++){let dt=et*L-N;for(let st=0;st<U;st++){let Ht=st*w-k;G[_]=Ht*y,G[m]=dt*S,G[x]=z,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[x]=E>0?1:-1,h.push(G.x,G.y,G.z),u.push(st/g),u.push(1-et/v),H+=1}}for(let et=0;et<v;et++)for(let dt=0;dt<g;dt++){let st=d+dt+U*et,Ht=d+dt+U*(et+1),D=d+(dt+1)+U*(et+1),V=d+(dt+1)+U*et;l.push(st,Ht,V),l.push(Ht,D,V),K+=6}o.addGroup(f,K,R),f+=K,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Fs=class i extends be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,_=s+1,m=new I,x=new I;for(let y=0;y<=p;y++){let S=0,M=0,A=0,E=0;if(y<=n){let R=y/n,w=R*Math.PI/2;M=-h-t*Math.cos(w),A=t*Math.sin(w),E=-t*Math.cos(w),S=R*u}else if(y<=n+r){let R=(y-n)/r;M=-h+R*e,A=t,E=0,S=u+R*d}else{let R=(y-n-r)/n,w=R*Math.PI/2;M=h+t*Math.sin(w),A=t*Math.cos(w),E=t*Math.sin(w),S=u+d+R*u}let g=Math.max(0,Math.min(1,S/f)),v=0;y===0?v=-.5/s:y===p&&(v=.5/s);for(let R=0;R<=s;R++){let w=R/s,L=w*Math.PI*2,k=Math.sin(L),N=Math.cos(L);x.x=-A*N,x.y=M,x.z=A*k,o.push(x.x,x.y,x.z),m.set(-A*N,E,A*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+v,g)}if(y>0){let R=(y-1)*_;for(let w=0;w<s;w++){let L=R+w,k=R+w+1,N=y*_+w,z=y*_+w+1;a.push(L,k,N),a.push(k,z,N)}}}this.setIndex(a),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ka=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yi=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=n/2,x=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function y(){let M=new I,A=new I,E=0,g=(e-t)/n;for(let v=0;v<=r;v++){let R=[],w=v/r,L=w*(e-t)+t;for(let k=0;k<=s;k++){let N=k/s,z=N*l+o,U=Math.sin(z),Y=Math.cos(z);A.x=L*U,A.y=-w*n+m,A.z=L*Y,u.push(A.x,A.y,A.z),M.set(U,g,Y).normalize(),d.push(M.x,M.y,M.z),f.push(N,1-w),R.push(p++)}_.push(R)}for(let v=0;v<s;v++)for(let R=0;R<r;R++){let w=_[R][v],L=_[R+1][v],k=_[R+1][v+1],N=_[R][v+1];(t>0||R!==0)&&(h.push(w,L,N),E+=3),(e>0||R!==r-1)&&(h.push(L,k,N),E+=3)}c.addGroup(x,E,0),x+=E}function S(M){let A=p,E=new at,g=new I,v=0,R=M===!0?t:e,w=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),p++;let L=p;for(let k=0;k<=s;k++){let z=k/s*l+o,U=Math.cos(z),Y=Math.sin(z);g.x=R*Y,g.y=m*w,g.z=R*U,u.push(g.x,g.y,g.z),d.push(0,w,0),E.x=U*.5+.5,E.y=Y*.5*w+.5,f.push(E.x,E.y),p++}for(let k=0;k<s;k++){let N=A+k,z=L+k;M===!0?h.push(z,z+1,N):h.push(z+1,z,N),v+=3}c.addGroup(x,v,M===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},za=class i extends yi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ha=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new I,M=new I,A=new I;for(let E=0;E<e.length;E+=3)f(e[E+0],S),f(e[E+1],M),f(e[E+2],A),l(S,M,A,y)}function l(y,S,M,A){let E=A+1,g=[];for(let v=0;v<=E;v++){g[v]=[];let R=y.clone().lerp(M,v/E),w=S.clone().lerp(M,v/E),L=E-v;for(let k=0;k<=L;k++)k===0&&v===E?g[v][k]=R:g[v][k]=R.clone().lerp(w,k/L)}for(let v=0;v<E;v++)for(let R=0;R<2*(E-v)-1;R++){let w=Math.floor(R/2);R%2===0?(d(g[v][w+1]),d(g[v+1][w]),d(g[v][w])):(d(g[v][w+1]),d(g[v+1][w+1]),d(g[v+1][w]))}}function c(y){let S=new I;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let y=new I;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=m(y)/2/Math.PI+.5,A=x(y)/Math.PI+.5;a.push(M,1-A)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let S=a[y+0],M=a[y+2],A=a[y+4],E=Math.max(S,M,A),g=Math.min(S,M,A);E>.9&&g<.1&&(S<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,S){let M=y*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let y=new I,S=new I,M=new I,A=new I,E=new at,g=new at,v=new at;for(let R=0,w=0;R<r.length;R+=9,w+=6){y.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),E.set(a[w+0],a[w+1]),g.set(a[w+2],a[w+3]),v.set(a[w+4],a[w+5]),A.copy(y).add(S).add(M).divideScalar(3);let L=m(A);_(E,w+0,y,L),_(g,w+2,S,L),_(v,w+4,M,L)}}function _(y,S,M,A){A<0&&y.x===1&&(a[S]=y.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Kt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends Or{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Vf=new I,Gf=new I,Jh=new zu,Kh=new zu,Qh=new zu,Wn=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gf.subVectors(s[0],s[1]).add(s[0]),c=Gf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Vf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Jh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),Kh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),Qh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Jh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Kh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Qh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Jh.calc(l),Kh.calc(l),Qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function fg(i,t){let e=1-i;return e*e*t}function pg(i,t){return 2*(1-i)*i*t}function mg(i,t){return i*i*t}function Ea(i,t,e,n){return fg(i,t)+pg(i,e)+mg(i,n)}function gg(i,t){let e=1-i;return e*e*e*t}function xg(i,t){let e=1-i;return 3*e*e*i*t}function _g(i,t){return 3*(1-i)*i*i*t}function yg(i,t){return i*i*i*t}function Ta(i,t,e,n,s){return gg(i,t)+xg(i,e)+_g(i,n)+yg(i,s)}var Va=class extends Dn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ta(t,s.x,r.x,a.x,o.x),Ta(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends Dn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ta(t,s.x,r.x,a.x,o.x),Ta(t,s.y,r.y,a.y,o.y),Ta(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Dn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Dn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Dn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ea(t,s.x,r.x,a.x),Ea(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Dn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ea(t,s.x,r.x,a.x),Ea(t,s.y,r.y,a.y),Ea(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Wf(o,l.x,c.x,h.x,u.x),Wf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Wn,CubicBezierCurve:Va,CubicBezierCurve3:Dl,EllipseCurve:Or,LineCurve:Ga,LineCurve3:Nl,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Xa,SplineCurve:qa}),Fl=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ul[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ya=class extends Fl{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ga(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wa(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Va(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Or(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Os=class extends Ya{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ya().fromJSON(s))}return this}};function vg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Gp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Tg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return $a(r,a,e,o,l,c,0),a}function Gp(i,t,e,n,s){let r;if(s===Fg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Xf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Xf(a/n|0,i[a],i[a+1],r);return r&&Br(r,r.next)&&(Ja(r),r=r.next),r}function Bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $a(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ig(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sg(i,n,s,r):Mg(i)){t.push(l.i,i.i,c.i),Ja(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=bg(Bs(i),t),$a(i,t,e,n,s,r,2)):a===2&&Eg(i,t,e,n,s,r):$a(Bs(i),t,e,n,s,r,1);break}}}function Mg(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ba(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),x=su(f,p,t,e,n),y=su(_,m,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=x&&M&&M.z<=y;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&ba(o,h,l,u,c,d,S.x,S.y)&&Oe(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ba(o,h,l,u,c,d,M.x,M.y)&&Oe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&ba(o,h,l,u,c,d,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&ba(o,h,l,u,c,d,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function bg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Br(n,s)&&Xp(n,e,e.next,s)&&Za(n,s)&&Za(s,n)&&(t.push(n.i,e.i,s.i),Ja(e),Ja(e.next),e=i=s),e=e.next}while(e!==i);return Bs(e)}function Eg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dg(a,o)){let l=qp(a,o);a=Bs(a,a.next),l=Bs(l,l.next),$a(a,t,e,n,s,r,0),$a(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Gp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Lg(c))}s.sort(wg);for(let r=0;r<s.length;r++)e=Ag(s[r],e);return e}function wg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ag(i,t){let e=Rg(i,t);if(!e)return t;let n=qp(e,i);return Bs(n,n.next),Bs(e,e.next)}function Rg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Br(i,e))return e;do{if(Br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Wp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Za(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Cg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Cg(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Ig(i,t,e,n){let s=i;do s.z===0&&(s.z=su(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pg(s)}function Pg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function su(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ba(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Wp(i,t,e,n,s,r,a,o)}function Dg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ng(i,t)&&(Za(i,t)&&Za(t,i)&&Ug(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Br(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function Xp(i,t,e,n){let s=ul(Oe(i,t,e)),r=ul(Oe(i,t,n)),a=ul(Oe(e,n,i)),o=ul(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&hl(i,e,t)||r===0&&hl(i,n,t)||a===0&&hl(e,i,n)||o===0&&hl(e,t,n))}function hl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ul(i){return i>0?1:i<0?-1:0}function Ng(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Za(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Ug(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qp(i,t){let e=ru(i.i,i.x,i.y),n=ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xf(i,t,e,n){let s=ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ru(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var au=class{static triangulate(t,e,n=2){return vg(t,e,n)}},Ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];qf(t),Yf(n,t);let a=t.length;e.forEach(qf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Yf(n,e[l]);let o=au.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var kr=class i extends be{constructor(t=new Os([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Og,S,M=!1,A,E,g,v;if(x){S=x.getSpacedPoints(h),M=!0,d=!1;let tt=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(h,tt),E=new I,g=new I,v=new I}d||(m=0,f=0,p=0,_=0);let R=o.extractPoints(c),w=R.shape,L=R.holes;!Ls.isClockWise(w)&&(w=w.reverse());for(let tt=0,mt=L.length;tt<mt;tt++){let ht=L[tt];Ls.isClockWise(ht)&&(L[tt]=ht.reverse())}function N(tt){let ht=10000000000000001e-36,ft=tt[0];for(let xt=1;xt<=tt.length;xt++){let Jt=xt%tt.length,Ot=tt[Jt],ae=Ot.x-ft.x,ue=Ot.y-ft.y,ye=ae*ae+ue*ue,B=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(ft.x),Math.abs(ft.y)),We=ht*B*B;if(ye<=We){tt.splice(Jt,1),xt--;continue}ft=Ot}}N(w),L.forEach(N);let z=L.length,U=w;for(let tt=0;tt<z;tt++){let mt=L[tt];w=w.concat(mt)}function Y(tt,mt,ht){return mt||zt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(mt,ht)}let H=w.length;function K(tt,mt,ht){let ft,xt,Jt,Ot=tt.x-mt.x,ae=tt.y-mt.y,ue=ht.x-tt.x,ye=ht.y-tt.y,B=Ot*Ot+ae*ae,We=Ot*ye-ae*ue;if(Math.abs(We)>Number.EPSILON){let oe=Math.sqrt(B),Ae=Math.sqrt(ue*ue+ye*ye),_t=mt.x-ae/oe,ke=mt.y+Ot/oe,Vt=ht.x-ye/Ae,Yt=ht.y+ue/Ae,C=((Vt-_t)*ye-(Yt-ke)*ue)/(Ot*ye-ae*ue);ft=_t+Ot*C-tt.x,xt=ke+ae*C-tt.y;let b=ft*ft+xt*xt;if(b<=2)return new at(ft,xt);Jt=Math.sqrt(b/2)}else{let oe=!1;Ot>Number.EPSILON?ue>Number.EPSILON&&(oe=!0):Ot<-Number.EPSILON?ue<-Number.EPSILON&&(oe=!0):Math.sign(ae)===Math.sign(ye)&&(oe=!0),oe?(ft=-ae,xt=Ot,Jt=Math.sqrt(B)):(ft=Ot,xt=ae,Jt=Math.sqrt(B/2))}return new at(ft/Jt,xt/Jt)}let G=[];for(let tt=0,mt=U.length,ht=mt-1,ft=tt+1;tt<mt;tt++,ht++,ft++)ht===mt&&(ht=0),ft===mt&&(ft=0),G[tt]=K(U[tt],U[ht],U[ft]);let et=[],dt,st=G.concat();for(let tt=0,mt=z;tt<mt;tt++){let ht=L[tt];dt=[];for(let ft=0,xt=ht.length,Jt=xt-1,Ot=ft+1;ft<xt;ft++,Jt++,Ot++)Jt===xt&&(Jt=0),Ot===xt&&(Ot=0),dt[ft]=K(ht[ft],ht[Jt],ht[Ot]);et.push(dt),st=st.concat(dt)}let Ht;if(m===0)Ht=Ls.triangulateShape(U,L);else{let tt=[],mt=[];for(let ht=0;ht<m;ht++){let ft=ht/m,xt=f*Math.cos(ft*Math.PI/2),Jt=p*Math.sin(ft*Math.PI/2)+_;for(let Ot=0,ae=U.length;Ot<ae;Ot++){let ue=Y(U[Ot],G[Ot],Jt);Rt(ue.x,ue.y,-xt),ft===0&&tt.push(ue)}for(let Ot=0,ae=z;Ot<ae;Ot++){let ue=L[Ot];dt=et[Ot];let ye=[];for(let B=0,We=ue.length;B<We;B++){let oe=Y(ue[B],dt[B],Jt);Rt(oe.x,oe.y,-xt),ft===0&&ye.push(oe)}ft===0&&mt.push(ye)}}Ht=Ls.triangulateShape(tt,mt)}let D=Ht.length,V=p+_;for(let tt=0;tt<H;tt++){let mt=d?Y(w[tt],st[tt],V):w[tt];M?(g.copy(A.normals[0]).multiplyScalar(mt.x),E.copy(A.binormals[0]).multiplyScalar(mt.y),v.copy(S[0]).add(g).add(E),Rt(v.x,v.y,v.z)):Rt(mt.x,mt.y,0)}for(let tt=1;tt<=h;tt++)for(let mt=0;mt<H;mt++){let ht=d?Y(w[mt],st[mt],V):w[mt];M?(g.copy(A.normals[tt]).multiplyScalar(ht.x),E.copy(A.binormals[tt]).multiplyScalar(ht.y),v.copy(S[tt]).add(g).add(E),Rt(v.x,v.y,v.z)):Rt(ht.x,ht.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let mt=tt/m,ht=f*Math.cos(mt*Math.PI/2),ft=p*Math.sin(mt*Math.PI/2)+_;for(let xt=0,Jt=U.length;xt<Jt;xt++){let Ot=Y(U[xt],G[xt],ft);Rt(Ot.x,Ot.y,u+ht)}for(let xt=0,Jt=L.length;xt<Jt;xt++){let Ot=L[xt];dt=et[xt];for(let ae=0,ue=Ot.length;ae<ue;ae++){let ye=Y(Ot[ae],dt[ae],ft);M?Rt(ye.x,ye.y+S[h-1].y,S[h-1].x+ht):Rt(ye.x,ye.y,u+ht)}}}Z(),rt();function Z(){let tt=s.length/3;if(d){let mt=0,ht=H*mt;for(let ft=0;ft<D;ft++){let xt=Ht[ft];jt(xt[2]+ht,xt[1]+ht,xt[0]+ht)}mt=h+m*2,ht=H*mt;for(let ft=0;ft<D;ft++){let xt=Ht[ft];jt(xt[0]+ht,xt[1]+ht,xt[2]+ht)}}else{for(let mt=0;mt<D;mt++){let ht=Ht[mt];jt(ht[2],ht[1],ht[0])}for(let mt=0;mt<D;mt++){let ht=Ht[mt];jt(ht[0]+H*h,ht[1]+H*h,ht[2]+H*h)}}n.addGroup(tt,s.length/3-tt,0)}function rt(){let tt=s.length/3,mt=0;it(U,mt),mt+=U.length;for(let ht=0,ft=L.length;ht<ft;ht++){let xt=L[ht];it(xt,mt),mt+=xt.length}n.addGroup(tt,s.length/3-tt,1)}function it(tt,mt){let ht=tt.length;for(;--ht>=0;){let ft=ht,xt=ht-1;xt<0&&(xt=tt.length-1);for(let Jt=0,Ot=h+m*2;Jt<Ot;Jt++){let ae=H*Jt,ue=H*(Jt+1),ye=mt+ft+ae,B=mt+xt+ae,We=mt+xt+ue,oe=mt+ft+ue;Ut(ye,B,We,oe)}}}function Rt(tt,mt,ht){l.push(tt),l.push(mt),l.push(ht)}function jt(tt,mt,ht){qt(tt),qt(mt),qt(ht);let ft=s.length/3,xt=y.generateTopUV(n,s,ft-3,ft-2,ft-1);te(xt[0]),te(xt[1]),te(xt[2])}function Ut(tt,mt,ht,ft){qt(tt),qt(mt),qt(ft),qt(mt),qt(ht),qt(ft);let xt=s.length/3,Jt=y.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);te(Jt[0]),te(Jt[1]),te(Jt[3]),te(Jt[1]),te(Jt[2]),te(Jt[3])}function qt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function te(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ul[s.type]().fromJSON(s)),new i(n,t.options)}},Og={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-u),new at(d,1-p),new at(_,1-x)]:[new at(o,1-l),new at(h,1-u),new at(f,1-p),new at(m,1-x)]}};function Bg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ks=class i extends Ha{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},zr=class i extends be{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,d=new at,f=new I,p=new I,_=new I,m=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,f.x=x*1,f.y=-m,f.z=x*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=e;y++){let S=n+y*h*s,M=Math.sin(S),A=Math.cos(S);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*A,a.push(u.x,u.y,u.z),d.x=y/e,d.y=E/(t.length-1),o.push(d.x,d.y);let g=l[3*E+0]*M,v=l[3*E+1],R=l[3*E+0]*A;c.push(g,v,R)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let M=S+y*t.length,A=M,E=M+t.length,g=M+t.length+1,v=M+1;r.push(A,E,v),r.push(g,v,E)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},is=class i extends Ha{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},vi=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let y=x*d-a;for(let S=0;S<c;S++){let M=S*u-r;p.push(M,-y,0),_.push(0,0,1),m.push(S/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let S=y+c*x,M=y+c*(x+1),A=y+1+c*(x+1),E=y+1+c*x;f.push(S,M,E),f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ka=class i extends be{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new I,p=new at;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let x=r+m/n*a;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let x=0;x<n;x++){let y=x+m,S=y,M=y+n+1,A=y+n+2,E=y+1;o.push(S,M,E),o.push(M,A,E)}}this.setIndex(o),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Be=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let y=[],S=x/n,M=a+S*o,A=t*Math.cos(M),E=Math.sqrt(t*t-A*A),g=0;x===0&&a===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let R=v/e,w=s+R*r;u.x=-E*Math.cos(w),u.y=A,u.z=E*Math.sin(w),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+g,1-S),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let S=h[x][y+1],M=h[x][y],A=h[x+1][y],E=h[x+1][y+1];(x!==0||a>0)&&f.push(S,M,E),(x!==n-1||l<Math.PI)&&f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qa=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let x=0;x<=s;x++){let y=x/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(x,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var zs=class i extends be{constructor(t=new Xa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new at,h=new I,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function _(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),y(),x()}function m(S){h=t.getPointAt(S/e,h);let M=a.normals[S],A=a.binormals[S];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,v=Math.sin(g),R=-Math.cos(g);l.x=R*M.x+v*A.x,l.y=R*M.y+v*A.y,l.z=R*M.z+v*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let A=(s+1)*(S-1)+(M-1),E=(s+1)*S+(M-1),g=(s+1)*S+M,v=(s+1)*(S-1)+M;p.push(A,E,v),p.push(E,g,v)}}function y(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)c.x=S/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ul[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($f(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($f(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=qs(i[e]);for(let s in n)t[s]=n[s]}return t}function $f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Yp={clone:qs,merge:pn},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ol=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Mi=class extends Bi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Dt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Bl=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nu:r=t,o=2*e-n;break;case iu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:a=t,l=2*n-e;break;case iu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,x=-d*m+2*d*_-d*p,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*_+.5*p,M=f*m-f*_;for(let A=0;A!==o;++A)r[A]=x*a[h+A]+y*a[c+A]+S*a[l+A]+M*a[u+A];return r}},Hl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Vl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gl=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],x=f*d+p*2,y=u[x],S=u[x+1],M=t*d+p*2,A=h[M],E=h[M+1],g=Gg(n,e,y,A,s);r[p]=$p(g,_,S,E,m)}return r}};function $p(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=$p(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Vg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),dl(t.settings)&&(n.settings={inTangents:vr(t.settings.inTangents,Array),outTangents:vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wa:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break;case tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;dl(this.settings)&&(Zf(this.settings.inTangents,t),Zf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;dl(this.settings)&&(Jf(this.settings.inTangents,t),Jf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Jf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=wl;var rs=class extends Nn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=wa;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="color";var Xl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="number";var ql=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)He.slerpFlat(r,0,a,c-o,a,c,l);return r}},ja=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Nn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=wa;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="vector";var $l=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zp=new $l,Zl=class{constructor(t){this.manager=t!==void 0?t:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},os=class extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jh=new Kt,Kf=new I,Qf=new I,Jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kf),Qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===wr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fl=new I,pl=new He,fi=new I,eo=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,pl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fl,pl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new I,jf=new at,tp=new at,an=class extends eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Al*2*Math.atan(Math.tan(wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,jf,tp),e.subVectors(tp,jf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var no=class extends eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ou=class extends Jl{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Mr=-90,Sr=1,Hr=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new an(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let a=new an(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let o=new an(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let l=new an(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new an(Mr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Kl=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vu="\\[\\]\\.:\\/",Wg=new RegExp("["+Vu+"]","g"),Gu="[^"+Vu+"]",Xg="[^"+Vu.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",Gu),Yg=/(WCOD+)?/.source.replace("WCOD",Xg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),Jg=new RegExp("^"+qg+Yg+$g+Zg+"$"),Kg=["material","materials","bones","map"],ml=["__proto__","constructor","prototype"],lu=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(t){let e=Jg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ml.includes(n)||ml.includes(e.objectIndex)||ml.includes(s)||ml.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=lu;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZM=new Float32Array(1);var ep=new Kt,io=class{constructor(t,e,n=0,s=1/0){this.ray=new Ua(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ep.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ep),this}intersectObject(t,e=!0,n=[]){return cu(t,this,n,e),n.sort(np),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)cu(t[s],this,n,e);return n.sort(np),n}};function np(i,t){return i.distance-t.distance}function cu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)cu(r[a],t,e,!0)}}var Zu=class Zu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Zu.prototype.isMatrix2=!0;var hu=Zu;function Wu(i,t,e,n){let s=Qg(n);switch(e){case Pu:return i*t;case Xr:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case us:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case Lu:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(i,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case uc:case fc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dc:case ho:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uo:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(i){switch(i){case wn:case Au:return{byteLength:1,components:1};case Wr:case Ru:case si:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case ii:case tc:case Sn:return{byteLength:4,components:1};case Cu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function x0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sx(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ax=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rx=`#define PI 3.141592653589793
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
} // validated`,Cx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xx=`#ifdef USE_GRADIENTMAP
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
}`,qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jx=`#ifdef USE_ANISOTROPY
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
#endif`,Kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,n_=`uniform sampler2D dfgLUT;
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
}`,i_=`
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p_=`#if defined( USE_POINTS_UV )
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
#endif`,m_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,__=`#if defined( USE_MORPHCOLORS )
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
#endif`,y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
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
#endif`,M_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A_=`#ifdef USE_NORMALMAP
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
#endif`,R_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G_=`float getShadowMask() {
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
}`,W_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,$_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform float backgroundBlurriness;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,uy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,xy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,yy=`uniform vec3 diffuse;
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
}`,vy=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ty=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Cy=`#define STANDARD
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
}`,Iy=`#define TOON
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
}`,Py=`#define TOON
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
}`,Ly=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Uy=`uniform vec3 color;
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
}`,Fy=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:rx,alphahash_pars_fragment:ax,alphamap_fragment:ox,alphamap_pars_fragment:lx,alphatest_fragment:cx,alphatest_pars_fragment:hx,aomap_fragment:ux,aomap_pars_fragment:dx,batching_pars_vertex:fx,batching_vertex:px,begin_vertex:mx,beginnormal_vertex:gx,bsdfs:xx,iridescence_fragment:_x,bumpmap_pars_fragment:yx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:bx,color_fragment:Ex,color_pars_fragment:Tx,color_pars_vertex:wx,color_vertex:Ax,common:Rx,defaultnormal_vertex:Cx,displacementmap_pars_vertex:Ix,displacementmap_vertex:Px,emissivemap_fragment:Lx,emissivemap_pars_fragment:Dx,colorspace_fragment:Nx,colorspace_pars_fragment:Ux,envmap_fragment:Fx,envmap_common_pars_fragment:Ox,envmap_pars_fragment:Bx,envmap_pars_vertex:kx,envmap_physical_pars_fragment:Jx,envmap_vertex:zx,fog_vertex:Hx,fog_pars_vertex:Vx,fog_fragment:Gx,fog_pars_fragment:Wx,gradientmap_pars_fragment:Xx,lightmap_pars_fragment:qx,lights_lambert_fragment:Yx,lights_lambert_pars_fragment:$x,lights_pars_begin:Zx,lights_toon_fragment:Kx,lights_toon_pars_fragment:Qx,lights_phong_fragment:jx,lights_phong_pars_fragment:t_,lights_physical_fragment:e_,lights_physical_pars_fragment:n_,lights_fragment_begin:i_,lights_fragment_maps:s_,lights_fragment_end:r_,lightprobes_pars_fragment:a_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:l_,logdepthbuf_pars_vertex:c_,logdepthbuf_vertex:h_,map_fragment:u_,map_pars_fragment:d_,map_particle_fragment:f_,map_particle_pars_fragment:p_,metalnessmap_fragment:m_,metalnessmap_pars_fragment:g_,morphinstance_vertex:x_,morphcolor_vertex:__,morphnormal_vertex:y_,morphtarget_pars_vertex:v_,morphtarget_vertex:M_,normal_fragment_begin:S_,normal_fragment_maps:b_,normal_pars_fragment:E_,normal_pars_vertex:T_,normal_vertex:w_,normalmap_pars_fragment:A_,clearcoat_normal_fragment_begin:R_,clearcoat_normal_fragment_maps:C_,clearcoat_pars_fragment:I_,iridescence_pars_fragment:P_,opaque_fragment:L_,packing:D_,premultiplied_alpha_fragment:N_,project_vertex:U_,dithering_fragment:F_,dithering_pars_fragment:O_,roughnessmap_fragment:B_,roughnessmap_pars_fragment:k_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:H_,shadowmap_vertex:V_,shadowmask_pars_fragment:G_,skinbase_vertex:W_,skinning_pars_vertex:X_,skinning_vertex:q_,skinnormal_vertex:Y_,specularmap_fragment:$_,specularmap_pars_fragment:Z_,tonemapping_fragment:J_,tonemapping_pars_fragment:K_,transmission_fragment:Q_,transmission_pars_fragment:j_,uv_pars_fragment:ty,uv_pars_vertex:ey,uv_vertex:ny,worldpos_vertex:iy,background_vert:sy,background_frag:ry,backgroundCube_vert:ay,backgroundCube_frag:oy,cube_vert:ly,cube_frag:cy,depth_vert:hy,depth_frag:uy,distance_vert:dy,distance_frag:fy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:xy,meshbasic_vert:_y,meshbasic_frag:yy,meshlambert_vert:vy,meshlambert_frag:My,meshmatcap_vert:Sy,meshmatcap_frag:by,meshnormal_vert:Ey,meshnormal_frag:Ty,meshphong_vert:wy,meshphong_frag:Ay,meshphysical_vert:Ry,meshphysical_frag:Cy,meshtoon_vert:Iy,meshtoon_frag:Py,points_vert:Ly,points_frag:Dy,shadow_vert:Ny,shadow_frag:Uy,sprite_vert:Fy,sprite_frag:Oy},mo=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Vs});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===Ws&&(e.minFilter=_n),new Hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new pe(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zi||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vc(i,t,e){return new mo(i,{minFilter:Ws,generateMipmaps:t,type:si,colorSpace:Aa,depthBuffer:e})}function Yr(i,t,e){return new Tn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Ke,blending:Vs,depthTest:!1,depthWrite:!1})}function Jp(i){return Yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kp(i){return Yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var By=256,Qp=256,ky=512,Qu=class{constructor(t){this._cubeMapGenerator=new Hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oc(6/r),16),By),o=Math.min(2*a,Qp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vc(a,!1,!1),n.texture.minFilter=_n);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zi||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oc(s),Qp),ky);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zy(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ti={basic:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:pn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:pn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Dt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:pn([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:pn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:pn([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:pn([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:pn([At.common,At.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:pn([At.lights,At.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Ti.physical={uniforms:pn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var kc={r:0,b:0,g:0},Hy=new Kt,_0=new Zt;_0.set(-1,0,0,0,1,0,0,0,1);function Vy(i,t,e,n,s,r){let a=new Dt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let g=E.mapping;(g===zi||g===hs||g===so||g===ro)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(A):E=t.get(E)}return E}function m(A){let E=A.background,g=f.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(A,g));let v=A.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==v){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Qu(i)),g.renderTarget=p.fromTexture(E,v,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function x(A){let E=!1,g=_(A);g===null?S(a,o):g&&g.isColor&&(S(g,1),E=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,E){let g=_(E);g&&g.isCubeTexture?(c===void 0&&(c=new pe(new _i(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:qs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_0),c.material.toneMapped=fe.getTransfer(g.colorSpace)!==Se,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new pe(new vi(2,2),new Tn({name:"BackgroundMaterial",uniforms:qs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=fe.getTransfer(g.colorSpace)!==Se,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,E){A.getRGB(kc,Hu(i)),e.buffers.color.setClear(kc.r,kc.g,kc.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:x,addToRenderList:y,dispose:M}}function Gy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,k,N,z,U){let Y=!1,H=u(L,z,N,k);r!==H&&(r=H,c(r.object)),Y=f(L,z,N,U),Y&&p(L,z,N,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(L,k,N,z),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,k,N,z){let U=z.wireframe===!0,Y=n[k.id];Y===void 0&&(Y={},n[k.id]=Y);let H=L.isInstancedMesh===!0?L.id:0,K=Y[H];K===void 0&&(K={},Y[H]=K);let G=K[N.id];G===void 0&&(G={},K[N.id]=G);let et=G[U];return et===void 0&&(et=d(l()),G[U]=et),et}function d(L){let k=[],N=[],z=[];for(let U=0;U<e;U++)k[U]=0,N[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:z,object:L,attributes:{},index:null}}function f(L,k,N,z){let U=r.attributes,Y=k.attributes,H=0,K=N.getAttributes();for(let G in K)if(K[G].location>=0){let dt=U[G],st=Y[G];if(st===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),dt===void 0||dt.attribute!==st||st&&dt.data!==st.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function p(L,k,N,z){let U={},Y=k.attributes,H=0,K=N.getAttributes();for(let G in K)if(K[G].location>=0){let dt=Y[G];dt===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor));let st={};st.attribute=dt,dt&&dt.data&&(st.data=dt.data),U[G]=st,H++}r.attributes=U,r.attributesNum=H,r.index=z}function _(){let L=r.newAttributes;for(let k=0,N=L.length;k<N;k++)L[k]=0}function m(L){x(L,0)}function x(L,k){let N=r.newAttributes,z=r.enabledAttributes,U=r.attributeDivisors;N[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),U[L]!==k&&(i.vertexAttribDivisor(L,k),U[L]=k)}function y(){let L=r.newAttributes,k=r.enabledAttributes;for(let N=0,z=k.length;N<z;N++)k[N]!==L[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function S(L,k,N,z,U,Y,H){H===!0?i.vertexAttribIPointer(L,k,N,U,Y):i.vertexAttribPointer(L,k,N,z,U,Y)}function M(L,k,N,z){_();let U=z.attributes,Y=N.getAttributes(),H=k.defaultAttributeValues;for(let K in Y){let G=Y[K];if(G.location>=0){let et=U[K];if(et===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){let dt=et.normalized,st=et.itemSize,Ht=t.get(et);if(Ht===void 0)continue;let D=Ht.buffer,V=Ht.type,Z=Ht.bytesPerElement,rt=V===i.INT||V===i.UNSIGNED_INT||et.gpuType===tc;if(et.isInterleavedBufferAttribute){let it=et.data,Rt=it.isInterleavedBuffer===!0?it.stride:it.itemSize,jt=et.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let Ut=0;Ut<G.locationSize;Ut++)x(G.location+Ut,it.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ut=0;Ut<G.locationSize;Ut++)m(G.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,D);for(let Ut=0;Ut<G.locationSize;Ut++)S(G.location+Ut,st/G.locationSize,V,dt,Rt*Z,(jt+st/G.locationSize*Ut)*Z,rt)}else{if(et.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)x(G.location+it,et.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let it=0;it<G.locationSize;it++)m(G.location+it);i.bindBuffer(i.ARRAY_BUFFER,D);for(let it=0;it<G.locationSize;it++)S(G.location+it,st/G.locationSize,V,dt,st*Z,st/G.locationSize*it*Z,rt)}}else if(H!==void 0){let dt=H[K];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(G.location,dt);break;case 3:i.vertexAttrib3fv(G.location,dt);break;case 4:i.vertexAttrib4fv(G.location,dt);break;default:i.vertexAttrib1fv(G.location,dt)}}}}y()}function A(){R();for(let L in n){let k=n[L];for(let N in k){let z=k[N];for(let U in z){let Y=z[U];for(let H in Y)h(Y[H].object),delete Y[H];delete z[U]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let k=n[L.id];for(let N in k){let z=k[N];for(let U in z){let Y=z[U];for(let H in Y)h(Y[H].object),delete Y[H];delete z[U]}}delete n[L.id]}function g(L){for(let k in n){let N=n[k];for(let z in N){let U=N[z];if(U[L.id]===void 0)continue;let Y=U[L.id];for(let H in Y)h(Y[H].object),delete Y[H];delete U[L.id]}}}function v(L){for(let k in n){let N=n[k],z=L.isInstancedMesh===!0?L.id:0,U=N[z];if(U!==void 0){for(let Y in U){let H=U[Y];for(let K in H)h(H[K].object),delete H[K];delete U[Y]}delete N[z],Object.keys(N).length===0&&delete n[k]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Wy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ri&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let v=g===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==wn&&g!==Sn&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:E}}function qy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,S=y*4,M=x.clippingState||null;l.value=M,M=h(p,d,S,f);for(let A=0;A!==S;++A)M[A]=e[A];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,M=f;S!==_;++S,M+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var jp=256,Yy=3,$y=20,y0=256,v0=16,Zy=3,Jy=new I,Ky=new Dt,Gc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Ky));let m=new Hr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jp,Oc(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===hs?this._setSize(t.image.length===0?jp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vc(t,!1,!1),n=Math.log2(t)-Yy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qy(),this._integrationMaterial=jy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/v0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Zy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(y0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Qy(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${y0}u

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
	`)}function jy(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:v0}},`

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
	`)}function tv(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$y}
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
	`)}function ev(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===so||f===ro)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new mo(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===so||f===ro,_=f===zi||f===hs;if(p||_){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Gc(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Gc(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===so?d.mapping=zi:f===ro&&(d.mapping=hs),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function nv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function iv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,S=m.count>=65535?Dr:Lr,M=new S(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let g=_.array;x=_.version;for(let v=0,R=0;v<y;v+=3){let w=g[v+0],L=g[v+1],k=g[v+2];A[R++]=w,A[R++]=L,A[R++]=L,A[R++]=k,A[R++]=k,A[R++]=w}}else{x=m.version;for(let g=0,v=0;g<y;g+=3){let R=g+0,w=g+1,L=g+2;A[v++]=R,A[v++]=w,A[v++]=w,A[v++]=L,A[v++]=L,A[v++]=R}}M.version=x;let E=r.get(p);E&&t.remove(E),r.set(p,M)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function sv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function av(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*A*4*u),g=new Pa(E,M,A,u);g.type=Sn,g.needsUpdate=!0;let v=S*4;for(let w=0;w<u;w++){let L=m[w],k=x[w],N=y[w],z=M*A*4*w;for(let U=0;U<L.count;U++){let Y=U*v;f===!0&&(s.fromBufferAttribute(L,U),E[z+Y+0]=s.x,E[z+Y+1]=s.y,E[z+Y+2]=s.z,E[z+Y+3]=0),p===!0&&(s.fromBufferAttribute(k,U),E[z+Y+4]=s.x,E[z+Y+5]=s.y,E[z+Y+6]=s.z,E[z+Y+7]=0),_===!0&&(s.fromBufferAttribute(N,U),E[z+Y+8]=s.x,E[z+Y+9]=s.y,E[z+Y+10]=s.z,E[z+Y+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new at(M,A)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ov(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var lv={[_u]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[bu]:"AGX_TONE_MAPPING",[Eu]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function cv(i,t,e,n,s,r){let a=new Ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let u=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pe(h,u),f=new no(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,y=null,S=[],M=!1,A=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let v=0;v<S.length;v++){let R=S[v];R.setSize&&R.setSize(E,g)}},this.setEffects=function(E){S=E,M=S.length>0&&S[0].isRenderPass===!0;let g=a.width,v=a.height;S.length>0&&o===null&&(o=new Ln(g,v,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(g,v,{type:si,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ki(g,v),r===!0&&(c.format=bi,c.type=Xs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<S.length;w++){let L=S[w];L.setSize&&L.setSize(g,v),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,g){if(m||E.toneMapping===Si&&S.length===0)return!1;if(y=g,g!==null){let v=g.width,R=g.height;(a.width!==v||a.height!==R)&&this.setSize(v,R)}return M===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=Si,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=x,m=!0;let g=performance.now(),v=(g-A)/1e3;A=g;let R=a,w=o;for(let L=0;L<S.length;L++){let k=S[L];k.enabled!==!1&&(k.render(E,w,R,v),k.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,u.defines={},fe.getTransfer(p)===Se&&(u.defines.SRGB_TRANSFER="");let L=lv[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(y),E.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var M0=new yn,S0=new ki(1,1),b0=new Oa(1),E0=new Pa,T0=new Il,w0=new Fa,t0=[],e0=[],n0=new Float32Array(16),i0=new Float32Array(9),s0=new Float32Array(4);function $r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=t0[s];if(r===void 0&&(r=new Float32Array(s),t0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wc(i,t){let e=e0[t];e===void 0&&(e=new Int32Array(t),e0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;s0.set(n),i.uniformMatrix2fv(this.addr,!1,s0),je(e,n)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;i0.set(n),i.uniformMatrix3fv(this.addr,!1,i0),je(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;n0.set(n),i.uniformMatrix4fv(this.addr,!1,n0),je(e,n)}}function xv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Xc(i){return i.version===0&&(i.compareFunction=Ou,i.needsUpdate=!0),i}function Tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xc(S0):r=M0,e.setTexture2D(t||r,s)}function wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||T0,s)}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xc(b0):r=w0,e.setTextureCube(t||r,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||E0,s)}function Cv(i){switch(i){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return _v;case 35668:case 35672:return yv;case 35669:case 35673:return vv;case 5125:return Mv;case 36294:return Sv;case 36295:return bv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}function Iv(i,t){i.uniform1fv(this.addr,t)}function Pv(i,t){let e=$r(t,this.size,2);i.uniform2fv(this.addr,e)}function Lv(i,t){let e=$r(t,this.size,3);i.uniform3fv(this.addr,e)}function Dv(i,t){let e=$r(t,this.size,4);i.uniform4fv(this.addr,e)}function Nv(i,t){let e=$r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Uv(i,t){let e=$r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fv(i,t){let e=$r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ov(i,t){i.uniform1iv(this.addr,t)}function Bv(i,t){i.uniform2iv(this.addr,t)}function kv(i,t){i.uniform3iv(this.addr,t)}function zv(i,t){i.uniform4iv(this.addr,t)}function Hv(i,t){i.uniform1uiv(this.addr,t)}function Vv(i,t){i.uniform2uiv(this.addr,t)}function Gv(i,t){i.uniform3uiv(this.addr,t)}function Wv(i,t){i.uniform4uiv(this.addr,t)}function Xv(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xc(S0):a=M0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function qv(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||T0,r[a])}function Yv(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xc(b0):a=w0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $v(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||E0,r[a])}function Zv(i){switch(i){case 5126:return Iv;case 35664:return Pv;case 35665:return Lv;case 35666:return Dv;case 35674:return Nv;case 35675:return Uv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return zv;case 5125:return Hv;case 36294:return Vv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return $v}}var ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cv(e.type)}},td=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zv(e.type)}},ed=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ju=/(\w+)(\])?(\[|\.)?/g;function r0(i,t){i.seq.push(t),i.map[t.id]=t}function Jv(i,t,e){let n=i.name,s=n.length;for(Ju.lastIndex=0;;){let r=Ju.exec(n),a=Ju.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){r0(e,c===void 0?new ju(o,i,t):new td(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ed(o),r0(e,u)),e=u}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Jv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function a0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Kv=37297,Qv=0;function jv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var o0=new Zt;function t1(i){fe._getMatrix(o0,fe.workingColorSpace,i);let t=`mat3( ${o0.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function l0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jv(i.getShaderSource(t),o)}else return r}function e1(i,t){let e=t1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n1={[_u]:"Linear",[yu]:"Reinhard",[vu]:"Cineon",[Mu]:"ACESFilmic",[bu]:"AgX",[Eu]:"Neutral",[Su]:"Custom"};function i1(i,t){let e=n1[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new I;function s1(){fe.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function a1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function o1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function po(i){return i!==""}function c0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function h0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l1=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(i){return i.replace(l1,c1)}function c1(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nd(e)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(i){return i.replace(h1,u1)}function u1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function d0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var d1={[Hs]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function f1(i){return d1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p1={[hs]:"ENVMAP_MODE_REFRACTION"};function m1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":p1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g1={[xu]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function x1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":g1[i.combine]||"ENVMAP_BLENDING_NONE"}function _1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=f1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=m1(e),u=x1(e),d=r1(e),f=a1(r),p=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(po).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(po).join(`
`),m.length>0&&(m+=`
`)):(_=[d0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),m=[d0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?se.tonemapping_pars_fragment:"",e.toneMapping!==Si?i1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,e1("linearToOutputTexel",e.outputColorSpace),s1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),a=nd(a),a=c0(a,e),a=h0(a,e),o=nd(o),o=c0(o,e),o=h0(o,e),a=u0(a),o=u0(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+a,S=x+m+o,M=a0(s,s.VERTEX_SHADER,y),A=a0(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(w){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(A)||"",z=L.trim(),U=k.trim(),Y=N.trim(),H=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,A);else{let G=l0(s,M,"vertex"),et=l0(s,A,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+G+`
`+et)}else z!==""?Wt("WebGLProgram: Program Info Log:",z):(U===""||Y==="")&&(K=!1);K&&(w.diagnostics={runnable:H,programLog:z,vertexShader:{log:U,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(A),g=new qr(s,p),v=o1(s,p)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Kv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var y1=0,id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sd(t),e.set(t,n)),n}},sd=class{constructor(t){this.id=y1++,this.code=t,this.usedTimes=0}};function v1(i){return i===us||i===ho||i===uo}function M1(i,t,e,n,s,r){let a=new Cr,o=new id,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,v,R,w,L,k){let N=w.fog,z=L.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||U,Y),K=d[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&Wt("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,dt=et!==void 0?et.length:0,st=0;z.morphAttributes.position!==void 0&&(st=1),z.morphAttributes.normal!==void 0&&(st=2),z.morphAttributes.color!==void 0&&(st=3);let Ht,D,V,Z;if(K){let wt=Ti[K];Ht=wt.vertexShader,D=wt.fragmentShader}else{Ht=g.vertexShader,D=g.fragmentShader;let wt=o.getVertexShaderStage(g),ie=o.getFragmentShaderStage(g);o.update(g,wt,ie),V=wt.id,Z=ie.id}let rt=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),Rt=L.isInstancedMesh===!0,jt=L.isBatchedMesh===!0,Ut=!!g.map,qt=!!g.matcap,te=!!H,tt=te&&H.isPMREMTexture===!0,mt=!!g.aoMap,ht=!!g.lightMap,ft=!!g.bumpMap&&g.wireframe===!1,xt=!!g.normalMap,Jt=!!g.displacementMap,Ot=!!g.emissiveMap,ae=!!g.metalnessMap,ue=!!g.roughnessMap,ye=g.anisotropy>0,B=g.clearcoat>0,We=g.diffuseRoughness>0,oe=g.dispersion>0,Ae=g.retroreflectivity>0,_t=g.iridescence>0,ke=g.sheen>0,Vt=g.transmission>0,Yt=ye&&!!g.anisotropyMap,C=B&&!!g.clearcoatMap,b=B&&!!g.clearcoatNormalMap,W=B&&!!g.clearcoatRoughnessMap,ot=We&&!!g.diffuseRoughnessMap,nt=_t&&!!g.iridescenceMap,yt=_t&&!!g.iridescenceThicknessMap,Mt=ke&&!!g.sheenColorMap,Q=ke&&!!g.sheenRoughnessMap,j=!!g.specularMap,vt=!!g.specularColorMap,It=!!g.specularIntensityMap,P=Vt&&!!g.transmissionMap,J=Vt&&!!g.thicknessMap,lt=!!g.gradientMap,pt=!!g.alphaMap,Et=g.alphaTest>0,Tt=!!g.alphaHash,Gt=!!g.extensions,ct=Si;g.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let ee=tt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ft={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:Ht,fragmentShader:D,defines:g.defines,customVertexShaderID:V,customFragmentShaderID:Z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:jt,batchingColor:jt&&L._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&L.instanceColor!==null,instancingMorph:Rt&&L.morphTexture!==null,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ut,matcap:qt,envMap:te,envMapMode:te&&H.mapping,envMapPMREM:tt,envMapMaxLod:tt?ee.length-1:null,envMapSize:tt?ee[0].width:null,aoMap:mt,lightMap:ht,bumpMap:ft,normalMap:xt,displacementMap:Jt,emissiveMap:Ot,normalMapObjectSpace:xt&&g.normalMapType===Rp,normalMapTangentSpace:xt&&g.normalMapType===Fc,packedNormalMap:xt&&g.normalMapType===Fc&&v1(g.normalMap.format),metalnessMap:ae,roughnessMap:ue,anisotropy:ye,anisotropyMap:Yt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:We,diffuseRoughnessMap:ot,dispersion:oe,retroreflection:Ae,iridescence:_t,iridescenceMap:nt,iridescenceThicknessMap:yt,sheen:ke,sheenColorMap:Mt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:vt,specularIntensityMap:It,transmission:Vt,transmissionMap:P,thicknessMap:J,gradientMap:lt,opaque:g.transparent===!1&&g.blending===Gr&&g.alphaToCoverage===!1,alphaMap:pt,alphaTest:Et,alphaHash:Tt,combine:g.combine,mapUv:Ut&&f(g.map.channel),aoMapUv:mt&&f(g.aoMap.channel),lightMapUv:ht&&f(g.lightMap.channel),bumpMapUv:ft&&f(g.bumpMap.channel),normalMapUv:xt&&f(g.normalMap.channel),displacementMapUv:Jt&&f(g.displacementMap.channel),emissiveMapUv:Ot&&f(g.emissiveMap.channel),metalnessMapUv:ae&&f(g.metalnessMap.channel),roughnessMapUv:ue&&f(g.roughnessMap.channel),anisotropyMapUv:Yt&&f(g.anisotropyMap.channel),clearcoatMapUv:C&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(g.sheenRoughnessMap.channel),specularMapUv:j&&f(g.specularMap.channel),specularColorMapUv:vt&&f(g.specularColorMap.channel),specularIntensityMapUv:It&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:J&&f(g.thicknessMap.channel),alphaMapUv:pt&&f(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xt||ye),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ut||pt),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&xt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:it,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:st,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ut&&g.map.isVideoTexture===!0&&fe.getTransfer(g.map.colorSpace)===Se,decodeVideoTextureEmissive:Ot&&g.emissiveMap.isVideoTexture===!0&&fe.getTransfer(g.emissiveMap.colorSpace)===Se,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ve,flipSided:g.side===Ke,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Gt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&g.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function _(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)v.push(R),v.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(v,g),x(v,g)),v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function x(g,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let v=d[g.type],R;if(v){let w=Ti[v];R=Yp.clone(w.uniforms)}else R=g.uniforms;return R}function S(g,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new _1(i,v,g,s),c.push(R),h.set(v,R)),R}function M(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function S1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function f0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function p0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,x){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:x},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=x),t++,y}function l(d,f,p,_,m,x,y){y.reversedDepth===!0&&(m=-m);let S=o(d,f,p,_,m,x);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,f,p,_,m,x){let y=o(d,f,p,_,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||b1),n.length>1&&n.sort(f||f0),s.length>1&&s.sort(f||f0)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function E1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new p0,i.set(n,[a])):s>=r.length?(a=new p0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function T1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Dt};break;case"SpotLight":e={position:new I,direction:new I,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function w1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var A1=0;function R1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C1(i){let t=new T1,e=w1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Kt,a=new Kt;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,m=0,x=0,y=0,S=0,M=0,A=0,E=0,g=0,v=0,R=0;c.sort(R1);for(let L=0,k=c.length;L<k;L++){let N=c[L],z=N.color,U=N.intensity,Y=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===us?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*U,u+=z.g*U,d+=z.b*U;else if(N.isSunLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,et=e.get(N);et.shadowIntensity=G.intensity,et.shadowBias=G.bias,et.shadowNormalBias=G.normalBias,et.shadowRadius=G.radius,et.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=H;let dt=G.getViewportCount();for(let st=0;st<dt;st++)n.sunShadowMatrix[_+st]=G.getMatrix(st),n.sunShadowCascade[_+st]=G._cascadeData[st];_+=dt,p++}n.sun[f]=K,f++}else if(N.isDirectionalLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let G=N.shadow,et=e.get(N);et.shadowIntensity=G.intensity,et.shadowBias=G.bias,et.shadowNormalBias=G.normalBias,et.shadowRadius=G.radius,et.shadowMapSize=G.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=N.shadow.matrix,A++}n.directional[m]=K,m++}else if(N.isSpotLight){let K=t.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(z).multiplyScalar(U),K.distance=Y,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,n.spot[y]=K;let G=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,G.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[y]=G.matrix,N.castShadow){let et=e.get(N);et.shadowIntensity=G.intensity,et.shadowBias=G.bias,et.shadowNormalBias=G.normalBias,et.shadowRadius=G.radius,et.shadowMapSize=G.mapSize,n.spotShadow[y]=et,n.spotShadowMap[y]=H,g++}y++}else if(N.isRectAreaLight){let K=t.get(N);K.color.copy(z).multiplyScalar(U),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=K,S++}else if(N.isPointLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let G=N.shadow,et=e.get(N);et.shadowIntensity=G.intensity,et.shadowBias=G.bias,et.shadowNormalBias=G.normalBias,et.shadowRadius=G.radius,et.shadowMapSize=G.mapSize,et.shadowCameraNear=G.camera.near,et.shadowCameraFar=G.camera.far,n.pointShadow[x]=et,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=N.shadow.matrix,E++}n.point[x]=K,x++}else if(N.isHemisphereLight){let K=t.get(N);K.skyColor.copy(N.color).multiplyScalar(U),K.groundColor.copy(N.groundColor).multiplyScalar(U),n.hemi[M]=K,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==m||w.pointLength!==x||w.spotLength!==y||w.rectAreaLength!==S||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==A||w.numPointShadows!==E||w.numSpotShadows!==g||w.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-R,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=R,w.sunLength=f,w.directionalLength=m,w.pointLength=x,w.spotLength=y,w.rectAreaLength=S,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=A,w.numPointShadows=E,w.numSpotShadows=g,w.numSpotMaps=v,n.version=A1++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),d++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function m0(i){let t=new C1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function I1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new m0(i),t.set(s,[o])):r>=a.length?(o=new m0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L1=`uniform sampler2D shadow_pass;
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
}`,D1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],N1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],g0=new Kt,fo=new I,Ku=new I;function U1(i,t,e){let n=new ns,s=new at,r=new at,a=new Ce,o=new Bl,l=new kl,c={},h=e.maxTextureSize,u={[cs]:Ke,[Ke]:cs,[Ve]:Ve},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:P1,fragmentShader:L1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let x=this.type;this.render=function(E,g,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===rp&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Vs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=x!==this.type;N&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(U=>U.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,U=E.length;z<U;z++){let Y=E[z],H=Y.shadow;if(H===void 0){Wt("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Vr){if(Y.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ln(s.x,s.y,{format:us,type:si,minFilter:_n,magFilter:_n,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new ki(s.x,s.y,Sn),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=gi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ne,H.map.depthTexture.magFilter=Ne}else Y.isPointLight?(H.map=new mo(s.x),H.map.depthTexture=new Oa(s.x,ii)):(H.map=new Ln(s.x,s.y),H.map.depthTexture=new ki(s.x,s.y,ii)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=gi,this.type===Hs?(H.map.depthTexture.compareFunction=G?Fu:Uu,H.map.depthTexture.minFilter=_n,H.map.depthTexture.magFilter=_n):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ne,H.map.depthTexture.magFilter=Ne);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let et=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,v);let dt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let st=0;st<et;st++){let Ht=H.getCamera(st);if(Y.isPointLight){let D=H.camera,V=H.matrix,Z=Y.distance||D.far;Z!==D.far&&(D.far=Z,D.updateProjectionMatrix()),fo.setFromMatrixPosition(Y.matrixWorld),D.position.copy(fo),Ku.copy(D.position),Ku.add(D1[st]),D.up.copy(N1[st]),D.lookAt(Ku),D.updateMatrixWorld(),V.makeTranslation(-fo.x,-fo.y,-fo.z),g0.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),H._frustum.setFromProjectionMatrix(g0,D.coordinateSystem,D.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,st),i.clear();else{st===0&&(i.setRenderTarget(H.map),i.clear());let D=H.getViewport(st);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),k.viewport(a)}n=H.getFrustum(st),M(g,v,Ht,Y,dt,this.type)}H.isPointLightShadow!==!0&&this.type===Vr&&y(H,v),H.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(R,w,L)};function y(E,g){let v=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ln(s.x,s.y,{format:us,type:si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,v,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,v,f,_,null)}function S(E,g,v,R){let w=null,L=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)w=L;else if(w=v.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=w.uuid,N=g.uuid,z=c[k];z===void 0&&(z={},c[k]=z);let U=z[N];U===void 0&&(U=w.clone(),z[N]=U,g.addEventListener("dispose",A)),w=U}if(w.visible=g.visible,w.wireframe=g.wireframe,R===Vr?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:u[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let k=i.properties.get(w);k.light=v}return w}function M(E,g,v,R,w,L){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Vr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let z=t.update(E),U=E.material;if(Array.isArray(U)){let Y=z.groups;for(let H=0,K=Y.length;H<K;H++){let G=Y[H],et=U[G.materialIndex];if(et&&et.visible){let dt=S(E,et,R,L);E.onBeforeShadow(i,E,g,v,z,dt,G),i.renderBufferDirect(v,null,z,dt,E,G),E.onAfterShadow(i,E,g,v,z,dt,G)}}}else if(U.visible){let Y=S(E,U,R,L);E.onBeforeShadow(i,E,g,v,z,Y,null),i.renderBufferDirect(v,null,z,Y,E,null),E.onAfterShadow(i,E,g,v,z,Y,null)}}let N=E.children;for(let z=0,U=N.length;z<U;z++)M(N[z],g,v,R,w,L)}function A(E){E.target.removeEventListener("dispose",A);for(let v in c){let R=c[v],w=E.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function F1(i,t){function e(){let P=!1,J=new Ce,lt=null,pt=new Ce(0,0,0,0);return{setMask:function(Et){lt!==Et&&!P&&(i.colorMask(Et,Et,Et,Et),lt=Et)},setLocked:function(Et){P=Et},setClear:function(Et,Tt,Gt,ct,ee){ee===!0&&(Et*=ct,Tt*=ct,Gt*=ct),J.set(Et,Tt,Gt,ct),pt.equals(J)===!1&&(i.clearColor(Et,Tt,Gt,ct),pt.copy(J))},reset:function(){P=!1,lt=null,pt.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,lt=null,pt=null,Et=null;return{setReversed:function(Tt){if(J!==Tt){let Gt=t.get("EXT_clip_control");Tt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),J=Tt;let ct=Et;Et=null,this.setClear(ct)}},getReversed:function(){return J},setTest:function(Tt){Tt?it(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(Tt){lt!==Tt&&!P&&(i.depthMask(Tt),lt=Tt)},setFunc:function(Tt){if(J&&(Tt=Bp[Tt]),pt!==Tt){switch(Tt){case _l:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Tt}},setLocked:function(Tt){P=Tt},setClear:function(Tt){Et!==Tt&&(Et=Tt,J&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){P=!1,lt=null,pt=null,Et=null,J=!1}}}function s(){let P=!1,J=null,lt=null,pt=null,Et=null,Tt=null,Gt=null,ct=null,ee=null;return{setTest:function(Ft){P||(Ft?it(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(Ft){J!==Ft&&!P&&(i.stencilMask(Ft),J=Ft)},setFunc:function(Ft,wt,ie){(lt!==Ft||pt!==wt||Et!==ie)&&(i.stencilFunc(Ft,wt,ie),lt=Ft,pt=wt,Et=ie)},setOp:function(Ft,wt,ie){(Tt!==Ft||Gt!==wt||ct!==ie)&&(i.stencilOp(Ft,wt,ie),Tt=Ft,Gt=wt,ct=ie)},setLocked:function(Ft){P=Ft},setClear:function(Ft){ee!==Ft&&(i.clearStencil(Ft),ee=Ft)},reset:function(){P=!1,J=null,lt=null,pt=null,Et=null,Tt=null,Gt=null,ct=null,ee=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,x=null,y=null,S=null,M=null,A=null,E=null,g=null,v=new Dt(0,0,0),R=0,w=!1,L=null,k=null,N=null,z=null,U=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=K>=2);let et=null,dt={},st=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),D=new Ce().fromArray(st),V=new Ce().fromArray(Ht);function Z(P,J,lt,pt){let Et=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(P,Tt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<lt;Gt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(J+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Tt}let rt={};rt[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Er),xt(!1),Jt(uu),it(i.CULL_FACE),ht(Vs);function it(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Rt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function jt(P,J){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[P]===J?!1:(i.bindFramebuffer(P,J),d[P]=J,!0)}function Ut(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function qt(P,J){let lt=p,pt=!1;if(P){lt=f.get(J),lt===void 0&&(lt=[],f.set(J,lt));let Et=P.textures;if(lt.length!==Et.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Gt=Et.length;Tt<Gt;Tt++)lt[Tt]=i.COLOR_ATTACHMENT0+Tt;lt.length=Et.length,pt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,pt=!0);pt&&i.drawBuffers(lt)}function te(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let tt={[Gs]:i.FUNC_ADD,[op]:i.FUNC_SUBTRACT,[lp]:i.FUNC_REVERSE_SUBTRACT};tt[cp]=i.MIN,tt[hp]=i.MAX;let mt={[up]:i.ZERO,[dp]:i.ONE,[fp]:i.SRC_COLOR,[mu]:i.SRC_ALPHA,[yp]:i.SRC_ALPHA_SATURATE,[xp]:i.DST_COLOR,[mp]:i.DST_ALPHA,[pp]:i.ONE_MINUS_SRC_COLOR,[gu]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[gp]:i.ONE_MINUS_DST_ALPHA,[vp]:i.CONSTANT_COLOR,[Mp]:i.ONE_MINUS_CONSTANT_COLOR,[Sp]:i.CONSTANT_ALPHA,[bp]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(P,J,lt,pt,Et,Tt,Gt,ct,ee,Ft){if(P===Vs){m===!0&&(Rt(i.BLEND),m=!1);return}if(m===!1&&(it(i.BLEND),m=!0),P!==ap){if(P!==x||Ft!==w){if((y!==Gs||A!==Gs)&&(i.blendEquation(i.FUNC_ADD),y=Gs,A=Gs),Ft)switch(P){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",P);break}else switch(P){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fu:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",P);break}S=null,M=null,E=null,g=null,v.set(0,0,0),R=0,x=P,w=Ft}return}Et=Et||J,Tt=Tt||lt,Gt=Gt||pt,(J!==y||Et!==A)&&(i.blendEquationSeparate(tt[J],tt[Et]),y=J,A=Et),(lt!==S||pt!==M||Tt!==E||Gt!==g)&&(i.blendFuncSeparate(mt[lt],mt[pt],mt[Tt],mt[Gt]),S=lt,M=pt,E=Tt,g=Gt),(ct.equals(v)===!1||ee!==R)&&(i.blendColor(ct.r,ct.g,ct.b,ee),v.copy(ct),R=ee),x=P,w=!1}function ft(P,J){P.side===Ve?Rt(i.CULL_FACE):it(i.CULL_FACE);let lt=P.side===Ke;J&&(lt=!lt),xt(lt),P.blending===Gr&&P.transparent===!1?ht(Vs):ht(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let pt=P.stencilWrite;o.setTest(pt),pt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ae(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Jt(P){P!==ip?(it(i.CULL_FACE),P!==k&&(P===uu?i.cullFace(i.BACK):P===sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),k=P}function Ot(P){P!==N&&(H&&i.lineWidth(P),N=P)}function ae(P,J,lt){P?(it(i.POLYGON_OFFSET_FILL),(z!==J||U!==lt)&&(z=J,U=lt,a.getReversed()&&(J=-J,lt=-lt),i.polygonOffset(J,lt))):Rt(i.POLYGON_OFFSET_FILL)}function ue(P){P?it(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function ye(P){P===void 0&&(P=i.TEXTURE0+Y-1),et!==P&&(i.activeTexture(P),et=P)}function B(P,J,lt){lt===void 0&&(et===null?lt=i.TEXTURE0+Y-1:lt=et);let pt=dt[lt];pt===void 0&&(pt={type:void 0,texture:void 0},dt[lt]=pt),(pt.type!==P||pt.texture!==J)&&(et!==lt&&(i.activeTexture(lt),et=lt),i.bindTexture(P,J||rt[P]),pt.type=P,pt.texture=J)}function We(){let P=dt[et];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function _t(){try{i.texSubImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function ke(){try{i.texSubImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function C(){try{i.texStorage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function b(){try{i.texStorage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function W(){try{i.texImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function ot(){try{i.texImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function nt(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function yt(P,J){u[P]!==J&&(i.pixelStorei(P,J),u[P]=J)}function Mt(P){D.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),D.copy(P))}function Q(P){V.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),V.copy(P))}function j(P,J){let lt=c.get(J);lt===void 0&&(lt=new WeakMap,c.set(J,lt));let pt=lt.get(P);pt===void 0&&(pt=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,pt,pt),lt.set(P,pt))}function vt(P,J,lt){let Et=c.get(J).get(P);l[Et]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,lt),l[Et]=lt)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,dt={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,x=null,y=null,S=null,M=null,A=null,E=null,g=null,v=new Dt(0,0,0),R=0,w=!1,L=null,k=null,N=null,z=null,U=null,D.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Rt,bindFramebuffer:jt,getBoundFramebuffer:Ut,drawBuffers:qt,useProgram:te,setBlending:ht,setMaterial:ft,setFlipSided:xt,setCullFace:Jt,setLineWidth:Ot,setPolygonOffset:ae,setScissorTest:ue,activeTexture:ye,bindTexture:B,unbindTexture:We,compressedTexImage2D:oe,compressedTexImage3D:Ae,texImage2D:W,texImage3D:ot,pixelStorei:yt,getParameter:nt,updateUBOMapping:j,uniformBlockBinding:vt,texStorage2D:C,texStorage3D:b,texSubImage2D:_t,texSubImage3D:ke,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Yt,scissor:Mt,viewport:Q,reset:It}}function O1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return m?new OffscreenCanvas(C,b):Ca("canvas")}function y(C,b,W){let ot=1,nt=Yt(C);if((nt.width>W||nt.height>W)&&(ot=W/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let yt=Math.floor(ot*nt.width),Mt=Math.floor(ot*nt.height);d===void 0&&(d=x(yt,Mt));let Q=b?x(yt,Mt):d;return Q.width=yt,Q.height=Mt,Q.getContext("2d").drawImage(C,0,0,yt,Mt),Wt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+yt+"x"+Mt+")."),Q}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function S(C){return C.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,b,W,ot,nt,yt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.R16_EXT),W===i.SHORT&&Mt&&(Q=Mt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),b===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RG16_EXT),W===i.SHORT&&Mt&&(Q=Mt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RGB16_EXT),W===i.SHORT&&Mt&&(Q=Mt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),b===i.RGBA){let j=yt?Ra:fe.getTransfer(nt);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=j===Se?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Mt&&(Q=Mt.RGBA16_EXT),W===i.SHORT&&Mt&&(Q=Mt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(C,b){let W;return C?b===null||b===ii||b===Xs?W=i.DEPTH24_STENCIL8:b===Sn?W=i.DEPTH32F_STENCIL8:b===Wr&&(W=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ii||b===Xs?W=i.DEPTH_COMPONENT24:b===Sn?W=i.DEPTH_COMPONENT32F:b===Wr&&(W=i.DEPTH_COMPONENT16),W}function v(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ne&&C.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),_.register(C,b,b)}function w(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function L(C){N(C.target)}function k(C){z(C.target)}function N(C){C.removeEventListener("dispose",L),w(C),Y(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function z(C){C.removeEventListener("dispose",k),w(C),K(C)}function U(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):N(b))}p.clear(),u.clear()}function Y(C){let b=n.get(C);if(b.__webglInit===void 0)return;let W=C.source,ot=f.get(W);if(ot){let nt=ot[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&H(C),Object.keys(ot).length===0&&f.delete(W)}n.remove(C)}function H(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let W=C.source,ot=f.get(W);delete ot[b.__cacheKey],a.memory.textures--}function K(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&N(W),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let yt=0;yt<b.__webglFramebuffer[nt].length;yt++)i.deleteFramebuffer(b.__webglFramebuffer[nt][yt]);else i.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)i.deleteFramebuffer(b.__webglFramebuffer[nt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ot=C.textures;for(let nt=0,yt=ot.length;nt<yt;nt++){let Mt=n.get(ot[nt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(C)}let G=0;function et(){G=0}function dt(){return G}function st(C){G=C}function Ht(){let C=G;return C>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function D(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function V(C,b){let W=n.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let ot=C.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(W,C,b);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function Z(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ht(W,C,b);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function rt(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ht(W,C,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function it(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){ft(W,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let Rt={[Tr]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},jt={[Ne]:i.NEAREST,[jl]:i.NEAREST_MIPMAP_NEAREST,[wu]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[wp]:i.LINEAR_MIPMAP_NEAREST,[Ws]:i.LINEAR_MIPMAP_LINEAR},Ut={[Ip]:i.NEVER,[Ou]:i.ALWAYS,[Pp]:i.LESS,[Uu]:i.LEQUAL,[Lp]:i.EQUAL,[Fu]:i.GEQUAL,[Dp]:i.GREATER,[Np]:i.NOTEQUAL};function qt(C,b){let W=b.magFilter,ot=b.minFilter;if(b.type===Sn&&b.format!==gi&&b.format!==bi&&t.has("OES_texture_float_linear")===!1&&((W!==Ne||ot!==Ne&&ot!==jl)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ne,ot=ot!==Ne&&ot!==_n&&b.mipmaps.length>0?jl:Ne),i.texParameteri(C,i.TEXTURE_WRAP_S,Rt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Rt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Rt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,jt[W]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,jt[ot]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ne||b.minFilter!==wu&&b.minFilter!==Ws||b.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function te(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",L),R(b));let ot=b.source,nt=f.get(ot);nt===void 0&&(nt={},f.set(ot,nt));let yt=D(b);if(yt!==C.__cacheKey){nt[yt]===void 0&&(nt[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),nt[yt].usedTimes++;let Mt=nt[C.__cacheKey];Mt!==void 0&&(nt[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&H(b)),C.__cacheKey=yt,C.__webglTexture=nt[yt].texture}return W}function tt(C,b,W){return Math.floor(Math.floor(C/W)/b)}function mt(C,b,W,ot){let yt=C.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,ot,b.data);else{yt.sort((It,P)=>It.start-P.start);let Mt=0;for(let It=1;It<yt.length;It++){let P=yt[Mt],J=yt[It],lt=P.start+P.count,pt=tt(J.start,b.width,4),Et=tt(P.start,b.width,4);J.start<=lt+1&&pt===Et&&tt(J.start+J.count-1,b.width,4)===pt?P.count=Math.max(P.count,J.start+J.count-P.start):(++Mt,yt[Mt]=J)}yt.length=Mt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let It=0,P=yt.length;It<P;It++){let J=yt[It],lt=Math.floor(J.start/4),pt=Math.ceil(J.count/4),Et=lt%b.width,Tt=Math.floor(lt/b.width),Gt=pt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Tt,Gt,ct,W,ot,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function ht(C,b,W){let ot=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ot=i.TEXTURE_3D);let nt=te(C,b),yt=b.source;e.bindTexture(ot,C.__webglTexture,i.TEXTURE0+W);let Mt=n.get(yt);if(yt.version!==Mt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ct=fe.getPrimaries(fe.workingColorSpace),ee=b.colorSpace===Hi?null:fe.getPrimaries(b.colorSpace),Ft=b.colorSpace===Hi||ct===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let j=y(b.image,!1,s.maxTextureSize);j=Vt(b,j);let vt=r.convert(b.format,b.colorSpace),It=r.convert(b.type),P=E(b.internalFormat,vt,It,b.normalized,b.colorSpace,b.isVideoTexture);qt(ot,b);let J,lt=b.mipmaps,pt=b.isVideoTexture!==!0,Et=Mt.__version===void 0||nt===!0,Tt=yt.dataReady,Gt=v(b,j);if(b.isDepthTexture)P=g(b.format===bi,b.type),Et&&(pt?e.texStorage2D(i.TEXTURE_2D,1,P,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,P,j.width,j.height,0,vt,It,null));else if(b.isDataTexture)if(lt.length>0){pt&&Et&&e.texStorage2D(i.TEXTURE_2D,Gt,P,lt[0].width,lt[0].height);for(let ct=0,ee=lt.length;ct<ee;ct++)J=lt[ct],pt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,vt,It,J.data):e.texImage2D(i.TEXTURE_2D,ct,P,J.width,J.height,0,vt,It,J.data);b.generateMipmaps=!1}else pt?(Et&&e.texStorage2D(i.TEXTURE_2D,Gt,P,j.width,j.height),Tt&&mt(b,j,vt,It)):e.texImage2D(i.TEXTURE_2D,0,P,j.width,j.height,0,vt,It,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){pt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,P,lt[0].width,lt[0].height,j.depth);for(let ct=0,ee=lt.length;ct<ee;ct++)if(J=lt[ct],b.format!==ri)if(vt!==null)if(pt){if(Tt)if(b.layerUpdates.size>0){let Ft=Wu(J.width,J.height,b.format,b.type);for(let wt of b.layerUpdates){let ie=J.data.subarray(wt*Ft/J.data.BYTES_PER_ELEMENT,(wt+1)*Ft/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,wt,J.width,J.height,1,vt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,j.depth,vt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,P,J.width,J.height,j.depth,0,J.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,J.width,J.height,j.depth,vt,It,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,P,J.width,J.height,j.depth,0,vt,It,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{pt&&Et&&e.texStorage2D(i.TEXTURE_2D,Gt,P,lt[0].width,lt[0].height);for(let ct=0,ee=lt.length;ct<ee;ct++)J=lt[ct],b.format!==ri?vt!==null?pt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,vt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,P,J.width,J.height,0,J.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,J.width,J.height,vt,It,J.data):e.texImage2D(i.TEXTURE_2D,ct,P,J.width,J.height,0,vt,It,J.data)}else if(b.isDataArrayTexture)if(pt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,P,j.width,j.height,j.depth),Tt)if(b.layerUpdates.size>0){let ct=Wu(j.width,j.height,b.format,b.type);for(let ee of b.layerUpdates){let Ft=j.data.subarray(ee*ct/j.data.BYTES_PER_ELEMENT,(ee+1)*ct/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,j.width,j.height,1,vt,It,Ft)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,vt,It,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,j.width,j.height,j.depth,0,vt,It,j.data);else if(b.isData3DTexture)pt?(Et&&e.texStorage3D(i.TEXTURE_3D,Gt,P,j.width,j.height,j.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,vt,It,j.data)):e.texImage3D(i.TEXTURE_3D,0,P,j.width,j.height,j.depth,0,vt,It,j.data);else if(b.isFramebufferTexture){if(Et)if(pt)e.texStorage2D(i.TEXTURE_2D,Gt,P,j.width,j.height);else{let ct=j.width,ee=j.height;for(let Ft=0;Ft<Gt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,P,ct,ee,0,vt,It,null),ct>>=1,ee>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ct){ct.appendChild(j),u.add(b),ct.onpaint=ie=>{let Xe=ie.changedElements;for(let Jn of u)Xe.includes(Jn.image)&&(Jn.needsUpdate=!0)},ct.requestPaint();return}let ee;try{ee=ct.getElementImageDefaultSize(j)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ct.requestPaint();return}let Ft=Math.ceil(ee.width),wt=Math.ceil(ee.height);if(Ft===0||wt===0)return;(Et||C.__width!==Ft||C.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ft,C.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ft,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(pt&&Et){let ct=Yt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,P,ct.width,ct.height)}for(let ct=0,ee=lt.length;ct<ee;ct++)J=lt[ct],pt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,vt,It,J):e.texImage2D(i.TEXTURE_2D,ct,P,vt,It,J);b.generateMipmaps=!1}else if(pt){if(Et){let ct=Yt(j);e.texStorage2D(i.TEXTURE_2D,Gt,P,ct.width,ct.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,It,j)}else e.texImage2D(i.TEXTURE_2D,0,P,vt,It,j);S(b)&&b.mipmapsAutoUpdate===!0&&M(ot),Mt.__version=yt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ft(C,b,W){if(b.image.length!==6)return;let ot=te(C,b),nt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let yt=n.get(nt);if(nt.version!==yt.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);let Mt=fe.getPrimaries(fe.workingColorSpace),Q=b.colorSpace===Hi?null:fe.getPrimaries(b.colorSpace),j=b.colorSpace===Hi||Mt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let vt=b.isCompressedTexture||b.image[0].isCompressedTexture,It=b.image[0]&&b.image[0].isDataTexture,P=[];for(let wt=0;wt<6;wt++)!vt&&!It?P[wt]=y(b.image[wt],!0,s.maxCubemapSize):P[wt]=It?b.image[wt].image:b.image[wt],P[wt]=Vt(b,P[wt]);let J=P[0],lt=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),Et=E(b.internalFormat,lt,pt,b.normalized,b.colorSpace),Tt=b.isVideoTexture!==!0,Gt=yt.__version===void 0||ot===!0,ct=nt.dataReady,ee=v(b,J);qt(i.TEXTURE_CUBE_MAP,b);let Ft;if(b.isDepthTexture){if(Et=g(b.format===bi,b.type),Gt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,J.width,J.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Et,J.width,J.height,0,lt,pt,null)}else if(vt){Tt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Et,J.width,J.height);for(let wt=0;wt<6;wt++){Ft=P[wt].mipmaps;for(let ie=0;ie<Ft.length;ie++){let Xe=Ft[ie];b.format!==ri?lt!==null?Tt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,Xe.width,Xe.height,lt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,Et,Xe.width,Xe.height,0,Xe.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,Xe.width,Xe.height,lt,pt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,Et,Xe.width,Xe.height,0,lt,pt,Xe.data)}}}else{if(Ft=b.mipmaps,Tt&&Gt){Ft.length>0&&ee++;let wt=Yt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Et,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(It){Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,P[wt].width,P[wt].height,lt,pt,P[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Et,P[wt].width,P[wt].height,0,lt,pt,P[wt].data);for(let ie=0;ie<Ft.length;ie++){let Jn=Ft[ie].image[wt].image;Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,Jn.width,Jn.height,lt,pt,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,Et,Jn.width,Jn.height,0,lt,pt,Jn.data)}}else{Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,lt,pt,P[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Et,lt,pt,P[wt]);for(let ie=0;ie<Ft.length;ie++){let Xe=Ft[ie];Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,lt,pt,Xe.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,Et,lt,pt,Xe.image[wt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),yt.__version=nt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function xt(C,b,W,ot,nt,yt){let Mt=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),j=E(W.internalFormat,Mt,Q,W.normalized,W.colorSpace),vt=n.get(b),It=n.get(W);if(It.__renderTarget=b,!vt.__hasExternalTextures){let P=Math.max(1,b.width>>yt),J=Math.max(1,b.height>>yt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,yt,j,P,J,b.depth,0,Mt,Q,null):e.texImage2D(nt,yt,j,P,J,0,Mt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),_t(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,It.__webglTexture,0,Ae(b)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,It.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let ot=b.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,yt=g(b.stencilBuffer,nt),Mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(b),yt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(b),yt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,yt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,C)}else{let ot=b.textures;for(let nt=0;nt<ot.length;nt++){let yt=ot[nt],Mt=r.convert(yt.format,yt.colorSpace),Q=r.convert(yt.type),j=E(yt.internalFormat,Mt,Q,yt.normalized,yt.colorSpace);_t(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(b),j,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(C,b,W){let ot=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(b.depthTexture);nt.__renderTarget=b;let yt=ot?b.depthTexture.image[0]:b.depthTexture.image;(!nt.__webglTexture||yt.width!==b.width||yt.height!==b.height)&&(yt.width=b.width,yt.height=b.height,b.depthTexture.needsUpdate=!0),ot?it(b.depthTexture,0):V(b.depthTexture,0);let Mt=nt.__webglTexture,Q=Ae(b),j=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,vt=b.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===gi)_t(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,Mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,Mt,0);else if(b.depthTexture.format===bi)_t(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,Mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(C){let b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ot){let nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=ot}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)Ot(b.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?Ot(b.__webglFramebuffer[0],C,0):Ot(b.__webglFramebuffer,C,0);else if(W){b.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ot]),b.__webglDepthbuffer[ot]===void 0)b.__webglDepthbuffer[ot]=i.createRenderbuffer(),Jt(b.__webglDepthbuffer[ot],C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=b.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,yt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Jt(b.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(C,b,W){let ot=n.get(C);b!==void 0&&xt(ot.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ae(C)}function ye(C){let b=C.texture,W=n.get(C),ot=n.get(b);C.addEventListener("dispose",k),R(C);let nt=C.textures,yt=C.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=b.version,a.memory.textures++),yt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let j=0;j<b.mipmaps.length;j++)W.__webglFramebuffer[Q][j]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let Q=0,j=nt.length;Q<j;Q++){let vt=n.get(nt[Q]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&_t(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let j=nt[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let vt=r.convert(j.format,j.colorSpace),It=r.convert(j.type),P=E(j.internalFormat,vt,It,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),J=Ae(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),qt(i.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)xt(W.__webglFramebuffer[Q][j],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else xt(W.__webglFramebuffer[Q],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let Q=0,j=nt.length;Q<j;Q++){let vt=nt[Q],It=n.get(vt),P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,It.__webglTexture),qt(P,vt),xt(W.__webglFramebuffer,C,vt,i.COLOR_ATTACHMENT0+Q,P,0),S(vt)&&M(P)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),qt(Q,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)xt(W.__webglFramebuffer[j],C,b,i.COLOR_ATTACHMENT0,Q,j);else xt(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Q,0);S(b)?M(Q):b.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ae(C)}function B(C){let b=C.textures;for(let W=0,ot=b.length;W<ot;W++){let nt=b[W];if(S(nt)&&nt.mipmapsAutoUpdate===!0){let yt=A(C),Mt=n.get(nt).__webglTexture;e.bindTexture(yt,Mt),M(yt),e.unbindTexture()}}}let We=[];function oe(C){if(C.samples>0){if(_t(C)===!1){let b=C.textures,W=C.width,ot=C.height,nt=i.COLOR_BUFFER_BIT,yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(C),Q=b.length>1;if(Q)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let It=n.get(b[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,W,ot,0,0,W,ot,nt,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&We.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let It=n.get(b[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ae(C){return Math.min(s.maxSamples,C.samples)}function _t(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ke(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Vt(C,b){let W=C.colorSpace,ot=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Aa&&W!==Hi&&(fe.getTransfer(W)===Se?(ot!==ri||nt!==wn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",W)),b}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=et,this.getTextureUnits=dt,this.setTextureUnits=st,this.setTexture2D=V,this.setTexture2DArray=Z,this.setTexture3D=rt,this.setTextureCube=it,this.rebindTextures=ue,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=_t,this.dispose=U}function B1(i,t){function e(n,s=Hi){let r,a=fe.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Ru)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===ri)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===Xr)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===us)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===ao||n===oo||n===lo||n===co)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===ho||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===Sc||n===bc||n===Ec||n===Tc||n===wc||n===Ac||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Pc||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Nc||n===uo||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var k1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`,rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:k1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new rd,x={},y=e.getContextAttributes(),S=null,M=null,A=[],E=[],g=new at,v=null,R=null,w=new an;w.viewport=new Ce;let L=new an;L.viewport=new Ce;let k=[w,L],N=new Kl,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let V=A[D];return V===void 0&&(V=new Ir,A[D]=V),V.getTargetRaySpace()},this.getControllerGrip=function(D){let V=A[D];return V===void 0&&(V=new Ir,A[D]=V),V.getGripSpace()},this.getHand=function(D){let V=A[D];return V===void 0&&(V=new Ir,A[D]=V),V.getHandSpace()};function Y(D){let V=E.indexOf(D.inputSource);if(V===-1)return;let Z=A[V];Z!==void 0&&(Z.update(D.inputSource,D.frame,c||a),Z.dispatchEvent({type:D.type,data:D.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let D=0;D<A.length;D++){let V=E[D];V!==null&&(E[D]=null,A[D].disconnect(V))}z=null,U=null,m.reset();for(let D in x)delete x[D];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),R!==null){let D=R.camera;D.fov=R.fov,D.zoom=R.zoom,D.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,rt=null,it=null;y.depth&&(it=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=y.stencil?bi:gi,rt=y.stencil?Xs:ii);let Rt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ln(d.textureWidth,d.textureHeight,{format:ri,type:wn,depthTexture:new ki(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ln(f.framebufferWidth,f.framebufferHeight,{format:ri,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(D){for(let V=0;V<D.removed.length;V++){let Z=D.removed[V],rt=E.indexOf(Z);rt>=0&&(E[rt]=null,A[rt].disconnect(Z))}for(let V=0;V<D.added.length;V++){let Z=D.added[V],rt=E.indexOf(Z);if(rt===-1){for(let Rt=0;Rt<A.length;Rt++)if(Rt>=E.length){E.push(Z),rt=Rt;break}else if(E[Rt]===null){E[Rt]=Z,rt=Rt;break}if(rt===-1)break}let it=A[rt];it&&it.connect(Z)}}function G(D,V){V===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(V.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let V=D.near,Z=D.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),N.near=L.near=w.near=V,N.far=L.far=w.far=Z,(z!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,U=N.far),N.layers.mask=D.layers.mask|6,w.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let rt=D.parent,it=N.cameras;G(N,rt);for(let Rt=0;Rt<it.length;Rt++)G(it[Rt],rt);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&D.isPerspectiveCamera&&(R={camera:D,fov:D.fov,zoom:D.zoom}),et(D,N,rt)};function et(D,V,Z){Z===null?D.matrix.copy(V.matrixWorld):(D.matrix.copy(Z.matrixWorld),D.matrix.invert(),D.matrix.multiply(V.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(V.projectionMatrix),D.projectionMatrixInverse.copy(V.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Al*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(D){return x[D]};let dt=null;function st(D,V){if(h=V.getViewerPose(c||a),p=V,h!==null){let Z=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let rt=!1;Z.length!==N.cameras.length&&(N.cameras.length=0,rt=!0);for(let Ut=0;Ut<Z.length;Ut++){let qt=Z[Ut],te=null;if(f!==null)te=f.getViewport(qt);else{let mt=u.getViewSubImage(d,qt);te=mt.viewport,Ut===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let tt=k[Ut];tt===void 0&&(tt=new an,tt.layers.enable(Ut),tt.viewport=new Ce,k[Ut]=tt),tt.matrix.fromArray(qt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(qt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(te.x,te.y,te.width,te.height),Ut===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),rt===!0&&N.cameras.push(tt)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ut=u.getDepthInformation(Z[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(it&&it.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<Z.length;Ut++){let qt=Z[Ut].camera;if(qt){let te=x[qt];te||(te=new Ba,x[qt]=te);let tt=u.getCameraImage(qt);te.sourceTexture=tt}}}}for(let Z=0;Z<A.length;Z++){let rt=E[Z],it=A[Z];rt!==null&&it!==void 0&&it.update(rt,V,c||a)}dt&&dt(D,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),p=null}let Ht=new x0;Ht.setAnimationLoop(st),this.setAnimationLoop=function(D){dt=D},this.dispose=function(){}}},H1=new Kt,A0=new Zt;A0.set(-1,0,0,0,1,0,0,0,1);function V1(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Hu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,y,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Ke&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Ke&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(A0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=S*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ke&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G1(i,t,e,n){let s={},r={};function a(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,S){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(y,A);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let S=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,g=M.length;E<g;E++){let v=M[E];if(Array.isArray(v))for(let R=0,w=v.length;R<w;R++)h(v[R],E,R,A);else h(v,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,A){if(d(y,S,M,A)===!0){let E=y.__offset,g=y.value;if(Array.isArray(g)){let v=0;for(let R=0;R<g.length;R++){let w=g[R],L=_(w,!0);u(w,y.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function u(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function d(y,S,M,A){let E=y.value,g=S+"_"+M;if(Array.isArray(E)){A[g]===void 0&&(A[g]=[]);let v=A[g],R=!1;for(let w=0;w<E.length;w++)f(E[w],v,w)===!0&&(R=!0);return R}return f(E,A,g)}function f(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let A=S[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let S=y.uniforms,M=0,A=16;for(let g=0,v=S.length;g<v;g++){let R=Array.isArray(S[g])?S[g]:[S[g]];for(let w=0,L=R.length;w<L;w++){let k=R[w],N=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(S[g])||Array.isArray(k.value),U=M;for(let H=0,K=N.length;H<K;H++){let G=N[H],et=_(G,z),dt=M%A,st=dt%et.boundary,Ht=dt+st;M+=st,Ht!==0&&A-Ht<et.storage&&(M+=A-Ht),H===0&&(U=M),M+=et.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((M-U)/Float32Array.BYTES_PER_ELEMENT),k.__offset=U}}let E=M%A;return E>0&&(M+=A-E),y.__size=M,y.__cache={},this}function _(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var W1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function X1(){return Ei===null&&(Ei=new Ds(W1,16,16,us,si),Ei.name="DFG_LUT",Ei.minFilter=_n,Ei.magFilter=_n,Ei.wrapS=pi,Ei.wrapT=pi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var go=class{constructor(t={}){let{canvas:e=Up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=wn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([rc,sc,ic]),x=new Set([wn,ii,Wr,Xs,ec,nc]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,g=[],v=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,k=null,N=null,z=null,U=null;this._outputColorSpace=rn;let Y=0,H=0,K=null,G=-1,et=null,dt=new Ce,st=new Ce,Ht=null,D=new Dt(0),V=0,Z=e.width,rt=e.height,it=1,Rt=null,jt=null,Ut=new Ce(0,0,Z,rt),qt=new Ce(0,0,Z,rt),te=!1,tt=new ns,mt=new Pl,ht=!1,ft=!1,xt=new Kt,Jt=new I,Ot=new Ce,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ye(){return K===null?it:1}let B=n;function We(T,O){return e.getContext(T,O)}let oe,Ae,_t,ke,Vt,Yt,C,b,W,ot,nt,yt,Mt,Q,j,vt,It,P,J,lt,pt,Et,Tt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",wt,!1),B===null){let O="webgl2";if(B=We(O,T),B===null)throw We(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),zt("WebGLRenderer: "+T.message),T}function Gt(){oe=new nv(B),oe.init(),pt=new B1(B,oe),Ae=new Xy(B,oe,t,pt),_t=new F1(B,oe),Ae.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),N=B.createFramebuffer(),z=B.createFramebuffer(),U=B.createFramebuffer(),ke=new rv(B),Vt=new S1,Yt=new O1(B,oe,_t,Vt,Ae,pt,ke),C=new ev(w),b=new sx(B),Et=new Gy(B,b),W=new iv(B,b,ke,Et),ot=new ov(B,W,b,Et,ke),P=new av(B,Ae,Yt),j=new qy(Vt),nt=new M1(w,C,oe,Ae,Et,j),yt=new V1(w,Vt),Mt=new E1,Q=new I1(oe),It=new Vy(w,C,_t,ot,p,l),vt=new U1(w,ot,Ae),Tt=new G1(B,ke,Ae,_t),J=new Wy(B,oe,ke),lt=new sv(B,oe,ke),ke.programs=nt.programs,w.capabilities=Ae,w.extensions=oe,w.properties=Vt,w.renderLists=Mt,w.shadowMap=vt,w.state=_t,w.info=ke}_!==wn&&(R=new cv(_,e.width,e.height,o,s,r));let ct=new ad(w,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(T){T===void 0||T===it||(it=T,this.setSize(Z,rt,!1))},this.getSize=function(T){return T.set(Z,rt)},this.setSize=function(T,O,$=!0){if(ct.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,rt=O,e.width=Math.floor(T*it),e.height=Math.floor(O*it),$===!0&&(e.style.width=T+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Z*it,rt*it).floor()},this.setDrawingBufferSize=function(T,O,$){Z=T,rt=O,it=$,e.width=Math.floor(T*$),e.height=Math.floor(O*$),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(_===wn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(dt)},this.getViewport=function(T){return T.copy(Ut)},this.setViewport=function(T,O,$,X){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,O,$,X),_t.viewport(dt.copy(Ut).multiplyScalar(ye()).round())},this.getScissor=function(T){return T.copy(qt)},this.setScissor=function(T,O,$,X){T.isVector4?qt.set(T.x,T.y,T.z,T.w):qt.set(T,O,$,X),_t.scissor(st.copy(qt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(T){_t.setScissorTest(te=T)},this.setOpaqueSort=function(T){Rt=T},this.setTransparentSort=function(T){jt=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,$=!0){let X=0;if(T){let q=!1;if(K!==null){let St=K.texture.format;q=m.has(St)}if(q){let St=K.texture.type,Pt=x.has(St),bt=It.getClearColor(),Ct=It.getClearAlpha(),kt=bt.r,Xt=bt.g,de=bt.b;Pt?(y[0]=kt,y[1]=Xt,y[2]=de,y[3]=Ct,B.clearBufferuiv(B.COLOR,0,y)):(S[0]=kt,S[1]=Xt,S[2]=de,S[3]=Ct,B.clearBufferiv(B.COLOR,0,S))}else X|=B.COLOR_BUFFER_BIT}O&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),R!==null&&R.dispose(),It.dispose(),Mt.dispose(),Q.dispose(),Yt.dispose(),Vt.dispose(),C.dispose(),ot.dispose(),W.dispose(),Et.dispose(),Tt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Jd),ct.removeEventListener("sessionend",Kd),Es.stop()};function ee(T){T.preventDefault(),Ia("WebGLRenderer: Context Lost."),L=!0}function Ft(){Ia("WebGLRenderer: Context Restored."),L=!1;let T=ke.autoReset,O=vt.enabled,$=vt.autoUpdate,X=vt.needsUpdate,q=vt.type;Gt(),ke.autoReset=T,vt.enabled=O,vt.autoUpdate=$,vt.needsUpdate=X,vt.type=q}function wt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ie(T){let O=T.target;O.removeEventListener("dispose",ie),Xe(O)}function Xe(T){Jn(T),Vt.remove(T)}function Jn(T){let O=Vt.get(T).programs;O!==void 0&&(O.forEach(function($){nt.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,$,X,q,St){O===null&&(O=ae);let Pt=q.isMesh&&q.matrixWorld.determinantAffine()<0,bt=Lm(T,O,$,X,q);_t.setMaterial(X,Pt);let Ct=$.index,kt=1;if(X.wireframe===!0){if(Ct=W.getWireframeAttribute($),Ct===void 0)return;kt=2}let Xt=$.drawRange,de=$.attributes.position,Nt=Xt.start*kt,le=(Xt.start+Xt.count)*kt;St!==null&&(Nt=Math.max(Nt,St.start*kt),le=Math.min(le,(St.start+St.count)*kt)),Ct!==null?(Nt=Math.max(Nt,0),le=Math.min(le,Ct.count)):de!=null&&(Nt=Math.max(Nt,0),le=Math.min(le,de.count));let ze=le-Nt;if(ze<0||ze===1/0)return;Et.setup(q,X,bt,$,Ct);let Ie,Re=J;if(Ct!==null&&(Ie=b.get(Ct),Re=lt,Re.setIndex(Ie)),q.isMesh)X.wireframe===!0?(_t.setLineWidth(X.wireframeLinewidth*ye()),Re.setMode(B.LINES)):Re.setMode(B.TRIANGLES);else if(q.isLine){let hn=X.linewidth;hn===void 0&&(hn=1),_t.setLineWidth(hn*ye()),q.isLineSegments?Re.setMode(B.LINES):q.isLineLoop?Re.setMode(B.LINE_LOOP):Re.setMode(B.LINE_STRIP)}else q.isPoints?Re.setMode(B.POINTS):q.isSprite&&Re.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let hn=q._multiDrawStarts,Lt=q._multiDrawCounts,gn=q._multiDrawCount,ve=Ct?b.get(Ct).bytesPerElement:1,Ts=Vt.get(X).currentProgram.getUniforms();for(let un=0;un<gn;un++)Ts.setValue(B,"_gl_DrawID",un),Re.render(hn[un]/ve,Lt[un])}else if(q.isInstancedMesh)Re.renderInstances(Nt,ze,q.count);else if($.isInstancedBufferGeometry){let hn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Lt=Math.min($.instanceCount,hn);Re.renderInstances(Nt,ze,Lt)}else Re.render(Nt,ze)};function Zd(T,O,$,X){k!==null&&T.isNodeMaterial&&k.setObject(X,T),ht===!0&&j.setState(T,$,!1),T.transparent===!0&&T.side===Ve&&T.forceSinglePass===!1?(T.side=Ke,T.needsUpdate=!0,aa(T,O,X),T.side=cs,T.needsUpdate=!0,aa(T,O,X),T.side=Ve):aa(T,O,X)}this.compile=function(T,O,$=null){$===null&&($=T),k!==null&&k.renderStart(T,O,$),E=Q.get($),E.init(O),v.push(E),$.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),T!==$&&T.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),ft=this.localClippingEnabled,ht=j.init(this.clippingPlanes,ft),ht===!0&&j.setGlobalState(this.clippingPlanes,O),k!==null&&vt.render(E.state.shadowsArray,$,O);let X=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Pt=0;Pt<St.length;Pt++){let bt=St[Pt];Zd(bt,$,O,q),X.add(bt)}else Zd(St,$,O,q),X.add(St)}),E=v.pop(),k!==null&&k.renderEnd(),X},this.compileAsync=function(T,O,$=null){let X=this.compile(T,O,$);return new Promise(q=>{function St(){if(X.forEach(function(Pt){let Ct=Vt.get(Pt).currentProgram;(Ct===void 0||Ct.isReady())&&X.delete(Pt)}),X.size===0){q(T);return}setTimeout(St,10)}oe.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let xh=null;function Im(T){xh&&xh(T)}function Jd(){Es.stop()}function Kd(){Es.start()}let Es=new x0;Es.setAnimationLoop(Im),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(T){xh=T,ct.setAnimationLoop(T),T===null?Es.stop():Es.start()},ct.addEventListener("sessionstart",Jd),ct.addEventListener("sessionend",Kd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(T,O);let $=ct.enabled===!0&&ct.isPresenting===!0,X=R!==null&&(K===null||$)&&R.begin(w,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,O,K),E=Q.get(T,v.length),E.init(O),E.state.textureUnits=Yt.getTextureUnits(),v.push(E),xt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?mt.setFromArrayCamera(O):tt.setFromProjectionMatrix(xt,Gn,O.reversedDepth),ft=this.localClippingEnabled,ht=j.init(this.clippingPlanes,ft),A=Mt.get(T,g.length),A.init(),g.push(A),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Pt=w.xr.getDepthSensingMesh();Pt!==null&&_h(Pt,O,-1/0,w.sortObjects)}_h(T,O,0,w.sortObjects),A.finish(),k!==null&&k.updateLights(E.state.lightsArray),w.sortObjects===!0&&A.sort(Rt,jt),ue=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ue&&It.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&j.beginShadows();let q=E.state.shadowsArray;if(vt.render(q,T,O),ht===!0&&j.endShadows(),(X&&R.hasRenderPass())===!1){let Pt=A.opaque,bt=A.transmissive;if(E.setupLights(),O.isArrayCamera){let Ct=O.cameras;if(bt.length>0)for(let kt=0,Xt=Ct.length;kt<Xt;kt++){let de=Ct[kt];jd(Pt,bt,T,de)}ue&&It.render(T);for(let kt=0,Xt=Ct.length;kt<Xt;kt++){let de=Ct[kt];Qd(A,T,de,de.viewport)}}else bt.length>0&&jd(Pt,bt,T,O),ue&&It.render(T),Qd(A,T,O)}K!==null&&H===0&&(Yt.updateMultisampleRenderTarget(K),Yt.updateRenderTargetMipmap(K)),X&&R.end(w),T.isScene===!0&&T.onAfterRender(w,T,O),Et.resetDefaultState(),G=-1,et=null,v.pop(),v.length>0?(E=v[v.length-1],Yt.setTextureUnits(E.state.textureUnits),ht===!0&&j.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,k!==null&&k.renderEnd()};function _h(T,O,$,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Pt=O.isArrayCamera?mt:tt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){X&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);let bt=ot.update(T),Ct=T.material;Ct.visible&&A.push(T,bt,Ct,$,Ot.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Pt=O.isArrayCamera?mt:tt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){let bt=ot.update(T),Ct=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ot.copy(bt.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(Ct)){let kt=bt.groups;for(let Xt=0,de=kt.length;Xt<de;Xt++){let Nt=kt[Xt],le=Ct[Nt.materialIndex];le&&le.visible&&A.push(T,bt,le,$,Ot.z,Nt,O)}}else Ct.visible&&A.push(T,bt,Ct,$,Ot.z,null,O)}}}let St=T.children;for(let Pt=0,bt=St.length;Pt<bt;Pt++)_h(St[Pt],O,$,X)}function Qd(T,O,$,X){let{opaque:q,transmissive:St,transparent:Pt}=T;E.setupLightsView($),ht===!0&&j.setGlobalState(w.clippingPlanes,$),X&&_t.viewport(dt.copy(X)),q.length>0&&Do(q,O,$),St.length>0&&Do(St,O,$),Pt.length>0&&Do(Pt,O,$),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function jd(T,O,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let Nt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new Ln(1,1,{generateMipmaps:!0,type:Nt?si:wn,minFilter:Ws,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let St=E.state.transmissionRenderTarget[X.id],Pt=X.viewport||dt;St.setSize(Pt.z*w.transmissionResolutionScale,Pt.w*w.transmissionResolutionScale);let bt=w.getRenderTarget(),Ct=w.getActiveCubeFace(),kt=w.getActiveMipmapLevel();w.setRenderTarget(St),w.getClearColor(D),V=w.getClearAlpha(),V<1&&w.setClearColor(16777215,.5),w.clear(),ue&&It.render($);let Xt=w.toneMapping;w.toneMapping=Si;let de=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),ht===!0&&j.setGlobalState(w.clippingPlanes,X),Do(T,$,X),Yt.updateMultisampleRenderTarget(St),Yt.updateRenderTargetMipmap(St),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let le=0,ze=O.length;le<ze;le++){let Ie=O[le],{object:Re,geometry:hn,material:Lt,group:gn}=Ie;if(Lt.side===Ve&&Re.layers.test(X.layers)){let ve=Lt.side;Lt.side=Ke,Lt.needsUpdate=!0,tf(Re,$,X,hn,Lt,gn),Lt.side=ve,Lt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Yt.updateMultisampleRenderTarget(St),Yt.updateRenderTargetMipmap(St))}w.setRenderTarget(bt,Ct,kt),w.setClearColor(D,V),de!==void 0&&(X.viewport=de),w.toneMapping=Xt}function Do(T,O,$){let X=O.isScene===!0?O.overrideMaterial:null;for(let q=0,St=T.length;q<St;q++){let Pt=T[q],{object:bt,geometry:Ct,group:kt}=Pt,Xt=Pt.material;Xt.allowOverride===!0&&X!==null&&(Xt=X),bt.layers.test($.layers)&&tf(bt,O,$,Ct,Xt,kt)}}function tf(T,O,$,X,q,St){k!==null&&q.isNodeMaterial&&k.setObject(T,q),T.onBeforeRender(w,O,$,X,q,St),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(w,O,$,X,T,St),q.transparent===!0&&q.side===Ve&&q.forceSinglePass===!1?(q.side=Ke,q.needsUpdate=!0,w.renderBufferDirect($,O,X,q,T,St),q.side=cs,q.needsUpdate=!0,w.renderBufferDirect($,O,X,q,T,St),q.side=Ve):w.renderBufferDirect($,O,X,q,T,St),T.onAfterRender(w,O,$,X,q,St)}function ef(T){let O=0;for(let $ of T)$.texture!==null&&O++;return O}function aa(T,O,$){O.isScene!==!0&&(O=ae);let X=Vt.get(T),q=E.state.lights,St=E.state.shadowsArray,Pt=q.state.version,bt=nt.getParameters(T,q.state,St,O,$,E.state.lightProbeGridArray),Ct=nt.getProgramCacheKey(bt),kt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=C.get(T.envMap||X.environment,Xt),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",ie),kt=new Map,X.programs=kt,X.programVariants=new Map);let de=kt.get(Ct);if(de!==void 0){if(X.currentProgram===de&&X.lightsStateVersion===Pt)return sf(T,bt),de}else bt.uniforms=nt.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,$,bt),T.onBeforeCompile(bt,w),de=nt.acquireProgram(bt,Ct),kt.set(Ct,de),X.uniforms=bt.uniforms;let Nt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=j.uniform),sf(T,bt),X.needsLights=Nm(T),X.lightsStateVersion=Pt,X.needsLights&&(Nt.ambientLightColor.value=q.state.ambient,Nt.sunLights.value=q.state.sun,Nt.sunLightShadows.value=q.state.sunShadow,Nt.directionalLights.value=q.state.directional,Nt.directionalLightShadows.value=q.state.directionalShadow,Nt.spotLights.value=q.state.spot,Nt.spotLightShadows.value=q.state.spotShadow,Nt.rectAreaLights.value=q.state.rectArea,Nt.ltc_1.value=q.state.rectAreaLTC1,Nt.ltc_2.value=q.state.rectAreaLTC2,Nt.pointLights.value=q.state.point,Nt.pointLightShadows.value=q.state.pointShadow,Nt.hemisphereLights.value=q.state.hemi,Nt.sunShadowMatrix.value=q.state.sunShadowMatrix,Nt.sunShadowCascade.value=q.state.sunShadowCascade,Nt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Nt.spotLightMatrix.value=q.state.spotLightMatrix,Nt.spotLightMap.value=q.state.spotLightMap,Nt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=ef(E.state.lightProbeGridArray),X.currentProgram=de,X.uniformsList=null,de}function Pm(T,O,$,X,q){let St=Vt.get(T),Pt=St.currentProgram.id+","+X+","+q,bt=St.programVariants.get(Pt);return bt===void 0?(bt=aa(T,O,$),St.programVariants.set(Pt,bt)):(St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=X,St.toneMapping=q),bt}function nf(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=qr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function sf(T,O){let $=Vt.get(T);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Lm(T,O,$,X,q){O.isScene!==!0&&(O=ae),Yt.resetTextureUnits();let St=O.fog,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,bt=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:fe.workingColorSpace,Ct=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,kt=C.get(X.envMap||Pt,Ct),Xt=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,de=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!$.morphAttributes.position,le=!!$.morphAttributes.normal,ze=!!$.morphAttributes.color,Ie=Si;X.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ie=w.toneMapping);let Re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,hn=Re!==void 0?Re.length:0,Lt=Vt.get(X),gn=E.state.lights;if(ht===!0&&(ft===!0||T!==et)){let Le=T===et&&X.id===G;j.setState(X,T,Le)}let ve=!1,Ts=!1;X.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==gn.state.version||q.isBatchedMesh&&Lt.batching===!1||!q.isBatchedMesh&&Lt.batching===!0||q.isBatchedMesh&&Lt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Lt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Lt.instancing===!1||!q.isInstancedMesh&&Lt.instancing===!0||q.isSkinnedMesh&&Lt.skinning===!1||!q.isSkinnedMesh&&Lt.skinning===!0||q.isInstancedMesh&&Lt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Lt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Lt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Lt.instancingMorph===!1&&q.morphTexture!==null||Lt.envMap!==kt||X.fog===!0&&Lt.fog!==St||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==j.numPlanes||Lt.numIntersection!==j.numIntersection)||Lt.vertexAlphas!==Xt||Lt.vertexTangents!==de||Lt.morphTargets!==Nt||Lt.morphNormals!==le||Lt.morphColors!==ze||Lt.morphTargetsCount!==hn||Lt.numLightProbeGrids!==ef(E.state.lightProbeGridArray)?ve=!0:(Lt.outputColorSpace!==bt||Lt.toneMapping!==Ie)&&(Ts=!0):(ve=!0,Lt.__version=X.version);let un=Lt.currentProgram;(ve===!0||Ts===!0)&&(un=Ts===!0?Pm(X,O,q,bt,Ie):aa(X,O,q),k&&X.isNodeMaterial&&k.onUpdateProgram(X,un,Lt));let No=!1,Zi=!1,ws=!1,_e=un.getUniforms(),en=Lt.uniforms;if(_t.useProgram(un.program)&&(No=!0,Zi=!0,ws=!0),X.id!==G&&(G=X.id,Zi=!0),No||et!==T){_t.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(B,"projectionMatrix",T.projectionMatrix),_e.setValue(B,"viewMatrix",T.matrixWorldInverse);let Ze=_e.map.cameraPosition;Ze!==void 0&&Ze.setValue(B,Jt.setFromMatrixPosition(T.matrixWorld)),Ae.logarithmicDepthBuffer&&_e.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_e.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),et!==T&&(et=T,Zi=!0,ws=!0)}if(Lt.needsLights&&(gn.state.sunShadowMap.length>0&&_e.setValue(B,"sunShadowMap",gn.state.sunShadowMap,Yt),gn.state.directionalShadowMap.length>0&&_e.setValue(B,"directionalShadowMap",gn.state.directionalShadowMap,Yt),gn.state.spotShadowMap.length>0&&_e.setValue(B,"spotShadowMap",gn.state.spotShadowMap,Yt),gn.state.pointShadowMap.length>0&&_e.setValue(B,"pointShadowMap",gn.state.pointShadowMap,Yt)),q.isSkinnedMesh){_e.setOptional(B,q,"bindMatrix"),_e.setOptional(B,q,"bindMatrixInverse");let Le=q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),_e.setValue(B,"boneTexture",Le.boneTexture,Yt))}q.isBatchedMesh&&(_e.setOptional(B,q,"batchingTexture"),_e.setValue(B,"batchingTexture",q._matricesTexture,Yt),_e.setOptional(B,q,"batchingIdTexture"),_e.setValue(B,"batchingIdTexture",q._indirectTexture,Yt),_e.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&_e.setValue(B,"batchingColorTexture",q._colorsTexture,Yt));let Kn=$.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&P.update(q,$,un),(Zi||Lt.receiveShadow!==q.receiveShadow)&&(Lt.receiveShadow=q.receiveShadow,_e.setValue(B,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(en.envMapIntensity.value=O.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=X1()),Zi){if(_e.setValue(B,"toneMappingExposure",w.toneMappingExposure),Lt.needsLights&&Dm(en,ws),St&&X.fog===!0&&yt.refreshFogUniforms(en,St),yt.refreshMaterialUniforms(en,X,it,rt,E.state.transmissionRenderTarget[T.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Le=M,Ze=0;for(let ui of E.state.lightProbeGridArray)ui.texture!==null&&(Le.textures[Ze]=ui.texture,Le.min[Ze]=ui.boundingBox.min,Le.max[Ze]=ui.boundingBox.max,Le.resolution[Ze]=ui.resolution,Le.intensity[Ze]=ui.intensity,Ze++);for(let ui in Le)Le[ui].length=Ze;en.probesSH.value=Le.textures,en.probesMin.value=Le.min,en.probesMax.value=Le.max,en.probesResolution.value=Le.resolution,en.probesIntensity.value=Le.intensity}qr.upload(B,nf(Lt),en,Yt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(qr.upload(B,nf(Lt),en,Yt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_e.setValue(B,"center",q.center),_e.setValue(B,"modelViewMatrix",q.modelViewMatrix),_e.setValue(B,"normalMatrix",q.normalMatrix),_e.setValue(B,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Le=X.uniformsGroups;for(let Ze=0,ui=Le.length;Ze<ui;Ze++){let af=Le[Ze];Tt.update(af,un),Tt.bind(af,un)}}return un}function Dm(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Nm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,O,$){let X=Vt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Vt.get(T.texture).__webglTexture=O,Vt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let $=Vt.get(T);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,$=0){K=T,Y=O,H=$;let X=null,q=!1,St=!1;if(T){let bt=Vt.get(T);if(bt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(B.FRAMEBUFFER,bt.__webglFramebuffer),dt.copy(T.viewport),st.copy(T.scissor),Ht=T.scissorTest,_t.viewport(dt),_t.scissor(st),_t.setScissorTest(Ht),G=-1;return}else if(bt.__webglFramebuffer===void 0)Yt.setupRenderTarget(T);else if(bt.__hasExternalTextures)Yt.rebindTextures(T,Vt.get(T.texture).__webglTexture,Vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Xt=T.depthTexture;if(bt.__boundDepthTexture!==Xt){if(Xt!==null&&Vt.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(T)}}let Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(St=!0);let kt=Vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?X=kt[O][$]:X=kt[O],q=!0):T.samples>0&&Yt.useMultisampledRTT(T)===!1?X=Vt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?X=kt[$]:X=kt,dt.copy(T.viewport),st.copy(T.scissor),Ht=T.scissorTest}else dt.copy(Ut).multiplyScalar(it).round(),st.copy(qt).multiplyScalar(it).round(),Ht=te;if($!==0&&(X=N),_t.bindFramebuffer(B.FRAMEBUFFER,X)&&_t.drawBuffers(T,X),_t.viewport(dt),_t.scissor(st),_t.setScissorTest(Ht),q){let bt=Vt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,$)}else if(St){let bt=O;for(let Ct=0;Ct<T.textures.length;Ct++){let kt=Vt.get(T.textures[Ct]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ct,kt.__webglTexture,$,bt)}}else if(T!==null&&$!==0){let bt=Vt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,bt.__webglTexture,$)}G=-1};function rf(T){let O=Vt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Ae.textureFormatReadable(T.format),O.__typeReadable=Ae.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,$,X,q,St,Pt,bt=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ct=Ct[Pt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let kt=_t.getBoundFramebuffer(B.READ_FRAMEBUFFER);_t.bindFramebuffer(B.READ_FRAMEBUFFER,Ct);try{let Xt=T.textures[bt],de=Xt.format,Nt=Xt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+bt);let le=rf(Xt);if(le.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&$>=0&&$<=T.height-q&&B.readPixels(O,$,X,q,pt.convert(de),pt.convert(Nt),St)}finally{_t.bindFramebuffer(B.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,O,$,X,q,St,Pt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ct=Ct[Pt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(O>=0&&O<=T.width-X&&$>=0&&$<=T.height-q){let kt=_t.getBoundFramebuffer(B.READ_FRAMEBUFFER);_t.bindFramebuffer(B.READ_FRAMEBUFFER,Ct);let Xt=T.textures[bt],de=Xt.format,Nt=Xt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+bt);let le=rf(Xt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ze),B.bufferData(B.PIXEL_PACK_BUFFER,St.byteLength,B.STREAM_READ),B.readPixels(O,$,X,q,pt.convert(de),pt.convert(Nt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(B.READ_FRAMEBUFFER,kt);let Ie=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Op(B,Ie,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,St),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ze),B.deleteSync(Ie),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,$=0){let X=Math.pow(2,-$),q=Math.floor(T.image.width*X),St=Math.floor(T.image.height*X),Pt=O!==null?O.x:0,bt=O!==null?O.y:0;Yt.setTexture2D(T,0),_t.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Pt,bt,q,St),_t.unbindTexture()},this.copyTextureToTexture=function(T,O,$=null,X=null,q=0,St=0){let Pt,bt,Ct,kt,Xt,de,Nt,le,ze,Ie=T.isCompressedTexture?T.mipmaps[St]:T.image;if($!==null)Pt=$.max.x-$.min.x,bt=$.max.y-$.min.y,Ct=$.isBox3?$.max.z-$.min.z:1,kt=$.min.x,Xt=$.min.y,de=$.isBox3?$.min.z:0;else{let _e=Math.pow(2,-q);Pt=Math.floor(T.width*_e),bt=Math.floor(T.height*_e),T.isDataArrayTexture?Ct=Ie.depth:T.isData3DTexture?Ct=Math.floor(Ie.depth*_e):Ct=1,kt=0,Xt=0,de=0}X!==null?(Nt=X.x,le=X.y,ze=X.z):(Nt=0,le=0,ze=0);let Re=pt.convert(O.format),hn=pt.convert(O.type),Lt;O.isData3DTexture?(Yt.setTexture3D(O,0),Lt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Yt.setTexture2DArray(O,0),Lt=B.TEXTURE_2D_ARRAY):(Yt.setTexture2D(O,0),Lt=B.TEXTURE_2D),_t.activeTexture(B.TEXTURE0),_t.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),_t.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),_t.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let gn=_t.getParameter(B.UNPACK_ROW_LENGTH),ve=_t.getParameter(B.UNPACK_IMAGE_HEIGHT),Ts=_t.getParameter(B.UNPACK_SKIP_PIXELS),un=_t.getParameter(B.UNPACK_SKIP_ROWS),No=_t.getParameter(B.UNPACK_SKIP_IMAGES);_t.pixelStorei(B.UNPACK_ROW_LENGTH,Ie.width),_t.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ie.height),_t.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),_t.pixelStorei(B.UNPACK_SKIP_ROWS,Xt),_t.pixelStorei(B.UNPACK_SKIP_IMAGES,de);let Zi=T.isDataArrayTexture||T.isData3DTexture,ws=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let _e=Vt.get(T),en=Vt.get(O),Kn=Vt.get(_e.__renderTarget),Le=Vt.get(en.__renderTarget);_t.bindFramebuffer(B.READ_FRAMEBUFFER,Kn.__webglFramebuffer),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ze=0;Ze<Ct;Ze++)Zi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(T).__webglTexture,q,de+Ze),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(O).__webglTexture,St,ze+Ze)),B.blitFramebuffer(kt,Xt,kt+Pt,Xt+bt,Nt,le,Nt+Pt,le+bt,B.DEPTH_BUFFER_BIT,B.NEAREST);_t.bindFramebuffer(B.READ_FRAMEBUFFER,null),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Vt.has(T)){let _e=Vt.get(T),en=Vt.get(O);_t.bindFramebuffer(B.READ_FRAMEBUFFER,z),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let Kn=0;Kn<Ct;Kn++)Zi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_e.__webglTexture,q,de+Kn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,q),ws?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,en.__webglTexture,St,ze+Kn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,en.__webglTexture,St),q!==0?B.blitFramebuffer(kt,Xt,kt+Pt,Xt+bt,Nt,le,Nt+Pt,le+bt,B.COLOR_BUFFER_BIT,B.NEAREST):ws?B.copyTexSubImage3D(Lt,St,Nt,le,ze+Kn,kt,Xt,Pt,bt):B.copyTexSubImage2D(Lt,St,Nt,le,kt,Xt,Pt,bt);_t.bindFramebuffer(B.READ_FRAMEBUFFER,null),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ws?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Lt,St,Nt,le,ze,Pt,bt,Ct,Re,hn,Ie.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,St,Nt,le,ze,Ie.width,Ie.height,Ct,Re,Ie.data):B.texSubImage3D(Lt,St,Nt,le,ze,Pt,bt,Ct,Re,hn,Ie):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,St,Nt,le,Pt,bt,Re,hn,Ie.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,St,Nt,le,Ie.width,Ie.height,Re,Ie.data):B.texSubImage2D(B.TEXTURE_2D,St,Nt,le,Pt,bt,Re,hn,Ie);_t.pixelStorei(B.UNPACK_ROW_LENGTH,gn),_t.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),_t.pixelStorei(B.UNPACK_SKIP_PIXELS,Ts),_t.pixelStorei(B.UNPACK_SKIP_ROWS,un),_t.pixelStorei(B.UNPACK_SKIP_IMAGES,No),St===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Lt),_t.unbindTexture()},this.initRenderTarget=function(T){Vt.get(T).__webglFramebuffer===void 0&&Yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Yt.setTextureCube(T,0):T.isData3DTexture?Yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Yt.setTexture2DArray(T,0):Yt.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){Y=0,H=0,K=null,_t.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function ai(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=R0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=R0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function R0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Sn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new on(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var q1=new Float64Array(1),qE=new Int32Array(q1.buffer);var ut={outline:3810323,skin:14063978,skinDark:11563338,hair:3351580,hairLight:4863787,bark:12156991,barkDark:9395498,barkLight:13869148,leaf:6265402,leafDark:4158e3,leafLight:10274387,bamboo:13673818,bambooDark:10648120,bambooLight:15321990,rope:11108683,stone:10197648,stoneDark:7697774,stoneLight:12434350,soil:10119746,soilDark:8016434,sand:14269830,grass:8827466,grassDark:6262840,white:16775920,cream:16180930,black:2760988,red:14241852,orange:15501876,yellow:16107068,green:5941064,blue:4163781,sky:9425126,purple:9069237,pink:15769768,metal:11844802,metalDark:8358546},Ys=new Ds(new Uint8Array([150,205,255,255]),4,1,Xr);Ys.minFilter=Ys.magFilter=Ne;Ys.needsUpdate=!0;var hd=Ys,ud=new Mi({vertexColors:!0,gradientMap:Ys}),Un=new Mi({vertexColors:!0,gradientMap:Ys,side:Ve}),Zr=(i,t={})=>new Mi({color:i,gradientMap:Ys,...t}),P0=!1,od=new Map;function xo(i=.02,t=ut.outline,e=!1){let n=i+"_"+t+e;if(!od.has(n)){let s=new nn({color:t,side:Ke,vertexColors:e});s.onBeforeCompile=r=>{r.uniforms.uW={value:i},r.vertexShader=`uniform float uW;
attribute vec3 hullN;
`+r.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + hullN * uW;")},s.customProgramCacheKey=()=>"hull",od.set(n,s)}return od.get(n)}function L0(i){let t=i.attributes.position,e=i.attributes.normal,n=new Map,s=a=>`${Math.round(t.getX(a)*500)},${Math.round(t.getY(a)*500)},${Math.round(t.getZ(a)*500)}`;for(let a=0;a<t.count;a++){let o=s(a),l=n.get(o)||[0,0,0];l[0]+=e.getX(a),l[1]+=e.getY(a),l[2]+=e.getZ(a),n.set(o,l)}let r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let o=n.get(s(a)),l=Math.hypot(...o)||1;r[a*3]=o[0]/l,r[a*3+1]=o[1]/l,r[a*3+2]=o[2]/l}i.setAttribute("hullN",new on(r,3))}var ld=new Kt,Y1=new He,$1=new vn,Z1=new I,C0=new I,cd=new Dt,I0=new Dt,Qt=class{constructor(){this.parts=[]}add(t,e=16777215,{p:n=[0,0,0],r:s=[0,0,0],s:r=1,top:a=null,m:o=null,flat:l=!1}={}){let c=t.index?t.toNonIndexed():t.clone();for(let d of Object.keys(c.attributes))d!=="position"&&d!=="normal"&&c.deleteAttribute(d);C0.set(...typeof r=="number"?[r,r,r]:r),ld.compose(Z1.set(...n),Y1.setFromEuler($1.set(...s)),C0),o&&ld.premultiply(o),c.applyMatrix4(ld),l&&c.computeVertexNormals();let h=c.attributes.position.count,u=new Float32Array(h*3);cd.set(e),a!=null&&(I0.set(a),c.computeBoundingBox());for(let d=0;d<h;d++){let f=cd;if(a!=null){let{min:p,max:_}=c.boundingBox;f=cd.clone().lerp(I0,(c.attributes.position.getY(d)-p.y)/(_.y-p.y||1))}u[d*3]=f.r,u[d*3+1]=f.g,u[d*3+2]=f.b}return c.setAttribute("color",new on(u,3)),this.parts.push(c),this}geometry(){let t=ai(this.parts);return this.parts.forEach(e=>e.dispose()),t}build({outline:t=.02,shadow:e=!0,material:n=ud,outlineColor:s}={}){let r=this.geometry(),a=new pe(r,n);if(a.castShadow=e,a.receiveShadow=e,t&&(a.userData.hull=t,L0(r),P0||s)){let o=new pe(r,xo(t,s));o.raycast=()=>{},a.add(o)}return a}},J1=9071966;function _o(i,t=1){let e=[];P0||i.traverse(n=>{n.isMesh&&n.userData.hull&&!n.userData.edge&&e.push(n)});for(let n of e){n.userData.edge=!0,n.geometry.attributes.hullN||L0(n.geometry);let s=new pe(n.geometry,xo(+(n.userData.hull*t).toFixed(4),J1,!0));s.raycast=()=>{},n.add(s)}return i}var F={box:(i,t,e)=>new _i(i,t,e),rbox:(i,t,e,n=.08)=>{let s=new Os,r=-i/2+n,a=-t/2+n,o=i-2*n,l=t-2*n;s.moveTo(r,a),s.lineTo(r+o,a),s.lineTo(r+o,a+l),s.lineTo(r,a+l),s.closePath();let c=new kr(s,{depth:Math.max(.001,e-2*n),bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:3});return c.translate(0,0,-(e-2*n)/2),c},ball:(i=1,t=16)=>new Be(i,t,Math.max(4,t*.7|0)),rock:(i=1,t=1,e=1)=>{let n=new ks(i,e),s=n.attributes.position;for(let r=0;r<s.count;r++){let a=.82+.3*K1(s.getX(r)+t,s.getY(r),s.getZ(r));s.setXYZ(r,s.getX(r)*a,s.getY(r)*a,s.getZ(r)*a)}return n.computeVertexNormals(),n},cyl:(i,t,e,n=16)=>new yi(i,t,e,n),cone:(i,t,e=16)=>new za(i,t,e),torus:(i,t,e=24,n=Math.PI*2)=>new Qa(i,t,8,e,n),capsule:(i,t,e=12)=>new Fs(i,t,6,e),lathe:(i,t=20)=>new zr(i.map(e=>new at(e[0],e[1])),t),tube:(i,t=.05,e=24,n=!1,s=8)=>new zs(new Wn(i.map(r=>new I(...r)),n),e,t,s,n),slab:(i,t=.1,e=0)=>{let n=new kr(new Os(i.map(s=>new at(s[0],s[1]))),{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return n.translate(0,0,-t/2),n}};function Ge(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function K1(i,t,e){let n=Math.sin(Math.round(i*97)*12.9898+Math.round(t*97)*78.233+Math.round(e*97)*37.719)*43758.5453;return n-Math.floor(n)}function ps(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=(c,h)=>{let u=Math.sin(c*127.1+h*311.7)*43758.5453;return u-Math.floor(u)};return(l(e,n)*(1-a)+l(e+1,n)*a)*(1-o)+(l(e,n+1)*(1-a)+l(e+1,n+1)*a)*o}var An=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ln=(i,t,e)=>i+(t-i)*e,mn=(i,t,e)=>{let n=An((e-i)/(t-i));return n*n*(3-2*n)};function Vi(i,t,e,{repeat:n=null,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new Us(r);return s&&(a.colorSpace=rn),a.anisotropy=4,n&&(a.wrapS=a.wrapT=Tr,a.repeat.set(...n)),a}var qc={value:0},Ee={market:[19,2],house:[11.5,-15.5],forest:[-7.5,-18],river:[-20,-1],street:[-1,11.6]},Yc=17.6,$c=(i,t)=>Math.hypot(i/1.12,(t+1)/(t>-1?1:1.05)),vo=(i,t,[e,n],[s,r])=>{let a=s-e,o=r-n,l=Math.min(1,Math.max(0,((i-e)*a+(t-n)*o)/(a*a+o*o)));return Math.hypot(i-e-a*l,t-n-o*l)},yo=[[-27,-88],[-24,-45],[-22.5,-24],[-19,-14],[-15,-8.2],[-20,-5.4],[-27,-5.2],[-34,0],[-40,10],[-60,26],[-92,34]],$s=(i,t)=>{let e=99;for(let n=1;n<yo.length;n++)e=Math.min(e,vo(i,t,yo[n-1],yo[n]));return e},D0=-.12;function oi(i,t){let e=$c(i,t),n=mn(24,4,t),s=$s(i,t),r=.16*ps(i*.3,t*.3)*mn(6,12,e)+mn(27,62,e)*17*(.6+.8*ps(i*.09+3,t*.09))*n*mn(2,15,s);return r-(r+.55)*mn(2.5,1.5,s)}var dd=(i,t)=>![...Object.values(Ee),[0,0]].some(([e,n])=>Math.abs(i-e)<8.6&&t>n-4.8&&t<n+21);var Ye=(i,t,e,n,s={})=>({x:i,y:t,z:e,s:n,turn:0,...s}),N0={elephant:Ye(-.35,0,-1.5,3.1),tiger:Ye(2.55,.4,.5,1.85),deer:Ye(-2.05,0,1.35,1.95,{turn:-1.35}),monkey:Ye(-3.05,1.55,-1.75,1.35,{turn:.25}),bird:Ye(2.65,2.62,-1.9,1.05,{turn:-.15}),"bean-sprouts":Ye(-1.95,1.02,-1.35,1.45),"luffa-gourd":Ye(0,1.02,-1.35,1.5),carrot:Ye(1.95,1.02,-1.35,1.45),cabbage:Ye(-1.15,.36,1.25,1.25),cauliflower:Ye(1.15,.36,1.25,1.3),father:Ye(-3.15,0,-.9,3),mother:Ye(-.55,0,-1.1,2.85),aunt:Ye(2.75,0,-.9,2.8,{turn:-.12}),"younger-sibling":Ye(-1.7,0,1,1.65),"older-sibling":Ye(1.1,0,.8,2.15),artist:Ye(-3.1,0,.75,2.35,{turn:.1}),"bread-seller":Ye(-1.6,0,-1.7,2.5),cook:Ye(1.1,0,-1.6,2.6),florist:Ye(3.3,0,-1.55,2.5,{turn:-.1}),fisherman:Ye(-.4,.24,1.3,2.2)},Mo={x:0,z:.1,s:2.55},fd={hair:[-.14,1.5,.2],head:[.13,1.4,.27],eyes:[-.1,1.215,.33],ear:[.345,1.18,.02],hand:[.5,.63,.02],leg:[-.09,.14,.08]};function U0(){let i=new ce,t=new Qt,e="forest",n=(u,d,f,p,_,m={})=>{let x=Ee[e][0]+f,y=Ee[e][1]+_;t.add(u,d,{...m,p:[x,Math.max(0,oi(x,y))+p,y]})},s=(u,d,f,p)=>{n(F.cyl(1,1,.05,34),11114602,u,.03,d,{s:[f,1,p]}),n(F.cyl(1,1,.05,34),6276303,u,.05,d,{s:[f*.88,1,p*.84]}),n(F.cyl(1,1,.05,30),9428448,u-f*.1,.056,d-p*.1,{s:[f*.56,1,p*.48]})},r=(u,d,f,p,_)=>{n(F.rbox(f,.13,p,.04),12156991,u,_-.065,d,{top:14460773});for(let m of[-1,1])for(let x of[-1,1])n(F.cyl(.065,.075,_-.1,7),ut.bambooDark,u+m*(f/2-.2),(_-.1)/2,d+x*(p/2-.15));n(F.cyl(.045,.045,f-.4,6),ut.bamboo,u,_*.35,d+p/2-.15,{r:[0,0,Math.PI/2]})},a=(u,d,f,p,_,m,x,y)=>{for(let S=0;S<y;S++){let M=u-p/2+(S+.5)*p/y,A=S%2?x:m;n(F.box(p/y,.07,_),A,M,d,f,{r:[.32,0,0]}),n(F.cyl(p/y/2,p/y/2,.07,16),A,M,d-_/2*.315-.05,f+_/2*.95,{r:[Math.PI/2,0,0]})}},o=(u,d,f=1,p=0)=>{for(let _=0;_<6;_++){let m=_/6*6.283;n(F.ball(.2*f,8),[ut.leaf,ut.leafLight,ut.leafDark][_%3],u+Math.cos(m)*.17*f,p+.13*f,d+Math.sin(m)*.17*f,{s:[1,.35,.6],r:[0,-m,.6]})}},l=(u,d,f,p)=>{n(F.cyl(p*.8,p,f,10),8808522,u,f/2,d,{top:11242082});for(let _=0;_<5;_++)n(F.cone(p*.6,.7,5),8019006,u+Math.cos(_*1.257)*p*.9,.26,d+Math.sin(_*1.257)*p*.9)},c=u=>{for(let[d,f,p]of u)for(let _=0;_<5;_++)n(F.ball(.28,9),_%2?ut.leaf:ut.leafDark,d+(_-2)*.17,f+_%2*.13,p,{s:[1,.5,.75],r:[0,0,(_-2)*.3]})};l(-4.5,-2.4,6.5,.42),n(F.tube([[0,0,0],[.7,.32,.2],[1.6,.36,.45],[2.35,.55,.45]],.15,16),8808522,-4.4,1.15,-2.3),c([[-2,1.85,-1.95]]),l(4.4,-2.5,6.5,.36),n(F.tube([[0,0,0],[-.8,.28,.2],[-1.7,.2,.4],[-2.5,.42,.45]],.11,16),8808522,4.3,2.35,-2.35),c([[1.75,2.9,-1.95],[3.75,2.85,-2.1]]),n(F.rock(1,3,2),ut.stoneDark,2.6,.02,.5,{s:[1.35,.44,.95],top:ut.stoneLight}),n(F.rock(1,7,1),ut.stoneDark,4.15,.1,1,{s:[.45,.35,.4],top:ut.stoneLight,flat:!0}),s(-4.5,2,1.75,.95);for(let[u,d]of[[-5,2.3],[-4,1.75]]){n(F.cyl(.24,.24,.04,14),ut.leafLight,u,.1,d);for(let f=0;f<6;f++)n(F.ball(.09,8),15895984,u+Math.cos(f*1.047)*.08,.18,d+Math.sin(f*1.047)*.08,{s:[.55,1.3,.55]})}for(let[u,d,f]of[[4.6,-.6,1],[4.95,-.35,.7]])n(F.cyl(.06*f,.09*f,.32*f,8),16180930,u,.16*f,d),n(new Be(.25*f,14,8,0,6.3,0,1.6),14241852,u,.28*f,d,{top:15764058});for(let u=0;u<6;u++)n(F.tube([[0,0,0],[.1,-.13,.04],[.07,-.3,.06]],.05,8),16765502,-2.32+u%3*.1,1.62-(u>2?.14:0),-1.75+u%2*.08,{r:[0,u*1.05,0]});n(F.cyl(.03,.03,.3,6),7047738,-2.2,1.66,-1.8),n(F.torus(.27,.09,18),10119732,3.35,2.76,-1.95,{r:[Math.PI/2,0,0]}),n(F.torus(.24,.07,18),13212246,3.35,2.87,-1.95,{r:[Math.PI/2,0,0]});for(let u of[-.1,.1])n(F.ball(.11,10),15267060,3.35+u,2.9,-1.9,{s:[.85,1.15,.85]});for(let u=0;u<5;u++)n(F.ball(.42,9),u%2?ut.leafLight:ut.leaf,.55+(u-2)*.13,.08+u%3*.05,.25+u%2*.12,{s:[1,.16,.34],r:[0,(u-2)*.5,.08]});e="river";for(let[u,d,f]of[[-3.6,-2.7,.6],[-2.4,-3,.5],[3.4,-2.8,.7],[4.6,-2.2,.5],[-5.2,-1.9,.7]])n(F.rock(1,u*3,2),ut.stoneDark,u,.05,d,{s:[f*1.2,f*.55,f*.9],top:ut.stoneLight});n(F.lathe([[.34,0],[.45,.62],[.4,.62],[.32,.1],[0,.1]],18),4163781,2.5,0,.7,{top:7320804}),n(F.cyl(.4,.4,.03,18),12578546,2.5,.53,.7),n(F.torus(.42,.02,20,Math.PI),16117984,2.5,.6,.7,{r:[.9,0,0]});for(let u of[-1,1])n(F.cyl(.055,.065,1.35,7),ut.bambooDark,-2.75+u*.6,.66,-.5);n(F.cyl(.045,.045,1.6,7),ut.bamboo,-2.75,1.3,-.5,{r:[0,0,Math.PI/2]}),n(F.rbox(.72,.8,.06,.025),15765416,-2.75,.93,-.43);for(let u of[.62,.72])n(F.box(.73,.05,.08),16775920,-2.75,u,-.42);e="market",r(0,-1.4,6,1.35,.98);for(let u of[-1,1])n(F.cyl(.075,.085,3.5,8),ut.bambooDark,u*3.05,1.75,-2.2),n(F.cyl(.075,.085,3,8),ut.bambooDark,u*3.05,1.5,-.65);a(0,3.42,-1.45,6.7,2,14964554,16774108,11);for(let u of[0,1.95])n(F.rbox(1.62,.05,1,.02),u?5216858:15775292,u,1,-1.35);for(let u of[-1.15,1.15]){for(let[d,f,p,_]of[[0,-.52,1.5,.08],[0,.52,1.5,.08],[-.74,0,.08,1],[.74,0,.08,1]])for(let m of[.13,.35])n(F.rbox(p,.17,_,.025),m>.3?12684101:13869148,u+d,m,1.25+f);n(F.box(1.42,.1,.98),9395498,u,.26,1.25)}n(F.rbox(2.5,.2,2.3,.06),8016432,4.75,.08,.5,{top:10119744});for(let u of[-.8,0,.8]){n(F.rbox(.5,.12,2.1,.05),9068088,4.75+u,.2,.5,{top:11040840});for(let d of[-.7,0,.7])o(4.75+u,.5+d,.95,.24)}n(F.cyl(.24,.28,.42,14),4163781,3.1,.21,.75,{top:7320804}),n(F.tube([[0,0,0],[.22,.12,0],[.4,.34,0]],.04,8),4163781,3.3,.16,.75),n(F.cyl(.1,.05,.08,10),7320804,3.72,.53,.75,{r:[0,0,-.8]}),n(F.torus(.17,.03,14),2845340,2.9,.34,.75),e="house";for(let[u,d,f]of[[-2.5,-3.7,13194556],[2.5,-3.7,4163781],[3.35,-3.7,14723132]]){n(F.cyl(.32,.26,.5,16),f,u,.25,d),o(u,d,1.8,.42);for(let p=0;p<4;p++)n(F.ball(.08,8),[16767050,15895984][p%2],u+Math.cos(p*1.6)*.25,.95+p%2*.1,d+Math.sin(p*1.6)*.2)}n(F.box(6.6,.05,2.3),14923872,0,.03,.15);for(let u=0;u<9;u++)n(F.box(.16,.06,2.32),u%2?13199690:5216906,-2.96+u*.74,.035,.15);for(let u=0;u<3;u++)for(let d=0;d<4-u;d++){let f=-4.95+u*.19+d*.38,p=.19+u*.33;n(F.cyl(.18,.18,1.1,10),8806458,f,p,-1.9,{r:[Math.PI/2,0,0]}),n(F.cyl(.14,.14,.03,10),15254666,f,p,-1.34,{r:[Math.PI/2,0,0]})}n(F.ball(.19,14),14460764,-.75,.24,1);for(let u of[0,1.05,2.1])n(F.torus(.19,.022,20),10119732,-.75,.24,1,{r:[.4,u,0]});e="street";let h=(u,d,f,p,_)=>{for(let m of[-1,1])n(F.cyl(.07,.08,3.2,8),ut.bambooDark,u+m*d/2,1.6,-3.25);n(F.rbox(d,1.5,.1,.04),13869148,u,.78,-3.4);for(let m=0;m<4;m++)n(F.box(d-.1,.03,.02),10119732,u,.25+m*.35,-3.33);a(u,3.2,-2.9,d+.35,1.2,f,p,_)};h(-1.6,1.95,15771196,16774108,5),h(.95,1.95,14964554,16774108,5),h(3.5,1.95,5941064,16774108,5),n(F.rbox(1.4,.07,.4,.02),12156991,-1.6,1.55,-3.2);for(let u of[-2,-1.6,-1.2])n(F.ball(.16,12),14256698,u,1.7,-3.15,{s:[1.1,.8,.9],top:16171642});n(F.rbox(1.4,.07,.4,.02),12156991,.95,1.55,-3.2),n(F.lathe([[.16,0],[.24,.1],[.24,.3],[.2,.32],[0,.36]],16),5923950,.5,1.58,-3.15,{top:10134702}),n(F.lathe([[.1,0],[.16,.08],[.1,.3],[.12,.34]],14),11032634,1.45,1.58,-3.15);for(let[u,d,f]of[[2.65,-2.5,15749754],[4,-2.5,16765502],[4.4,-1.6,11893456]]){n(F.cyl(.24,.18,.45,14),8368324,u,.23,d);for(let p=0;p<7;p++){let _=p*.9,m=p?.2:0,x=u+Math.cos(_)*m,y=.85+p%3*.1;n(F.cyl(.015,.015,.5,5),ut.leaf,x,y-.25,d+Math.sin(_)*m),n(F.ball(.1,9),f,x,y,d+Math.sin(_)*m,{s:[1,.75,1]}),n(F.ball(.045,7),16774064,x,y+.04,d+Math.sin(_)*m+.07)}}n(F.rbox(.78,.62,.62,.05),12083274,2,.31,-2.1,{top:14256746}),n(F.box(.36,.26,.04),3810323,2,.26,-1.79);for(let[u,d]of[[-.09,.2],[0,.28],[.09,.18]])n(F.cone(.07,d,7),u?15764010:16765502,2+u,.14+d/2,-1.75);n(F.lathe([[.2,0],[.31,.08],[.31,.36],[.35,.38],[.29,.38],[.29,.3],[0,.3]],18),5923950,2,.62,-2.1,{top:10134702}),n(F.cyl(.285,.285,.02,18),15242810,2,.93,-2.1),s(.5,2.6,3.3,.95);for(let[u,d]of[[2.4,2.45],[2.9,2.8],[-1.9,2.8]])n(F.cyl(.2,.2,.04,12),ut.leafLight,u,.1,d);for(let u=0;u<5;u++)n(F.cyl(.022,.028,.9,5),ut.leafDark,3.25+u*.1,.45,2.15,{r:[0,0,(2-u)*.1]});for(let u of[-.95,.35])for(let d of[1,2.35])n(F.cyl(.07,.07,.4,7),ut.bambooDark,u,.12,d);for(let u=0;u<6;u++)n(F.rbox(1.5,.08,.24,.02),u%2?12156991:13605461,-.3,.2,.95+u*.27);return n(F.lathe([[.17,0],[.23,.34],[.2,.34],[.16,.06],[0,.06]],16),4163781,.2,.24,1.35,{top:7320804}),n(F.cyl(.2,.2,.02,16),12578546,.2,.52,1.35),n(F.ball(.1,9),15764026,.2,.58,1.35,{s:[.5,1,.8],r:[0,0,.3]}),i.add(t.build({outline:.016,material:Un})),i}function F0(i,t=.05,e=!0){return i.onBeforeCompile=n=>{n.uniforms.uT=qc,n.vertexShader=`uniform float uT;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      { ${e?"vec3 ip=instanceMatrix[3].xyz;":"vec3 ip=modelMatrix[3].xyz;"} float k=max(0.,position.y)*${t.toFixed(3)};
        transformed.x+=k*sin(uT*1.5+ip.x*.7+ip.z+position.x*1.3); transformed.z+=k*.6*sin(uT*1.1+ip.z*.9+position.z*1.7); }`),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},i.customProgramCacheKey=()=>"windy"+t+e,i}function Zs(i,t,e,n,s,{seg:r=5,notch:a=0,yaw:o=0,pitch:l=.6,y:c=0,twist:h=0}={}){let u=[],d=[],f=[],p=new Dt(n),_=new Dt(s),m=new Dt;for(let S=0;S<=r;S++){let M=S/r,A=l-e*M*M,E=i*M,g=E*Math.cos(A*.85),v=c+E*Math.sin(A)*.9,R=t*Math.pow(Math.sin(Math.PI*Math.min(1,.12+M*.88)),.75)*(S===r?.05:1);a&&S%2&&(R*=1-a),m.copy(p).lerp(_,M*.9);for(let w of[-1,0,1]){u.push(g,v-Math.abs(w)*R*.25,w*R);let L=w?1:1.18;d.push(Math.min(1,m.r*L),Math.min(1,m.g*L),Math.min(1,m.b*L))}if(S){let w=(S-1)*3;f.push(w,w+3,w+1,w+1,w+3,w+4,w+1,w+4,w+2,w+2,w+4,w+5)}}let x=new be;x.setAttribute("position",new Bt(u,3)),x.setAttribute("color",new Bt(d,3)),x.setIndex(f),h&&x.rotateX(h),x.rotateY(o),x.computeVertexNormals();let y=x.attributes.normal;for(let S=0;S<y.count;S++){let M=y.getY(S)<0?-1:1;y.setXYZ(S,y.getX(S)*M*.6,Math.abs(y.getY(S))+.5,y.getZ(S)*M*.6+.2)}return x=x.toNonIndexed(),x}var Jr=i=>i.geometry(),So={fern(){let i=Ge(2),t=[];for(let e=0;e<11;e++)t.push(Zs(1+i()*.35,.17,1.5+i()*.5,4028972,9224266,{seg:9,notch:.55,yaw:e*.571+i()*.3,pitch:1+i()*.25}));return ai(t)},grass(){let i=Ge(3),t=[];for(let e=0;e<8;e++)t.push(Zs(.4+i()*.3,.035,.7,5212720,11063130,{seg:3,yaw:i()*6.28,pitch:1.2+i()*.25}));return ai(t)},broad(){let i=Ge(5),t=[];for(let e=0;e<9;e++)t.push(Zs(.75+i()*.3,.26,1.2,3107636,7319108,{seg:5,yaw:e*.72,pitch:.85+i()*.4}));return ai(t)},crop(){let i=Ge(15),t=[];for(let e=0;e<6;e++)t.push(Zs(.7+i()*.3,.26,1.2,4160820,8830796,{seg:2,yaw:e*1.05,pitch:.95+i()*.3}));return ai(t)},banana(){let i=Ge(6),t=[],e=new Qt;e.add(F.cyl(.11,.18,1.7,9),9083466,{p:[0,.85,0],top:10138962}),e.add(F.cyl(.185,.2,.5,9),8018484,{p:[0,.25,0]}),t.push(Jr(e));for(let n=0;n<9;n++)t.push(Zs(1.5+i()*.5,.3,1.5+i()*.6,4887093,10473554,{seg:8,notch:.12,yaw:n*.7+i()*.3,pitch:.95+i()*.5,y:1.62}));return t.forEach(n=>{delete n.attributes.uv}),ai(t)},palm(){let i=Ge(7),t=[],e=new Qt;for(let n=0;n<9;n++)e.add(F.cyl(.115-n*.004,.14-n*.004,.5,8),n%2?9729098:11044698,{p:[Math.sin(n*.16)*.35,.25+n*.47,0]});t.push(Jr(e));for(let n=0;n<13;n++){let s=Zs(1.9+i()*.4,.27,2+i()*.6,4162610,9619276,{seg:11,notch:.6,yaw:n*.483,pitch:.9+i()*.45,y:0});s.translate(.35,4.3,0),t.push(s)}return ai(t)},bamboo(){let i=Ge(8),t=[],e=new Qt;for(let n=0;n<7;n++){let s=i()*6.28,r=.1+i()*.42,a=Math.cos(s)*r,o=Math.sin(s)*r,l=[a*.16,o*.16],c=9+i()*3|0,h=[8824894,10139722,7903800][n%3];for(let u=0;u<c;u++){let d=u*.55;if(e.add(F.cyl(.062,.066,.53,6),h,{p:[a+l[0]*d,d+.27,o+l[1]*d]}),e.add(F.cyl(.076,.076,.045,5),12832638,{p:[a+l[0]*d,d+.54,o+l[1]*d]}),u>4)for(let f=0;f<3;f++){let p=Zs(.7+i()*.35,.065,1.2,5936687,11129176,{seg:3,yaw:i()*6.28,pitch:.5+i()*.4});p.translate(a+l[0]*d,d+.5,o+l[1]*d),t.push(p)}}}return t.push(Jr(e)),ai(t)}};function Zc(i,t,e){let n=Ge(i),s=[],r=[],a=[],o=[],l=new Dt(3107381),c=new Dt(10932308),h=new Dt,u=new He,d=new I,f=new I,p=new I(0,0,1),_=9,m=-9;t.forEach(y=>{_=Math.min(_,y[1]-y[3]),m=Math.max(m,y[1]+y[3])}),t.forEach(([y,S,M,A])=>{for(let E=0;E<e;E++){let g=1-2*(E+.5)/e,v=Math.sqrt(1-g*g),R=E*2.39996+i;f.set(Math.cos(R)*v,g,Math.sin(R)*v),u.setFromUnitVectors(p,d.copy(f).add(new I(n()-.5,n()-.5,n()-.5).multiplyScalar(.9)).normalize());let w=A*(.62+n()*.25),L=n()*6.28,k=Math.cos(L)*w,N=Math.sin(L)*w,z=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[U,Y]of z){d.set(U*k-Y*N,U*N+Y*k,0).applyQuaternion(u).addScaledVector(f,A*.72);let H=S+d.y;s.push(y+d.x,H,M+d.z),r.push(f.x,f.y*.9+.35,f.z),a.push((U+1)/2,(Y+1)/2),h.copy(l).lerp(c,Math.pow(An((H-_)/(m-_)),1.2)),o.push(h.r,h.g,h.b)}}});let x=new be;return x.setAttribute("position",new Bt(s,3)),x.setAttribute("normal",new Bt(r,3)),x.setAttribute("uv",new Bt(a,2)),x.setAttribute("color",new Bt(o,3)),x}var O0=()=>{let i=Ge(21);return Vi(128,128,t=>{t.clearRect(0,0,128,128);for(let e=0;e<46;e++){let n=i()*6.28,s=Math.sqrt(i())*46,r=190+i()*65|0;t.fillStyle=`rgb(${r},${r},${r})`,t.save(),t.translate(64+Math.cos(n)*s,64+Math.sin(n)*s),t.rotate(n+i()*1.4),t.beginPath(),t.moveTo(-14,0),t.quadraticCurveTo(0,-9,15,0),t.quadraticCurveTo(0,9,-14,0),t.fill(),t.restore()}})};function Gi(i,t,e,{shadow:n=!1,tint:s=.15}={}){let r=new Ns(i,t,e.length),a=new Je,o=new Dt,l=Ge(e.length+7);return e.forEach(([c,h,u=1,d=l()*6.28,f=null,p=1],_)=>{a.position.set(c,f??oi(c,h)-.04,h),a.rotation.set(0,d,0),a.scale.set(u,u*p,u),a.updateMatrix(),r.setMatrixAt(_,a.matrix);let m=1-s+l()*s*2;o.setRGB(m*(.96+l()*.1),m,m*(.9+l()*.12)),r.setColorAt(_,o)}),r.castShadow=n,r.receiveShadow=!1,r.frustumCulled=!1,r.raycast=()=>{},r}var pd;function Q1(){if(pd)return pd;let i=Ge(31),t=Vi(512,256,(s,r,a)=>{s.fillStyle="#b08d62",s.fillRect(0,0,r,a);let o=["#c9a573","#b99668","#d6bd92","#a98458","#cbb798","#bfa27a"];for(let l=0;l<4;l++)for(let c=-1;c<7;c++){let h=c*82+l%2*38,u=l*64;s.fillStyle=o[i()*6|0],s.fillRect(h,u,80,62);for(let d=0;d<9;d++)s.fillStyle=`rgba(70,42,20,${.16+i()*.16})`,s.fillRect(h,u+5+d*7,80,1.6),s.fillStyle="rgba(255,240,210,.18)",s.fillRect(h,u+7+d*7,80,1.6);s.strokeStyle="rgba(70,40,18,.55)",s.lineWidth=2,s.strokeRect(h,u,80,62)}}),e=Vi(256,256,(s,r,a)=>{s.fillStyle="#b99a62",s.fillRect(0,0,r,a);let o=["#d9bd84","#a88750","#cfae72","#8f7040","#e4cd98"];for(let l=0;l<1500;l++){s.strokeStyle=o[i()*5|0],s.globalAlpha=.7,s.lineWidth=1+i()*1.8;let c=i()*r,h=i()*a;s.beginPath(),s.moveTo(c,h),s.lineTo(c+(i()-.5)*7,h+24+i()*24),s.stroke()}s.globalAlpha=1;for(let l=0;l<4;l++){let c=s.createLinearGradient(0,l*64+44,0,l*64+64);c.addColorStop(0,"rgba(70,45,15,0)"),c.addColorStop(1,"rgba(70,45,15,.5)"),s.fillStyle=c,s.fillRect(0,l*64+44,r,20)}},{repeat:[1,1]}),n=Vi(256,128,(s,r,a)=>{for(let o=0;o<32;o++)s.fillStyle=o%2?"#a9b6b8":"#d5dedd",s.fillRect(o*8,0,8,a);for(let o=0;o<26;o++)s.fillStyle=`rgba(150,84,46,${.1+i()*.25})`,s.fillRect(i()*r,i()*a,10+i()*40,8+i()*40)},{repeat:[1,1]});return pd={wall:Zr(16777215,{map:t}),thatch:Zr(16777215,{map:e,side:Ve}),zinc:Zr(16777215,{map:n,side:Ve}),dark:Zr(3810842)}}function Js({w:i=3,d:t=2.4,h:e=1.5,stilt:n=1.1,roof:s="thatch",porch:r=!0,ladder:a=!0}={}){let o=Q1(),l=new ce,c=new Qt,h=Ge(i*31+t*7),u=r?1:0,d=(U,Y,H,K,G=.075,et=10123852)=>c.add(F.cyl(G,G*1.1,K-H,8),et,{p:[U,(H+K)/2,Y],top:12031583}),f=t/2+u;for(let U of[-i/2+.1,0,i/2-.1])for(let Y of[-t/2+.1,t/2,...r?[f-.06]:[]])d(U,Y,-.6,n);c.add(F.cyl(.05,.05,Math.hypot(i*.5,n),6),11044954,{p:[-i*.27,n*.5,f-.02],r:[0,0,Math.atan2(i*.5,n)]}),c.add(F.cyl(.05,.05,Math.hypot(i*.5,n),6),11044954,{p:[i/2-.1,n*.5,0],r:[Math.atan2(t*.7,n),0,0]});let p=Math.round((i+.3)/.16);for(let U=0;U<p;U++)c.add(F.cyl(.07,.07,t+u+.25,6),U%3?ut.bamboo:ut.bambooLight,{p:[-i/2-.1+U*.16,n+.03,u/2],r:[Math.PI/2,0,0]});for(let U of[-i/2,i/2])for(let Y of[-t/2,t/2])d(U,Y,n,n+e+.1,.07,9202752);if(r){for(let U of[-i/2,-i*.12,i/2])d(U,f-.05,n,U===-i*.12?n+.55:n+e*.9,.055,11767122);for(let U of[.3,.55]){c.add(F.cyl(.035,.035,i*.38,6),ut.bamboo,{p:[-i*.31,n+U,f-.05],r:[0,0,Math.PI/2]});for(let Y of[-1,1])c.add(F.cyl(.035,.035,u,6),ut.bamboo,{p:[Y*i/2,n+U,t/2+u/2],r:[Math.PI/2,0,0]})}for(let U=0;U<6;U++)c.add(F.cyl(.025,.025,.55,5),ut.bambooLight,{p:[-i/2+.12+U*i*.068,n+.28,f-.05]})}if(a){let U=i*.17,Y=n+.5,H=.5;for(let K of[-.24,.24])c.add(F.cyl(.045,.045,Y/Math.cos(H)+.1,6),11569744,{p:[U+K,n/2,f+.32],r:[-H,0,0]});for(let K=0;K<5;K++){let G=(K+.6)/5;c.add(F.cyl(.035,.035,.56,6),ut.bambooLight,{p:[U,n*G,f+.32+(.5-G)*n*Math.tan(H)],r:[0,0,Math.PI/2]})}}let _=c.build({outline:.014});l.add(_);let m=new _i(i,e,t),x=m.attributes.uv;for(let U=8;U<0;U++)x.setX(U,x.getX(U));let y=new pe(m,o.wall);y.position.y=n+e/2+.08,y.castShadow=y.receiveShadow=!0,l.add(y);let S=new Qt;S.add(F.box(.62,e*.8,.05),3482394,{p:[i*.17,n+e*.4+.1,t/2+.01]}),S.add(F.box(.6,.46,.05),3482394,{p:[-i*.28,n+e*.62,t/2+.01]}),S.add(F.box(.05,.46,.6),3482394,{p:[i/2+.01,n+e*.62,0]}),S.add(F.box(.05,.46,.6),3482394,{p:[-i/2-.01,n+e*.62,0]});for(let U of[-1,1])S.add(F.box(.07,e*.84,.09),9202752,{p:[i*.17+U*.34,n+e*.42+.1,t/2+.03]});S.add(F.box(.75,.07,.09),9202752,{p:[i*.17,n+e*.86,t/2+.03]}),S.add(F.box(.62,.45,.04),13215091,{p:[-i*.28,n+e*.82,t/2+.2],r:[-1,0,0]}),l.add(S.build({outline:0}));let M=i+.9,A=s==="zinc"?.5:1.25,E=-t/2-.45,g=u*.25,v=f+.4,R=n+e-.05,w=R+A+(s==="zinc"?.15:.1),L=[],k=s==="thatch"?5:1;for(let[U,Y]of[[v,1],[E,-1]])for(let H=0;H<k;H++){let K=s==="thatch"?22:1,G=H/k,et=(H+1.22)/k,dt=new vi(1,1,K,1),st=dt.attributes.position,Ht=dt.attributes.uv;for(let D=0;D<st.count;D++){let V=st.getY(D)<0,Z=V&&s==="thatch"?h()*.1:0,rt=V?Math.min(et+Z,1.12+Z):G,it=st.getX(D)*(M-.12*(1-rt));st.setXYZ(D,it,ln(w,R,rt)+(k-H)*.008+(V?.05:0),ln(g,U,rt)),Ht.setXY(D,it*.5+H*.3,V?0:.5)}if(Y<0){let D=dt.index;for(let V=0;V<D.count;V+=3){let Z=D.getX(V);D.setX(V,D.getX(V+1)),D.setX(V+1,Z)}}dt.computeVertexNormals(),L.push(dt)}let N=new pe(ai(L),s==="zinc"?o.zinc:o.thatch);N.castShadow=!0,l.add(N);let z=new Qt;if(s==="thatch"){z.add(F.cyl(.13,.13,M+.05,8),11570516,{p:[0,w+.04,g],r:[0,0,Math.PI/2]});for(let U=0;U<6;U++)for(let Y of[-1,1])z.add(F.cyl(.03,.03,.7,5),9400384,{p:[-M/2+.3+U*(M-.6)/5,w+.1,g+Y*.1],r:[Y*.8,0,0]})}else for(let U=0;U<3;U++)z.add(F.cyl(.05,.05,t+u+.8,6),10123852,{p:[-i*.4+U*i*.4,R+.08,u/2],r:[Math.PI/2,0,0]});for(let U of[-1,1])z.add(F.slab([[-t/2,0],[t/2+.05,0],[-g,(w-R)*.86]],.06),12096607,{p:[U*i/2,R+.1,0],r:[0,-Math.PI/2,0],s:[-1,1,1]});return l.add(z.build({outline:s==="thatch"?.012:0,material:Un})),l}function B0(i=.3,t=.34,e=!0){let n=new Qt,s=7;for(let r=0;r<s;r++){let a=r/(s-1),o=i*(.72+.28*Math.sin(a*1.9)),l=16;for(let c=0;c<l;c++){let h=(c+r%2*.5)/l*6.283;n.add(F.rbox(o*.43,t/s*1.05,.04,.012),(c+r)%2?13211472:14727279,{p:[Math.cos(h)*o,t*(a*.92+.05),Math.sin(h)*o],r:[0,-h+Math.PI/2,0]})}}return n.add(F.torus(i*.99,.035,24),11895875,{p:[0,t,0],r:[Math.PI/2,0,0]}),n.add(F.torus(i*.73,.03,20),11041340,{p:[0,.02,0],r:[Math.PI/2,0,0]}),n.add(F.cyl(i*.8,i*.72,.03,16),e?9069104:13673818,{p:[0,e?.05:t,0]}),n.build({outline:.012})}function k0(){let i=new ce,t=new Qt;for(let e of[-1,1])t.add(F.cyl(.04,.05,1.7,6),10123852,{p:[e*1.1,.8,.22],r:[-.27,0,0]}),t.add(F.cyl(.04,.05,1.7,6),10123852,{p:[e*1.1,.8,-.22],r:[.27,0,0]});return t.add(F.cyl(.03,.03,2.5,6),ut.bamboo,{p:[0,1.52,0],r:[0,0,Math.PI/2]}),i.add(t.build({outline:.01})),[[-.72,13199690],[-.25,15057514],[.24,7182986],[.74,11950682]].forEach(([e,n])=>{let s=new pe(new vi(.4,.62,3,3).translate(0,-.31,0),Zr(n,{side:Ve}));s.position.set(e,1.52,.02),s.castShadow=!0,i.add(s)}),i.userData.tick=e=>i.children.slice(1).forEach((n,s)=>{n.rotation.x=.12*Math.sin(e*1.6+s)}),i}function z0(){let i=new ce,t=Ge(17),e=Vi(256,128,n=>{n.clearRect(0,0,256,128);for(let s=0;s<26;s++){let r=40+t()*176,a=1-Math.abs(r-128)/128,o=12+a*30*t()+8,l=n.createRadialGradient(r,92-a*40*t(),0,r,92-a*40*t(),o);l.addColorStop(0,"rgba(255,255,255,.95)"),l.addColorStop(.7,"rgba(255,255,255,.75)"),l.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=l,n.beginPath(),n.arc(r,90-a*34*t(),o,0,7),n.fill()}});for(let n=0;n<9;n++){let s=new Na(new Ur({map:e,transparent:!0,depthWrite:!1,fog:!1,opacity:.92}));s.position.set(-70+n*17,27+t()*20,-88-t()*6);let r=20+t()*18;s.scale.set(r,r*.5,1),s.raycast=()=>{},i.add(s)}return i.userData.tick=(n,s)=>i.children.forEach(r=>{r.position.x+=s*.25,r.position.x>90&&(r.position.x=-90)}),i}var md=(i,t,e=1)=>Object.values(Ee).some(([n,s])=>Math.hypot((i-n)/7.6,(t-s)/4.7)<e)||Math.hypot(i,t)<5*e;function j1(){let e=[],n=[],s=[],r=[],a=g=>new Dt(g),o=new Dt,l=a(10275676),c=a(7646540),h=a(5214544),u=a(15520672),d=a(13213808),f=a(7319128),p=a(10802280),_=a(10127964),m=a(12035194),x=a(8362620),y=(g,v,R)=>{let w=g*2-1;return Math.sign(w)*Math.pow(Math.abs(w),1.35)*(w<0?v:R)};for(let g=0;g<=180;g++)for(let v=0;v<=200;v++){let R=y(v/200,90,90),w=y(g/180,88,62),L=(ps(R*.8,w*.8)-.5)*1.1;o.copy(l).lerp(c,ps(R*.35,w*.35)).lerp(h,mn(22,40,$c(R,w))*.75);let k=mn(5.4,4.2,Math.hypot(R,w)+L);for(let Y in Ee){let H=Ee[Y];k=Math.max(k,mn(1.5,.8,vo(R,w,[0,0],H)+L*.5));let K=Math.hypot((R-H[0])/7.4,(w-H[1])/4.5)+L*.08;Y==="forest"?o.lerp(f,mn(1.1,.8,K)*.7):k=Math.max(k,mn(1.05,.88,K))}o.lerp(u,k*.82);let N=$s(R,w)+L*.4;o.lerp(m,mn(3.3,2.5,N)),o.lerp(x,mn(2.2,1.6,N));let z=Math.abs(w-Yc-.9*Math.sin(R*.12)),U=mn(2.6,3.4,N);o.lerp(d,mn(2.5,1.9,z+L*.4)*.8*U),Math.abs(z-.9)<.2&&U>.9&&o.lerp(_,.25),w>22&&Math.abs(R)<30&&(o.lerp(p,.75),(Math.abs((R+100)%9-4.5)>4||Math.abs((w-22)%6-3)>2.6)&&o.lerp(_,.55)),e.push(R,oi(R,w),w),s.push(R*.16,w*.16),n.push(o.r,o.g,o.b)}for(let g=0;g<180;g++)for(let v=0;v<200;v++){let R=g*201+v,w=R+1,L=R+200+1,k=L+1;r.push(R,L,w,w,L,k)}let S=new be;S.setAttribute("position",new Bt(e,3)),S.setAttribute("color",new Bt(n,3)),S.setAttribute("uv",new Bt(s,2)),S.setIndex(r),S.computeVertexNormals();let M=Ge(4),A=Vi(256,256,g=>{g.fillStyle="#f4f4f4",g.fillRect(0,0,256,256);for(let v=0;v<520;v++){let R=208+M()*47|0;g.fillStyle=`rgba(${R},${R},${R-12},.55)`;let w=M()*256,L=M()*256;for(let k of[0,-256,256])for(let N of[0,-256,256])g.beginPath(),g.ellipse(w+k,L+N,4+v%9,2+v%4,v%7*.45,0,7),g.fill()}},{repeat:[1,1]}),E=new pe(S,new Mi({vertexColors:!0,map:A,gradientMap:hd}));return E.receiveShadow=!0,E}function tM(){let i=new ce,t=Ge(77),e=(g,v)=>F0(new Mi({vertexColors:!0,gradientMap:hd,side:Ve,...g}),v),n=e({},.05),s=e({},.012),r=e({map:O0(),alphaTest:.45},.012),a=[Zc(1,[[0,0,0,1.6],[1.4,-.5,.3,1.1],[-1.3,-.4,-.3,1.2],[.2,.2,1.2,1],[.1,.9,-.3,1]],22),Zc(2,[[0,0,0,1.4],[.9,.9,0,1],[-.9,.6,.4,1],[0,1.6,0,.8]],24)],o=Zc(3,[[0,.5,0,.8],[.7,.3,.2,.55],[-.6,.35,.2,.6]],18),l=new Qt;l.add(F.cyl(.14,.28,5,8),10125408,{p:[0,2.5,0],top:12625016});let c=[],[h,u]=Ee.forest;[[-7.4,-4.8],[-5.6,-6.2],[-2.8,-5.4],[.2,-6.4],[3,-5.5],[5.8,-6.1],[8.4,-4.6],[10,-7],[1.6,-8.5],[-3.8,-8.4]].forEach(([g,v],R)=>c.push([h+g,u+v,1+R%3*.14]));for(let g=0;g<2600&&c.length<240;g++){let v=-74+t()*148,R=-72+t()*88;$c(v,R)<21||!dd(v,R)||R>9&&Math.abs(v)<34||$s(v,R)<3.6||c.some(L=>Math.hypot(L[0]-v,L[1]-R)<2.5)||c.push([v,R,.9+t()*.6])}let d=g=>.85+g%5*.09;i.add(Gi(Jr(l),ud,c.map(([g,v,R],w)=>[g,v,R,w,null,d(w)]))),[0,1].forEach(g=>i.add(Gi(a[g],r,c.map((v,R)=>[v,R]).filter(v=>v[1]%2===g).map(([[v,R,w],L])=>[v,R,w*1.12,L*1.7,oi(v,R)+5*w*d(L),.9]),{tint:.18,shadow:!0})));let f=[];for(let g=0;g<1500&&f.length<170;g++){let v=-50+t()*100,R=-46+t()*62;md(v,R,1.32)||!dd(v,R)||Math.abs(R-Yc)<4||$s(v,R)<3||f.push([v,R,.8+t()*1.1])}i.add(Gi(o,r,f,{tint:.18}));let p={bamboo:[[27.5,-2.5,1.1],[3,-21.5,1.1],[-29,-8.8,1.1],[20.2,-20.8,1.15],[-10.6,6.6,.8]],banana:[[26,-3.6,1.2],[12.6,-3.6,1.05],[18.6,-20.2,1.2],[4.4,-20.4,1.2],[-13.4,3.4,1.1],[-27.6,2.8,1.1],[8,8.6,1.05]],palm:[[10.8,8.6,1.1],[24.2,-6.4,1.1],[-27.6,-9.6,1.15],[2.4,-24.4,1.2],[-12.4,8.6,1]],fern:[],broad:[]};for(let[g,v]of[[-7.6,-2.6],[-6.4,-4],[-3.6,-4.4],[0,-4.5],[3.6,-4.3],[6.6,-3.9],[7.8,-2.4],[-7.9,.2],[8,.4]])p[Math.abs(g)>5?"broad":"fern"].push([h+g,u+v,.8+t()*.35]);for(let g=0;g<900&&p.fern.length+p.broad.length<90;g++){let v=-34+t()*68,R=-32+t()*42;$s(v,R)>2.8&&!md(v,R,1.25)&&Object.values(Ee).every(w=>vo(v,R,[0,0],w)>1.9)&&p[g%2?"fern":"broad"].push([v,R,.55+t()*.5])}for(let g of["bamboo","palm"])i.add(Gi(So[g](),s,p[g],{shadow:!0,tint:.08}));for(let g of["banana","fern","broad"])i.add(Gi(So[g](),n,p[g],{shadow:!0,tint:.1}));let _=[],m=[];for(let g=0;g<3e3&&_.length<520;g++){let v=-34+t()*68,R=-30+t()*45;$s(v,R)<2.7||md(v,R,1.02)||Object.values(Ee).some(w=>vo(v,R,[0,0],w)<1.5)||Math.abs(R-Yc)<2.8||(g%5?_:m).push([v,R,.7+t()*.8])}let x=Gi(So.grass(),n,_,{tint:.14});x.userData.small=!0,i.add(x);let y=[];for(let g=-29;g<29;g+=1.05)for(let v=22.9;v<40;v+=1.2)Math.abs((g+100)%9-4.5)<3.9&&Math.abs((v-22)%6-3)<2.5&&y.push([g+t()*.2,v+t()*.2,.75]);let S=Gi(So.grass(),n,y,{tint:.12});S.userData.small=!0,i.add(S);let M=new Qt;M.add(F.cyl(.012,.012,.3,4),5933626,{p:[0,.15,0]});for(let g=0;g<5;g++)M.add(new is(.055,1),16777215,{p:[Math.cos(g*1.256)*.055,.31,Math.sin(g*1.256)*.055],s:[1,.5,1]});M.add(new is(.035,0),ut.yellow,{p:[0,.33,0]});let A=Gi(Jr(M),n,m),E=[16763304,16774872,16752512,16769146].map(g=>new Dt(g));return m.forEach((g,v)=>A.setColorAt(v,E[v%4])),A.userData.small=!0,i.add(A),i}function eM(){let i=new Wn(yo.map(([l,c])=>new I(l,0,c)),!1,"catmullrom",.01).getSpacedPoints(150),t=[],e=[],n=[];i.forEach((l,c)=>{let h=i[Math.min(c+1,150)],u=i[Math.max(c-1,0)],d=h.x-u.x,f=h.z-u.z,p=Math.hypot(d,f)||1;for(let _ of[-1,1])t.push(l.x-f/p*2.7*_,D0,l.z+d/p*2.7*_),e.push(_*.5+.5,c*.33);if(c<150){let _=c*2;n.push(_,_+2,_+1,_+1,_+2,_+3)}});let s=new be;s.setAttribute("position",new Bt(t,3)),s.setAttribute("uv",new Bt(e,2)),s.setIndex(n),s.computeVertexNormals();let r=Ge(9),a=Vi(128,256,(l,c,h)=>{l.fillStyle="#58bfd0",l.fillRect(0,0,c,h);for(let u=0;u<60;u++){let d=r()*c,f=r()*h,p=8+r()*20;l.strokeStyle=u%3?"rgba(170,235,240,.55)":"rgba(255,255,255,.75)",l.lineWidth=2+r()*2,l.lineCap="round";for(let _ of[0,-h,h])l.beginPath(),l.moveTo(d,f+_),l.quadraticCurveTo(d+4,f+p/2+_,d,f+p+_),l.stroke()}},{repeat:[1,1]}),o=new pe(s,new nn({map:a,side:Ve}));return o.userData.tick=l=>{a.offset.y=-l*.12%1},o}function nM(){let i=new ce;return[[150,10274780,30,5],[128,8369348,21,11],[108,10275780,13,23]].forEach(([t,e,n,s])=>{let r=[],a=[],o=new Dt(e),l=new Dt(13954282),c=[],h=90;for(let f=0;f<=h;f++){let p=Math.PI+f/h*Math.PI,_=n*(.55+.75*ps(f*.22+s,s))+ps(f*.9,s)*3;if(r.push(Math.cos(p)*t,_,Math.sin(p)*t,Math.cos(p)*t,-8,Math.sin(p)*t),a.push(o.r,o.g,o.b,l.r,l.g,l.b),f<h){let m=f*2;c.push(m,m+1,m+2,m+2,m+1,m+3)}}let u=new be;u.setAttribute("position",new Bt(r,3)),u.setAttribute("color",new Bt(a,3)),u.setIndex(c);let d=new pe(u,new nn({vertexColors:!0,fog:!1,side:Ve}));d.raycast=()=>{},i.add(d)}),i}function H0(i){let t=new ce,e=[];i.fog=new La(13954282,20,90),i.background=new Dt(13954282);let n=new pe(new Be(200,24,16),new Tn({side:Ke,depthWrite:!1,fog:!1,vertexShader:"varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float h; void main(){ vec3 c=mix(vec3(1.,.93,.76),vec3(.80,.93,.94),smoothstep(-.02,.13,h)); c=mix(c,vec3(.40,.74,.92),smoothstep(.1,.5,h)); gl_FragColor=vec4(c,1.); }"}));n.raycast=()=>{},n.renderOrder=-2,t.add(n,nM()),t.add(new os(16055295,10137722,1.75));let s=new ls(16773316,2.6),r=new I(12,15,10);s.castShadow=!0,s.shadow.mapSize.set(1536,1536),Object.assign(s.shadow.camera,{left:-13,right:13,top:13,bottom:-12,near:1,far:60}),s.shadow.bias=-6e-4,s.shadow.normalBias=.05,t.add(s,s.target);let a=eM();t.add(j1(),tM(),U0(),a);let o=z0();t.add(o),e.push(o.userData.tick,a.userData.tick);let l=(f,p,_,m=0,x=1)=>(f.position.set(p,oi(p,_),_),f.rotation.y=m,f.scale.setScalar(x),t.add(f),f.userData.tick&&e.push(f.userData.tick),f),c=(f,p,_)=>[Ee[f][0]+p,Ee[f][1]+_];l(Js({w:5.6,d:3,h:1.8,stilt:1}),...c("house",0,-6.2),0,1.15),l(k0(),...c("house",6.6,-3.6),-.2,1.3),l(Js({w:3.4,d:2.4,h:1.5,stilt:.9,roof:"zinc"}),...c("market",3.6,-6.6),-.12,1.05),l(B0(.42,.45),...c("market",-3.75,-.9)),l(Js({w:3,d:2.2,h:1.4,stilt:.8}),6.8,3.4,-.5,.9),l(Js({w:3.2,d:2.2,h:1.4,stilt:.8}),...c("street",-5.4,-6.2),.25,1),l(Js({w:3.4,d:2.2,h:1.4,stilt:.8,roof:"zinc"}),...c("street",5.6,-6.8),-.2,1),[[30,-14,-.5,"thatch"],[-33,-17,.5,"zinc"],[2,-31,0,"thatch"],[25,-27,-.3,"zinc"]].forEach(([f,p,_,m])=>l(Js({w:2.8,d:2.1,h:1.35,stilt:1.1,roof:m,porch:!1,ladder:!1}),f,p,_,1.15));let h=new ka(.1,8);h.scale(1,1.3,1),h.translate(.1,0,0);let u=new I,d=[16761402,16747184,16777215].map((f,p)=>{let _=new ce,m=new nn({color:f,side:Ve}),x=new pe(h,m),y=new pe(h,m);return y.scale.x=-1,_.add(x,y),_.rotation.x=-1,t.add(_),{g:_,a:x,b:y,i:p}});return e.push(f=>d.forEach(({g:p,a:_,b:m,i:x})=>{p.position.set(u.x+[-4.6,4.8,.5][x]+Math.sin(f*.4+x*2)*1.2,1.6+Math.sin(f*.9+x)*.4,u.z+[-2.4,-1,-3][x]+Math.cos(f*.33+x)),p.rotation.y=f*.4+x;let y=Math.abs(Math.sin(f*11+x));_.rotation.y=-y*1.2,m.rotation.y=y*1.2})),i.add(t),{sun:s,light:(f,p)=>{u.set(f,0,p),s.target.position.set(f,0,p),s.position.copy(s.target.position).add(r)},lite:()=>t.traverse(f=>{f.userData.small&&(f.visible=!1)}),far:f=>{i.fog.near=f+9,i.fog.far=f*1.25+78},tick:(f,p)=>{qc.value=f,e.forEach(_=>_(f,p))}}}function V0(i=10354554){let t=new ce,e=new nn({color:i,transparent:!0,depthTest:!1,fog:!1}),n=[0,1].map(()=>{let s=new pe(new Ka(.86,1,40),e.clone());return s.rotation.x=-Math.PI/2,s.renderOrder=2,s.raycast=()=>{},t.add(s),s});return t.visible=!1,t.userData.tick=s=>{t.visible&&n.forEach((r,a)=>{let o=(s*.75+a*.5)%1;r.scale.setScalar(.75+o*.65),r.material.opacity=1-o})},t}function G0(i,t=160){let e=new ks(.06,0),n=new Ns(e,new nn({fog:!1}),t),s=Array.from({length:t},()=>({life:0})),r=new Je,a=new Dt;n.frustumCulled=!1,n.raycast=()=>{};for(let c=0;c<t;c++)r.scale.setScalar(0),r.updateMatrix(),n.setMatrixAt(c,r.matrix),n.setColorAt(c,a.set(16777215));i.add(n);let o=0,l=(c,h,u,d,f,{up:p=3,out:_=1.6,life:m=.8,grav:x=8,size:y=1}={})=>{for(let S=0;S<d;S++){let M=s[o],A=Math.random()*6.283,E=Math.random()*_;Object.assign(M,{x:c,y:h,z:u,vx:Math.cos(A)*E,vz:Math.sin(A)*E,vy:p*(.45+Math.random()*.7),life:m,max:m,grav:x,size:y*(.6+Math.random()*.8)}),n.setColorAt(o,a.set(f[S%f.length])),o=(o+1)%t}n.instanceColor.needsUpdate=!0};return{drops:(c,h,u=22,d=1)=>l(c,.1,h,u,[16777215,13498354,10479330],{up:3*d,out:1.6*d,size:1.05*d}),stars:(c,h,u,d=34)=>l(c,h,u,d,[16767050,16773808,16751194,10478186,16777215],{up:3.4,out:2.4,life:1.15,grav:4.5,size:1.5}),tick:c=>{s.forEach((h,u)=>{h.life<=0&&h.dead||(h.life-=c,h.life>0?(h.dead=!1,h.vy-=h.grav*c,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c,r.position.set(h.x,h.y,h.z),r.rotation.set(h.life*5,u,0),r.scale.setScalar(h.size*Math.min(1,h.life/h.max*1.8))):(h.dead=!0,r.scale.setScalar(0)),r.updateMatrix(),n.setMatrixAt(u,r.matrix))}),n.instanceMatrix.needsUpdate=!0}}}var xd=384,W0=288;function iM(i,{girl:t,adult:e,moustache:n},s,r){i.clearRect(0,0,xd,W0);let a=xd/2,o=146,l=74,c=e?22:30,h=e?28:41,u=r||s==="happy";for(let f of[-1,1]){let p=a+f*l;i.lineCap="round",i.lineJoin="round",i.strokeStyle="#3b281c",i.lineWidth=t?5:8,i.beginPath();let _=s==="wow"?-10:s==="think"?f*5:0;if(i.moveTo(p-25,o-60+_+(f<0?3:-4)),i.quadraticCurveTo(p,o-74+_,p+25,o-60+_+(f<0?-4:3)),i.stroke(),u)i.strokeStyle="#2c1c14",i.lineWidth=8,i.beginPath(),s==="happy"?(i.moveTo(p-25,o+12),i.quadraticCurveTo(p,o-24,p+25,o+12)):(i.moveTo(p-25,o+4),i.quadraticCurveTo(p,o+18,p+25,o+4)),i.stroke();else{i.fillStyle="#fffdf8",i.beginPath(),i.ellipse(p,o,c,h,0,0,7),i.fill();let m=i.createLinearGradient(0,o-h,0,o+h);m.addColorStop(0,"#24140d"),m.addColorStop(.55,"#4f2f1c"),m.addColorStop(1,"#9a6236"),i.fillStyle=m,i.beginPath(),i.ellipse(p-f*3,o+2,c*.8,h*.86,0,0,7),i.fill(),i.fillStyle="#1a0e09",i.beginPath(),i.ellipse(p-f*3,o,c*.4,h*.45,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.ellipse(p-f*3-8,o-14,8.5,10.5,0,0,7),i.fill(),i.beginPath(),i.arc(p-f*3+9,o+15,4.5,0,7),i.fill(),i.strokeStyle="#2c1c14",i.lineWidth=t?9:7,i.beginPath(),i.moveTo(p-c-1,o-12),i.quadraticCurveTo(p,o-h-13,p+c+1,o-12),i.stroke(),t&&(i.lineWidth=5,i.beginPath(),i.moveTo(p+f*c,o-14),i.lineTo(p+f*(c+11),o-24),i.moveTo(p+f*(c+1),o-6),i.lineTo(p+f*(c+12),o-11),i.stroke())}i.fillStyle=`rgba(236,110,86,${t?.42:.26})`,i.beginPath(),i.ellipse(a+f*108,o+56,25,14,0,0,7),i.fill()}i.strokeStyle="rgba(110,60,34,.75)",i.lineWidth=5,i.beginPath(),i.moveTo(a-6,o+44),i.quadraticCurveTo(a,o+50,a+6,o+44),i.stroke();let d=o+78;if(s==="happy"||s==="talk"){let f=s==="happy"?26:16;i.fillStyle="#7c2a20",i.beginPath(),i.moveTo(a-30,d-8),i.quadraticCurveTo(a,d-1,a+30,d-8),i.quadraticCurveTo(a+22,d+f,a,d+f),i.quadraticCurveTo(a-22,d+f,a-30,d-8),i.fill(),i.save(),i.clip(),i.fillStyle="#fffaf2",i.fillRect(a-30,d-12,60,13),i.fillStyle="#e2736a",i.beginPath(),i.ellipse(a,d+f,16,9,0,0,7),i.fill(),i.restore(),i.strokeStyle="#4b2318",i.lineWidth=4,i.stroke()}else if(s==="wow")i.fillStyle="#7c2a20",i.beginPath(),i.ellipse(a,d+2,10,13,0,0,7),i.fill();else{i.strokeStyle="#5b2c1d",i.lineWidth=6,i.beginPath();let f=s==="think"?10:21;i.moveTo(a-f,d-4),i.quadraticCurveTo(a,d+(s==="think"?-4:13),a+f,d-4),i.stroke()}n&&(i.fillStyle="#2e2019",i.beginPath(),i.moveTo(a,o+58),i.quadraticCurveTo(a+26,o+52,a+40,o+74),i.quadraticCurveTo(a+18,o+74,a,o+67),i.quadraticCurveTo(a-18,o+74,a-40,o+74),i.quadraticCurveTo(a-26,o+52,a,o+58),i.fill())}function wi(i,t,e,n,{seg:s=22,tear:r=.05,depth:a=.8,seed:o=1,slit:l=!1}={}){let c=new yi(t,i,n-e,s,4,!0),h=c.attributes.position,u=Ge(o),d=Array.from({length:s},()=>u());for(let f=0;f<h.count;f++){let p=f%(s+1)%s,_=(h.getY(f)+(n-e)/2)/(n-e),m=1+(p%2?.05:-.02)*(1-_),x=h.getY(f);_<.02&&(x+=d[p]*r+(l&&p%5===0?.09:0)),h.setXYZ(f,h.getX(f)*m,x+(e+n)/2,h.getZ(f)*m*a)}return c.computeVertexNormals(),c}function gd(i,t,e,n=.034,s=26){let r=new Wn(t.map(c=>new I(...c)),e),a=new He,o=new Kt,l=new I(1,0,0);for(let c=0;c<s;c++){let h=(c+.5)/s,u=r.getPointAt(h),d=r.getTangentAt(h);a.setFromUnitVectors(l,d);for(let f of[-1,1])o.compose(u,a,new I(1,1,1)),i.add(F.ball(n,6),(c+(f>0?1:0))%2?ut.leaf:ut.leafLight,{p:[0,f*n*.55,0],r:[0,0,f*.7],s:[1.45,.75,.75],m:o})}}var sM=(i,t,e=1,n=16238899)=>{for(let s=0;s<5;s++){let r=s*1.2566;i.add(F.ball(.052*e,6),n,{p:[Math.cos(r)*.058*e,Math.sin(r)*.058*e,0],r:[0,0,r],s:[1.15,.8,.42],m:t})}i.add(F.ball(.028*e,8),15239714,{p:[0,0,.022*e],m:t})};function Xn(i={}){let{girl:t=!1,adult:e=!1,moustache:n=!1,plain:s=!1,top:r=16777215,bottom:a=4153226,skirt:o=!1,apron:l=0,hat:c="",arms:h=null,seed:u=0,long:d=!1,shoes:f=0}=i,p=new Dt(r).lerp(new Dt(16777215),.22).getHex(),_=new ce,m=new ce;_.add(m);let x=u||(t?5:3),y=new Qt;if(y.add(F.capsule(.15,.2),ut.skin,{p:[0,.62,0],s:[1,1,.8]}),y.add(F.cyl(.062,.075,.14,12),ut.skin,{p:[0,.87,0]}),s){if(y.add(wi(.2,.165,o?.42:.4,.83,{seed:2,tear:0}),r,{top:p}),y.add(F.ball(.165,14),p,{p:[0,.775,0],s:[1.08,.5,.82]}),y.add(F.torus(.085,.018,18),16775920,{p:[0,.85,.012],r:[Math.PI/2+.25,0,0]}),o){y.add(wi(.255,.17,.1,.5,{seed:4,tear:0}),a,{top:a});for(let D of[.15,.27])for(let V=0;V<12;V++){let Z=V/12*6.283+D*9,rt=.262-(D-.1)*.2;y.add(new is(.022,0),16110202,{p:[Math.cos(Z)*rt,D,Math.sin(Z)*rt*.8],s:[1,1.4,1]})}}else y.add(F.ball(.18,14),a,{p:[0,.42,0],s:[1,.62,.86]});l&&(y.add(F.rbox(.25,.3,.03,.014),l,{p:[0,.4,.185],r:[-.16,0,0]}),y.add(F.rbox(.19,.17,.03,.014),l,{p:[0,.63,.152]}),y.add(F.rbox(.12,.09,.02,.009),p,{p:[0,.38,.21],r:[-.16,0,0]}),y.add(F.torus(.19,.014,24),l,{p:[0,.54,0],r:[Math.PI/2,0,0],s:[1,.84,1]}))}else t?(y.add(wi(.285,.18,.17,.5,{seed:4,tear:.05}),ut.barkDark,{top:ut.bark}),y.add(wi(.255,.165,.34,.57,{seed:9,tear:.07,slit:!0}),ut.bark,{top:ut.barkLight}),y.add(wi(.172,.155,.5,.83,{seed:2,tear:0}),ut.bark,{top:ut.barkLight})):(y.add(wi(.25,.165,.38,.56,{seed:7,tear:.07,slit:!0}),ut.barkDark,{top:ut.bark}),y.add(wi(.176,.165,.5,.83,{seed:2,tear:0}),ut.bark,{top:ut.barkLight}),y.add(F.ball(.17,14),ut.barkDark,{p:[0,.42,0],s:[1,.55,.85]}));if(!s){if(y.add(F.ball(.165,14),ut.barkLight,{p:[0,.775,0],s:[1.08,.5,.82]}),y.add(F.box(.012,.24,.02),ut.barkDark,{p:[0,.68,.135]}),gd(y,((V,Z,rt)=>Array.from({length:12},(it,Rt)=>[Math.cos(Rt/12*6.283)*V,Z,Math.sin(Rt/12*6.283)*V*rt]))(.196,.525,.84),!0,.036,24),!t){gd(y,[[.165,.83,.03],[.1,.76,.145],[0,.67,.165],[-.1,.58,.155],[-.18,.53,.06],[-.13,.62,-.13],[0,.72,-.155],[.12,.81,-.1]],!0,.031,34);for(let V of[-1,0,1])y.add(F.ball(.05,8),ut.leaf,{p:[V*.045,.445,.185],s:[.55,1.3,.3],r:[0,0,V*.35]})}for(let V=0;V<17;V++){let Z=V/16,rt=ln(-1.35,1.35,Z);y.add(F.ball(V===8?.026:.018,6),V%2?8014372:14265186,{p:[Math.sin(rt)*.108,.865-Math.cos(rt)*.105,.09+Math.cos(rt)*.062]})}}m.add(y.build({outline:.011,material:Un}));let S=[-1,1].map(D=>{let V=new Qt;V.add(F.capsule(.056,.2),ut.skin,{p:[0,-.2,0]}),V.add(F.ball(.075,12),ut.skin,{p:[0,-.355,.04],s:[.82,.5,1.4]});for(let rt=0;rt<4;rt++)V.add(F.ball(.02,6),ut.skin,{p:[(rt-1.5)*.03,-.368,.137-Math.abs(rt-1)*.008]});if(f&&V.add(F.ball(.085,12),f,{p:[0,-.355,.045],s:[.85,.55,1.42]}),s){if(!o){let rt=e?-.33:-.17;V.add(wi(.095,.1,rt,.06,{seed:5,tear:0,depth:1,seg:12}),a)}}else t||V.add(wi(.112,.105,-.17,.06,{seed:5,tear:.03,depth:1,seg:12}),ut.barkDark,{top:ut.bark});let Z=new ce;return Z.add(V.build({outline:.011,material:Un})),Z.position.set(D*.088,.39,0),m.add(Z),Z}),M=[-1,1].map(D=>{let V=new Qt;V.add(F.capsule(.047,.24),ut.skin,{p:[0,-.15,0]}),V.add(F.ball(.055,10),ut.skin,{p:[0,-.335,.004],s:[.85,1.05,.7]}),V.add(F.capsule(.016,.03,5),ut.skin,{p:[-D*.04,-.325,.03],r:[.3,0,-D*.7]});for(let rt=0;rt<3;rt++)V.add(F.capsule(.0165,.035,6),ut.skin,{p:[(rt-1)*.027,-.39,.004]});s?V.add(wi(.075,.066,e&&l?-.27:-.14,.035,{seed:3,tear:0,depth:1,seg:12}),r,{top:p}):(D>0||t)&&gd(V,ring(.054,-.1,1),!0,.017,10);let Z=new ce;return Z.add(V.build({outline:.011,material:Un})),Z.position.set(D*.168,.79,0),Z.rotation.z=D*.5,m.add(Z),Z}),A=new ce;A.position.y=.92,m.add(A);let E=.335,g=.29,v=new Qt;v.add(F.ball(E,26),ut.skin,{p:[0,g,0],s:[1,.93,.94]}),v.add(F.ball(E*.72,18),ut.skin,{p:[0,g-.13,.045],s:[1.08,.78,.98]});for(let D of[-1,1])v.add(F.ball(.07,12),ut.skin,{p:[D*.332,g-.03,-.01],s:[.5,1,.8]}),v.add(F.ball(.04,8),ut.skinDark,{p:[D*.352,g-.03,.012],s:[.4,1,.8]});A.add(v.build({outline:.012}));let R=document.createElement("canvas");R.width=xd,R.height=W0;let w=R.getContext("2d"),L=new Us(R);L.colorSpace=rn,L.anisotropy=4;let k=new Be(E*1.012,24,18,Math.PI/2-.92,1.84,.98,1.36),N=new pe(k,new nn({map:L,transparent:!0,depthWrite:!1}));N.position.set(0,g,.012),N.scale.set(1,.95,.97),N.raycast=()=>{},A.add(N);let z=Ge(x*7),U=new Qt,Y=(D,V,Z,rt,it=.96,Rt=0)=>{let jt=new I(...D).normalize(),Ut=jt.clone().multiplyScalar(E*it),qt=jt.clone();qt.y-=Rt,qt.normalize();let te=new He().setFromUnitVectors(new I(0,1,0),qt),tt=new Kt().compose(new I(Ut.x,Ut.y*.96+g,Ut.z*.96),te,new I(1,1,1));U.add(new Be(1,6,5),rt,{s:[Z,V,Z*.7],m:tt,flat:!0})};U.add(new Be(E*1.05,16,10,0,Math.PI*2,0,1.52),ut.hair,{p:[0,g+.012,-.018],r:[-.3,0,0],s:[1.01,.98,1],flat:!0,top:ut.hairLight});let H=()=>z()<.4?ut.hairLight:ut.hair;if(t){let D=e&&!d?0:1;for(let V=0;V<3;V++)for(let Z=0;Z<15;Z++){let rt=Math.PI-.32+Z/14*(Math.PI+.64),it=Math.sin(Z*1.9+V)*.02,Rt=E*(1.02+V*.03);!D&&V>0||U.add(new Be(1,6,5),H(),{p:[Math.cos(rt)*Rt+it,g-.06-V*.145,Math.sin(rt)*Rt*.92-.015],s:[.078,.135,.062],r:[0,-rt,it*6],flat:!0})}for(let V of[-1,1])for(let Z=0;Z<5;Z++){let rt=1.57-V*(.14+Z*.25);Y([Math.cos(rt),.78-Z*.11,Math.sin(rt)],.12,.066,Z%2?ut.hair:ut.hairLight,1.02,1+Z*.12)}for(let V=0;V<16;V++){let Z=z()*6.283;Y([Math.cos(Z)*.6,.85,Math.sin(Z)*.6-.1],.1,.1,H(),.95,.9)}e&&!d&&!c&&U.add(new Be(.15,9,7),ut.hair,{p:[0,g+.31,-.14],flat:!0,top:ut.hairLight})}else{for(let D=0;D<34;D++){let V=z()*6.283,Z=.35+z()*.65,rt=Math.sqrt(1-Math.min(1,Z*Z));Y([Math.cos(V)*rt,Z,Math.sin(V)*rt-.05],.11+z()*.045,.085,H(),.98,.5*(1-Z))}for(let D=0;D<12;D++){let V=Math.PI+.35+D/11*(Math.PI-.7);Y([Math.cos(V),-.1-z()*.12,Math.sin(V)],.13,.075,H(),.98,1.6)}if(e||[[-.62,.58,.72],[-.3,.68,.86],[.02,.72,.88],[.34,.66,.84],[.64,.56,.7]].forEach((D,V)=>Y(D,.125,.07,V%2?ut.hair:ut.hairLight,1.03,1.35)),!e)for(let D of[-1,1])Y([D*.95,.12,.36],.11,.05,ut.hair,1,2.6)}let K=U.build({outline:.012});A.add(K);let G=new Qt,et=-.13;if(s){let D=(V,Z,rt)=>[V,g+Z,rt];if(c==="chef"){G.add(F.cyl(.285,.275,.17,24),16777215,{p:D(0,.31,-.02)});for(let V=0;V<7;V++){let Z=V/7*6.283;G.add(F.ball(.15,12),16777215,{p:D(Math.cos(Z)*.19,.47,Math.sin(Z)*.19-.02)})}G.add(F.ball(.2,14),16777215,{p:D(0,.54,-.02)})}else if(c==="beret")G.add(F.ball(.4,22),14237743,{p:D(.05,.27,-.03),s:[1,.36,.95],r:[0,0,-.2]}),G.add(F.cyl(.016,.022,.09,7),11021344,{p:D(.09,.44,-.03),r:[0,0,-.2]});else if(c==="scarf"){G.add(new Be(.405,22,10,0,6.283,0,1.28),15764012,{p:D(0,.01,-.02),r:[-.12,0,0]});for(let V=0;V<9;V++){let Z=.3+V*.32,rt=.17+V%2*.1,it=Math.sqrt(.41**2-rt*rt);G.add(F.ball(.024,7),16774096,{p:D(Math.cos(Z)*it,rt,Math.sin(Z)*it-.02),s:[1,1,.6]})}}else if(c==="straw"){G.add(F.lathe([[.62,0],[.4,.13],[.2,.25],[.001,.33]],26),14925158,{p:D(0,.17,0),top:15981722});for(let[V,Z]of[[.61,.005],[.41,.128],[.21,.25]])G.add(F.torus(V,.012,28),11832392,{p:D(0,.17+Z,0),r:[Math.PI/2,0,0]})}else if(c==="ribbon")for(let V of[-1,1])G.add(F.ball(.07,9),16767050,{p:D(.2+V*.065,.32,.12),s:[1,.72,.5],r:[0,0,V*.5-.4]});G.parts.length||G.add(F.ball(.01,4),ut.hair,{p:D(0,0,0)})}else if(t)for(let V=0;V<30;V++){let Z=V/30*6.283,rt=g+.205+Math.sin(Z)*-.012,it=new Kt().compose(new I(Math.cos(Z)*.35,rt,Math.sin(Z)*.335-.01),new He().setFromEuler(new vn(0,-Z+Math.PI/2,0)),new I(1,1,1));G.add(F.ball(.07,6),[ut.leaf,ut.leafDark,ut.leafLight][V%3],{p:[0,V%2?.025:-.02,.012],r:[.3,0,(V%2?1:-1)*.75],s:[1.15,.5,.28],m:it}),V%4===1&&(!e||V<16)&&(it.multiply(new Kt().makeTranslation(0,.006,.045)),sM(G,it,1.25,e?15895949:16238899))}else{for(let V=0;V<34;V++){let Z=V/34*6.283,rt=Math.cos(Z),it=Math.sin(Z),Rt=g+.168+it*et*.3;G.add(F.box(.074,.088,.022),V%2?15125387:13806950,{p:[rt*.367,Rt,it*.352-.006],r:[0,-Z+Math.PI/2,0]});for(let jt of[-1,1])G.add(F.box(.078,.008,.012),10253624,{p:[rt*.38,Rt,it*.365-.006],r:[0,-Z+Math.PI/2,jt*.7]})}for(let V of[-.047,.047])G.add(F.torus(.366,.011,34),11832392,{p:[0,g+.168+V,-.006],r:[Math.PI/2-et*.82,0,0],s:[1,.96,1]})}let dt=G.build({outline:c?.011:.008,material:Un});A.add(dt),e&&(A.scale.setScalar(.8),m.scale.set(1.08,1.22,1.08),A.scale.y=.8/1.13),_.traverse(D=>{D.isMesh&&(D.castShadow=D!==N&&!!D.userData.hull)}),A.traverse(D=>{D.isMesh&&(D.receiveShadow=!1)});let st={look:"smile",blink:!1,nextBlink:1+z()*2,pose:"idle",t0:0,talk:0},Ht=()=>{iM(w,{girl:t,adult:e,moustache:n},st.look,st.blink),L.needsUpdate=!0};return Ht(),_.userData={arms:M,legs:S,head:A,body:m,hairMesh:K,hatMesh:dt,height:c==="chef"?1.88:e?1.72:1.56,look(D){st.look!==D&&(st.look=D,Ht())},pose(D){st.pose=D,st.t0=st.t},get poseName(){return st.pose},say(D){st.talk=D},tick(D,V){st.t=D;let Z=D-st.t0,rt=t?1.3:0;if(D>st.nextBlink&&(st.blink=!st.blink,st.nextBlink=D+(st.blink?.13:1.8+Math.random()*2.8),Ht()),st.talk>0){st.talk-=V;let ft=Math.floor(D*7)%2===0;st.look!=="happy"&&_.userData.look(ft&&st.talk>0?"talk":"smile")}let it=Math.sin(D*2.1+rt);m.position.y=0;let Rt=[0,0],jt=[-.42-it*.03,.42+it*.03],Ut=it*.02,qt=Math.sin(D*.8+rt)*.05,te=[0,0],tt=0,mt=1+it*.006;if(h&&(Rt=[h[0]+it*.02,h[1]-it*.02],jt=[h[2],h[3]]),st.pose==="hold"&&(Rt=[-1.15+it*.03,-1.15-it*.03],jt=[.12,-.12],Ut+=.12),st.pose==="basket"&&(Rt=[-.95,-.95],jt=[.18,-.18]),st.pose==="sit"&&(te=[-1.35+.12*Math.sin(D*2.2),-1.35-.12*Math.sin(D*2.2)],Rt=[-.95,-.95],jt=[.2,-.2]),st.pose==="sitcheer"&&(te=[-1.35,-1.35],jt=[-2.6+.25*Math.sin(D*13),2.6-.25*Math.sin(D*13)],tt=.05*Math.abs(Math.sin(D*7))),st.pose==="wave"&&(jt[1]=2.45+.35*Math.sin(D*9),qt+=.08),st.pose==="cheer"){let ft=Math.abs(Math.sin(Z*6.2));tt=ft*.2,jt=[-2.55+.2*Math.sin(D*12),2.55-.2*Math.sin(D*12)],te=[-.3*ft,.25*ft],mt=.96+ft*.07}if(st.pose==="pull"){let ft=Math.sin(Math.min(1,Z*1.6)*Math.PI);Rt=[-1.15-ft*.5,-1.15-ft*.5],jt=[.12,-.12],m.rotation.x=-ft*.18}else m.rotation.x*=.85;if(st.pose==="walk"){let ft=Math.sin(D*13);te=[ft*.75,-ft*.75],Rt=[-ft*.7,ft*.7],jt=[-.22,.22],tt=Math.abs(Math.cos(D*13))*.05,qt=Math.sin(D*6.5)*.04}st.pose==="carry"&&(Rt=[0,0],jt=[-2.72,2.72],Ut=-.12,tt=.015*Math.sin(D*4));let ht=Math.min(1,V*(st.pose==="walk"?22:11));M.forEach((ft,xt)=>{ft.rotation.x+=(Rt[xt]-ft.rotation.x)*ht,ft.rotation.z+=(jt[xt]-ft.rotation.z)*ht}),S.forEach((ft,xt)=>{ft.rotation.x+=(te[xt]-ft.rotation.x)*ht}),A.rotation.x+=(Ut-A.rotation.x)*ht,A.rotation.z+=(qt-A.rotation.z)*ht,m.position.y=tt,m.scale.y=(e?1.22:1)*mt}},_o(_,1.3)}var $e=Math.PI,ms=i=>new I(...i),rM=new I(0,1,0),gs=1905938;function Cn(i,t=0,e=0,n=Un,s=.016){let r=i.geometry();r.rotateY(t),r.rotateX(e),r.computeBoundingBox();let a=r.boundingBox.getSize(new I),o=1/Math.max(a.x,a.y,a.z);r.scale(o,o,o);let l=new Qt;return l.parts=[r],l.build({outline:s,material:n})}var Ks=(i,t=i)=>{let e=t<.07?8:t<.15?11:t<.3?16:24;return new Be(i,e,Math.round(e*.65))},gt=(i,t,e,n,s,r)=>i.add(Ks(1,Math.max(...n)),t,{p:e,s:n,r:s,top:r});function Fn(i,t,e,n,s,r=n,a=n<.03?5:10){let o=ms(e).sub(ms(t)),l=o.length(),c=new He().setFromUnitVectors(rM,o.normalize());i.add(F.cyl(r,n,l,a),s,{m:new Kt().compose(ms(t).add(ms(e)).multiplyScalar(.5),c,ms([1,1,1]))})}function vd(i,t,e,n,s,r=n){Fn(i,t,e,n,s,r,n<.06?7:14),i.add(Ks(n),s,{p:t}),i.add(Ks(r),s,{p:e})}function Kr(i,t,e,n,s=.09,r=0){let a=new Kt().makeRotationY(r).setPosition(t,e,n);i.add(new Be(s,14,10),gs,{s:[.92,1.12,.6],m:a}),i.add(new Be(s*.36,6,4),16777215,{p:[s*.3,s*.42,s*.58],m:a})}function Rn(i,t,e,n,s=1){let r=new Qt;n(r);let a=new Kt().compose(ms(t),new He().setFromEuler(new vn(...e)),ms([s,s,s]));for(let o of r.parts)o.applyMatrix4(a),i.parts.push(o)}function me(i,t,e,n,{seg:s=28,rad:r=14,top:a=null}={}){let o=new Wn(t.map(ms)),l=new zs(o,s,1,r),c=l.attributes.position,h=new I,u=e.length-1,d=f=>{let p=Math.min(u-1,f*u|0);return e[p]+(e[p+1]-e[p])*(f*u-p)};for(let f=0;f<=s;f++){let p=o.getPointAt(f/s),_=d(f/s);for(let m=0;m<=r;m++){let x=f*(r+1)+m;h.fromBufferAttribute(c,x).sub(p).multiplyScalar(_).add(p),c.setXYZ(x,h.x,h.y,h.z)}}return l.computeVertexNormals(),i.add(l,n,{top:a}),i.add(Ks(e[0]),n,{p:t[0]}),i.add(Ks(e[u]),n,{p:t[t.length-1]}),d}function bo(i,t,e,n,s,r,a,o,l,c=.05,h=15332292){let u=new Be(t,16,12,$e/2-s/2,s,r,a-r),d=u.attributes.position,f=new Kt().makeRotationFromEuler(new vn(n,e,0,"YXZ"));for(let _=0;_<=12;_++)for(let m=0;m<=16;m++){let x=_*17+m,y=Math.max(Math.abs(m/8-1)**3,(1-_/12)**3),S=1+y*c*(2.2+1.6*Math.sin(m*1.7+_*1.3)),M=1-.45*Math.max(0,(_/12-.55)/.45);d.setXYZ(x,d.getX(x)*S*M,d.getY(x)*S,d.getZ(x)*S)}u.computeVertexNormals(),i.add(u,o,{top:l,m:f});let p=(_,m,x=1.012)=>{let y=r+(a-r)*m,S=$e/2+_*s/2*(1-.3*m),M=t*x;return[-Math.cos(S)*Math.sin(y)*M,Math.cos(y)*M,Math.sin(S)*Math.sin(y)*M]};i.add(F.tube([.1,.35,.6,.85,1].map(_=>p(0,_)),t*.035,12,!1,6),h,{m:f});for(let _ of[-1,1])for(let m of[.42,.66,.88])i.add(F.tube([p(0,m),p(_*.35,m-.12),p(_*.68,m-.27)],t*.016,8,!1,5),h,{m:f})}function aM(){let i=new Qt,t=10134450,e=12173772,n=8226455,s=14922675,r=ut.white;gt(i,t,[0,1.06,-.4],[.6,.6,.8],[.06,0,0],e),gt(i,t,[0,1.42,.5],[.46,.47,.43],[0,0,0],e),gt(i,e,[0,1.75,.5],[.24,.17,.24]);for(let a of[-1,1]){Rn(i,[a*.62,1.45,.36],[.05,a*-.5,a*.1],o=>{gt(o,t,[0,0,0],[.4,.5,.07],[0,0,0],e),gt(o,s,[a*.01,-.02,.05],[.29,.38,.04])}),Kr(i,a*.25,1.5,.87,.075,a*.45),i.add(F.tube([[a*.16,1.715,.87],[a*.25,1.725,.845],[a*.34,1.665,.8]],.012,8,!1,5),n),me(i,[[a*.2,1.17,.82],[a*.25,1,1],[a*.27,.97,1.2]],[.062,.05,.02],r);for(let o of[.08,-.85]){me(i,[[a*.31,.8,o],[a*.32,.4,o],[a*.33,.1,o]],[.25,.19,.2],t),i.add(F.cyl(.205,.215,.1,18),n,{p:[a*.33,.05,o]});for(let l of[-.6,0,.6])gt(i,r,[a*.33+Math.sin(l)*.2,.07,o+Math.cos(l)*.2],[.05,.05,.025],[0,l,0])}}me(i,[[0,1.3,.82],[0,1.05,1.06],[0,.72,1.13],[.02,.45,1.2],[.1,.36,1.4],[.13,.5,1.53]],[.2,.17,.135,.115,.1,.085],t,{seg:34}),gt(i,s,[.135,.57,1.56],[.06,.03,.055],[.4,0,0]);for(let[a,o,l]of[[1.06,1.19,.13],[.9,1.24,.12],[.74,1.255,.11]])i.add(F.tube([[-l,a+.01,o-.06],[0,a-.01,o+.015],[l,a+.01,o-.06]],.012,8,!1,5),n);return me(i,[[0,1.2,-1.16],[.05,.95,-1.32],[.08,.7,-1.3]],[.05,.035,.03],t),gt(i,gs,[.08,.64,-1.3],[.05,.1,.05]),Cn(i,-.62)}function oM(){let i=new Qt,t=15964724,e=ut.white,n=2891030;gt(i,t,[0,.5,-.12],[.41,.52,.4]),gt(i,e,[0,.48,.19],[.24,.37,.13]);for(let r of[-1,1]){vd(i,[r*.17,.5,.24],[r*.18,.09,.36],.115,t,.11),gt(i,e,[r*.18,.07,.43],[.14,.085,.15]);for(let a of[-.05,.05])gt(i,n,[r*.18+a,.075,.565],[.009,.04,.02]);gt(i,t,[r*.35,.23,-.05],[.2,.23,.29]),gt(i,e,[r*.4,.06,.18],[.12,.07,.14]),gt(i,t,[r*.36,1.58,0],[.15,.15,.08]),gt(i,e,[r*.355,1.57,.055],[.09,.09,.045]),gt(i,e,[r*.21,1.4,.4],[.1,.065,.05],[-.35,r*.35,0]),Kr(i,r*.19,1.25,.48,.085,r*.28),gt(i,e,[r*.1,1.03,.51],[.145,.11,.11]),gt(i,e,[r*.4,1.08,.2],[.11,.17,.16]);for(let[a,o]of[[1.32,.35],[1.2,0],[1.08,-.35]])me(i,[[r*.33,a-.02,.43-Math.abs(a-1.2)*.25],[r*.42,a,.34],[r*.49,a+o*.12,.2]],[.008,.032,.02],n,{seg:8,rad:6});for(let a of[.42,.6,.78])me(i,[[r*.24,a-.05,.225-(a>.7?.06:0)],[r*.36,a,.11-(a>.7?.04:0)],[r*.415-(a>.7?r*.06:0),a+.02,-.08]],[.008,.035,.03],n,{seg:8,rad:6});for(let a of[.24,.36])me(i,[[r*.1,a,.415-a*.28],[r*.19,a+.02,.45-a*.28],[r*.285,a,.38-a*.28]],[.008,.028,.012],n,{seg:8,rad:6});for(let a of[-.03,.05])Fn(i,[r*.18,1.02+a*.4,.58],[r*.52,1.03+a*1.6,.46],.007,16773848)}gt(i,t,[0,1.22,.1],[.5,.43,.42]),gt(i,14706283,[0,1.11,.62],[.075,.05,.04]),Fn(i,[0,1.09,.63],[0,1.02,.615],.012,n);for(let r of[-1,1])i.add(F.tube([[0,1.02,.615],[r*.06,.985,.61],[r*.12,1,.59]],.012,8,!1,5),n);for(let[r,a,o]of[[0,1.52,.11],[-.13,1.5,.09],[.13,1.5,.09]])gt(i,n,[r,a,.385],[.027,o,.04],[-.75,0,-r*1.2]);let s=[[.12,.14,-.42],[.6,.12,-.35],[.8,.42,-.25],[.74,.78,-.2],[.86,.98,-.18]];me(i,s,[.09,.085,.08,.075,.07],t);for(let[r,a,o]of[[.72,.25,-.3],[.8,.5,-.24],[.745,.72,-.205]])i.add(Ks(1,.12),n,{p:[r,a,o],s:[.095,.035,.095]});return gt(i,n,s[4],[.082,.085,.082]),Cn(i,-.2)}function lM(){let i=new Qt,t=11561525,e=8144162,n=16508612,s=14728582;gt(i,t,[-.1,.92,0],[.56,.32,.27],[0,0,.06],12745794),gt(i,n,[-.08,.74,0],[.42,.16,.21]),me(i,[[.3,1,0],[.48,1.25,0],[.56,1.5,0]],[.24,.155,.13],t),me(i,[[.44,.96,0],[.585,1.22,0],[.655,1.42,0]],[.12,.09,.06],n),gt(i,t,[.62,1.62,0],[.24,.2,.19]),gt(i,n,[.83,1.545,0],[.16,.105,.115],[0,0,-.18]),gt(i,gs,[.975,1.555,0],[.045,.045,.055]);for(let r of[-1,1]){Kr(i,.7,1.665,r*.155,.065,r>0?.35:$e-.35),gt(i,t,[.47,1.72,r*.25],[.075,.065,.165],[r*-.35,0,0]),gt(i,15775644,[.5,1.735,r*.26],[.045,.045,.115],[r*-.35,0,0]),me(i,[[.57,1.78,r*.08],[.45,2,r*.2],[.5,2.26,r*.27],[.62,2.42,r*.22]],[.042,.038,.03,.016],s),me(i,[[.47,1.95,r*.17],[.62,2.06,r*.2],[.7,2.18,r*.19]],[.03,.026,.014],s,{seg:10}),me(i,[[.47,2.16,r*.25],[.36,2.3,r*.3],[.33,2.42,r*.29]],[.028,.022,.012],s,{seg:10});for(let[a,o]of[[.26,.8],[-.46,.84]])me(i,[[a,o,r*.14],[a-.02,.5,r*.15],[a+.02,.1,r*.15]],[.105,.058,.045],t),i.add(F.cyl(.05,.06,.09,10),gs,{p:[a+.025,.045,r*.15]});for(let[a,o]of[[-.38,1.08],[-.2,1.13],[0,1.13],[-.3,.96],[-.1,.99],[.12,1.04],[-.48,.95]]){let l=Math.sqrt(Math.max(0,1-((a+.1)/.56)**2-((o-.92)/.32)**2));gt(i,n,[a,o,r*.27*l],[.035,.032,.014])}}return gt(i,n,[-.66,1.02,0],[.1,.13,.08],[0,0,.5]),gt(i,e,[-.63,1.08,0],[.09,.12,.085],[0,0,.5]),Cn(i,-.5)}function cM(){let i=new Qt,t=9394740,e=7159844,n=15846816;gt(i,t,[0,.5,-.05],[.33,.42,.3]),gt(i,n,[0,.46,.15],[.22,.29,.13]);for(let s of[-1,1])me(i,[[s*.22,.24,.02],[s*.46,.34,.28],[s*.35,.08,.42]],[.14,.11,.075],t),gt(i,n,[s*.36,.055,.5],[.1,.055,.15],[0,s*.3,0]),gt(i,t,[s*.45,1.1,.02],[.16,.17,.07]),gt(i,n,[s*.455,1.1,.055],[.1,.11,.04]),gt(i,n,[s*.13,1.17,.3],[.17,.18,.12]),Kr(i,s*.135,1.17,.405,.068,s*.15),i.add(F.tube([[s*.06,1.3,.39],[s*.14,1.335,.385],[s*.22,1.29,.36]],.014,8,!1,5),e),gt(i,gs,[s*.028,1.045,.475],[.014,.012,.012]);gt(i,t,[0,1.13,.02],[.41,.37,.35]),gt(i,n,[0,.98,.29],[.23,.155,.17]),i.add(F.tube([[-.11,.965,.445],[0,.91,.47],[.11,.965,.445]],.014,10,!1,5),8137248);for(let s of[-.07,0,.07])me(i,[[s,1.47,.05],[s*1.3,1.56,.06],[s*2.2,1.6,.1]],[.05,.035,.012],t,{seg:8,rad:8});return me(i,[[-.28,.75,.05],[-.48,.55,.2],[-.4,.38,.42]],[.095,.08,.065],t),gt(i,n,[-.39,.36,.46],[.085,.07,.08]),me(i,[[.28,.75,.05],[.52,.62,.22],[.46,.84,.42]],[.095,.08,.065],t),gt(i,n,[.455,.88,.44],[.08,.08,.08]),me(i,[[.36,.86,.5],[.5,.9,.54],[.64,1.02,.52],[.68,1.18,.48]],[.045,.08,.075,.03],16765502,{seg:14,rad:7}),gt(i,7030054,[.685,1.2,.475],[.025,.035,.025]),me(i,[[-.1,.2,-.3],[-.5,.12,-.38],[-.74,.4,-.32],[-.64,.72,-.28],[-.46,.64,-.26],[-.52,.5,-.24]],[.065,.06,.055,.05,.045,.04],t,{seg:36,rad:9}),Cn(i,-.12)}function hM(){let i=new Qt,t=3117008,e=2056864,n=16226874,s=ut.white;gt(i,t,[0,.62,0],[.4,.34,.31],[0,0,.35],6010088),gt(i,n,[.13,.53,0],[.31,.29,.275],[0,0,.35]),gt(i,t,[.24,1,0],[.29,.28,.27],[0,0,0],6010088),i.add(F.cone(.085,.3,14),16103214,{p:[.62,.97,0],r:[0,0,-$e/2-.1]}),Fn(i,[.5,.965,.062],[.72,.945,.02],.008,12155164);for(let[r,a]of[[.5,.13],[.15,.16],[-.2,.13]])me(i,[[.18,1.24,0],[.1-r*.05,1.33+r*.05,0],[.02-a*.6,1.34+r*.15,0]],[.045,.035,.012],e,{seg:8,rad:7});for(let r of[-1,1]){gt(i,s,[.36,.93,r*.215],[.11,.08,.05],[0,r*-.4,.2]),Kr(i,.36,1.045,r*.225,.068,r>0?.42:$e-.42);for(let[a,o]of[[0,.36],[1,.31],[2,.24]])gt(i,[e,2784448,8177390][a],[-.1+a*.05,.6+a*.075,r*(.285+a*.012)],[o,.09,.05],[0,0,.42]);Fn(i,[.03,.34,r*.1],[.06,.05,r*.1],.025,14251818);for(let a of[-.5,0,.5])vd(i,[.06,.04,r*.1],[.06+Math.cos(a)*.14,.025,r*.1+Math.sin(a)*.1],.022,14251818)}for(let[r,a]of[[-.09,.02],[.09,.02],[0,.09]])me(i,[[-.28,.46,r*.5],[-.52,.32+a,r],[-.78,.18+a,r*1.4]],[.09,.075,.055],a>.05?t:e,{seg:10,rad:8});return Cn(i,-.55)}var ci=ut.skin,Eo=14723192,x2=ut.skinDark;function uM(){let i=new Qt,t=[[-.12,.28,0],[-.22,.75,.02],[-.12,1.16,.05],[.18,1.34,.07],[.48,1.2,.06],[.58,.86,.04],[.46,.52,.04],[.26,.28,.05]];return i.add(F.slab([[-.2,.3],[-.26,.75],[-.14,1.18],[.18,1.36],[.5,1.22],[.6,.86],[.47,.5],[.3,.22],[.12,.06],[-.08,.1]],.14,.05),ci,{p:[0,0,-.04]}),me(i,t,[.06,.07,.095,.11,.11,.1,.085,.08],Eo,{seg:44,rad:12}),gt(i,Eo,[.1,.17,.05],[.2,.18,.12]),gt(i,12615509,[.14,.76,.055],[.3,.42,.05],[0,0,-.18]),me(i,[[.36,.45,.09],[.36,.75,.13],[.24,.98,.13],[.06,1.1,.1]],[.05,.075,.07,.035],Eo,{seg:20,rad:9}),gt(i,8012584,[.03,.62,.085],[.13,.16,.04]),gt(i,Eo,[-.13,.6,.11],[.09,.14,.09],[0,0,.1]),Cn(i,.1)}function dM(){let i=new Qt,t=15513996;me(i,[[0,-.55,0],[0,-.15,0],[0,.15,0]],[.21,.175,.2],ci),gt(i,ci,[0,.42,0],[.38,.4,.15]),gt(i,t,[.01,.4,.075],[.3,.32,.095]);for(let[e,n,s,r,a]of[[-.27,.7,.2,.42,.088],[-.09,.79,.06,.54,.093],[.1,.79,-.06,.5,.093],[.275,.68,-.22,.34,.08]]){let o=e-Math.sin(s)*r,l=n+Math.cos(s)*r;vd(i,[e,n-.12,0],[o,l,.02],a,ci,a*.88),Fn(i,[e,n,a*.45],[o,l-.02,a*.5],a*.62,t,a*.55,9);for(let c of[.36,.7])i.add(F.box(a*1.05,.013,.015),13208927,{p:[e-Math.sin(s)*r*c,n+Math.cos(s)*r*c,a*1.02],r:[0,0,s]})}return me(i,[[.2,.2,.03],[.44,.4,.08],[.6,.64,.09]],[.14,.12,.09],ci),i.add(F.tube([[.28,.6,.145],[.05,.5,.18],[-.24,.56,.145]],.012,12,!1,5),13208927),i.add(F.tube([[.1,.56,.17],[.04,.35,.172],[.13,.13,.145]],.012,12,!1,5),13208927),i.add(F.cyl(.235,.25,.26,20),13194556,{p:[0,-.62,0],top:15171418}),Cn(i,-.08)}function fM(){let i=new Qt;me(i,[[-.06,1.5,0],[-.03,1.2,0],[.03,.9,.02],[0,.62,0],[-.03,.36,-.01],[-.03,.17,0]],[.235,.21,.165,.17,.11,.12],ci,{seg:34,rad:18}),me(i,[[-.08,.13,0],[.12,.13,0],[.34,.1,0]],[.13,.125,.1],ci,{seg:14}),gt(i,ci,[.34,.085,0],[.17,.085,.17]);for(let t=0;t<5;t++){let e=.135-t*.068,n=.5-t*t*.011,s=t?.043-t*.002:.062;gt(i,ci,[n,s+.01,e],[s*1.5,s,s*.95]),gt(i,16507851,[n+s*.85,s*1.65,e],[s*.5,s*.3,s*.62],[0,0,-.5])}return gt(i,Eo,[.15,.92,.02],[.05,.1,.1]),i.add(F.cyl(.3,.285,.42,24),13194556,{p:[-.045,1.5,0],top:15171418}),i.add(F.cyl(.298,.298,.06,24),10239016,{p:[-.04,1.31,0]}),Cn(i,-.62)}function pM(){let i=new Qt;for(let t of[-1,1])Rn(i,[t*.56,0,0],[0,t*.1,0],e=>{gt(e,ci,[0,0,-.06],[.5,.52,.22]),gt(e,16777215,[0,0,.06],[.38,.4,.2]),gt(e,7028511,[-t*.05,-.01,.2],[.23,.26,.085]),gt(e,10117686,[-t*.05,-.11,.235],[.15,.12,.055]),gt(e,gs,[-t*.05,0,.25],[.12,.14,.055]),gt(e,16777215,[-t*.05-.09,.11,.285],[.06,.07,.03]),gt(e,16777215,[-t*.05+.08,-.1,.285],[.032,.036,.02]),e.add(F.tube([[-.42,.1,.1],[-.26,.35,.17],[0,.44,.19],[.26,.35,.17],[.42,.1,.1]],.036,20,!1,7),gs);for(let[n,s]of[[.35,.14],[.65,.16],[.95,.14]])me(e,[[t*Math.cos(n)*.4,Math.sin(n)*.43,.16],[t*Math.cos(n)*(.4+s),Math.sin(n)*(.43+s)+.03,.2]],[.026,.008],gs,{seg:4,rad:6});me(e,[[-.38,.62,.06],[0,.76,.1],[.38,.62,.06]],[.03,.06,.03],ut.hair,{seg:14,rad:8})});return Cn(i)}var Jc=(i={})=>Xn({plain:!0,top:15778378,bottom:13194556,seed:3,arms:[0,0,-1.02,1.02],...i});function mM(){let i=Jc(),t=new ce;return t.add(i.userData.hairMesh),t}function gM(){let i=Jc(),t=new ce,e=new Qt;return e.add(F.cyl(.085,.12,.2,16),ci,{p:[0,-.04,0]}),t.add(i.userData.head),i.userData.head.position.set(0,0,0),t.add(e.build({outline:.012})),t}function xM(){let i=new Qt,t=11,e=()=>(t=t*16807%2147483647,t/2147483647);i.add(F.cyl(.86,.7,.12,36),13211472,{p:[0,0,0],s:[1,1,.76],top:15123068}),i.add(F.torus(.86,.045,36),11041340,{p:[0,.07,0],r:[$e/2,0,0],s:[1,.76,1]}),gt(i,15788754,[0,.12,0],[.56,.27,.4]);for(let n=0;n<74;n++){let s=n*2.4,r=Math.sqrt((n+.5)/74),a=Math.cos(s)*r*.66,o=Math.sin(s)*r*.48,l=.08+.34*Math.sqrt(1-r*r*.92),c=e()*6.28,h=.17+e()*.1,u=Math.cos(c)*h,d=Math.sin(c)*h,f=.05+e()*.08;me(i,[[a-u,l-.02,o-d],[a-d*.25,l+f,o+u*.25],[a+u,l+.01,o+d]],[.012,.03,.034],n%3?16776690:16052184,{seg:7,rad:6}),gt(i,n%4?15913806:14271039,[a+u*1.12,l+.02,o+d*1.12],[.056,.042,.045],[0,-c,0])}return Cn(i,0,.22,Un,.009)}function _M(){let i=new Qt,t=(e,n)=>{let s=new yi(1,1,e,60,30),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),h=l/e+.5,u=Math.atan2(c,o),d=Math.hypot(o,c)<.5,f=1+.17*Math.pow(Math.abs(Math.cos(u*5)),5),p=n?.215*(.8+.2*Math.min(1,(1-h)*3))*Math.min(1,.35+h*3.2):.21*Math.pow(Math.sin($e*(.1+h*.8)),.55)*(1.12-h*.34),_=d?0:p*f;r.setXYZ(a,Math.cos(u)*_+.16*Math.sin(h*$e)*(n?0:1),l,Math.sin(u)*_)}return s.computeVertexNormals(),s};return Rn(i,[-.1,.36,-.14],[0,.12,$e/2-.3],e=>{e.add(t(1.7),5082933,{top:8239178}),me(e,[[0,.83,0],[.02,.98,0],[.1,1.08,0]],[.06,.042,.05],7178810,{seg:8})}),Rn(i,[.24,.2,.34],[0,-.55,-$e/2],e=>{e.add(t(.72,!0),5082933,{top:7187010})}),Rn(i,[.24,.2,.34],[0,-.55,0],e=>{e.add(F.cyl(.185,.185,.02,30),16054492,{p:[.372,0,0],r:[0,0,$e/2]});for(let n=0;n<6;n++)gt(e,13227930,[.386,Math.cos(n*1.047)*.095,Math.sin(n*1.047)*.095],[.008,.038,.026],[n*1.047,0,0])}),Cn(i,0,.1)}function yM(){let i=new Qt;i.add(Ks(.6),12049524,{p:[0,.62,0],s:[1,.92,1],top:14282908});let t=new Qt;bo(t,.63,.5,-.1,2.3,.12,2.2,10473048,13035135,.03),bo(t,.645,-1.4,-.05,2.2,.2,2.3,9421900,12378224,.03),bo(t,.66,2.7,-.05,2.3,.2,2.3,9421900,11983978,.03);for(let[n,s]of[[-.75,.34],[.95,.4],[2.3,.36],[3.7,.36]])bo(t,.75,n,s,1.75,.62,2.5,6267452,9685072,.05);let e=new Kt().makeTranslation(0,.62,0);for(let n of t.parts)n.applyMatrix4(e),i.parts.push(n);return i.add(F.cyl(.15,.17,.14,14),15331528,{p:[0,.02,0]}),Cn(i,0,.12)}function vM(){let i=new Qt,t=(e,n,s,r)=>Rn(i,e,n,a=>{a.add(F.lathe([[.012,0],[.05,.1],[.12,.45],[.18,.85],[.205,1.05],[.17,1.16],[.06,1.2],[.001,1.2]],22),r,{top:16752714});for(let[o,l,c]of[[.35,.4,1.1],[.55,1.4,.9],[.72,.2,1.3],[.88,1.2,1],[1,.5,.8]]){let h=.012+.168*Math.pow(o/.88,.95)+.008;a.add(F.tube([0,.5,1].map(u=>[Math.cos(l+u*c)*h,o,Math.sin(l+u*c)*h]),.01,8,!1,5),13130772)}for(let o=0;o<7;o++){let l=o*.9,c=.1+o%3*.09,h=.42+o%2*.13;me(a,[[0,1.16,0],[Math.cos(l)*c*.5,1.16+h*.55,Math.sin(l)*c*.5],[Math.cos(l)*c*1.7,1.16+h,Math.sin(l)*c*1.7]],[.028,.02,.014],5216821,{seg:8,rad:6});for(let u=0;u<5;u++){let d=.4+u*.15;gt(a,u%2?7124292:5216821,[Math.cos(l)*c*1.7*d*d+(u%2?.045:-.045),1.16+h*d,Math.sin(l)*c*1.7*d*d],[.065,.05,.035],[0,l,.5])}}},s);return t([-.55,.2,-.2],[0,.25,-1.28],.95,15230490),t([-.5,.56,-.05],[0,-.05,-1.62],.95,15758368),t([-.42,.18,.3],[0,-.32,-1.5],1,16022820),Cn(i,-.1,.28)}function MM(){let i=new Qt;gt(i,15984838,[0,.58,0],[.53,.42,.53]);for(let n=0;n<46;n++){let s=1-n/46*.92,r=Math.sqrt(1-s*s),a=n*2.39996,o=.135+n%3*.022,l=Math.cos(a)*r*.52,c=Math.sin(a)*r*.52,h=.58+s*.42;gt(i,15786682,[l,h,c],[o,o,o],[0,0,0],16776690);for(let u=0;u<3;u++)gt(i,16775914,[l*1.13+Math.cos(u*2.1+n)*.06,h+.07*s+.045,c*1.13+Math.sin(u*2.1+n)*.06],[.062,.058,.062])}let t=new Qt;for(let n=0;n<7;n++)bo(t,.72,n*.898+.2,.3+n%2*.12,1.15,.85,2.5,n%2?6267452:5214518,10341208,.05);let e=new Kt().makeTranslation(0,.56,0);for(let n of t.parts)n.applyMatrix4(e),i.parts.push(n);return i.add(F.cyl(.15,.17,.16,14),14937280,{p:[0,-.02,0]}),Cn(i,0,.16)}var li=(i,t={})=>{let e=new Qt;return i(e),e.build({outline:.011,material:Un,...t})},_d=[0,-.36,.02],yd={mother(){let i=Xn({plain:!0,girl:!0,adult:!0,top:9396144,bottom:8011100,skirt:!0,seed:5,arms:[-.98,-.98,.2,-.2]});return i.userData.body.add(li(t=>{t.add(F.cyl(.27,.2,.07,26),13211472,{p:[0,.6,.36],top:15123068}),t.add(F.torus(.27,.02,28),11041340,{p:[0,.635,.36],r:[$e/2,0,0]}),gt(t,16775920,[0,.63,.36],[.2,.05,.2])})),i},father(){let i=Xn({plain:!0,adult:!0,moustache:!0,top:5216858,bottom:5916210,seed:3});return i.userData.look("happy"),i},"younger-sibling"(){let i=Xn({plain:!0,top:8176202,bottom:4159424,seed:11,arms:[-.3,0,-.5,2.45]});return i.userData.look("happy"),i},"older-sibling"(){return Xn({plain:!0,girl:!0,top:15226698,bottom:15775292,skirt:!0,hat:"ribbon",seed:5,arms:[0,0,-.55,.55]})},aunt(){let i=Xn({plain:!0,girl:!0,adult:!0,long:!0,top:15765416,bottom:4165514,skirt:!0,seed:5,arms:[0,-.95,-.35,-.1]});return i.userData.body.add(li(t=>{t.add(F.tube([[.1,.4,.3],[.13,.62,.32],[.24,.66,.32],[.34,.62,.32],[.37,.4,.3]],.018,18),9067816),t.add(F.rbox(.36,.27,.16,.05),14463594,{p:[.235,.29,.31]});for(let e of[.22,.29,.36])t.add(F.box(.34,.022,.012),11032622,{p:[.235,e,.396]})})),i},artist(){let i=Xn({plain:!0,girl:!0,long:!0,adult:!0,hat:"beret",top:16052194,bottom:4159424,apron:14241852,shoes:5913124,seed:5,arms:[-1.05,-1.25,0,.62]}),t=i.userData;t.arms[1].add(li(s=>{Rn(s,_d,[$e/2+.5,0,0],r=>{Fn(r,[0,-.1,0],[0,.24,0],.016,12684101),Fn(r,[0,.24,0],[0,.3,0],.021,ut.metal),me(r,[[0,.3,0],[0,.36,0],[0,.41,0]],[.024,.03,.006],15223354,{seg:6,rad:8})})})),t.arms[0].add(li(s=>{Rn(s,[.03,-.4,.05],[$e/2-.35,0,.15],r=>{r.add(F.cyl(.21,.21,.03,26),14263642,{s:[1.15,1,.9],top:15779972}),[15223354,16765502,4163781,5941064,16777215].forEach((a,o)=>gt(r,a,[Math.cos(o*.95+1.9)*.14,-.025,Math.sin(o*.95+1.9)*.12],[.042,.022,.042]))})}));let e=li(s=>{for(let r of[-1,1])Fn(s,[r*.3,0,.12],[r*.06,1.62,0],.028,11104303);Fn(s,[0,0,-.45],[0,1.55,-.02],.028,9395498),s.add(F.rbox(.76,.05,.1,.02),12156991,{p:[0,.62,.1]}),s.add(F.rbox(.74,.62,.05,.02),16775920,{p:[0,.96,.08]}),s.add(F.box(.64,.52,.02),11132656,{p:[0,.96,.105]}),s.add(F.slab([[-.32,0],[-.17,.2],[-.02,.06],[.13,.24],[.32,.03],[.32,-.08],[-.32,-.08]],.02),7051984,{p:[0,.86,.115]}),s.add(F.box(.64,.14,.022),8176202,{p:[0,.77,.118]}),gt(s,16765502,[.2,1.13,.12],[.06,.06,.012])});e.position.set(.72,0,.12),e.rotation.y=-.42;let n=new ce;return n.add(i,e),n.userData={...SM(t),tick:t.tick,height:t.height},n},"bread-seller"(){let i=Xn({plain:!0,girl:!0,adult:!0,hat:"scarf",top:5812425,bottom:8014378,skirt:!0,apron:16774108,shoes:5913124,seed:5,arms:[-.98,-.98,0,0]});return i.userData.body.add(li(t=>{t.add(F.rbox(.74,.05,.36,.02),11104303,{p:[0,.57,.42]});for(let[e,n,s,r]of[[0,.24,.74,.03],[0,.6,.74,.03],[-.36,.42,.03,.36],[.36,.42,.03,.36]])t.add(F.rbox(s,.08,r,.012),12684101,{p:[e,.61,n]});Rn(t,[-.2,.68,.42],[0,.25,0],e=>{e.add(F.rbox(.2,.17,.27,.05),14256698,{top:15906663}),e.add(F.rbox(.16,.14,.02,.009),16772292,{p:[0,0,.135]})});for(let[e,n]of[[.03,.34],[.03,.51],[.2,.34],[.2,.51]]){gt(t,14256698,[e,.655,n],[.088,.066,.08],[0,0,0],16171642);for(let s of[-.03,.03])Fn(t,[e+s-.015,.722,n+.02],[e+s+.015,.722,n-.02],.006,16774096)}})),i},cook(){let i=Xn({plain:!0,adult:!0,hat:"chef",top:16775920,bottom:4871784,apron:15789280,shoes:3351580,seed:3,arms:[-.95,-1.05,.05,-.1]}),t=i.userData;return t.look("happy"),t.body.add(li(e=>{for(let n of[-1,1])gt(e,14237743,[n*.06,.82,.14],[.065,.045,.035],[0,0,n*.45]);gt(e,11021344,[0,.82,.155],[.025,.028,.025]),Rn(e,[0,.62,.44],[.32,0,0],n=>{n.add(F.lathe([[.001,-.13],[.13,-.11],[.24,-.03],[.29,.05],[.27,.05],[.21,-.01],[.001,-.02]],28),3949644,{top:6976638});for(let s=0;s<17;s++){let r=s*2.4,a=Math.sqrt(s/17)*.2;gt(n,[7124292,16022820,16774084,15223354][s%4],[Math.cos(r)*a,.02+(1-a*4)*.03,Math.sin(r)*a],[.05,.035,.04],[0,r,.3])}for(let s of[-1,1])n.add(F.torus(.05,.016,12),3949644,{p:[s*.32,.05,0],r:[$e/2,0,0]})})})),t.arms[1].add(li(e=>{Rn(e,_d,[$e/2+.75,0,0],n=>{Fn(n,[0,-.02,0],[0,.36,0],.017,12684101),n.add(F.rbox(.12,.13,.02,.009),ut.metal,{p:[0,.41,0]})})})),i},florist(){let i=Xn({plain:!0,girl:!0,adult:!0,top:16769162,bottom:5210037,apron:5941064,shoes:5913124,seed:5,arms:[-1.02,-.95,.3,-.3]});return i.userData.body.add(li(t=>{Rn(t,[.02,.52,.36],[.42,0,-.14],e=>{e.add(F.cone(.25,.46,20),16774108,{p:[0,-.02,0],r:[$e,0,0],top:16767454}),e.add(F.torus(.09,.022,14),15223402,{p:[0,-.1,0],r:[$e/2,0,0]});for(let n=0;n<10;n++){let s=n*.628;gt(e,n%2?6267452:8176202,[Math.cos(s)*.24,.23,Math.sin(s)*.21],[.085,.11,.03],[0,-s+$e/2,0])}[[0,.33,.05,15749754],[-.16,.29,.1,16765502],[.16,.29,.1,16775920],[0,.26,.2,16747098],[-.1,.4,-.08,16775920],[.12,.4,-.08,11893456],[-.2,.31,-.06,11893456],[.21,.31,-.06,15749754]].forEach(([n,s,r,a])=>{for(let o=0;o<6;o++){let l=o*1.047;gt(e,a,[n+Math.cos(l)*.055,s+Math.sin(l)*.055,r+.02],[.045,.045,.028])}gt(e,16098851,[n,s,r+.045],[.034,.034,.022])})})})),i},fisherman(){let i=Xn({plain:!0,adult:!0,hat:"straw",top:4159424,bottom:7035452,seed:3,arms:[-.4,-.85,-.42,.75]}),t=i.userData;return t.arms[1].add(li(e=>{Rn(e,_d,[.85,0,-.95],n=>{me(n,[[0,-.22,0],[0,.5,0],[0,1,-.02],[0,1.35,-.1]],[.026,.021,.015,.008],13673818,{seg:16,rad:8});for(let s of[.15,.5,.85])n.add(F.cyl(.026,.026,.025,8),9067816,{p:[0,s,0]})})})),t.arms[0].add(li(e=>{Fn(e,[0,-.36,.02],[0,-.52,.03],.006,16183264),Rn(e,[0,-.72,.03],[0,.5,0],n=>{gt(n,15764026,[0,0,0],[.1,.2,.06],[0,0,0],16761962),n.add(F.slab([[0,0],[-.12,-.15],[0,-.11],[.12,-.15]],.03,.008),14245930,{p:[0,-.16,0]});for(let s of[-1,1])Kr(n,0,.1,s*.052,.025,s>0?0:$e);gt(n,14245930,[.1,-.02,0],[.04,.07,.015],[0,0,.5])})})),i}},SM=i=>({look:i.look,pose:i.pose,arms:i.arms,legs:i.legs,head:i.head,body:i.body}),Kc=i=>i in yd,bM={elephant:aM,tiger:oM,deer:lM,monkey:cM,bird:hM,ear:uM,hand:dM,leg:fM,eyes:pM,hair:mM,head:gM,"bean-sprouts":xM,"luffa-gourd":_M,cabbage:yM,carrot:vM,cauliflower:MM};function Qr(i){let t=new ce,e=new ce;if(t.add(e),t.name=i,yd[i]){let l=yd[i]();e.add(l),e.scale.setScalar(1/l.userData.height);for(let c=0;c<12;c++)l.userData.tick(c*.03,.2);return t.userData={tick:l.userData.tick,look:l.userData.look},_o(t,1.3)}let n=bM[i]();e.add(n);let s=new Mn().setFromObject(n,!0),r=s.getSize(new I),a=s.getCenter(new I),o=1/Math.max(r.x,r.y,r.z);return n.position.x-=a.x,n.position.y-=s.min.y,n.position.z-=a.z,e.scale.setScalar(o),_o(t)}var Pe=(i,t,e,n)=>({id:i,s:t,m:e,e:n}),Ai=[{id:"s",name:"Engrok Semai",short:"Semai",folder:"semai"},{id:"m",name:"Bahasa Melayu",short:"Melayu",folder:"malay"},{id:"e",name:"English",short:"English",folder:"english"}],Ri=[{id:"forest",s:"Menatang",m:"Haiwan",e:"Animals",show:"elephant",words:[Pe("monkey","row","monyet","monkey"),Pe("deer","rusak","rusa","deer"),Pe("bird","cep","burung","bird"),Pe("elephant","cig","gajah","elephant"),Pe("tiger","mergas","harimau","tiger")]},{id:"river",s:"Berog Eng",m:"Badan Saya",e:"My Body",show:"hand",words:[Pe("head","kui","kepala","head"),Pe("hair","sog","rambut","hair"),Pe("eyes","mat","mata","eyes"),Pe("ear","entag","telinga","ear"),Pe("hand","teg","tangan","hand"),Pe("leg","jug","kaki","leg")]},{id:"market",s:"Senubai",m:"Sayur-sayuran",e:"Vegetables",show:"carrot",words:[Pe("bean-sprouts","tugeh","taugeh","bean sprouts"),Pe("luffa-gourd","petulak","petola","luffa gourd"),Pe("cabbage","kubes","kubis","cabbage"),Pe("carrot","lubak ceher","lobak merah","carrot"),Pe("cauliflower","kubes bungak","kubis bunga","cauliflower")]},{id:"house",s:"Peringak",m:"Keluarga",e:"Family",show:"mother",words:[Pe("mother","amek","emak","mother"),Pe("father","apak","ayah","father"),Pe("younger-sibling","menang","adik","younger sibling"),Pe("older-sibling","tenek","kakak / abang","older sibling"),Pe("aunt","mok","mak cik","aunt")]},{id:"street",s:"Kerenjak",m:"Pekerjaan",e:"Occupation",show:"cook",words:[Pe("artist","pelukes","pelukis","artist"),Pe("bread-seller","mai jelwal ruti","penjual roti","bread seller"),Pe("cook","tukang bercet","tukang masak","cook"),Pe("florist","mai jelwal bungak","penjual bunga","florist"),Pe("fisherman","mai kek kak","nelayan","fisherman")]}],Qs=Ri.flatMap(i=>i.words),X0=Object.fromEntries(Qs.map(i=>[i.id,i])),q0=[..."abcdefghijklmnopqrstuvwxyz"];for(let i of["id","s","m","e"])if(new Set(Qs.map(t=>t[i])).size!==Qs.length||Qs.some(t=>!t[i]))throw new Error("a word is missing or used twice: "+i);var ge='stroke="#3a2413" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',Ue=(i,t="0 0 100 100")=>`<svg viewBox="${t}" aria-hidden="true">${i}</svg>`,qn={play:Ue('<g stroke-linejoin="round" stroke-linecap="round"><path d="M30 25 L72 50 L30 75 Z" fill="#3a2413" stroke="#3a2413" stroke-width="26"/><path d="M30 25 L72 50 L30 75 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="10"/></g>'),next:Ue('<g stroke-linejoin="round" stroke-linecap="round"><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#3a2413" stroke="#3a2413" stroke-width="20"/><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="5"/></g>'),again:Ue(`<path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#3a2413" stroke-width="21" stroke-linecap="round"/><path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#fffaf0" stroke-width="11" stroke-linecap="round"/><path d="M58 38 L88 40 L80 11 Z" fill="#fffaf0" ${ge}/>`),home:Ue(`<path d="M22 82 V46 H78 V82 Z" fill="#d9ad66" ${ge}/><path d="M42 82 V58 H58 V82" fill="#5b3a20" ${ge}/><path d="M8 51 L50 14 L92 51 L80 55 L50 32 L20 55 Z" fill="#fffaf0" ${ge}/>`),ear:Ue(`<path d="M27 45 C24 12 76 8 75 42 C74 60 60 60 59 76 C57 94 34 94 33 76" fill="#d59a6c" ${ge}/><path d="M39 46 C38 28 62 26 61 43 C60 54 49 53 50 64" fill="none" ${ge}/>`),on:Ue(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${ge}/><path d="M64 36 Q74 50 64 64 M76 25 Q94 50 76 75" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>`),off:Ue(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${ge}/><path d="M66 38 L88 62 M88 38 L66 62" stroke="#ffd2c4" stroke-width="9" stroke-linecap="round"/>`),full:Ue('<path d="M18 38 V18 H38 M62 18 H82 V38 M82 62 V82 H62 M38 82 H18 V62" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'),lock:Ue(`<path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" stroke="#3a2413" stroke-width="17"/><path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" stroke="#e8dcc0" stroke-width="8"/><rect x="20" y="44" width="60" height="44" rx="10" fill="#e0a83c" ${ge}/><circle cx="50" cy="62" r="6" fill="#3a2413"/><path d="M50 62 V74" ${ge}/>`),star:Ue(`<path d="M50 8 L62 37 L93 39 L69 59 L77 90 L50 73 L23 90 L31 59 L7 39 L38 37 Z" fill="var(--c,#ffc933)" ${ge}/>`),fish:Ue(`<path d="M66 50 L94 28 Q86 50 94 72 Z" fill="var(--f,#ef7d3c)" ${ge}/><path d="M6 52 Q32 14 72 50 Q32 88 6 52 Z" fill="var(--b,#c9d6c0)" ${ge}/><circle cx="26" cy="46" r="5" fill="#3a2413"/>`),bubu:Ue(`<path d="M16 50 L30 32 Q60 16 82 20 V80 Q60 84 30 68 Z" fill="#dcb26a" ${ge}/><path d="M30 34 V66 M46 26 V74 M63 22 V78 M20 50 H80 M30 40 Q56 30 80 34 M30 60 Q56 70 80 66" fill="none" stroke="#8a5d28" stroke-width="3.5"/><ellipse cx="83" cy="50" rx="9" ry="31" fill="#6b4526" ${ge}/><path d="M34 30 Q52 -6 68 20" fill="none" ${ge}/>`),basket:Ue(`<path d="M22 46 Q50 -14 78 46" fill="none" stroke="#3a2413" stroke-width="13"/><path d="M22 46 Q50 -14 78 46" fill="none" stroke="#c18b45" stroke-width="5"/><path d="M12 46 H88 L78 88 H22 Z" fill="#dcb26a" ${ge}/><path d="M17 60 H83 M20 74 H80 M34 46 L38 88 M50 46 V88 M66 46 L62 88" stroke="#8a5d28" stroke-width="3.5"/>`),hand:Ue('<path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 Z" fill="#c98a5c" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 C34 16 34 14 36 12 Z" fill="#c98a5c" stroke="#3a2413" stroke-width="4.5" stroke-linejoin="round"/>'),book:Ue(`<path d="M50 26 Q30 12 8 20 V80 Q30 72 50 86 Q70 72 92 80 V20 Q70 12 50 26 Z" fill="#fffaf0" ${ge}/><path d="M50 26 V86" ${ge}/><path d="M19 36 Q30 33 40 39 M19 51 Q30 48 40 54 M60 39 Q70 33 81 36 M60 54 Q70 48 81 51" fill="none" stroke="#c98a4a" stroke-width="5" stroke-linecap="round"/>`),find:Ue(`<path d="M62 62 L86 86" stroke="#3a2413" stroke-width="21" stroke-linecap="round"/><path d="M62 62 L86 86" stroke="#fffaf0" stroke-width="10" stroke-linecap="round"/><circle cx="42" cy="42" r="28" fill="#bfe9e4" ${ge}/><path d="M26 40 Q29 28 41 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`),close:Ue('<path d="M27 27 L73 73 M73 27 L27 73" stroke="#3a2413" stroke-width="24" stroke-linecap="round"/><path d="M27 27 L73 73 M73 27 L27 73" stroke="#fffaf0" stroke-width="13" stroke-linecap="round"/>'),back:Ue(`<path d="M86 38 H50 V18 L12 50 L50 82 V62 H86 Z" fill="#fffaf0" ${ge}/>`),quiz:Ue(`<path d="M14 16 H86 V70 H52 L34 90 V70 H14 Z" fill="#fffaf0" ${ge}/><path d="M38 36 C38 22 64 22 63 37 C62 46 51 45 51 54" fill="none" stroke="#c2452d" stroke-width="9" stroke-linecap="round"/><circle cx="51" cy="63.5" r="5" fill="#c2452d"/>`),abc:Ue(`<rect x="8" y="24" width="84" height="56" rx="12" fill="#fffaf0" ${ge}/><path d="M41 45 C35 38 21 41 21 55 C21 69 36 70 41 61 M41 42 V68" fill="none" stroke="#c2452d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M57 34 V68 M57 53 C62 40 79 42 79 55 C79 69 62 71 57 61" fill="none" stroke="#2b78b8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`),music:Ue(`<path d="M36 72 V22 L80 13 V62" fill="none" stroke="#3a2413" stroke-width="19" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="25" cy="73" rx="15" ry="12" fill="#fffaf0" ${ge}/><ellipse cx="69" cy="63" rx="15" ry="12" fill="#fffaf0" ${ge}/><path d="M36 72 V22 L80 13 V62" fill="none" stroke="#fffaf0" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`),nomusic:Ue('<g opacity=".55"><path d="M36 72 V22 L80 13 V62" fill="none" stroke="#3a2413" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="25" cy="73" rx="15" ry="12" fill="#3a2413"/><ellipse cx="69" cy="63" rx="15" ry="12" fill="#3a2413"/></g><path d="M14 14 L86 86" stroke="#3a2413" stroke-width="19" stroke-linecap="round"/><path d="M14 14 L86 86" stroke="#e4574a" stroke-width="10" stroke-linecap="round"/>'),map:Ue(`<path d="M8 26 L36 14 L64 26 L92 14 V74 L64 88 L36 76 L8 88 Z" fill="#cfe8a0" ${ge}/><path d="M36 14 V76 M64 26 V88" ${ge}/><path d="M64 26 L92 14 V74 L64 88 Z" fill="#9adbe0" ${ge}/><path d="M50 62 C36 46 36 28 50 28 C64 28 64 46 50 62 Z" fill="#e4574a" ${ge}/><circle cx="50" cy="41" r="5" fill="#fffaf0"/>`),tick:Ue('<path d="M18 52 L41 75 L84 27" fill="none" stroke="#3a2413" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 52 L41 75 L84 27" fill="none" stroke="#fffaf0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'),pick:Ue(`<rect x="6" y="20" width="40" height="60" rx="8" fill="#bfe9e4" ${ge}/><circle cx="26" cy="43" r="10" fill="#ffc933" ${ge}/><path d="M10 74 L24 58 L42 74" fill="#7cc24a" ${ge}/><rect x="56" y="16" width="38" height="17" rx="6" fill="#fffaf0" ${ge}/><rect x="56" y="41.5" width="38" height="17" rx="6" fill="#a7dc62" ${ge}/><rect x="56" y="67" width="38" height="17" rx="6" fill="#fffaf0" ${ge}/>`)};var Cd={};Fm(Cd,{debug:()=>wM,fx:()=>Fe,has:()=>tr,hush:()=>xs,isMuted:()=>To,mute:()=>Rd,sound:()=>Ad,start:()=>js,word:()=>_s});var xe,Qc,eh,jr,$0,Td,wd=!1,Z0=null,Md=null,Wi={ph:{},s:{},m:{},e:{}},bd=[],EM=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer},Sd=i=>new Promise((t,e)=>xe.decodeAudioData(EM(i),t,e));function Y0(i,t){let e=i.getChannelData(0),n=i.sampleRate,s=Math.max(1,n*.005|0),r=0;for(let f=0;f<e.length;f++)r=Math.max(r,Math.abs(e[f]));let a=f=>{let p=0;for(let _=f;_<f+s&&_<e.length;_++)p=Math.max(p,Math.abs(e[_]));return p>r*(t?.03:.012)},o=0,l=e.length-s;for(;o<l&&!a(o);)o+=s;for(;l>o&&!a(l);)l-=s;o=Math.max(0,o-n*.01|0),l=Math.min(e.length,l+n*.03|0);let c=xe.createBuffer(1,Math.max(1,l-o),n),h=c.getChannelData(0),u=r?Math.min(.85/r,t?5:1.5):1,d=n*.006;for(let f=0;f<h.length;f++)h[f]=e[o+f]*u*Math.min(1,f/d,(h.length-1-f)/(d*3));return c}function js(i){if(Md)return xe.state!=="running"&&xe.resume(),Md;xe=new(window.AudioContext||window.webkitAudioContext),xe.resume();let t=(s,r)=>{let a=xe.createGain();return a.gain.value=s,a.connect(r),a};Qc=t(1,xe.destination),eh=t(wd?0:1,Qc),jr=t(1e-4,eh),$0=t(.88,Qc),Td=t(.5,Qc);let e=window.FT_SOUNDS,n=[];for(let s in e.ph)n.push(Sd(e.ph[s]).then(r=>{Wi.ph[s]=Y0(r,e.own.ph.includes(s))}));for(let s of["s","m","e"])for(let r in e[s])n.push(Sd(e[s][r]).then(a=>{Wi[s][r]=e.own[s].includes(r)?Y0(a,!0):a}).catch(()=>{}));return i||Sd(e.music.d).then(s=>{Wi.music=s;let r=Z0=xe.createBufferSource();r.buffer=s,r.loop=!0,r.loopStart=e.music.start,r.loopEnd=e.music.start+e.music.len,r.connect(jr),r.start(0,r.loopStart),jr.gain.setTargetAtTime(Ed,xe.currentTime,1.2)}).catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden?xe.suspend():xe.resume()}),Md=Promise.all(n)}var Ed=.34;function J0(i){if(!Z0)return;let t=xe.currentTime,e=jr.gain;e.cancelScheduledValues(t),e.setTargetAtTime(Ed*.16,t,.05),e.setTargetAtTime(Ed,t+i+.35,.5)}function xs(){if(!xe)return;let i=xe.currentTime;bd.forEach(({s:t,g:e})=>{try{e.gain.setTargetAtTime(0,i,.006),t.stop(i+.04)}catch{}}),bd=[]}function K0(i,t=0){if(!i)return 0;let e=xe.createBufferSource(),n=xe.createGain();return e.buffer=i,e.connect(n),n.connect($0),e.start(xe.currentTime+t),bd.push({s:e,g:n}),i.duration}function Ad(i){if(!xe)return 0;xs();let t=K0(Wi.ph[i]);return J0(t),t}var tr=(i,t)=>t in window.FT_SOUNDS[i];function _s(i,t){if(!xe)return 0;xs();let e=K0(Wi[i][t],.05);return e&&J0(e),e}function Rd(i){wd=i,eh&&eh.gain.setTargetAtTime(i?0:1,xe.currentTime,.03)}var To=()=>wd;function Yn(i,t,e,n,{type:s="sine",to:r=i,mod:a=0}={}){let o=xe.currentTime+t,l=xe.createOscillator(),c=xe.createGain();l.type=s,l.frequency.setValueAtTime(i,o),l.frequency.exponentialRampToValueAtTime(r,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(n,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(Td),l.start(o),l.stop(o+e+.02),a&&Yn(i*2.76,t,e*.35,n*.3)}var jc;function th(i,t,e,n,s){if(!jc){jc=xe.createBuffer(1,xe.sampleRate,xe.sampleRate);let c=jc.getChannelData(0);for(let h=0;h<c.length;h++)c[h]=Math.random()*2-1}let r=xe.currentTime+i,a=xe.createBufferSource(),o=xe.createBiquadFilter(),l=xe.createGain();a.buffer=jc,a.loop=!0,o.type="bandpass",o.Q.value=.8,o.frequency.setValueAtTime(n,r),o.frequency.exponentialRampToValueAtTime(s,r+t),l.gain.setValueAtTime(e,r),l.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(o),o.connect(l),l.connect(Td),a.start(r),a.stop(r+t)}var TM={tap:()=>Yn(392,0,.14,.4,{mod:1}),open:()=>{th(0,.2,.16,700,2200),[523,784].forEach((i,t)=>Yn(i,t*.07,.25,.2,{mod:1}))},splash:()=>{th(0,.35,.45,1800,500),Yn(420,.02,.12,.2,{to:900}),Yn(520,.13,.1,.14,{to:1150})},small:()=>{th(0,.16,.2,1500,800),Yn(600,0,.08,.14,{to:1100})},in:()=>{th(0,.25,.3,900,400),[294,370].forEach((i,t)=>Yn(i,.1+t*.08,.25,.4,{mod:1}))},yes:()=>[587,740,880,1175].forEach((i,t)=>Yn(i,t*.09,.4,.34,{mod:1})),no:()=>{Yn(294,0,.2,.3,{mod:1}),Yn(247,.15,.28,.3,{mod:1})},star:()=>[880,1175,1480].forEach((i,t)=>Yn(i,t*.06,.4,.26,{mod:1})),win:()=>[[294,0],[370,.14],[440,.28],[587,.42],[440,.62],[587,.76],[740,.76],[880,.76]].forEach(([i,t])=>Yn(i,t,.6,.32,{mod:1}))};function Fe(i){xe&&xe.state==="running"&&TM[i]()}var wM=()=>({state:xe&&xe.state,ph:Object.fromEntries(Object.entries(Wi.ph).map(([i,t])=>[i,+t.duration.toFixed(2)])),words:["s","m","e"].map(i=>Object.keys(Wi[i]).length),music:Wi.music&&Wi.music.duration,musicGain:jr&&jr.gain.value});var Bd=location.search==="?test",Q0=(i,t)=>{if(Bd)return t;try{return JSON.parse(localStorage.getItem("myitd-"+i))??t}catch{return t}},RM=(i,t)=>{if(!Bd)try{localStorage.setItem("myitd-"+i,JSON.stringify(t))}catch{}},Ro=["s","m","e","x"].includes(Q0("lang","s"))?Q0("lang","s"):"s",Hn=(i,t=document)=>t.querySelector(i),am=Hn("#ui");function he(i,t="",e="",n=am){let s=document.createElement(i);return s.className=t,s.innerHTML=e,n&&n.append(s),s}function Te(i,t,e,n,s,r=e){let a=he("button",i,(t?`<i>${qn[t]}</i>`:"")+(e?`<span>${e}</span>`:""),n);return a.setAttribute("aria-label",r.replace(/<[^>]+>/g," ")),a.addEventListener("click",o=>{js(),ys=0,s(o,a)}),a}var sa=(i,t,e)=>(i.setAttribute("aria-label",t+" / "+e),he("span","cap",`${t}<br>${e}`,i),i),En=(i,t)=>`${i}<small>${t}</small>`;function dh(i){let t=Hn("b",i);t.style.fontSize="";let e=getComputedStyle(i),n=Math.min(i.clientWidth,innerWidth*(i.closest(".dock")?.7:1))-parseFloat(e.paddingLeft)-parseFloat(e.paddingRight);t.offsetWidth>n&&(t.style.fontSize=parseFloat(getComputedStyle(t).fontSize)*n/t.offsetWidth*.98+"px")}var Me=null,om=()=>{};function vs(i){return Me&&Me.remove(),Me=he("div","layer "+i),am.prepend(Me),i==="title"&&(he("div","ver","v"+5,Me),om()),Me}var kd=Hn("#view"),kn=new go({canvas:kd,antialias:!0,stencil:!0,powerPreference:"high-performance"});kn.shadowMap.enabled=!0;kn.shadowMap.type=Hs;kn.autoClear=!1;var wo=Math.min(devicePixelRatio||1,2),Ms=new ts,Bn=new an(34,1,.5,420),ta=H0(Ms),Ao=G0(Ms),lm=V0(16773754);Ms.add(lm);var Io=new ce;Ms.add(Io);var zd=[["younger-sibling",-1],["older-sibling",1]].map(([i,t])=>{let e=Qr(i);return e.userData.side=t,Io.add(e),e}),Nd=Qr("elephant");Io.add(Nd);var On=Jc();On.scale.setScalar(Mo.s);On.position.set(Ee.river[0]+Mo.x,oi(Ee.river[0],Ee.river[1]),Ee.river[1]+Mo.z);Ms.add(On);var sn=0,Xi=[],ys=0,zn=(i,t)=>{let e={end:sn+i,fn:t};return Xi.push(e),e},CM={io:i=>i*i*(3-2*i),out:i=>1-(1-i)**3,line:i=>i},Hd=(i,t,e,n="io")=>{let s={start:sn,end:sn+i,sec:i,step:t,fn:e,ease:CM[n]};return Xi.push(s),t(0),s},sh=i=>{i&&(Xi=Xi.filter(t=>!i.includes(t)))};function IM(){for(let i of Xi.slice())if(Xi.includes(i)&&(i.step&&i.step(i.ease(An((sn-i.start)/i.sec))),sn>=i.end)){let t=Xi.indexOf(i);t>=0&&Xi.splice(t,1),i.fn&&i.fn()}}var Ci=0,Zn="title",bn=null,$t=null,PM={forest:{y:1.95,w:10,h:6.6,up:.24},river:{y:2,w:8,h:5.9,up:.16},market:{y:1.55,w:8.4,h:5.9,up:.34},house:{y:1.5,w:8.9,h:5.6,up:.27},street:{y:1.45,w:9.6,h:5.8,up:.27}},LM={title:()=>({t:[Ee.river[0],ln(2,1.9,Ci),Ee.river[1]+.4],w:ln(11,6.4,Ci),h:6.6,d:[.04,.17,1]}),map:()=>({t:[0,0,ln(-3,1,Ci)],w:ln(58,53,Ci),h:47,d:[0,1.05,1]}),place:()=>{let i=PM[$t.p.id],t=$t.mode==="find",[e,n]=$t.at,s=i.h*(t?1.17:1.06);return{t:[e,i.y+(t?-.3:.12),n-.3],w:i.w,h:s,d:[0,i.up+Ci*.12,1]}}};function DM(){let i=LM[Zn](),t=ln(32,42,Ci),e=Math.tan(t*Math.PI/360);return{t:new I(...i.t),d:new I(...i.d).normalize(),dist:Math.max(i.h/2/e,i.w/2/(e*Bn.aspect)),fov:t}}function Vd(i,t){let e=DM();(!bn||t)&&(bn={t:e.t.clone(),d:e.d.clone(),dist:e.dist,fov:e.fov});let n=1-Math.exp(-i*3.4);bn.t.lerp(e.t,n),bn.d.lerp(e.d,n).normalize(),bn.dist+=(e.dist-bn.dist)*n,bn.fov+=(e.fov-bn.fov)*n,Bn.position.copy(bn.t).addScaledVector(bn.d,bn.dist),Bn.lookAt(bn.t),Math.abs(Bn.fov-bn.fov)>.01&&(Bn.fov=bn.fov,Bn.updateProjectionMatrix()),Bn.updateMatrixWorld(),ta.far(bn.dist)}var Ud=(i,t,e,n=0)=>{i.position.set(t,oi(t,e),e),i.rotation.y=n};function Yi(){if(Io.visible=Zn==="title"&&Me&&(Me.classList.contains("title")||Me.classList.contains("end")),Zn==="title"){let t=ln(3,1.75,Ci);zd.forEach(e=>{Ud(e,Ee.river[0]+e.userData.side*t,Ee.river[1]+.8,-e.userData.side*.15),e.scale.setScalar(e.userData.side<0?2:2.3)}),Ud(Nd,Ee.river[0],Ee.river[1]-.1,.5),Nd.scale.setScalar(2.3)}On.visible=!!$t;let i=$t?$t.at:Ee.river;ta.light(i[0],i[1])}function cm(){let i=innerWidth,t=innerHeight;kn.setPixelRatio(wo),kn.setSize(i,t,!1),Bn.aspect=nr.aspect=i/t,Ci=An((1.3-Bn.aspect)/.7),Bn.updateProjectionMatrix(),nr.updateProjectionMatrix(),Yi(),Vd(0,!0),document.querySelectorAll(".card").forEach(dh)}var fh=new ts,nr=new an(24,1,.1,60),qi=new ce,ea=new ce;nr.position.z=12;fh.add(qi);qi.add(ea);fh.add(new os(16777215,12169354,1.8));{let i=new ls(16774360,2.3);i.position.set(3,6,6),fh.add(i)}var ph=new pe(new vi(2,2),new Tn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float a; void main(){ gl_FragColor=vec4(.10,.20,.19,a); }"}));ph.frustumCulled=!1;var hm=new ts;hm.add(ph);var ne=null,NM=()=>innerHeight>=innerWidth,Gd=()=>{let i=innerWidth,t=innerHeight,e=ne&&ne.low?62:24;return NM()?{x:i*.5,y:e+(t*.47-e)/2+16,w:i*.8,h:t*.47-e-30}:{x:i*.265,y:t*.5+e*.35,w:i*.41,h:t*.88-e}},UM=()=>2*nr.position.z*Math.tan(nr.fov*Math.PI/360)/innerHeight;function um(i,t,e){mh();let n=na[i]||(na[i]=Qr(i));n.userData.glow&&n.userData.glow.forEach(l=>{l.visible=!1}),n.position.set(0,0,0),n.rotation.set(0,0,0),n.scale.setScalar(1);let s=n.parent;ea.add(n),ea.position.set(0,0,0),qi.scale.setScalar(1),qi.rotation.set(0,0,0),qi.position.set(0,0,0),qi.updateMatrixWorld(!0);let r=new Mn().setFromObject(n),a=r.getCenter(new I),o=r.getSize(new I);return ea.position.copy(a).multiplyScalar(-1),ne={id:i,m:n,home:s,low:e,w:Math.max(o.x,Math.hypot(o.x,o.z)*.92),h:o.y+o.z*.2,k:0,yaw:0,spin:0,from:t||null,t0:sn},Hd(.5,l=>{ne&&ne.id===i&&(ne.k=l)},null,"out"),ne}function mh(){if(!ne)return;let{m:i,home:t}=ne;t&&t!==ea?t.add(i):ea.remove(i),ne=null,ph.material.uniforms.a.value=0}function FM(i){if(!ne)return;let t=Gd(),e=UM(),n=Math.min(t.w/ne.w,t.h/ne.h)*e,s=ne.from||{x:t.x,y:t.y+40,px:.4*n/e},r=ne.k,a=ln(s.x,t.x,r),o=ln(s.y,t.y,r),l=ln(s.px*e,n,r);qi.position.set((a-innerWidth/2)*e,(innerHeight/2-o)*e,0),qi.scale.setScalar(l),hi||(ne.yaw+=ne.spin*i,ne.spin*=Math.exp(-i*2.5),Math.abs(ne.spin)<1.2&&(ne.yaw+=(Math.round(ne.yaw/6.2832)*6.2832-ne.yaw)*(1-Math.exp(-i*1.6)))),qi.rotation.set(.12*r,ne.yaw+Math.sin((sn-ne.t0)*1.1)*.28*r,0),ph.material.uniforms.a.value=.62*r,ne.m.userData.tick&&ne.m.userData.tick(sn,i)}var er=he("div","say"),Id=he("div","hand",qn.hand);er.setAttribute("role","status");var ih=null,dm=0;function rh(i,t,e=2.6){ih=i?t:null,dm=sn+e,er.classList.toggle("on",!!i),i&&(er.innerHTML=i)}var Pd=new I,$n=i=>(Pd.copy(i).project(Bn),[(Pd.x+1)/2*innerWidth,(1-Pd.y)/2*innerHeight]),Fd=null,fm=0,cn=(i,t=3)=>{Fd=i,fm=t,ys=0},$i=i=>()=>{if(!i||!i.isConnected)return null;let t=i.getBoundingClientRect();return[t.left+t.width*.62,t.top+t.height*.6]},Co=i=>new I(i.position.x,i.position.y+i.userData.y+i.userData.s*.42,i.position.z),pm=i=>i.chip?$i(i.chip):()=>{if(!i.parent)return null;let t=$n(Co(i));return[An(t[0],30,innerWidth-60),An(t[1],60,innerHeight-90)]};function OM(){if(ih&&sn>dm&&rh(null),ih){let t=ih(),e=er.offsetWidth,n=er.offsetHeight;if(t){let s=Me&&Hn(".bar",Me),r=s?s.getBoundingClientRect().bottom+6:8,a=An(t[0]-e/2,8,innerWidth-e-8);er.style.transform=`translate(${a|0}px,${Math.max(r,t[1]-n-16)|0}px)`,er.style.setProperty("--tail",An((t[0]-a)/e*100,14,86)+"%")}}let i=Fd&&ys>fm?Fd():null;if(Id.classList.toggle("on",!!i),i){let t=Math.abs(Math.sin(sn*3.4));Id.style.transform=`translate(${i[0]-Id.offsetWidth*.4+t*7}px,${i[1]-6+t*12}px) rotate(-14deg)`}$t&&$t.p.id==="river"&&mm(),ia&&BM()}function BM(){let i=Hn("h2",Me).getBoundingClientRect().bottom+6,t=ia.map(({b:n,at:s})=>{let r=$n(new I(s[0],1,s[1])),a=innerHeight/2;return{b:n,w:n.offsetWidth+10,h:n.offsetHeight+12,x:innerWidth/2+(r[0]-innerWidth/2)*ln(1.12,1.3,Ci),y:a+(r[1]-a)*ln(1,1.9,Ci)}}),e=()=>{for(let n of t)n.x=An(n.x,n.w/2,innerWidth-n.w/2),n.y=An(n.y,i+n.h/2,innerHeight-n.h/2-4)};for(let n=0;n<120;n++){e();for(let s of t)for(let r of t){if(s===r)continue;let a=(s.w+r.w)/2-Math.abs(s.x-r.x),o=(s.h+r.h)/2-Math.abs(s.y-r.y);if(!(a<=0||o<=0))if(a<o){let l=s.x<r.x?-1:1;s.x+=l*a/2,r.x-=l*a/2}else{let l=s.y<r.y?-1:1;s.y+=l*o/2,r.y-=l*o/2}}}e();for(let n of t)n.b.style.left=n.x-n.w/2+5+"px",n.b.style.top=n.y-n.h/2+6+"px"}var nh={},na={},tn=null,ia=null;function Wd(i){if(nh[i])return nh[i];if(!tn){tn=new go({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),tn.setSize(220,220,!1),tn.sc=new ts,tn.sc.add(new os(16774374,10127962,1.7));let a=new ls(16773328,2.4);a.position.set(3,6,5),tn.sc.add(a),tn.cam=new an(22,1,.1,20)}let t=Qr(i);tn.sc.add(t);let e=new Mn().setFromObject(t),n=e.getCenter(new I),s=e.getSize(new I),r=Math.max(s.x,s.y)*2.75+s.z/2;return tn.cam.position.set(n.x,n.y+.2*r,n.z+r),tn.cam.lookAt(n),tn.render(tn.sc,tn.cam),nh[i]=tn.domElement.toDataURL(),tn.sc.remove(t),t.traverse(a=>a.geometry&&a.geometry.dispose()),nh[i]}var Xd=()=>{tn&&(tn.dispose(),tn.forceContextLoss(),tn=null)},ah=[.05,.085].map((i,t)=>{let e=xo(i,t?16763194:16774048);return e.transparent=!0,e.depthWrite=!1,e}),Od=xo(.0165,66051);Object.assign(Od,{transparent:!0,colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilRef:1,stencilZPass:Du});for(let i of ah)Object.assign(i,{stencilWrite:!0,stencilRef:1,stencilFunc:Nu});function kM(i){if(i.userData.glow)return;let t=i.userData.glow=[],e=[];i.traverse(n=>{n.userData.hull&&e.push(n)});for(let n of e)[Od,...ah].forEach(s=>{let r=new pe(n.geometry,s);r.raycast=()=>{},r.renderOrder=s===Od?1:2,n.add(r),t.push(r)})}function zM(i,t){var l;let e=N0[i.id],n=new ce,s=new ce,r=na[l=i.id]||(na[l]=Qr(i.id));r.position.set(0,0,0),r.rotation.set(0,0,0),kM(r),s.add(r),s.scale.setScalar(e.s),s.position.y=e.y,s.rotation.y=e.turn,n.add(s);let a=Kc(i.id),o=new pe(a?new Fs(e.s*.24,e.s*.55,4,8):new Be(Math.max(.62,e.s*.5),8,6),new nn({visible:!1}));return o.position.y=e.y+e.s*(a?.5:.4),o.userData.owner=n,n.add(o),n.userData={w:i,hold:s,hit:o,y:e.y,s:e.s,h:e,m:r,seed:e.x+e.z},Ud(n,t[0]+e.x,t[1]+e.z),Ms.add(n),n}function j0(i){if(i.chip){i.chip.classList.remove("shake"),i.chip.offsetWidth,i.chip.classList.add("shake");return}let t=i.userData;t.hop||(t.hop=!0,Hd(.5,e=>{t.hold.position.y=t.y+Math.abs(Math.sin(e*6.28))*.35*(1-e*.4)},()=>{t.hop=!1,t.hold.position.y=t.y},"line"))}var HM={hair:[-1,0],eyes:[-1,1],leg:[-1,2],head:[1,0],ear:[1,1],hand:[1,2]};function mm(){let i=(Me&&Hn(".plate, .bar",Me)||document.body).getBoundingClientRect(),t=Me&&Hn(".dock",Me),e=($t.mode==="find"?i.bottom:Math.max(i.bottom,60))+6,n=(t?t.getBoundingClientRect().top:innerHeight)-10,s=Math.min((n-e)/3-10,innerWidth*.25,190),r=$n(new I(On.position.x,1.5,On.position.z)),a=$n(new I(On.position.x,0,On.position.z)),o=$n(new I(On.position.x,Mo.s*1.5,On.position.z)),l=Math.min(innerWidth/2-s/2-8,(a[1]-o[1])*.34+s*.75),c=An((o[1]+a[1])/2,e+s*1.5+10,n-s*1.5-10),h=An((a[1]-o[1])/2.6,s+10,(n-e-s)/2),u="";for(let d of $t.things){let[f,p]=HM[d.userData.w.id],_=r[0]+f*l,m=c+(p-1)*h,x=fd[d.userData.w.id],y=$n(On.localToWorld(new I(...x)));d.chip.style.cssText=`width:${s}px;height:${s}px;left:${_-s/2}px;top:${m-s/2}px`,d.px=[_,m,s];let S=_-f*s*.48;u+=`<path d="M${S} ${m}L${y[0]} ${y[1]}" stroke="#3a2413" stroke-width="7"/><path d="M${S} ${m}L${y[0]} ${y[1]}" stroke="#fff3a0" stroke-width="3.5"/><circle cx="${y[0]}" cy="${y[1]}" r="7" fill="#ffc93a" stroke="#3a2413" stroke-width="3"/>`}$t.lines.innerHTML=u}function Ss(i){sa(Te("btn round small",To()?"nomusic":"music","",i,(t,e)=>{Rd(!To()),Hn("i",e).innerHTML=qn[To()?"nomusic":"music"]}),"Muzik","Music")}function bs(){Xi=[],xs(),mh(),hi=null,rh(null),cn(null),ia=null,lm.visible=!1,$t&&($t.things.forEach(i=>{i.parent&&Ms.remove(i)}),$t=null)}var sr=(i,t,e="back",n="Kembali",s="Back")=>(sa(Te("btn round small",e,"",he("div","corner l","",i),t),n,s),he("div","corner r","",i)),oh=i=>{i=i.slice();for(let t=i.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[i[t],i[e]]=[i[e],i[t]]}return i},gm=(i,t)=>Array.from({length:t},(e,n)=>`<i class="${n<i?"on":""}">${qn.star}</i>`).join("");function ra(){bs(),Zn="title";let i=vs("title");Yi(),he("div","logo",'<h1><img src="logo.png" alt="My IT Dictionary: My Indigenous Trilingual Dictionary" draggable="false"></h1>',i),pf(s=>{i.isConnected&&sa(Te("btn round small","home","",he("div","corner l","",i),()=>{Fe("tap"),s()}),"Semua","All games")});let t=he("div","menu","",i);Te("btn","quiz",En("Kuiz","Quiz"),t,()=>{Fe("tap"),Lo(ra)});let e=Te("btn go","play",En("Main","Play"),t,()=>{Fe("yes"),ir()});Te("btn","book",En("Kamus","Dictionary"),t,()=>{Fe("tap"),Po(0,ra)});let n=he("div","corner r","",i);sa(Te("btn round small","abc","",n,xm),"Huruf","Letters"),Ss(n),gf(s=>Te("btn round small","full","",n,s,"Full screen"),{big:"Skrin penuh<br>Full screen",small:"Skrin kecil<br>Small screen",names:"cap"}),cn($i(e),2.5)}function xm(){bs(),Zn="title";let i=vs("board");Yi(),he("h2","","Letter sounds",i);let t=he("div","letters","",i),e=0,n=q0.map(s=>Te(`letter ${"aeiou".includes(s)?"v":""}`,null,s,t,(r,a)=>{let o=++e;js().then(()=>{if(!(o!==e||!a.isConnected)){for(let l of t.children)l.classList.remove("lit");a.classList.add("lit","heard"),zn(Math.max(.45,Ad(s)),()=>{o===e&&a.classList.remove("lit")})}}),cn(null)},"letter "+s))[0];Ss(sr(i,ra)),cn($i(n),2)}var _m=i=>`<b>${i.s}</b><span>${i.m}</span><span>${i.e}</span>`;function ir(){bs(),Zn="map",Yi();let i=vs("map");he("h2","",En("Pilih tempat","Pick a place"),i),ia=Ri.map((n,s)=>{let r=Te("sign",null,"",i,()=>{Fe("tap"),qd(s)},`${n.s}, ${n.m}, ${n.e}`);return r.innerHTML=`<img alt="" src="${Wd(n.show)}">${_m(n)}`,{b:r,at:Ee[n.id]}}),Xd();let t=Te("sign qz",null,"",i,()=>{Fe("tap"),Lo(ir)},"Kuiz / Quiz");t.innerHTML=`<i>${qn.quiz}</i><b>Kuiz</b><span>Quiz</span>`,ia.push({b:t,at:[25,12]});let e=sr(i,ra,"home","Mula","Start");sa(Te("btn round small","book","",e,()=>{Fe("tap"),Po(0,ir)}),"Kamus","Words"),Ss(e),cn($i(ia[0].b),3.5)}function ym(i,t){bs();let e=Ri[i],n=Ee[e.id];Zn="place",$t={i,p:e,at:n,mode:t,things:[],seen:new Set},Yi();let s=vs("play");return e.id==="river"?($t.lines=document.createElementNS("http://www.w3.org/2000/svg","svg"),$t.lines.setAttribute("class","lines"),s.append($t.lines),$t.things=e.words.map(r=>{let a=Te("chip",null,"",s,()=>lh(o),"picture");a.innerHTML=`<img alt="" src="${Wd(r.id)}">`;let o={chip:a,userData:{w:r}};return o}),Xd()):$t.things=e.words.map((r,a)=>{let o=zM(r,n);return o.scale.setScalar(.01),zn(.35+a*.08,()=>Hd(.35,l=>o.scale.setScalar(Math.max(.01,l*(1+.4*Math.sin(l*3.14)))))),o}),s}function qd(i){let t=ym(i,"look"),e=sr(t,ir,"map","Peta","Map");sa(Te("btn round small","book","",e,()=>{Fe("tap"),Po(i,()=>qd(i))}),"Kamus","Words"),Ss(e),he("div","plate",_m($t.p),t),vm(1.6)}function vm(i){let t=$t.things.filter(e=>!$t.seen.has(e.userData.w.id));if(!t.length)return cn(null);cn(pm(t.reduce((e,n)=>(n.position?n.position.z:0)>(e.position?e.position.z:0)?n:e)),i)}function lh(i){if(!$t||ne||$t.lock)return;let t=i.userData.w;if(ys=0,js(),$t.mode==="find")return VM(i,t);Fe("open"),$t.seen.add(t.id),cn(null),Mm(i);let e=he("div","cards","",Me);Me.classList.add("open"),Yd(t,e);let n=Te("btn go","close",En("Tutup","Close"),he("div","row","",e),()=>gh());n.dataset.back="",cn($i(n),9)}function Mm(i,t){let e=i.userData.w,n;if(i.chip&&!i.px&&mm(),i.chip)n={x:i.px[0],y:i.px[1],px:i.px[2]*.7};else{let s=i.userData,r=$n(Co(i)),a=$n(Co(i).add(new I(0,1,0)));n={x:r[0],y:r[1],px:Math.max(8,r[1]-a[1])*s.s}}um(e.id,n,t)}function gh(){!$t||!ne||(xs(),sh($t.reading),Fe("small"),mh(),Me.classList.remove("open"),Hn(".cards",Me).remove(),vm(4))}function Yd(i,t,e=.45){let n=Ai.map((l,c)=>{let h=tr(l.id,i.id),u=Te(`card ${l.id} ${h?"":"mute"}`,null,"",t,()=>{sh(s.reading),r(c)},`${l.name}: ${i[l.id]}`);return u.innerHTML=`<em>${l.name}</em><b>${i[l.id]}</b>${h?`<i>${qn.on}</i>`:""}`,dh(u),u.style.animationDelay=c*.09+"s",u}),s=$t||we,r=l=>{if(n.forEach(u=>u.classList.remove("lit")),!n[l].isConnected)return 0;n[l].classList.add("lit");let c=_s(Ai[l].id,i.id)||0,h=zn(Math.max(.55,c),()=>n[l].classList.remove("lit"));return s.reading=[...s.reading||[],h],c};sh(s.reading),s.reading=[];let a=Ai.map((l,c)=>c).filter(l=>tr(Ai[l].id,i.id)),o=l=>{if(l>=a.length)return;let c=r(a[l]);s.reading.push(zn(c+.45,()=>o(l+1)))};return js().then(()=>{n[0].isConnected&&s.reading.push(zn(e,()=>o(0)))}),n}function Po(i,t){bs(),Zn="title";let e=vs("board words");Yi();let n=Ri[i],s=Ri.length,r=h=>{Fe("small"),Po((i+h+s)%s,t)};he("h2","",En("Kamus","Dictionary"),e);let a=he("div","bookrow","",e);Te("btn round","back","",a,()=>r(-1),"Page before");let o=he("div","book",`<h3><b>${n.s}</b> <span>${n.m}</span> <span>${n.e}</span><u>${i+1} / ${s}</u></h3>`,a);Te("btn round","next","",a,()=>r(1),"Next page");let l=he("div","table","",o);l.style.setProperty("--n",n.words.length),he("div","th","",l),Ai.forEach(h=>he("div","th "+h.id,h.name,l));let c=null;n.words.forEach(h=>{let u=Te("pic",null,"",l,()=>{_s("e",h.id)},h.e);u.innerHTML=`<img alt="" src="${Wd(h.id)}">`,Ai.forEach(d=>{let f=tr(d.id,h.id),p=Te(`cell ${d.id}`,null,"",l,()=>js().then(()=>{p.isConnected&&(c&&c.classList.remove("lit"),c=p,p.classList.add("lit"),zn(Math.max(.5,_s(d.id,h.id)||0),()=>p.classList.remove("lit")))}),`${d.name}: ${h[d.id]}`);p.innerHTML=`<span>${h[d.id]}</span>${f?`<i>${qn.on}</i>`:""}`})}),Xd(),Ss(sr(e,t))}var we=null,tm=-1,em=Object.fromEntries(Ai.map(i=>[i.id,i.short])),nm=null;function Lo(i){typeof i=="function"&&(nm=i),bs(),we=null,Zn="title";let t=vs("board quizmenu");Yi(),he("h2","",En("Kuiz","Quiz"),t),he("div","pickq","Pilih bahasa <small>Pick a language</small>",t);let e=he("div","langs","",t),n=[...Ai.map(a=>[a.id,a.short]),["x",En("Campur","Mix")]].map(([a,o])=>Te(`lang ${a} ${a===Ro?"on":""}`,"tick",o,e,(l,c)=>{Fe("tap"),Ro=a,RM("lang",a),n.forEach(h=>h.classList.toggle("on",h===c))})),s=he("div","games","",t),r=Te("game","pick",En("Pilih perkataan","Pick the word"),s,()=>{Fe("yes"),$d()});Te("game","find",En("Cari benda","Find the thing"),s,()=>{Fe("yes"),ch()}),Ss(sr(t,()=>(nm||ir)())),cn($i(r),3.5)}var Sm=()=>Ro==="x"?"sme"[Math.random()*3|0]:Ro,bm=(i,t)=>{we={kind:i,words:t,n:0,slips:0,miss:0,reading:[]}};function Em(i){let t=Te("btn go","next",En("Terus","Next"),he("div","row","",i),()=>{t.disabled||(t.disabled=!0,Fe("tap"),we.n++,we.miss=0,we.n>=we.words.length?Rm():we.kind==="pick"?wm():Am())});cn($i(t),3)}var Tm=()=>{we.miss&&we.slips++,Hn(".bar",Me).children[we.n].classList.add("on")};function $d(){bm("pick",oh(Qs).slice(0,5)),wm()}function wm(){bs(),Zn="title";let i=we.words[we.n],t=Sm(),e=vs("play open asking");Yi(),Ss(sr(e,Lo)),he("div","bar",gm(we.n,we.words.length),e),um(i.id,null,!0);let n=Ri.find(l=>l.words.includes(i)).words.filter(l=>l!==i),s=oh([i,...oh(n).slice(0,2)]),r=he("div","cards","",e);he("div","ask",En(`Apakah ini dalam bahasa <b class="${t}">${t==="e"?"Inggeris":em[t]}</b>?`,`What is this in ${t==="m"?"Malay":em[t]}?`),r);let a=!1,o=s.map((l,c)=>{let h=Te(`card ${t} opt`,null,"",r,()=>{if(!(a||h.disabled)){if(l!==i){h.disabled=!0,h.classList.add("bad"),we.miss++,Fe("no"),cn(we.miss>1?$i(o[s.indexOf(i)]):null,1);return}a=!0,cn(null),h.classList.add("good"),Tm(),Fe("yes"),ne.spin=7,zn(1.15,()=>{r.innerHTML="",Yd(i,r,.3),Em(r)})}},l[t]);return h.innerHTML=`<b>${l[t]}</b>`,dh(h),h.style.animationDelay=c*.08+"s",h})}function ch(){let i;do i=Math.random()*Ri.length|0;while(i===tm);tm=i,bm("find",oh(Ri[i].words).slice(0,5)),ym(i,"find"),Ss(sr(Me,Lo)),he("div","bar",gm(0,5),Me),he("div","dock","",Me),Am()}function Am(){let i=we.words[we.n],t=we.l=Sm(),e=tr(t,i.id),n=Hn(".dock",Me);mh(),Me.classList.remove("open","asking");let s=Hn(".cards",Me);s&&s.remove(),$t.lock=!1,xs(),sh(we.reading),cn(null),n.innerHTML=`<div class="tell"><i>${qn.find}</i>${En("Cari","Find")}</div>`;let r=Te(`card ${t} big ${e?"":"mute"}`,null,"",n,()=>{_s(t,i.id)},i[t]);r.innerHTML=`<em>${Ai.find(a=>a.id===t).name}</em><b>${i[t]}</b>${e?`<i>${qn.on}</i>`:""}`,dh(r),e&&zn(.5,()=>_s(t,i.id))}function VM(i,t){let e=we.words[we.n],n=we.l;if(t!==e){if(we.miss++,j0(i),tr(n,t.id)?_s(n,t.id):Fe("no"),rh(`<i>${qn.close}</i><b>${t[n]}</b>`,i.chip?()=>i.px&&[i.px[0],i.px[1]-i.px[2]/2]:()=>$n(new I(i.position.x,i.userData.y+i.userData.s*(Kc(t.id)?1.05:.9),i.position.z))),we.miss>=2){let s=$t.things.find(r=>r.userData.w===e);cn(pm(s),1.6)}return}$t.lock=!0,rh(null),cn(null),Tm(),xs(),Fe("yes"),i.chip||Ao.stars(i.position.x,i.userData.y+i.userData.s*.5,i.position.z,30),j0(i),zn(.55,()=>{Mm(i,!0),Me.classList.add("open","asking");let s=he("div","cards","",Me);Yd(e,s,.7),Em(s)})}function Rm(){let{kind:i,slips:t}=we,e=t<=1?3:t<=3?2:1;bs(),Zn="title";let n=vs("end");Yi(),zd.forEach(l=>l.userData.look("happy")),Fe("win");let s=he("div","stars",qn.star.repeat(3),n),r=he("div","row","",n);[...s.children].slice(0,e).forEach((l,c)=>zn(.5+c*.4,()=>{l.classList.add("on"),Fe("star")}));let[a,o]=Ee.river;Ao.stars(a,2.6,o+1,60),zn(.9,()=>Ao.stars(a-1.6,2.6,o+1,40)),zn(1.6,()=>Ao.stars(a+1.6,2.6,o+1,40)),zn(1.4,()=>{Te("btn","map",En("Peta","Map"),r,()=>{Fe("tap"),ir()}).dataset.back="";let l=Te("btn go","again",En("Lagi","Again"),r,()=>{Fe("tap"),i==="pick"?$d():ch()});cn($i(l),2.5)})}var im=new io,sm=new at,hi=null,GM=i=>{let t=Gd();return Math.abs(i.clientX-t.x)<t.w*.55&&Math.abs(i.clientY-t.y)<t.h*.55};kd.addEventListener("pointerdown",i=>{if(ys=Math.min(ys,.5),ne){hi={x:i.clientX,far:0,id:i.pointerId,hit:GM(i)};return}if(!$t)return;sm.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),im.setFromCamera(sm,Bn);let t=n=>{let s=$n(Co(n));return Math.hypot(s[0]-i.clientX,s[1]-i.clientY)};if($t.p.id==="river"){let n=$t.things.map(s=>{let r=$n(On.localToWorld(new I(...fd[s.userData.w.id])));return[Math.hypot(r[0]-i.clientX,r[1]-i.clientY),s]}).sort((s,r)=>s[0]-r[0])[0];n[0]<42&&lh(n[1]);return}let e=im.intersectObjects($t.things.map(n=>n.userData.hit)).map(n=>n.object.userData.owner).sort((n,s)=>t(n)-t(s))[0];e&&lh(e)});addEventListener("pointermove",i=>{if(!hi||!ne||i.pointerId!==hi.id)return;let t=i.clientX-hi.x;hi.x=i.clientX,hi.far+=Math.abs(t),ne.yaw+=t*.011,ne.spin=t*.4});addEventListener("pointerup",i=>{let t=hi;hi=null,t&&ne&&t.far<6&&(t.hit?ne.spin=5:$t&&$t.mode==="look"&&ne.k>.9&&i.target===kd&&gh())});addEventListener("pointercancel",()=>{hi=null});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("keydown",i=>{ys=0,i.key==="Escape"&&$t&&$t.mode==="look"&&gh()});addEventListener("resize",cm);var rm=0,Ld=0,Dd=0;function hh(){kn.clear(),kn.render(Ms,Bn),ne&&(kn.render(hm,nr),kn.clearDepth(),kn.render(fh,nr))}function uh(i){sn+=i,ys+=i,IM(),ta.tick(sn,i),Io.visible&&zd.forEach(e=>e.userData.tick(sn,i)),$t&&$t.p.id==="river"&&On.userData.tick(sn,i),Ao.tick(i),Vd(i),FM(i);let t=.5+.5*Math.sin(sn*3.6);if(ah[0].opacity=.65+.35*t,ah[1].opacity=.12+.5*t,$t)for(let e of $t.things){if(e.chip)continue;let n=e.userData;if(!ne||ne.m!==n.m){n.m.userData.tick&&n.m.userData.tick(sn,i);for(let r of n.m.userData.glow)r.visible=!ne;Kc(n.w.id)||(n.hold.rotation.y=n.h.turn+Math.sin(sn*.9+n.seed)*.12)}}OM()}function Cm(i){requestAnimationFrame(Cm);let t=(i-rm)/1e3||0;rm=i,uh(Math.min(t,.05)),hh(),t<.5&&++Dd>60&&(Ld+=t>.03?1:0,Dd>150&&(Ld>45&&(wo>.8?(wo=Math.max(.75,wo-.35),kn.setPixelRatio(wo),kn.setSize(innerWidth,innerHeight,!1)):ta.sun.castShadow?ta.sun.castShadow=!1:ta.lite()),Dd=60,Ld=0))}document.fonts.load("700 40px Readable").catch(()=>{}).then(()=>{cm(),ra(),uh(.016),hh(),requestAnimationFrame(Cm);let i=Hn("#load");i.style.opacity=0,setTimeout(()=>i.remove(),600)});Bd&&(window.__ft={step:i=>{for(let t=0;t<i;t+=.03)uh(.03);hh()},snap:()=>{Vd(0,!0),uh(.01),hh()},info:()=>kn.info.render,get room(){return $t},get quiz(){return we},get show(){return ne},get view(){return Zn},set lang(i){Ro=i},A:Cd,title:ra,map:ir,visit:qd,tap:lh,putBack:gh,list:Po,letters:xm,quizMenu:Lo,startPick:$d,startFind:ch,finish:Rm,project:$n,middle:Co,spot:Gd,PLACES:Ri,WORDS:Qs,BY_ID:X0,force:i=>{do ch();while($t.i!==i)}});om=of(()=>!!Me&&Me.classList.contains("title"));})();

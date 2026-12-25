(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const lc=n=>Math.floor(n/2),Yu=[{a:"ben",b:"ruong"},{a:"ben",b:"tre"},{a:"ruong",b:"cau"},{a:"ruong",b:"da"},{a:"da",b:"nhasan"},{a:"tre",b:"suoi"},{a:"suoi",b:"nhasan"},{a:"nhasan",b:"lau"},{a:"lau",b:"dai"},{a:"da",b:"dai",key:0},{a:"suoi",b:"thac",key:1},{a:"cau",b:"dai",key:3},{a:"nhasan",b:"dai",key:4},{a:"tre",b:"lau",key:5}],kf=["dai","thac","lau","nhasan"],Bf={0:"da",1:"suoi",3:"cau",4:"nhasan",5:"tre"},cc=4,zf=()=>({mode:"hill",path:["ben"],seen:["ben","ruong","tre","dai"],used:[],done:!1}),nn=n=>n.path[n.path.length-1],Ts=n=>cc+(n.used.includes(2)?1:0),Rs=n=>n.path.length-1+(n.used.includes(3)?1:0),hc=(n,t)=>Yu.find(e=>e.a===n&&e.b===t||e.a===t&&e.b===n),Ku=(n,t)=>t.key===void 0||n.used.includes(t.key),uc=n=>Yu.filter(t=>Ku(n,t)&&(t.a===nn(n)||t.b===nn(n))).map(t=>t.a===nn(n)?t.b:t.a),cr=(n,t)=>{n.seen.includes(t)||n.seen.push(t)};function Gf(n,t){const e=hc(nn(n),t);return n.done||!e||t===nn(n)?"far":Ku(n,e)?Rs(n)>=Ts(n)?"dark":(n.path.push(t),cr(n,t),uc(n).forEach(i=>cr(n,i)),t==="cau"&&cr(n,"dai"),"moved"):"blocked"}function Hf(n,t){if(n.done||n.used.includes(t))return"used";const e=Bf[t];return e&&e!==nn(n)?(cr(n,e),"hint"):t===3&&Rs(n)+2>Ts(n)?"spent":(n.used.push(t),uc(n).forEach(i=>cr(n,i)),"opened")}function Vf(n){return n.done||n.path.length<2?!1:(n.path.pop(),!0)}const co=n=>kf.includes(nn(n));function Wf(n){if(!n.done)return null;const t=nn(n);let e=-1;for(let i=1;i<n.path.length;i++){const s=hc(n.path[i-1],n.path[i])?.key;s!==void 0&&(e=s)}return e<0&&n.used.includes(2)&&Rs(n)>cc&&(e=2),{place:t,item:e,path:[...n.path],kind:e>=0?lc(e):t==="nhasan"?2:0}}const Xf=["wait","shop","porch","light","hang","open"],$f=()=>({mode:"plan",line:[],item:-1,tried:0,done:!1}),yr=n=>n.item===2?5:4;function dc(n){let t=!0,e="pier",i=!1,s=!1,r=!1;const a=()=>e==="pier"?"nhacho":e==="shop"?"xuong":"hien",o=(l,c)=>({ok:!1,at:l,why:c,place:a()});for(let l=0;l<n.line.length;l++){const c=n.line[l];if(c==="wait"){if(!t)return o(l,"already");t=!1}if(c==="shop"||c==="porch"){if(e!=="pier")return o(l,"moved");if(t&&n.item!==0)return o(l,"wet");e=c}if(c==="light"&&(i=!0),c==="hang"){if(e==="pier"&&n.item!==3)return o(l,"nopictures");if(e==="shop"&&!i&&n.item!==1&&n.item!==5)return o(l,"dark");s=!0}if(c==="open"){if(!s)return o(l,"bare");r=!0}}return n.item===4&&s&&(r=!0),r?{ok:!0,at:n.line.length,place:a()}:o(n.line.length,s?"late":"bare")}function qf(n,t,e=n.line.length){return n.done||n.line.includes(t)||n.line.length>=yr(n)?!1:(n.line.splice(Math.max(0,Math.min(e,n.line.length)),0,t),!0)}function Yf(n,t){const e=n.line.indexOf(t);return n.done||e<0?!1:(n.line.splice(e,1),!0)}function sh(n,t,e){const i=n.line.indexOf(t),s=i+e;return n.done||i<0||s<0||s>=n.line.length?!1:([n.line[i],n.line[s]]=[n.line[s],n.line[i]],!0)}function Kf(n,t){return n.done?!1:(n.item=n.item===t?-1:t,n.line.length>yr(n)&&(n.line.length=yr(n)),!0)}function Zf(n){const t=dc(n);if(!n.done||!t.ok)return null;const e=["ben2",...n.line.includes("light")&&t.place!=="xuong"?["xuong"]:[],...t.place==="nhacho"?["nhacho"]:n.item===0?["ngo",t.place]:[t.place]];return{place:n.item===1&&t.place==="xuong"&&!n.line.includes("light")?"tuong":t.place,item:n.item,path:e,kind:n.item>=0?lc(n.item):1}}const Zu=["ba","ban","em"],rh={ba:"ngoai",ban:"ga",em:"pho"},Jf={ba:1,ban:3,em:2},Ju=[{a:"ngoai",b:"ben"},{a:"ngoai",b:"dinh"},{a:"dinh",b:"ben"},{a:"dinh",b:"ga"},{a:"ga",b:"cauda"},{a:"cauda",b:"pho"},{a:"pho",b:"quan"},{a:"quan",b:"san"},{a:"ben",b:"quan",key:1},{a:"ben",b:"san",key:3},{a:"nhacu",b:"ngoai",key:4},{a:"nhacu",b:"dinh",key:4},{a:"nhacu",b:"cauda",key:4},{a:"truong",b:"dinh",key:5},{a:"truong",b:"cauda",key:5},{a:"truong",b:"ga",key:5}],Qf=["san","dinh","ben","cauda","quan","nhacu","truong"],jf=()=>({mode:"meet",place:null,item:-1,guide:null,pickup:null,done:!1}),no=(n,t)=>t==="nhacu"?n.item===4:t==="truong"?n.item===5:!0;function tp(n,t,e){const i=new Map([[t,null]]),s=[t];for(;s.length;){const r=s.shift();if(r===e){const a=[];for(let o=r;o;o=i.get(o)??null)a.unshift(o);return a}for(const a of Ju){if(a.key!==void 0&&a.key!==n.item)continue;const o=a.a===r?a.b:a.b===r?a.a:null;o&&!i.has(o)&&(i.set(o,r),s.push(o))}}return[]}const Qu=(n,t)=>Jf[t]+(n.item===2?1:0)+(n.item===0&&n.guide===t?1:0)+(n.pickup===t?1:0);function Mr(n){return Zu.map(t=>{const e=n.place&&no(n,n.place)?tp(n,rh[t],n.place):[rh[t]],i=Qu(n,t);return{who:t,way:e,walked:e.slice(0,i+1),short:Math.max(0,e.length-1-i)}})}const fc=n=>!!n.place&&no(n,n.place)&&Mr(n).every(t=>t.short===0);function ep(n,t){return n.done?!1:(n.item=n.item===t?-1:t,n.guide=null,n.place&&!no(n,n.place)&&(n.place=null),!0)}function np(n){if(!n.done||!fc(n))return null;const t=n.pickup??"ban",e=Mr(n).find(i=>i.who===t).way;return{place:n.place,item:n.item,path:e,pickup:n.pickup??void 0,kind:n.item>=0?lc(n.item):2}}const ju=n=>n===0?zf():n===1?$f():jf(),ip=n=>n.mode==="hill"?Wf(n):n.mode==="plan"?Zf(n):np(n),sp=n=>n.reduce((t,e)=>{const i=t.indexOf(e);return i<0?[...t,e]:t.slice(0,i+1)},[]);function td(n){if(!n.done)return-1;if(n.mode==="hill"){const t=sp(n.path);let e=-1;for(let i=1;i<t.length;i++)e=hc(t[i-1],t[i])?.key??e;return e>=0?e:n.used.includes(2)&&t.length-1>cc?2:-1}if(n.item<0)return-1;if(n.mode==="plan"){const t={...n,item:-1};return dc(t).ok&&n.line.length<=yr(t)?-1:n.item}return fc({...n,item:-1,guide:null})?-1:n.item}const ah=()=>({chapter:0,region:-1,dreams:[-1,-1,-1],bag:[-1,-1,-1],trip:null,energy:[0,0,0],memory:-1,support:0,shelter:-1,pledge:-1,own:"",nick:"",finds:[],sound:{on:!1,music:.8,place:.8,fx:.8},story:!0}),sl=n=>Math.floor(n/2),rl=n=>n.every(t=>t>=0)&&new Set(n).size===3,pc=n=>n[0]+n[1]+n[2];function Ds(n){if(n.region<0||!rl(n.dreams))return-1;const t=[0,0,0];t[n.region]+=1,n.dreams.forEach((s,r)=>{t[sl(s)]+=r===0?2:1});const e=Math.max(...t),i=sl(n.dreams[0]);return t[i]===e?i:t.indexOf(e)}const fn=n=>n.trip?ip(n.trip):null;function hr(n,t){switch(t){case 1:return n.region>=0;case 2:return rl(n.dreams);case 3:return rl(n.bag);case 4:return!!fn(n);case 5:return pc(n.energy)===5;case 6:return n.memory>=0;case 7:return n.support===3&&n.shelter>=0;case 8:return n.pledge>=0&&(n.pledge<$e||!!n.own);default:return!0}}function dn(n){for(let t=1;t<=8;t++)if(!hr(n,t))return t;return 9}function rp(n,t){if(!Number.isInteger(t)||t<0||t>dn(n))return!1;if(n.chapter=t,t===4){const e=Ds(n);n.trip||(n.trip=ju(e))}return!0}function ed(n){n.trip=null,n.memory=-1,n.pledge=-1}function ap(n,t){if(n.region===t)return!1;const e=Ds(n);return n.region=t,n.trip&&e!==Ds(n)?ed(n):n.memory>=0&&(n.memory=-1),!0}function oh(n,t,e){if(t<0||t>2||e<-1||e>5||n.dreams[t]===e)return!1;const i=n.dreams.indexOf(e);return e>=0&&i>=0&&(n.dreams[i]=n.dreams[t]),n.dreams[t]=e,ed(n),n.shelter=-1,n.support===3&&(n.support=2),!0}function zi(n,t,e){return t<0||t>2||e<-1||e>5||n.bag[t]===e||e>=0&&n.bag.includes(e)||e>=0&&n.bag[t]>=0?!1:(n.bag[t]=e,n.trip=null,n.memory=-1,!0)}function lh(n,t,e){return t!==0&&t!==1&&t!==2||(e>0?pc(n.energy)>=5:n.energy[t]<1)?!1:(n.energy[t]+=e,n.memory>=0&&(n.memory=-1),!0)}const ch=n=>5-pc(n.energy);function op(n,t){return n.memory===t?!1:(n.memory=t,!0)}function lp(n){return n.support>=2?!1:(n.support++,!0)}function cp(n,t){return n.support<2||t<0||t>2||n.dreams[t]<0?!1:(n.shelter=t,n.support=3,!0)}const $e=3;function nd(n,t){return n.pledge===t||t===$e&&!n.own?!1:(n.pledge=t,!0)}function hp(n,t){return n.finds.includes(t)?!1:(n.finds.push(t),!0)}function id(n){const t=[0,0,0],e=(i,s)=>{i>=0&&(t[i]+=s)};if(e(n.region,15),n.dreams.forEach(i=>e(Math.floor(i/2),5)),n.bag.forEach(i=>e(Math.floor(i/2),5)),e(fn(n)?.kind??-1,15),n.energy.forEach((i,s)=>e(s,i*3)),e(n.memory,15),n.pledge===$e)for(const i of[0,1,2])e(i,5);else e(n.pledge,15);return t}function mc(n){const t=id(n),e=[n.pledge,n.memory,fn(n)?.kind??-1,n.region,...n.dreams.map(i=>i>=0?sl(i):-1),0,1,2];return[0,1,2].sort((i,s)=>t[s]-t[i]||e.indexOf(i)-e.indexOf(s))}const Sr=n=>mc(n)[0],Us=["d_travel","balloon","d_career","d_project","d_self","d_people"],xn=[[3,.95],[-2.5,.3],[2.55,-4.75]],br=[[-6.1,-.3],[5.5,-1.3],[6.1,4]],en=[[-7,-3],[6.8,-2.1],[6.7,3.7]],be=[.3,2.72],Wn=[3.55,5.35],sd=[[-7,-3.4],[7.05,-.7],[6.55,4.6]],In={ben:[-4.1,3.6],ruong:[-4.7,1.55],cau:[-3,-2.9],tre:[-7.8,2],suoi:[-9.2,.1],nhasan:[-6.7,-1.25],da:[-4.7,-1.55],thac:[-9.3,-1.75],lau:[-8.7,-3.05],dai:[-6.6,-4.25]},gn={ben2:[2.25,3.15],nhacho:[3,4.35],ngo:[5.55,-.1],hien:[4.4,-1.35],xuong:[7.9,-1.65],tuong:[9.2,-.9]},je={ngoai:[-8.5,3.45],ben:[-4.1,3.6],dinh:[-6.4,1],ga:[-8.9,-1.05],truong:[-4.8,-1.75],nhacu:[-4.1,1.75],cauda:[.3,-3.15],pho:[6.3,-1.5],quan:[5.4,.75],san:[6.1,4.1]},up=[["karst1",-10.1,-5.7,3.3],["karst2",-4.2,-6,2],["karst1",5.3,-6,3.5,1],["karst2",8.5,-5.9,2.4],["karst1",10.1,-5.3,2.7],["karst2",-1.2,-6.2,1.5,1],["pavilion",-7,-4.75],["pine",-8.4,-5.2,1.5],["pine",-5.3,-4.7,1.35,1],["pine",-4.5,-4.1,1],["almond",-9.9,-3,1.3],["shop2",9.6,-3.4],["shop3",6.35,-3.75],["atelier",8,-2.55],["shop1",4.9,-3.6,2],["almond",3.6,-3.3,1.35,1],["areca",10.2,-1.5,1.9],["flame",7.7,3.05],["gate",4.75,2.75,1.25],["areca",9.7,3,2.2],["banana",9.6,4.7,1.25],["bush",5,5.6,.6],["bush",8.9,5.7,.7,1],["pier",-3.5,4.25],["reeds",-1.75,2.5,1.05],["reeds",1.75,-1,.9,1],["reeds",-1.75,-2.4,.95],["lotus",-.95,.75,.42],["lotus",1.25,4.55,.5],["lotus",-1.6,5.5,.46],["bush",-9.9,4.9,.7],["banana",-9.9,2.2,1.35],["bush",-5.9,5.5,.62,1],["almond",-9.6,.7,1.45,1]].map(([n,t,e,i,s],r)=>({id:`b${r}`,art:n,x:t,z:e,h:i,flip:!!s,float:n==="lotus"})),dp=[[["reeds",-1.15,.1,.85],["bush",1.1,.2,.5]],[["kite",-.95,-.2,.75,0,1],["bush",.85,.1,.48]],[["almond",-.95,-.1,1.25],["signpost",.75,.3,.5]],[["workbench",1.05,.3,.48],["banana",-.98,-.1,1]],[["bamboo",-1.05,-.25,1.25],["rocks",1,.3,.32]],[["lanternred",-1.15,.15,.5,0,.35],["radio",1.05,.4,.28]]],fp=[[["kite",-5.5,-4.9,.95,0,1.25],["tent",-5.7,-3,.8],["p_guests",-6.2,-3.7,.72],["telescope",-7.95,-4.15,.8],["balloon",-9,-4.9,1.6,0,1.5]],[["streetlamp",5.15,-2.15,1.35],["workbench",6.7,-1.2,.6],["p_guests",7.35,-.95,.72],["streetlamp",9.15,-1.5,1.35,1],["scooter",5.75,-1,.62]],[["lanternred",6.75,3,.55,0,.85],["dessertcart",5.45,4.75,1.1],["p_guests",7.2,4.7,.74],["guitar",8.35,4.45,.62],["lanternred",8.55,3.2,.55,0,1]]],pp=[[[-6.6,2.2,-4],[-5.4,1,-2.6],[-6.4,1.4,-2.4],[-7.8,2,-3.7],[-8.4,1.6,-3]],[[5.2,1.3,-1.9],[6.3,.8,-1.2],[7.4,.8,-.7],[9.1,1.3,-1.2],[7.8,.9,-1.6]],[[6.8,1.2,3.3],[5.5,.9,4.9],[6.6,.8,4.9],[7.9,.8,4.8],[8.5,1.3,3.5]]],mp=[[[-1.55,3.9],[-2.5,5],[-.95,1.9],[-3.1,5.5],[-1.3,5.6]],[[-.35,-1.2],[.45,-2.9],[-.7,.3],[1.3,-4],[-.45,-2.2]],[[1.35,1.9],[.75,5.3],[1.75,3],[-.2,4.6],[.35,6]]],gp=["dock2","telescope","streetlamp","workbench","lanternred","parcel"],vp={ben:[],ruong:[["terrace",-5.15,.75,1.1]],tre:[["bamboo",-8.35,1.35,1.75],["bamboo",-7.35,1.2,1.5,1]],suoi:[["rocks",-9.75,-.35,.5],["bush",-8.6,-.45,.55]],thac:[["waterfall",-9.75,-2.45,1.45]],nhasan:[["stilt",-7.15,-1.95,1.6]],da:[["rocks",-5.25,-2.15,.6],["rocks",-4.35,-2.2,.42,1]],cau:[["bridge",-3.75,-3.55,.78]],lau:[["reeds",-9.15,-3.55,1.2],["reeds",-8.55,-3.75,1.05,1],["reeds",-9.6,-4.1,1.1],["reeds",-8.05,-3.5,.85]],dai:[]},ho=[[1.9,-4.15],[.75,-3.6],[-.35,-2.2],[-.75,-.2],[-.85,1.3]],rd=[[-.42,.5],[.42,.55],[0,.72]];function xp(n,t,e){const i=(a,o,l=0)=>o.forEach(([c,u,h,d,f],v)=>t.pieces.push({id:`t:${a}${v}`,art:c,x:u,z:h,h:d,flip:!!f,soak:l})),s=e,r=(a,[o,l],c)=>t.inks.push({id:`t:${a}`,x:o,z:l,r:c,k:1});if(n.mode==="hill"){[[-5.95,-1.2,.74],[-5.4,-.8,.52],[-6.5,-.76,.42]].forEach(([l,c,u],h)=>t.pieces.push({id:`t:slide${h}`,art:"rocks",x:l,z:c,h:u,flip:h===1,soak:1,from:[l+.3,c-2.5]}));for(const l of n.seen)i(l,vp[l],n.path.includes(l)?1:0);n.used.includes(3)&&t.pieces.push({id:"t:mend",art:"lanternred",x:-3,z:-3.5,h:.42,lift:.5});const o=n.path.map(l=>In[l]);if(t.lines.push({id:"t4",points:[...ho,[-1.4,3.1],[-2.7,4],...o]}),new Set(n.path).forEach(l=>r(l,In[l],l===nn(n)?1.7:1.3)),s){const[l,c]=In[nn(n)];t.pieces.push({id:"t:me",art:"p_friend",x:l+.35,z:c+.1,h:.72,flip:!0})}}else if(n.mode==="plan"){const a=e?hh(n).place:null;i("nhacho",[["shelter0",3.05,3.95,1.25]],a==="nhacho"?1:0),i("hien",[["cafe",3.95,-2,1.4]],a==="hien"?1:0),n.item===0&&i("ngo",[["awning",5.7,-.45,1.15]]),n.line.includes("light")&&i("light",[["streetlamp",6.9,-2,1.3]]);const o=e?hh(n).path.map(l=>gn[l==="xuong"&&a==="tuong"?"tuong":l]):[];if(a==="tuong"&&i("tuong",[["wallscreen",9.35,-1.35,1],["projector",8.35,-.95,.62]]),a&&a!=="tuong"){const[l,c]=gn[a];i("show",[["gallery",l+.9,c+.15,.85],["p_guests",l+.1,c+.5,.7]])}a==="tuong"&&i("guests",[["p_guests",8.95,-.5,.7]]),t.pieces.push({id:"t:boat",art:"ferry",x:1.95,z:4.75,h:.85,float:!0,soak:1,from:[-.9,4.6]}),t.lines.push({id:"t4",points:[...ho,[-.9,2.8],[.1,4.1],[1.3,3.75],...o.length?o:[gn.ben2]]}),r("ben2",gn.ben2,1.4);for(const[l,c]of o.entries())l&&r("w"+l,c,l===o.length-1?1.8:1.2)}else{const a=c=>e&&n.place===c?1:0;t.pieces.push({id:"t:boat",art:"ferry",x:-2.4,z:4.85,h:.85,float:!0,soak:1,from:[-.5,2.6]}),e||al.forEach(([c,u,h],d)=>r("water"+d,[c,u],h)),i("ngoai",[["gate",-8.9,2.85,1.25],["areca",-9.7,3.2,2],["banana",-8,2.7,1.1,1]]),i("dinh",[["banyan",-6.6,.35,2.3]],a("dinh")),i("ga",[["station",-9.1,-1.6,1.25]]),i("cauda",[["stonebridge",.3,-3.55,1]],a("cauda")),i("quan",[["cafe",5.85,.3,1.35]],a("quan")),n.item===4&&i("nhacu",[["oldhouse",-4.1,1.2,1.15]],a("nhacu")),n.item===5&&i("truong",[["school",-4.85,-2.3,1.25]],a("truong"));const o=Mr(n),l={ba:"p_grandma",ban:"p_friend",em:"p_sister"};Zu.forEach((c,u)=>{const h=e?je[n.place]:je[o[u].way[0]],d=e?rd[u]:[0,.1];t.pieces.push({id:`t:${c}`,art:l[c],x:h[0]+d[0],z:h[1]+d[1],h:.84,soak:1}),r(c,je[o[u].way[0]],1.25),e&&(t.lines.push({id:`t4${c}`,thick:.032,points:_p(o[u].way,u)}),o[u].way.slice(1,-1).forEach(f=>{t.inks.some(v=>v.id===`t:${f}`)||r(f,je[f],1.1)}))}),e&&(r("meet",je[n.place],2),t.lines.push({id:"t4",points:[...ho,...yp(je[n.place])]}))}}const hh=n=>fn({trip:n}),al=[[-.35,-1.9,1.5],[-.75,.4,1.6],[-.5,2.6,1.7],[-1.5,4.7,2]],_p=(n,t)=>n.map((e,i)=>{const[s,r]=je[e],a=(t-1)*.1;return[s+(i===n.length-1?rd[t][0]*.8:a),r+(i===n.length-1?.35:a*.8)]});function yp([n,t]){return n<0?t>2?[[-1.4,3.1],[-2.7,4],[n+.4,t+.3]]:[[-1.7,1.6],[n+.3,t+.25]]:t>2?[[-.9,2.8],[.1,4.1],[1.6,3.9],[3.6,4.4],[n-.3,t+.2]]:[[1.5,1.7],[n-.3,t+.3]]}function uh(n){const t={pieces:[...up],inks:[],lamps:[],lines:[]},e=Ds(n),i=fn(n),s=n.trip,r=(o,[l,c],u,h=1)=>t.inks.push({id:o,x:l,z:c,r:u,k:h});if(n.region>=0){const o=br[n.region];r("home",o,2.5),r("way0",[[-1.6,5.9],[1.7,5.9],[1.8,5.9]][n.region],1.15),r("way1",[[-4.4,3.2],[4.2,2.9],[4.2,5.2]][n.region],1.15),t.lines.push({id:"t1",points:[[[0,7],[-1.3,6.2],[-2.6,5.2],[-3.7,4],[-4.9,2.5],[-5.8,1],o],[[0,7],[1.5,6.1],[2.7,4.9],[4.1,3.1],[4.75,1.4],[4.85,.1],o],[[0,7],[1.5,6.1],[3.4,5.6],[4.9,5],o]][n.region]})}if(n.dreams.forEach((o,l)=>{if(o<0)return;const[c,u]=xn[l],h=[1,.92,.8][l];t.pieces.push({id:`dream${l}`,art:Us[o],x:c,z:u,h:[1.4,1.75,2.05,1.4,1.1,1.5][o]*h,lift:o===1?.12:0}),dp[o].forEach(([d,f,v,x,m,g],M)=>t.pieces.push({id:`dream${l}+${M}`,art:d,x:c+f*(h+.02),z:u+v*h,h:x*h,flip:!!m,lift:g})),r(`dream${l}`,xn[l],[1.95,1.9,1.75][l])}),n.region>=0&&n.dreams.every(o=>o>=0)){const[o,l]=br[n.region],c=[[3,1.45],[1.3,1.1],[-.9,.95],[-2.4,.85]],u=[[-1.7,-.6],[-.6,-2.2],[.75,-3.7],[2.35,-4.3]];t.lines.push({id:"t2",points:n.region===0?[[o,l],[-4.4,.2],[-2.6,.85],[-.8,1],[1.3,1.1],[2.9,1.45],[1.9,.1],[.9,-1.6],[1.4,-3.3],[2.35,-4.3]]:[[o,l],...n.region===1?[[4.6,.1]]:[[4.9,2.9],[4.2,1.9]],...c,...u]}),r("river",[-.5,-1.2],1.5)}if(s&&e>=0&&(xp(s,t,s.done),r("ferry",[-.6,1.2],1.3)),i&&s){const[o,l]=Fs(i.place);i.item>=0&&t.pieces.push({id:"t:trace",art:gp[i.item],x:o-.85,z:l+.2,h:[.7,.72,1.2,.5,.5,.3][i.item],lift:i.item===4?.45:0})}n.energy.forEach((o,l)=>{o&&r(`zone${l}`,en[l],1.5+o*.62);for(let c=0;c<o;c++){const[u,h,d,f,v,x]=fp[l][c];t.pieces.push({id:`gift${l}${c}`,art:u,x:h,z:d,h:f,flip:!!v,lift:x});const[m,g,M]=pp[l][c],[w,S]=mp[l][c];t.pieces.push({id:`boat${l}${c}`,art:"lotuslamp",x:w,z:S,h:.36,float:!0,soak:1}),t.lamps.push({id:`lamp${l}${c}`,x:m,y:g,z:M,r:2.6+o*.18,k:.75})}});const a=ad(n);if(a!==-1){const[o,l]=sd[a];n.energy[a]<3&&t.pieces.push({id:"tonight0",art:"p_guests",x:o,z:l,h:.74,soak:1}),e!==2&&t.pieces.push({id:"tonight1",art:"p_sister",x:o-.62,z:l+.12,h:.74,soak:1})}if(n.memory>=0&&(t.pieces.push({id:"photo",art:"photoframe",x:Wn[0],z:Wn[1],h:1.55,soak:1,pic:`m${n.memory}`}),r("photo",Wn,1.25)),n.support>=1&&(t.pieces.push({id:"rest0",art:"resthouse",x:be[0],z:be[1],clip:[0,.315],soak:1}),r("rest",be,1.15+n.support*.32)),n.support>=1&&n.shelter<0&&t.lamps.push({id:"rest",x:be[0]+.3,y:1.3,z:be[1]+1,r:2.4,k:.55}),n.support>=2&&t.pieces.push({id:"rest1",art:"resthouse",x:be[0],z:be[1]+.001,clip:[.315,1],soak:1}),n.shelter>=0&&(t.pieces.push({id:"kept",art:Us[n.dreams[n.shelter]],x:be[0],z:be[1]+.2,h:[.44,.6,.66,.5,.36,.46][n.dreams[n.shelter]],lift:.33,soak:1}),t.lamps.push({id:"rest",x:be[0],y:1.15,z:be[1]+.3,r:2.9,k:1.05})),n.support>=1&&i){const[o,l]=Fs(i.place);t.lines.push({id:"t7",points:o<0?[[o,l],...l<0?[[-3.4,.9]]:[],[-1.9,1.75],[-.6,2.5],[be[0],be[1]+.62]]:[[o,l],...o<1?[[.2,-1.2],[.1,1.2]]:[[3,2.2],[1.7,2.6]],[be[0],be[1]+.62]]})}return n.pledge>=0&&t.lines.push({id:"t8",points:[[be[0],be[1]+.62],[-.55,3.1],[-.95,1.9],[-.65,.2],[-.7,-1.6],[.35,-3.4],[1.35,-4.9],[2.5,-5.9],[3.1,-6.95]]}),n.finds.length>=3&&t.pieces.push({id:"cat",art:"cat",x:1.05,z:3.05,h:.42,soak:1}),t}const ad=n=>{const[t,e,i]=n.energy;return t+e+i===5?n.energy.indexOf(Math.max(t,e,i)):-1},Fs=n=>({...In,...gn,...je})[n];function Mp(n){if(n.chapter===1)return[5.75,2.35,.4,0];if(n.chapter===2)return[-1.9,-3.1,.4,0];if(n.chapter===4){const t=fn(n);if(!t)return null;const[e,i]=Fs(t.place);return[e+1.25,i+.3,.4,0]}return n.chapter===5?[-3.2,3.95,.4,.26]:n.chapter===7?[1.62,3.12,.4,0]:null}const Cs="Hành trình Như Ý",od="Ngày mai, theo cách của bạn",Ea={title:`${Cs} — ${od}`,loading:"Đang mở sách…",broken:"Cuốn sách chưa mở được. Bạn thử tải lại trang nhé.",old:"Cuốn sách chưa mở được trên trình duyệt này. Bạn thử mở lại bằng Chrome, Edge hoặc Safari phiên bản mới nhé."},$s=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,Li=$s?"Chạm":"Nhấn",ld=$s?"chạm":"nhấn",Ue={name:"Generali Việt Nam",platform:"Sống Như Ý",product:"VITA – An Vui Như Ý 2.0",productUrl:"https://generali.vn/san-pham/vita-an-vui-nhu-y",tagline:"Ngày mai, theo cách của bạn.",disclaimer:"Sản phẩm được thực hiện phục vụ mục đích học tập, không phải website, chiến dịch truyền thông hoặc công cụ tư vấn bảo hiểm chính thức của Generali Việt Nam."},ol={when:"Một chiều thứ Bảy",what:"Đổi đường, giữ điều đã hẹn."},wr=[{name:"",time:""},{name:"Khởi hành",time:"Thứ Bảy, 13:00"},{name:"Bức tranh ước mơ",time:"13:30"},{name:"Chuẩn bị hành trang",time:"14:00"},{name:"Ngã rẽ bất ngờ",time:"15:10"},{name:"Cân bằng cuộc sống",time:"18:20"},{name:"Điều muốn gìn giữ",time:"21:00"},{name:"Điểm tựa Như Ý",time:"Chủ nhật, 04:40"},{name:"Ngày mai, theo cách của bạn",time:"05:40"}],Ai={invite:"Dành khoảng 5 phút cho riêng bạn. Bật âm thanh để cảm nhận trọn vẹn hành trình.",start:"Mở sách",quiet:"Chơi không âm thanh",pull:"Kéo ruy băng để mở sách",name:["HÀNH TRÌNH","NHƯ Ý"],day:"Thứ Bảy",note:"1 giờ chiều, đã hẹn",saying:"Đi một ngày đàng, học một sàng khôn."},Hn={lead:"Sau một tuần bận rộn, cuối cùng bạn cũng có một buổi chiều cho riêng mình.",ask:"Bạn muốn dành buổi chiều này cho điều gì?",hint:`${Li} vào một nơi trên trang giấy để ghé xem.`,go:"Bắt đầu từ đây",places:[{name:"Đồi Gió",line:"Lâu rồi bạn chưa đi đâu xa. Trên đồi vẫn còn một lối mòn bạn chưa đi hết."},{name:"Phố Xưởng",line:"Có một việc bạn ấp ủ đã lâu, tuần nào cũng phải gác lại. Chiều nay, cửa xưởng vẫn mở."},{name:"Sân Phượng",line:"Dưới tán phượng, mấy chiếc ghế đã kê sẵn. Có người nhắn hỏi chiều nay bạn rảnh không."}],after:"Sợi chỉ đỏ đi tới đâu, trang giấy có màu tới đó."},vn=[{name:"Du lịch",wish:"Một chuyến đi bằng những đồng tiền mình đã dành dụm.",set:"Đoàn tàu đầu tiên đã vào ga.",kept:"chuyến đi của @",today:"một chuyến đi",photo:"Chuyến tàu đầu tiên của buổi chiều"},{name:"Điều mới",wish:"Thử một điều mình từng ngại bắt đầu.",set:"Khinh khí cầu căng gió, từ từ bay lên.",kept:"điều mới @ muốn thử",today:"một điều mình chưa từng thử",photo:"Lần đầu thử bay lên"},{name:"Nghề nghiệp",wish:"Trở nên giỏi hơn trong công việc mình đã chọn.",set:"Từng tầng sách lần lượt sáng đèn.",kept:"công việc @ đã chọn",today:"công việc mình đã chọn",photo:"Tháp sách vừa sáng đèn"},{name:"Dự án riêng",wish:"Hoàn thành điều mình đã ấp ủ từ lâu.",set:"Bàn xoay bắt đầu quay, chiếc bình đầu tiên còn hơi méo.",kept:"dự án riêng của @",today:"dự án riêng của mình",photo:"Chiếc bình đầu tiên, còn hơi méo"},{name:"Sống cân bằng",wish:"Có một buổi tối thật sự dành cho bản thân.",set:"Mặt ao lặng dần, chỉ còn tiếng lá.",kept:"những buổi tối dành cho @",today:"chính mình",photo:"Mặt ao lặng buổi chiều"},{name:"Người thân yêu",wish:"Một bữa cơm có đủ những người mình thương.",set:"Đèn lồng sáng lên, bàn ăn thêm một chiếc ghế.",kept:"bữa cơm đủ người @ thương",today:"những người mình thương",photo:"Bàn ăn vừa thêm một chiếc ghế"}],Tn={ask:"Có điều gì bạn vẫn luôn muốn làm nhưng chưa có dịp?",hint:$s?"Chọn ba điều bạn muốn dành thời gian thực hiện. Chạm vào một điều, sau đó chọn thời điểm dành cho nó.":"Chọn ba điều bạn muốn dành thời gian thực hiện. Kéo từng điều xuống trang giấy, hoặc nhấn vào một điều rồi chọn thời điểm.",slots:[{name:"Chiều nay",note:"làm được ngay"},{name:"Mùa tới",note:"cần chuẩn bị thêm"},{name:"Một ngày nào đó",note:"xa, nhưng đáng đợi"}],when:"Bạn muốn dành cho điều này lúc nào?",move:"Bạn muốn dời điều này sang lúc nào?",first:"Bạn chọn một điều đang treo phía trên trước nhé.",left:["Đủ ba điều rồi. Bạn vẫn có thể đổi trước khi đi tiếp.","Còn một điều nữa.","Còn hai điều nữa."],next:"Chọn ba điều này"},Pi=[{name:"La bàn",why:"Để vẫn tìm được hướng khi lối quen bị chặn."},{name:"Máy ảnh",why:"Để nhìn kỹ hơn những điều dễ bỏ qua."},{name:"Sổ kế hoạch",why:"Để sắp xếp lại khi có việc ngoài dự tính."},{name:"Bộ đồ nghề",why:"Để tự tay sửa khi có thứ gì đó hỏng."},{name:"Ảnh gia đình",why:"Để nhớ rằng luôn có người sẵn lòng giúp bạn."},{name:"Sổ lưu niệm",why:"Để tìm lại những nơi bạn từng đi qua."}],Mi={lead:"Bạn có thể mang theo ba món đồ.",ask:"Bạn sẽ chọn gì cho chuyến đi hôm nay?",hint:$s?"Chạm vào một món để xếp vào vali, chạm lần nữa để lấy ra.":"Kéo hoặc nhấn vào một món để xếp vào vali, nhấn lần nữa để lấy ra.",memo:"Bến đò nhắn: chiều nay có thể có mưa.",full:`Vali đã đầy. ${Li} vào một món trong vali nếu bạn muốn đổi.`,ready:"Vừa đủ ba món. Mỗi món sẽ giúp bạn theo một cách riêng.",next:"Đóng vali"},Ps={news:"Tin vừa tới",next:"Đi tiếp",again:"Thử cách khác",bag:"Những món trong vali"},kr=[{news:"Mưa vừa tạnh, nhưng đường chính lên Đài Gió đã bị sạt lở.",lead:"Đường chính đã bị sạt lở.",ask:"Bạn sẽ lên Đài Gió bằng lối nào trước khi trời tối?",how:`${Li} vào nơi bạn muốn tới, hoặc dùng một món trong vali.`,light:n=>n>0?`Còn đi được ${n} chặng`:"Trời sắp tối",stop:"Dừng chân ở đây",back:"Quay lại một chặng",dark:"Trời sắp tối mà ở đây chưa có chỗ nghỉ. Bạn quay lại một chặng để chọn lối khác nhé.",late:"Trời sắp tối rồi. Bạn có thể dừng chân ở đây, hoặc quay lại một chặng để chọn lối khác.",far:"Từ đây chưa có lối đi thẳng tới đó.",blocked:"Cây cầu đã đứt một nhịp, bạn chưa qua được."},{news:"Mưa lớn đúng lúc thuyền cập bến, cả phố lại mất điện.",lead:"Trời đang mưa, cả phố mất điện.",ask:"Làm sao để buổi trưng bày đầu tiên của bạn vẫn mở cửa lúc năm giờ?",how:`Xếp các việc theo thứ tự bạn sẽ làm, rồi ${ld} “Làm thử”.`,run:"Làm thử",use:"Dùng thêm một món trong vali"},{news:"Nước sông lên cao, đò tạm ngừng chạy. Sân Phượng lại ở bờ bên kia.",lead:"Bà ngoại, bạn thân và em gái đang ở ba nơi khác nhau.",ask:"Nên hẹn ở đâu để cả ba người cùng tới được?",how:`${Li} vào một nơi để xem ai tới được. Bạn có thể đón một người và dùng một món đồ.`,meet:"Hẹn ở đây",pickup:"Bạn đón",fetch:"Đón",guide:"Chỉ đường"}],bs={ben:"Bến đò",ruong:"Ruộng bậc thang",cau:"Cầu treo",tre:"Rừng tre",suoi:"Con suối",nhasan:"Nhà sàn",da:"Bãi đá",thac:"Thác Trong",lau:"Đồi lau",dai:"Đài Gió"},Sp={ben:"Từ bến đò có hai lối đi: men theo ruộng bậc thang, hoặc băng qua rừng tre.",ruong:"Bờ ruộng đã khô ráo. Phía trước là một cây cầu treo và một bãi đá.",cau:"Đài Gió ở ngay bên kia, nhưng cầu đã đứt một nhịp.",tre:"Tre mọc kín lối. Đâu đó có tiếng nước chảy.",suoi:"Nước suối trong veo. Hình như phía trên có một con thác.",nhasan:"Có người đứng trên nhà sàn vẫy tay chào bạn.",da:"Bãi đá bằng phẳng, chưa có dấu chân nào.",thac:"Nắng xiên qua màn nước, sáng cả vách đá.",lau:"Lau nở trắng sườn đồi. Đài Gió ở ngay phía trên.",dai:"Đài Gió đây rồi. Từ trên này nhìn thấy cả hai bờ sông."},Xr=[{ok:"Kim la bàn chỉ thẳng lên đỉnh. Sau tảng đá lớn có một lối tắt.",hint:"Kim la bàn cứ hướng về phía bãi đá."},{ok:"Nhìn qua ống kính, bạn thấy một lối nhỏ phía sau màn nước.",hint:"Nhìn qua ống kính, phía con suối có gì đó lấp lánh."},{ok:"Bạn sắp xếp lại buổi chiều và có thêm thời gian cho một chặng nữa.",hint:""},{ok:"Bạn siết lại hai sợi dây. Tốn thời gian bằng một chặng, nhưng cầu đã qua được.",hint:"Bộ đồ nghề này hợp với cây cầu treo."},{ok:"Chủ nhà nhận ra người trong ảnh, rồi chỉ cho bạn lối đi sau bếp.",hint:"Trong ảnh có một ngôi nhà sàn rất giống ngôi nhà ở vùng này."},{ok:"Trang cũ có vẽ một lối mòn xuyên rừng, dẫn thẳng ra đồi lau.",hint:"Một trang cũ có vẽ rừng tre, kèm một mũi tên nhỏ."}],bp="Sửa cầu cần thêm thời gian, mà trời sắp tối rồi. Bạn quay lại một chặng để chọn lối khác nhé.",uo={wait:"Chờ mưa ngớt",shop:"Đưa tranh về xưởng",porch:"Đưa tranh sang hiên quán",light:"Thắp đèn",hang:"Treo tranh",open:"Mở cửa đón khách"},dh=["tìm lối có mái che, đi ngay không cần chờ mưa ngớt","chiếu ảnh lên tường, không cần thắp đèn","thu xếp để làm thêm được một việc","dựng vách treo tranh ngay tại bến","nhờ người nhà ra mở cửa giúp","nhớ ra chỗ cất đèn dầu trong xưởng"],wp={nopictures:"Tranh vẫn còn ở bến đò, chưa có chỗ để treo.",dark:"Trong xưởng tối quá, chưa thể treo tranh.",bare:"Cửa đã mở mà tường vẫn trống, khách chưa có gì để xem.",late:"Tranh đã treo xong, nhưng chưa có ai mở cửa đón khách.",moved:"Chiều nay chỉ kịp chuyển tranh một lần thôi.",already:"Mưa đã ngớt, bạn không cần chờ thêm."},Ep=n=>`Dây chỉ có ${n===5?"năm":"bốn"} chiếc kẹp. Bạn gỡ bớt một việc trước nhé.`,cd={ba:"Bà ngoại",ban:"Bạn thân",em:"Em gái"},ll={ngoai:"Nhà ngoại",ben:"Bến đò",dinh:"Sân đình",ga:"Ga nhỏ",truong:"Cổng trường cũ",nhacu:"Nhà cũ",cauda:"Cầu đá",pho:"Phố Xưởng",quan:"Quán đầu phố",san:"Sân Phượng"},fh=["chỉ lối tắt cho một người","nhìn thấy cầu phao nối bến đò với quán đầu phố","hẹn sớm hơn để ai cũng đi thêm được một chặng","sửa lại con đò nhỏ sang Sân Phượng","nhớ ra nhà cũ, ở gần cả ba người","nhớ ra cổng trường cũ, nơi cả ba đều quen"],rr={here:"Tới được",steps:n=>["Đi được ",`${n} chặng`],short:n=>`Cách ${n} chặng`,all:"cả ba người đều tới được."},hd={dai:"Lối cũ đã khép lại, nhưng bạn vẫn kịp ngắm nắng cuối ngày trên Đài Gió.",thac:"Bạn chưa lên tới đỉnh, nhưng đã tìm thấy một nơi chưa có trên bản đồ nào.",lau:"Chưa tới Đài Gió, nhưng chiều nay cả sườn đồi lau là của riêng bạn.",nhasan:"Trà nóng trong nhà, mây trôi ngoài hiên. Đài Gió vẫn ở đó, hôm khác bạn lại lên.",hien:"Tranh treo dưới hiên quán. Khách ghé uống nước rồi ở lại xem thật lâu.",xuong:"Đúng năm giờ, xưởng sáng đèn và những vị khách đầu tiên bước vào.",tuong:"Mất điện hóa ra lại hay: cả bức tường trở thành màn ảnh.",nhacho:"Nhà chờ ở bến đò trở thành phòng tranh đầu tiên của bạn.",san:"Vẫn là Sân Phượng như đã hẹn, chỉ khác đường đi.",dinh:"Sân đình tối nay có thêm ba người và rất nhiều chuyện để kể.",ben:"Cả ba ngồi lại ngay bến đò, cùng nhau chờ nước rút.",cauda:"Gặp nhau giữa cầu đá, không ai phải đi quá xa.",quan:"Quán đầu phố kê thêm ba chiếc ghế cạnh cửa sổ.",nhacu:"Lâu lắm rồi, nhà cũ mới lại sáng đèn.",truong:"Cổng trường cũ, ba người và một câu chuyện chưa kể hết."},Er={...bs,...ll,hien:"Hiên quán",xuong:"Xưởng",tuong:"Bức tường xưởng",nhacho:"Nhà chờ bến đò",ngo:"Ngõ mái che",ben2:"Bến đò bên phố"},Xe={lead:"Trời dần tối.",ask:"Bạn muốn thắp sáng nơi nào trước?",hint:$s?"Bạn có năm ngọn đèn để dành cho những điều quan trọng với mình. Chạm vào một nơi để thắp đèn.":"Bạn có năm ngọn đèn để dành cho những điều quan trọng với mình. Nhấn vào một nơi, hoặc kéo đèn tới đó.",left:n=>n?`Còn ${n} ngọn đèn`:"Đã thắp cả năm ngọn đèn",none:"Bạn đã thắp cả năm ngọn đèn. Muốn đổi, bạn lấy lại một ngọn ở nơi khác nhé.",next:"Vậy là đủ cho tối nay",add:"Thắp thêm đèn ở",take:"Lấy lại một ngọn đèn ở",zones:[{name:"Trải nghiệm",place:"Đồi Gió"},{name:"Phát triển",place:"Phố Xưởng"},{name:"Kết nối",place:"Sân Phượng"}],lines:[["Đồi vẫn tối. Gió còn đó, hôm khác bạn lại lên.","Một con diều đêm bay lên từ sườn đồi.","Có chiếc lều nhỏ vừa dựng bên sườn đồi.","Mấy người bạn đường leo lên ngồi cùng.","Kính thiên văn đã hướng về phía những vì sao.","Khinh khí cầu thắp lửa, cả ngọn đồi bừng sáng."],["Phố đóng cửa sớm. Việc còn lại để sáng mai.","Ngọn đèn đầu phố sáng lên.","Bàn thợ được kê ra, việc dở dang lại tiếp tục.","Có người ghé vào xem bạn làm.","Đèn cuối phố cũng sáng.","Xưởng sáng tới khuya, xe vẫn đỗ trước cửa."],["Sân yên ắng. Hẹn mọi người một tối khác.","Chiếc đèn lồng đầu tiên treo lên cành phượng.","Xe chè dừng lại ngay đầu sân.","Hàng xóm kéo nhau ra sân ngồi.","Có tiếng đàn, và ai đó hát sai lời.","Đèn lồng sáng khắp sân, chẳng ai để ý tới đồng hồ."]]},Qn={ask:"Trong những khoảnh khắc vừa qua, bạn muốn giữ lại điều gì nhất?",hint:`Giấy ảnh chỉ đủ rửa một tấm. ${Li} vào khoảnh khắc bạn muốn giữ.`,rub:$s?"Xoa nhẹ ngón tay lên giấy để ảnh hiện dần.":"Giữ chuột và xoa lên giấy để ảnh hiện dần.",self:"Để ảnh tự hiện",other:"Chọn tấm khác",done:"Khoảnh khắc này sẽ ở lại trong cuốn sách của bạn.",next:"Kẹp vào cuốn sách"},an={lead:"Gần sáng, mưa lại về.",ask:"Còn những dự định lớn hơn, bạn muốn chuẩn bị điều gì để bảo vệ chúng?",build:"Dựng một mái hiên",parts:["Nền: chăm sóc sức khỏe","Mái: để dành phòng khi cần"],pick:"Bạn muốn giữ điều gì dưới mái hiên trước tiên?",believe:"Có những điều mình chẳng thể đoán trước. Nhưng mình có thể chuẩn bị để tiếp tục điều mình yêu.",brand:["Bảo hiểm cũng là một cách chuẩn bị. Khi sẵn sàng, bạn có thể tìm hiểu "," của Generali Việt Nam."],terms:"Quyền lợi cụ thể theo quy tắc và điều khoản sản phẩm.",more:"Xem trên generali.vn",next:"Chờ trời sáng",other:"Chọn điều khác"},cn={lead:"Mưa tạnh. Trang cuối còn trống một dòng.",ask:"Ngày mai, bạn muốn dành cho mình một lời hứa gì?",own:"Tự viết lời hứa của mình",sign:"Ký tên",tie:"Giữ lời hứa này",pull:"Kéo để thắt nút",first:"Bạn chọn một lời hứa trước nhé.",skip:"Bỏ qua",see:"Nhận tấm bản đồ của bạn"},Tp={title:"Lời hứa của bạn",sign:"Chữ ký của bạn",line:"Viết một điều bạn muốn làm cho mình",nick:"Tên hoặc biệt danh",free:"(không bắt buộc)",left:n=>`Còn ${n} ký tự`,hello:"Ví dụ: Mỗi sáng, mình sẽ đi bộ mười phút.",empty:"Bạn viết vài chữ trước nhé.",privacy:"Những gì bạn viết chỉ nằm trên trang này và trên tấm ảnh bạn tự lưu về.",ok:"Xong",no:"Để sau"},Tr=["Người Khám Phá","Người Kiến Tạo","Người Kết Nối"],gc={made:"Tấm bản đồ của bạn",vow:"Lời hứa cho ngày mai",save:"Lưu ảnh",share:"Chia sẻ",edit:"Chỉnh sửa lời hứa",look:"Xem lại hành trình",again:"Chơi lại",story:"Story",feed:"Bài đăng",size:"Khổ ảnh",making:"Đang vẽ tấm bản đồ của bạn…",enlarge:"Xem ảnh cỡ lớn",saved:"Ảnh đang được tải về máy của bạn.",sent:"Ảnh đã được chuyển sang ứng dụng bạn chọn. Bạn hoàn tất việc đăng ở đó nhé.",cancelled:"Tấm bản đồ vẫn ở đây. Bạn chia sẻ lúc nào cũng được.",ways:"Bạn có thể lưu ảnh về máy hoặc sao chép ảnh để gửi cho bạn bè.",way:"Bạn có thể lưu ảnh về máy, rồi gửi cho bạn bè.",copyImage:"Sao chép ảnh",copiedImage:"Đã sao chép ảnh. Bạn dán vào khung trò chuyện để gửi nhé.",copy:"Sao chép liên kết",copied:"Đã sao chép liên kết.",nocopy:"Trình duyệt chưa cho phép sao chép. Bạn lưu ảnh về máy nhé.",hold:"Nhấn giữ vào ảnh để lưu về máy.",inapp:"Nếu chưa lưu được, bạn mở trang này bằng Chrome hoặc Safari nhé.",broke:"Tấm bản đồ chưa vẽ xong được. Bạn thử lại nhé.",leave:"Bạn chưa lưu tấm bản đồ này. Khi chơi lại, nó sẽ không còn nữa.",leaveYes:"Vẫn chơi lại",caption:n=>`Mình là ${n} trong Hành trình Như Ý. Ngày mai của bạn sẽ như thế nào?`,afternoons:["đường lên Đài Gió bị sạt lở","Phố Xưởng mất điện giữa cơn mưa","đò sang Sân Phượng ngừng chạy"],others:n=>n.length?`Chọn khác đi một chút, bạn có thể gặp một buổi chiều khác: ${n.join(", hoặc ")}.`:"Bạn đã đi qua cả ba buổi chiều trong cuốn sách này."},fo={ask:"Bạn cảm thấy thế nào về hành trình vừa rồi?",line:"Dành một phút chia sẻ cảm nhận của bạn nhé.",button:"Chia sẻ cảm nhận"},me={back:"Quay lại",on:"Bật âm thanh",off:"Tắt âm thanh",music:"Nhạc",place:"Tiếng xung quanh",fx:"Tiếng động",menu:"Mục lục",close:"Đóng",steps:"Tám chặng của hành trình",restart:"Chơi lại từ đầu",sure:"Chơi lại từ đầu? Những gì bạn đã chọn sẽ không còn nữa.",yes:"Chơi lại",no:"Tiếp tục hành trình",cat:["Bạn tìm thấy Mướp rồi!","Lại là Mướp.","Mướp bắt đầu đi theo bạn.","Mướp dụi đầu vào sợi chỉ.","Đi đâu cũng gặp Mướp."],catHere:"Có gì đó màu vàng đang ngồi ở đây",shut:"Bìa cuốn sách Hành trình Như Ý",loading:Ea.loading,error:Ea.broken,retry:"Thử lại",weak:"Mạng đang yếu nên cuốn sách chưa mở được. Bạn thử lại nhé.",noweb:Ea.old,credits:"Nguồn nhạc, âm thanh và hình ảnh"},Mn={dream:(n,t)=>`${n}. ${t}`,plotFull:(n,t)=>`${n}: ${t}. ${Li} để lấy ra`,plotFree:(n,t)=>`${n}, ${t}. Còn trống`,fetch:n=>`Bạn đón ${n.toLocaleLowerCase("vi")}`,guide:n=>`Chỉ đường cho ${n.toLocaleLowerCase("vi")}`,packed:n=>`Đang ở ngăn ${n} trong vali, ${ld} để lấy ra`,loose:`${Li} để xếp vào vali`,walk:n=>`Đi tới ${n}`,pegged:(n,t)=>`Việc thứ ${n}: ${t}. ${Li} để gỡ, dùng phím mũi tên trái hoặc phải để đổi chỗ`,peg:n=>`Kẹp lên dây: ${n}`,zone:(n,t,e)=>`${t}, ${n}: đang có ${e} ngọn đèn`},Ap={room:29,hill:41,street:37,yard:39,river:35,rain:38,roof:36,dusk:40,night:43,dawn:45},Rp={tap:[[.16,.214],[.504,.194],[.828,.204],[1.162,.184]],pick:[[1.476,.254],[1.86,.224],[2.214,.254]],place:[[2.598,.474],[3.202,.294],[3.626,.534]],lift:[[4.29,.364],[4.7839,.53]],no:[[5.4439,.394],[5.968,.373]],page:[[6.4714,1.194],[7.7954,1.194],[9.1194,1.014],[10.2634,1.134]],ribbon:[[11.5273,1.284]],open:[[12.9413,1.854]],unfold:[[14.9253,1.39]],thread:[[16.4453,1.294],[17.8693,1.013]],stitch:[[19.0123,.704],[19.8463,.634],[20.6103,.674],[21.4143,.734],[22.2783,.754]],knot:[[23.1624,1.674]],step:[[24.9663,.304],[25.4003,.314],[25.8443,.364],[26.3383,.374],[26.8423,.364]],wing:[[27.3363,1.254],[28.7203,1.294]],flock:[[30.1443,1.834]],pack:[[32.1083,.594],[32.8323,.714],[33.6763,.62]],unpack:[[34.4259,.794],[35.3499,.654]],full:[[36.1339,1.084]],close:[[37.3479,.934]],compass:[[38.4119,.724]],camera:[[39.2659,.314],[39.7099,.324]],planner:[[40.1639,.914]],tools:[[41.2079,.924],[42.2619,.834]],photo:[[43.2259,.434]],keepsake:[[43.7899,1.284]],w_travel:[[45.2039,2.934]],w_new:[[48.2679,1.654]],w_career:[[50.0519,1.137]],w_project:[[51.3192,1.034]],w_self:[[52.4832,1.624]],w_people:[[54.2372,1.654]],thunder:[[56.0212,5.734]],slide:[[61.8851,2.214]],dark:[[64.2291,.364],[64.7231,.344],[65.1971,.214]],swell:[[65.5411,3.434]],peg:[[69.1051,.244],[69.4791,.224],[69.8331,.214],[70.1771,.204]],bell:[[70.5111,1.03]],lamp:[[71.6711,1.404],[73.2051,1.394],[74.7291,1.484],[76.3431,1.18]],lampoff:[[77.6531,.734],[78.5171,.734]],float:[[79.3811,.604],[80.1151,.634]],develop:[[80.879,1.544]],frame:[[82.553,.524]],stone:[[83.207,1.35]],roof:[[84.687,1.302]],wood:[[86.1188,.264],[86.5128,.247]],pen:[[86.8895,.634],[87.6535,.754],[88.5375,.574]],print:[[89.2415,1.174]],cat:[[90.5455,1.334],[92.0095,.734]],rub:[[92.9735,2.2]]},po={places:Ap,fx:Rp};const vc="188",Cp=0,ph=1,Pp=2,ur=1,Lp=2,ar=3,ji=0,rn=1,qe=2,Ls=0,dr=1,cl=2,mh=3,gh=4,Ip=5,ws=100,Np=101,Dp=102,Up=103,Fp=104,Op=200,kp=201,Bp=202,zp=203,ud=204,dd=205,Gp=206,Hp=207,Vp=208,Wp=209,Xp=210,$p=211,qp=212,Yp=213,Kp=214,hl=0,ul=1,dl=2,Ar=3,fl=4,pl=5,ml=6,gl=7,xc=0,Zp=1,Jp=2,Yn=0,fd=1,pd=2,md=3,gd=4,vd=5,xd=6,_d=7,yd=300,Ni=301,ts=302,Ta=303,Aa=304,Rr=1e3,qn=1001,Oa=1002,Se=1003,mo=1004,vh=1005,Ye=1006,Qp=1007,es=1008,un=1009,Md=1010,Sd=1011,Cr=1012,_c=1013,Kn=1014,_n=1015,Zn=1016,yc=1017,Mc=1018,Os=1020,bd=35902,wd=35899,Ed=1021,Td=1022,Un=1023,mi=1026,oi=1027,Sc=1028,bc=1029,ns=1030,wc=1031,Ec=1033,Ra=33776,Ca=33777,Pa=33778,La=33779,vl=35840,xl=35841,_l=35842,yl=35843,Ml=36196,Sl=37492,bl=37496,wl=37488,El=37489,ka=37490,Tl=37491,Al=37808,Rl=37809,Cl=37810,Pl=37811,Ll=37812,Il=37813,Nl=37814,Dl=37815,Ul=37816,Fl=37817,Ol=37818,kl=37819,Bl=37820,zl=37821,Gl=36492,Hl=36494,Vl=36495,Wl=36283,Xl=36284,Ba=36285,$l=36286,jp=3200,ql=0,t0=1,Ri="",Ae="srgb",za="srgb-linear",Ga="linear",oe="srgb",go=7680,e0=519,n0=512,i0=513,s0=514,Ad=515,r0=516,a0=517,Rd=518,Cd=519,o0=35044,l0=35048,xh="300 es",Fn=2e3,Pr=2001;function c0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){const n=Ha("canvas");return n.style.display="block",n}const _h={};function yh(...n){const t="THREE."+n.shift();console.log(t,...n)}function Pd(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Wt(...n){n=Pd(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ae(...n){n=Pd(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function li(...n){const t=n.join(" ");t in _h||(_h[t]=!0,Wt(...n))}function u0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const d0={[hl]:hl,[dl]:ml,[fl]:fl,[Ar]:pl,[ul]:ul,[ml]:dl,[gl]:gl,[pl]:Ar};class rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vo=Math.PI/180,Yl=180/Math.PI;function Br(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function f0(n,t){return(n%t+t)%t}function xo(n,t,e){return(1-e)*n+e*t}function Kl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Tc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function p0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function m0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}class Ot{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class as{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],v=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==f||u!==v){let m=l*d+c*f+u*v+h*x;m<0&&(d=-d,f=-f,v=-v,x=-x,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),w=Math.sin(M);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w,l=l*g+d*o,c=c*g+f*o,u=u*g+v*o,h=h*g+x*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+v*o,h=h*g+x*o;const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+u*h+l*f-c*d,t[e+1]=l*v+u*d+c*h-o*f,t[e+2]=c*v+u*f+o*d-l*h,t[e+3]=u*v-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h-d*f*v;break;case"YXZ":this._x=d*u*h+c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h+d*f*v;break;case"ZXY":this._x=d*u*h-c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h-d*f*v;break;case"ZYX":this._x=d*u*h-c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h+d*f*v;break;case"YZX":this._x=d*u*h+c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h-d*f*v;break;case"XZY":this._x=d*u*h-c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h+d*f*v;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _o=new H,Mh=new as;class Xt{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],v=i[8],x=s[0],m=s[3],g=s[6],M=s[1],w=s[4],S=s[7],b=s[2],y=s[5],p=s[8];return r[0]=a*x+o*M+l*b,r[3]=a*m+o*w+l*y,r[6]=a*g+o*S+l*p,r[1]=c*x+u*M+h*b,r[4]=c*m+u*w+h*y,r[7]=c*g+u*S+h*p,r[2]=d*x+f*M+v*b,r[5]=d*m+f*w+v*y,r[8]=d*g+f*S+v*p,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,v=e*h+i*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=h*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yo.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yo=new Xt,Sh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){const n={enabled:!0,workingColorSpace:za,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[za]:{primaries:t,whitePoint:i,transfer:Ga,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),n}const ee=g0();function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ls;class v0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ls===void 0&&(ls=Ha("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ha("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hi(e[i]/255)*255):e[i]=hi(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let x0=0;class Ac{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mo(s[a].image)):r.push(Mo(s[a]))}else r=Mo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Mo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?v0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}let _0=0;const So=new H;class ze extends rs{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,i=qn,s=qn,r=Ye,a=es,o=Un,l=un,c=ze.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Br(),this.name="",this.source=new Ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(So).x}get height(){return this.source.getSize(So).y}get depth(){return this.source.getSize(So).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=yd;ze.DEFAULT_ANISOTROPY=1;class de{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Qt(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],v=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,S=(f+1)/2,b=(g+1)/2,y=(u+d)/4,p=(h+x)/4,_=(v+m)/4;return w>S&&w>b?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=y/i,r=p/i):S>b?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=_/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=p/r,s=_/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-v)*(m-v)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class y0 extends rs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ac(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends y0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ld extends ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class M0 extends ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ce{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,h,d,f,v,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,d,f,v,x,m)}set(t,e,i,s,r,a,o,l,c,u,h,d,f,v,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=v,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,f=a*h,v=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+v*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=v+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,v=c*u,x=c*h;e[0]=d+x*o,e[4]=v*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-v,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,v=c*u,x=c*h;e[0]=d-x*o,e[4]=-a*h,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,f=a*h,v=o*u,x=o*h;e[0]=l*u,e[4]=v*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,v=o*l,x=o*c;e[0]=l*u,e[4]=x-d*h,e[8]=v*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+v,e[10]=d-x*h}else if(t.order==="XZY"){const d=a*l,f=a*c,v=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=a*u,e[9]=f*h-v,e[2]=v*h-f,e[6]=o*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S0,t,b0)}lookAt(t,e,i){const s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Si.crossVectors(i,on),Si.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Si.crossVectors(i,on)),Si.normalize(),$r.crossVectors(on,Si),s[0]=Si.x,s[4]=$r.x,s[8]=on.x,s[1]=Si.y,s[5]=$r.y,s[9]=on.y,s[2]=Si.z,s[6]=$r.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],v=i[2],x=i[6],m=i[10],g=i[14],M=i[3],w=i[7],S=i[11],b=i[15],y=s[0],p=s[4],_=s[8],R=s[12],E=s[1],P=s[5],U=s[9],C=s[13],F=s[2],k=s[6],W=s[10],I=s[14],V=s[3],G=s[7],K=s[11],lt=s[15];return r[0]=a*y+o*E+l*F+c*V,r[4]=a*p+o*P+l*k+c*G,r[8]=a*_+o*U+l*W+c*K,r[12]=a*R+o*C+l*I+c*lt,r[1]=u*y+h*E+d*F+f*V,r[5]=u*p+h*P+d*k+f*G,r[9]=u*_+h*U+d*W+f*K,r[13]=u*R+h*C+d*I+f*lt,r[2]=v*y+x*E+m*F+g*V,r[6]=v*p+x*P+m*k+g*G,r[10]=v*_+x*U+m*W+g*K,r[14]=v*R+x*C+m*I+g*lt,r[3]=M*y+w*E+S*F+b*V,r[7]=M*p+w*P+S*k+b*G,r[11]=M*_+w*U+S*W+b*K,r[15]=M*R+w*C+S*I+b*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],v=t[3],x=t[7],m=t[11],g=t[15],M=l*f-c*d,w=o*f-c*h,S=o*d-l*h,b=a*f-c*u,y=a*d-l*u,p=a*h-o*u;return e*(x*M-m*w+g*S)-i*(v*M-m*b+g*y)+s*(v*w-x*b+g*p)-r*(v*S-x*y+m*p)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],v=t[12],x=t[13],m=t[14],g=t[15],M=e*o-i*a,w=e*l-s*a,S=e*c-r*a,b=i*l-s*o,y=i*c-r*o,p=s*c-r*l,_=u*x-h*v,R=u*m-d*v,E=u*g-f*v,P=h*m-d*x,U=h*g-f*x,C=d*g-f*m,F=M*C-w*U+S*P+b*E-y*R+p*_;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/F;return t[0]=(o*C-l*U+c*P)*k,t[1]=(s*U-i*C-r*P)*k,t[2]=(x*p-m*y+g*b)*k,t[3]=(d*y-h*p-f*b)*k,t[4]=(l*E-a*C-c*R)*k,t[5]=(e*C-s*E+r*R)*k,t[6]=(m*S-v*p-g*w)*k,t[7]=(u*p-d*S+f*w)*k,t[8]=(a*U-o*E+c*_)*k,t[9]=(i*E-e*U-r*_)*k,t[10]=(v*y-x*S+g*M)*k,t[11]=(h*S-u*y-f*M)*k,t[12]=(o*R-a*P-l*_)*k,t[13]=(e*P-i*R+s*_)*k,t[14]=(x*w-v*b-m*M)*k,t[15]=(u*b-h*w+d*M)*k,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,v=r*h,x=a*u,m=a*h,g=o*h,M=l*c,w=l*u,S=l*h,b=i.x,y=i.y,p=i.z;return s[0]=(1-(x+g))*b,s[1]=(f+S)*b,s[2]=(v-w)*b,s[3]=0,s[4]=(f-S)*y,s[5]=(1-(d+g))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(v+w)*p,s[9]=(m-M)*p,s[10]=(1-(d+x))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=cs.set(s[0],s[1],s[2]).length();const o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);const c=1/a,u=1/o,h=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,e.setFromRotationMatrix(An),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Fn,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let v,x;if(l)v=r/(a-r),x=a*r/(a-r);else if(o===Fn)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Pr)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Fn,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let v,x;if(l)v=1/(a-r),x=a/(a-r);else if(o===Fn)v=-2/(a-r),x=-(a+r)/(a-r);else if(o===Pr)v=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const cs=new H,An=new ce,S0=new H(0,0,0),b0=new H(1,1,1),Si=new H,$r=new H,on=new H,wh=new ce,Eh=new as;class Di{constructor(t=0,e=0,i=0,s=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class Id{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let w0=0;const Th=new H,hs=new as,jn=new ce,qr=new H,Zs=new H,E0=new H,T0=new as,Ah=new H(1,0,0),Rh=new H(0,1,0),Ch=new H(0,0,1),Ph={type:"added"},A0={type:"removed"},us={type:"childadded",child:null},bo={type:"childremoved",child:null};let wo=!0,Eo=!0;class tn extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const t=new H,e=new Di,i=new as,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Xt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=wo,this.matrixWorldAutoUpdate=Eo,this.matrixWorldNeedsUpdate=!1,this.layers=new Id,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qr.copy(t):qr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Zs,qr,this.up):jn.lookAt(qr,Zs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(jn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),us.child=t,this.dispatchEvent(us),us.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A0),bo.child=t,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,E0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,T0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Eo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Eo=t}}tn.DEFAULT_UP=new H(0,1,0);class Be extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const R0={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function Ao(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=f0(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ao(a,r,t+1/3),this.g=Ao(a,r,t),this.b=Ao(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Ae){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const i=Nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ee.workingToColorSpace(We.copy(this),t),Math.round(Qt(We.r*255,0,255))*65536+Math.round(Qt(We.g*255,0,255))*256+Math.round(Qt(We.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(We.copy(this),e);const i=We.r,s=We.g,r=We.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Ae){ee.workingToColorSpace(We.copy(this),t);const e=We.r,i=We.g,s=We.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Gi),Rn.s===0&&(Rn.h=Gi.h),Gi.s===0&&(Gi.h=Rn.h);const i=xo(Rn.h,Gi.h,e),s=xo(Rn.s,Gi.s,e),r=xo(Rn.l,Gi.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new zt;zt.NAMES=Nd;class C0 extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Cn=new H,ti=new H,Ro=new H,ei=new H,ds=new H,fs=new H,Lh=new H,Co=new H,Po=new H,Lo=new H,Io=new de,No=new de,Do=new de;class Ci{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Cn.subVectors(t,e),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Cn.subVectors(s,e),ti.subVectors(i,e),Ro.subVectors(t,e);const a=Cn.dot(Cn),o=Cn.dot(ti),l=Cn.dot(Ro),c=ti.dot(ti),u=ti.dot(Ro),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,v=(a*u-o*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(a,ei.y),l.addScaledVector(o,ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Io.setScalar(0),No.setScalar(0),Do.setScalar(0),Io.fromBufferAttribute(t,e),No.fromBufferAttribute(t,i),Do.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Io,r.x),a.addScaledVector(No,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(t,e,i,s){return Cn.subVectors(i,e),ti.subVectors(t,e),Cn.cross(ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Cn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Ci.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;ds.subVectors(s,i),fs.subVectors(r,i),Co.subVectors(t,i);const l=ds.dot(Co),c=fs.dot(Co);if(l<=0&&c<=0)return e.copy(i);Po.subVectors(t,s);const u=ds.dot(Po),h=fs.dot(Po);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(ds,a);Lo.subVectors(t,r);const f=ds.dot(Lo),v=fs.dot(Lo);if(v>=0&&f<=v)return e.copy(r);const x=f*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(fs,o);const m=u*v-f*h;if(m<=0&&h-u>=0&&f-v>=0)return Lh.subVectors(r,s),o=(h-u)/(h-u+(f-v)),e.copy(s).addScaledVector(Lh,o);const g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class os{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yr.copy(i.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),Kr.subVectors(this.max,Js),ps.subVectors(t.a,Js),ms.subVectors(t.b,Js),gs.subVectors(t.c,Js),!Uo(P0,ps,ms,gs,Kr)))return!1;bi.subVectors(ms,ps),wi.subVectors(gs,ms),Hi.subVectors(ps,gs);let e=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return Uo(e,ps,ms,gs,Kr)?(Zr.crossVectors(bi,wi),e=[Zr.x,Zr.y,Zr.z],Uo(e,ps,ms,gs,Kr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ni=[new H,new H,new H,new H,new H,new H,new H,new H],Pn=new H,Yr=new os,ps=new H,ms=new H,gs=new H,bi=new H,wi=new H,Hi=new H,Js=new H,Kr=new H,Zr=new H,Vi=new H,P0=[1,0,0,0,1,0,0,0,1];function Uo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Vi.fromArray(n,r);const o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),u=i.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Te=new H,Jr=new Ot;let L0=0;class Ke extends rs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=o0,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):p0(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):m0(t,this.array)}}class Dd extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ud extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Fe extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}}const I0=new os,Qs=new H,Fo=new H;class zr{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):I0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);const e=Qs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Fo)),this.expandByPoint(Qs.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let N0=0;const pn=new ce,Oo=new tn,vs=new H,ln=new os,js=new os,Bn=new H,Qr=new H,jr=new H;class Ze extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(c0(t)?Ud:Dd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return Oo.lookAt(t),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Qr.addVectors(this.boundingBox.min,ln.min),jr.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Qr),this.boundingBox.expandByPoint(jr)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const i=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Qr.addVectors(ln.min,js.min),jr.addVectors(ln.max,js.max),ln.expandByPoint(Qr),ln.expandByPoint(jr)):(ln.expandByPoint(js.min),ln.expandByPoint(js.max))}ln.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Bn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Bn.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(t,c),Bn.add(vs)),s=Math.max(s,i.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new H,l[R]=new H;const u=new H,h=new H,d=new H,f=new Ot,v=new Ot,x=new Ot,m=new H,g=new H;function M(R,E,P){c[R]=c[E]=c[P]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,P),f.fromBufferAttribute(r,R),v.fromBufferAttribute(r,E),x.fromBufferAttribute(r,P),h.sub(u),d.sub(u),v.sub(f),x.sub(f);const U=1/(v.x*x.y-x.x*v.y);isFinite(U)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-v.y).multiplyScalar(U),g.copy(d).multiplyScalar(v.x).addScaledVector(h,-x.x).multiplyScalar(U),o[R].add(m),o[E].add(m),o[P].add(m),l[R].add(g),l[E].add(g),l[P].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,E=w.length;R<E;++R){const P=w[R],U=P.start,C=P.count;for(let F=U,k=Math.min(t.count,U+C);F<k;F+=3)M(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const S=new H,b=new H,y=new H,p=new H;function _(R){y.fromBufferAttribute(s,R),p.copy(y);const E=o[R];S.copy(E),S.sub(y.multiplyScalar(y.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),b.crossVectors(p,E);const U=b.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,U)}for(let R=0,E=i.count;R<E;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,v=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let g=0;g<u;g++)d[v++]=c[f++]}return new Ke(d,u,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ze,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ko=new H,D0=new H,U0=new Xt;class Ti{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ko.subVectors(i,e).cross(D0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(ko),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||U0.getNormalMatrix(t),s=this.coplanarPoint(ko).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let F0=0;class Gr extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=dr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ud,this.blendDst=dd,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ii=new H,Bo=new H,ta=new H,ea=new H;class O0{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bo.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),ea.copy(this.origin).sub(Bo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ta),o=ea.dot(this.direction),l=-ea.dot(ta),c=ea.lengthSq(),u=Math.abs(1-a*a);let h,d,f,v;if(u>0)if(h=a*l-o,d=a*o-l,v=r*u,h>=0)if(d>=-v)if(d<=v){const x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bo).addScaledVector(ta,d),f}intersectSphere(t,e){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);const i=ii.dot(this.direction),s=ii.dot(ii)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,v=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,M=i.y-a.y,w=i.z-a.z,S=Math.abs(l),b=Math.abs(c),y=Math.abs(u);let p,_,R,E,P,U,C,F,k,W,I,V;if(S>=b&&S>=y?(R=l,U=h,k=v,V=g,l>=0?(p=c,_=u,E=d,P=f,C=x,F=m,W=M,I=w):(p=u,_=c,E=f,P=d,C=m,F=x,W=w,I=M)):b>=y?(R=c,U=d,k=x,V=M,c>=0?(p=u,_=l,E=f,P=h,C=m,F=v,W=w,I=g):(p=l,_=u,E=h,P=f,C=v,F=m,W=g,I=w)):(R=u,U=f,k=m,V=w,u>=0?(p=l,_=c,E=h,P=d,C=v,F=x,W=g,I=M):(p=c,_=l,E=d,P=h,C=x,F=v,W=M,I=g)),R===0)return null;const G=p/R,K=_/R,lt=1/R,ut=E-G*U,At=P-K*U,J=C-G*k,mt=F-K*k,_t=W-G*V,Tt=I-K*V,ht=_t*mt-Tt*J,vt=ut*Tt-At*_t,at=J*At-mt*ut;if(s){if(ht<0||vt<0||at<0)return null}else if((ht<0||vt<0||at<0)&&(ht>0||vt>0||at>0))return null;const ot=ht+vt+at;if(ot===0)return null;const St=lt*(ht*U+vt*k+at*V);return(ot>0?St<0:St>0)?null:this.at(St/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jn extends Gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ih=new ce,Wi=new O0,na=new zr,Nh=new H,ia=new H,sa=new H,ra=new H,Dh=new H,Uh=new H,Fh=new H,aa=new Ot,oa=new Ot,la=new Ot,zo=new de,ca=new de,Oh=new H,ha=new H;class ie extends tn{constructor(t=new Ze,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){ca.setScalar(0);for(let c=0,u=a.length;c<u;c++){const h=l[c];h!==0&&(zo.fromBufferAttribute(a[c],e),o?ca.addScaledVector(zo,h):ca.addScaledVector(zo.sub(i),h))}i.add(ca)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(na.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(na,Nh)===null||Wi.origin.distanceToSquared(Nh)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(Ih),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=d.length;v<x;v++){const m=d[v],g=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,b=w;S<b;S+=3){const y=o.getX(S),p=o.getX(S+1),_=o.getX(S+2);s=ua(this,g,t,i,c,u,h,y,p,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=v,g=x;m<g;m+=3){const M=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=ua(this,a,t,i,c,u,h,M,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=d.length;v<x;v++){const m=d[v],g=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,b=w;S<b;S+=3){const y=S,p=S+1,_=S+2;s=ua(this,g,t,i,c,u,h,y,p,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=v,g=x;m<g;m+=3){const M=m,w=m+1,S=m+2;s=ua(this,a,t,i,c,u,h,M,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function k0(n,t,e,i,s,r,a,o){let l;if(t.side===rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;ha.copy(o),ha.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:n}}function ua(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ia),n.getVertexAttribute("position",l,sa),n.getVertexAttribute("position",c,ra);const u=k0(n,t,e,i,ia,sa,ra,Oh);if(u){const h=new H;Ci.getBarycoord(Oh,ia,sa,ra,h),s&&(n.getVertexAttribute("uv",o,aa),n.getVertexAttribute("uv",l,oa),n.getVertexAttribute("uv",c,la),u.uv=new Ot().addScaledVector(aa,h.x).addScaledVector(oa,h.y).addScaledVector(la,h.z)),r&&(n.getVertexAttribute("uv1",o,aa),n.getVertexAttribute("uv1",l,oa),n.getVertexAttribute("uv1",c,la),u.uv1=new Ot().addScaledVector(aa,h.x).addScaledVector(oa,h.y).addScaledVector(la,h.z)),a&&(n.getVertexAttribute("normal",o,Dh),n.getVertexAttribute("normal",l,Uh),n.getVertexAttribute("normal",c,Fh),u.normal=new H().addScaledVector(Dh,h.x).addScaledVector(Uh,h.y).addScaledVector(Fh,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new H,materialIndex:0};Ci.getNormal(ia,sa,ra,d.normal),u.face=d,u.barycoord=h}return u}class Rc extends ze{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Se,u=Se,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zl extends Ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new ce,kh=new ce,da=[],Bh=new os,B0=new ce,tr=new ie,er=new zr;class Va extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,B0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xs),Bh.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(Bh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xs),er.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),kh.multiplyMatrices(i,xs),tr.matrixWorld=kh,tr.raycast(t,da);for(let a=0,o=da.length;a<o;a++){const l=da[a];l.instanceId=r,l.object=this,e.push(l)}da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rc(new Float32Array(s*this.count),s,this.count,Sc,_n));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Xi=new zr,z0=new Ot(.5,.5),fa=new H;class Lr{constructor(t=new Ti,e=new Ti,i=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],v=r[8],x=r[9],m=r[10],g=r[11],M=r[12],w=r[13],S=r[14],b=r[15];if(s[0].setComponents(c-a,f-u,g-v,b-M).normalize(),s[1].setComponents(c+a,f+u,g+v,b+M).normalize(),s[2].setComponents(c+o,f+h,g+x,b+w).normalize(),s[3].setComponents(c-o,f-h,g-x,b-w).normalize(),i)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,g-m,b-S).normalize();else if(s[4].setComponents(c-l,f-d,g-m,b-S).normalize(),e===Fn)s[5].setComponents(c+l,f+d,g+m,b+S).normalize();else if(e===Pr)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=z0.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const zh=new ce;class Cc{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Lr),i[s].setFromProjectionMatrix(zh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Lr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Cc().copy(this)}}class Fd extends ze{constructor(t=[],e=Ni,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ui extends ze{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ks extends ze{constructor(t,e,i=Kn,s,r,a,o=Se,l=Se,c,u=mi,h=1){if(u!==mi&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ac(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Od extends ks{constructor(t,e=Kn,i=Ni,s,r,a=Se,o=Se,l,c=mi){const u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class kd extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class di extends Ze{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(h,2));function v(x,m,g,M,w,S,b,y,p,_,R){const E=S/p,P=b/_,U=S/2,C=b/2,F=y/2,k=p+1,W=_+1;let I=0,V=0;const G=new H;for(let K=0;K<W;K++){const lt=K*P-C;for(let ut=0;ut<k;ut++){const At=ut*E-U;G[x]=At*M,G[m]=lt*w,G[g]=F,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=y>0?1:-1,u.push(G.x,G.y,G.z),h.push(ut/p),h.push(1-K/_),I+=1}}for(let K=0;K<_;K++)for(let lt=0;lt<p;lt++){const ut=d+lt+k*K,At=d+lt+k*(K+1),J=d+(lt+1)+k*(K+1),mt=d+(lt+1)+k*K;l.push(ut,At,mt),l.push(At,J,mt),V+=6}o.addGroup(f,V,R),f+=V,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class xi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],d=i[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new H,s=[],r=[],a=[],o=new H,l=new ce;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Bd extends xi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ot){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class G0 extends Bd{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Gh=new H,Hh=new H,Go=new Pc,Ho=new Pc,Vo=new Pc;class Wa extends xi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Hh.subVectors(s[0],s[1]).add(s[0]),c=Hh);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Gh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Gh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),v<1e-4&&(v=x),m<1e-4&&(m=x),Go.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,v,x,m),Ho.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,v,x,m),Vo.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,v,x,m)}else this.curveType==="catmullrom"&&(Go.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ho.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Vo.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Go.calc(l),Ho.calc(l),Vo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vh(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function H0(n,t){const e=1-n;return e*e*t}function V0(n,t){return 2*(1-n)*n*t}function W0(n,t){return n*n*t}function fr(n,t,e,i){return H0(n,t)+V0(n,e)+W0(n,i)}function X0(n,t){const e=1-n;return e*e*e*t}function $0(n,t){const e=1-n;return 3*e*e*n*t}function q0(n,t){return 3*(1-n)*n*n*t}function Y0(n,t){return n*n*n*t}function pr(n,t,e,i,s){return X0(n,t)+$0(n,e)+q0(n,i)+Y0(n,s)}class K0 extends xi{constructor(t=new Ot,e=new Ot,i=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ot){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pr(t,s.x,r.x,a.x,o.x),pr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Z0 extends xi{constructor(t=new H,e=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new H){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pr(t,s.x,r.x,a.x,o.x),pr(t,s.y,r.y,a.y,o.y),pr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class J0 extends xi{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Q0 extends xi{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class j0 extends xi{constructor(t=new Ot,e=new Ot,i=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ot){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends xi{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y),fr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tm extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Vh(o,l.x,c.x,u.x,h.x),Vh(o,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}}var em=Object.freeze({__proto__:null,ArcCurve:G0,CatmullRomCurve3:Wa,CubicBezierCurve:K0,CubicBezierCurve3:Z0,EllipseCurve:Bd,LineCurve:J0,LineCurve3:Q0,QuadraticBezierCurve:j0,QuadraticBezierCurve3:zd,SplineCurve:tm});function nm(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Gd(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=om(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,h=l;for(let d=e;d<s;d+=e){const f=n[d],v=n[d+1];f<o&&(o=f),v<l&&(l=v),f>u&&(u=f),v>h&&(h=v)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Ir(r,a,e,o,l,c,0),a}function Gd(n,t,e,i,s){let r;if(s===xm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Wh(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Wh(a/i|0,n[a],n[a+1],r);return r&&Bs(r,r.next)&&(Dr(r),r=r.next),r}function is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Bs(e,e.next)||_e(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ir(n,t,e,i,s,r,a){if(!n)return;!a&&r&&dm(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?sm(n,i,s,r):im(n)){t.push(l.i,n.i,c.i),Dr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=rm(is(n),t),Ir(n,t,e,i,s,r,2)):a===2&&am(n,t,e,i,s,r):Ir(is(n),t,e,i,s,r,1);break}}}function im(n){const t=n.prev,e=n,i=n.next;if(_e(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let v=i.next;for(;v!==t;){if(v.x>=u&&v.x<=d&&v.y>=h&&v.y<=f&&or(s,o,r,l,a,c,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function sm(n,t,e,i){const s=n.prev,r=n,a=n.next;if(_e(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),v=Math.min(u,h,d),x=Math.max(o,l,c),m=Math.max(u,h,d),g=Jl(f,v,t,e,i),M=Jl(x,m,t,e,i);let w=n.prevZ,S=n.nextZ;for(;w&&w.z>=g&&S&&S.z<=M;){if(w.x>=f&&w.x<=x&&w.y>=v&&w.y<=m&&w!==s&&w!==a&&or(o,u,l,h,c,d,w.x,w.y)&&_e(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=x&&S.y>=v&&S.y<=m&&S!==s&&S!==a&&or(o,u,l,h,c,d,S.x,S.y)&&_e(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=x&&w.y>=v&&w.y<=m&&w!==s&&w!==a&&or(o,u,l,h,c,d,w.x,w.y)&&_e(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=x&&S.y>=v&&S.y<=m&&S!==s&&S!==a&&or(o,u,l,h,c,d,S.x,S.y)&&_e(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function rm(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Bs(i,s)&&Vd(i,e,e.next,s)&&Nr(i,s)&&Nr(s,i)&&(t.push(i.i,e.i,s.i),Dr(e),Dr(e.next),e=n=s),e=e.next}while(e!==n);return is(e)}function am(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mm(a,o)){let l=Wd(a,o);a=is(a,a.next),l=is(l,l.next),Ir(a,t,e,i,s,r,0),Ir(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function om(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Gd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(pm(c))}s.sort(lm);for(let r=0;r<s.length;r++)e=cm(s[r],e);return e}function lm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function cm(n,t){const e=hm(n,t);if(!e)return t;const i=Wd(e,n);return is(i,i.next),is(e,e.next)}function hm(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if(Bs(n,e))return e;do{if(Bs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Hd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const h=Math.abs(s-e.y)/(i-e.x);Nr(e,n)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&um(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function um(n,t){return _e(n.prev,n,t.prev)<0&&_e(t.next,n,n.next)<0}function dm(n,t,e,i){let s=n;do s.z===0&&(s.z=Jl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fm(s)}function fm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Jl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function pm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Hd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function or(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Hd(n,t,e,i,s,r,a,o)}function mm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!gm(n,t)&&(Nr(n,t)&&Nr(t,n)&&vm(n,t)&&(_e(n.prev,n,t.prev)||_e(n,t.prev,t))||Bs(n,t)&&_e(n.prev,n,n.next)>0&&_e(t.prev,t,t.next)>0)}function _e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Bs(n,t){return n.x===t.x&&n.y===t.y}function Vd(n,t,e,i){const s=ma(_e(n,t,e)),r=ma(_e(n,t,i)),a=ma(_e(e,i,n)),o=ma(_e(e,i,t));return!!(s!==r&&a!==o||s===0&&pa(n,e,t)||r===0&&pa(n,i,t)||a===0&&pa(e,n,i)||o===0&&pa(e,t,i))}function pa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ma(n){return n>0?1:n<0?-1:0}function gm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Vd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Nr(n,t){return _e(n.prev,n,n.next)<0?_e(n,t,n.next)>=0&&_e(n,n.prev,t)>=0:_e(n,t,n.prev)<0||_e(n,n.next,t)<0}function vm(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Wd(n,t){const e=Ql(n.i,n.x,n.y),i=Ql(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wh(n,t,e,i){const s=Ql(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Dr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ql(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class _m{static triangulate(t,e,i=2){return nm(t,e,i)}}class Yi{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Yi.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Xh(t),$h(i,t);let a=t.length;e.forEach(Xh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,$h(i,e[l]);const o=_m.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Xh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function $h(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Pe extends Ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],v=[],x=[],m=[];for(let g=0;g<u;g++){const M=g*d-a;for(let w=0;w<c;w++){const S=w*h-r;v.push(S,-M,0),x.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const w=M+c*g,S=M+c*(g+1),b=M+1+c*(g+1),y=M+1+c*g;f.push(w,S,y),f.push(S,b,y)}this.setIndex(f),this.setAttribute("position",new Fe(v,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Lc extends Ze{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=t;const d=(e-t)/s,f=new H,v=new Ot;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const g=r+m/i*a;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,u.push(v.x,v.y)}h+=d}for(let x=0;x<s;x++){const m=x*(i+1);for(let g=0;g<i;g++){const M=g+m,w=M,S=M+i+1,b=M+i+2,y=M+1;o.push(w,S,y),o.push(S,b,y)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ic extends Ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new H,d=new H,f=[],v=[],x=[],m=[];for(let g=0;g<=i;g++){const M=[],w=g/i,S=a+w*o,b=t*Math.cos(S),y=Math.sqrt(t*t-b*b);let p=0;g===0&&a===0?p=.5/e:g===i&&l===Math.PI&&(p=-.5/e);for(let _=0;_<=e;_++){const R=_/e,E=s+R*r;h.x=-y*Math.cos(E),h.y=b,h.z=y*Math.sin(E),v.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(R+p,1-w),M.push(c++)}u.push(M)}for(let g=0;g<i;g++)for(let M=0;M<e;M++){const w=u[g][M+1],S=u[g][M],b=u[g+1][M],y=u[g+1][M+1];(g!==0||a>0)&&f.push(w,S,y),(g!==i-1||l<Math.PI)&&f.push(S,b,y)}this.setIndex(f),this.setAttribute("position",new Fe(v,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Nc extends Ze{constructor(t=new zd(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new H,l=new H,c=new Ot;let u=new H;const h=[],d=[],f=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new Fe(h,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function x(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),M(),g()}function m(w){u=t.getPointAt(w/e,u);const S=a.normals[w],b=a.binormals[w];for(let y=0;y<=s;y++){const p=y/s*Math.PI*2,_=Math.sin(p),R=-Math.cos(p);l.x=R*S.x+_*b.x,l.y=R*S.y+_*b.y,l.z=R*S.z+_*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=e;w++)for(let S=1;S<=s;S++){const b=(s+1)*(w-1)+(S-1),y=(s+1)*w+(S-1),p=(s+1)*w+S,_=(s+1)*(w-1)+S;v.push(b,y,_),v.push(y,p,_)}}function M(){for(let w=0;w<=e;w++)for(let S=0;S<=s;S++)c.x=w/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Nc(new em[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function zs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(qh(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Qe(n){const t={};for(let e=0;e<n.length;e++){const i=zs(n[e]);for(const s in i)t[s]=i[s]}return t}function qh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ym(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Mm={clone:zs,merge:Qe};var Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends Gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new de().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class wm extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vi extends Gr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Em extends Gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tm extends Gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $d extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Am extends $d{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Wo=new ce,Yh=new H,Kh=new H;class Rm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),Kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Wo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Pr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ga=new H,va=new as,zn=new H;class Dc extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ga,va,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,va,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ga,va,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,va,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ei=new H,Zh=new Ot,Jh=new Ot;class Dn extends Dc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Yl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yl*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class qd extends Dc{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cm extends Rm{constructor(){super(new qd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pm extends $d{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Cm}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Lm extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const _s=-90,ys=1;class Uc extends tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn(_s,ys,t,e);s.layers=this.layers,this.add(s);const r=new Dn(_s,ys,t,e);r.layers=this.layers,this.add(r);const a=new Dn(_s,ys,t,e);a.layers=this.layers,this.add(a);const o=new Dn(_s,ys,t,e);o.layers=this.layers,this.add(o);const l=new Dn(_s,ys,t,e);l.layers=this.layers,this.add(l);const c=new Dn(_s,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Im extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Qh(n,t,e,i){const s=Nm(i);switch(e){case Ed:return n*t;case Sc:return n*t/s.components*s.byteLength;case bc:return n*t/s.components*s.byteLength;case ns:return n*t*2/s.components*s.byteLength;case wc:return n*t*2/s.components*s.byteLength;case Td:return n*t*3/s.components*s.byteLength;case Un:return n*t*4/s.components*s.byteLength;case Ec:return n*t*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:case yl:return Math.max(n,16)*Math.max(t,8)/4;case vl:case _l:return Math.max(n,8)*Math.max(t,8)/2;case Ml:case Sl:case wl:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bl:case ka:case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ba:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nm(n){switch(n){case un:case Md:return{byteLength:1,components:1};case Cr:case Sd:case Zn:return{byteLength:2,components:1};case yc:case Mc:return{byteLength:2,components:4};case Kn:case _c:case _n:return{byteLength:4,components:1};case bd:case wd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vc}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vc);function Yd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Dm(n){const t=new WeakMap;function e(l,c){const u=l.array,h=l.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,h),l.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=n.HALF_FLOAT;else if(u instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){const h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let v=1;v<d.length;v++){const x=d[f],m=d[v];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let v=0,x=d.length;v<x;v++){const m=d[v];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Km=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tg=`#ifdef USE_ANISOTROPY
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Ig=`uniform sampler2D dfgLUT;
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
}`,Ng=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iv=`#ifdef USE_NORMALMAP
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
#endif`,sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ov=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_v=`float getShadowMask() {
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,wv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Av=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uv=`uniform sampler2D t2D;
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ov=`uniform float backgroundBlurriness;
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`#include <common>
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
}`,Gv=`#if DEPTH_PACKING == 3200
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
}`,Hv=`#define DISTANCE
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
}`,Vv=`#define DISTANCE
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`uniform float scale;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Zv=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,Qv=`#define MATCAP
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
}`,jv=`#define MATCAP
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
}`,tx=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,sx=`#define STANDARD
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
}`,rx=`#define STANDARD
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
}`,ax=`#define TOON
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
}`,ox=`#define TOON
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
}`,lx=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,dx=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:km,alphatest_fragment:Bm,alphatest_pars_fragment:zm,aomap_fragment:Gm,aomap_pars_fragment:Hm,batching_pars_vertex:Vm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:$m,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:Km,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:jm,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ng,color_vertex:ig,common:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:ag,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Tg,envmap_vertex:gg,fog_vertex:vg,fog_pars_vertex:xg,fog_fragment:_g,fog_pars_fragment:yg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Sg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:wg,lights_pars_begin:Eg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Ng,lights_fragment_maps:Dg,lights_fragment_end:Ug,lightprobes_pars_fragment:Fg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:zg,map_fragment:Gg,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:$g,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:Kg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Qg,normal_fragment_maps:jg,normal_pars_fragment:tv,normal_pars_vertex:ev,normal_vertex:nv,normalmap_pars_fragment:iv,clearcoat_normal_fragment_begin:sv,clearcoat_normal_fragment_maps:rv,clearcoat_pars_fragment:av,iridescence_pars_fragment:ov,opaque_fragment:lv,packing:cv,premultiplied_alpha_fragment:hv,project_vertex:uv,dithering_fragment:dv,dithering_pars_fragment:fv,roughnessmap_fragment:pv,roughnessmap_pars_fragment:mv,shadowmap_pars_fragment:gv,shadowmap_pars_vertex:vv,shadowmap_vertex:xv,shadowmask_pars_fragment:_v,skinbase_vertex:yv,skinning_pars_vertex:Mv,skinning_vertex:Sv,skinnormal_vertex:bv,specularmap_fragment:wv,specularmap_pars_fragment:Ev,tonemapping_fragment:Tv,tonemapping_pars_fragment:Av,transmission_fragment:Rv,transmission_pars_fragment:Cv,uv_pars_fragment:Pv,uv_pars_vertex:Lv,uv_vertex:Iv,worldpos_vertex:Nv,background_vert:Dv,background_frag:Uv,backgroundCube_vert:Fv,backgroundCube_frag:Ov,cube_vert:kv,cube_frag:Bv,depth_vert:zv,depth_frag:Gv,distance_vert:Hv,distance_frag:Vv,equirect_vert:Wv,equirect_frag:Xv,linedashed_vert:$v,linedashed_frag:qv,meshbasic_vert:Yv,meshbasic_frag:Kv,meshlambert_vert:Zv,meshlambert_frag:Jv,meshmatcap_vert:Qv,meshmatcap_frag:jv,meshnormal_vert:tx,meshnormal_frag:ex,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:sx,meshphysical_frag:rx,meshtoon_vert:ax,meshtoon_frag:ox,points_vert:lx,points_frag:cx,shadow_vert:hx,shadow_frag:ux,sprite_vert:dx,sprite_frag:fx};class Fc extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Ls});r.uniforms.tEquirect.value=e;const a=new ie(s,r),o=e.minFilter;return e.minFilter===es&&(e.minFilter=Ye),new Uc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class Kd{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Uc(1,10,null),this._boxMesh=new ie(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ni||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Xa(n,t,e){return new Fc(n,{minFilter:es,generateMipmaps:t,type:Zn,colorSpace:za,depthBuffer:e})}function qs(n,t,e){return new gi({name:n,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:rn,blending:Ls,depthTest:!1,depthWrite:!1})}function jh(n){return qs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tu(n){return qs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const px=256,eu=256,mx=512;class gx{constructor(t){this._cubeMapGenerator=new Kd(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Kl(6/r),16),px),o=Math.min(2*a,eu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Xa(a,!1,!1),i.texture.minFilter=Ye);const h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vx());const d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Ni||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Kl(s),eu),mx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function vx(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const wt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Vn={basic:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Qe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Qe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Qe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Qe([wt.points,wt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Qe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Qe([wt.common,wt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Qe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Qe([wt.sprite,wt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:Qe([wt.common,wt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:Qe([wt.lights,wt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Vn.physical={uniforms:Qe([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const xa={r:0,b:0,g:0},xx=new ce,Zd=new Xt;Zd.set(-1,0,0,0,1,0,0,0,1);function _x(n,t,e,i,s,r){const a=new zt(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,v=null;function x(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){const p=y.mapping;(p===Ni||p===ts||p===Ta||p===Aa)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(b):y=t.get(y)}return y}function m(b){const y=b.background;let p=f.get(b);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(b,p));const _=b.backgroundBlurriness;if(p.texture!==y||p.version!==y.pmremVersion||p.blurriness!==_){const R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new gx(n)),p.renderTarget=v.fromTexture(y,_,p.renderTarget),p.texture!==y&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),y.addEventListener("dispose",p.onTextureDispose),p.texture=y),p.version=y.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function g(b){let y=!1;const p=x(b);p===null?w(a,o):p&&p.isColor&&(w(p,1),y=!0);const _=n.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(b,y){const p=x(y);p&&p.isCubeTexture?(c===void 0&&(c=new ie(new di(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:zs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(y.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zd),c.material.toneMapped=ee.getTransfer(p.colorSpace)!==oe,(u!==p||h!==p.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ie(new Pe(2,2),new gi({name:"BackgroundMaterial",uniforms:zs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ee.getTransfer(p.colorSpace)!==oe,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,y){b.getRGB(xa,Xd(n)),e.buffers.color.setClear(xa.r,xa.g,xa.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,w(a,o)},render:g,addToRenderList:M,dispose:S}}function yx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(P,U,C,F,k){let W=!1;const I=h(P,F,C,U);r!==I&&(r=I,c(r.object)),W=f(P,F,C,k),W&&v(P,F,C,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,S(P,U,C,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function h(P,U,C,F){const k=F.wireframe===!0;let W=i[U.id];W===void 0&&(W={},i[U.id]=W);const I=P.isInstancedMesh===!0?P.id:0;let V=W[I];V===void 0&&(V={},W[I]=V);let G=V[C.id];G===void 0&&(G={},V[C.id]=G);let K=G[k];return K===void 0&&(K=d(l()),G[k]=K),K}function d(P){const U=[],C=[],F=[];for(let k=0;k<e;k++)U[k]=0,C[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:F,object:P,attributes:{},index:null}}function f(P,U,C,F){const k=r.attributes,W=U.attributes;let I=0;const V=C.getAttributes();for(const G in V)if(V[G].location>=0){const lt=k[G];let ut=W[G];if(ut===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ut=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ut=P.instanceColor)),lt===void 0||lt.attribute!==ut||ut&&lt.data!==ut.data)return!0;I++}return r.attributesNum!==I||r.index!==F}function v(P,U,C,F){const k={},W=U.attributes;let I=0;const V=C.getAttributes();for(const G in V)if(V[G].location>=0){let lt=W[G];lt===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(lt=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(lt=P.instanceColor));const ut={};ut.attribute=lt,lt&&lt.data&&(ut.data=lt.data),k[G]=ut,I++}r.attributes=k,r.attributesNum=I,r.index=F}function x(){const P=r.newAttributes;for(let U=0,C=P.length;U<C;U++)P[U]=0}function m(P){g(P,0)}function g(P,U){const C=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;C[P]=1,F[P]===0&&(n.enableVertexAttribArray(P),F[P]=1),k[P]!==U&&(n.vertexAttribDivisor(P,U),k[P]=U)}function M(){const P=r.newAttributes,U=r.enabledAttributes;for(let C=0,F=U.length;C<F;C++)U[C]!==P[C]&&(n.disableVertexAttribArray(C),U[C]=0)}function w(P,U,C,F,k,W,I){I===!0?n.vertexAttribIPointer(P,U,C,k,W):n.vertexAttribPointer(P,U,C,F,k,W)}function S(P,U,C,F){x();const k=F.attributes,W=C.getAttributes(),I=U.defaultAttributeValues;for(const V in W){const G=W[V];if(G.location>=0){let K=k[V];if(K===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){const lt=K.normalized,ut=K.itemSize,At=t.get(K);if(At===void 0)continue;const J=At.buffer,mt=At.type,_t=At.bytesPerElement,Tt=mt===n.INT||mt===n.UNSIGNED_INT||K.gpuType===_c;if(K.isInterleavedBufferAttribute){const ht=K.data,vt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,at=K.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)g(G.location+ot,ht.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ot=0;ot<G.locationSize;ot++)w(G.location+ot,ut/G.locationSize,mt,lt,vt*_t,(at+ut/G.locationSize*ot)*_t,Tt)}else{if(K.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht,K.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ht=0;ht<G.locationSize;ht++)w(G.location+ht,ut/G.locationSize,mt,lt,ut*_t,ut/G.locationSize*ht*_t,Tt)}}else if(I!==void 0){const lt=I[V];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(G.location,lt);break;case 3:n.vertexAttrib3fv(G.location,lt);break;case 4:n.vertexAttrib4fv(G.location,lt);break;default:n.vertexAttrib1fv(G.location,lt)}}}}M()}function b(){R();for(const P in i){const U=i[P];for(const C in U){const F=U[C];for(const k in F){const W=F[k];for(const I in W)u(W[I].object),delete W[I];delete F[k]}}delete i[P]}}function y(P){if(i[P.id]===void 0)return;const U=i[P.id];for(const C in U){const F=U[C];for(const k in F){const W=F[k];for(const I in W)u(W[I].object),delete W[I];delete F[k]}}delete i[P.id]}function p(P){for(const U in i){const C=i[U];for(const F in C){const k=C[F];if(k[P.id]===void 0)continue;const W=k[P.id];for(const I in W)u(W[I].object),delete W[I];delete k[P.id]}}}function _(P){for(const U in i){const C=i[U],F=P.isInstancedMesh===!0?P.id:0,k=C[F];if(k!==void 0){for(const W in k){const I=k[W];for(const V in I)u(I[V].object),delete I[V];delete k[W]}delete C[F],Object.keys(C).length===0&&delete i[U]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Mx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Un&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const _=p===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==un&&p!==_n&&!_&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:b,samples:y}}function bx(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Ti,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const v=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{const M=r?0:i,w=M*4;let S=g.clippingState||null;l.value=S,S=u(v,d,w,f);for(let b=0;b!==w;++b)S[b]=e[b];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,v){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,v!==!0||m===null){const g=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,S=f;w!==x;++w,S+=4)a.copy(h[w]).applyMatrix4(M,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}const nu=256,wx=3,Ex=20,Jd=256,Qd=16,Tx=3,Ax=new H,Rx=new zt;class $a{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Ax}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,v=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Rx));const m=new Uc(i,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=v,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nu,Kl(t))}_fromTexture(t,e){t.mapping===Ni||t.mapping===ts?this._setSize(t.image.length===0?nu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Xa(t,!1,!1),i=Math.log2(t)-wx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cx(),this._integrationMaterial=Px());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qd);for(let a=0;a<=i;a++){const o=$a.lodToRoughness(a,i);if(a>i-Tx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lx());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}}function Cx(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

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
	`)}function Px(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function Lx(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ex}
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
	`)}function Ix(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Ta||f===Aa)if(t.has(d)){const v=t.get(d).texture;return o(v,d.mapping)}else{const v=d.image;if(v&&v.height>0){const x=new Fc(v.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,v=f===Ta||f===Aa,x=f===Ni||f===ts;if(v||x){let m=e.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new $a(n)),m=v?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return v&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new $a(n)),m=v?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===Ta?d.mapping=Ni:f===Aa&&(d.mapping=ts),d}function l(d){let f=0;const v=6;for(let x=0;x<v;x++)d[x]!==void 0&&f++;return f===v}function c(d){const f=d.target;f.removeEventListener("dispose",c);const v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Nx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&li("WebGLRenderer: "+i+" extension not supported."),s}}}function Dx(n,t,e,i){const s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(const m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);const x=r.get(v);x&&(t.remove(x),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(v){const x=v.attributes;for(const m in x)t.update(x[m],n.ARRAY_BUFFER)}function h(v){const x=v.index,m=v.attributes.position;let g=0;if(m===void 0)return;const M=x!==null?x.count:m.count-1,w=m.count>=65535?Ud:Dd,S=new w(Math.ceil(M/3)*6,1),b=S.array;if(x!==null){const p=x.array;g=x.version;for(let _=0,R=0;_<M;_+=3){const E=p[_+0],P=p[_+1],U=p[_+2];b[R++]=E,b[R++]=P,b[R++]=P,b[R++]=U,b[R++]=U,b[R++]=E}}else{g=m.version;for(let p=0,_=0;p<M;p+=3){const R=p+0,E=p+1,P=p+2;b[_++]=R,b[_++]=E,b[_++]=E,b[_++]=P,b[_++]=P,b[_++]=R}}S.version=g;const y=r.get(v);y&&t.remove(y),r.set(v,S)}function d(v){const x=r.get(v);if(x){const m=v.index;m!==null&&x.version<m.version&&h(v)}else h(v);return r.get(v)}function f(){for(const v in s){const x=s[v].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Ux(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),e.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),e.update(d,i,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Fx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ox(n,t,e){const i=new WeakMap,s=new de;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let E=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();const v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let S=0;v===!0&&(S=1),x===!0&&(S=2),m===!0&&(S=3);let b=o.attributes.position.count*S,y=1;b>t.maxTextureSize&&(y=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const p=new Float32Array(b*y*4*h),_=new Ld(p,b,y,h);_.type=_n,_.needsUpdate=!0;const R=S*4;for(let P=0;P<h;P++){const U=g[P],C=M[P],F=w[P],k=b*y*4*P;for(let W=0;W<U.count;W++){const I=W*R;v===!0&&(s.fromBufferAttribute(U,W),p[k+I+0]=s.x,p[k+I+1]=s.y,p[k+I+2]=s.z,p[k+I+3]=0),x===!0&&(s.fromBufferAttribute(C,W),p[k+I+4]=s.x,p[k+I+5]=s.y,p[k+I+6]=s.z,p[k+I+7]=0),m===!0&&(s.fromBufferAttribute(F,W),p[k+I+8]=s.x,p[k+I+9]=s.y,p[k+I+10]=s.z,p[k+I+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new Ot(b,y)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const x=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function kx(n,t,e,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const Bx={[fd]:"LINEAR_TONE_MAPPING",[pd]:"REINHARD_TONE_MAPPING",[md]:"CINEON_TONE_MAPPING",[gd]:"ACES_FILMIC_TONE_MAPPING",[xd]:"AGX_TONE_MAPPING",[_d]:"NEUTRAL_TONE_MAPPING",[vd]:"CUSTOM_TONE_MAPPING"};function zx(n,t,e,i,s,r){const a=new On(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ze;u.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Fe([0,2,0,0,2,0],2));const h=new wm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ie(u,h),f=new qd(-1,1,1,-1,0,1);let v=null,x=null,m=!1,g,M=null,w=[],S=!1,b=performance.now();this.setSize=function(y,p){a.setSize(y,p),o!==null&&o.setSize(y,p),l!==null&&l.setSize(y,p);for(let _=0;_<w.length;_++){const R=w[_];R.setSize&&R.setSize(y,p)}},this.setEffects=function(y){w=y,S=w.length>0&&w[0].isRenderPass===!0;const p=a.width,_=a.height;w.length>0&&o===null&&(o=new On(p,_,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new On(p,_,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&w.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ks(p,_),r===!0&&(c.format=oi,c.type=Os)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<w.length;E++){const P=w[E];P.setSize&&P.setSize(p,_),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(y,p){if(m||y.toneMapping===Yn&&w.length===0)return!1;if(M=p,p!==null){const _=p.width,R=p.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return S===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Yn,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=g,m=!0;const p=performance.now(),_=(p-b)/1e3;b=p;let R=a,E=o;for(let P=0;P<w.length;P++){const U=w[P];U.enabled!==!1&&(U.render(y,E,R,_),U.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(v!==y.outputColorSpace||x!==y.toneMapping){v=y.outputColorSpace,x=y.toneMapping,h.defines={},ee.getTransfer(v)===oe&&(h.defines.SRGB_TRANSFER="");const P=Bx[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(M),y.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const jd=new ze,tf=new ks(1,1),ef=new Od(1),nf=new Ld,sf=new M0,rf=new Fd,iu=[],su=[],ru=new Float32Array(16),au=new Float32Array(9),ou=new Float32Array(4);function Ys(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=iu[s];if(r===void 0&&(r=new Float32Array(s),iu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function io(n,t){let e=su[t];e===void 0&&(e=new Int32Array(t),su[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Gx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Hx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function Vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function Wx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function Xx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;ou.set(i),n.uniformMatrix2fv(this.addr,!1,ou),Ie(e,i)}}function $x(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;au.set(i),n.uniformMatrix3fv(this.addr,!1,au),Ie(e,i)}}function qx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;ru.set(i),n.uniformMatrix4fv(this.addr,!1,ru),Ie(e,i)}}function Yx(n,t){const e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function Zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function Jx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function Qx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function t1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function e1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function so(n){return n.version===0&&(n.compareFunction=Cd,n.needsUpdate=!0),n}function n1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=so(tf):r=jd,e.setTexture2D(t||r,s)}function i1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sf,s)}function s1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=so(ef):r=rf,e.setTextureCube(t||r,s)}function r1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nf,s)}function a1(n){switch(n){case 5126:return Gx;case 35664:return Hx;case 35665:return Vx;case 35666:return Wx;case 35674:return Xx;case 35675:return $x;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Kx;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return Qx;case 36294:return jx;case 36295:return t1;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}function o1(n,t){n.uniform1fv(this.addr,t)}function l1(n,t){const e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function c1(n,t){const e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function h1(n,t){const e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function u1(n,t){const e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function d1(n,t){const e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function f1(n,t){const e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function p1(n,t){n.uniform1iv(this.addr,t)}function m1(n,t){n.uniform2iv(this.addr,t)}function g1(n,t){n.uniform3iv(this.addr,t)}function v1(n,t){n.uniform4iv(this.addr,t)}function x1(n,t){n.uniform1uiv(this.addr,t)}function _1(n,t){n.uniform2uiv(this.addr,t)}function y1(n,t){n.uniform3uiv(this.addr,t)}function M1(n,t){n.uniform4uiv(this.addr,t)}function S1(n,t,e){const i=this.cache,s=t.length,r=io(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=so(tf):a=jd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function b1(n,t,e){const i=this.cache,s=t.length,r=io(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sf,r[a])}function w1(n,t,e){const i=this.cache,s=t.length,r=io(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=so(ef):a=rf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function E1(n,t,e){const i=this.cache,s=t.length,r=io(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nf,r[a])}function T1(n){switch(n){case 5126:return o1;case 35664:return l1;case 35665:return c1;case 35666:return h1;case 35674:return u1;case 35675:return d1;case 35676:return f1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return v1;case 5125:return x1;case 36294:return _1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return E1}}class A1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=a1(e.type)}}class R1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T1(e.type)}}class C1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Xo=/(\w+)(\])?(\[|\.)?/g;function lu(n,t){n.seq.push(t),n.map[t.id]=t}function P1(n,t,e){const i=n.name,s=i.length;for(Xo.lastIndex=0;;){const r=Xo.exec(i),a=Xo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lu(e,c===void 0?new A1(o,n,t):new R1(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new C1(o),lu(e,h)),e=h}}}class Ia{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);P1(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function cu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const L1=37297;let I1=0;function N1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const hu=new Xt;function D1(n){ee._getMatrix(hu,ee.workingColorSpace,n);const t=`mat3( ${hu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case Ga:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+N1(n.getShaderSource(t),o)}else return r}function U1(n,t){const e=D1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const F1={[fd]:"Linear",[pd]:"Reinhard",[md]:"Cineon",[gd]:"ACESFilmic",[xd]:"AgX",[_d]:"Neutral",[vd]:"Custom"};function O1(n,t){const e=F1[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _a=new H;function k1(){ee.getLuminanceCoefficients(_a);const n=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function z1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function G1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function lr(n){return n!==""}function du(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(n){return n.replace(H1,V1)}function V1(n,t){const e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jl(e)}const W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(n){return n.replace(W1,X1)}function X1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const $1={[ur]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function q1(n){return $1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Y1={[ts]:"ENVMAP_MODE_REFRACTION"};function K1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Y1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Z1={[xc]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};function J1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Z1[n.combine]||"ENVMAP_BLENDING_NONE"}function Q1(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=q1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=K1(e),h=J1(e),d=B1(e),f=z1(r),v=s.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(lr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(lr).join(`
`),m.length>0&&(m+=`
`)):(x=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),m=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?O1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,U1("linearToOutputTexel",e.outputColorSpace),k1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),a=jl(a),a=du(a,e),a=fu(a,e),o=jl(o),o=du(o,e),o=fu(o,e),a=pu(a),o=pu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+x+a,w=g+m+o,S=cu(s,s.VERTEX_SHADER,M),b=cu(s,s.FRAGMENT_SHADER,w);s.attachShader(v,S),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function y(E){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(b)||"",F=P.trim(),k=U.trim(),W=C.trim();let I=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,b);else{const G=uu(s,S,"vertex"),K=uu(s,b,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+G+`
`+K)}else F!==""?Wt("WebGLProgram: Program Info Log:",F):(k===""||W==="")&&(V=!1);V&&(E.diagnostics={runnable:I,programLog:F,vertexShader:{log:k,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(S),s.deleteShader(b),p=new Ia(s,v),_=G1(s,v)}let p;this.getUniforms=function(){return p===void 0&&y(this),p};let _;this.getAttributes=function(){return _===void 0&&y(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,L1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=b,this}let j1=0;class t_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new e_(t),e.set(t,i)),i}}class e_{constructor(t){this.id=j1++,this.code=t,this.usedTimes=0}}function n_(n){return n===ns||n===ka||n===Ba}function i_(n,t,e,i,s,r){const a=new Id,o=new t_,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function v(p,_,R,E,P,U){const C=E.fog,F=P.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,I=t.get(p.envMap||k,W),V=d[p.type];let G=i.precision;p.precision!==null&&(G=i.getMaxPrecision(p.precision),G!==p.precision&&Wt("WebGLProgram.getParameters:",p.precision,"not supported, using",G,"instead."));const K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,lt=K!==void 0?K.length:0;let ut=0;F.morphAttributes.position!==void 0&&(ut=1),F.morphAttributes.normal!==void 0&&(ut=2),F.morphAttributes.color!==void 0&&(ut=3);let At,J,mt,_t;if(V){const bt=Vn[V];At=bt.vertexShader,J=bt.fragmentShader}else{At=p.vertexShader,J=p.fragmentShader;const bt=o.getVertexShaderStage(p),Yt=o.getFragmentShaderStage(p);o.update(p,bt,Yt),mt=bt.id,_t=Yt.id}const Tt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),vt=P.isInstancedMesh===!0,at=P.isBatchedMesh===!0,ot=!!p.map,St=!!p.matcap,It=!!I,Ft=It&&I.isPMREMTexture===!0,te=!!p.aoMap,se=!!p.lightMap,fe=!!p.bumpMap&&p.wireframe===!1,$t=!!p.normalMap,Oe=!!p.displacementMap,he=!!p.emissiveMap,Ne=!!p.metalnessMap,ke=!!p.roughnessMap,dt=p.anisotropy>0,D=p.clearcoat>0,qt=p.diffuseRoughness>0,Ht=p.dispersion>0,Vt=p.retroreflectivity>0,ct=p.iridescence>0,le=p.sheen>0,Pt=p.transmission>0,Dt=dt&&!!p.anisotropyMap,L=D&&!!p.clearcoatMap,T=D&&!!p.clearcoatNormalMap,X=D&&!!p.clearcoatRoughnessMap,rt=qt&&!!p.diffuseRoughnessMap,et=ct&&!!p.iridescenceMap,gt=ct&&!!p.iridescenceThicknessMap,xt=le&&!!p.sheenColorMap,Q=le&&!!p.sheenRoughnessMap,j=!!p.specularMap,z=!!p.specularColorMap,nt=!!p.specularIntensityMap,N=Pt&&!!p.transmissionMap,q=Pt&&!!p.thicknessMap,tt=!!p.gradientMap,it=!!p.alphaMap,pt=p.alphaTest>0,ft=!!p.alphaHash,Ut=!!p.extensions;let st=Yn;p.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(st=n.toneMapping);const Bt=Ft?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Nt={shaderID:V,shaderType:p.type,shaderName:p.name,vertexShader:At,fragmentShader:J,defines:p.defines,customVertexShaderID:mt,customFragmentShaderID:_t,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:G,batching:at,batchingColor:at&&P._colorsTexture!==null,instancing:vt,instancingColor:vt&&P.instanceColor!==null,instancingMorph:vt&&P.morphTexture!==null,outputColorSpace:Tt===null?n.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ot,matcap:St,envMap:It,envMapMode:It&&I.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?Bt.length-1:null,envMapSize:Ft?Bt[0].width:null,aoMap:te,lightMap:se,bumpMap:fe,normalMap:$t,displacementMap:Oe,emissiveMap:he,normalMapObjectSpace:$t&&p.normalMapType===t0,normalMapTangentSpace:$t&&p.normalMapType===ql,packedNormalMap:$t&&p.normalMapType===ql&&n_(p.normalMap.format),metalnessMap:Ne,roughnessMap:ke,anisotropy:dt,anisotropyMap:Dt,clearcoat:D,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:qt,diffuseRoughnessMap:rt,dispersion:Ht,retroreflection:Vt,iridescence:ct,iridescenceMap:et,iridescenceThicknessMap:gt,sheen:le,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:z,specularIntensityMap:nt,transmission:Pt,transmissionMap:N,thicknessMap:q,gradientMap:tt,opaque:p.transparent===!1&&p.blending===dr&&p.alphaToCoverage===!1,alphaMap:it,alphaTest:pt,alphaHash:ft,combine:p.combine,mapUv:ot&&f(p.map.channel),aoMapUv:te&&f(p.aoMap.channel),lightMapUv:se&&f(p.lightMap.channel),bumpMapUv:fe&&f(p.bumpMap.channel),normalMapUv:$t&&f(p.normalMap.channel),displacementMapUv:Oe&&f(p.displacementMap.channel),emissiveMapUv:he&&f(p.emissiveMap.channel),metalnessMapUv:Ne&&f(p.metalnessMap.channel),roughnessMapUv:ke&&f(p.roughnessMap.channel),anisotropyMapUv:Dt&&f(p.anisotropyMap.channel),clearcoatMapUv:L&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(p.sheenRoughnessMap.channel),specularMapUv:j&&f(p.specularMap.channel),specularColorMapUv:z&&f(p.specularColorMap.channel),specularIntensityMapUv:nt&&f(p.specularIntensityMap.channel),transmissionMapUv:N&&f(p.transmissionMap.channel),thicknessMapUv:q&&f(p.thicknessMap.channel),alphaMapUv:it&&f(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($t||dt),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(ot||it),fog:!!C,useFog:p.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&$t===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ut,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:ot&&p.map.isVideoTexture===!0&&ee.getTransfer(p.map.colorSpace)===oe,decodeVideoTextureEmissive:he&&p.emissiveMap.isVideoTexture===!0&&ee.getTransfer(p.emissiveMap.colorSpace)===oe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===qe,flipSided:p.side===rn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ut&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&p.extensions.multiDraw===!0||at)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function x(p){const _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(const R in p.defines)_.push(R),_.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(m(_,p),g(_,p)),_.push(p.customProgramCacheKey),_.join()}function m(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function g(p,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){const _=d[p.type];let R;if(_){const E=Vn[_];R=Mm.clone(E.uniforms)}else R=p.uniforms;return R}function w(p,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new Q1(n,_,p,s),c.push(R),u.set(_,R)),R}function S(p){if(--p.usedTimes===0){const _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function b(p){o.remove(p)}function y(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:y}}function s_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function r_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function gu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,v,x,m,g){let M=n[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:v,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=v,M.materialVariant=a(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=g),t++,M}function l(d,f,v,x,m,g,M){M.reversedDepth===!0&&(m=-m);const w=o(d,f,v,x,m,g);v.transmission>0?i.push(w):v.transparent===!0?s.push(w):e.push(w)}function c(d,f,v,x,m,g){const M=o(d,f,v,x,m,g);v.transmission>0?i.unshift(M):v.transparent===!0?s.unshift(M):e.unshift(M)}function u(d,f){e.length>1&&e.sort(d||r_),i.length>1&&i.sort(f||gu),s.length>1&&s.sort(f||gu)}function h(){for(let d=t,f=n.length;d<f;d++){const v=n[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function a_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new vu,n.set(i,[a])):s>=r.length?(a=new vu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function o_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new zt};break;case"SpotLight":e={position:new H,direction:new H,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function l_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let c_=0;function h_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function u_(n){const t=new o_,e=l_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ce,a=new ce;function o(c){let u=0,h=0,d=0,f=0,v=0,x=0,m=0,g=0,M=0,w=0,S=0,b=0,y=0,p=0,_=0,R=0;c.sort(h_);for(let P=0,U=c.length;P<U;P++){const C=c[P],F=C.color,k=C.intensity,W=C.distance;let I=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ns?I=C.shadow.map.texture:I=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=F.r*k,h+=F.g*k,d+=F.b*k;else if(C.isSunLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,K=e.get(C);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[v]=K,i.sunShadowMap[v]=I;const lt=G.getViewportCount();for(let ut=0;ut<lt;ut++)i.sunShadowMatrix[x+ut]=G.getMatrix(ut),i.sunShadowCascade[x+ut]=G._cascadeData[ut];x+=lt,v++}i.sun[f]=V,f++}else if(C.isDirectionalLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,K=e.get(C);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=I,i.directionalShadowMatrix[m]=C.shadow.matrix,b++}i.directional[m]=V,m++}else if(C.isSpotLight){const V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(F).multiplyScalar(k),V.distance=W,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[M]=V;const G=C.shadow;if(C.map&&(i.spotLightMap[_]=C.map,_++,G.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[M]=G.matrix,C.castShadow){const K=e.get(C);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.spotShadow[M]=K,i.spotShadowMap[M]=I,p++}M++}else if(C.isRectAreaLight){const V=t.get(C);V.color.copy(F).multiplyScalar(k),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[w]=V,w++}else if(C.isPointLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){const G=C.shadow,K=e.get(C);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=C.shadow.matrix,y++}i.point[g]=V,g++}else if(C.isHemisphereLight){const V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(k),V.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[S]=V,S++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const E=i.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==M||E.rectAreaLength!==w||E.hemiLength!==S||E.numSunShadows!==v||E.numDirectionalShadows!==b||E.numPointShadows!==y||E.numSpotShadows!==p||E.numSpotMaps!==_)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=w,i.point.length=g,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=M,E.rectAreaLength=w,E.hemiLength=S,E.numSunShadows=v,E.numDirectionalShadows=b,E.numPointShadows=y,E.numSpotShadows=p,E.numSpotMaps=_,i.version=c_++)}function l(c,u){let h=0,d=0,f=0,v=0,x=0,m=0;const g=u.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){const S=c[M];if(S.isSunLight){const b=i.sun[h];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),h++}else if(S.isDirectionalLight){const b=i.directional[d];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(S.isSpotLight){const b=i.spot[v];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),v++}else if(S.isRectAreaLight){const b=i.rectArea[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const b=i.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const b=i.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function xu(n){const t=new u_(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}const u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d_(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new xu(n),t.set(s,[o])):r>=a.length?(o=new xu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`,m_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],g_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],_u=new ce,nr=new H,$o=new H;function v_(n,t,e){let i=new Lr;const s=new Ot,r=new Ot,a=new de,o=new Em,l=new Tm,c={},u=e.maxTextureSize,h={[ji]:rn,[rn]:ji,[qe]:qe},d=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:f_,fragmentShader:p_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Ze;v.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ie(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let g=this.type;this.render=function(y,p,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Lp&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);const R=n.getRenderTarget(),E=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ls),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const C=g!==this.type;C&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=y.length;F<k;F++){const W=y[F],I=W.shadow;if(I===void 0){Wt("WebGLShadowMap:",W,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const V=I.getFrameExtents();s.multiply(V),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,I.mapSize.y=r.y));const G=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=G,I.map===null||C===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===ar){if(W.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new On(s.x,s.y,{format:ns,type:Zn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),I.map.texture.name=W.name+".shadowMap",I.map.depthTexture=new ks(s.x,s.y,_n),I.map.depthTexture.name=W.name+".shadowMapDepth",I.map.depthTexture.format=mi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Se,I.map.depthTexture.magFilter=Se}else W.isPointLight?(I.map=new Fc(s.x),I.map.depthTexture=new Od(s.x,Kn)):(I.map=new On(s.x,s.y),I.map.depthTexture=new ks(s.x,s.y,Kn)),I.map.depthTexture.name=W.name+".shadowMap",I.map.depthTexture.format=mi,this.type===ur?(I.map.depthTexture.compareFunction=G?Rd:Ad,I.map.depthTexture.minFilter=Ye,I.map.depthTexture.magFilter=Ye):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Se,I.map.depthTexture.magFilter=Se);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);const K=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();W.isPointLight!==!0&&I.updateMatrices(W,_);const lt=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:_.layers;for(let ut=0;ut<K;ut++){const At=I.getCamera(ut);if(W.isPointLight){const J=I.camera,mt=I.matrix,_t=W.distance||J.far;_t!==J.far&&(J.far=_t,J.updateProjectionMatrix()),nr.setFromMatrixPosition(W.matrixWorld),J.position.copy(nr),$o.copy(J.position),$o.add(m_[ut]),J.up.copy(g_[ut]),J.lookAt($o),J.updateMatrixWorld(),mt.makeTranslation(-nr.x,-nr.y,-nr.z),_u.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),I._frustum.setFromProjectionMatrix(_u,J.coordinateSystem,J.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(I.map),n.clear());const J=I.getViewport(ut);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}i=I.getFrustum(ut),S(p,_,At,W,lt,this.type)}I.isPointLightShadow!==!0&&this.type===ar&&M(I,_),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,E,P)};function M(y,p){const _=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new On(s.x,s.y,{format:ns,type:Zn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(p,null,_,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(p,null,_,f,x,null)}function w(y,p,_,R){let E=null;const P=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)E=P;else if(E=_.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const U=E.uuid,C=p.uuid;let F=c[U];F===void 0&&(F={},c[U]=F);let k=F[C];k===void 0&&(k=E.clone(),F[C]=k,p.addEventListener("dispose",b)),E=k}if(E.visible=p.visible,E.wireframe=p.wireframe,R===ar?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:h[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=n.properties.get(E);U.light=_}return E}function S(y,p,_,R,E,P){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===ar)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);const F=t.update(y),k=y.material;if(Array.isArray(k)){const W=F.groups;for(let I=0,V=W.length;I<V;I++){const G=W[I],K=k[G.materialIndex];if(K&&K.visible){const lt=w(y,K,R,P);y.onBeforeShadow(n,y,p,_,F,lt,G),n.renderBufferDirect(_,null,F,lt,y,G),y.onAfterShadow(n,y,p,_,F,lt,G)}}}else if(k.visible){const W=w(y,k,R,P);y.onBeforeShadow(n,y,p,_,F,W,null),n.renderBufferDirect(_,null,F,W,y,null),y.onAfterShadow(n,y,p,_,F,W,null)}}const C=y.children;for(let F=0,k=C.length;F<k;F++)S(C[F],p,_,R,E,P)}function b(y){y.target.removeEventListener("dispose",b);for(const _ in c){const R=c[_],E=y.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function x_(n,t){function e(){let N=!1;const q=new de;let tt=null;const it=new de(0,0,0,0);return{setMask:function(pt){tt!==pt&&!N&&(n.colorMask(pt,pt,pt,pt),tt=pt)},setLocked:function(pt){N=pt},setClear:function(pt,ft,Ut,st,Bt){Bt===!0&&(pt*=st,ft*=st,Ut*=st),q.set(pt,ft,Ut,st),it.equals(q)===!1&&(n.clearColor(pt,ft,Ut,st),it.copy(q))},reset:function(){N=!1,tt=null,it.set(-1,0,0,0)}}}function i(){let N=!1,q=!1,tt=null,it=null,pt=null;return{setReversed:function(ft){if(q!==ft){const Ut=t.get("EXT_clip_control");ft?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),q=ft;const st=pt;pt=null,this.setClear(st)}},getReversed:function(){return q},setTest:function(ft){ft?ht(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(ft){tt!==ft&&!N&&(n.depthMask(ft),tt=ft)},setFunc:function(ft){if(q&&(ft=d0[ft]),it!==ft){switch(ft){case hl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case dl:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case fl:n.depthFunc(n.EQUAL);break;case pl:n.depthFunc(n.GEQUAL);break;case ml:n.depthFunc(n.GREATER);break;case gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=ft}},setLocked:function(ft){N=ft},setClear:function(ft){pt!==ft&&(pt=ft,q&&(ft=1-ft),n.clearDepth(ft))},reset:function(){N=!1,tt=null,it=null,pt=null,q=!1}}}function s(){let N=!1,q=null,tt=null,it=null,pt=null,ft=null,Ut=null,st=null,Bt=null;return{setTest:function(Nt){N||(Nt?ht(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(Nt){q!==Nt&&!N&&(n.stencilMask(Nt),q=Nt)},setFunc:function(Nt,bt,Yt){(tt!==Nt||it!==bt||pt!==Yt)&&(n.stencilFunc(Nt,bt,Yt),tt=Nt,it=bt,pt=Yt)},setOp:function(Nt,bt,Yt){(ft!==Nt||Ut!==bt||st!==Yt)&&(n.stencilOp(Nt,bt,Yt),ft=Nt,Ut=bt,st=Yt)},setLocked:function(Nt){N=Nt},setClear:function(Nt){Bt!==Nt&&(n.clearStencil(Nt),Bt=Nt)},reset:function(){N=!1,q=null,tt=null,it=null,pt=null,ft=null,Ut=null,st=null,Bt=null}}}const r=new e,a=new i,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,v=[],x=null,m=!1,g=null,M=null,w=null,S=null,b=null,y=null,p=null,_=new zt(0,0,0),R=0,E=!1,P=null,U=null,C=null,F=null,k=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,V=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),I=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),I=V>=2);let K=null,lt={};const ut=n.getParameter(n.SCISSOR_BOX),At=n.getParameter(n.VIEWPORT),J=new de().fromArray(ut),mt=new de().fromArray(At);function _t(N,q,tt,it){const pt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(N,ft),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<tt;Ut++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(q+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return ft}const Tt={};Tt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Tt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Tt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),a.setFunc(Ar),$t(!1),Oe(ph),ht(n.CULL_FACE),se(Ls);function ht(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function vt(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function at(N,q){return N===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===q&&d[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),d[n.DRAW_FRAMEBUFFER]=q,d[n.READ_FRAMEBUFFER]=q,!0):d[N]===q?!1:(n.bindFramebuffer(N,q),d[N]=q,!0)}function ot(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),d[N]||null}function St(N,q){let tt=v,it=!1;if(N){tt=f.get(q),tt===void 0&&(tt=[],f.set(q,tt));const pt=N.textures;if(tt.length!==pt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Ut=pt.length;ft<Ut;ft++)tt[ft]=n.COLOR_ATTACHMENT0+ft;tt.length=pt.length,it=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,it=!0);it&&n.drawBuffers(tt)}function It(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const Ft={[ws]:n.FUNC_ADD,[Np]:n.FUNC_SUBTRACT,[Dp]:n.FUNC_REVERSE_SUBTRACT};Ft[Up]=n.MIN,Ft[Fp]=n.MAX;const te={[Op]:n.ZERO,[kp]:n.ONE,[Bp]:n.SRC_COLOR,[ud]:n.SRC_ALPHA,[Xp]:n.SRC_ALPHA_SATURATE,[Vp]:n.DST_COLOR,[Gp]:n.DST_ALPHA,[zp]:n.ONE_MINUS_SRC_COLOR,[dd]:n.ONE_MINUS_SRC_ALPHA,[Wp]:n.ONE_MINUS_DST_COLOR,[Hp]:n.ONE_MINUS_DST_ALPHA,[$p]:n.CONSTANT_COLOR,[qp]:n.ONE_MINUS_CONSTANT_COLOR,[Yp]:n.CONSTANT_ALPHA,[Kp]:n.ONE_MINUS_CONSTANT_ALPHA};function se(N,q,tt,it,pt,ft,Ut,st,Bt,Nt){if(N===Ls){m===!0&&(vt(n.BLEND),m=!1);return}if(m===!1&&(ht(n.BLEND),m=!0),N!==Ip){if(N!==g||Nt!==E){if((M!==ws||b!==ws)&&(n.blendEquation(n.FUNC_ADD),M=ws,b=ws),Nt)switch(N){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cl:n.blendFunc(n.ONE,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ae("WebGLState: Invalid blending: ",N);break}else switch(N){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mh:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",N);break}w=null,S=null,y=null,p=null,_.set(0,0,0),R=0,g=N,E=Nt}return}pt=pt||q,ft=ft||tt,Ut=Ut||it,(q!==M||pt!==b)&&(n.blendEquationSeparate(Ft[q],Ft[pt]),M=q,b=pt),(tt!==w||it!==S||ft!==y||Ut!==p)&&(n.blendFuncSeparate(te[tt],te[it],te[ft],te[Ut]),w=tt,S=it,y=ft,p=Ut),(st.equals(_)===!1||Bt!==R)&&(n.blendColor(st.r,st.g,st.b,Bt),_.copy(st),R=Bt),g=N,E=!1}function fe(N,q){N.side===qe?vt(n.CULL_FACE):ht(n.CULL_FACE);let tt=N.side===rn;q&&(tt=!tt),$t(tt),N.blending===dr&&N.transparent===!1?se(Ls):se(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const it=N.stencilWrite;o.setTest(it),it&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ne(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $t(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function Oe(N){N!==Cp?(ht(n.CULL_FACE),N!==U&&(N===ph?n.cullFace(n.BACK):N===Pp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),U=N}function he(N){N!==C&&(I&&n.lineWidth(N),C=N)}function Ne(N,q,tt){N?(ht(n.POLYGON_OFFSET_FILL),(F!==q||k!==tt)&&(F=q,k=tt,a.getReversed()&&(q=-q,tt=-tt),n.polygonOffset(q,tt))):vt(n.POLYGON_OFFSET_FILL)}function ke(N){N?ht(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function dt(N){N===void 0&&(N=n.TEXTURE0+W-1),K!==N&&(n.activeTexture(N),K=N)}function D(N,q,tt){tt===void 0&&(K===null?tt=n.TEXTURE0+W-1:tt=K);let it=lt[tt];it===void 0&&(it={type:void 0,texture:void 0},lt[tt]=it),(it.type!==N||it.texture!==q)&&(K!==tt&&(n.activeTexture(tt),K=tt),n.bindTexture(N,q||Tt[N]),it.type=N,it.texture=q)}function qt(){const N=lt[K];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ht(){try{n.compressedTexImage2D(...arguments)}catch(N){ae("WebGLState:",N)}}function Vt(){try{n.compressedTexImage3D(...arguments)}catch(N){ae("WebGLState:",N)}}function ct(){try{n.texSubImage2D(...arguments)}catch(N){ae("WebGLState:",N)}}function le(){try{n.texSubImage3D(...arguments)}catch(N){ae("WebGLState:",N)}}function Pt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ae("WebGLState:",N)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ae("WebGLState:",N)}}function L(){try{n.texStorage2D(...arguments)}catch(N){ae("WebGLState:",N)}}function T(){try{n.texStorage3D(...arguments)}catch(N){ae("WebGLState:",N)}}function X(){try{n.texImage2D(...arguments)}catch(N){ae("WebGLState:",N)}}function rt(){try{n.texImage3D(...arguments)}catch(N){ae("WebGLState:",N)}}function et(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function gt(N,q){h[N]!==q&&(n.pixelStorei(N,q),h[N]=q)}function xt(N){J.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Q(N){mt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),mt.copy(N))}function j(N,q){let tt=c.get(q);tt===void 0&&(tt=new WeakMap,c.set(q,tt));let it=tt.get(N);it===void 0&&(it=n.getUniformBlockIndex(q,N.name),n.uniformBlockBinding(q,it,it),tt.set(N,it))}function z(N,q,tt){const pt=c.get(q).get(N);l[pt]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,tt),l[pt]=tt)}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,lt={},d={},l={},f=new WeakMap,v=[],x=null,m=!1,g=null,M=null,w=null,S=null,b=null,y=null,p=null,_=new zt(0,0,0),R=0,E=!1,P=null,U=null,C=null,F=null,k=null,J.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:vt,bindFramebuffer:at,getBoundFramebuffer:ot,drawBuffers:St,useProgram:It,setBlending:se,setMaterial:fe,setFlipSided:$t,setCullFace:Oe,setLineWidth:he,setPolygonOffset:Ne,setScissorTest:ke,activeTexture:dt,bindTexture:D,unbindTexture:qt,compressedTexImage2D:Ht,compressedTexImage3D:Vt,texImage2D:X,texImage3D:rt,pixelStorei:gt,getParameter:et,updateUBOMapping:j,uniformBlockBinding:z,texStorage2D:L,texStorage3D:T,texSubImage2D:ct,texSubImage3D:le,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Dt,scissor:xt,viewport:Q,reset:nt}}function __(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,u=new WeakMap,h=new Set;let d;const f=new WeakMap,v=new Set,x=new FinalizationRegistry(L=>v.delete(L));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):Ha("canvas")}function M(L,T,X){let rt=1;const et=Dt(L);if((et.width>X||et.height>X)&&(rt=X/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const gt=Math.floor(rt*et.width),xt=Math.floor(rt*et.height);d===void 0&&(d=g(gt,xt));const Q=T?g(gt,xt):d;return Q.width=gt,Q.height=xt,Q.getContext("2d").drawImage(L,0,0,gt,xt),Wt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+gt+"x"+xt+")."),Q}else return"data"in L&&Wt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),L;return L}function w(L){return L.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){n.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,T,X,rt,et,gt=!1){if(L!==null){if(n[L]!==void 0)return n[L];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xt;rt&&(xt=t.get("EXT_texture_norm16"),xt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===n.RED&&(X===n.FLOAT&&(Q=n.R32F),X===n.HALF_FLOAT&&(Q=n.R16F),X===n.UNSIGNED_BYTE&&(Q=n.R8),X===n.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),X===n.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.R8UI),X===n.UNSIGNED_SHORT&&(Q=n.R16UI),X===n.UNSIGNED_INT&&(Q=n.R32UI),X===n.BYTE&&(Q=n.R8I),X===n.SHORT&&(Q=n.R16I),X===n.INT&&(Q=n.R32I)),T===n.RG&&(X===n.FLOAT&&(Q=n.RG32F),X===n.HALF_FLOAT&&(Q=n.RG16F),X===n.UNSIGNED_BYTE&&(Q=n.RG8),X===n.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),X===n.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RG8UI),X===n.UNSIGNED_SHORT&&(Q=n.RG16UI),X===n.UNSIGNED_INT&&(Q=n.RG32UI),X===n.BYTE&&(Q=n.RG8I),X===n.SHORT&&(Q=n.RG16I),X===n.INT&&(Q=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),X===n.UNSIGNED_INT&&(Q=n.RGB32UI),X===n.BYTE&&(Q=n.RGB8I),X===n.SHORT&&(Q=n.RGB16I),X===n.INT&&(Q=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),X===n.UNSIGNED_INT&&(Q=n.RGBA32UI),X===n.BYTE&&(Q=n.RGBA8I),X===n.SHORT&&(Q=n.RGBA16I),X===n.INT&&(Q=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),X===n.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),T===n.RGBA){const j=gt?Ga:ee.getTransfer(et);X===n.FLOAT&&(Q=n.RGBA32F),X===n.HALF_FLOAT&&(Q=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Q=j===oe?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),X===n.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function p(L,T){let X;return L?T===null||T===Kn||T===Os?X=n.DEPTH24_STENCIL8:T===_n?X=n.DEPTH32F_STENCIL8:T===Cr&&(X=n.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kn||T===Os?X=n.DEPTH_COMPONENT24:T===_n?X=n.DEPTH_COMPONENT32F:T===Cr&&(X=n.DEPTH_COMPONENT16),X}function _(L,T){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==Se&&L.minFilter!==Ye?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){const T=new WeakRef(L);i.get(L).__ref=T,v.add(T),x.register(L,T,T)}function E(L){const T=i.get(L).__ref;T!==void 0&&(v.delete(T),x.unregister(T))}function P(L){C(L.target)}function U(L){F(L.target)}function C(L){L.removeEventListener("dispose",P),E(L),W(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function F(L){L.removeEventListener("dispose",U),E(L),V(L)}function k(){for(const L of v){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):C(T))}v.clear(),h.clear()}function W(L){const T=i.get(L);if(T.__webglInit===void 0)return;const X=L.source,rt=f.get(X);if(rt){const et=rt[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&I(L),Object.keys(rt).length===0&&f.delete(X)}i.remove(L)}function I(L){const T=i.get(L);n.deleteTexture(T.__webglTexture);const X=L.source,rt=f.get(X);delete rt[T.__cacheKey],a.memory.textures--}function V(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const X=L.depthTexture;if(X&&X.renderTarget===L&&C(X),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let gt=0;gt<T.__webglFramebuffer[et].length;gt++)n.deleteFramebuffer(T.__webglFramebuffer[et][gt]);else n.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)n.deleteFramebuffer(T.__webglFramebuffer[et]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const rt=L.textures;for(let et=0,gt=rt.length;et<gt;et++){const xt=i.get(rt[et]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(rt[et])}i.remove(L)}let G=0;function K(){G=0}function lt(){return G}function ut(L){G=L}function At(){const L=G;return L>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function J(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function mt(L,T){const X=i.get(L);if(L.isVideoTexture&&le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){const rt=L.image;if(rt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{se(X,L,T);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function _t(L,T){const X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){se(X,L,T);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function Tt(L,T){const X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){se(X,L,T);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function ht(L,T){const X=i.get(L);if(L.version>0&&X.__version!==L.version){fe(X,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}const vt={[Rr]:n.REPEAT,[qn]:n.CLAMP_TO_EDGE,[Oa]:n.MIRRORED_REPEAT},at={[Se]:n.NEAREST,[mo]:n.NEAREST_MIPMAP_NEAREST,[vh]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[Qp]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},ot={[n0]:n.NEVER,[Cd]:n.ALWAYS,[i0]:n.LESS,[Ad]:n.LEQUAL,[s0]:n.EQUAL,[Rd]:n.GEQUAL,[r0]:n.GREATER,[a0]:n.NOTEQUAL};function St(L,T){let X=T.magFilter,rt=T.minFilter;if(T.type===_n&&T.format!==mi&&T.format!==oi&&t.has("OES_texture_float_linear")===!1&&((X!==Se||rt!==Se&&rt!==mo)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Se,rt=rt!==Se&&rt!==Ye&&T.mipmaps.length>0?mo:Se),n.texParameteri(L,n.TEXTURE_WRAP_S,vt[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,vt[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,vt[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,at[X]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,at[rt]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Se||T.minFilter!==vh&&T.minFilter!==es||T.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function It(L,T){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),R(T));const rt=T.source;let et=f.get(rt);et===void 0&&(et={},f.set(rt,et));const gt=J(T);if(gt!==L.__cacheKey){et[gt]===void 0&&(et[gt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),et[gt].usedTimes++;const xt=et[L.__cacheKey];xt!==void 0&&(et[L.__cacheKey].usedTimes--,xt.usedTimes===0&&I(T)),L.__cacheKey=gt,L.__webglTexture=et[gt].texture}return X}function Ft(L,T,X){return Math.floor(Math.floor(L/X)/T)}function te(L,T,X,rt){const gt=L.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,rt,T.data);else{gt.sort((nt,N)=>nt.start-N.start);let xt=0;for(let nt=1;nt<gt.length;nt++){const N=gt[xt],q=gt[nt],tt=N.start+N.count,it=Ft(q.start,T.width,4),pt=Ft(N.start,T.width,4);q.start<=tt+1&&it===pt&&Ft(q.start+q.count-1,T.width,4)===it?N.count=Math.max(N.count,q.start+q.count-N.start):(++xt,gt[xt]=q)}gt.length=xt+1;const Q=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),z=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let nt=0,N=gt.length;nt<N;nt++){const q=gt[nt],tt=Math.floor(q.start/4),it=Math.ceil(q.count/4),pt=tt%T.width,ft=Math.floor(tt/T.width),Ut=it,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(n.TEXTURE_2D,0,pt,ft,Ut,st,X,rt,T.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,z)}}function se(L,T,X){let rt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=n.TEXTURE_3D);const et=It(L,T),gt=T.source;e.bindTexture(rt,L.__webglTexture,n.TEXTURE0+X);const xt=i.get(gt);if(gt.version!==xt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const st=ee.getPrimaries(ee.workingColorSpace),Bt=T.colorSpace===Ri?null:ee.getPrimaries(T.colorSpace),Nt=T.colorSpace===Ri||st===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let j=M(T.image,!1,s.maxTextureSize);j=Pt(T,j);const z=r.convert(T.format,T.colorSpace),nt=r.convert(T.type);let N=y(T.internalFormat,z,nt,T.normalized,T.colorSpace,T.isVideoTexture);St(rt,T);let q;const tt=T.mipmaps,it=T.isVideoTexture!==!0,pt=xt.__version===void 0||et===!0,ft=gt.dataReady,Ut=_(T,j);if(T.isDepthTexture)N=p(T.format===oi,T.type),pt&&(it?e.texStorage2D(n.TEXTURE_2D,1,N,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,N,j.width,j.height,0,z,nt,null));else if(T.isDataTexture)if(tt.length>0){it&&pt&&e.texStorage2D(n.TEXTURE_2D,Ut,N,tt[0].width,tt[0].height);for(let st=0,Bt=tt.length;st<Bt;st++)q=tt[st],it?ft&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,q.width,q.height,z,nt,q.data):e.texImage2D(n.TEXTURE_2D,st,N,q.width,q.height,0,z,nt,q.data);T.generateMipmaps=!1}else it?(pt&&e.texStorage2D(n.TEXTURE_2D,Ut,N,j.width,j.height),ft&&te(T,j,z,nt)):e.texImage2D(n.TEXTURE_2D,0,N,j.width,j.height,0,z,nt,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,N,tt[0].width,tt[0].height,j.depth);for(let st=0,Bt=tt.length;st<Bt;st++)if(q=tt[st],T.format!==Un)if(z!==null)if(it){if(ft)if(T.layerUpdates.size>0){const Nt=Qh(q.width,q.height,T.format,T.type);for(const bt of T.layerUpdates){const Yt=q.data.subarray(bt*Nt/q.data.BYTES_PER_ELEMENT,(bt+1)*Nt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,bt,q.width,q.height,1,z,Yt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,j.depth,z,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,N,q.width,q.height,j.depth,0,q.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,j.depth,z,nt,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,N,q.width,q.height,j.depth,0,z,nt,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{it&&pt&&e.texStorage2D(n.TEXTURE_2D,Ut,N,tt[0].width,tt[0].height);for(let st=0,Bt=tt.length;st<Bt;st++)q=tt[st],T.format!==Un?z!==null?it?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,q.width,q.height,z,q.data):e.compressedTexImage2D(n.TEXTURE_2D,st,N,q.width,q.height,0,q.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ft&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,q.width,q.height,z,nt,q.data):e.texImage2D(n.TEXTURE_2D,st,N,q.width,q.height,0,z,nt,q.data)}else if(T.isDataArrayTexture)if(it){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,N,j.width,j.height,j.depth),ft)if(T.layerUpdates.size>0){const st=Qh(j.width,j.height,T.format,T.type);for(const Bt of T.layerUpdates){const Nt=j.data.subarray(Bt*st/j.data.BYTES_PER_ELEMENT,(Bt+1)*st/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Bt,j.width,j.height,1,z,nt,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,z,nt,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,z,nt,j.data);else if(T.isData3DTexture)it?(pt&&e.texStorage3D(n.TEXTURE_3D,Ut,N,j.width,j.height,j.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,z,nt,j.data)):e.texImage3D(n.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,z,nt,j.data);else if(T.isFramebufferTexture){if(pt)if(it)e.texStorage2D(n.TEXTURE_2D,Ut,N,j.width,j.height);else{let st=j.width,Bt=j.height;for(let Nt=0;Nt<Ut;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,N,st,Bt,0,z,nt,null),st>>=1,Bt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==st){st.appendChild(j),h.add(T),st.onpaint=Yt=>{const Ee=Yt.changedElements;for(const wn of h)Ee.includes(wn.image)&&(wn.needsUpdate=!0)},st.requestPaint();return}let Bt;try{Bt=st.getElementImageDefaultSize(j)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;st.requestPaint();return}const Nt=Math.ceil(Bt.width),bt=Math.ceil(Bt.height);if(Nt===0||bt===0)return;(pt||L.__width!==Nt||L.__height!==bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Nt,bt,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Nt,L.__height=bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Nt,height:bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&pt){const st=Dt(tt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,N,st.width,st.height)}for(let st=0,Bt=tt.length;st<Bt;st++)q=tt[st],it?ft&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,z,nt,q):e.texImage2D(n.TEXTURE_2D,st,N,z,nt,q);T.generateMipmaps=!1}else if(it){if(pt){const st=Dt(j);e.texStorage2D(n.TEXTURE_2D,Ut,N,st.width,st.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,z,nt,j)}else e.texImage2D(n.TEXTURE_2D,0,N,z,nt,j);w(T)&&T.mipmapsAutoUpdate===!0&&S(rt),xt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function fe(L,T,X){if(T.image.length!==6)return;const rt=It(L,T),et=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);const gt=i.get(et);if(et.version!==gt.__version||rt===!0){e.activeTexture(n.TEXTURE0+X);const xt=ee.getPrimaries(ee.workingColorSpace),Q=T.colorSpace===Ri?null:ee.getPrimaries(T.colorSpace),j=T.colorSpace===Ri||xt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const z=T.isCompressedTexture||T.image[0].isCompressedTexture,nt=T.image[0]&&T.image[0].isDataTexture,N=[];for(let bt=0;bt<6;bt++)!z&&!nt?N[bt]=M(T.image[bt],!0,s.maxCubemapSize):N[bt]=nt?T.image[bt].image:T.image[bt],N[bt]=Pt(T,N[bt]);const q=N[0],tt=r.convert(T.format,T.colorSpace),it=r.convert(T.type);let pt=y(T.internalFormat,tt,it,T.normalized,T.colorSpace);const ft=T.isVideoTexture!==!0,Ut=gt.__version===void 0||rt===!0,st=et.dataReady;let Bt=_(T,q);St(n.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(pt=p(T.format===oi,T.type),Ut)if(ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,q.width,q.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,pt,q.width,q.height,0,tt,it,null)}else if(z){ft&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,pt,q.width,q.height);for(let bt=0;bt<6;bt++){Nt=N[bt].mipmaps;for(let Yt=0;Yt<Nt.length;Yt++){const Ee=Nt[Yt];T.format!==Un?tt!==null?ft?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Yt,0,0,Ee.width,Ee.height,tt,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Yt,pt,Ee.width,Ee.height,0,Ee.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Yt,0,0,Ee.width,Ee.height,tt,it,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Yt,pt,Ee.width,Ee.height,0,tt,it,Ee.data)}}}else{if(Nt=T.mipmaps,ft&&Ut){Nt.length>0&&Bt++;const bt=Dt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,pt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(nt){ft?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,N[bt].width,N[bt].height,tt,it,N[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,pt,N[bt].width,N[bt].height,0,tt,it,N[bt].data);for(let Yt=0;Yt<Nt.length;Yt++){const wn=Nt[Yt].image[bt].image;ft?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Yt+1,0,0,wn.width,wn.height,tt,it,wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Yt+1,pt,wn.width,wn.height,0,tt,it,wn.data)}}else{ft?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,tt,it,N[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,pt,tt,it,N[bt]);for(let Yt=0;Yt<Nt.length;Yt++){const Ee=Nt[Yt];ft?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Yt+1,0,0,tt,it,Ee.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Yt+1,pt,tt,it,Ee.image[bt])}}}w(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),gt.__version=et.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function $t(L,T,X,rt,et,gt){const xt=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),j=y(X.internalFormat,xt,Q,X.normalized,X.colorSpace),z=i.get(T),nt=i.get(X);if(nt.__renderTarget=T,!z.__hasExternalTextures){const N=Math.max(1,T.width>>gt),q=Math.max(1,T.height>>gt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,gt,j,N,q,T.depth,0,xt,Q,null):e.texImage2D(et,gt,j,N,q,0,xt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,et,nt.__webglTexture,0,Vt(T)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,et,nt.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(L,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){const rt=T.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,gt=p(T.stencilBuffer,et),xt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(T),gt,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(T),gt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,gt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,L)}else{const rt=T.textures;for(let et=0;et<rt.length;et++){const gt=rt[et],xt=r.convert(gt.format,gt.colorSpace),Q=r.convert(gt.type),j=y(gt.internalFormat,xt,Q,gt.normalized,gt.colorSpace);ct(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(T),j,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(T),j,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,j,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(L,T,X){const rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=i.get(T.depthTexture);et.__renderTarget=T;const gt=rt?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||gt.width!==T.width||gt.height!==T.height)&&(gt.width=T.width,gt.height=T.height,T.depthTexture.needsUpdate=!0),rt?ht(T.depthTexture,0):mt(T.depthTexture,0);const xt=et.__webglTexture,Q=Vt(T),j=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,z=T.depthTexture.format===oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===mi)ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,j,xt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,z,j,xt,0);else if(T.depthTexture.format===oi)ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,j,xt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,z,j,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(L){const T=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const rt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){const et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=rt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let rt=0;rt<6;rt++)he(T.__webglFramebuffer[rt],L,rt);else L.texture.mipmaps.length>0?he(T.__webglFramebuffer[0],L,0):he(T.__webglFramebuffer,L,0);else if(X){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=n.createRenderbuffer(),Oe(T.__webglDepthbuffer[rt],L,!1);else{const et=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,gt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Oe(T.__webglDepthbuffer,L,!1);else{const et=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(L,T,X){const rt=i.get(L);T!==void 0&&$t(rt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ne(L)}function dt(L){const T=L.texture,X=i.get(L),rt=i.get(T);L.addEventListener("dispose",U),R(L);const et=L.textures,gt=L.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=T.version,a.memory.textures++),gt){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let j=0;j<T.mipmaps.length;j++)X.__webglFramebuffer[Q][j]=n.createFramebuffer()}else X.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)X.__webglFramebuffer[Q]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(xt)for(let Q=0,j=et.length;Q<j;Q++){const z=i.get(et[Q]);z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ct(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){const j=et[Q];X.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);const z=r.convert(j.format,j.colorSpace),nt=r.convert(j.type),N=y(j.internalFormat,z,nt,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),q=Vt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,N,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),St(n.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)$t(X.__webglFramebuffer[Q][j],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else $t(X.__webglFramebuffer[Q],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,j=et.length;Q<j;Q++){const z=et[Q],nt=i.get(z);let N=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(N=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,nt.__webglTexture),St(N,z),$t(X.__webglFramebuffer,L,z,n.COLOR_ATTACHMENT0+Q,N,0),w(z)&&S(N)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,rt.__webglTexture),St(Q,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)$t(X.__webglFramebuffer[j],L,T,n.COLOR_ATTACHMENT0,Q,j);else $t(X.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,Q,0);w(T)?S(Q):T.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ne(L)}function D(L){const T=L.textures;for(let X=0,rt=T.length;X<rt;X++){const et=T[X];if(w(et)&&et.mipmapsAutoUpdate===!0){const gt=b(L),xt=i.get(et).__webglTexture;e.bindTexture(gt,xt),S(gt),e.unbindTexture()}}}const qt=[];function Ht(L){if(L.samples>0){if(ct(L)===!1){const T=L.textures,X=L.width,rt=L.height;let et=n.COLOR_BUFFER_BIT;const gt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(L),Q=T.length>1;if(Q)for(let z=0;z<T.length;z++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let z=0;z<T.length;z++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[z]);const nt=i.get(T[z]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,X,rt,0,0,X,rt,et,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+z),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&qt.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let z=0;z<T.length;z++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,xt.__webglColorRenderbuffer[z]);const nt=i.get(T[z]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.TEXTURE_2D,nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Vt(L){return Math.min(s.maxSamples,L.samples)}function ct(L){const T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(L){const T=a.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function Pt(L,T){const X=L.colorSpace,rt=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==za&&X!==Ri&&(ee.getTransfer(X)===oe?(rt!==Un||et!==un)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",X)),T}function Dt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=K,this.getTextureUnits=lt,this.setTextureUnits=ut,this.setTexture2D=mt,this.setTexture2DArray=_t,this.setTexture3D=Tt,this.setTextureCube=ht,this.rebindTextures=ke,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=ct,this.dispose=k}function y_(n,t){function e(i,s=Ri){let r;const a=ee.getTransfer(s);if(i===un)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Md)return n.BYTE;if(i===Sd)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===_c)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===_n)return n.FLOAT;if(i===Zn)return n.HALF_FLOAT;if(i===Ed)return n.ALPHA;if(i===Td)return n.RGB;if(i===Un)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===oi)return n.DEPTH_STENCIL;if(i===Sc)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===ns)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Ec)return n.RGBA_INTEGER;if(i===Ra||i===Ca||i===Pa||i===La)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===xl||i===_l||i===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===Sl||i===bl||i===wl||i===El||i===ka||i===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ml||i===Sl)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wl)return r.COMPRESSED_R11_EAC;if(i===El)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return r.COMPRESSED_RG11_EAC;if(i===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Il||i===Nl||i===Dl||i===Ul||i===Fl||i===Ol||i===kl||i===Bl||i===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Al)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ul)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ol)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gl||i===Hl||i===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gl)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wl||i===Xl||i===Ba||i===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`;class b_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new kd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new gi({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Pe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w_ extends rs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,v=null;const x=typeof XRWebGLBinding<"u",m=new b_,g={},M=e.getContextAttributes();let w=null,S=null;const b=[],y=[],p=new Ot;let _=null,R=null;const E=new Dn;E.viewport=new de;const P=new Dn;P.viewport=new de;const U=[E,P],C=new Im;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=b[J];return mt===void 0&&(mt=new To,b[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=b[J];return mt===void 0&&(mt=new To,b[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=b[J];return mt===void 0&&(mt=new To,b[J]=mt),mt.getHandSpace()};function W(J){const mt=y.indexOf(J.inputSource);if(mt===-1)return;const _t=b[mt];_t!==void 0&&(_t.update(J.inputSource,J.frame,c||a),_t.dispatchEvent({type:J.type,data:J.inputSource}))}function I(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",V);for(let J=0;J<b.length;J++){const mt=y[J];mt!==null&&(y[J]=null,b[J].disconnect(mt))}F=null,k=null,m.reset();for(const J in g)delete g[J];if(t.setRenderTarget(w),f=null,d=null,h=null,s=null,S=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(p.width,p.height,!1),R!==null){const J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",I),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Tt=null,ht=null;M.depth&&(ht=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=M.stencil?oi:mi,Tt=M.stencil?Os:Kn);const vt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new On(d.textureWidth,d.textureHeight,{format:Un,type:un,depthTexture:new ks(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const _t={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new On(f.framebufferWidth,f.framebufferHeight,{format:Un,type:un,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(J){for(let mt=0;mt<J.removed.length;mt++){const _t=J.removed[mt],Tt=y.indexOf(_t);Tt>=0&&(y[Tt]=null,b[Tt].disconnect(_t))}for(let mt=0;mt<J.added.length;mt++){const _t=J.added[mt];let Tt=y.indexOf(_t);if(Tt===-1){for(let vt=0;vt<b.length;vt++)if(vt>=y.length){y.push(_t),Tt=vt;break}else if(y[vt]===null){y[vt]=_t,Tt=vt;break}if(Tt===-1)break}const ht=b[Tt];ht&&ht.connect(_t)}}function G(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let mt=J.near,_t=J.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),C.near=P.near=E.near=mt,C.far=P.far=E.far=_t,(F!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,k=C.far),C.layers.mask=J.layers.mask|6,E.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;const Tt=J.parent,ht=C.cameras;G(C,Tt);for(let vt=0;vt<ht.length;vt++)G(ht[vt],Tt);C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),K(J,C,Tt)};function K(J,mt,_t){_t===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(_t.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Yl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(J){return g[J]};let lt=null;function ut(J,mt){if(u=mt.getViewerPose(c||a),v=mt,u!==null){const _t=u.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Tt=!1;_t.length!==C.cameras.length&&(C.cameras.length=0,Tt=!0);for(let ot=0;ot<_t.length;ot++){const St=_t[ot];let It=null;if(f!==null)It=f.getViewport(St);else{const te=h.getViewSubImage(d,St);It=te.viewport,ot===0&&(t.setRenderTargetTextures(S,te.colorTexture,te.depthStencilTexture),t.setRenderTarget(S))}let Ft=U[ot];Ft===void 0&&(Ft=new Dn,Ft.layers.enable(ot),Ft.viewport=new de,U[ot]=Ft),Ft.matrix.fromArray(St.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(St.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(It.x,It.y,It.width,It.height),ot===0&&(C.matrix.copy(Ft.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Tt===!0&&C.cameras.push(Ft)}const ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const ot=h.getDepthInformation(_t[0]);ot&&ot.isValid&&ot.texture&&m.init(ot,s.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let ot=0;ot<_t.length;ot++){const St=_t[ot].camera;if(St){let It=g[St];It||(It=new kd,g[St]=It);const Ft=h.getCameraImage(St);It.sourceTexture=Ft}}}}for(let _t=0;_t<b.length;_t++){const Tt=y[_t],ht=b[_t];Tt!==null&&ht!==void 0&&ht.update(Tt,mt,c||a)}lt&&lt(J,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),v=null}const At=new Yd;At.setAnimationLoop(ut),this.setAnimationLoop=function(J){lt=J},this.dispose=function(){}}}const E_=new ce,af=new Xt;af.set(-1,0,0,0,1,0,0,0,1);function T_(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Xd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),v(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=t.get(g),w=M.envMap,S=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(af),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function A_(n,t,e,i){let s={},r={};function a(M,w){const S=w.program;i.uniformBlockBinding(M,S,s[M.id])}function o(M,w){let S=s[M.id];S===void 0&&(v(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));const b=w.program;i.updateUBOMapping(M,b);const y=t.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){const w=n.createBuffer(),S=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(M){const w=s[M.id],S=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let y=0,p=S.length;y<p;y++){const _=S[y];if(Array.isArray(_))for(let R=0,E=_.length;R<E;R++)u(_[R],y,R,b);else u(_,y,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,w,S,b){if(d(M,w,S,b)===!0){const y=M.__offset,p=M.value;if(Array.isArray(p)){let _=0;for(let R=0;R<p.length;R++){const E=p[R],P=x(E,!0);h(E,M.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function h(M,w,S){typeof M=="number"||typeof M=="boolean"?w[S]=M:M.isMatrix3?(w[S]=M.elements[0],w[S+1]=M.elements[1],w[S+2]=M.elements[2],w[S+3]=0,w[S+4]=M.elements[3],w[S+5]=M.elements[4],w[S+6]=M.elements[5],w[S+7]=0,w[S+8]=M.elements[6],w[S+9]=M.elements[7],w[S+10]=M.elements[8],w[S+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-S),S):M.toArray(w,S)}function d(M,w,S,b){const y=M.value,p=w+"_"+S;if(Array.isArray(y)){b[p]===void 0&&(b[p]=[]);const _=b[p];let R=!1;for(let E=0;E<y.length;E++)f(y[E],_,E)===!0&&(R=!0);return R}return f(y,b,p)}function f(M,w,S){if(w[S]===void 0)return typeof M=="number"||typeof M=="boolean"?w[S]=M:ArrayBuffer.isView(M)?w[S]=M.slice():w[S]=M.clone(),!0;{const b=w[S];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return w[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function v(M){const w=M.uniforms;let S=0;const b=16;for(let p=0,_=w.length;p<_;p++){const R=Array.isArray(w[p])?w[p]:[w[p]];for(let E=0,P=R.length;E<P;E++){const U=R[E],C=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(w[p])||Array.isArray(U.value);let k=S;for(let I=0,V=C.length;I<V;I++){const G=C[I],K=x(G,F),lt=S%b,ut=lt%K.boundary,At=lt+ut;S+=ut,At!==0&&b-At<K.storage&&(S+=b-At),I===0&&(k=S),S+=K.storage}const W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((S-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}const y=S%b;return y>0&&(S+=b-y),M.__size=S,M.__cache={},this}function x(M,w){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){const w=M.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(const M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}const R_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gn=null;function C_(){return Gn===null&&(Gn=new Rc(R_,16,16,ns,Zn),Gn.name="DFG_LUT",Gn.minFilter=Ye,Gn.magFilter=Ye,Gn.wrapS=qn,Gn.wrapT=qn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}class P_{constructor(t={}){const{canvas:e=h0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=un}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;const x=f,m=new Set([Ec,wc,bc]),g=new Set([un,Kn,Cr,Os,yc,Mc]),M=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,y=null;const p=[],_=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let P=!1,U=null,C=null,F=null,k=null;this._outputColorSpace=Ae;let W=0,I=0,V=null,G=-1,K=null;const lt=new de,ut=new de;let At=null;const J=new zt(0);let mt=0,_t=e.width,Tt=e.height,ht=1,vt=null,at=null;const ot=new de(0,0,_t,Tt),St=new de(0,0,_t,Tt);let It=!1;const Ft=new Lr,te=new Cc;let se=!1,fe=!1;const $t=new ce,Oe=new H,he=new de,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ke=!1;function dt(){return V===null?ht:1}let D=i;function qt(A,B){return e.getContext(A,B)}let Ht,Vt,ct,le,Pt,Dt,L,T,X,rt,et,gt,xt,Q,j,z,nt,N,q,tt,it,pt,ft;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vc}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),D===null){const B="webgl2";if(D=qt(B,A),D===null)throw qt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(A){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),ae("WebGLRenderer: "+A.message),A}function Ut(){Ht=new Nx(D),Ht.init(),it=new y_(D,Ht),Vt=new Sx(D,Ht,t,it),ct=new x_(D,Ht),Vt.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),C=D.createFramebuffer(),F=D.createFramebuffer(),k=D.createFramebuffer(),le=new Fx(D),Pt=new s_,Dt=new __(D,Ht,ct,Pt,Vt,it,le),L=new Ix(E),T=new Dm(D),pt=new yx(D,T),X=new Dx(D,T,le,pt),rt=new kx(D,X,T,pt,le),N=new Ox(D,Vt,Dt),j=new bx(Pt),et=new i_(E,L,Ht,Vt,pt,j),gt=new T_(E,Pt),xt=new a_,Q=new d_(Ht),nt=new _x(E,L,ct,rt,v,l),z=new v_(E,rt,Vt),ft=new A_(D,le,Vt,ct),q=new Mx(D,Ht,le),tt=new Ux(D,Ht,le),le.programs=et.programs,E.capabilities=Vt,E.extensions=Ht,E.properties=Pt,E.renderLists=xt,E.shadowMap=z,E.state=ct,E.info=le}x!==un&&(R=new zx(x,e.width,e.height,o,s,r));const st=new w_(E,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=Ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(A){A===void 0||A===ht||(ht=A,this.setSize(_t,Tt,!1))},this.getSize=function(A){return A.set(_t,Tt)},this.setSize=function(A,B,Z=!0){if(st.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=A,Tt=B,e.width=Math.floor(A*ht),e.height=Math.floor(B*ht),Z===!0&&(e.style.width=A+"px",e.style.height=B+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(_t*ht,Tt*ht).floor()},this.setDrawingBufferSize=function(A,B,Z){_t=A,Tt=B,ht=Z,e.width=Math.floor(A*Z),e.height=Math.floor(B*Z),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===un){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(lt)},this.getViewport=function(A){return A.copy(ot)},this.setViewport=function(A,B,Z,$){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,B,Z,$),ct.viewport(lt.copy(ot).multiplyScalar(dt()).round())},this.getScissor=function(A){return A.copy(St)},this.setScissor=function(A,B,Z,$){A.isVector4?St.set(A.x,A.y,A.z,A.w):St.set(A,B,Z,$),ct.scissor(ut.copy(St).multiplyScalar(dt()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(A){ct.setScissorTest(It=A)},this.setOpaqueSort=function(A){vt=A},this.setTransparentSort=function(A){at=A},this.getClearColor=function(A){return A.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Z=!0){let $=0;if(A){let Y=!1;if(V!==null){const yt=V.texture.format;Y=m.has(yt)}if(Y){const yt=V.texture.type,Rt=g.has(yt),Mt=nt.getClearColor(),Et=nt.getClearAlpha(),kt=Mt.r,Gt=Mt.g,jt=Mt.b;Rt?(M[0]=kt,M[1]=Gt,M[2]=jt,M[3]=Et,D.clearBufferuiv(D.COLOR,0,M)):(w[0]=kt,w[1]=Gt,w[2]=jt,w[3]=Et,D.clearBufferiv(D.COLOR,0,w))}else $|=D.COLOR_BUFFER_BIT}B&&($|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),R!==null&&R.dispose(),nt.dispose(),xt.dispose(),Q.dispose(),Dt.dispose(),Pt.dispose(),L.dispose(),rt.dispose(),X.dispose(),pt.dispose(),ft.dispose(),et.dispose(),st.dispose(),st.removeEventListener("sessionstart",Yc),st.removeEventListener("sessionend",Kc),Oi.stop()};function Bt(A){A.preventDefault(),yh("WebGLRenderer: Context Lost."),P=!0}function Nt(){yh("WebGLRenderer: Context Restored."),P=!1;const A=le.autoReset,B=z.enabled,Z=z.autoUpdate,$=z.needsUpdate,Y=z.type;Ut(),le.autoReset=A,z.enabled=B,z.autoUpdate=Z,z.needsUpdate=$,z.type=Y}function bt(A){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Yt(A){const B=A.target;B.removeEventListener("dispose",Yt),Ee(B)}function Ee(A){wn(A),Pt.remove(A)}function wn(A){const B=Pt.get(A).programs;B!==void 0&&(B.forEach(function(Z){et.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Z,$,Y,yt){B===null&&(B=Ne);const Rt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=Uf(A,B,Z,$,Y);ct.setMaterial($,Rt);let Et=Z.index,kt=1;if($.wireframe===!0){if(Et=X.getWireframeAttribute(Z),Et===void 0)return;kt=2}const Gt=Z.drawRange,jt=Z.attributes.position;let Lt=Gt.start*kt,Jt=(Gt.start+Gt.count)*kt;yt!==null&&(Lt=Math.max(Lt,yt.start*kt),Jt=Math.min(Jt,(yt.start+yt.count)*kt)),Et!==null?(Lt=Math.max(Lt,0),Jt=Math.min(Jt,Et.count)):jt!=null&&(Lt=Math.max(Lt,0),Jt=Math.min(Jt,jt.count));const ye=Jt-Lt;if(ye<0||ye===1/0)return;pt.setup(Y,$,Mt,Z,Et);let pe,ue=q;if(Et!==null&&(pe=T.get(Et),ue=tt,ue.setIndex(pe)),Y.isMesh)$.wireframe===!0?(ct.setLineWidth($.wireframeLinewidth*dt()),ue.setMode(D.LINES)):ue.setMode(D.TRIANGLES);else if(Y.isLine){let Ge=$.linewidth;Ge===void 0&&(Ge=1),ct.setLineWidth(Ge*dt()),Y.isLineSegments?ue.setMode(D.LINES):Y.isLineLoop?ue.setMode(D.LINE_LOOP):ue.setMode(D.LINE_STRIP)}else Y.isPoints?ue.setMode(D.POINTS):Y.isSprite&&ue.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ge=Y._multiDrawStarts,Ct=Y._multiDrawCounts,Je=Y._multiDrawCount,re=Et?T.get(Et).bytesPerElement:1,ki=Pt.get($).currentProgram.getUniforms();for(let He=0;He<Je;He++)ki.setValue(D,"_gl_DrawID",He),ue.render(Ge[He]/re,Ct[He])}else if(Y.isInstancedMesh)ue.renderInstances(Lt,ye,Y.count);else if(Z.isInstancedBufferGeometry){const Ge=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ct=Math.min(Z.instanceCount,Ge);ue.renderInstances(Lt,ye,Ct)}else ue.render(Lt,ye)};function qc(A,B,Z,$){U!==null&&A.isNodeMaterial&&U.setObject($,A),se===!0&&j.setState(A,Z,!1),A.transparent===!0&&A.side===qe&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,Ks(A,B,$),A.side=ji,A.needsUpdate=!0,Ks(A,B,$),A.side=qe):Ks(A,B,$)}this.compile=function(A,B,Z=null){Z===null&&(Z=A),U!==null&&U.renderStart(A,B,Z),y=Q.get(Z),y.init(B),_.push(y),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),A!==Z&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),fe=this.localClippingEnabled,se=j.init(this.clippingPlanes,fe),se===!0&&j.setGlobalState(this.clippingPlanes,B),U!==null&&z.render(y.state.shadowsArray,Z,B);const $=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const yt=Y.material;if(yt)if(Array.isArray(yt))for(let Rt=0;Rt<yt.length;Rt++){const Mt=yt[Rt];qc(Mt,Z,B,Y),$.add(Mt)}else qc(yt,Z,B,Y),$.add(yt)}),y=_.pop(),U!==null&&U.renderEnd(),$},this.compileAsync=function(A,B,Z=null){const $=this.compile(A,B,Z);return new Promise(Y=>{function yt(){if($.forEach(function(Rt){const Et=Pt.get(Rt).currentProgram;(Et===void 0||Et.isReady())&&$.delete(Rt)}),$.size===0){Y(A);return}setTimeout(yt,10)}Ht.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let oo=null;function Nf(A){oo&&oo(A)}function Yc(){Oi.stop()}function Kc(){Oi.start()}const Oi=new Yd;Oi.setAnimationLoop(Nf),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(A){oo=A,st.setAnimationLoop(A),A===null?Oi.stop():Oi.start()},st.addEventListener("sessionstart",Yc),st.addEventListener("sessionend",Kc),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(A,B);const Z=st.enabled===!0&&st.isPresenting===!0,$=R!==null&&(V===null||Z)&&R.begin(E,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(B),B=st.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,B,V),y=Q.get(A,_.length),y.init(B),y.state.textureUnits=Dt.getTextureUnits(),_.push(y),$t.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?te.setFromArrayCamera(B):Ft.setFromProjectionMatrix($t,Fn,B.reversedDepth),fe=this.localClippingEnabled,se=j.init(this.clippingPlanes,fe),b=xt.get(A,p.length),b.init(),p.push(b),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){const Rt=E.xr.getDepthSensingMesh();Rt!==null&&lo(Rt,B,-1/0,E.sortObjects)}lo(A,B,0,E.sortObjects),b.finish(),U!==null&&U.updateLights(y.state.lightsArray),E.sortObjects===!0&&b.sort(vt,at),ke=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ke&&nt.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),se===!0&&j.beginShadows();const Y=y.state.shadowsArray;if(z.render(Y,A,B),se===!0&&j.endShadows(),($&&R.hasRenderPass())===!1){const Rt=b.opaque,Mt=b.transmissive;if(y.setupLights(),B.isArrayCamera){const Et=B.cameras;if(Mt.length>0)for(let kt=0,Gt=Et.length;kt<Gt;kt++){const jt=Et[kt];Jc(Rt,Mt,A,jt)}ke&&nt.render(A);for(let kt=0,Gt=Et.length;kt<Gt;kt++){const jt=Et[kt];Zc(b,A,jt,jt.viewport)}}else Mt.length>0&&Jc(Rt,Mt,A,B),ke&&nt.render(A),Zc(b,A,B)}V!==null&&I===0&&(Dt.updateMultisampleRenderTarget(V),Dt.updateRenderTargetMipmap(V)),$&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,B),pt.resetDefaultState(),G=-1,K=null,_.pop(),_.length>0?(y=_[_.length-1],Dt.setTextureUnits(y.state.textureUnits),se===!0&&j.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,p.pop(),p.length>0?b=p[p.length-1]:b=null,U!==null&&U.renderEnd()};function lo(A,B,Z,$){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){const Rt=B.isArrayCamera?te:Ft;if(!A.frustumCulled||A.intersectsFrustum(Rt)){$&&he.setFromMatrixPosition(A.matrixWorld).applyMatrix4($t);const Mt=rt.update(A),Et=A.material;Et.visible&&b.push(A,Mt,Et,Z,he.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Rt=B.isArrayCamera?te:Ft;if(!A.frustumCulled||A.intersectsFrustum(Rt)){const Mt=rt.update(A),Et=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),he.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),he.copy(Mt.boundingSphere.center)),he.applyMatrix4(A.matrixWorld).applyMatrix4($t)),Array.isArray(Et)){const kt=Mt.groups;for(let Gt=0,jt=kt.length;Gt<jt;Gt++){const Lt=kt[Gt],Jt=Et[Lt.materialIndex];Jt&&Jt.visible&&b.push(A,Mt,Jt,Z,he.z,Lt,B)}}else Et.visible&&b.push(A,Mt,Et,Z,he.z,null,B)}}}const yt=A.children;for(let Rt=0,Mt=yt.length;Rt<Mt;Rt++)lo(yt[Rt],B,Z,$)}function Zc(A,B,Z,$){const{opaque:Y,transmissive:yt,transparent:Rt}=A;y.setupLightsView(Z),se===!0&&j.setGlobalState(E.clippingPlanes,Z),$&&ct.viewport(lt.copy($)),Y.length>0&&Vr(Y,B,Z),yt.length>0&&Vr(yt,B,Z),Rt.length>0&&Vr(Rt,B,Z),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Jc(A,B,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[$.id]===void 0){const Lt=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[$.id]=new On(1,1,{generateMipmaps:!0,type:Lt?Zn:un,minFilter:es,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}const yt=y.state.transmissionRenderTarget[$.id],Rt=$.viewport||lt;yt.setSize(Rt.z*E.transmissionResolutionScale,Rt.w*E.transmissionResolutionScale);const Mt=E.getRenderTarget(),Et=E.getActiveCubeFace(),kt=E.getActiveMipmapLevel();E.setRenderTarget(yt),E.getClearColor(J),mt=E.getClearAlpha(),mt<1&&E.setClearColor(16777215,.5),E.clear(),ke&&nt.render(Z);const Gt=E.toneMapping;E.toneMapping=Yn;const jt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),y.setupLightsView($),se===!0&&j.setGlobalState(E.clippingPlanes,$),Vr(A,Z,$),Dt.updateMultisampleRenderTarget(yt),Dt.updateRenderTargetMipmap(yt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Jt=0,ye=B.length;Jt<ye;Jt++){const pe=B[Jt],{object:ue,geometry:Ge,material:Ct,group:Je}=pe;if(Ct.side===qe&&ue.layers.test($.layers)){const re=Ct.side;Ct.side=rn,Ct.needsUpdate=!0,Qc(ue,Z,$,Ge,Ct,Je),Ct.side=re,Ct.needsUpdate=!0,Lt=!0}}Lt===!0&&(Dt.updateMultisampleRenderTarget(yt),Dt.updateRenderTargetMipmap(yt))}E.setRenderTarget(Mt,Et,kt),E.setClearColor(J,mt),jt!==void 0&&($.viewport=jt),E.toneMapping=Gt}function Vr(A,B,Z){const $=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,yt=A.length;Y<yt;Y++){const Rt=A[Y],{object:Mt,geometry:Et,group:kt}=Rt;let Gt=Rt.material;Gt.allowOverride===!0&&$!==null&&(Gt=$),Mt.layers.test(Z.layers)&&Qc(Mt,B,Z,Et,Gt,kt)}}function Qc(A,B,Z,$,Y,yt){U!==null&&Y.isNodeMaterial&&U.setObject(A,Y),A.onBeforeRender(E,B,Z,$,Y,yt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(E,B,Z,$,A,yt),Y.transparent===!0&&Y.side===qe&&Y.forceSinglePass===!1?(Y.side=rn,Y.needsUpdate=!0,E.renderBufferDirect(Z,B,$,Y,A,yt),Y.side=ji,Y.needsUpdate=!0,E.renderBufferDirect(Z,B,$,Y,A,yt),Y.side=qe):E.renderBufferDirect(Z,B,$,Y,A,yt),A.onAfterRender(E,B,Z,$,Y,yt)}function jc(A){let B=0;for(const Z of A)Z.texture!==null&&B++;return B}function Ks(A,B,Z){B.isScene!==!0&&(B=Ne);const $=Pt.get(A),Y=y.state.lights,yt=y.state.shadowsArray,Rt=Y.state.version,Mt=et.getParameters(A,Y.state,yt,B,Z,y.state.lightProbeGridArray),Et=et.getProgramCacheKey(Mt);let kt=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;const Gt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=L.get(A.envMap||$.environment,Gt),$.envMapRotation=$.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",Yt),kt=new Map,$.programs=kt,$.programVariants=new Map);let jt=kt.get(Et);if(jt!==void 0){if($.currentProgram===jt&&$.lightsStateVersion===Rt)return eh(A,Mt),jt}else Mt.uniforms=et.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Z,Mt),A.onBeforeCompile(Mt,E),jt=et.acquireProgram(Mt,Et),kt.set(Et,jt),$.uniforms=Mt.uniforms;const Lt=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=j.uniform),eh(A,Mt),$.needsLights=Of(A),$.lightsStateVersion=Rt,$.needsLights&&(Lt.ambientLightColor.value=Y.state.ambient,Lt.sunLights.value=Y.state.sun,Lt.sunLightShadows.value=Y.state.sunShadow,Lt.directionalLights.value=Y.state.directional,Lt.directionalLightShadows.value=Y.state.directionalShadow,Lt.spotLights.value=Y.state.spot,Lt.spotLightShadows.value=Y.state.spotShadow,Lt.rectAreaLights.value=Y.state.rectArea,Lt.ltc_1.value=Y.state.rectAreaLTC1,Lt.ltc_2.value=Y.state.rectAreaLTC2,Lt.pointLights.value=Y.state.point,Lt.pointLightShadows.value=Y.state.pointShadow,Lt.hemisphereLights.value=Y.state.hemi,Lt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Lt.sunShadowCascade.value=Y.state.sunShadowCascade,Lt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Lt.spotLightMatrix.value=Y.state.spotLightMatrix,Lt.spotLightMap.value=Y.state.spotLightMap,Lt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=jc(y.state.lightProbeGridArray),$.currentProgram=jt,$.uniformsList=null,jt}function Df(A,B,Z,$,Y){const yt=Pt.get(A),Rt=yt.currentProgram.id+","+$+","+Y;let Mt=yt.programVariants.get(Rt);return Mt===void 0?(Mt=Ks(A,B,Z),yt.programVariants.set(Rt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=$,yt.toneMapping=Y),Mt}function th(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Ia.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function eh(A,B){const Z=Pt.get(A);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Uf(A,B,Z,$,Y){B.isScene!==!0&&(B=Ne),Dt.resetTextureUnits();const yt=B.fog,Rt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,Mt=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ee.workingColorSpace,Et=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,kt=L.get($.envMap||Rt,Et),Gt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,jt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Lt=!!Z.morphAttributes.position,Jt=!!Z.morphAttributes.normal,ye=!!Z.morphAttributes.color;let pe=Yn;$.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(pe=E.toneMapping);const ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ge=ue!==void 0?ue.length:0,Ct=Pt.get($),Je=y.state.lights;if(se===!0&&(fe===!0||A!==K)){const ve=A===K&&$.id===G;j.setState($,A,ve)}let re=!1,ki=!1;$.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Je.state.version||Y.isBatchedMesh&&Ct.batching===!1||!Y.isBatchedMesh&&Ct.batching===!0||Y.isBatchedMesh&&Ct.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ct.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ct.instancing===!1||!Y.isInstancedMesh&&Ct.instancing===!0||Y.isSkinnedMesh&&Ct.skinning===!1||!Y.isSkinnedMesh&&Ct.skinning===!0||Y.isInstancedMesh&&Ct.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ct.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ct.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ct.instancingMorph===!1&&Y.morphTexture!==null||Ct.envMap!==kt||$.fog===!0&&Ct.fog!==yt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==j.numPlanes||Ct.numIntersection!==j.numIntersection)||Ct.vertexAlphas!==Gt||Ct.vertexTangents!==jt||Ct.morphTargets!==Lt||Ct.morphNormals!==Jt||Ct.morphColors!==ye||Ct.morphTargetsCount!==Ge||Ct.numLightProbeGrids!==jc(y.state.lightProbeGridArray)?re=!0:(Ct.outputColorSpace!==Mt||Ct.toneMapping!==pe)&&(ki=!0):(re=!0,Ct.__version=$.version);let He=Ct.currentProgram;(re===!0||ki===!0)&&(He=ki===!0?Df($,B,Y,Mt,pe):Ks($,B,Y),U&&$.isNodeMaterial&&U.onUpdateProgram($,He,Ct));let Wr=!1,yi=!1,Bi=!1;const ne=He.getUniforms(),De=Ct.uniforms;if(ct.useProgram(He.program)&&(Wr=!0,yi=!0,Bi=!0),$.id!==G&&(G=$.id,yi=!0),Wr||K!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ne.setValue(D,"projectionMatrix",A.projectionMatrix),ne.setValue(D,"viewMatrix",A.matrixWorldInverse);const Ce=ne.map.cameraPosition;Ce!==void 0&&Ce.setValue(D,Oe.setFromMatrixPosition(A.matrixWorld)),Vt.logarithmicDepthBuffer&&ne.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ne.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,yi=!0,Bi=!0)}if(Ct.needsLights&&(Je.state.sunShadowMap.length>0&&ne.setValue(D,"sunShadowMap",Je.state.sunShadowMap,Dt),Je.state.directionalShadowMap.length>0&&ne.setValue(D,"directionalShadowMap",Je.state.directionalShadowMap,Dt),Je.state.spotShadowMap.length>0&&ne.setValue(D,"spotShadowMap",Je.state.spotShadowMap,Dt),Je.state.pointShadowMap.length>0&&ne.setValue(D,"pointShadowMap",Je.state.pointShadowMap,Dt)),Y.isSkinnedMesh){ne.setOptional(D,Y,"bindMatrix"),ne.setOptional(D,Y,"bindMatrixInverse");const ve=Y.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ne.setValue(D,"boneTexture",ve.boneTexture,Dt))}Y.isBatchedMesh&&(ne.setOptional(D,Y,"batchingTexture"),ne.setValue(D,"batchingTexture",Y._matricesTexture,Dt),ne.setOptional(D,Y,"batchingIdTexture"),ne.setValue(D,"batchingIdTexture",Y._indirectTexture,Dt),ne.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ne.setValue(D,"batchingColorTexture",Y._colorsTexture,Dt));const En=Z.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&N.update(Y,Z,He),(yi||Ct.receiveShadow!==Y.receiveShadow)&&(Ct.receiveShadow=Y.receiveShadow,ne.setValue(D,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(De.envMapIntensity.value=B.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=C_()),yi){if(ne.setValue(D,"toneMappingExposure",E.toneMappingExposure),Ct.needsLights&&Ff(De,Bi),yt&&$.fog===!0&&gt.refreshFogUniforms(De,yt),gt.refreshMaterialUniforms(De,$,ht,Tt,y.state.transmissionRenderTarget[A.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){const ve=S;let Ce=0;for(const kn of y.state.lightProbeGridArray)kn.texture!==null&&(ve.textures[Ce]=kn.texture,ve.min[Ce]=kn.boundingBox.min,ve.max[Ce]=kn.boundingBox.max,ve.resolution[Ce]=kn.resolution,ve.intensity[Ce]=kn.intensity,Ce++);for(const kn in ve)ve[kn].length=Ce;De.probesSH.value=ve.textures,De.probesMin.value=ve.min,De.probesMax.value=ve.max,De.probesResolution.value=ve.resolution,De.probesIntensity.value=ve.intensity}Ia.upload(D,th(Ct),De,Dt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ia.upload(D,th(Ct),De,Dt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ne.setValue(D,"center",Y.center),ne.setValue(D,"modelViewMatrix",Y.modelViewMatrix),ne.setValue(D,"normalMatrix",Y.normalMatrix),ne.setValue(D,"modelMatrix",Y.matrixWorld),$.uniformsGroups!==void 0){const ve=$.uniformsGroups;for(let Ce=0,kn=ve.length;Ce<kn;Ce++){const ih=ve[Ce];ft.update(ih,He),ft.bind(ih,He)}}return He}function Ff(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Of(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,B,Z){const $=Pt.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Pt.get(A.texture).__webglTexture=B,Pt.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const Z=Pt.get(A);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Z=0){V=A,W=B,I=Z;let $=null,Y=!1,yt=!1;if(A){const Mt=Pt.get(A);if(Mt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(D.FRAMEBUFFER,Mt.__webglFramebuffer),lt.copy(A.viewport),ut.copy(A.scissor),At=A.scissorTest,ct.viewport(lt),ct.scissor(ut),ct.setScissorTest(At),G=-1;return}else if(Mt.__webglFramebuffer===void 0)Dt.setupRenderTarget(A);else if(Mt.__hasExternalTextures)Dt.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Gt=A.depthTexture;if(Mt.__boundDepthTexture!==Gt){if(Gt!==null&&Pt.has(Gt)&&(A.width!==Gt.image.width||A.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(A)}}const Et=A.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(yt=!0);const kt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(kt[B])?$=kt[B][Z]:$=kt[B],Y=!0):A.samples>0&&Dt.useMultisampledRTT(A)===!1?$=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(kt)?$=kt[Z]:$=kt,lt.copy(A.viewport),ut.copy(A.scissor),At=A.scissorTest}else lt.copy(ot).multiplyScalar(ht).round(),ut.copy(St).multiplyScalar(ht).round(),At=It;if(Z!==0&&($=C),ct.bindFramebuffer(D.FRAMEBUFFER,$)&&ct.drawBuffers(A,$),ct.viewport(lt),ct.scissor(ut),ct.setScissorTest(At),Y){const Mt=Pt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,Z)}else if(yt){const Mt=B;for(let Et=0;Et<A.textures.length;Et++){const kt=Pt.get(A.textures[Et]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Et,kt.__webglTexture,Z,Mt)}}else if(A!==null&&Z!==0){const Mt=Pt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,Z)}G=-1};function nh(A){const B=Pt.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Vt.textureFormatReadable(A.format),B.__typeReadable=Vt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Z,$,Y,yt,Rt,Mt=0){if(!(A&&A.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt]),Array.isArray(Et)&&(Et=Et[0]),Et){const kt=ct.getBoundFramebuffer(D.READ_FRAMEBUFFER);ct.bindFramebuffer(D.READ_FRAMEBUFFER,Et);try{const Gt=A.textures[Mt],jt=Gt.format,Lt=Gt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Mt);const Jt=nh(Gt);if(Jt.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-$&&Z>=0&&Z<=A.height-Y&&D.readPixels(B,Z,$,Y,it.convert(jt),it.convert(Lt),yt)}finally{ct.bindFramebuffer(D.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,B,Z,$,Y,yt,Rt,Mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(B>=0&&B<=A.width-$&&Z>=0&&Z<=A.height-Y){const kt=ct.getBoundFramebuffer(D.READ_FRAMEBUFFER);ct.bindFramebuffer(D.READ_FRAMEBUFFER,Et);const Gt=A.textures[Mt],jt=Gt.format,Lt=Gt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Mt);const Jt=nh(Gt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ye),D.bufferData(D.PIXEL_PACK_BUFFER,yt.byteLength,D.STREAM_READ),D.readPixels(B,Z,$,Y,it.convert(jt),it.convert(Lt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(D.READ_FRAMEBUFFER,kt);const pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await u0(D,pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ye),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,yt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ye),D.deleteSync(pe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Z=0){const $=Math.pow(2,-Z),Y=Math.floor(A.image.width*$),yt=Math.floor(A.image.height*$),Rt=B!==null?B.x:0,Mt=B!==null?B.y:0;Dt.setTexture2D(A,0),ct.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Rt,Mt,Y,yt),ct.unbindTexture()},this.copyTextureToTexture=function(A,B,Z=null,$=null,Y=0,yt=0){let Rt,Mt,Et,kt,Gt,jt,Lt,Jt,ye;const pe=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(Z!==null)Rt=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,Et=Z.isBox3?Z.max.z-Z.min.z:1,kt=Z.min.x,Gt=Z.min.y,jt=Z.isBox3?Z.min.z:0;else{const ne=Math.pow(2,-Y);Rt=Math.floor(A.width*ne),Mt=Math.floor(A.height*ne),A.isDataArrayTexture?Et=pe.depth:A.isData3DTexture?Et=Math.floor(pe.depth*ne):Et=1,kt=0,Gt=0,jt=0}$!==null?(Lt=$.x,Jt=$.y,ye=$.z):(Lt=0,Jt=0,ye=0);const ue=it.convert(B.format),Ge=it.convert(B.type);let Ct;B.isData3DTexture?(Dt.setTexture3D(B,0),Ct=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Dt.setTexture2DArray(B,0),Ct=D.TEXTURE_2D_ARRAY):(Dt.setTexture2D(B,0),Ct=D.TEXTURE_2D),ct.activeTexture(D.TEXTURE0),ct.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),ct.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ct.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const Je=ct.getParameter(D.UNPACK_ROW_LENGTH),re=ct.getParameter(D.UNPACK_IMAGE_HEIGHT),ki=ct.getParameter(D.UNPACK_SKIP_PIXELS),He=ct.getParameter(D.UNPACK_SKIP_ROWS),Wr=ct.getParameter(D.UNPACK_SKIP_IMAGES);ct.pixelStorei(D.UNPACK_ROW_LENGTH,pe.width),ct.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pe.height),ct.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),ct.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),ct.pixelStorei(D.UNPACK_SKIP_IMAGES,jt);const yi=A.isDataArrayTexture||A.isData3DTexture,Bi=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const ne=Pt.get(A),De=Pt.get(B),En=Pt.get(ne.__renderTarget),ve=Pt.get(De.__renderTarget);ct.bindFramebuffer(D.READ_FRAMEBUFFER,En.__webglFramebuffer),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ce=0;Ce<Et;Ce++)yi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,Y,jt+Ce),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,yt,ye+Ce)),D.blitFramebuffer(kt,Gt,kt+Rt,Gt+Mt,Lt,Jt,Lt+Rt,Jt+Mt,D.DEPTH_BUFFER_BIT,D.NEAREST);ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Pt.has(A)){const ne=Pt.get(A),De=Pt.get(B);ct.bindFramebuffer(D.READ_FRAMEBUFFER,F),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let En=0;En<Et;En++)yi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ne.__webglTexture,Y,jt+En):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ne.__webglTexture,Y),Bi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,yt,ye+En):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,yt),Y!==0?D.blitFramebuffer(kt,Gt,kt+Rt,Gt+Mt,Lt,Jt,Lt+Rt,Jt+Mt,D.COLOR_BUFFER_BIT,D.NEAREST):Bi?D.copyTexSubImage3D(Ct,yt,Lt,Jt,ye+En,kt,Gt,Rt,Mt):D.copyTexSubImage2D(Ct,yt,Lt,Jt,kt,Gt,Rt,Mt);ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Bi?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ct,yt,Lt,Jt,ye,Rt,Mt,Et,ue,Ge,pe.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,yt,Lt,Jt,ye,pe.width,pe.height,Et,ue,pe.data):D.texSubImage3D(Ct,yt,Lt,Jt,ye,Rt,Mt,Et,ue,Ge,pe):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,yt,Lt,Jt,Rt,Mt,ue,Ge,pe.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,yt,Lt,Jt,pe.width,pe.height,ue,pe.data):D.texSubImage2D(D.TEXTURE_2D,yt,Lt,Jt,Rt,Mt,ue,Ge,pe);ct.pixelStorei(D.UNPACK_ROW_LENGTH,Je),ct.pixelStorei(D.UNPACK_IMAGE_HEIGHT,re),ct.pixelStorei(D.UNPACK_SKIP_PIXELS,ki),ct.pixelStorei(D.UNPACK_SKIP_ROWS,He),ct.pixelStorei(D.UNPACK_SKIP_IMAGES,Wr),yt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&D.generateMipmap(Ct),ct.unbindTexture()},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&Dt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Dt.setTextureCube(A,0):A.isData3DTexture?Dt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Dt.setTexture2DArray(A,0):Dt.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){W=0,I=0,V=null,ct.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const of=document.baseURI,Na=new Map;function _i(n){let t=Na.get(n);if(!t){const e=window.__files?.[n];t=e?N_(e):I_(n),t.catch(()=>Na.delete(n)),Na.set(n,t)}return t}const L_=n=>{Na.delete(n)};async function I_(n){for(let t=1;;t++)try{const e=await fetch(new URL(n,of));if(!e.ok)throw new Error(`${n} ${e.status}`);return await e.blob()}catch(e){if(t===3)throw e;await new Promise(i=>setTimeout(i,500*t*t))}}async function lf(n){if(window.__files||navigator.connection?.saveData)return;const t=[...n],e=async()=>{for(let i;i=t.shift();)await _i(i).catch(()=>{})};await Promise.all([e(),e()])}function N_(n){const[t,e]=n.split(","),i=atob(e),s=new Uint8Array(i.length);for(let r=0;r<i.length;r++)s[r]=i.charCodeAt(r);return Promise.resolve(new Blob([s],{type:t.slice(5).split(";")[0]}))}const qo=new Map,Sn=n=>{let t=qo.get(n);return t||(t=_i(n).then(e=>URL.createObjectURL(e),()=>(qo.delete(n),new URL(n,of).href)),qo.set(n,t)),t},Yo=new Map,mr=n=>{let t=Yo.get(n);return t||(t=_i(n).then(e=>new Promise((i,s)=>{const r=new Image;r.onload=()=>i(r),r.onerror=s,r.src=URL.createObjectURL(e)})),t.catch(()=>Yo.delete(n)),Yo.set(n,t)),t},cf={scale:1};function D_(n){const t=Math.max(screen.width,screen.height)*(devicePixelRatio||1),e=navigator.deviceMemory??8;cf.scale=t<1500||e<=3||n.capabilities.maxTextureSize<4096?.6:t<2500||e<=4?.8:1}let U_=null;const F_=()=>U_??=(async()=>{const n=new ImageData(new Uint8ClampedArray(64).map((s,r)=>[200,120,60,0][r%4]),4,4),t=await createImageBitmap(n,{premultiplyAlpha:"none",resizeWidth:2,resizeHeight:2,resizeQuality:"high"}),e=document.createElement("canvas");e.width=e.height=2;const i=e.getContext("2d");return i.drawImage(t,0,0),t.width===2&&i.getImageData(0,0,1,1).data[3]===0})().catch(()=>!1);async function Ki(n,t={}){const e=await _i(n),i=t.full?1:cf.scale;let s=await createImageBitmap(e,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});if(i<1&&await F_()){const a=Math.round(s.width*i),o=Math.round(s.height*i);try{const l=await createImageBitmap(e,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none",resizeWidth:a,resizeHeight:o,resizeQuality:"high"});l.width===a&&(s.close(),s=l)}catch{}}const r=new ze(s);return r.flipY=!1,r.colorSpace=t.srgb===!1?"":Ae,r.wrapS=r.wrapT=t.repeat?Oa:qn,r.minFilter=es,r.magFilter=Ye,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}const Ko=.4,O_={tap:{rank:0},step:{rank:0,gap:.11,max:2},wing:{rank:0,gap:.5,max:1},stitch:{rank:0,gap:.12,max:3},thread:{rank:1,gap:.4,max:1},page:{rank:2,gap:.25,max:1},lamp:{gap:.1,max:3,rank:2},lampoff:{gap:.1,max:2},dark:{gap:.08,max:3},float:{gap:.15,max:2},pen:{gap:.15,max:1},thunder:{max:1,rank:3,dip:3.5},slide:{max:1,rank:3,dip:1.6},swell:{max:1,rank:3},close:{max:1,rank:3,dip:.8},open:{max:1,rank:3},print:{max:1,rank:3},knot:{max:1,rank:3,dip:.8},full:{max:1},no:{gap:.2,max:1},flock:{max:1},cat:{max:1,rank:3,dip:1},bell:{max:1}},k_=9,Zo=n=>Math.max(0,n)**1.5;class B_{on=!1;music=.8;place=.8;fx=.8;ctx;out;mus;dip;amb;sfx;want={piece:null,places:{}};slow=2;shelf=new Map;beds=new Map;tune;cue;cued=null;again;live=[];last=new Map;bag=new Map;onstate;constructor(){typeof addEventListener=="function"&&addEventListener("online",()=>this.settle())}rest;async enable(t){if(this.on=t,this.onstate?.(),t&&!this.ctx&&!this.open()){this.on=!1,this.onstate?.();return}const e=this.ctx;e&&(t&&await e.resume().catch(()=>{}),this.out.gain.cancelScheduledValues(e.currentTime),this.out.gain.setTargetAtTime(this.on?1:0,e.currentTime,.12),clearTimeout(this.rest),this.on?this.settle():this.rest=setTimeout(()=>{this.on||this.ctx?.suspend().catch(()=>{})},1100))}open(){try{const t=window.AudioContext??window.webkitAudioContext;if(!t)return!1;const e=this.ctx=new t({latencyHint:"interactive"}),i=(r,a)=>{const o=e.createGain();return o.gain.value=r,o.connect(a),o},s=e.createDynamicsCompressor();return s.threshold.value=-6,s.knee.value=4,s.ratio.value=12,s.attack.value=.003,s.release.value=.2,s.connect(e.destination),this.out=i(0,s),this.mus=i(0,this.out),this.dip=i(1,this.mus),this.amb=i(0,this.out),this.sfx=i(0,this.out),this.volume(this.music,this.place,this.fx,0),!0}catch{return this.ctx=void 0,!1}}volume(t,e,i,s=.05){if(this.music=t,this.place=e,this.fx=i,!!this.ctx)for(const[r,a]of[[this.mus,1.55*Zo(t)],[this.amb,1.45*Zo(e)],[this.sfx,1.55*Zo(i)]])s?r.gain.setTargetAtTime(a,this.ctx.currentTime,s):r.gain.value=a}need(t){const e=this.shelf.get(t)??{fails:0};return this.shelf.set(t,e),e.buf?Promise.resolve(e.buf):e.busy?e.busy:e.busy=_i(t).then(i=>i.arrayBuffer()).then(i=>this.ctx.decodeAudioData(i)).then(i=>(e.buf=i,e.fails=0,this.spare(),i),()=>{e.fails++,L_(t),this.later(Math.min(60,4*2**e.fails))}).finally(()=>{e.busy=void 0})}spare(){for(const[t,e]of this.shelf){const[,i,s]=t.match(/([mp])-(\w+)\.mp3$/)??[];!i||!e.buf||(i==="m"?this.want.piece!==s&&this.tune?.piece!==s:!this.want.places[s]&&!this.beds.has(s))&&this.shelf.delete(t)}}later(t){clearTimeout(this.again),this.again=setTimeout(()=>this.settle(),t*1e3)}settle(t=this.slow){if(!(!this.on||!this.ctx)){this.need("audio/fx.mp3");for(const e of Object.keys(this.want.places))this.want.places[e]&&this.bed(e,t);for(const[e,i]of this.beds)this.want.places[e]||this.leave(e,i,t);this.score(t),this.spare()}}async bed(t,e){const i=this.ctx;let s=this.beds.get(t);if(!s){const r=i.createGain();r.gain.value=0,r.connect(this.amb),this.beds.set(t,s={gain:r})}if(clearTimeout(s.away),s.away=void 0,!s.node){const r=await this.need(`audio/p-${t}.mp3`);if(!r||s.node||this.beds.get(t)!==s||!this.want.places[t])return;const a=s.node=i.createBufferSource(),o=po.places[t];a.buffer=r,a.loop=!0,a.loopStart=Ko,a.loopEnd=Ko+o,a.connect(s.gain),a.start(0,Ko+Math.random()*o*.8)}s.gain.gain.cancelScheduledValues(i.currentTime),s.gain.gain.setTargetAtTime(this.want.places[t]??0,i.currentTime,e/3)}leave(t,e,i){if(e.away)return;const s=this.ctx.currentTime;e.gain.gain.cancelScheduledValues(s),e.gain.gain.setTargetAtTime(0,s,i/3),e.away=setTimeout(()=>{try{e.node?.stop()}catch{}e.gain.disconnect(),this.beds.delete(t),this.shelf.delete(`audio/p-${t}.mp3`)},i*2e3+500)}score(t){const e=this.want.piece,i=this.ctx.currentTime,s=this.tune;if(s&&s.piece!==e){const r=Math.max(1.4,t);s.gain.gain.cancelScheduledValues(i),s.gain.gain.setTargetAtTime(0,i,r/4),s.node.onended=null;try{s.node.stop(i+r*1.6)}catch{}this.tune=void 0,this.shelf.delete(`audio/m-${s.piece}.mp3`)}if(this.tune){this.tune.gain.gain.cancelScheduledValues(i),this.tune.gain.gain.setTargetAtTime(this.want.level??.7,i,t/3);return}this.cued!==e&&(clearTimeout(this.cue),this.cue=void 0,this.cued=null),e&&!this.cue&&this.strike(e,s?1.8:.9)}strike(t,e){this.need(`audio/m-${t}.mp3`),this.cued=t;const i=this.cue=setTimeout(()=>{this.need(`audio/m-${t}.mp3`).then(s=>{if(this.cue!==i||(this.cue=void 0,!s||this.tune||!this.on||this.want.piece!==t))return;const r=this.ctx,a=r.createBufferSource(),o=r.createGain();a.buffer=s,o.gain.value=this.want.level??.7,a.connect(o).connect(this.dip),a.start(),this.tune={piece:t,gain:o,node:a},a.onended=()=>{this.tune=void 0,o.disconnect(),this.want.piece===t&&this.on&&this.strike(t,20+Math.random()*14)}})},e*1e3)}files(t){return t?[...t.piece?[`audio/m-${t.piece}.mp3`]:[],...Object.keys(t.places).map(e=>`audio/p-${e}.mp3`)]:[]}mix(t,e=2){this.want=t,this.slow=e,this.settle(e)}pick(t){const e=po.fx[t];let i=this.bag.get(t);if(!i?.length){const r=this.bag.get(t)?this.last.get(`${t}#`):void 0;i=e.map((a,o)=>o).sort(()=>Math.random()-.5),i.length>1&&i.at(-1)===r&&i.reverse(),this.bag.set(t,i)}const s=i.pop();return this.last.set(`${t}#`,s),e[s]}play(t,e=1,i=1){const s=this.ctx,r=this.shelf.get("audio/fx.mp3")?.buf;if(!this.on||!s||s.state!=="running")return;if(!r){this.need("audio/fx.mp3");return}const a=s.currentTime,o=O_[t]??{},l=o.rank??1;if(a-(this.last.get(t)??-9)<(o.gap??.06))return;this.live=this.live.filter(m=>m.until>a);const c=this.live.filter(m=>m.name===t);if(c.length>=(o.max??2)&&c[0].stop(.06),this.live.length>=k_){const m=this.live.reduce((g,M)=>M.rank<g.rank||M.rank===g.rank&&M.since<g.since?M:g);if(m.rank>l)return;m.stop(.06)}this.last.set(t,a);const[u,h]=this.pick(t),d=s.createBufferSource(),f=s.createGain(),v=i*(.975+Math.random()*.05);d.buffer=r,d.playbackRate.value=v,f.gain.value=e*(.9+Math.random()*.2),d.connect(f).connect(this.sfx),d.start(0,u,h);const x={name:t,rank:l,since:a,until:a+h/v,stop:(m=.1)=>{x.until=0;const g=s.currentTime;f.gain.cancelScheduledValues(g),f.gain.setTargetAtTime(0,g,m/3);try{d.stop(g+m*1.5)}catch{}}};this.live.push(x),o.dip&&(this.dip.gain.cancelScheduledValues(a),this.dip.gain.setTargetAtTime(.35,a,.12),this.dip.gain.setTargetAtTime(1,a+o.dip,.9))}hold(t){const e=this.ctx,i=this.shelf.get("audio/fx.mp3")?.buf;if(!this.on||!e||!i)return{level(){},stop(){}};const[s,r]=po.fx[t][0],a=e.createBufferSource(),o=e.createGain();a.buffer=i,a.loop=!0,a.loopStart=s,a.loopEnd=s+r,o.gain.value=0,a.connect(o).connect(this.sfx),a.start(0,s+Math.random()*r);let l=!1;return{level:c=>{l||o.gain.setTargetAtTime(c,e.currentTime,c?.04:.09)},stop:(c=.25)=>{if(l)return;l=!0;const u=e.currentTime;o.gain.cancelScheduledValues(u),o.gain.setTargetAtTime(0,u,c/3),a.stop(u+c*1.6)}}}ready(t){return this.ctx?Promise.race([this.need("audio/fx.mp3").then(()=>{}),new Promise(e=>setTimeout(e,t*1e3))]):Promise.resolve()}hush(){this.ctx&&this.on&&(document.hidden?this.ctx.suspend():this.ctx.resume().then(()=>this.settle())).catch(()=>{})}wake(){this.ctx&&this.on&&this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume().catch(()=>{})}report(){return{state:this.ctx?.state??"none",tune:this.tune?.piece??null,beds:[...this.beds].filter(([,t])=>t.node&&!t.away).map(([t])=>t).sort(),sprite:!!this.shelf.get("audio/fx.mp3")?.buf,takes:this.live.filter(t=>t.until>(this.ctx?.currentTime??0)).length,buffers:[...this.shelf].filter(([,t])=>t.buf).map(([t])=>t).sort()}}}const qa=[{piece:null,places:{room:1}},{piece:"day",level:.72,places:{river:.5,hill:.45}},{piece:"day",level:.6,places:{river:.55,hill:.5}},{piece:"day",level:.64,places:{room:1}},{piece:null,places:{rain:1,river:.35}},{piece:"night",level:.62,places:{dusk:1,river:.45}},{piece:"night",level:.56,places:{night:1}},{piece:null,places:{rain:.95,night:.35}},{piece:"morning",level:.6,places:{dawn:1}},{piece:"morning",level:.62,places:{dawn:.8,river:.35}}],Ii={karst1:{h:3.5,sway:0,shade:.8},karst2:{h:2.3,sway:0,shade:.9},range:{h:1.25,sway:0},terrace:{h:1.15,sway:0,foot:.2},banana:{h:1.45,sway:1},bamboo:{h:1.8,sway:1.1},almond:{h:1.75,sway:.6},areca:{h:2.3,sway:1},bush:{h:.72,sway:.5},pine:{h:1.7,sway:.5},flame:{h:2.7,sway:.5,foot:.02},lotus:{h:.5,sway:.15,foot:.3},reeds:{h:1.25,sway:1.7},rocks:{h:.5,sway:0,foot:.12},pavilion:{h:1.75,sway:0,foot:.05,glow:[[.5,.5,1]]},kite:{h:1,sway:0},balloon:{h:1.8,sway:.3,glow:[[.5,.3,.9]]},tent:{h:.85,sway:0,foot:.08,glow:[[.72,.25,.7],[.45,.4,.8]]},telescope:{h:.95,sway:0},bridge:{h:.82,sway:0},stilt:{h:1.6,sway:0,glow:[[.46,.48,.9]]},waterfall:{h:1.45,sway:0,foot:.06},shop1:{h:2.15,sway:0,glow:[[.5,.68,.7],[.5,.22,.7]]},shop2:{h:2.5,sway:0,glow:[[.5,.55,.6],[.45,.2,.6],[.5,.82,.4]]},shop3:{h:2.05,sway:0,glow:[[.35,.7,.6],[.62,.28,.6]]},atelier:{h:1.75,sway:0,foot:.03,glow:[[.5,.3,1.3],[.5,.78,.9]]},cafe:{h:1.5,sway:0,foot:.04,glow:[[.42,.5,1]]},gallery:{h:1,sway:0,glow:[[.5,.55,1]]},projector:{h:.95,sway:0,glow:[[.25,.85,.6]]},workbench:{h:.72,sway:0},scooter:{h:.74,sway:0},signpost:{h:.85,sway:0},streetlamp:{h:1.5,sway:0,glow:[[.5,.87,1.5]]},oldhouse:{h:1.5,sway:0,foot:.03,glow:[[.27,.42,.8],[.72,.42,.8],[.5,.3,.8]]},gate:{h:1.4,sway:0},dessertcart:{h:1.3,sway:0,glow:[[.5,.45,.7]]},guitar:{h:.72,sway:0},cat:{h:.46,sway:.2},banyan:{h:2.7,sway:.5,foot:.03,glow:[[.3,.5,.8]]},school:{h:1.5,sway:0},station:{h:1.4,sway:0,glow:[[.5,.4,1]]},stonebridge:{h:1.05,sway:0},shelter0:{h:1.35,sway:0,glow:[[.5,.45,1]]},pier:{h:.8,sway:0,foot:.15},ferry:{h:1,sway:0,foot:.08,glow:[[.45,.45,.8]]},d_travel:{h:1.5,sway:0,foot:.06,glow:[[.75,.45,.9]]},d_career:{h:2.4,sway:0,foot:.02,glow:[[.45,.5,.9],[.45,.25,.8],[.5,.72,.7]]},d_project:{h:1.6,sway:0,foot:.03,glow:[[.5,.5,1.1]]},d_self:{h:1.15,sway:0,foot:.14,glow:[[.75,.55,.6]]},d_people:{h:1.7,sway:0,foot:.05,glow:[[.25,.78,.8],[.5,.74,.9],[.75,.78,.8]]},p_grandma:{h:.88,sway:.15},p_friend:{h:.92,sway:.15},p_sister:{h:.9,sway:.15},p_guests:{h:.92,sway:.15},resthouse:{h:1.6,sway:0,foot:.05},lotuslamp:{h:.42,sway:.1,foot:.22,glow:[[.5,.5,1.1]]},lanternred:{h:.55,sway:.4,glow:[[.5,.55,1]]},radio:{h:.4,sway:0},parcel:{h:.36,sway:0},photoframe:{h:1.5,sway:0},awning:{h:1.15,sway:.4},wallscreen:{h:1,sway:0,glow:[[.5,.5,1.5]]},dock2:{h:.7,sway:0}},Ur=26,Ns=22,z_=(()=>{const t=new Uint8Array(65536);let e=7;const i=()=>(e=e*16807%2147483647)/2147483647,s=h=>{const d=128/h,f=Array.from({length:h*h},i);return(v,x)=>{const m=v/d,g=x/d,M=Math.floor(m),w=Math.floor(g),S=m-M,b=g-w,y=S*S*(3-2*S),p=b*b*(3-2*b),_=(R,E)=>f[R%h+E%h*h];return(_(M,w)*(1-y)+_(M+1,w)*y)*(1-p)+(_(M,w+1)*(1-y)+_(M+1,w+1)*y)*p}},r=s(4),a=s(9),o=s(8),l=s(21),c=s(64);for(let h=0;h<128;h++)for(let d=0;d<128;d++){const f=(h*128+d)*4;t[f]=255*(r(d,h)*.65+a(d,h)*.35),t[f+1]=255*(o(d,h)*.6+l(d,h)*.4),t[f+2]=255*(c(d,h)*.6+i()*.4),t[f+3]=255}const u=new Rc(t,128,128,Un);return u.wrapS=u.wrapT=Rr,u.minFilter=u.magFilter=Ye,u.needsUpdate=!0,u})(),hf=new On(768,512,{depthBuffer:!1}),Fr={uInk:{value:Array.from({length:Ur},()=>new de)},uInkN:{value:0}},Xn={uInkMap:{value:hf.texture},uLamp:{value:Array.from({length:Ns},()=>new de)},uLampK:{value:new Array(Ns).fill(0)},uLampN:{value:0},uTime:{value:0},uWind:{value:.5},uNoise:{value:z_},uBlank:{value:new zt(16775662)},uWarm:{value:new zt(16753994)},uFlood:{value:0}},G_=`
uniform sampler2D uInkMap; uniform vec4 uLamp[${Ns}]; uniform float uLampK[${Ns}]; uniform int uLampN;
uniform float uTime; uniform sampler2D uNoise; uniform vec3 uBlank; uniform vec3 uWarm;
float inkAt(vec2 p){ return texture2D(uInkMap,vec2(.5+p.x/24.,.5-p.y/16.)).r; }
vec3 lampAt(vec3 p){
  float g=0.;
  for(int i=0;i<${Ns};i++){ if(i>=uLampN) break; float q=clamp(1.-distance(p,uLamp[i].xyz)/uLamp[i].w,0.,1.); g+=uLampK[i]*q*q; }
  return uWarm*min(g,1.5);
}
vec3 blankOf(vec3 c,vec2 p){ float l=dot(c,vec3(.3,.59,.11)); return uBlank*(.60+.54*sqrt(l))*(.97+.06*texture2D(uNoise,p*.9).b); }
/* Watercolour: a crisp feathered edge, a darker rim where the pigment gathers, a pale wet halo outside. */
vec3 soak(vec3 c,float k,vec2 p){
  float f=k+(texture2D(uNoise,p*1.7).b-.5)*.10+(texture2D(uNoise,p*.8+.3).g-.5)*.16, in1=smoothstep(.44,.52,f), rim=in1*(1.-smoothstep(.52,.80,f)), wet=smoothstep(.18,.44,f)*(1.-in1);
  vec3 b=blankOf(c,p); return mix(mix(b,b*mix(vec3(1.),c*1.25+.12,.42),wet),c*(1.-.20*rim),in1);
}
`,uf=new ie(new Pe(2,2),new gi({depthTest:!1,depthWrite:!1,uniforms:{...Fr,uNoise:Xn.uNoise,uFlood:Xn.uFlood},vertexShader:"varying vec2 vP; void main(){ vP=vec2(uv.x-.5,.5-uv.y)*vec2(24.,16.); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vP; uniform vec4 uInk[${Ur}]; uniform int uInkN; uniform sampler2D uNoise; uniform float uFlood;
void main(){
  float n=(texture2D(uNoise,vP*.09).r-.5)*1.9+(texture2D(uNoise,vP*.34).g-.5)*.8, m=uFlood;
  for(int i=0;i<${Ur};i++){ if(i>=uInkN) break; vec4 s=uInk[i]; float d=distance(vP,s.xy)+n*min(1.,s.z*.55); m=max(m,s.w*smoothstep(s.z,s.z-.7,d)); }
  gl_FragColor=vec4(m,0.,0.,1.);
}`})),H_=new Dc,Jo=new Float32Array(Ur*4+2);uf.frustumCulled=!1;let yu;function V_(n,t){const e=Jo.slice(),i=Fr.uInkN.value;e.fill(0),e[0]=Xn.uFlood.value,e[1]=i;for(let s=0;s<i;s++)Fr.uInk.value[s].toArray(e,2+s*4);t===yu&&e.every((s,r)=>Math.abs(s-Jo[r])<5e-4)||(yu=t,Jo.set(e),n.setRenderTarget(hf),n.render(uf,H_),n.setRenderTarget(null))}function Ui(n,t,e){return n.onBeforeCompile=i=>{Object.assign(i.uniforms,Xn,e.uniforms),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt; uniform float uTime; uniform float uWind;
${e.vertexHead??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${e.vertex??""}`).replace("#include <project_vertex>",`${e.project??""}
#include <project_vertex>
vec4 atW=vec4(transformed,1.);
#ifdef USE_INSTANCING
atW=instanceMatrix*atW;
#endif
vAt=(modelMatrix*atW).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt;
${G_}
${e.vertexHead?.match(/varying[^;]+;/g)?.join(`
`)??""}
${e.fragHead??""}`).replace("#include <map_fragment>",`#include <map_fragment>
${e.colour}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*lampAt(vAt);
${e.glow??""}`)},n.customProgramCacheKey=()=>t,n}const W_=(n,t)=>Ui(new vi({map:n}),"land",{uniforms:{uGrain:{value:t}},fragHead:"uniform sampler2D uGrain;",colour:"float gr=texture2D(uGrain,vAt.xz*.62).g*.6+texture2D(uGrain,vAt.zx*.23+.4).g*.4; diffuseColor.rgb=soak(diffuseColor.rgb,inkAt(vAt.xz),vAt.xz)*(.42+.66*gr);"}),$n=(n,t="plain")=>Ui(new vi(n),t,{colour:""});function X_(n,t){const e=new vi({map:n,alphaTest:.42,side:qe});e.alphaToCoverage=!0;const i=Ui(e,"cut",{uniforms:t,vertexHead:"uniform vec4 uFoot; uniform float uSway; varying vec2 vCut;",vertex:"vCut=uv; float sw=uv.y*uv.y*uSway*uWind; transformed.x+=sin(uTime*1.7+uFoot.x*1.3+uFoot.z*.7+uv.y*1.4)*sw*.05+sin(uTime*3.9+uFoot.x*3.)*sw*.014;",colour:`if(vCut.y<uClip.x||vCut.y>uClip.y) discard; vec2 wob=(texture2D(uNoise,vCut*.42+uFoot.xz*.21).rg-.5)*vec2(2.1,1.3)*smoothstep(0.,.35,vCut.y);
      float own=inkAt(uFoot.xz+vec2((vCut.x-.5)*uFoot.w*.7,0.)+wob); own=max(uSoak,own); own=clamp(own*1.75-vCut.y*.75*(1.-own)-(texture2D(uNoise,vCut*.7+uFoot.xz*.13).r-.5)*.5*(1.-own),0.,1.);
      diffuseColor.rgb=mix(soak(diffuseColor.rgb,own,vCut*3.+uFoot.xz),blankOf(diffuseColor.rgb,vCut*3.),uHush);`,fragHead:"uniform vec4 uFoot; uniform float uSoak; uniform float uHush; uniform vec4 uClip;"}),s=i.onBeforeCompile;return i.onBeforeCompile=(r,a)=>{s(r,a),r.fragmentShader=r.fragmentShader.replace("#include <alphatest_fragment>","diffuseColor.a=smoothstep(alphaTest,alphaTest+max(fwidth(diffuseColor.a),.001),diffuseColor.a); if(diffuseColor.a<=0.) discard;")},i}function Da(n,t){return n==null||t==null?NaN:n<t?-1:n>t?1:n>=t?0:NaN}function $_(n,t){return n==null||t==null?NaN:t<n?-1:t>n?1:t>=n?0:NaN}function df(n){let t,e,i;n.length!==2?(t=Da,e=(o,l)=>Da(n(o),l),i=(o,l)=>n(o)-l):(t=n===Da||n===$_?n:q_,e=n,i=n);function s(o,l,c=0,u=o.length){if(c<u){if(t(l,l)!==0)return u;do{const h=c+u>>>1;e(o[h],l)<0?c=h+1:u=h}while(c<u)}return c}function r(o,l,c=0,u=o.length){if(c<u){if(t(l,l)!==0)return u;do{const h=c+u>>>1;e(o[h],l)<=0?c=h+1:u=h}while(c<u)}return c}function a(o,l,c=0,u=o.length){const h=s(o,l,c,u-1);return h>c&&i(o[h-1],l)>-i(o[h],l)?h-1:h}return{left:s,center:a,right:r}}function q_(){return 0}function Y_(n){return n===null?NaN:+n}df(Da);df(Y_).center;function K_(n,t){let e=0;for(let i of n)i!=null&&(i=+i)>=i&&++e;return e}function Z_(n,t){let e,i;if(t===void 0)for(const s of n)s!=null&&(e===void 0?s>=s&&(e=i=s):(e>s&&(e=s),i<s&&(i=s)));else{let s=-1;for(let r of n)(r=t(r,++s,n))!=null&&(e===void 0?r>=r&&(e=i=r):(e>r&&(e=r),i<r&&(i=r)))}return[e,i]}const J_=Math.sqrt(50),Q_=Math.sqrt(10),j_=Math.sqrt(2);function Ya(n,t,e){const i=(t-n)/Math.max(0,e),s=Math.floor(Math.log10(i)),r=i/Math.pow(10,s),a=r>=J_?10:r>=Q_?5:r>=j_?2:1;let o,l,c;return s<0?(c=Math.pow(10,-s)/a,o=Math.round(n*c),l=Math.round(t*c),o/c<n&&++o,l/c>t&&--l,c=-c):(c=Math.pow(10,s)*a,o=Math.round(n/c),l=Math.round(t/c),o*c<n&&++o,l*c>t&&--l),l<o&&.5<=e&&e<2?Ya(n,t,e*2):[o,l,c]}function ty(n,t,e){if(t=+t,n=+n,e=+e,!(e>0))return[];if(n===t)return[n];const i=t<n,[s,r,a]=i?Ya(t,n,e):Ya(n,t,e);if(!(r>=s))return[];const o=r-s+1,l=new Array(o);if(i)if(a<0)for(let c=0;c<o;++c)l[c]=(r-c)/-a;else for(let c=0;c<o;++c)l[c]=(r-c)*a;else if(a<0)for(let c=0;c<o;++c)l[c]=(s+c)/-a;else for(let c=0;c<o;++c)l[c]=(s+c)*a;return l}function ey(n,t,e){return t=+t,n=+n,e=+e,Ya(n,t,e)[2]}function ny(n,t,e){let i;for(;;){const s=ey(n,t,e);if(s===i||s===0||!isFinite(s))return[n,t];if(s>0){const r=Math.ceil(n/s),a=Math.floor(t/s);n=(r-(r*s>n))*s,t=(a+(a*s<t))*s}else if(s<0){const r=-s,a=Math.ceil(n*r),o=Math.floor(t*r);n=(a-(a/r>n))/r,t=(o+(o/r<t))/r}i=s}}function iy(n){return Math.max(1,Math.ceil(Math.log(K_(n))/Math.LN2)+1)}var sy=Array.prototype,ry=sy.slice;function ay(n,t){return n-t}function oy(n){for(var t=0,e=n.length,i=n[e-1][1]*n[0][0]-n[e-1][0]*n[0][1];++t<e;)i+=n[t-1][1]*n[t][0]-n[t-1][0]*n[t][1];return i}var Mu=n=>()=>n;function ly(n,t){for(var e=-1,i=t.length,s;++e<i;)if(s=cy(n,t[e]))return s;return 0}function cy(n,t){for(var e=t[0],i=t[1],s=-1,r=0,a=n.length,o=a-1;r<a;o=r++){var l=n[r],c=l[0],u=l[1],h=n[o],d=h[0],f=h[1];if(hy(l,h,t))return 0;u>i!=f>i&&e<(d-c)*(i-u)/(f-u)+c&&(s=-s)}return s}function hy(n,t,e){var i;return uy(n,t,e)&&dy(n[i=+(n[0]===t[0])],e[i],t[i])}function uy(n,t,e){return(t[0]-n[0])*(e[1]-n[1])===(e[0]-n[0])*(t[1]-n[1])}function dy(n,t,e){return n<=t&&t<=e||e<=t&&t<=n}function fy(){}var si=[[],[[[1,1.5],[.5,1]]],[[[1.5,1],[1,1.5]]],[[[1.5,1],[.5,1]]],[[[1,.5],[1.5,1]]],[[[1,1.5],[.5,1]],[[1,.5],[1.5,1]]],[[[1,.5],[1,1.5]]],[[[1,.5],[.5,1]]],[[[.5,1],[1,.5]]],[[[1,1.5],[1,.5]]],[[[.5,1],[1,.5]],[[1.5,1],[1,1.5]]],[[[1.5,1],[1,.5]]],[[[.5,1],[1.5,1]]],[[[1,1.5],[1.5,1]]],[[[.5,1],[1,1.5]]],[]];function ff(){var n=1,t=1,e=iy,i=l;function s(c){var u=e(c);if(Array.isArray(u))u=u.slice().sort(ay);else{const h=Z_(c,py);for(u=ty(...ny(h[0],h[1],u),u);u[u.length-1]>=h[1];)u.pop();for(;u[1]<h[0];)u.shift()}return u.map(h=>r(c,h))}function r(c,u){const h=u==null?NaN:+u;if(isNaN(h))throw new Error(`invalid value: ${u}`);var d=[],f=[];return a(c,h,function(v){i(v,c,h),oy(v)>0?d.push([v]):f.push(v)}),f.forEach(function(v){for(var x=0,m=d.length,g;x<m;++x)if(ly((g=d[x])[0],v)!==-1){g.push(v);return}}),{type:"MultiPolygon",value:u,coordinates:d}}function a(c,u,h){var d=new Array,f=new Array,v,x,m,g,M,w;for(v=x=-1,g=$i(c[0],u),si[g<<1].forEach(S);++v<n-1;)m=g,g=$i(c[v+1],u),si[m|g<<1].forEach(S);for(si[g<<0].forEach(S);++x<t-1;){for(v=-1,g=$i(c[x*n+n],u),M=$i(c[x*n],u),si[g<<1|M<<2].forEach(S);++v<n-1;)m=g,g=$i(c[x*n+n+v+1],u),w=M,M=$i(c[x*n+v+1],u),si[m|g<<1|M<<2|w<<3].forEach(S);si[g|M<<3].forEach(S)}for(v=-1,M=c[x*n]>=u,si[M<<2].forEach(S);++v<n-1;)w=M,M=$i(c[x*n+v+1],u),si[M<<2|w<<3].forEach(S);si[M<<3].forEach(S);function S(b){var y=[b[0][0]+v,b[0][1]+x],p=[b[1][0]+v,b[1][1]+x],_=o(y),R=o(p),E,P;(E=f[_])?(P=d[R])?(delete f[E.end],delete d[P.start],E===P?(E.ring.push(p),h(E.ring)):d[E.start]=f[P.end]={start:E.start,end:P.end,ring:E.ring.concat(P.ring)}):(delete f[E.end],E.ring.push(p),f[E.end=R]=E):(E=d[R])?(P=f[_])?(delete d[E.start],delete f[P.end],E===P?(E.ring.push(p),h(E.ring)):d[P.start]=f[E.end]={start:P.start,end:E.end,ring:P.ring.concat(E.ring)}):(delete d[E.start],E.ring.unshift(y),d[E.start=_]=E):d[_]=f[R]={start:_,end:R,ring:[y,p]}}}function o(c){return c[0]*2+c[1]*(n+1)*4}function l(c,u,h){c.forEach(function(d){var f=d[0],v=d[1],x=f|0,m=v|0,g=Qo(u[m*n+x]);f>0&&f<n&&x===f&&(d[0]=Su(f,Qo(u[m*n+x-1]),g,h)),v>0&&v<t&&m===v&&(d[1]=Su(v,Qo(u[(m-1)*n+x]),g,h))})}return s.contour=r,s.size=function(c){if(!arguments.length)return[n,t];var u=Math.floor(c[0]),h=Math.floor(c[1]);if(!(u>=0&&h>=0))throw new Error("invalid size");return n=u,t=h,s},s.thresholds=function(c){return arguments.length?(e=typeof c=="function"?c:Array.isArray(c)?Mu(ry.call(c)):Mu(c),s):e},s.smooth=function(c){return arguments.length?(i=c?l:fy,s):i===l},s}function py(n){return isFinite(n)?n:NaN}function $i(n,t){return n==null?!1:+n>=t}function Qo(n){return n==null||isNaN(n=+n)?-1/0:n}function Su(n,t,e,i){const s=i-t,r=e-t,a=isFinite(s)||isFinite(r)?s/r:Math.sign(s)/Math.sign(r);return isNaN(a)?n:n+a-.5}const gr=.12,tc=.05,hn=11,Nn=7,ai=352,As=224,Ka=16;class Oc{constructor(t,e,i){this.height=t,this.outline=e,this.river=i}height;outline;river;static async load(){const t=await createImageBitmap(await _i("art/relief.png"),{colorSpaceConversion:"none"}),e=document.createElement("canvas");e.width=ai,e.height=As;const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0);const s=i.getImageData(0,0,ai,As).data,r=ai*As,a=new Float64Array(r),o=new Float64Array(r),l=new Float64Array(r);for(let c=0;c<r;c++)a[c]=(s[c*4]-20)/100,o[c]=(s[c*4+1]-128)/60,l[c]=(s[c*4+2]-128)/60;return new Oc(a,o,l)}at(t,e,i){const s=Math.max(0,Math.min(ai-1.001,(e+hn)*Ka-.5)),r=Math.max(0,Math.min(As-1.001,(i+Nn)*Ka-.5)),a=Math.floor(s),o=Math.floor(r),l=s-a,c=r-o,u=o*ai+a;return(t[u]*(1-l)+t[u+1]*l)*(1-c)+(t[u+ai]*(1-l)+t[u+ai+1]*l)*c}water(t,e){return this.at(this.river,t,e)}top(t,e){const i=this.at(this.height,t,e),s=Math.floor((i-.06)/gr);return s<0?.02:tc+s*gr}}const my=n=>{for(let t=0;t<2;t++)n=n.map((e,i)=>{const s=n[(i+n.length-1)%n.length],r=n[(i+1)%n.length];return new Ot((s.x+2*e.x+r.x)/4,(s.y+2*e.y+r.y)/4)});return n},bu=(n,t)=>{const e=n.length,i=n[(t+e-2)%e],s=n[(t+2)%e],r=Math.hypot(s.x-i.x,s.y-i.y)||1;return[(s.y-i.y)/r,-(s.x-i.x)/r]};function wu(n,t,e){const i=ff().size([ai,As]).thresholds([t])(n)[0],s=[],r=[],a=[],o=[],l=[],c=(h,d,f,v,x,m)=>(s.push(h,d,f),r.push(v,x,m),a.push((h+hn)/(2*hn),1-(f+Nn)/(2*Nn)),s.length/3-1);for(const h of i.coordinates){const d=h.map(m=>my(m.slice(0,-1).map(([g,M])=>new Ot(g/Ka-hn,M/Ka-Nn))));if(Math.abs(Yi.area(d[0]))<.035)continue;Yi.area(d[0])<0&&d[0].reverse();const f=d.slice(1).filter(m=>Math.abs(Yi.area(m))>.02).map(m=>Yi.area(m)>0?m.reverse():m),v=[d[0],...f],x=s.length/3;for(const m of v)for(const g of m)c(g.x,e,g.y,0,1,0);for(const m of Yi.triangulateShape(d[0],f))o.push(x+m[0],x+m[2],x+m[1]);if(e>0)for(const m of v)for(let g=0;g<m.length;g++){const M=m[g],w=m[(g+1)%m.length],[S,b]=bu(m,g),[y,p]=bu(m,(g+1)%m.length),_=c(M.x,e,M.y,S,.12,b),R=c(w.x,e,w.y,y,.12,p),E=c(M.x,0,M.y,S,.12,b),P=c(w.x,0,w.y,y,.12,p);l.push(_,R,E,R,P,E)}}const u=new Ze;return u.setAttribute("position",new Ke(new Float32Array(s),3)),u.setAttribute("normal",new Ke(new Float32Array(r),3)),u.setAttribute("uv",new Ke(new Float32Array(a),2)),u.setIndex([...o,...l]),u.addGroup(0,o.length,0),u.addGroup(o.length,l.length,1),u}function gy(n){const t=document.createElement("canvas");t.width=1408,t.height=896;const e=t.getContext("2d");e.drawImage(n,0,0,n.width,n.height*896/1408,0,0,1408,896),e.fillStyle="rgba(250,243,229,.62)",e.fillRect(0,0,1408,896);const i=e.createLinearGradient(604,0,804,0);return i.addColorStop(0,"rgba(90,60,30,0)"),i.addColorStop(.42,"rgba(90,60,30,.10)"),i.addColorStop(.5,"rgba(60,35,18,.42)"),i.addColorStop(.58,"rgba(90,60,30,.10)"),i.addColorStop(1,"rgba(90,60,30,0)"),e.fillStyle=i,e.fillRect(604,0,200,896),{c:t,g:e}}class vy{constructor(t){this.relief=t}relief;root=new Be;world=new Be;left=new Be;right=new Be;sheets=[];coverMap;lift=1;grain;async build(){const[t,e,i]=await Promise.all([Ki("art/paper.webp",{repeat:!0}),Ki("art/desk.webp",{repeat:!0}),Ki("art/linen.webp",{repeat:!0})]);this.grain=t,e.repeat.set(3.6,3.6);const s=new ie(new Pe(130,130),$n({map:e,color:16777215},"desk"));s.rotation.x=-Math.PI/2,s.position.set(0,-.78,0),s.receiveShadow=!0,this.root.add(s);const{c:r,g:a}=gy(t.image);this.pencil(a);const o=new ui(r);o.colorSpace=Ae,o.anisotropy=4;const l=document.createElement("canvas");l.width=4,l.height=64;const c=l.getContext("2d");for(let S=0;S<64;S++)c.fillStyle=S%3?"#efe2c6":"#c9b48e",c.fillRect(0,S,4,1);const u=new ui(l);u.colorSpace=Ae;const h=$n({map:i,color:14247754},"linen"),d=$n({map:u},"edges"),f=$n({map:o},"page");i.repeat.set(3,3);for(const S of[-1,1]){const b=S<0?this.left:this.right,y=new ie(new di(hn,.5,Nn*2),[d,d,d,d,d,d]);y.position.set(S*hn/2,-.252,0),y.castShadow=y.receiveShadow=!0;const p=new Pe(hn,Nn*2);p.rotateX(-Math.PI/2);const _=p.attributes.uv;for(let P=0;P<_.count;P++)_.setX(P,_.getX(P)/2+(S>0?.5:0));const R=new ie(p,f);R.position.set(S*hn/2,0,0),R.receiveShadow=!0;const E=new ie(new di(hn+.3,.13,Nn*2+.6),h);E.position.set(S*(hn+.3)/2,-.568,0),E.castShadow=E.receiveShadow=!0,b.add(y,R,E),this.root.add(b)}const v=document.createElement("canvas");v.width=1130,v.height=1460,this.coverMap=new ui(v),this.coverMap.colorSpace=Ae,this.coverMap.anisotropy=8;const x=new Pe(hn+.3,Nn*2+.6);x.rotateX(Math.PI/2);const m=x.attributes.uv,g=x.attributes.position;for(let S=0;S<m.count;S++)m.setXY(S,.5-g.getX(S)/(hn+.3),.5-g.getZ(S)/(Nn*2+.6));const M=new ie(x,$n({map:this.coverMap},"front"));M.position.set(-11.3/2,-.6345,0),M.receiveShadow=!0,this.left.add(M);const w=new ie(new di(1.15,.12,Nn*2+.6),h);w.position.set(0,-.63,0),w.receiveShadow=!0,this.root.add(w),this.root.add(this.world)}async land(){const[t,e]=await Promise.all([Ki("art/ground.webp"),Ki("art/water.webp",{repeat:!0})]),i=()=>new Promise(l=>setTimeout(l)),s=W_(t,this.grain),r=Ui(new vi({map:t}),"edge",{colour:"diffuseColor.rgb=mix(vec3(.90,.84,.74),mix(vec3(.98,.88,.68),diffuseColor.rgb,.72)*1.02,smoothstep(.42,.56,inkAt(vAt.xz)));"});e.repeat.set(1,1);const a=Ui(new vi({map:t}),"water",{uniforms:{uWaves:{value:e}},colour:`vec2 q=vAt.xz; float w1=texture2D(uWaves,vec2(q.x*.16+sin(q.y*.8+uTime*.35)*.012,q.y*.23-uTime*.012)).g, w2=texture2D(uWaves,vec2(q.x*.22-.3,q.y*.31-uTime*.02)).g;
        vec3 deep=diffuseColor.rgb*(.86+.5*(w1*w2-.12)); float glint=smoothstep(.70,.86,w1*.6+w2*.5+.05*sin(uTime*.6+q.x*2.+q.y*3.)); deep+=glint*.13;
        diffuseColor.rgb=soak(deep,inkAt(q),q);`,fragHead:"uniform sampler2D uWaves;"}),o=new ie(wu(this.relief.outline,.02,0),a);o.position.y=.018,o.receiveShadow=!0,this.world.add(o);for(let l=0;l<16;l++){await i();const c=wu(this.relief.height,.06+l*gr,l?gr:tc-.01);if(!c.index?.count)break;const u=new ie(c,[s,r]);u.castShadow=u.receiveShadow=!0;const h=l?tc+(l-1)*gr:.01;u.position.y=h,this.sheets.push({mesh:u,y:h}),this.world.add(u)}this.rise(this.lift)}pencil(t){t.save(),t.lineCap="round";const e=s=>(s+hn)*64,i=s=>(s+Nn)*64;for(let s=0;s<3;s++){const r=ff().size([ai,As]).thresholds([-.12-s*.22])(this.relief.outline)[0];t.strokeStyle=`rgba(70,74,70,${.34-s*.1})`,t.lineWidth=1.3,s&&t.setLineDash([5,6]);for(const a of r.coordinates)for(const o of a)t.beginPath(),o.forEach(([l,c],u)=>u?t.lineTo(l*4,c*4):t.moveTo(l*4,c*4)),t.stroke()}t.setLineDash([]),t.strokeStyle="rgba(70,74,70,.32)";for(let s=-10;s<=10;s++)if(s)for(const r of[-6.86,6.86])t.beginPath(),t.moveTo(e(s),i(r)),t.lineTo(e(s),i(r)+(r>0?-7:7)*(s%5?1:2)),t.stroke();t.restore()}rise(t){this.lift=t;for(const e of this.sheets)e.mesh.position.y=.012+(e.y-.012)*t,e.mesh.scale.y=Math.max(.001,t);this.world.visible=t>.001}get up(){return this.lift}open(t){this.left.rotation.z=-Math.PI*(1-t)}}const xy=n=>new Jn({map:n,transparent:!0,depthWrite:!1,color:2759696,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_y=(()=>{const n=document.createElement("canvas");n.width=64,n.height=32;const t=n.getContext("2d");t.fillStyle="#d02f1c",t.fillRect(0,0,64,32);for(let i=-2;i<6;i++)t.strokeStyle="#8f1a10",t.lineWidth=3,t.beginPath(),t.moveTo(i*16,32),t.lineTo(i*16+22,0),t.stroke(),t.strokeStyle="#f0644a",t.lineWidth=2,t.beginPath(),t.moveTo(i*16+6,32),t.lineTo(i*16+28,0),t.stroke();const e=new ui(n);return e.wrapS=e.wrapT=Rr,e.colorSpace=Ae,e})(),yy=$n({map:_y},"cord"),My=$n({color:14263361},"plain");class Sy{group=new Be;curve;mesh;count;length;constructor(t,e,i={}){const s=new Wa(e.map(([h,d])=>new H(h,0,d)),!1,"centripetal"),r=Math.max(12,Math.round(s.getLength()*7)),a=i.thick??.042;let o=s.getSpacedPoints(r).map((h,d)=>{const f=e[Math.round(d/r*(e.length-1))][2]??0;return new H(h.x,Math.max(t.top(h.x,h.z),t.top(h.x,h.z-.12),t.top(h.x,h.z+.12))+a*.8+f,h.z)});for(let h=0;h<2;h++)o=o.map((d,f)=>f&&f<o.length-1?new H(d.x,Math.max(d.y,(o[f-1].y+d.y+o[f+1].y)/3),d.z):d);this.curve=new Wa(o,!1,"centripetal"),this.length=this.curve.getLength();const l=Math.round(this.length*11),c=new Nc(this.curve,l,a,6,!1),u=c.attributes.uv;for(let h=0;h<u.count;h++)u.setXY(h,u.getX(h)*this.length*3.2,u.getY(h));if(this.mesh=new ie(c,yy),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.count=c.index.count,this.group.add(this.mesh),i.knots!==!1)for(const h of[e[0],e[e.length-1]]){const d=new ie(new Ic(a*1.9,12,8),My);d.position.set(h[0],t.top(h[0],h[1])+a*1.5+(h[2]??0),h[1]),d.castShadow=!0,this.group.add(d)}this.draw(0)}draw(t){this.mesh.geometry.setDrawRange(0,Math.floor(this.count*t/36)*36),this.group.children.forEach((e,i)=>{i===1&&(e.visible=t>.001),i===2&&(e.visible=t>.985)})}at(t){return this.curve.getPointAt(Math.max(0,Math.min(1,t)))}dispose(){this.mesh.geometry.dispose(),this.group.children.slice(1).forEach(t=>t.geometry.dispose()),this.group.removeFromParent()}}const Re={out:n=>1-(1-n)**3,inOut:n=>n<.5?4*n**3:1-(-2*n+2)**3/2,back:n=>1+2.2*(n-1)**3+1.2*(n-1)**2,spring:n=>1-Math.exp(-5.2*n)*Math.cos(9.5*n)*(1-n*.2),linear:n=>n};function fi(n,t,e,i=Re.out,s=0){return new Promise(r=>{if(n.calm||t<=0){e(1),n.shadows(.1),r();return}let a=-s;s<=0&&e(i(0));const o=n.every(l=>{if(a+=l,a<0)return;const c=Math.min(1,a/t);e(i(c)),c>=1&&(o(),r())})})}const by=(n,t)=>new Promise(e=>{let i=0;const s=n.every(r=>{i+=r,i>=t&&(s(),e())})}),Eu=(()=>{const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.42)"),e.addColorStop(.7,"rgba(255,255,255,.1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new ui(n)})(),wy=-.27,pf=new Pe(1,1,1,6);pf.translate(0,.5,0);const jo=new Map,mf=n=>{let t=jo.get(n);return t||(t=Ki(`art/${n}.webp`),t.catch(()=>jo.delete(n)),jo.set(n,t)),t};class Ey{constructor(t,e){this.atlas=t,this.piece=e;const i=Ii[e.art];this.x=e.x,this.z=e.z,this.y=0,this.mesh=new ie(pf),this.mesh.visible=!1,this.h=e.h??i.h,this.u.uSway.value=i.sway??.3,this.u.uSoak.value=this.soak=e.soak??0,this.u.uHush.value=e.hush??0,e.clip&&this.u.uClip.value.set(e.clip[0],e.clip[1],0,0),this.ready=mf(e.art).then(s=>{if(this.dead)return;const r=s.image;this.w=this.h*r.width/r.height;const a=X_(s,this.u);this.mesh.material=a,this.mesh.castShadow=i.sway!==void 0||!0,this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.loaded=!0,this.picture(),this.put()}).catch(()=>{})}atlas;piece;mesh;hinge=0;w=1;h=1;x;y;z;ready;dead=!1;loaded=!1;soak=0;roll=0;pic;u={uFoot:{value:new de},uSoak:{value:0},uSway:{value:0},uHush:{value:0},uClip:{value:new de(0,1,0,0)}};picture(){const t=this.piece.pic?this.atlas.pictures.get(this.piece.pic):void 0;if(this.pic?.removeFromParent(),this.pic=void 0,!t)return;const[e,i,s,r]=[.17,.826,.128,.804],a=new ui(t);a.colorSpace=Ae,a.anisotropy=4;const o=this.w*(i-e)/(this.h*(r-s)),l=t.width/t.height;l>o?(a.repeat.set(o/l,1),a.offset.x=(1-o/l)/2):(a.repeat.set(1,l/o),a.offset.y=(1-l/o)/2),this.pic=new ie(new Pe(i-e+.03,r-s+.03),new vi({map:a,emissive:16777215,emissiveMap:a,emissiveIntensity:.35})),this.pic.position.set((e+i)/2-.5,1-(s+r)/2,-.012),this.mesh.add(this.pic)}get foot(){return(Ii[this.piece.art].foot??0)*this.h}put(){const t=this.piece,e=t.float?.03:this.atlas.relief.top(this.x,this.z);this.y=e+(t.lift??0)-this.foot*.75,this.mesh.position.set(this.x,this.y,this.z+this.foot*.35),this.u.uFoot.value.set(this.x,this.y,this.z,this.w);const i=this.hinge;if(this.mesh.rotation.set(-Math.PI/2*(1-i)+(t.lean??wy)*i,(t.turn??0)*i,this.roll,"YXZ"),this.roll){const s=this.h*.45;this.mesh.position.x+=Math.sin(this.roll)*s,this.mesh.position.y+=(1-Math.cos(this.roll))*s}this.mesh.scale.set(this.w*(t.flip?-1:1),this.h,1),this.mesh.visible=this.loaded&&i>.002&&this.atlas.up>.02}spot(t,e){return this.mesh.updateMatrixWorld(),new H(t-.5,e,.03).applyMatrix4(this.mesh.matrixWorld)}async stand(t=1,e=.85,i=0){await this.ready;const s=this.hinge;await fi(this.atlas.stage,e,r=>{this.hinge=s+(t-s)*r,this.put(),this.atlas.stage.shadows(.05)},t>s?Re.spring:Re.inOut,i)}async come([t,e],i=0,s){await this.ready;const{x:r,z:a,float:o}=this.piece,l=()=>this.atlas.stands.get(this.piece.id)===this;let c=!1;await fi(this.atlas.stage,o?2.4:1.5,u=>{if(!l())return;const h=Math.min(1,u/.74),d=o?Re.inOut(u):h**1.5,f=Math.max(0,(u-.74)/.26);this.hinge=Math.min(1,u*(o?5:12)),this.x=t+(r-t)*d,this.z=e+(a-e)*d,o||(this.roll=(1-d)*-7,this.piece.lift=f?Math.sin(Math.PI*f)*.1:Math.abs(Math.cos(h*Math.PI*2.5))*.55*(1-h*.6)),!c&&h>=1&&(c=!0,s?.()),this.put(),this.atlas.stage.shadows(.05)},Re.linear,i),l()&&(this.x=r,this.z=a,this.roll=0,this.hinge=1,this.piece.lift=void 0,this.put())}async hop(t,e,i=.5,s=.35){const r=this.x,a=this.z,o=this.piece.lift??0;await fi(this.atlas.stage,i,l=>{this.x=r+(t-r)*l,this.z=a+(e-a)*l,this.piece.lift=o+Math.abs(Math.sin(Math.PI*l*2))*s*.5,this.put(),this.atlas.stage.shadows(.05)},Re.inOut),this.piece.lift=o,this.piece.x=t,this.piece.z=e,this.put()}remove(){this.dead=!0,this.mesh.material.dispose?.(),this.mesh.removeFromParent()}}class Ty{constructor(t,e,i){this.stage=t,this.book=e,this.relief=i;const s=new Pe(1,1);s.rotateX(-Math.PI/2),this.blobs=new Va(s,xy(Eu),190),this.blobs.frustumCulled=!1,this.blobs.count=0,this.blobs.renderOrder=1,this.haloMat=new Jn({map:Eu,blending:cl,transparent:!0,depthWrite:!1,depthTest:!1,side:qe,color:16777215}),this.halos=new Va(new Pe(1,1),this.haloMat,260),this.halos.frustumCulled=!1,this.halos.count=0,this.halos.renderOrder=6,this.halos.setColorAt(0,new zt(1,1,1)),this.group.add(this.blobs,this.halos),e.root.add(this.group),t.every(r=>this.tick(r))}stage;book;relief;stands=new Map;cords=new Map;group=new Be;up=0;pictures=new Map;inks=new Map;lamps=new Map;blobs;halos;haloMat;night=0;tick(t){Xn.uTime.value=this.stage.calm?0:this.stage.time;for(const c of this.stands.values())if(c.u.uSoak.value!==c.soak){const u=c.soak-c.u.uSoak.value;c.u.uSoak.value=this.stage.calm||Math.abs(u)<.01?c.soak:c.u.uSoak.value+u*Math.min(1,t*2.4)}let e=0;for(const[c,u]of this.inks){const h=Math.min(1,t*u.speed);if(u.r+=(u.to-u.r)*h,u.k+=(u.toK-u.k)*Math.min(1,t*3),this.stage.calm&&(u.r=u.to,u.k=u.toK),u.toK===0&&u.k<.02){this.inks.delete(c);continue}e<Ur&&Fr.uInk.value[e++].set(u.x,u.z,u.r,u.k)}Fr.uInkN.value=e,V_(this.stage.renderer,this.stage.card),e=0;for(const[c,u]of this.lamps){if(u.k+=(u.to-u.k)*Math.min(1,t*3),u.to===0&&u.k<.01){this.lamps.delete(c);continue}e<Ns&&(Xn.uLamp.value[e].set(u.x,u.y,u.z,u.r),Xn.uLampK.value[e++]=u.k*(this.stage.calm?1:.94+.06*Math.sin(this.stage.time*5+u.x*7)))}Xn.uLampN.value=e;const i=new ce,s=new as,r=new H,a=new zt;let o=0,l=0;for(const c of this.stands.values()){if(!c.mesh.visible)continue;const u=Ii[c.piece.art],h=c.w*.62,d=Math.max(.24,c.w*.26);if(o<190&&!c.piece.float&&!(c.piece.lift&&c.piece.lift>.5)&&(i.makeScale(h*1.7*c.hinge,1,d*2*c.hinge),i.setPosition(c.x+c.w*.05,this.relief.top(c.x,c.z)+.016,c.z-d*.1),this.blobs.setMatrixAt(o++,i)),this.night>.01&&u.glow&&c.hinge>.7&&!(c.piece.hush&&c.piece.hush>.5))for(const[f,v,x]of u.glow){if(l>=260)break;if(c.piece.clip&&(v<c.piece.clip[0]||v>c.piece.clip[1]))continue;r.copy(c.spot(c.piece.flip?1-f:f,v)),r.z+=.04,s.setFromAxisAngle(new H(1,0,0),-.5);const m=Math.max(c.u.uSoak.value,this.inkAt(c.x,c.z)),g=this.night*m*(.9+.1*Math.sin(this.stage.time*3+c.x*5+f*9)),M=x*Math.min(1.15,c.h/u.h);i.compose(r,s,new H(M,M,1)),this.halos.setMatrixAt(l,i),this.halos.setColorAt(l++,a.setRGB(1*g,.52*g,.18*g))}}this.blobs.count=o,this.blobs.instanceMatrix.needsUpdate=!0,this.halos.count=l,this.halos.instanceMatrix.needsUpdate=!0,this.halos.instanceColor&&(this.halos.instanceColor.needsUpdate=!0),this.blobs.material.opacity=.5*Math.min(1,this.up)}inkAt(t,e){let i=Xn.uFlood.value;for(const s of this.inks.values())i=Math.max(i,s.k*Math.max(0,Math.min(1,(s.r-Math.hypot(t-s.x,e-s.z))/.7)));return i}ink(t,e,i=1.5){const s=this.inks.get(t);if(!e){s&&(s.toK=0);return}s?(s.x=e.x,s.z=e.z,s.to=e.r,s.toK=e.k,s.speed=i):this.inks.set(t,{x:e.x,z:e.z,r:0,k:e.k,to:e.r,toK:e.k,speed:i})}lamp(t,e){const i=this.lamps.get(t);if(!e){i&&(i.to=0);return}i?Object.assign(i,{x:e.x,y:e.y,z:e.z,r:e.r,to:e.k}):this.lamps.set(t,{...e,k:0,to:e.k})}add(t){const e=new Ey(this,{...t});return this.stands.set(t.id,e),this.group.add(e.mesh),e}drop(t,e=.4){const i=this.stands.get(t);if(!i)return;this.stands.delete(t);const s=`${t}~${Math.round(this.stage.time*1e3)}`;this.stands.set(s,i),i.stand(0,e).then(()=>{this.stands.delete(s),i.remove()})}cord(t,e,i){this.cords.get(t)?.dispose();const s=new Sy(this.relief,e,{thick:i});return this.cords.set(t,s),this.group.add(s.group),s}cut(t){this.cords.get(t)?.dispose(),this.cords.delete(t),this.stage.shadows(.2)}async sync(t,e={}){const i=[],s=new Map(t.pieces.map(h=>[h.id,h])),r=e.pace??.05;for(const[h,d]of[...this.stands])!h.includes("~")&&!h.startsWith("x:")&&!s.has(h)&&!e.keep?.(h)&&(e.still?(this.stands.delete(h),d.remove()):this.drop(h));let a=0,o=0;for(const h of t.pieces){const d=this.stands.get(h.id);if(d&&d.piece.art===h.art){const f=d.piece.x!==h.x||d.piece.z!==h.z;if(d.piece={...h},d.h=h.h??Ii[h.art].h,d.loaded){const v=d.mesh.material.map.image;d.w=d.h*v.width/v.height}d.soak=h.soak??0,e.still&&(d.u.uSoak.value=d.soak),d.u.uHush.value=h.hush??0,h.pic&&d.picture(),f?e.still||Math.hypot(d.x-h.x,d.z-h.z)>3?(d.x=h.x,d.z=h.z,d.put()):i.push(d.hop(h.x,h.z)):d.put(),d.hinge<1&&i.push(d.stand(1,e.still?0:.8))}else{d&&this.drop(h.id);const f=this.add(h);e.still?i.push(f.ready.then(()=>{f.hinge=1,f.put(),this.stage.shadows(.2)})):i.push(h.from?f.come(h.from,h.float?.8:1.7+o++*.26,()=>e.land?.(h.id)):f.stand(1,.9,a++*r))}}const l=new Set(t.inks.map(h=>h.id));for(const h of this.inks.keys())!l.has(h)&&!e.keep?.(h)&&this.ink(h,null);for(const h of t.inks)this.ink(h.id,h,e.still?99:1.5);const c=new Set(t.lamps.map(h=>h.id));for(const h of this.lamps.keys())!c.has(h)&&!e.keep?.(h)&&this.lamp(h,null);for(const h of t.lamps)this.lamp(h.id,h);if(e.still){for(const h of this.inks.values())h.r=h.to,h.k=h.toK;for(const h of this.lamps.values())h.k=h.to}const u=new Map(t.lines.map(h=>[h.id,h]));for(const h of[...this.cords.keys()])!u.has(h)&&!e.keep?.(h)&&this.cut(h);for(const h of t.lines){const d=h.points.map(g=>g.join()).join(";"),f=this.cords.get(h.id);if(f&&f.group.name===d)continue;const v=f&&d.startsWith(f.group.name+";")?f.length:0,x=this.cord(h.id,h.points,h.thick),m=Math.min(.98,v/x.length);if(x.group.name=d,e.still||h.quick){x.draw(1);continue}x.draw(m),i.push(e.lead?.(h.id,x,m)??fi(this.stage,Math.min(2.4,.4+x.length*(1-m)*.16),g=>{x.draw(m+(1-m)*g),this.stage.shadows(.05)},Re.inOut))}this.stage.shadows(.3),await Promise.all(i)}async unfold(t=2.6){this.up=1;const e=[...this.stands.values()];await Promise.all(e.map(i=>i.ready)),e.forEach(i=>{i.hinge=0,i.put()}),await Promise.all([fi(this.stage,t*.55,i=>{this.book.rise(i),this.stage.shadows(.05)},Re.out),...e.map(i=>i.stand(1,1,.25+Math.hypot(i.x,i.z*.7)/11*t*.55+Math.random()*.12))])}}const ya=n=>{const t=new Ze;return t.setAttribute("position",new Ke(new Float32Array(n.flat()),3)),t.computeVertexNormals(),t};class Ay{constructor(t){this.stage=t;const e=$n({color:13579040,side:qe,flatShading:!0},"bird"),i=$n({color:15226940,side:qe,flatShading:!0},"bird"),s=(r,a=e,o=this.body)=>{const l=new ie(r,a);return l.castShadow=!0,o.add(l),l};s(ya([[0,0,.62,-.13,.05,0,0,.16,0],[0,0,.62,0,.16,0,.13,.05,0],[0,0,.62,0,-.1,0,-.13,.05,0],[0,0,.62,.13,.05,0,0,-.1,0],[0,.02,-.45,-.13,.05,0,0,.16,0],[0,.02,-.45,0,.16,0,.13,.05,0],[0,.02,-.45,0,-.1,0,-.13,.05,0],[0,.02,-.45,.13,.05,0,0,-.1,0]])),s(ya([[0,.05,.52,-.05,.22,.6,0,.3,.66],[0,.05,.52,0,.3,.66,.05,.22,.6],[0,.3,.66,-.04,.24,.64,0,.21,.84],[0,.3,.66,0,.21,.84,.04,.24,.64]]),i),s(ya([[0,.03,-.4,-.17,.16,-.86,0,.1,-.8],[0,.03,-.4,0,.1,-.8,.17,.16,-.86]]),i);for(const r of[-1,1]){const a=new Be;a.position.set(r*.06,.08,.05),s(ya([[0,0,.24,r*.5,.02,.1,0,0,-.22],[r*.5,.02,.1,r*.98,0,-.16,0,0,-.22]]),r<0?i:e,a),this.wings.push(a),this.body.add(a)}this.root.add(this.body),this.root.scale.setScalar(.54),this.root.visible=!1,t.every((r,a)=>{this.beat+=r*(6+9*this.fly),this.flap+=((this.fly>.02?1:.1)-this.flap)*Math.min(1,r*5);const o=Math.sin(this.beat)*.75*this.flap+.32+.25*(1-this.flap);this.wings[0].rotation.z=-o,this.wings[1].rotation.z=o,this.body.position.y=Math.sin(a*2.1)*.03*(1-this.fly)+Math.sin(this.beat+1.4)*.035*this.fly})}stage;root=new Be;body=new Be;wings=[];flap=0;beat=0;fly=0;get at(){return this.root.position}put(t,e,i,s=.5){this.root.position.set(t,e,i),this.root.rotation.set(0,s,0),this.root.visible=!0}async go(t,e,i,s=1.2,r,a){this.root.visible=!0;const o=this.root.position.clone(),l=new H(t,e,i),c=.5+o.distanceTo(l)*.16;await fi(this.stage,s,h=>{const d=r?r(h).clone():o.clone().lerp(l,h);r&&(d.lerp(o,Math.max(0,1-h*6)),d.lerp(l,Math.max(0,h*6-5))),d.y+=Math.sin(Math.PI*h)*c+(r?.3:0)*Math.min(1,h*6,(1-h)*6);const f=d.clone().sub(this.root.position);if(this.fly=Math.min(1,Math.min(h,1-h)*8),f.lengthSq()>1e-6){let x=Math.atan2(f.x,f.z)-this.root.rotation.y;x=Math.atan2(Math.sin(x),Math.cos(x)),this.root.rotation.y+=x*.22,this.root.rotation.z=Math.max(-.5,Math.min(.5,-x*.5)),this.root.rotation.x=Math.max(-.5,Math.min(.5,-f.y/(Math.hypot(f.x,f.z)+.02)*.5))}this.root.position.copy(d),a?.(h)},Re.inOut),this.fly=0;const u=this.root.rotation.y;fi(this.stage,.5,h=>{this.root.rotation.set(this.root.rotation.x*(1-h),u+(.55-u)*h,this.root.rotation.z*(1-h))})}}const tl=26;class Ry{constructor(t){this.stage=t;const e=[0,0,.5,-.07,.05,0,.07,.05,0,0,.02,-.5,.07,.05,0,-.07,.05,0,-.05,.05,.2,-.62,.05,-.12,-.05,.05,-.2,.05,.05,.2,.05,.05,-.2,.62,.05,-.12],i=[0,0,0,0,0,0,0,1,0,0,0,1],s=new Ze;s.setAttribute("position",new Ke(new Float32Array(e),3)),s.setAttribute("tip",new Ke(new Float32Array(i),1)),s.computeVertexNormals();const r=Ui(new vi({color:16777215,side:qe}),"flock",{vertexHead:"attribute float tip;",vertex:`#ifdef USE_INSTANCING
transformed.y+=tip*(sin(uTime*11.+instanceMatrix[3].x*3.1+instanceMatrix[3].z*2.)*.34+.1);
#endif`,colour:""});this.mesh=new Va(s,r,tl),this.mesh.instanceMatrix.setUsage(l0),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.scene.add(this.mesh);const a=new zt;for(let o=0;o<tl;o++)this.mesh.setColorAt(o,a.set([13579040,15226940,16050124,14263361][o%4]));t.every(o=>this.tick(o))}stage;mesh;t=-1;seeds=Array.from({length:tl},(t,e)=>[e*73%97/97,e*41%89/89,e*29%83/83]);fly(){this.t=0}tick(t){if(this.t<0)return;this.t+=t;const e=new tn,i=9;if(this.t>i||this.stage.calm){this.t=-1,this.mesh.visible=!1;return}this.mesh.visible=!0;const s=(r,[a,o,l])=>new H(.2+Math.sin(r*3.4+a*6.3)*(1.1+a*2.4*r)+(o-.5)*9*r*r,.3+r*(2.2+l*3.6),4.6-r*(12+o*4));this.seeds.forEach((r,a)=>{const o=Math.max(0,Math.min(1,(this.t-r[2]*1.4)/(i-2.4))),l=s(o,r),c=s(Math.min(1,o+.01),r);e.position.copy(l),e.lookAt(c),e.scale.setScalar((.34+r[1]*.26)*Math.min(1,o*14)*Math.min(1,(1-o)*8)),e.updateMatrix(),this.mesh.setMatrixAt(a,e.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}}const mn=(n,t,e,i,s,r,a,o,l=0,c=0,u=.5)=>({sun:n,sunI:t,at:e,sky:i,ground:s,skyI:r,night:a,back:o,rain:l,cloud:c,wind:u}),ir={cover:mn(16773338,2.35,[-9,15,8],16184319,14204312,1.3,0,5059876),noon:mn(16774112,2.55,[-9,17,9],16184319,14204312,1.42,0,5980200),desk:mn(16772303,2.35,[-11,15,5],16183551,14204312,1.35,0,5980200),rain:mn(12571612,1.15,[-6,17,8],13228518,10135450,1.75,.28,3947062,1,1,1),after:mn(16769712,2.2,[-12,11,7],14674418,13022351,1.35,.1,5061160,.12,.45,.8),gold:mn(16760696,2.45,[-15,7.5,6],15064821,13213559,1.05,.28,4861986,0,.35,.7),eve:mn(16752742,1.75,[-17,6.2,4.5],12037592,9924703,1.05,.55,3876900,0,.3,.6),dusk:mn(16748380,1.25,[-17,5,3],9408464,7164008,1.05,.82,2759972,0,.2,.45),night:mn(9348863,.62,[8,16,5],6979794,3484492,.74,1,1314850,0,0,.3),storm:mn(8888550,.5,[6,17,7],6257085,3224140,.82,1,1184543,1,1,1.2),dawn:mn(16760970,1.7,[13,6,-7],13620466,12947320,1.15,.45,3811376,0,.25,.5),sunrise:mn(16769200,2.5,[12,11,-3],16773602,14464140,1.3,.06,5979946,0,.15,.6)},Cy=["cover","noon","noon","desk","rain","dusk","night","storm","dawn","sunrise"],Tu=["sunI","skyI","night","rain","cloud","wind"];class Py{constructor(t,e){this.stage=t,this.atlas=e,this.now=structuredClone(ir.cover);const i=new Lm,s=new Pe(.018,.42);i.index=s.index,i.setAttribute("position",s.attributes.position),i.setAttribute("uv",s.attributes.uv);const r=620,a=new Float32Array(r*4);let o=3;const l=()=>(o=o*48271%2147483647)/2147483647;for(let u=0;u<r*4;u++)a[u]=l();i.setAttribute("seed",new Zl(a,4)),i.instanceCount=r,this.rainMat=new gi({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uK:{value:0},uC:{value:new H},uSpan:{value:new H(24,9,16)},uTint:{value:new zt(14674674)}},vertexShader:"attribute vec4 seed; uniform float uT; uniform vec3 uC; uniform vec3 uSpan; varying float vA; void main(){ float sp=.85+seed.w*.5; float y=fract(seed.y-uT*sp*.92); vec3 p=vec3((seed.x-.5)*uSpan.x,y*uSpan.y,(seed.z-.5)*uSpan.z)+uC; p.x-=y*-.9; vec3 q=position; q.x+=q.y*.1; vA=smoothstep(0.,.06,y)*smoothstep(1.,.9,y)*(.45+.55*seed.w); vec4 mv=viewMatrix*vec4(p+q,1.); gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uK; uniform vec3 uTint; varying float vA; void main(){ gl_FragColor=vec4(uTint,vA*uK*.72);
#include <colorspace_fragment>
}`}),this.rain=new ie(i,this.rainMat),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=8,t.scene.add(this.rain);const c=[["cloud2",-7.5,4.3,-3.4,4.4,1],["cloud1",-1.8,5,-4.6,3.6,.7],["cloud2",4.2,4.5,-3.8,4.2,1.2],["cloud1",8.6,5.2,-2.6,3.2,.8],["cloud2",.4,5.6,-5.4,5,.9]];for(const[u,h,d,f,v,x]of c)mf(u).then(m=>{const g=m.image,M=new Jn({map:m,transparent:!0,opacity:0,depthWrite:!1,alphaTest:.02}),w=new ie(new Pe(v,v*g.height/g.width),M);w.position.set(h,d,f),w.rotation.x=-.55,w.userData={x:h,y:d,v:x},w.renderOrder=9,this.cloudMats.push(M),this.clouds.add(w);const S=new ie(new Ze().setAttribute("position",new Ke(new Float32Array([-.012,0,0,.012,0,0,.012,9,0,-.012,0,0,.012,9,0,-.012,9,0]),3)),new Jn({color:12562068,transparent:!0,opacity:0}));S.position.set(0,v*.13,-.02),this.cloudMats.push(S.material),w.add(S)});t.scene.add(this.clouds),t.every((u,h)=>{this.rainMat.uniforms.uT.value=h,this.rain.visible=this.now.rain>.02,this.rainMat.uniforms.uK.value=this.now.rain;const d=t.aim;this.rainMat.uniforms.uC.value.set(d.x,0,d.z),this.clouds.visible=this.now.cloud>.02;for(const f of this.clouds.children){const v=f.userData;f.position.x=v.x+Math.sin(h*.11*v.v+v.x)*.9,f.position.y=v.y+(1-this.now.cloud)*4+Math.sin(h*.5+v.x)*.06}for(const f of this.cloudMats)f.opacity=Math.min(1,this.now.cloud*2.3)*.97}),this.apply()}stage;atlas;now;rain;rainMat;clouds=new Be;cloudMats=[];run=0;sun=new Be;apply(){const t=this.stage,e=this.now;t.sun.color.set(e.sun),t.sun.intensity=e.sunI,t.sun.position.set(...e.at),t.sky.color.set(e.sky),t.sky.groundColor.set(e.ground),t.sky.intensity=e.skyI,t.scene.background.set(e.back),this.atlas.night=e.night,Xn.uWind.value=e.wind;const i=new zt(e.sky).lerp(new zt(16777215),.3);for(const s of this.cloudMats)s.map&&s.color.copy(i).multiplyScalar(.45+.55*Math.min(1,e.skyI*(1-e.night*.55)));this.rainMat.uniforms.uTint.value.set(e.sky).lerp(new zt(16777215),.55)}async to(t,e=2.4){const i=typeof t=="string"?ir[t]:t,s=structuredClone(this.now),r=++this.run,a=(o,l,c)=>new zt(o).lerp(new zt(l),c).getHex();await fi(this.stage,e,o=>{if(r===this.run){for(const l of Tu)this.now[l]=s[l]+(i[l]-s[l])*o;this.now.at=s.at.map((l,c)=>l+(i.at[c]-l)*o);for(const l of["sun","sky","ground","back"])this.now[l]=a(s[l],i[l],o);this.apply(),this.stage.shadows(.06)}},Re.inOut)}between(t,e,i,s=1.2){const r=ir[t],a=ir[e],o={...r};for(const l of Tu)o[l]=r[l]+(a[l]-r[l])*i;o.at=r.at.map((l,c)=>l+(a.at[c]-l)*i);for(const l of["sun","sky","ground","back"])o[l]=new zt(r[l]).lerp(new zt(a[l]),i).getHex();return this.to(o,s)}sink(t,e=1.2){return this.between("after","gold",t,e)}clear(t){this.rain.visible=!t&&this.now.rain>.02,this.clouds.visible=!t&&this.now.cloud>.02}set(t){const e=structuredClone(this.now);return this.now=structuredClone(typeof t=="string"?ir[t]:t),this.apply(),e}}const Au=["x","y","z","dist","pitch","yaw","ox","oy"],Ms=Math.PI/180;class Ly{renderer;scene=new C0;camera=new Dn(24,1,1,200);sun=new Pm(16773338,2.55);sky=new Am(16184319,14204312,1.42);vw=1;vh=1;time=0;delta=0;calm=!1;rate=1;safe={top:0,right:0,bottom:0,left:0};pose={x:0,y:0,z:0,dist:40,pitch:50,yaw:0,ox:0,oy:0};speed={x:0,y:0,z:0,dist:0,pitch:0,yaw:0,ox:0,oy:0};shot={x:0,z:0,w:22,d:14};lag=.55;px=0;py=0;qx=0;qy=0;jobs=new Set;shade=0;stale=!0;last=0;slow=0;pace=17;from;capped=!1;dpr=1;running=!1;onframe;lens=null;oncanvas;card=0;dark=0;constructor(t){this.renderer=this.open(t),this.scene.background=new zt(5979432),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.radius=2.4,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03;const e=this.sun.shadow.camera;e.left=-13,e.right=13,e.top=10,e.bottom=-10,e.near=1,e.far=48,this.sun.position.set(-9,17,9),this.scene.add(this.sun,this.sun.target,this.sky),this.dpr=Math.min(devicePixelRatio||1,2),addEventListener("resize",()=>this.resize()),addEventListener("orientationchange",()=>setTimeout(()=>{(innerWidth!==this.vw||innerHeight!==this.vh)&&dispatchEvent(new Event("resize"))},400)),addEventListener("pointermove",i=>{this.px=(i.clientX/this.vw-.5)*(i.pointerType==="touch"?.5:1),this.py=(i.clientY/this.vh-.5)*(i.pointerType==="touch"?.5:1)},{passive:!0}),this.resize()}open(t){const e=new P_({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1});return e.outputColorSpace=Ae,e.toneMapping=Yn,e.shadowMap.enabled=!0,e.shadowMap.type=ur,e.shadowMap.autoUpdate=!1,t.addEventListener("webglcontextrestored",()=>{this.card++,this.shadows(1)}),this.card++,e}revive(){const t=this.renderer,e=t.domElement.cloneNode();this.dark=-3e3;try{this.renderer=this.open(e)}catch{return}t.dispose(),t.domElement.replaceWith(e),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.vw,this.vh,!1),this.shadows(1),this.oncanvas?.(e)}resize(){this.vw=Math.max(1,innerWidth),this.vh=Math.max(1,innerHeight),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.vw,this.vh,!1),this.camera.aspect=this.vw/this.vh,this.snap()}every(t){return this.jobs.add(t),()=>{this.jobs.delete(t)}}shadows(t=.2){this.shade=Math.max(this.shade,this.time+t),this.stale=!0}look(t,e=.55){this.shot=t,this.panX=this.panZ=0,this.lag=this.calm?0:e,this.calm&&this.snap()}panX=0;panZ=0;pan(t,e){const[i,s]=this.shot.free??[1.4,.9],r=this.unit;this.panX=Math.max(-i,Math.min(i,this.panX-t/r)),this.panZ=Math.max(-s,Math.min(s,this.panZ-e/(r*.7)))}ground(t,e){const i=new H(t/this.vw*2-1,1-e/this.vh*2,.5).unproject(this.camera).sub(this.camera.position),s=(.25-this.camera.position.y)/i.y;return{x:this.camera.position.x+i.x*s,z:this.camera.position.z+i.z*s}}get aim(){return this.shot}goal(){const t=this.shot,e=this.safe,i=Math.max(80,this.vw-e.left-e.right),s=Math.max(80,this.vh-e.top-e.bottom),r=t.pitch??40,a=Math.tan(this.camera.fov*Ms/2)*2,o=t.d*Math.sin(r*Ms)+(t.h??1.6)*Math.cos(r*Ms),l=t.w*this.vh/(a*i),c=o*this.vh/(a*s),u=Math.max(l,c),h=Math.min(l,c);return{x:t.x+this.panX,y:t.y??.4,z:t.z+this.panZ,dist:u+(h-u)*(t.cover??0),pitch:r,yaw:t.yaw??0,ox:this.vw/2-(e.left+i/2),oy:this.vh/2-(e.top+s/2)}}snap(){this.pose=this.goal();for(const t of Au)this.speed[t]=0;this.place()}place(){const t=this.pose,e=(t.yaw+(this.calm?0:this.qx*5))*Ms,i=Math.min(89.5,t.pitch+(this.calm?0:this.qy*3))*Ms;this.camera.position.set(t.x+Math.sin(e)*Math.cos(i)*t.dist,t.y+Math.sin(i)*t.dist,t.z+Math.cos(e)*Math.cos(i)*t.dist),this.camera.near=Math.max(.5,t.dist-26),this.camera.far=t.dist+60,this.camera.lookAt(t.x,t.y,t.z),this.camera.setViewOffset(this.vw,this.vh,t.ox,t.oy,this.vw,this.vh),this.camera.updateMatrixWorld()}async warm(){const t=this.renderer,e=new Set,i=()=>new Promise(s=>requestAnimationFrame(s));await t.compileAsync(this.scene,this.camera).catch(()=>{}),this.scene.traverse(s=>{for(const r of[s.material??[]].flat())r.map&&e.add(r.map)});for(const s of e){if(t!==this.renderer)return;t.initTexture(s),await i()}}capture(t,e,i){const s={vw:this.vw,vh:this.vh,safe:this.safe,shot:this.shot,pose:this.pose,qx:this.qx,qy:this.qy,panX:this.panX,panZ:this.panZ},r=this.renderer;Object.assign(this,{vw:e,vh:i,safe:{top:0,right:0,bottom:0,left:0},shot:t,qx:0,qy:0,panX:0,panZ:0}),r.setPixelRatio(1),r.setSize(e,i,!1),this.camera.aspect=e/i,this.pose=this.goal(),this.place(),r.shadowMap.needsUpdate=!0,r.render(this.scene,this.camera);const a=document.createElement("canvas");return a.width=e,a.height=i,a.getContext("2d").drawImage(r.domElement,0,0),Object.assign(this,s),r.setPixelRatio(this.dpr),r.setSize(this.vw,this.vh,!1),this.camera.aspect=this.vw/this.vh,this.place(),r.shadowMap.needsUpdate=!0,a}get distance(){return this.pose.dist}screen(t,e,i){const s=new H(t,e,i).project(this.camera);return{x:(s.x+1)/2*this.vw,y:(1-s.y)/2*this.vh,z:s.z}}get unit(){return this.vh/(2*this.pose.dist*Math.tan(this.camera.fov*Ms/2))}start(){this.running||(this.running=!0,this.last=performance.now(),requestAnimationFrame(this.tick))}tick=t=>{if(!this.running)return;if(requestAnimationFrame(this.tick),document.hidden){this.last=t;return}const e=t-this.last;this.last=t,this.renderer.getContext().isContextLost()?(this.dark+=Math.min(e,66))>1200&&this.revive():this.dark=0,this.step(Math.min(e,120)/1e3*this.rate);const i=Math.min(e,250);this.pace+=(i-this.pace)*.08,this.slow=Math.max(0,this.slow+(e>(this.capped?45:24)?i:-i*.35)),this.slow>1300&&this.lighten()};lighten(){const t=this.pace,e=this.sun.shadow;if(this.slow=0,this.lens&&(this.lens.remove(),this.lens=null,t<60))return;if(this.dpr>1){this.from??={dpr:this.dpr,ms:t},this.grain(t>60?1:Math.max(1,this.dpr-.5));return}if(t<45){this.from&&t>this.from.ms*.88&&this.grain(this.from.dpr),this.from=void 0,this.capped=!0;return}e.mapSize.x>1024&&(e.map?.dispose(),e.map=null,e.mapSize.set(1024,1024),this.shadows(.3));const i=Math.min(1,Math.max(.35,Math.sqrt(9e4/(this.vw*this.vh))));this.dpr>i&&this.grain(Math.max(i,this.dpr-.25))}grain(t){this.dpr=t,this.renderer.setPixelRatio(t),this.renderer.setSize(this.vw,this.vh,!1)}step(t){this.delta=t,this.time+=t,this.qx+=(this.px-this.qx)*Math.min(1,t*2.2),this.qy+=(this.py-this.qy)*Math.min(1,t*2.2);const e=this.goal(),i=this.lag>0?2/this.lag:0;for(const s of Au){if(!i){this.pose[s]=e[s];continue}const r=this.pose[s]-e[s],a=this.speed[s],o=Math.exp(-i*t),l=(a+i*r)*t;this.pose[s]=e[s]+(r+l)*o,this.speed[s]=(a-i*l)*o}this.place();for(const s of[...this.jobs])s(t,this.time);this.stale&&(this.renderer.shadowMap.needsUpdate=!0,this.stale=this.time<this.shade),this.renderer.render(this.scene,this.camera),this.onframe?.()}}const vr=n=>n.replace(/ (\S+)$/," $1");function O(n,t,...e){const i=document.createElement(n);for(const[a,o]of Object.entries(t??{}))if(!(o==null||o===!1))if(a.startsWith("on")&&typeof o=="function")i.addEventListener(a.slice(2),o);else if(a==="style"&&typeof o=="object")for(const[l,c]of Object.entries(o))i.style.setProperty(l,c);else a==="html"?i.innerHTML=String(o):i.setAttribute(a,o===!0?"":String(o));const s=e.flat().filter(a=>a!=null&&a!==!1),r=s.at(-1);return n==="p"&&typeof r=="string"&&(s[s.length-1]=vr(r)),i.append(...s),i}const Iy={pen:"M5 19l1-4.5L16 4.5l3.5 3.5L9.5 18zM14 6.5l3.5 3.5",back:"M15 5l-7 7 7 7",sound:"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11",mute:"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5",menu:"M5 7h14M5 12h14M5 17h9",close:"M6 6l12 12M18 6L6 18",next:"M5 12h13M13 6.5l5.5 5.5-5.5 5.5",grow:"M14 5h5v5M19 5l-6 6M10 19H5v-5M5 19l6-6",down:"M12 4v11M7 11l5 5 5-5M5 20h14",share:"M12 15V4M8 7.5L12 4l4 3.5M6 12v7.5h12V12",again:"M5 12a7 7 0 107-7 7.5 7.5 0 00-5.5 2.5M6 4v4h4",eye:"M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM12 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z",plus:"M12 6v12M6 12h12",minus:"M6 12h12",sun:"M12 8a4 4 0 100 8 4 4 0 000-8zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4",open:"M14 5h5v5M19 5l-8 8M10 6H6v12h12v-4",link:"M10 14l4-4M8.5 11.5l-2 2a3 3 0 004.2 4.2l2-2M15.5 12.5l2-2a3 3 0 00-4.2-4.2l-2 2",undo:"M9 7L5 11l4 4M5 11h9a5 5 0 010 10h-2",walk:"M12 4.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM11 9l-2 5 3 2 1 5M12 10l3 3h2M9 14l-2 6"};function sn(n,t=22){const e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("width",String(t)),e.setAttribute("height",String(t)),e.setAttribute("aria-hidden","true"),e.innerHTML=`<path d="${Iy[n]}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,e}const Fi=n=>{const t=n.lastIndexOf(", "),e=t>0?t+2:n.lastIndexOf(" ",n.lastIndexOf(" ")-1)+1;return e?[n.slice(0,e),O("span",{class:"pair"},n.slice(e))]:[n]},we=n=>O("button",{type:"button",class:n.main?"tag":"plain",onclick:n.do,disabled:n.off,"data-act":n.id},n.icon&&!n.main?sn(n.icon,20):null,O("span",null,n.label),n.main?sn(n.icon??"next",20):null),ri=20;class Ny{constructor(t,e){this.stage=t,this.root=e,matchMedia("(pointer: fine)").matches&&(navigator.hardwareConcurrency||4)>=6&&CSS.supports("backdrop-filter","blur(2px)")&&(t.lens=O("div",{class:"lens","aria-hidden":"true"},O("i"),O("i")),e.append(t.lens)),this.backBtn=O("button",{type:"button",class:"round","aria-label":me.back,onclick:()=>this.onback?.()},sn("back")),this.soundBtn=O("button",{type:"button",class:"round",onclick:()=>this.onsound?.()});const i=O("button",{type:"button",class:"round","aria-label":me.menu,onclick:()=>this.onmenu?.()},sn("menu")),s=O("nav",{class:"thread","aria-label":me.steps});s.innerHTML='<svg viewBox="0 0 360 26" preserveAspectRatio="none" aria-hidden="true"><path class="faint"/></svg><svg class="over" viewBox="0 0 360 26" preserveAspectRatio="none" aria-hidden="true"><path class="red"/></svg>';const r=Array.from({length:8},(o,l)=>[18+l*46.3,13+(l%2?3:-3)]),a=r.reduce((o,[l,c],u)=>u?`${o} C${r[u-1][0]+23} ${r[u-1][1]} ${l-23} ${c} ${l} ${c}`:`M0 13 L${l} ${c}`,"");s.querySelectorAll("path").forEach(o=>o.setAttribute("d",a)),this.line=s.querySelector(".over"),this.line.style.clipPath="inset(-6px 100% -6px -6px)";for(let o=1;o<=8;o++){const l=O("button",{type:"button",style:{left:`${r[o-1][0]/3.6}%`,top:`${r[o-1][1]}px`},onclick:()=>this.onjump?.(o)});this.knots.push(l),s.append(l)}this.hud=O("header",{class:"hud"},this.backBtn,O("div",{class:"mid"},s,this.head),O("div",{class:"right"},this.soundBtn,i)),this.below.innerHTML='<svg viewBox="0 0 20 12"><path d="M4 3.5 10 9l6-5.5"/></svg>',this.slip.append(this.slipIn,this.below),e.append(this.pinbox,this.layer,this.slip,this.hud,this.noteEl,this.veil,this.sheet,this.said),t.onframe=()=>this.place(),new ResizeObserver(()=>this.layout()).observe(this.slip),addEventListener("resize",()=>this.layout()),this.sheet.addEventListener("click",o=>{o.target===this.sheet&&!this.sheet.classList.contains("writes")&&this.sheet.close()}),this.sound(!1)}stage;root;layer=O("div",{class:"layer"});pinbox=O("div",{class:"pins"});slip=O("section",{class:"slip","aria-live":"off"});slipIn=O("div",{class:"slip-in",onscroll:()=>this.more(),onanimationend:()=>this.more()});below=O("i",{class:"below","aria-hidden":"true"});knots=[];line;head=O("p",{class:"where"});soundBtn;backBtn;hud;said=O("div",{class:"sr",role:"status","aria-live":"polite"});pins=new Map;noteEl=O("p",{class:"note",hidden:!0});noteT=0;key="";clear={top:0,right:0,bottom:0,left:0};top=0;bottom=0;free;sheet=O("dialog",{class:"sheet"});veil=O("div",{class:"veil","aria-hidden":"true"});onback;onjump;onmenu;onsound;get tall(){return innerWidth/innerHeight<.85}get low(){return innerHeight<520&&!this.tall}more(){const t=this.slipIn,e=[...t.children].some(r=>r.getAnimations().some(a=>a.playState==="running")),i=t.scrollHeight-t.clientHeight-t.scrollTop-(e?10:0),s=this.slip.classList;s.toggle("more",i>12),s.toggle("over",i>1)}grown=new ResizeObserver(()=>this.more());layout(){const t=this.slip,e={width:t.offsetWidth,top:t.offsetTop,right:t.offsetLeft+t.offsetWidth},i=!t.classList.contains("gone")&&e.width>0,s=this.hud.classList.contains("gone")?12:64,r=f=>typeof f=="number"?f:f(),a=r(this.bottom),o=getComputedStyle(this.root),[l,c,u,h]=["--sat","--sar","--sab","--sal"].map(f=>parseFloat(o.getPropertyValue(f))||0),d=this.free?.()??{top:s+l+r(this.top),right:Math.max(14,c+4),bottom:Math.max(14,u+4)+a,left:Math.max(14,h+4)};i&&(this.tall?d.bottom=innerHeight-e.top+8+a:d.left=Math.min(innerWidth*.46,e.right+12)),this.slipIn.style.scrollPaddingBottom=`${(this.slipIn.querySelector(":scope > .acts")?.offsetHeight??0)+4}px`,this.more(),this.stage.safe=d,this.clear=i&&!this.tall?{...d,left:Math.max(d.left,e.right+2)}:d;for(const f of["top","right","bottom","left"])this.root.style.setProperty(`--free-${f[0]}`,`${d[f]}px`)}sound(t){this.soundBtn.replaceChildren(sn(t?"sound":"mute")),this.soundBtn.setAttribute("aria-label",t?me.off:me.on),this.soundBtn.setAttribute("aria-pressed",String(t))}progress(t,e){const i=wr[t];this.hud.classList.toggle("gone",t===0),this.backBtn.style.visibility=t===1?"hidden":"",this.root.dataset.chapter=String(t),this.head.replaceChildren(...i?.name?[O("span",{class:"time"},i.time),O("span",null,i.name)]:[]),this.line.style.clipPath=`inset(-6px ${100-Math.max(0,Math.min(100,t>8?100:(18+(t-1)*46.3)/3.6))}% -6px -6px)`,this.knots.forEach((s,r)=>{const a=r+1;s.disabled=a>e||t===a,s.className=a<e?"done":"",a===t?(s.classList.add("here"),s.setAttribute("aria-current","step")):s.removeAttribute("aria-current"),s.setAttribute("aria-label",`${a}. ${wr[a].name}`)})}say(t){this.said.textContent="",requestAnimationFrame(()=>{this.said.textContent=t})}show(t){const e=t.key??t.ask??"",i=e!==this.key;this.key=e,this.slip.className=`slip ${t.tone??""}${t.tone==="none"?" gone":""}`;const s=[t.lead?O("p",{class:"lead"},t.lead):null,t.ask?O("h1",{class:t.name?"name":t.mine?"mine":void 0},t.ask):null,t.hint?O("p",{class:"hint"},t.hint):null,t.body??null,t.actions?.length?O("div",{class:"acts"},t.actions.map(we)):null].filter(a=>!!a),r=document.activeElement instanceof HTMLElement&&this.slip.contains(document.activeElement)?document.activeElement.dataset.act:void 0;this.slipIn.replaceChildren(...s),this.grown.disconnect();for(const a of s)this.grown.observe(a);i&&(this.slipIn.classList.remove("in"),this.slipIn.offsetWidth,this.slipIn.classList.add("in"),t.ask&&this.say([t.lead,t.ask,t.hint].filter(Boolean).join(" "))),r&&this.slipIn.querySelector(`[data-act="${r}"]`)?.focus({preventScroll:!0}),this.layout()}hint(t){const e=this.slipIn.querySelector(".hint");e&&(e.textContent=vr(t),e.classList.remove("new"),e.offsetWidth,e.classList.add("new"),this.more()),this.say(t)}think(t){let e=this.slipIn.querySelector(".thought");if(!t){e?.remove(),this.slip.classList.remove("thinks"),this.layout();return}e||(e=O("p",{class:"thought"}),this.slipIn.querySelector("h1")?.after(e),this.grown.observe(e)),e.textContent!==vr(t)&&(e.textContent=vr(t),e.classList.remove("new"),e.offsetWidth,e.classList.add("new")),this.slip.classList.add("thinks"),this.layout()}acts(t){let e=this.slipIn.querySelector(".acts");e||(e=O("div",{class:"acts"}),this.slipIn.append(e),this.grown.observe(e));const i=document.activeElement?.dataset?.act;e.replaceChildren(...t.map(we)),i&&e.querySelector(`[data-act="${i}"]`)?.focus({preventScroll:!0}),this.layout()}hide(){this.key="",this.slip.classList.add("gone"),this.layout()}note(t,e=2.6,i={}){clearTimeout(this.noteT);const s=this.noteEl;s.hidden=!1,s.replaceChildren(...i.by?[O("small",null,i.by)]:[],O("span",null,t)),s.classList.toggle("low",!!i.low),s.classList.remove("in"),s.offsetWidth,s.classList.add("in"),this.say(i.by?`${i.by}. ${t}`:t),this.noteT=window.setTimeout(()=>{this.noteEl.classList.remove("in"),this.noteT=window.setTimeout(()=>{this.noteEl.hidden=!0},400)},e*1e3)}unnote(){clearTimeout(this.noteT),this.noteEl.hidden=!0,this.noteEl.classList.remove("in")}pin(t,e,i,s={}){return this.pins.get(t)?.el.remove(),e.classList.add("pin"),this.pinbox.append(e),this.pins.set(t,{dx:0,dy:0,...s,el:e,at:i}),this.place(),e}pinned(t){return this.pins.has(t)}unpin(t){if(t===void 0){for(const e of this.pins.values())e.el.remove();this.pins.clear()}else this.pins.get(t)?.el.remove(),this.pins.delete(t)}sign(t,e={}){return O(e.do?"button":"span",{type:e.do&&"button",class:`sign ${e.cls??""}`,onclick:e.do,"aria-pressed":e.pressed===void 0?void 0:String(e.pressed),"aria-label":e.aria},O("b",null,t),e.sub?" ":null,e.sub?O("small",null,e.sub):null)}place(){const t=this.clear,e=this.stage.vw,i=this.stage.vh,s=[],r=[],a=o=>o.el.getAttribute("aria-pressed")==="true"?0:o.rank??1;for(const o of[...this.pins.values()].sort((l,c)=>a(l)-a(c))){const l=o.el,c=this.stage.screen(...o.at()),u=l.dataset.out;let h=c.x+o.dx,d=c.y+o.dy,f="",v=0;if(o.edge){const x=l.offsetWidth/2,m=l.offsetHeight,g=u==="x"?12:4,M=t.left+x+8,w=e-t.right-x-8,S=t.top+m+ri,b=i-t.bottom-6;h<M?(h=M,f="l"):h>w&&(h=w,f="r");const y=d<S;d=Math.max(S,Math.min(b,d));const p=(_,R)=>s.every(E=>_+x<=E.l-g||_-x>=E.r+g||R-ri<=E.t-g||R-ri-m>=E.b+g);if(p(h,d))o.side=void 0;else{let _=1/0,R=[h,d,0];const E=f?[1,1,3,3]:y?[1,3,1,1]:[1,3,1.5,1.5];for(const F of s)for(const[k,[W,I]]of[[h,F.t-6+ri],[h,F.b+6+m+ri],[F.l-x-6,d],[F.r+x+6,d]].entries()){if(W<M||W>w||I<S||I>b||o.rank===2&&(k>(f?1:0)||Math.abs(I-d)>44||!p(W,I)))continue;const V=Math.hypot(W-h,I-d)*E[k]+(p(W,I)?0:1e4)-(o.side===k?14:0);V<_&&(_=V,R=[W,I,k])}const[P,U,C]=R;_===1/0?o.rank===2&&(f="x"):(o.side=C,C>1||C&&!f?f="s":f||(v=d-U),h=P,d=U)}f!=="x"&&s.push({l:h-x,r:h+x,t:d-ri-m,b:d-ri,p:o,back:v>0||!!f})}r.push(()=>{(o.edge||l.classList.contains("sign"))&&(l.style.zIndex=String(Math.max(1,Math.round(d))+(v?0:3e3))),l.style.setProperty("--tx",`${h.toFixed(1)}px`),l.style.setProperty("--ty",`${d.toFixed(1)}px`),o.edge&&l.style.setProperty("--up",`${v.toFixed(1)}px`),u!==f&&(l.dataset.out=f)})}for(const o of r)o();for(const o of s){let[l,c,u,h]=[9,6,22,6],d=ri;const f=(o.l+o.r)/2;for(const m of s)m!==o&&(!o.back&&m.t>=o.b-1&&m.l<f+2&&m.r>f-2&&(d=Math.min(d,m.t-o.b)),m.l<o.r+6&&m.r>o.l-6&&(m.b<=o.t+1?l=Math.min(l,(o.t-m.b)/2):m.t>=o.b-1&&(u=Math.min(u,(m.t-o.b)/2))),m.t<o.b+9&&m.b>o.t-9&&(m.r<=o.l+1?h=Math.min(h,(o.l-m.r)/2):m.l>=o.r-1&&(c=Math.min(c,(m.l-o.r)/2))));const v=[l,c,u,h].map(m=>`${-Math.max(0,Math.floor(m))}px`).join(" ");v!==o.p.room&&(o.p.room=v,o.p.el.style.setProperty("--room",v));const x=d<ri?`${Math.max(0,d).toFixed(1)}px`:"";x!==(o.p.pole??"")&&(o.p.pole=x,o.p.el.style.setProperty("--pole",x||"none"))}}modal(t,...e){return this.sheet.setAttribute("aria-labelledby","sheet-t"),this.sheet.replaceChildren(O("div",{class:"sheet-in"},O("button",{type:"button",class:"round x","aria-label":me.close,onclick:()=>this.sheet.close()},sn("close")),O("h2",{id:"sheet-t"},t),...e.filter(i=>!!i))),this.sheet.open||this.sheet.showModal(),this.sheet}async fade(t,e=.5){this.veil.style.transitionDuration=`${this.stage.calm?.15:e}s`,this.veil.classList.toggle("on",t),await new Promise(i=>setTimeout(i,(this.stage.calm?.15:e)*1e3))}}const Dy=["Logo Generali thuộc về Tập đoàn Generali, lấy nguyên bản từ generali.com và chỉ dùng trong phạm vi đồ án học tập. Trò chơi không do Generali tài trợ, xác nhận hay ủy quyền.","Nhạc: “Breezy May (Acoustic)”, “Fire Tree” và “Ailsa’s Lullaby” của Axletree, giấy phép CC BY 4.0 (creativecommons.org/licenses/by/4.0). Đã cắt ngắn và chỉnh âm lượng.","Âm thanh: đồng quê và đêm Việt Nam do kevp888 thu, tiếng bật lửa do Halleck thu (Freesound, CC BY 4.0), đã cắt và lọc. Các âm thanh còn lại là bản thu CC0 trên Freesound.","Hình ảnh: tranh giấy cắt được tạo bằng mô hình AI rồi chỉnh sửa cho trò chơi này.","Phông chữ: Be Vietnam Pro, Phudu và Playpen Sans, giấy phép SIL OFL 1.1."];function Uy(n){const{ui:t,j:e,sound:i}=n,s=dn(e),r=()=>t.sheet.close(),a=O("ol",{class:"list"},wr.slice(1).map((d,f)=>O("li",null,O("button",{type:"button",disabled:f+1>s||f+1===e.chapter,onclick:()=>{r(),n.goto(f+1)}},O("span",{class:"n"},String(f+1)),O("span",null,Fi(d.name)))))),o=(d,f,v)=>{const x=`r-${d.length}-${d.charCodeAt(0)}`;return O("div",{class:"range"},O("label",{for:x},d),O("input",{id:x,type:"range",min:0,max:100,step:5,value:Math.round(f()*100),oninput:m=>{v(+m.target.value/100),i.on||n.toggleSound(!0)}}))},l=O("div",{class:"acts"}),c=()=>l.replaceChildren(O("p",{style:{width:"100%"}},me.sure),we({label:me.yes,main:!0,icon:"again",do:()=>{r(),n.restart()}}),we({label:me.no,do:u})),u=()=>l.replaceChildren(we({label:me.restart,icon:"again",do:c}));u();const h=d=>f=>{e.sound[d]=f,i.volume(e.sound.music,e.sound.place,e.sound.fx),d==="fx"&&i.play("tap")};t.modal(me.menu,a,o(me.music,()=>i.music,h("music")),o(me.place,()=>i.place,h("place")),o(me.fx,()=>i.fx,h("fx")),l,O("p",{class:"fine about"},Ue.disclaimer),O("details",{class:"fine credits"},O("summary",null,me.credits),...Dy.map(d=>O("p",null,d))))}const gf="art/generali.svg";let Ru=null;const vf=()=>Ru??=_i(gf).then(n=>n.text()).then(n=>{const t=new DOMParser().parseFromString(n,"image/svg+xml").documentElement,[,,e,i]=t.getAttribute("viewBox").split(/\s+/).map(Number);return{w:e,h:i,shapes:[...t.querySelectorAll("path,polygon")].map(s=>[new Path2D(s.getAttribute("d")??`M${s.getAttribute("points").trim()}Z`),s.getAttribute("fill")])}}).catch(n=>{throw Ru=null,n});function xf(n,t,e,i,s,r){const a=r/t.w,o=t.h*a,l=o*.72,c=o*.54,u=r+l*2,h=o+c*2,d=i-u,f=new Path2D;f.moveTo(d+1,s+1.5),f.lineTo(i-1.5,s),f.lineTo(i,s+h-1),f.lineTo(d,s+h+.5),f.closePath(),n.save(),n.shadowColor="rgba(20,6,0,.55)",n.shadowBlur=o*.42,n.shadowOffsetX=o*.06,n.shadowOffsetY=o*.16,n.fillStyle="#fdf4df",n.fill(f),n.restore(),n.save(),n.clip(f),n.globalCompositeOperation="multiply",n.globalAlpha=.5,n.drawImage(e,d,s,u,u),n.restore(),n.save(),n.translate(d+l,s+c),n.scale(a,a);for(const[v,x]of t.shapes)n.fillStyle=x,n.fill(v);return n.restore(),{left:d,top:s,w:u,h}}let el=null;const kc=()=>{const n=O("img",{class:"logo",alt:"Generali",width:427.7,height:58.5,draggable:"false"});return el??=_i(gf).then(t=>URL.createObjectURL(new Blob([t],{type:"image/svg+xml"}))),el.then(t=>{n.src=t},()=>{el=null}),n};async function Cu(n){const t=n.book.coverMap.image,e=t.getContext("2d"),i=t.width,s=t.height,[r,a,o,l]=await Promise.all([mr("art/linen.webp"),mr("art/arch.webp"),mr("art/paper.webp"),vf(),...["700 40px Phudu","600 40px Phudu",'600 40px "Be Vietnam Pro"','500 40px "Be Vietnam Pro"'].map(w=>document.fonts.load(w,"Hành trình Như Ý Ngày mai"))]);e.fillStyle="#b63a24",e.fillRect(0,0,i,s),e.globalAlpha=.5,e.globalCompositeOperation="multiply";for(let w=0;w<3;w++)for(let S=0;S<4;S++)e.drawImage(r,w*400,S*400,400,400);e.globalAlpha=1,e.globalCompositeOperation="source-over";const c=e.createLinearGradient(0,0,90,0);c.addColorStop(0,"rgba(50,8,2,.55)"),c.addColorStop(.5,"rgba(50,8,2,.12)"),c.addColorStop(.62,"rgba(255,190,150,.16)"),c.addColorStop(1,"rgba(50,8,2,0)"),e.fillStyle=c,e.fillRect(0,0,90,s);const u=w=>{e.save(),e.translate(-1.5,-2),e.fillStyle=e.strokeStyle="rgba(70,10,2,.6)",w(),e.translate(3,4),e.fillStyle=e.strokeStyle="rgba(255,170,130,.35)",w(),e.translate(-1.5,-2),e.fillStyle=e.strokeStyle="#fbeccb",w(),e.restore()};u(()=>{e.lineWidth=3,e.strokeRect(74,52,i-126,s-104),e.lineWidth=1.5,e.strokeRect(86,64,i-150,s-128)});const h=(i+22)/2;e.textAlign="center",u(()=>{e.font="600 122px Phudu",e.fillText(Ai.name[0],h,226),e.font="700 268px Phudu",e.fillText(Ai.name[1],h,470)}),u(()=>{e.font='500 41px "Be Vietnam Pro"',e.fillText(od,h,556)});const d=212,f=i-190,v=640,x=1262,m=(f-d)/2,g=new Path2D;g.moveTo(d,x),g.lineTo(d,v+m),g.arc((d+f)/2,v+m,m,Math.PI,0),g.lineTo(f,x),g.closePath(),e.save(),e.clip(g),e.drawImage(a,d,v,f-d,x-v),e.shadowColor="rgba(40,8,0,.85)",e.shadowBlur=34,e.shadowOffsetX=9,e.shadowOffsetY=14,e.lineWidth=26,e.strokeStyle="#7d1c0e";const M=new Path2D;M.moveTo(d-13,x+40),M.lineTo(d-13,v+m),M.arc((d+f)/2,v+m,m+13,Math.PI,0),M.lineTo(f+13,x+40),e.stroke(M),e.restore(),u(()=>{e.lineWidth=4,e.stroke(g)}),e.save(),e.lineCap="round",e.shadowColor="rgba(40,8,0,.6)",e.shadowBlur=7,e.shadowOffsetY=4,e.strokeStyle="#fbeccb",e.lineWidth=6,e.beginPath(),e.moveTo((d+f)/2+18,1066),e.bezierCurveTo((d+f)/2-110,1130,(d+f)/2+150,1180,(d+f)/2+20,1262),e.bezierCurveTo(h-40,1330,h-210,1290,h-236,s),e.stroke(),e.restore(),u(()=>{e.font='600 34px "Be Vietnam Pro"',e.textAlign="left",e.fillText(Ue.platform,108,1346)}),xf(e,l,o,i-86,1286,330),n.book.coverMap.needsUpdate=!0}async function Fy(n){const t=async(e,i,s,r,a)=>{const o=await Ki(`art/${e}.webp`),l=o.image,c=new ie(new Pe(r*l.width/Math.max(l.width,l.height),r*l.height/Math.max(l.width,l.height)),Ui(new vi({map:o,transparent:!0,alphaTest:.05}),"lie",{colour:""}));c.rotation.set(-Math.PI/2,0,a),c.position.set(i,-.7,s),c.castShadow=!1;const u=new ie(new Pe(r*1.1,r*1),new Jn({map:_f(),transparent:!0,depthWrite:!1,opacity:.55,color:1838597}));u.rotation.set(-Math.PI/2,0,a),u.position.set(i+.22,-.76,s+.12),n.book.root.add(u,c)};await Promise.all([t("i0",14.6,4.2,3.6,-.3),t("i1",15.6,-2.4,4.4,.16),t("spool",13.7,8.4,2.6,.5),t("i5",-14.8,5.6,4.6,.22),t("i4",-15.6,-1.6,4.2,-.18),t("parcel",14.4,-7.2,3.2,-.2),Oy(n)].map(e=>e.catch(()=>{})))}async function Oy(n){const{day:t,note:e,saying:i}=Ai,s=720,r=1e3,a=O("canvas",{width:s,height:r}),o=a.getContext("2d"),[l]=await Promise.all([mr("art/paper.webp"),document.fonts.load("700 40px Phudu",`7${t}`),document.fonts.load('400 40px "Playpen Sans"',e),document.fonts.load('500 40px "Be Vietnam Pro"',i)]);let c=7;const u=()=>(c=c*16807%2147483647)/2147483647;o.beginPath(),o.moveTo(6,34);for(let S=6;S<s-6;S+=7+u()*9)o.lineTo(S,26+Math.sin(S*.021)*9+u()*13);o.lineTo(s-6,30),o.lineTo(s-9,r-8),o.lineTo(7,r-5),o.closePath(),o.fillStyle="#fbf5e6",o.fill(),o.globalCompositeOperation="source-atop",o.globalAlpha=.55,o.drawImage(l,0,0,r,r),o.globalAlpha=1;const h=o.createLinearGradient(0,20,0,74);h.addColorStop(0,"rgba(255,255,255,.9)"),h.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=h,o.fillRect(0,0,s,74),o.globalCompositeOperation="multiply",o.textAlign="center",o.fillStyle=o.strokeStyle="#1f6a60",o.lineWidth=5,o.strokeRect(46,92,s-92,r-146),o.lineWidth=2,o.strokeRect(57,103,s-114,r-168),o.font="700 500px Phudu",o.fillText("7",s/2-6,552),o.font="700 122px Phudu",o.fillText(t.toLocaleUpperCase("vi"),s/2,708),o.fillRect(150,738,s-300,2.5),o.font='500 28px "Be Vietnam Pro"',o.fillText(i,s/2,788),o.strokeStyle="#d3321c",o.lineCap="round";for(let S=0;S<3;S++){o.globalAlpha=.5,o.lineWidth=9-S*2,o.beginPath();for(let b=-.5;b<6.35;b+=.09){const y=1+(b-3)*.012+Math.sin(b*2+S)*.012,p=s/2+Math.cos(b)*222*y+S*1.6,_=372+Math.sin(b)*226*y+u()*2.2;b<-.45?o.moveTo(p,_):o.lineTo(p,_)}o.stroke()}o.globalAlpha=.92,o.fillStyle="#d3321c",o.save(),o.translate(s/2+4,886),o.rotate(-.05),o.font='400 58px "Playpen Sans"',o.fillText(e,0,0),o.restore();const d=new ui(a);d.colorSpace=Ae,d.anisotropy=4;const f=4.5,v=f*r/s,x=new Pe(f,v,14,18),m=x.attributes.position;for(let S=0;S<m.count;S++){const b=m.getX(S)/f+.5,y=.5-m.getY(S)/v,p=Math.max(0,(b+y-1.42)/.58),_=Math.max(0,.16-y)/.16;m.setZ(S,p*p*.62+_*_*.1*(1+Math.sin(b*9)*.5))}x.computeVertexNormals();const g=new ie(x,Ui(new vi({map:d,transparent:!0,alphaTest:.4,side:qe}),"lie",{colour:""})),M=new ie(new Pe(f*1.2,v*1.16),new Jn({map:_f(),transparent:!0,depthWrite:!1,opacity:.72,color:1838597})),w=new Be;M.position.set(.24,-.26,-.05),w.add(M,g),w.name="saturday",w.rotation.set(-Math.PI/2,0,.1),w.position.set(-5.5,-.7,-2.9),w.visible=!1,n.book.root.add(w),n.book.root.dispatchEvent({type:"dressed"})}let nl=null;function _f(){if(nl)return nl;const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,6,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.55,"rgba(255,255,255,.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),nl=new ui(n)}class ky{mesh;group=new Be;pos;pull=0;constructor(){const t=new Ze,e=28;this.pos=new Ke(new Float32Array(e*2*3),3);const i=[];for(let s=0;s<e-1;s++){const r=s*2;i.push(r,r+2,r+1,r+1,r+2,r+3)}t.setAttribute("position",this.pos),t.setIndex(i),this.mesh=new ie(t,$n({color:13578011,side:qe},"bird")),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.shape(0,0)}shape(t,e){this.pull=t;const i=28,s=3.3,r=.27;for(let a=0;a<i;a++){const o=a/(i-1),l=o*(3.7+t)-1,c=7+Math.max(-1,l<.45?l:.45+(l-.45)*.97),u=l<.1?-.02:l<.75?-.02-.72*((l-.1)/.65)**1.4:-.735+.05*Math.max(0,Math.sin((l-.75)*2.6+.4))*(1-t*.6),h=s+Math.sin(l*1.1)*.12+Math.max(0,l-.6)*.13+Math.sin(e*1.3+l*2)*.012,d=a===i-1?.26:0;this.pos.setXYZ(a*2,h-r,u,c-(a===i-1,0)),this.pos.setXYZ(a*2+1,h+r,u+.01,c-d)}this.pos.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}}const By=(n,t)=>{const{ui:e,stage:i,book:s,atlas:r}=n,a=new ky;i.scene.add(a.group),s.open(0),s.rise(0),r.up=0,i.shadows(1);const o=(y=.6)=>n.look({x:5.75,y:.3,z:1.15,w:13,d:17.2,h:.4,pitch:63,yaw:4,free:[0,0]},{x:5.75,y:.3,w:11.9,...innerWidth/innerHeight>.52?{z:1.75,d:17.7}:{z:.7,d:15.4},h:.4,pitch:68,yaw:0,free:[0,0]},y);n.sky.to("cover",0),n.bird.root.visible=!1;let l=!1,c=0;const u=()=>n.whole?e.hide():e.show({key:"wait",tone:"first",ask:me.loading}),h=async()=>{u();try{await n.prepare()}catch{return t()&&e.show({key:"broken",tone:"first",ask:me.weak,actions:[{label:me.retry,main:!0,id:"retry",do:()=>{v()}}]}),!1}return t()&&u(),t()},d=i.every((y,p)=>{l||a.shape(c,i.calm?0:p)}),f=async y=>{if(l)return;l=!0,y!==n.sound.on&&n.toggleSound(y),u(),e.unpin(),e.layer.replaceChildren(),e.top=0,y&&await n.sound.ready(.6),n.sound.play("ribbon");const p=c;await n.tween(.7,_=>{a.shape(p+(1.5-p)*_,0),i.shadows(.05)},Re.inOut),t()&&await v()},v=async()=>{if(!await h())return;i.safe={top:40,left:20,right:20,bottom:30},n.look({x:0,z:.1,w:24.5,d:15.5,pitch:47,free:[0,0]},{x:0,z:0,w:14,d:15,pitch:52,free:[0,0]},1.5),n.sky.to("noon",2.6),n.sound.play("open");const y=i.sun.shadow;y.intensity=.34,n.tween(.8,p=>{a.group.position.y=-p*.5,a.group.position.x=-3.3*p,a.mesh.scale.z=1},Re.inOut,.35).then(()=>{a.group.visible=!1}),await n.tween(1.75,p=>{s.open(p),i.shadows(.05)},Re.inOut),t()&&(n.sound.play("unfold"),n.tween(1.8,p=>{y.intensity=.34+.66*p},Re.inOut),await r.unfold(2.5),t()&&(n.opened=!0,n.bird.put(.05,.1,7.05,0),n.sound.play("wing"),await n.bird.go(-.9,1.5,4.4,1.3),t()&&await n.goto(1)))},x=O("button",{type:"button",class:"pull","aria-label":Ai.pull},O("span",null,Ai.pull));let m=0,g=-1,M=!1;x.addEventListener("pointerdown",y=>{m=y.clientY,g=y.pointerId,M=!1,x.setPointerCapture(g),n.sound.play("tap")}),x.addEventListener("pointermove",y=>{if(y.pointerId!==g||l)return;const p=Math.max(0,(y.clientY-m)/i.unit);p>.08&&(M=!0),c=Math.min(1.5,p),i.shadows(.05),c>.7&&f(!0)}),x.addEventListener("pointerup",()=>{g=-1,l||n.tween(.3,y=>{c*=1-y})}),x.addEventListener("click",()=>{(!M||c>.3)&&f(!0)}),e.pin("pull",x,()=>[3.55,-.6,8.75+c]);const w=O("p",{class:"legal"},Ue.disclaimer);e.layer.append(w),e.show({key:"cover",tone:"first",lead:ol.when,ask:ol.what,hint:Ai.invite,actions:[{label:Ai.start,main:!0,do:()=>{f(!0)},id:"open"},{label:Ai.quiet,do:()=>{f(!1)},id:"quiet"}]});const S=y=>{const p=s.root.getObjectByName("saturday");p&&(p.visible=y&&!e.tall&&!e.low)},b=()=>{e.top=e.tall?w.offsetHeight:0,e.layout(),o(0),S(!0)};return b(),addEventListener("resize",b),s.root.addEventListener("dressed",b),()=>{i.sun.shadow.intensity=1,d(),removeEventListener("resize",b),s.root.removeEventListener("dressed",b),S(!1),a.group.removeFromParent()}},zy=(()=>{const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.6,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new ui(n)})();function Ua(n,t,e,i,s,r,a=16777215,o=1){const l=new ie(new Pe(1,1),new Jn({map:zy,transparent:!0,depthWrite:!1,opacity:0,color:a}));l.position.set(t,e,i),l.renderOrder=7,n.stage.scene.add(l),n.tween(1.5,c=>{l.scale.setScalar(s*(.3+c*.9)),l.position.y=e+c*o,l.position.x=t+c*.35,l.material.opacity=Math.sin(Math.PI*Math.min(1,c*1.05))*.8},Re.out,r).then(()=>{l.removeFromParent(),l.geometry.dispose()})}function Gy(n,t,e,i){const s=new Lc(.94,1,56);s.rotateX(-Math.PI/2);const r=new ie(s,new Jn({color:16121844,transparent:!0,opacity:0,depthWrite:!1}));r.position.set(t,n.relief.top(t,e)+.06,e),r.renderOrder=7,n.stage.scene.add(r),n.tween(1.7,a=>{r.scale.set(.2+a*1.9,1,(.2+a*1.9)*.8),r.material.opacity=(1-a)*.9},Re.out,i).then(()=>{r.removeFromParent(),s.dispose()})}const Pu=new WeakMap;function bn(n){const t=Pu.get(n)??new Map;Pu.set(n,t);for(const[e,i]of n.atlas.stands){if(!(i.piece.art==="balloon"||i.piece.art==="kite"||i.piece.art==="lanternred"&&(i.piece.lift??0)>0)||t.has(e))continue;const r=i.piece.lift??0,a=i.x*3;t.set(e,n.stage.every((o,l)=>{n.stage.calm||i.dead||i.hinge<.5||(i.piece.lift=r+Math.sin(l*.9+a)*(i.piece.art==="lanternred"?.02:.09),i.put(),i.mesh.rotation.z=Math.sin(l*.8+a)*(i.piece.art==="lanternred"?.05:.03))}))}for(const[e,i]of t)n.atlas.stands.has(e)||(i(),t.delete(e))}async function Hy(n,t,e){const i=n.atlas.stands.get(t);if(!i||(await i.ready,n.sound.play(["w_travel","w_new","w_career","w_project","w_self","w_people"][e]),n.stage.calm))return;const s=i.piece.x,r=i.piece.z;if(e===0){for(let a=0;a<6;a++)Ua(n,s-.55-a*.02,1,r+.1,.5,.25+a*.22);await n.tween(1.5,a=>{i.x=s+1.5*(1-a),i.z=r-.35*(1-a),i.put(),i.mesh.position.y+=Math.abs(Math.sin(a*26))*.018,n.stage.shadows(.05)},Re.out)}if(e===1){for(let a=0;a<3;a++)Ua(n,s,.4,r+.2,.5,.05+a*.1,16767392,.2);await n.tween(2.2,a=>{i.piece.lift=.12+Math.sin(a*Math.PI*.5)*1.1-Math.max(0,a-.55)*1.4*.6,i.put(),i.mesh.rotation.z=Math.sin(a*7)*.07*(1-a),n.stage.shadows(.05)},Re.inOut),i.piece.lift=.5,i.put()}if(e===2)for(let a=1;a<=5;a++)await n.tween(.24,o=>{i.u.uClip.value.set(0,(a-1+o)/5,0,0),n.stage.shadows(.05)});if(e===3&&(await n.tween(1.5,a=>{i.mesh.scale.x=i.w*Math.cos(a*Math.PI*4*(1-a*.5)),i.mesh.rotation.z=Math.sin(a*20)*.05*(1-a),n.stage.shadows(.05)},Re.out),i.put()),e===4){for(let a=0;a<4;a++)Gy(n,s,r+.2,a*.32);await n.tween(1.8,a=>{i.mesh.rotation.x=-.27+Math.sin(a*10)*.05*(1-a),n.stage.shadows(.05)}),i.put()}if(e===5){for(let a=0;a<5;a++)Ua(n,s-.6+a*.3,1.15,r+.1,.42,.15+a*.16,16760922,.15);await n.tween(1.8,a=>{i.mesh.rotation.z=Math.sin(a*14)*.06*(1-a),n.stage.shadows(.05)}),i.put()}e===2&&i.u.uClip.value.set(0,1,0,0),bn(n)}function Hr(n,t=1){const{j:e,atlas:i,ui:s}=n,r=Mp(e),a=e.chapter;if(!r||e.finds.includes(a))return()=>{};const[o,l,c,u]=r,h=i.add({id:"x:cat",art:"cat",x:o,z:l,h:c,lift:u,soak:1});h.stand(1,.7,t);let d=!1;const f=O("button",{type:"button",class:"spotcat","aria-label":me.catHere,onclick:()=>{v()}});s.pin("cat",f,()=>[o,h.y+c*.5,l]);async function v(){d||!hp(e,a)||(d=!0,s.unpin("cat"),n.sound.play("cat"),s.note(me.cat[Math.min(4,e.finds.length-1)],2.4),Ua(n,o,h.y+.1,l+.1,.4,0,16769720,.3),await h.hop(o+.5,l-.5,.5,.9),i.drop("x:cat",.35))}return()=>{d=!0,s.unpin("cat"),i.stands.has("x:cat")&&i.drop("x:cat",.3)}}const Vy=(n,t)=>{const{ui:e,j:i,atlas:s,stage:r}=n,a=[[-6.95,3.7,-4.75],[7,2.7,-3.2],[7.6,3.15,3.05]],o=[{x:-6.2,y:1.2,z:-2.6,w:9.4,d:7.4,h:2.5,pitch:38,yaw:-5},{x:6.7,z:-1.6,w:9,d:5.2,pitch:35,yaw:5},{x:6.5,z:3.2,w:8.4,d:4.8,pitch:36,yaw:4}],l=["hill","street","yard"];let c=-1;n.mood(1),n.refresh();const u={x:.1,z:-.35,w:21.6,d:12.4,h:1.2,pitch:44,free:[2,1.4]},h=()=>innerWidth/innerHeight>.65,d=(M=1.1)=>n.look(u,h()?{x:.5,z:-.4,w:15.6,d:12.2,pitch:50,free:[3,2]}:{x:3.7,z:-.55,w:9,d:12.4,h:2.4,pitch:60,free:[10,2.4]},M),f=Hn.places.map((M,w)=>e.sign(M.name,{do:()=>v(w),pressed:i.region===w}));f.forEach((M,w)=>e.pin(`p${w}`,M,()=>a[w],{edge:!0})),e.tall&&!h()&&i.region<0&&!r.calm?(n.look(u,{x:-4.6,z:-.55,w:9,d:12.4,h:2.4,pitch:60,free:[10,2.4]},.8),n.wait(1.5).then(()=>{t()&&c<0&&!r.panX&&d(1.9)})):d(),e.show({lead:Hn.lead,ask:Hn.ask,hint:Hn.hint,actions:i.region>=0?[{label:Ps.next,main:!0,do:()=>{n.next()},id:"next"}]:[]}),n.ontap=(M,w)=>{let S=-1,b=Math.max(90,r.unit*2.1);br.forEach(([y,p],_)=>{const R=r.screen(y+[-.7,1,.7][_],.9,p+[-1.4,-.6,-.4][_]),E=Math.hypot(R.x-M,R.y-w);E<b&&(b=E,S=_)}),S>=0&&S!==c&&v(S)};function v(M){c=M,f.forEach((y,p)=>y.setAttribute("aria-pressed",String(p===M)));const[w,S]=br[M];s.ink("peek",{x:w+[-.7,1,.7][M],z:S+[-1.4,-.6,-.4][M],r:1.7,k:.9},2.2),s.ink("mark",{x:[-7,7,7.7][M],z:[-4.7,-3.3,3][M],r:[1.7,2.1,1.9][M],k:.9},1.7),n.look(o[M],{...o[M],w:8.4,d:7.4,pitch:42},.75),n.sound.play("tap"),n.sound.mix({piece:"day",level:.3,places:{[l[M]]:1,river:.15}},.9),M===1&&n.wait(.7).then(()=>{t()&&c===1&&n.sound.play("bell",.55)}),n.bird.go(w+.3,1.5+(M?0:.8),S-.3,.9),n.sound.play("wing",.6);const b=s.stands.get(["b6","b13","b17"][M]);b&&!r.calm&&n.tween(.9,y=>{b.mesh.rotation.z=Math.sin(y*9)*.05*(1-y),r.shadows(.05)}),e.show({key:`peek${M}`,ask:Hn.places[M].name,name:!0,hint:Hn.places[M].line,actions:[{label:Hn.go,main:!0,do:()=>{x()},id:"go"}]})}async function x(){if(c<0)return;const M=c;c=-1,n.ontap=void 0,ap(i,M),e.hide(),e.unpin(),e.progress(1,dn(i)),n.sound.mix({piece:"day",level:.72,places:{[l[M]]:.45,river:.45}},1.6),n.look({x:[-2.6,3,3.2][M],z:2,w:13,d:8.4,pitch:41},{x:[-3.2,3.2,3.4][M],z:2.2,w:9,d:9.4,pitch:46},1);const w=n.wait(4.4);n.wait(.6).then(()=>{t()&&e.note(Hn.after,9,{low:!0})}),n.bird.put(0,.7,7,3.1),await n.trail("t1",["way0","way1","home"],2.7),await w,t()&&await n.next()}const m=Hr(n,1.6),g=()=>{c<0&&n.ontap&&d(0)};return addEventListener("resize",g),()=>{removeEventListener("resize",g),s.ink("peek",null),s.ink("mark",null),m()}},Wy=(n,t)=>{const{ui:e,j:i,stage:s}=n;let r=-1,a=!1;n.mood(2,1.6),n.refresh({without:["t2","river"]}).then(()=>{t()&&bn(n)}),n.bird.go(1.2,1.3,-1.6,1.4);const o=O("div",{class:"mobile",role:"group","aria-label":Tn.ask}),l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.setAttribute("class","cordlay"),l.innerHTML="<path/>";const c=l.firstElementChild,u=vn.map((b,y)=>{const p=O("img",{alt:"",draggable:"false"});return Sn(`art/${Us[y]}.webp`).then(_=>{p.src=_}),O("button",{type:"button",class:`charm c${y}`,"aria-label":Mn.dream(b.name,b.wish)},O("i"),O("span",{class:"fig"},p),O("b",null,Fi(b.name)))});o.append(...u),e.layer.append(o,l);const h=Tn.slots.map((b,y)=>{const p=O("button",{type:"button",class:"plot",onclick:()=>m(y)},O("i"),O("span",null,O("b",null,b.name)," ",O("small")));return e.pin(`s${y}`,p,()=>[xn[y][0],n.relief.top(...xn[y])+.02,xn[y][1]+.15]),p}),d=(b=1)=>{const y=e.tall,p=!y&&innerHeight<=640;e.top=y?o.offsetHeight-(innerHeight<600?64:56):e.low?o.offsetHeight-(innerHeight>350?38:50):p?120:148,e.bottom=e.low?54:p?26:!y||innerHeight>=860?0:innerHeight<600?32:44,e.layout(),n.look(e.low?{x:.35,z:-1.6,w:9,d:6.3,h:.1,pitch:44,free:[3,2]}:{x:.35,z:-1.55,w:11.5,d:8.6,h:.8,pitch:46,free:[3,2]},{x:.3,z:-1.9,w:8.9,d:7.4,pitch:52,free:[2,2]},b)},f=()=>{u.forEach((y,p)=>{const _=i.dreams.indexOf(p);y.classList.toggle("away",_>=0),y.disabled=_>=0,y.setAttribute("aria-pressed",String(r===p))}),h.forEach((y,p)=>{const _=i.dreams[p],{name:R,note:E}=Tn.slots[p];y.classList.toggle("full",_>=0),y.classList.toggle("want",r>=0&&_<0),y.querySelector("small").textContent=_>=0?vn[_].name:E,y.setAttribute("aria-label",_>=0?Mn.plotFull(R,vn[_].name):Mn.plotFree(R,E))}),e.think(r>=0?vn[r].wish:null);const b=i.dreams.filter(y=>y<0).length;return e.acts(b?[]:[{label:Tn.next,main:!0,do:()=>{M()},id:"next"}]),e.progress(2,dn(i)),b};async function v(b,y){r=-1;const p=i.dreams[b];if(!oh(i,b,y)){f();return}n.sound.play(p>=0?"lift":"place");const _=f(),R=n.refresh({without:["t2","river"]}),[E,P]=xn[b];n.bird.go(E+.9,1.9,P-.2,.8),e.hint(`${vn[y].set} ${Tn.left[_]}`),Hy(n,`dream${b}`,y),await R,t()&&bn(n)}function x(b){const y=i.dreams[b];y<0||(oh(i,b,-1),n.sound.play("lift"),n.refresh({without:["t2","river"]}),r=y,f(),e.hint(Tn.move),u[y].focus({preventScroll:!0}))}function m(b){a||(r>=0?v(b,r):i.dreams[b]>=0?x(b):(n.sound.play("no",.5),e.hint(Tn.first)))}u.forEach((b,y)=>{let p=-1,_=0,R=0,E=!1;b.addEventListener("pointerdown",U=>{b.disabled||a||(p=U.pointerId,_=U.clientX,R=U.clientY,E=!1,b.setPointerCapture(p))}),b.addEventListener("pointermove",U=>{if(U.pointerId!==p)return;const C=U.clientX-_,F=U.clientY-R;if(!E&&Math.hypot(C,F)<9)return;E||(E=!0,b.classList.add("drag"),n.sound.play("pick"),e.think(vn[y].wish),h.forEach((V,G)=>V.classList.toggle("want",i.dreams[G]<0))),b.style.setProperty("--x",`${C}px`),b.style.setProperty("--y",`${F}px`);const k=b.getBoundingClientRect(),W=k.left+k.width/2-C;c.setAttribute("d",`M${W} 0 Q${(W+U.clientX)/2+C*.1} ${k.top*.7} ${k.left+k.width/2} ${k.top+12}`);const I=g(U.clientX,U.clientY);h.forEach((V,G)=>V.classList.toggle("over",G===I))});const P=U=>{if(U.pointerId===p&&(p=-1,b.classList.remove("drag"),b.style.removeProperty("--x"),b.style.removeProperty("--y"),c.setAttribute("d",""),h.forEach(C=>C.classList.remove("over")),E)){const C=g(U.clientX,U.clientY);C>=0&&U.type==="pointerup"?v(C,y):(n.sound.play("no",.4),f())}};b.addEventListener("pointerup",P),b.addEventListener("pointercancel",P),b.addEventListener("click",()=>{if(E){E=!1;return}r=r===y?-1:y,n.sound.play("pick"),f(),e.hint(r>=0?Tn.when:Tn.hint)})});const g=(b,y)=>{let p=-1,_=e.tall||e.low?96:130;return xn.forEach(([R,E],P)=>{const U=s.screen(R,.5,E),C=Math.hypot(U.x-b,U.y-y);C<_&&(_=C,p=P)}),p};n.ontap=(b,y)=>{if(r<0)return;const p=g(b,y);p>=0&&m(p)};async function M(){a||(a=!0,e.hide(),e.unpin(),o.classList.add("gone"),e.top=e.bottom=0,e.layout(),n.look({x:-.4,z:-1.2,w:15,d:8.4,pitch:43},{x:.2,z:-1.4,w:10,d:9.5,pitch:50},1),await n.trail("t2",["river"],2.6),t()&&(await n.wait(.5),t()&&await n.next()))}e.show({ask:Tn.ask,hint:Tn.hint}),d(1.1),f();const w=()=>d(0);addEventListener("resize",w);const S=Hr(n,1.4);return()=>{removeEventListener("resize",w),e.top=e.bottom=0,S()}},ro=["compass","camera","planner","tools","photo","keepsake"],Xy=(n,t)=>{const{ui:e,j:i}=n;let s=!1;n.mood(3,1.2),n.refresh(),n.look({x:0,z:24,y:-.7,w:16,d:12,h:0,pitch:84,free:[0,0]},{x:0,z:24,y:-.7,w:9,d:15,h:0,pitch:84,free:[0,0]},.95),n.bird.root.visible=!1;const r=O("div",{class:"pack"}),a=O("img",{alt:"",draggable:"false"}),o=O("div",{class:"case"},a),l=O("p",{class:"memo"},Mi.memo);Sn("art/case.webp").then(y=>{a.src=y});const c=[0,1,2].map(y=>O("span",{class:"cell","data-s":y}));o.append(...c),r.append(o,l);const u=Pi.map((y,p)=>{const _=O("img",{alt:"",draggable:"false"});Sn(`art/i${p}.webp`).then(E=>{_.src=E});const R=O("button",{type:"button",class:`thing k${p}`},O("span",{class:"fig"},_,p===0?O("i",{class:"needle"}):null),O("b",null,Fi(y.name)));return r.append(R),R}),h=O("img",{alt:"",draggable:"false"}),d=O("div",{class:"case lid","aria-hidden":"true"},h,O("span",null,ol.when));r.append(d),Sn("art/lid.webp").then(y=>{h.src=y}).catch(()=>{}),e.layer.append(r);const f=O("div",{class:"flash"});e.layer.append(f);let v=[],x=[];const m=()=>{const y=e.tall,p=e.stage.safe,_=y?0:p.left,R=innerWidth-_-(y||p.right<=14?0:p.right),E=innerHeight-(y?p.bottom:p.bottom-14),P=p.top+10,U=y?Math.min(R*.95,520):Math.min(R*.8,900,(E-P)*1.32),C=U*.3336,F=_+R/2,k=y?Math.min(E-C*.62-(innerHeight>640?44:2),P+(E-P)*.78+(innerHeight>640?0:60)):E-C*.72-18;d.style.cssText=o.style.cssText=`left:${F}px;top:${k}px;width:${U}px;height:${C}px`,r.style.transformOrigin=`${F}px ${k}px`,x=[0,1,2].map(K=>({x:F+(K-1)*U*.292,y:k-C*.1,s:U*(y?.25:.225)})),c.forEach((K,lt)=>{K.style.cssText=`left:${50+(lt-1)*29.2}%;top:40%`});const W=k-C/2-P,I=innerHeight<520?6:3,V=6/I,G=Math.min(R/(I+.35),W/V-(y?16:I>3?26:36),y?132:190,y||I>3?R:(R/2-20)/1.8);v=u.map((K,lt)=>{const ut=lt%I,At=Math.floor(lt/I);return{x:F+(ut-(I-1)/2)*Math.min(Math.max(G*(y||I>3?1.14:1.55),y?112:0),R/(I+.15),y||I>3?R:R/2-20-G*.76)+(y||I>3?0:(At?1:-1)*G*.26),y:P+W*(At+.5)/V+(I>3?0:(ut===1?1:-1)*G*.05),s:G,r:[-7,5,4,-4,6,-5][lt]}}),l.style.cssText=y?`left:${F+U*.22}px;top:${k+C*.56}px`:`left:${Math.min(F+U*.43,_+R-126)}px;top:${k+C*.22}px`,g()},g=()=>{const y=i.bag.filter(p=>p>=0).length;return u.forEach((p,_)=>{const R=i.bag.indexOf(_),E=R>=0?x[R]:v[_];p.style.setProperty("--px",`${E.x}px`),p.style.setProperty("--py",`${E.y}px`),p.style.setProperty("--s",`${E.s}px`),p.style.setProperty("--r",`${R>=0?[-3,2,4][R]:v[_].r}deg`),p.classList.toggle("in",R>=0),p.setAttribute("aria-pressed",String(R>=0)),p.setAttribute("aria-label",`${Pi[_].name}. ${Pi[_].why} ${R>=0?Mn.packed(R+1):Mn.loose}`)}),c.forEach((p,_)=>p.classList.toggle("empty",i.bag[_]<0)),e.acts(y===3?[{label:Mi.next,main:!0,do:()=>{S()},id:"next"}]:[]),e.progress(3,dn(i)),y};function M(y,p){if(s)return;const _=i.bag.indexOf(y);if(_>=0&&p===void 0){zi(i,_,-1),n.sound.play("unpack"),g(),e.think(null),e.hint(Mi.hint);return}if(_>=0){if(p>=0&&p!==_){const P=i.bag[p];zi(i,_,-1),P>=0&&zi(i,p,-1),zi(i,p,y),P>=0&&zi(i,_,P),n.sound.play("pack")}g();return}let R=p!==void 0&&p>=0&&i.bag[p]<0?p:i.bag.indexOf(-1);if(p!==void 0&&p>=0&&i.bag[p]>=0&&(zi(i,p,-1),R=p),R<0){n.sound.play("full",.7),o.classList.remove("shake"),o.offsetWidth,o.classList.add("shake"),e.think(null),e.hint(Mi.full);return}zi(i,R,y),n.sound.play("pack",.7),setTimeout(()=>n.sound.play(ro[y]),90),y===1&&!n.stage.calm&&(f.classList.remove("go"),f.offsetWidth,f.classList.add("go")),u[y].classList.remove("act"),u[y].offsetWidth,u[y].classList.add("act");const E=g();e.hint(E===3?Mi.ready:Pi[y].why)}u.forEach((y,p)=>{let _=-1,R=0,E=0,P=!1;y.addEventListener("pointerdown",C=>{s||(_=C.pointerId,R=C.clientX,E=C.clientY,P=!1,y.setPointerCapture(_))}),y.addEventListener("pointermove",C=>{if(C.pointerId!==_)return;const F=C.clientX-R,k=C.clientY-E;if(!P&&Math.hypot(F,k)<9)return;P||(P=!0,y.classList.add("drag"),n.sound.play("pick")),y.style.setProperty("--x",`${F}px`),y.style.setProperty("--y",`${k}px`);const W=w(C.clientX,C.clientY);c.forEach((I,V)=>I.classList.toggle("over",V===W))});const U=C=>{if(C.pointerId!==_||(_=-1,y.classList.remove("drag"),y.style.removeProperty("--x"),y.style.removeProperty("--y"),c.forEach(I=>I.classList.remove("over")),!P||C.type!=="pointerup"))return;const F=w(C.clientX,C.clientY),k=o.getBoundingClientRect();C.clientX>k.left-20&&C.clientX<k.right+20&&C.clientY>k.top-30&&C.clientY<k.bottom+20?M(p,F>=0?F:void 0):i.bag.includes(p)&&M(p)};y.addEventListener("pointerup",U),y.addEventListener("pointercancel",U),y.addEventListener("click",()=>{if(P){P=!1;return}M(p)})});const w=(y,p)=>x.findIndex(_=>Math.abs(_.x-y)<_.s*.62&&Math.abs(_.y-p)<_.s*.8);async function S(){s||(s=!0,e.hide(),r.classList.add("shut"),await n.wait(.36),t()&&(n.sound.play("close"),await n.wait(.34),t()&&(r.classList.add("off"),n.sound.play("thread",.8),n.look({x:0,z:0,w:22,d:13,pitch:48},{x:0,z:0,w:14,d:15,pitch:48},.72),await n.wait(.7),t()&&await n.next())))}e.show({lead:Mi.lead,ask:Mi.ask,hint:Mi.hint}),m(),addEventListener("resize",m);const b=new ResizeObserver(m);return b.observe(e.slip),()=>{removeEventListener("resize",m),b.disconnect(),n.bird.root.visible=!0}},yf=["không","một","hai","ba","bốn","năm"],Mf=n=>n[0].toLocaleUpperCase("vi")+n.slice(1),Bc=n=>n[0].toLocaleLowerCase("vi")+n.slice(1),$y=n=>["dai","thac","san","pho"].includes(n)?Er[n]:Bc(Er[n]),Za=n=>Bc(cd[n]),zc=(n,t="bạn")=>vn[n].kept.replace("@",t);function qy(n){const t=[...n.includes(0)?["tìm một lối đi có mái che"]:[],...n.includes(3)?["treo tranh ngay tại bến"]:[]];return`Mưa vẫn chưa ngớt. Bạn có thể đợi thêm một chút${t.length?` hoặc ${t.join(", hoặc ")}`:" rồi hãy đưa tranh đi"}.`}const Yy=(n,t)=>n==="wet"?qy(t):wp[n],Lu=n=>`${kr[0].blocked} ${n.includes(3)?"Có lẽ bộ đồ nghề sẽ giúp được.":"Bạn thử tìm một lối khác nhé."}`,Ja=(n,t)=>`${Pi[n].name}: ${t[n]}.`;function Ky(n,t){return`${Er[n]}: ${t.length?`${t.map(e=>`${Za(e.who)} còn cách ${e.short} chặng`).join(", ")}.`:rr.all}`}function ec(n){const t=Xe.zones.map(s=>s.place),e=Math.max(...n),i=n.flatMap((s,r)=>s?[]:[t[r]]);return e===5?`Cả năm ngọn đèn đều ở ${t[n.indexOf(5)]}. Có những tối chỉ cần như vậy.`:i.length?`${i[0]} nghỉ một tối cũng không sao.`:e===2?"Nơi nào cũng có đèn. Buổi tối được chia thật đều.":`${Mf(yf[e])} ngọn đèn ở ${t[n.indexOf(e)]}, và nơi nào cũng còn chút ánh sáng.`}const Zy={dai:"Nắng cuối ngày trên Đài Gió",thac:"Thác Trong, sau màn nước",lau:"Đồi lau trắng buổi chiều",nhasan:"Chén trà nóng ở nhà sàn",hien:"Tranh treo dưới hiên quán",xuong:"Xưởng sáng đèn lúc năm giờ",tuong:"Bức tường thành màn ảnh",nhacho:"Phòng tranh ở bến đò",san:"Buổi hẹn ở Sân Phượng",dinh:"Ba người ở sân đình",ben:"Chờ nước rút ở bến đò",cauda:"Gặp nhau giữa cầu đá",quan:"Ba chiếc ghế ở quán đầu phố",nhacu:"Nhà cũ sáng đèn",truong:"Trước cổng trường cũ"},Jy=["Buổi tối trên Đồi Gió","Phố Xưởng lên đèn","Đèn lồng ở Sân Phượng"],Sf=n=>[Zy[fn(n)?.place??"dai"],vn[Math.max(0,n.dreams[0])].photo,Jy[n.energy.indexOf(Math.max(...n.energy))]],Ln="Chiều qua, nhờ",qi="ba người ở ba nơi vẫn gặp được nhau.",Qy={hill:["Chiều qua, khi lối cũ bị chặn, chiếc la bàn đã chỉ cho bạn một con đường khác.",`${Ln} nhìn thật kỹ, bạn đã tìm thấy một lối đi sau màn nước.`,`${Ln} sắp xếp lại thời gian, bạn vẫn tới nơi trước khi trời tối.`,"Chiều qua, bạn đã tự tay sửa lại cây cầu để đi tiếp.",`${Ln} mang theo một tấm ảnh, bạn đã được người lạ chỉ đường.`,"Chiều qua, một trang ghi chép cũ đã dẫn bạn qua rừng tre."],plan:["Chiều qua, bạn đã tìm được một con đường để những bức tranh không bị ướt.","Chiều qua, cả phố mất điện, vậy mà bạn vẫn có cách để mọi người cùng xem tranh.",`${Ln} sắp xếp lại từng việc, bạn vẫn kịp mở cửa đón khách.`,"Chiều qua, bạn đã tự dựng một chỗ treo tranh, không phải mang tranh đi dưới mưa.",`${Ln} có người nhà giúp một tay, bạn vẫn kịp mở cửa đón khách.`,"Chiều qua, mấy ngọn đèn dầu cất từ lâu đã giúp xưởng sáng trở lại."],meet:[`${Ln} một lối tắt, ${qi}`,`${Ln} nhìn ra cây cầu phao, ${qi}`,`${Ln} hẹn sớm hơn một chút, ${qi}`,`${Ln} con đò nhỏ được sửa lại, ${qi}`,`${Ln} nhớ ra nhà cũ, ${qi}`,`${Ln} nhớ ra trường cũ, ${qi}`]};function jy(n){const t=n.trip,e=t?td(t):-1;return t?e>=0?Qy[t.mode][e]:t.mode==="hill"?"Chiều qua, khi lối cũ bị chặn, bạn đã tự tìm cho mình một lối khác.":t.mode==="plan"?"Chiều qua, bạn đã đợi mưa ngớt để những bức tranh không bị ướt.":t.pickup?`Chiều qua, bạn đã đi đón ${Za(t.pickup)} để không ai phải lỡ hẹn.`:`Chiều qua, nước lên, đò ngừng chạy, vậy mà ${qi}`:""}const tM=n=>`Mưa vẫn rơi ngoài kia, còn ${zc(n.dreams[Math.max(0,n.shelter)])} vẫn bình yên.`,Gc=n=>[n.includes(0)?"Mình sẽ đi một chuyến, dù chỉ nửa ngày.":n.includes(1)?"Mình sẽ thử một việc từng ngại bắt đầu.":"Mỗi tháng, mình sẽ tới một nơi chưa từng tới.",n.includes(3)?"Mỗi tối, mình dành nửa giờ cho dự án riêng.":n.includes(2)?"Mình sẽ học thêm một kỹ năng trước mùa tới.":"Mình sẽ làm xong một việc còn dang dở.",n.includes(5)?"Mỗi tuần, mình sẽ ăn cơm cùng người thân.":n.includes(4)?"Mệt thì mình nghỉ, và nói cho người thân biết.":"Mình sẽ gọi về nhà, không đợi ai phải nhắc."],Hc=n=>n.pledge===$e?n.own:Gc(n.dreams)[Math.max(0,n.pledge)],eM=[["Bạn vẫn tìm thấy một con đường khi lối cũ khép lại.","Bạn đi thật xa, rồi mang về một điều gì đó của riêng mình.","Bạn thích đi xa, và luôn có chuyện để kể cho người ở nhà."],["Bạn không ngại đi lối mới để làm xong điều đã bắt đầu.","Bạn biết cách biến những điều còn dang dở thành một khởi đầu.","Những gì bạn làm ra luôn có chỗ cho nhiều người."],["Với bạn, chuyến đi nào cũng vui hơn khi có người đi cùng.","Bạn thường là người kê thêm ghế để ai cũng có chỗ ngồi lại.","Trong những dự định của bạn, luôn có chỗ cho người mình thương."]];function ao(n){const t=id(n),[e,i]=mc(n);return eM[e][t[e]-t[i]>=30?e:i]}const nM=(n,t)=>n==="thac"?"Nhờ nhìn thật kỹ qua ống kính, bạn tìm thấy Thác Trong, nơi chưa có trên bản đồ nào.":n==="nhasan"?"Bạn dừng chân ở nhà sàn, uống một chén trà nóng và ngắm mây trôi.":n==="lau"?t===5?"Nhờ một trang trong sổ lưu niệm, bạn băng qua rừng tre và gặp cả sườn đồi lau nở trắng.":"Bạn dừng chân giữa đồi lau, khi cả sườn đồi đang trắng lên trong nắng chiều.":["Nhờ chiếc la bàn, bạn vẫn kịp lên Đài Gió ngắm nắng cuối ngày.","","Nhờ sắp xếp lại thời gian, bạn vẫn kịp lên Đài Gió ngắm nắng cuối ngày.","Bạn tự tay sửa lại cây cầu treo và vẫn kịp lên Đài Gió.","Nhờ tấm ảnh gia đình, bạn được người trên nhà sàn chỉ đường và vẫn kịp lên Đài Gió.","Nhờ một trang trong sổ lưu niệm, bạn băng qua rừng tre và vẫn kịp lên Đài Gió."][t]||"Bạn tự tìm lối đi và vẫn kịp lên Đài Gió.",iM=(n,t,e)=>{if(t==="nhacho")return"Bạn tự tay dựng vách, biến nhà chờ ở bến đò thành phòng tranh đầu tiên của mình.";if(t==="tuong")return"Giữa lúc cả phố mất điện, bạn chiếu ảnh lên tường và vẫn có buổi trưng bày đầu tiên.";const i=t==="xuong"?"về xưởng":"sang hiên quán";return[`Nhờ chiếc la bàn, bạn vẫn kịp đưa tranh ${i} cho buổi trưng bày đầu tiên.`,"",`Nhờ sắp xếp lại từng việc, bạn đưa tranh ${i} và vẫn kịp mở buổi trưng bày đầu tiên.`,"",`Bạn đưa tranh ${i}, người nhà ra mở cửa giúp, và buổi trưng bày đầu tiên vẫn kịp giờ.`,"Nhờ mấy ngọn đèn dầu cất từ lâu, xưởng vẫn sáng cho buổi trưng bày đầu tiên."][e]||`Bạn đợi mưa ngớt rồi đưa tranh ${i}, và buổi trưng bày đầu tiên vẫn kịp mở cửa.`},sM=(n,t,e)=>{const i=[n.guide?`chỉ lối tắt cho ${Za(n.guide)}`:"chỉ một lối tắt","tìm ra cây cầu phao","hẹn mọi người sớm hơn","sửa lại con đò nhỏ",t==="nhacu"?"":"nhớ ra lối đi qua nhà cũ",t==="truong"?"":"nhớ ra lối đi qua trường cũ"][e]??"",s=[i,n.pickup?`đi đón ${Za(n.pickup)}`:""].filter(Boolean);return`Bạn ${s.length?`${s.join(", ")}, `:"chọn một chỗ hẹn mới, "}và cả ba người vẫn gặp được nhau ở ${$y(t)}.`};function bf(n){const t=n.trip,e=fn(n),i=td(t),s=n.energy,r=Math.max(...s),a=Xe.zones[s.indexOf(r)].place;return[{hill:"Đường lên Đài Gió bị sạt lở, bạn phải tìm một lối khác.",plan:"Cơn mưa bất ngờ khiến bạn phải đổi kế hoạch.",meet:"Nước lên, đò ngừng chạy, chỗ hẹn bỗng trở nên thật xa."}[t.mode],t.mode==="hill"?nM(e.place,i):t.mode==="plan"?iM(t,e.place,i):sM(t,e.place,i),`Tối đến, bạn ${r===2&&s.filter(o=>o===2).length===2?"chia ánh đèn cho cả ba nơi":`dành ${r===5?"cả ":""}${yf[r]} ngọn đèn cho ${a}`}. Khi mưa trở lại, bạn giữ ${zc(n.dreams[n.shelter],"mình")} dưới mái hiên.`]}const rM=n=>{const t=fn(n);return[`Sợi chỉ đỏ bắt đầu ở ${Hn.places[n.region].name}.`,`Bạn dành buổi chiều cho ${vn[n.dreams[0]].today}.`,hd[t.place],ec(n.energy),`Bạn giữ lại một khoảnh khắc: ${Bc(Sf(n)[Math.max(0,n.memory)]).replace(/^(thác Trong|phố Xưởng)/,Mf)}.`,`Dưới mái hiên, ${zc(n.dreams[Math.max(0,n.shelter)])} vẫn bình yên.`,Hc(n)]},Iu=(n,t)=>[`${Tr[t]}${n.nick?`, ${n.nick}`:""}.`,ao(n),...bf(n),Hc(n)].join(" "),Nu=520;class aM{constructor(t){this.atlas=t,this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.setColorAt(0,new zt),t.group.add(this.mesh)}atlas;mesh=new Va(new di(.05,.03,.17),new Jn({color:16777215}),Nu);set(t){const e=new tn,i=new zt;let s=0;for(const r of t){const a=new Wa(r.points.map(([c,u])=>new H(c,0,u)),!1,"centripetal"),o=a.getLength(),l=Math.floor(o/(r.gap??.34));i.set(r.color);for(let c=1;c<l&&s<Nu;c++){const u=a.getPointAt(c/l),h=a.getTangentAt(c/l);e.position.set(u.x,this.atlas.relief.top(u.x,u.z)+.045,u.z),e.rotation.y=Math.atan2(h.x,h.z),e.updateMatrix(),this.mesh.setMatrixAt(s,e.matrix),this.mesh.setColorAt(s++,i)}}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose()}}const wf=12922908,nc=12033916,oM=14260779;function Vc(n,t,e,i){const s=O("div",{class:"kit",role:"group","aria-label":t}),r=n.j.bag.map(o=>{const l=O("img",{alt:""});Sn(`art/i${o}.webp`).then(u=>{l.src=u});const c=O("button",{type:"button","data-act":`i${o}`,onclick:()=>i(o)},l,O("span",null,Fi(Pi[o].name)));return s.append(c),c}),a=()=>n.j.bag.forEach((o,l)=>{const c=e(o),u=r[l];u.setAttribute("aria-pressed",String(!!c.on)),u.classList.toggle("used",!!c.off),u.setAttribute("aria-label",c.say)});return a(),{el:s,draw:a}}const lM=[[3,.9,1.5],[4.9,1,3.2],[3.9,.9,-1.5],[6.3,1.2,-2.9],[8,1,-1.9],[5,1.2,-2.8]],xr=(n,t,e,i,s=!1)=>{n.sky.to(e,i),n.sound.mix(e==="rain"?qa[4]:{piece:s?"gold":null,level:.8,places:[{hill:.75,river:.2,rain:.06},{street:.75,river:.25,rain:.08},{river:.9,yard:.35,rain:.07}][t]},i+.8)},Qa=(n,t,e,i)=>{const s=(t[0]+e[0])/2,r=(t[1]+e[1])/2,a=e[0]-t[0],o=e[1]-t[1],l=(Math.round(t[0]*7)%2?1:-1)*.09;n.push({points:[t,[s-o*l,r+a*l],e],color:i})},cM=(n,t)=>{const{ui:e,j:i}=n,s=Ds(i),r=new aM(n.atlas),a=[()=>r.dispose()],o=kr[s],l=()=>{i.trip=ju(s),i.memory=-1,n.goto(4)},c=async h=>{const d=fn(i),[f,v]=Fs(d.place),x=Math.max(-7.7,Math.min(7.7,f)),m=Math.max(-3.4,Math.min(3.4,v));if(r.set([]),e.unpin(),e.layer.replaceChildren(),e.bottom=e.top=0,e.progress(4,dn(i)),h){e.hide(),n.sound.play("knot"),xr(n,s,s===0?"gold":"after",1.6,!0);const g=n.refresh();if(n.look({x,z:m-.2,w:7.6,d:4.4,h:2.4,pitch:33,yaw:f<0?-5:5},{x,z:m-.1,w:6,d:5.4,h:2.2,pitch:38},1.1),n.bird.go(f+.9,n.relief.top(f,v)+1.7,v,1.2),await g,!t()||(await n.wait(.7),!t()))return}else xr(n,s,"after",1,!0),n.refresh(),n.look({x,z:m-.2,w:7.6,d:4.4,h:2.4,pitch:33},{x,z:m-.1,w:6,d:5.4,h:2.2,pitch:38},1);bn(n),a.push(Hr(n)),e.show({key:"end4",ask:Er[d.place],name:!0,hint:hd[d.place],actions:[{label:Ps.next,main:!0,do:()=>{n.next()},id:"next"},{label:Ps.again,icon:"again",do:l}]})};return hr(i,4)?(c(!1),()=>a.forEach(h=>h())):((async()=>{n.look([{x:-5,z:.2,w:13,d:8.4,pitch:42},{x:4.4,z:.1,w:14,d:9.6,pitch:43},{x:-.8,z:.2,w:16,d:8.8,pitch:44}][s],[{x:-4.2,z:.4,w:9.4,d:9.6,pitch:49},{x:4,z:.8,w:9.4,d:9.2,pitch:49},{x:-1.4,z:.4,w:10.5,d:10,pitch:51}][s],1.2),n.sky.to("rain",1.6);let h=()=>{};const d=new Promise(x=>{h=x,n.wait(4.6).then(x)}),f=()=>{e.root.querySelector("dialog[open]")||h()};n.wait(.55).then(()=>{t()&&e.note(o.news,30,{low:!0,by:Ps.news})}),n.wait(1.6).then(()=>{if(t())for(const x of["pointerdown","keydown"])addEventListener(x,f)}),a.push(()=>{for(const x of["pointerdown","keydown"])removeEventListener(x,f)}),n.bird.put(xn[2][0],1.2,xn[2][1]+.4,3);const v=n.trail("t4",["ferry","t:ben","t:ben2",...al.map((x,m)=>"t:water"+m)],2.8);if(n.sound.play(s===2?"swell":"thunder",s===2?1:.8),s===0&&n.wait(1.6).then(()=>{t()&&n.sound.play("slide")}),s===1&&lM.forEach(([x,m,g],M)=>{n.atlas.lamp(`x${M}`,{x,y:m,z:g,r:2.7,k:1.7}),n.wait(2.5+M*.24).then(()=>{t()&&(n.atlas.lamp(`x${M}`,null),n.sound.play("dark",.8))})}),s===2&&al.forEach(([x,m,g],M)=>{n.wait(.8+M*.5).then(()=>{t()&&n.atlas.ink("t:water"+M,{x,z:m,r:g,k:1},1.1)})}),await v,!!t()&&(s!==1&&xr(n,s,"after",2.2),await d,!!t())){for(const x of["pointerdown","keydown"])removeEventListener(x,f);e.unnote(),bn(n),[hM,uM,dM][s](n,t,r,()=>{c(!0)},a)}})(),()=>{a.forEach(h=>h()),e.bottom=e.top=0})};function hM(n,t,e,i,s){const{ui:r,j:a}=n,o=a.trip,l=kr[0];let c=!1,u=null;const h=_=>{c?u=_:_()},d=()=>{c=!1,g();const _=u;u=null,_?.()},f=O("div",{class:"suns"}),v=Vc(n,Ps.bag,_=>({off:o.used.includes(_),say:`${Pi[_].name}. ${o.used.includes(_)?Xr[_].ok:Pi[_].why}`}),_=>h(()=>{y(_)})),x=O("div",null,f,v.el);r.top=()=>r.tall?50:r.low?26:104,n.look({x:-6,z:-.75,w:9.4,d:9.6,h:1.4,pitch:47,yaw:-3,free:[2.5,2]},{x:-6.1,z:-.6,w:8.3,d:10,h:1,pitch:52,free:[2.4,2]},1.1),r.show({lead:l.lead,ask:l.ask,hint:l.how,body:x});const m=()=>{const _=nn(o);return Rs(o)<Ts(o)?Sp[_]:co(o)?l.late:l.dark},g=()=>{const _=nn(o),R=uc(o),E=Ts(o)-Rs(o),P=Ts(o);f.replaceChildren(...Array.from({length:P},(C,F)=>{const k=O("i",{class:F<E?"":"out"});return k.append(sn("sun",26)),k}),O("span",null,l.light(E))),r.unpin();const U=[];for(const C of o.seen){const[F,k]=In[C],W=C==="dai"?k+.8:k,I=n.relief.top(F,W),V=R.includes(C),G=_==="cau"&&C==="dai"&&!V;if(C===_){r.pin(C,r.sign(bs[C],{cls:"quiet off here"}),()=>[F,I+.1,W],{edge:!0,rank:0});continue}const K=C==="dai"?" goal":"";V?(Qa(U,In[_],In[C],wf),r.pin(C,r.sign(bs[C],{do:()=>{S(C)},aria:Mn.walk(bs[C]),cls:(E>0?"":"dim")+K}),()=>[F,I+.15,W],{edge:!0})):G?(Qa(U,In[_],In[C],nc),r.pin(C,r.sign(bs[C],{do:()=>{n.sound.play("no"),r.hint(Lu(a.bag))},cls:"quiet"+K}),()=>[F,I+.15,W],{edge:!0})):r.pin(C,r.sign(bs[C],{cls:"quiet"+K,do:()=>{n.sound.play("no",.5),r.hint(l.far)}}),()=>[F,I+.15,W],{edge:!0,rank:K?1:2})}e.set(U),v.draw(),r.acts([...co(o)?[{label:l.stop,main:!0,icon:"walk",do:()=>h(()=>{co(o)&&p()}),id:"stop"}]:[],...o.path.length>1?[{label:l.back,icon:"undo",do:()=>h(()=>{b()}),id:"back"}]:[]])},M=()=>{const[_,R]=In[nn(o)];n.look({x:-6+(_+6)*.3,z:-.75+(R+.75)*.25,w:9.4,d:9.6,h:1.4,pitch:47,yaw:-3+(_+6)*.6,free:[2.5,2]},{x:-6.1+(_+6.1)*.25,z:-.6+(R+.6)*.3,w:8.3,d:9.6,h:1,pitch:52,free:[2.4,2]},.9)},w=()=>{n.sky.sink(Math.min(1,Rs(o)/(Ts(o)+.001)))};async function S(_){if(c)return;const R=Gf(o,_);if(R==="dark"){n.sound.play("no"),r.hint(m()),g();return}if(R!=="moved"){n.sound.play("no"),r.hint(R==="blocked"?Lu(a.bag):l.far);return}if(c=!0,r.unpin(),e.set([]),M(),w(),n.sound.play("step"),await n.trail("t4",[`t:${_}`],1),!!t()){if(_==="dai"){p();return}r.hint(m()),d()}}async function b(){if(c||!Vf(o))return;c=!0,n.sound.play("unpack",.6),r.unpin(),e.set([]),M(),w();const _=nn(o),[R,E]=In[_];n.bird.go(R,n.relief.top(R,E)+.4,E,.6),n.atlas.cut("t4"),await n.refresh({lead:(P,U)=>{if(P==="t4")return U.draw(1),Promise.resolve()}}),t()&&(r.hint(m()),d())}async function y(_){if(c)return;const R=Hf(o,_);if(R==="used"){r.hint(Xr[_].ok);return}if(R==="spent"){n.sound.play("no"),r.hint(bp);return}c=!0,n.sound.play(ro[_]),r.hint(R==="opened"?Xr[_].ok:Xr[_].hint),R==="opened"&&w(),r.unpin(),await n.refresh({keep:E=>E==="t4"}),t()&&(R==="opened"&&n.sound.play("stitch",.8),d())}function p(){o.done=!0,i()}s.push(()=>{o.done||=!1}),g(),w()}function uM(n,t,e,i,s){const{ui:r,j:a,atlas:o}=n,l=a.trip,c=kr[1];let u=!1;const h=O("div",{class:"rope"}),d=O("div",{class:"tray"}),f=O("div",{class:"plan"},h,d);r.layer.append(f);const v=Vc(n,c.use,_=>({on:l.item===_,say:Ja(_,dh)}),_=>{u||(Kf(l,_),n.sound.play(ro[_],.8),r.hint(l.item===_?Ja(_,dh):c.how),n.refresh({without:["t:light0"]}),M())});r.show({lead:c.lead,ask:c.ask,hint:c.how,body:O("div",null,O("p",{class:"use"},c.use),v.el)});const x=(_,R)=>O("button",{type:"button",class:"card","data-act":`t-${_}`,"aria-label":R>=0?Mn.pegged(R+1,uo[_]):Mn.peg(uo[_])},O("img",{alt:"","data-src":{wait:"cloud2",shop:"atelier",porch:"cafe",light:"streetlamp",hang:"gallery",open:"gate"}[_]}),O("span",null,Fi(uo[_]))),m=()=>{r.bottom=f.offsetHeight+(r.tall?6:0),f.style.left=r.tall?"8px":`${r.slip.offsetLeft+r.slip.offsetWidth+18}px`,f.style.bottom=r.tall?`${innerHeight-r.slip.offsetTop+6}px`:`calc(${r.low?8:18}px + var(--sab))`,r.layout()},g=(_=1)=>{m(),n.look({x:5.7,z:.7,w:9.6,d:7.4,h:1.2,pitch:43,yaw:3,free:[2,2]},{x:5.6,z:.5,w:8.6,d:8.2,h:.8,pitch:50,free:[2,2]},_)},M=()=>{const _=yr(l),R=document.activeElement?.dataset?.act;h.replaceChildren(...Array.from({length:_},(E,P)=>{const U=l.line[P],C=O("div",{class:`peg ${U?"":"free"}`},O("i"));if(U){const F=x(U,P);w(F,U),C.append(F)}else C.append(O("em",null,String(P+1)));return C})),d.replaceChildren(...Xf.filter(E=>!l.line.includes(E)).map(E=>{const P=x(E,-1);return P.addEventListener("click",()=>{u||(qf(l,E)?(n.sound.play("peg"),M()):(n.sound.play("no"),r.hint(Ep(_))))}),P})),f.querySelectorAll("img").forEach(E=>{Sn(`art/${E.dataset.src}.webp`).then(P=>{E.src=P})}),v.draw(),r.acts([{label:c.run,main:!0,off:!l.line.length,do:()=>{b()},id:"run"}]),R&&f.querySelector(`[data-act="${R}"]`)?.focus({preventScroll:!0}),m()};function w(_,R){let E=-1,P=0,U=!1;_.addEventListener("pointerdown",F=>{u||(E=F.pointerId,P=F.clientX,U=!1,_.setPointerCapture(E))}),_.addEventListener("pointermove",F=>{if(F.pointerId!==E)return;const k=F.clientX-P;Math.abs(k)>8&&(U=!0),U&&(_.style.translate=`${k}px 0`)});const C=F=>{if(F.pointerId!==E||(E=-1,_.style.translate="",!U))return;const k=h.children[0].getBoundingClientRect().width,W=Math.round((F.clientX-P)/k);for(let I=0;I<Math.abs(W);I++)sh(l,R,W>0?1:-1);n.sound.play("peg",.8),M()};_.addEventListener("pointerup",C),_.addEventListener("pointercancel",C),_.addEventListener("click",()=>{if(U||u){U=!1;return}Yf(l,R),n.sound.play("unpack",.7),M()}),_.addEventListener("keydown",F=>{const k=F.key==="ArrowLeft"?-1:F.key==="ArrowRight"?1:0;k&&sh(l,R,k)&&(F.preventDefault(),n.sound.play("peg",.8),M())})}const S=_=>gn[_==="nhacho"?"nhacho":_==="xuong"?"xuong":"hien"];async function b(){if(u)return;u=!0;const _=dc(l);l.tried++,f.classList.add("running"),v.el.classList.add("running"),r.acts([]);let R=gn.ben2,E=!0;const P=o.add({id:"x:cargo",art:"gallery",x:gn.ben2[0]+.5,z:gn.ben2[1]+.2,h:.5,soak:1});P.stand(1,.5);const U=(F,k)=>h.children[F]?.querySelector(".card")?.classList.add(k);for(let F=0;F<Math.min(_.at+(_.ok?0:1),l.line.length);F++){const k=l.line[F],W=!_.ok&&F===_.at;if(U(F,W?"bad":"now"),n.sound.play(W?"no":"stitch",W?1:.7),W)break;if(k==="wait"&&(E=!1,xr(n,1,"after",1),await n.wait(1)),k==="shop"||k==="porch"){const I=S(k==="shop"?"xuong":"hien"),V=E&&l.item===0?[gn.ngo]:[[4.5,1.2]];for(const[G,K]of[...V,[I[0]+.5,I[1]+.25]])n.bird.go(G,1.4,K,.55),n.sound.play("step"),await P.hop(G,K,.55,.3);R=I}if(k==="light"&&(await o.add({id:"x:light",art:"streetlamp",x:R[0]-.7,z:R[1]-.1,h:1.25,soak:1}).stand(1,.6),o.lamp("x",{x:R[0],y:1,z:R[1]+.3,r:3,k:1}),n.sound.play("lamp")),k==="hang"){const[I,V]=R;o.drop("x:cargo",.2),await o.add({id:"x:show",art:"gallery",x:I+.9,z:V+.15,h:.85,soak:1}).stand(1,.6),n.sound.play("wood")}if(k==="open"&&(await o.add({id:"x:guests",art:"p_guests",x:R[0]+.1,z:R[1]+.5,h:.7,soak:1}).stand(1,.6),n.sound.play("bell",.7)),!t()||(await n.wait(.15),!t()))return}if(_.ok){l.done=!0;for(const F of["x:cargo","x:light","x:show","x:guests"])o.stands.has(F)&&o.drop(F,.01);o.lamp("x",null),i();return}const C=Yy(_.why,a.bag);if(_.at>=l.line.length&&n.sound.play("no"),r.hint(C),await n.wait(1.5),!!t()){for(const F of["x:cargo","x:light","x:show","x:guests"])o.stands.has(F)&&o.drop(F);o.lamp("x",null),xr(n,1,"rain",1),n.bird.go(gn.ben2[0],1.3,gn.ben2[1],.8),f.classList.remove("running"),v.el.classList.remove("running"),u=!1,M(),r.hint(C)}}s.push(()=>{for(const _ of["x:cargo","x:light","x:show","x:guests"])o.stands.has(_)&&o.drop(_,.01);o.lamp("x",null),removeEventListener("resize",y)});const y=()=>g(0),p=new ResizeObserver(()=>m());p.observe(r.slip),s.push(()=>p.disconnect()),addEventListener("resize",y),M(),g(1.1)}function dM(n,t,e,i,s){const{ui:r,j:a,atlas:o}=n,l=a.trip,c=kr[2],u={ba:"p_grandma",ban:"p_friend",em:"p_sister"};let h=0;const d=()=>{const M=O("img",{alt:"",class:"mini"});return Sn("art/i0.webp").then(w=>{M.src=w}),M},f=Vc(n,Ps.bag,M=>({on:l.item===M,say:Ja(M,fh)}),M=>{ep(l,M),l.item===0&&(l.guide="ba"),n.sound.play(ro[M],.8),g(l.item===M?Ja(M,fh):c.how)}),v=O("ul",{class:"who"}),x=O("div",null,v,f.el);r.top=()=>r.tall?22:r.low?20:48,n.look({x:-.5,z:.35,w:18.4,d:9.6,h:1.2,pitch:46,free:[2.4,1.6]},{x:-1.9,z:.3,w:12.4,d:10,h:1,pitch:56,free:[6,2.4]},1.1),r.show({lead:c.lead,ask:c.ask,hint:c.how,body:x});const m=()=>{const M=Mr(l),w=[];if(l.place)for(const S of M)for(let b=1;b<S.way.length;b++)Qa(w,je[S.way[b-1]],je[S.way[b]],b<S.walked.length?wf:nc);else for(const S of Ju)(S.key===void 0||S.key===l.item)&&Qa(w,je[S.a],je[S.b],S.key===void 0?nc:oM);e.set(w),v.replaceChildren(...M.map(S=>{const b=O("img",{alt:""});Sn(`art/${u[S.who]}.webp`).then(P=>{b.src=P});const y=!!l.place&&S.short===0,p=Qu(l,S.who),_=cd[S.who],R=O("button",{type:"button",class:"pickup","data-act":`u-${S.who}`,"aria-label":Mn.fetch(_),"aria-pressed":String(l.pickup===S.who),onclick:()=>{l.pickup=l.pickup===S.who?null:S.who,n.sound.play("pick"),g()}},O("span",{class:"wide"},c.pickup),O("span",{class:"tight"},c.fetch)),E=l.item===0?O("button",{type:"button",class:"pickup guide","data-act":`g-${S.who}`,"aria-label":Mn.guide(_),"aria-pressed":String(l.guide===S.who),onclick:()=>{l.guide=S.who,n.sound.play("compass",.7),g()}},d(),O("span",null,c.guide)):null;return O("li",{class:y?"ok":""},b,O("span",null,O("b",null,_),O("small",null,y?rr.here:l.place?Fi(rr.short(S.short)):[O("span",{class:"far"},rr.steps(p)[0]),O("span",{class:"pair"},rr.steps(p)[1])])),O("div",{class:"do"},E,R))})),r.unpin();for(const S of Qf)if(no(l,S)){const[b,y]=je[S],p=n.relief.top(b,y);r.pin(S,r.sign(ll[S],{do:()=>{l.place=l.place===S?null:S,n.sound.play("tap"),g()},pressed:l.place===S}),()=>[b,p+.15,y],{edge:!0})}for(const S of["ngoai","ga","pho"]){const[b,y]=je[S];r.pin(S,r.sign(ll[S],{cls:"quiet off"}),()=>[b,n.relief.top(b,y)+.1,y+.35],{edge:!0,rank:2})}f.draw(),r.acts([{label:c.meet,main:!0,off:!fc(l),do:()=>{l.done=!0,i()},id:"meet"}])};async function g(M){const w=++h,S=Mr(l),b=S.filter(y=>y.short);r.hint(M??(l.place?Ky(l.place,b):c.how)),m(),n.refresh({keep:y=>["t:ba","t:ban","t:em","t4"].includes(y),without:["t:ba","t:ban","t:em"]}),await Promise.all(S.map(async(y,p)=>{const _=o.stands.get(`t:${y.who}`);if(!_)return;const R=l.place?y.walked:[y.way[0]];for(const[E,P]of R.entries())if(!l.place||E||R.length===1){const[U,C]=je[P],F=E===y.way.length-1&&l.place?[(p-1)*.4,.5+(p%2?.15:0)]:[(p-1)*.16,.12];if(w!==h)return;await _.hop(U+F[0],C+F[1],.3,.3),E&&n.sound.play("step",.7)}}))}m()}function ic(n,t){let e=-1,i=0,s=0,r=!1;n.style.touchAction="none",n.addEventListener("pointerdown",o=>{t.off?.()||(e=o.pointerId,i=o.clientX,s=o.clientY,r=!1,n.setPointerCapture(e))}),n.addEventListener("pointermove",o=>{if(o.pointerId!==e)return;const l=o.clientX-i,c=o.clientY-s;!r&&Math.hypot(l,c)<9||(r||(r=!0,n.classList.add("drag"),t.pick?.()),n.style.setProperty("--x",`${l}px`),n.style.setProperty("--y",`${c}px`),t.move?.(o.clientX,o.clientY))});const a=o=>{o.pointerId===e&&(e=-1,n.classList.remove("drag"),n.style.removeProperty("--x"),n.style.removeProperty("--y"),r&&(t.move?.(-1,-1),o.type==="pointerup"&&t.drop(o.clientX,o.clientY)))};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("click",()=>{if(r){r=!1;return}t.off?.()||t.tap()})}const il=([n,t,e])=>({piece:"night",level:.62,places:{dusk:1-.1*(n+t+e),river:.4,hill:n*.13,street:t*.13,yard:e*.13}}),fM=(n,t)=>{const{ui:e,j:i,atlas:s,stage:r}=n;let a=!1,o=0,l=0,c=-1;const u=O("div",{class:"lamps",role:"group","aria-label":Xe.ask}),h=Sn("art/lotuslamp.webp"),d=b=>{n.sky.between("eve","dusk",(5-ch(i))/5,b)},f=(b,y=.95)=>n.look(b<0?{x:.5,z:-.2,w:23.4,d:12.2,h:1.8,pitch:45,free:[2,1.4]}:{x:en[b][0]*.2,z:-.3+en[b][1]*.16,w:18.6,d:10.4,h:1.6,pitch:43,yaw:en[b][0]*.5,free:[2,1.4]},b<0?{x:.6,z:-.3,w:13,d:12.4,pitch:55,cover:.8,free:[6,2]}:{x:en[b][0]*.78,z:en[b][1]*.72,w:9.2,d:8.6,pitch:47,free:[9,3]},y),v=Xe.zones.map((b,y)=>{const p=O("span",{class:"lit","aria-hidden":"true"}),_=O("button",{type:"button","aria-label":`${Xe.take} ${b.place}`,onclick:()=>w(y)},sn("minus",20)),R=O("button",{type:"button","aria-label":`${Xe.add} ${b.place}`,onclick:()=>{M(y)}},sn("plus",20)),E=O("div",{class:"zone",role:"group"},O("button",{type:"button",class:"face",tabindex:-1,onclick:()=>{M(y)}},O("b",null,b.place)," ",O("small",null,b.name)),O("div",{class:"row"},_,p,R));return e.pin(`z${y}`,E,()=>[en[y][0]+[0,.4,1.2][y],[4.1,2.9,e.low?.7:2.3][y],en[y][1]-[1.2,.4,.4][y]],{edge:!0}),{el:E,lit:p,minus:_,plus:R}}),x=()=>{const b=ch(i),y=hr(i,5);u.replaceChildren(...Array.from({length:5},(p,_)=>{const R=O("img",{alt:"",draggable:"false"});h.then(P=>{R.src=P});const E=O("button",{type:"button",class:`lamp ${_<b?"":"spent"} ${a&&_===b-1?"held":""}`,"aria-label":Xe.left(b),disabled:_>=b,tabindex:_?-1:void 0},R);return _<b&&ic(E,{tap:()=>{a=!a,n.sound.play("pick"),x()},pick:()=>n.sound.play("pick"),move:(P,U)=>m(P<0?-1:g(P,U)),drop:(P,U)=>{const C=g(P,U);if(C<0){n.sound.play("no",.4);return}const F=r.ground(P,U);M(C,[F.x,F.z])}}),E})),v.forEach((p,_)=>{p.lit.replaceChildren(...Array.from({length:5},(R,E)=>O("i",{class:E<i.energy[_]?"on":""}))),p.minus.disabled=!i.energy[_],p.plus.disabled=!b,p.el.classList.toggle("want",a),p.el.setAttribute("aria-label",Mn.zone(Xe.zones[_].name,Xe.zones[_].place,i.energy[_]))}),e.acts(y?[{label:Xe.next,main:!0,id:"next",do:()=>{n.next()}}]:[]),e.progress(5,dn(i)),e.root.dataset.lamps=String(5-b)},m=b=>{b!==c&&(c=b,v.forEach((y,p)=>y.el.classList.toggle("over",p===b)))};function g(b,y,p=1e9){const _=e.slip.getBoundingClientRect();if(b>_.left&&b<_.right&&y>_.top)return-1;let R=-1,E=p;return v.forEach((P,U)=>{const C=P.el.getBoundingClientRect(),F=r.screen(en[U][0],.8,en[U][1]),k=Math.min(Math.hypot(C.left+C.width/2-b,C.top+C.height/2-y),Math.hypot(F.x-b,F.y-y));k<E&&(E=k,R=U)}),R}n.ontap=(b,y)=>{const p=g(b,y,Math.max(110,r.unit*3.6));p>=0&&M(p)};async function M(b,y=[.25,6.2]){if(a=!1,!lh(i,b,1)){n.sound.play("no"),e.hint(Xe.none),x();return}x(),f(b),d(1.4),e.hint(Xe.lines[b][i.energy[b]]),o++,n.sound.play("float");const p=`x:lamp${++l}`,_=s.add({id:p,art:"lotuslamp",x:y[0],z:y[1],h:.62,float:!0,lift:.5,soak:1}),[R,E]=en[b];await _.ready,_.hinge=1,await n.tween(.8,P=>{_.x=y[0]+(R-y[0])*P,_.z=y[1]+(E-y[1])*P,_.piece.lift=.5+Math.sin(Math.PI*P)*1.7+P*.7,_.put(),r.shadows(.05)},Re.inOut),o--,s.stands.has(p)&&s.drop(p,.18),t()&&(n.sound.play("lamp"),n.sound.mix(il(i.energy),1.4),await n.refresh(),t()&&(bn(n),hr(i,5)&&!o&&(f(-1,1.3),e.hint(ec(i.energy)))))}function w(b){lh(i,b,-1)&&(a=!1,n.sound.play("lampoff"),n.sound.mix(il(i.energy),1.4),d(1),f(b),x(),e.hint(Xe.lines[b][i.energy[b]]),n.refresh().then(()=>{t()&&bn(n)}))}n.refresh().then(()=>{t()&&bn(n)}),d(2.2),n.sound.mix(il(i.energy)),n.bird.go(.9,1.4,1.6,1.4),e.top=()=>e.tall?6:e.low?4:40,e.show({lead:Xe.lead,ask:Xe.ask,hint:hr(i,5)?ec(i.energy):Xe.hint,body:u}),x(),f(-1,1.2);const S=Hr(n,1.6);return()=>{e.top=0,S(),delete e.root.dataset.lamps}},Me=720,xe=960;function Ef(n){const{j:t,stage:e,sky:i,atlas:s}=n,r=fn(t);if(!r)return;const a=Fs(r.place),o=xn[0],l=sd[Math.max(0,ad(t))],c=(x,m,g={})=>({x,z:m-.25,y:n.relief.top(x,m)+.55,w:2.7,d:1.9,h:2.3,pitch:24,...g}),u=[[t.trip.mode==="hill"?"gold":"after",c(a[0],a[1],{yaw:a[0]<0?-9:9})],["noon",c(o[0],o[1],{yaw:7,w:2.5})],["dusk",c(l[0],l[1],{yaw:l[0]<0?-7:7,w:2.9,pitch:27})]],h=n.bird.root.visible,d=structuredClone(i.now),f=Sf(t);n.bird.root.visible=!1;const v=[[a[0],a[1]],[o[0],o[1]],[l[0],l[1]]];n.photos=u.map(([x,m],g)=>{const[M,w]=v[g],S=[...s.stands.values()].filter(_=>_.mesh.visible&&_.z>w+.28&&_.z<w+4.5&&Math.abs(_.x-M)<_.w*.5+1.5&&!_.piece.float);S.forEach(_=>{_.mesh.visible=!1}),i.set(x),i.clear(!0),s.tick(0);const b=e.capture(m,Me,xe);S.forEach(_=>{_.mesh.visible=!0});const y=b.getContext("2d"),p=y.createRadialGradient(Me/2,xe*.46,xe*.3,Me/2,xe/2,xe*.72);return p.addColorStop(0,"rgba(50,20,0,0)"),p.addColorStop(1,"rgba(45,18,2,.38)"),y.fillStyle=p,y.fillRect(0,0,Me,xe),y.globalCompositeOperation="soft-light",y.fillStyle="rgba(255,190,110,.28)",y.fillRect(0,0,Me,xe),s.pictures.set(`m${g}`,b),{canvas:b,caption:f[g]}}),i.set(d),i.clear(!1),s.tick(0),n.bird.root.visible=h,e.shadows(.2)}async function Tf(n,t=()=>!0){n.j.memory<0||n.photos[n.j.memory]||(await n.refresh({still:!0,without:["photo"]}),t()&&(Ef(n),await n.refresh({still:!0})))}const Es=(n,t)=>{const e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]},pM=(()=>{let n=null;return()=>{if(n)return n;const[t,e]=Es(120,120),i=e.createRadialGradient(60,60,4,60,60,60);i.addColorStop(0,"rgba(0,0,0,.5)"),i.addColorStop(.55,"rgba(0,0,0,.26)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,120,120),e.globalCompositeOperation="destination-out";let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;for(let a=0;a<90;a++){const o=r()*6.3,l=26+r()*34;e.fillStyle=`rgba(0,0,0,${.12+r()*.3})`,e.beginPath(),e.arc(60+Math.cos(o)*l,60+Math.sin(o)*l,2+r()*6,0,7),e.fill()}return n=t}})(),mM=(n,t)=>{const{ui:e,j:i,stage:s}=n;let r=!0,a=()=>{};n.mood(6,1.8),n.look({x:1.6,z:.3,w:17,d:9.6,h:1.6,pitch:41,free:[1,1]},{x:1.4,z:.8,w:9.6,d:9.6,pitch:47,free:[2,1]},1.2);const o=O("div",{class:"dark"});e.layer.append(o);const l=async()=>{await n.refresh({still:!0,without:["photo"]}),t()&&(Ef(n),r=!1,bn(n),i.memory>=0?h(i.memory):c())};function c(){a();const f=O("div",{class:"film",role:"group","aria-label":Qn.ask});o.replaceChildren(f),o.className="dark",n.photos.forEach((v,x)=>{const m=O("span",{class:"neg"}),[g,M]=Es(360,480);M.drawImage(v.canvas,0,0,360,480),g.setAttribute("aria-hidden","true"),m.append(g),f.append(O("button",{type:"button","data-k":x,onclick:()=>{r||(n.sound.play("pick"),u(x))}},m,O("b",null,v.caption)))}),e.show({ask:Qn.ask,hint:Qn.hint})}function u(f){a();const v=n.photos[f],x=O("canvas",{width:Me,height:xe,role:"img","aria-label":v.caption}),m=O("figure",{class:"print"},x,O("figcaption",null,v.caption));o.replaceChildren(m),o.className="dark one";const g=180,M=240,[w,S]=Es(g,M),[b,y]=Es(Me/2,xe/2),[p,_]=Es(Me,xe),[R,E]=Es(Me/2,xe/2),P=x.getContext("2d"),U=12,C=16,F=new Float32Array(U*C);let k=0,W=!1,I=!0,V=0,G=null;E.drawImage(v.canvas,0,0,Me/2,xe/2),E.globalCompositeOperation="color",E.fillStyle="#8a5a30",E.fillRect(0,0,Me,xe),E.globalCompositeOperation="screen",E.fillStyle="rgba(120,84,48,.42)",E.fillRect(0,0,Me,xe);const K=()=>{P.globalAlpha=1,P.fillStyle="#f7ecd6",P.fillRect(0,0,Me,xe),P.globalAlpha=.07,P.drawImage(R,0,0,Me,xe),P.globalAlpha=1,y.globalCompositeOperation="source-over",y.clearRect(0,0,Me,xe),y.drawImage(w,0,0,Me/2,xe/2),y.drawImage(w,0,0,Me/2,xe/2),y.globalCompositeOperation="source-in",y.drawImage(R,0,0),P.drawImage(b,0,0,Me,xe),_.globalCompositeOperation="source-over",_.clearRect(0,0,Me,xe),_.drawImage(w,0,0,Me,xe),_.globalCompositeOperation="source-in",_.drawImage(w,0,0,Me,xe),_.drawImage(v.canvas,0,0),P.drawImage(p,0,0),k>0&&(P.globalAlpha=k,P.drawImage(v.canvas,0,0),P.globalAlpha=1)},lt=s.every((vt,at)=>{I&&(I=!1,K()),G&&at-V>.12&&G.level(0)});a=()=>{lt(),G?.stop(),G=null};const ut=(vt,at)=>{S.drawImage(pM(),vt*g-42,at*M-42,84,84),I=!0;for(let St=0;St<C;St++)for(let It=0;It<U;It++){const Ft=Math.hypot((It+.5)/U*g-vt*g,(St+.5)/C*M-at*M)/42;Ft<1&&(F[St*U+It]=Math.min(1,F[St*U+It]+(1-Ft)*.4))}!W&&F.reduce((St,It)=>St+Math.min(1,It*1.7),0)/F.length>.62&&At()},At=async()=>{W||(W=!0,G?.stop(.5),G=null,n.sound.play("develop"),op(i,f),await n.tween(1.1,vt=>{k=vt,I=!0}),t()&&m.isConnected&&(a(),k=1,K(),h(f,m)))},J=async()=>{if(W)return;const vt=[[.2,.12],[.82,.18],[.2,.32],[.8,.42],[.2,.54],[.8,.64],[.2,.76],[.8,.86],[.3,.94]];await n.tween(2.2,at=>{if(W)return;const ot=at*(vt.length-1),St=Math.min(vt.length-2,Math.floor(ot)),It=ot-St;ut(vt[St][0]+(vt[St+1][0]-vt[St][0])*It,vt[St][1]+(vt[St+1][1]-vt[St][1])*It)},at=>at),t()&&!W&&At()};let mt=-1,_t=0,Tt=0;const ht=vt=>{const at=x.getBoundingClientRect();return[(vt.clientX-at.left)/at.width,(vt.clientY-at.top)/at.height]};x.addEventListener("pointerdown",vt=>{W||(mt=vt.pointerId,x.setPointerCapture(mt),_t=vt.clientX,Tt=vt.clientY,G??=n.sound.hold("rub"),ut(...ht(vt)))}),x.addEventListener("pointermove",vt=>{if(vt.pointerId!==mt||W)return;const at=Math.hypot(vt.clientX-_t,vt.clientY-Tt);_t=vt.clientX,Tt=vt.clientY,at>.5&&(V=s.time,G?.level(Math.min(1,.28+at*.045))),ut(...ht(vt))});for(const vt of["pointerup","pointercancel"])x.addEventListener(vt,()=>{mt=-1,G?.stop(),G=null});K(),e.show({key:`dev${f}`,ask:v.caption,name:!0,hint:Qn.rub,actions:[{label:Qn.self,icon:"eye",do:()=>{J()},id:"self"},{label:Qn.other,icon:"undo",do:()=>{W||(n.sound.play("page",.6),c())},id:"other"}]})}function h(f,v){const x=n.photos[f];if(v)v.classList.add("ready");else{const m=O("canvas",{width:Me,height:xe,role:"img","aria-label":x.caption});m.getContext("2d").drawImage(x.canvas,0,0),v=O("figure",{class:"print ready"},m,O("figcaption",null,x.caption)),o.replaceChildren(v),o.className="dark one"}e.progress(6,dn(i)),e.show({key:`done${f}`,ask:x.caption,name:!0,hint:Qn.done,actions:[{label:Qn.next,main:!0,do:()=>{d(v)},id:"next"},{label:Qn.other,icon:"undo",do:()=>{r||(i.memory=-1,n.sound.play("page",.6),e.progress(6,dn(i)),n.refresh({without:["photo"]}),c())},id:"other"}]})}async function d(f){if(r)return;r=!0,e.hide(),n.look({x:Wn[0],z:Wn[1]-.3,w:7.4,d:3.6,h:2.2,pitch:32},{x:Wn[0],z:Wn[1]-.4,w:5.4,d:4.6,h:2,pitch:36},.8);const v=f.getBoundingClientRect();if(await n.wait(.25),!t())return;const[x,m]=Wn,g=n.relief.top(x,m)+.85;await n.tween(.85,M=>{const w=s.screen(x,g,m),S=1+(s.unit*1/v.height-1)*M;f.style.transform=`translate(${(w.x-v.left-v.width/2)*M}px,${(w.y-v.top-v.height/2)*M-Math.sin(Math.PI*M)*60}px) scale(${S}) rotate(${-2+2*M}deg)`},M=>M<.5?2*M*M:1-(-2*M+2)**2/2),t()&&(n.sound.play("frame"),n.refresh(),f.style.opacity="0",await n.wait(1.5),t()&&await n.next())}return l(),()=>{a()}},gM=(n,t)=>{const{ui:e,j:i,stage:s}=n;let r=!1;const[a,o]=be,l=n.relief.top(a,o),c=()=>{n.sky.between("night","storm",i.support>=2?1:.35+i.support*.2,1.8)},u=(p=2)=>n.sound.mix(i.support>=3?{piece:"home",level:.75,places:{roof:.7,night:.15,rain:.1}}:i.support===2?{piece:null,places:{roof:1,rain:.22}}:qa[7],p),h=(p,_=1)=>n.look([{x:a,z:o-.5,w:11.5,d:5.6,h:2.6,pitch:35},{x:a,z:o-.35,w:9.6,d:4.8,h:2.6,pitch:32},{x:a,z:o-.3,w:8.4,d:4.2,h:2.6,pitch:29},{x:a,z:o-.25,w:7,d:3.6,h:2.6,pitch:26}][p],[{x:a,z:o-.4,w:7,d:6,h:2.4,pitch:41},{x:a,z:o-.3,w:6,d:5.4,h:2.4,pitch:38},{x:a,z:o-.3,w:5.6,d:4.8,h:2.4,pitch:35},{x:a,z:o-.2,w:5,d:4.2,h:2.4,pitch:31}][p],_),d=(p=!0)=>{const _=e.tall||e.low;(_?[[0,.1,1],[0,1.82,0]]:[[-.98,.16,.25],[.86,1.34,0]]).forEach(([R,E,P],U)=>{p&&i.support>U?e.pinned(`w${U}`)||e.pin(`w${U}`,O("span",{class:`word ${_?"mid":U?"right":""}`},an.parts[U]),()=>[a+R,l+E,o+P]):e.unpin(`w${U}`)})},f=O("span",{class:"plot site","aria-hidden":"true"},O("i")),v=(p,_)=>{const R=s.screen(a,l+.5,o);return Math.hypot(R.x-p,R.y-_)<Math.max(120,s.unit*1.7)},x=()=>{const p=O("img",{alt:"",draggable:"false"});Sn("art/resthouse.webp").then(R=>{p.src=R});const _=O("button",{type:"button",class:"part",tabindex:-1,"aria-label":an.build},p);return ic(_,{tap:()=>{g()},pick:()=>n.sound.play("pick"),move:(R,E)=>f.classList.toggle("over",R>=0&&v(R,E)),drop:(R,E)=>{f.classList.remove("over"),v(R,E)?g():n.sound.play("no",.4)},off:()=>r}),_};function m(){h(i.support),d(),e.progress(7,dn(i)),e.pin("site",f,()=>[a,l+.05,o]),e.show({key:"s0",tone:"wide",lead:`${an.lead} ${jy(i)}`,ask:an.ask,body:x(),actions:[{label:an.build,main:!0,do:()=>{g()},id:"do"}]})}async function g(){if(!r){for(r=!0,f.classList.remove("over"),e.hide();i.support<2&&lp(i);){const p=i.support===2;if(n.sound.play(p?"roof":"stone"),c(),h(i.support,1.2),n.refresh(),p&&(f.classList.add("off"),u(1.2)),await n.wait(p?.8:.95),!t()||(n.sound.play("wood",.7),d(),await n.wait(p?.6:.35),!t()))return}e.unpin("site"),r=!1,w()}}const M=()=>O("div",{class:"kit three",role:"group","aria-label":an.pick},i.dreams.map((p,_)=>{const R=O("img",{alt:""});Sn(`art/${Us[p]}.webp`).then(P=>{R.src=P});const E=O("button",{type:"button","aria-pressed":String(i.shelter===_),"aria-label":Mn.dream(vn[p].name,vn[p].wish)},R,O("span",null,Fi(vn[p].name)));return ic(E,{tap:()=>{S(_)},pick:()=>n.sound.play("pick"),drop:(P,U)=>{v(P,U)?S(_):n.sound.play("no",.4)},off:()=>r}),E}));function w(){h(2),d(),e.progress(7,dn(i)),e.show({key:"s2",ask:an.pick,body:M()})}async function S(p){if(r)return;r=!0;const _=i.support===3;cp(i,p),n.sound.play("lamp"),u(2.4),e.hide(),d(!1),h(3,1.2),_||n.bird.go(a+.82,l+1,o+.35,1.2),n.refresh().then(()=>{t()&&bn(n)}),await n.wait(1.2),t()&&(r=!1,b())}function b(){d(!1),h(3),e.progress(7,dn(i));const[p,_]=an.brand;e.show({key:"kept",lead:tM(i),ask:an.believe,mine:!0,tone:"wide",body:O("div",{class:"fine about"},O("p",null,p,O("b",null,Ue.product),_,` ${an.terms}`),O("div",{class:"from"},O("a",{href:Ue.productUrl,target:"_blank",rel:"noopener noreferrer"},an.more,sn("open",15)),kc())),actions:[{label:an.next,main:!0,do:()=>{n.next()},id:"next"},{label:an.other,icon:"undo",do:()=>{r||w()},id:"other"}]})}c(),u(),n.refresh().then(()=>{t()&&bn(n)}),i.support<3&&n.bird.go(a+1.4,1.5,o-.6,1.4),i.support<2?m():i.support===2?w():b();const y=i.support<3?Hr(n,2):()=>{};return()=>y()},Du=50,Uu=18,Fu=Intl.Segmenter,Ou=Fu?new Fu("vi",{granularity:"grapheme"}):null,Wc=n=>Ou?Array.from(Ou.segment(n),t=>t.segment):n.match(/\P{M}(?:\p{M}|\u200d\P{M}|[\u{1f3fb}-\u{1f3ff}])*/gu)??[];function Ma(n,t,e=!0){const i=n.normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/(?!\u200d)[\p{Cf}\p{Co}\p{Cn}\p{Cs}]/gu,"").replace(/(\p{M}{2})\p{M}+/gu,"$1").replace(/\p{Zs}+/gu," ").replace(/^ /,""),s=Wc(i).slice(0,t).join("");return e?s.trimEnd():s}function Af(n,t){const{ui:e,j:i}=n,s=Tp;let r=t.line?$e:i.pledge;const a=O("p",{class:"said",role:"status","aria-live":"polite"}),o=(x,m,g,M,w,S=!1)=>{const b=O("small",{class:"count",id:`${x}-n`}),y=O(S?"input":"textarea",{id:x,...S?{type:"text"}:{rows:2},placeholder:w,autocomplete:"off",autocapitalize:"sentences",enterkeyhint:"done",spellcheck:"false","aria-describedby":`${x}-n`});let p=!1;y.value=M;const _=()=>{b.textContent=s.left(g-Wc(Ma(y.value,g,!1)).length)},R=()=>{if(p)return;const E=Ma(y.value,g,!1);if(E!==y.value){const P=y.selectionStart===y.value.length,U=y.selectionStart??E.length;y.value=E;const C=P?E.length:Math.min(U,E.length);y.setSelectionRange(C,C)}_(),a.textContent=""};return y.addEventListener("compositionstart",()=>{p=!0}),y.addEventListener("compositionend",()=>{p=!1,R()}),y.addEventListener("input",R),y.addEventListener("keydown",E=>{const P=E;P.key==="Enter"&&!P.isComposing&&(P.preventDefault(),f())}),y.addEventListener("beforeinput",E=>{/^insert(LineBreak|Paragraph)$/.test(E.inputType)&&(E.preventDefault(),f())}),_(),{input:y,max:g,el:O("div",{class:"field"},O("label",{for:x},m,S?O("span",null,` ${s.free}`):null),y,b)}},l=o("own",s.line,Du,i.own,s.hello),c=o("nick",s.nick,Uu,i.nick,"",!0),u=Gc(i.dreams),h=O("div",{class:"pledges small",role:"radiogroup","aria-label":s.title}),d=()=>{h.replaceChildren(...[...u,cn.own].map((x,m)=>O("button",{type:"button",role:"radio","data-act":`w${m}`,class:m===$e?"own":void 0,"aria-checked":String(r===m),onclick:()=>{r=m,n.sound.play("pen",.8),d(),m===$e?l.input.focus():h.querySelector(`[data-act=w${m}]`)?.focus()}},x))),l.el.hidden=r!==$e};function f(){const x=Ma(l.input.value,Du),m=Ma(c.input.value,Uu);if((t.line||t.all)&&r===$e&&!x){a.textContent=s.empty,l.input.focus(),n.sound.play("no",.5);return}(t.line||t.all&&r===$e)&&(i.own=x),i.nick=m,t.all&&r>=0&&nd(i,r),n.sound.play("pen"),e.sheet.close(),t.done()}(t.all||t.line)&&d(),e.modal(t.line||t.all?s.title:s.sign,t.all?h:null,t.all||t.line?l.el:null,c.el,a,O("p",{class:"fine"},s.privacy),O("div",{class:"acts"},we({label:s.ok,main:!0,icon:"next",do:f,id:"write-ok"}),we({label:s.no,do:()=>e.sheet.close(),id:"write-no"}))),e.sheet.classList.add("writes"),e.sheet.addEventListener("close",()=>{e.sheet.classList.remove("writes"),scrollTo(0,0)},{once:!0});const v=t.line||t.all&&r===$e?l.input:t.all?null:c.input;v&&(v.focus(),v.setSelectionRange(v.value.length,v.value.length))}const Xc={feedbackUrl:"https://forms.gle/HWWMuppdXgxno51E6",publicUrl:"https://biocuatoe.github.io/Generali-VietNam/"},vM=(n=Xc.feedbackUrl)=>{try{const t=new URL(n);return t.protocol==="https:"&&(t.hostname==="forms.gle"||t.hostname==="docs.google.com"&&t.pathname.startsWith("/forms/"))&&t.pathname.length>1?t.href:""}catch{return""}},xM=[{name:"gold",sky:["#f08f4c","#f8c27a","#fdeabf"],sun:"#fff3cf",haze:"#f9d59a",shade:"#a34a22",shadeK:.1,lamp:.62,ink:"#4a1c0c"},{name:"noon",sky:["#63b0ad","#b5dccb","#fdf3d4"],sun:"#ffd766",haze:"#d9ecd9",shade:"#ffffff",shadeK:0,lamp:.3,ink:"#123c3a"},{name:"dusk",sky:["#241f56","#7b3f7d","#f58b5f"],sun:"#ffe7b0",haze:"#8d5a95",shade:"#2c2163",shadeK:.4,lamp:1,ink:"#1d1740"}],ge=(n,t,e)=>{const i=a=>[1,3,5].map(o=>parseInt(a.slice(o,o+2),16)),s=i(n),r=i(t);return"#"+s.map((a,o)=>Math.round(a+(r[o]-a)*e).toString(16).padStart(2,"0")).join("")},Gs=n=>{let t=(n*9301+49297)%233280||7;return()=>(t=(t*9301+49297)%233280)/233280},ku={willReadFrequently:!0};class ss{constructor(t,e,i,s,r){this.W=t,this.H=e,this.pics=i,this.light=s,this.logo=r,this.c.width=t,this.c.height=e,this.x=this.c.getContext("2d",ku),this.grain=this.x.createPattern(i.get("paper"),"repeat")}W;H;pics;light;logo;c=document.createElement("canvas");x;tmp=document.createElement("canvas");grain;lamps=[];mirror=!1;settle(){this.x.getImageData(0,0,1,1)}sheet(...t){for(const e of this.wide(...t));}*wide(t,e,i={}){const s=this.x,r=i.up??18,a=i.rule??"nonzero";s.save(),s.globalAlpha=i.alpha??1,s.shadowColor=this.light.name==="dusk"?"rgba(12,4,34,.62)":"rgba(58,20,4,.48)",s.shadowBlur=r*1.7,s.shadowOffsetX=i.dx??r*.12,s.shadowOffsetY=r*.42,s.fillStyle=e,s.fill(t,a),s.restore(),yield,s.save(),s.clip(t,a),s.globalCompositeOperation="multiply",s.globalAlpha=i.grain??.5,s.fillStyle=this.grain,s.fillRect(0,0,this.W,this.H),s.restore(),i.edge&&(yield,s.save(),s.clip(t,a),s.strokeStyle=i.edge,s.lineWidth=6,s.stroke(t),s.restore())}cut(t,e,i,s,r={}){const a=this.pics.get(t);if(!a)throw new Error(`poster art ${t}`);const o=this.x,l=this.light,c=s*a.width/a.height,u=this.tmp,h=Math.ceil(c),d=Math.ceil(s);u.width=h,u.height=d;const f=u.getContext("2d",ku);f.save(),r.flip&&(f.translate(h,0),f.scale(-1,1));const[v,x]=r.clip??[0,1];f.drawImage(a,0,(1-x)*a.height,a.width,(x-v)*a.height,0,(1-x)*d,h,(x-v)*d),f.restore(),f.globalCompositeOperation="source-atop";const m=r.dark??l.shadeK;m>0&&(f.globalCompositeOperation="multiply",f.globalAlpha=Math.min(1,m*1.5),f.fillStyle=ge(l.shade,"#ffffff",.25),f.fillRect(0,0,h,d),f.globalCompositeOperation="destination-in",f.globalAlpha=1,f.save(),r.flip&&(f.translate(h,0),f.scale(-1,1)),f.drawImage(a,0,(1-x)*a.height,a.width,(x-v)*a.height,0,(1-x)*d,h,(x-v)*d),f.restore(),f.globalCompositeOperation="source-atop"),r.fade&&(f.globalAlpha=r.fade,f.fillStyle=l.haze,f.fillRect(0,0,h,d),f.globalAlpha=1);const g=(Ii[t]?.foot??0)*s,M=r.anchor??.5;o.save(),o.translate(e,i+g*.6),r.tilt&&o.rotate(r.tilt);const w=r.shadow??1;if(w&&(o.shadowColor=l.name==="dusk"?`rgba(10,3,30,${.6*w})`:`rgba(50,18,4,${.46*w})`,o.shadowBlur=Math.min(34,5+s*.05),o.shadowOffsetX=s*.022,o.shadowOffsetY=s*.03),o.drawImage(u,-c*M,-s),o.restore(),r.glow!==0)for(const[S,b,y]of Ii[t]?.glow??[])b>=v&&b<=x&&this.lamps.push([e-c*M+c*(r.flip?1-S:S),i+g*.6-s*b,y*s/Ii[t].h*.62,l.lamp*(r.glow??1)]);return{x:e-c*M,y:i+g*.6-s,w:c,h:s}}shine(){const t=this.x;t.save(),t.globalCompositeOperation="screen";for(const[e,i,s,r]of this.lamps){const a=t.createRadialGradient(e,i,0,e,i,s);a.addColorStop(0,`rgba(255,222,150,${.95*r})`),a.addColorStop(.22,`rgba(255,178,84,${.55*r})`),a.addColorStop(.6,`rgba(255,130,50,${.16*r})`),a.addColorStop(1,"rgba(255,120,40,0)"),t.fillStyle=a,t.fillRect(e-s,i-s,s*2,s*2)}t.restore(),this.lamps=[]}glow(t,e,i,s,r="255,214,140"){const a=this.x,o=a.createRadialGradient(t,e,0,t,e,i);o.addColorStop(0,`rgba(${r},${s})`),o.addColorStop(.5,`rgba(${r},${s*.32})`),o.addColorStop(1,`rgba(${r},0)`),a.save(),a.globalCompositeOperation="screen",a.fillStyle=o,a.fillRect(t-i,e-i,i*2,i*2),a.restore()}static smooth(t,e=14){const i=[];for(let s=0;s<t.length-1;s++){const r=t[Math.max(0,s-1)],a=t[s],o=t[s+1],l=t[Math.min(t.length-1,s+2)];for(let c=0;c<e;c++){const u=c/e,h=u*u,d=h*u;i.push([0,1].map(f=>.5*(2*a[f]+(o[f]-r[f])*u+(2*r[f]-5*a[f]+4*o[f]-l[f])*h+(3*a[f]-r[f]-3*o[f]+l[f])*d)))}}return i.push(t[t.length-1]),i}cord(t,e=9,i={}){const s=this.x,r=ss.smooth(t),a=()=>{s.beginPath(),r.forEach(([c,u],h)=>h?s.lineTo(c,u):s.moveTo(c,u))};s.save(),s.lineCap=s.lineJoin="round",s.shadowColor="rgba(40,8,0,.55)",s.shadowBlur=e*.9,s.shadowOffsetX=e*.35,s.shadowOffsetY=e*.7,s.strokeStyle="#a92213",s.lineWidth=e,a(),s.stroke(),s.shadowColor="transparent",s.strokeStyle="#d5341d",s.lineWidth=e*.72,a(),s.stroke();let o=0;const l=e*.85;s.lineWidth=e*.2;for(let c=1;c<r.length;c++){const[u,h]=r[c-1],[d,f]=r[c],v=Math.hypot(d-u,f-h);if(!v)continue;const x=(d-u)/v,m=(f-h)/v;for(;o<v;o+=l){const g=u+x*o,M=h+m*o,w=e*.42;for(const[S,b]of[[0,"#8a170b"],[l*.45,"#ff7a5c"]])s.strokeStyle=b,s.beginPath(),s.moveTo(g+x*S-m*w-x*w*.6,M+m*S+x*w-m*w*.6),s.lineTo(g+x*S+m*w+x*w*.6,M+m*S-x*w+m*w*.6),s.stroke()}o-=v}if(i.knots!==!1)for(const[c,u]of[t[0],t[t.length-1]])this.bead(c,u,e*.95);s.restore()}bird(t,e,i,s={}){const r=this.x,a=[["#7d160a",[-6,-8,70,-104,34,4]],["#9e2412",[-6,-8,70,-104,8,-14]],["#a92816",[-30,6,-116,-44,-8,-14]],["#7d160a",[-30,6,-116,-44,-6,16]],["#d43c22",[8,-14,96,-72,30,4]],["#a92816",[30,4,96,-72,12,18]],["#f0684a",[96,-72,134,-48,84,-56]],["#c5301c",[-32,2,2,38,36,2,0,-18]],["#8f1d10",[-32,2,2,38,2,8]],["#ef5a3c",[-30,0,-48,-124,4,12]],["#cf3a20",[4,12,-48,-124,32,0]],["#f58a6c",[-30,0,-48,-124,-22,2]]];r.save(),r.translate(t,e),r.rotate(s.tilt??0),r.scale((s.flip?-1:1)*i,i),r.shadowColor="rgba(40,8,0,.34)",r.shadowBlur=10,r.shadowOffsetY=6;for(const[o,l]of a){r.fillStyle=o,r.beginPath();for(let c=0;c<l.length;c+=2)c?r.lineTo(l[c],l[c+1]):r.moveTo(l[c],l[c+1]);r.closePath(),r.fill()}r.restore()}static tail(t,e,i,s={}){const r=-112*(s.flip?-1:1)*i,a=-42*i,o=s.tilt??0;return[t+r*Math.cos(o)-a*Math.sin(o),e+r*Math.sin(o)+a*Math.cos(o)]}strand(t,e=3){const i=this.x,s=ss.smooth(t);i.save(),i.lineCap="round",i.shadowColor="rgba(40,8,0,.35)",i.shadowBlur=5,i.shadowOffsetY=4,i.strokeStyle="#c92f1a",i.lineWidth=e,i.beginPath(),s.forEach(([r,a],o)=>o?i.lineTo(r,a):i.moveTo(r,a)),i.stroke(),i.restore()}orb(t,e,i){const s=this.light,r=this.x,a=s.name==="dusk";for(let o=5;o>0;o--)r.save(),r.globalAlpha=a?.07:.13,r.fillStyle=s.sun,r.beginPath(),r.arc(t,e,i*(1+o*.55),0,7),r.fill(),r.restore();[[1,"#ffffff",0],[.8,"#ffb347",.16],[.58,"#ff9a3a",.26]].forEach(([o,l,c],u)=>{const h=new Path2D;h.arc(t,e,i*o,0,7),this.sheet(h,ge(s.sun,l,c),{up:u?6:12,grain:.3,edge:"rgba(255,255,240,.5)"})}),this.glow(t,e,i*5,a?.26:.42,"255,220,150")}bead(t,e,i){const s=this.x,r=s.createRadialGradient(t-i*.35,e-i*.4,i*.1,t,e,i);r.addColorStop(0,"#ffe7a8"),r.addColorStop(.5,"#dca33a"),r.addColorStop(1,"#8a5610"),s.save(),s.shadowColor="rgba(40,12,0,.5)",s.shadowBlur=i,s.shadowOffsetY=i*.4,s.fillStyle=r,s.beginPath(),s.arc(t,e,i,0,7),s.fill(),s.restore()}font(t,e=600,i="Phudu"){this.x.font=`${e} ${t}px "${i}"`}fit(t,e,i,s=600,r="Phudu"){this.font(i,s,r);const a=this.x.measureText(t).width,o=a>e?Math.floor(i*e/a):i;return this.font(o,s,r),o}block(t,e,i,s,r,a,o){const l=this.x,c=d=>l.measureText(d.join(" ")).width,u=t.split(" ").filter(Boolean),h=(d,f)=>{if(f===1)return c(d)<=e?[d]:null;let v=null,x=1/0;for(let m=1;m<=d.length-f+1&&!(c(d.slice(0,m))>e);m++){const g=h(d.slice(m),f-1);if(!g)continue;const M=[d.slice(0,m),...g],w=Math.max(...M.map(c));w<x&&(x=w,v=M)}return v};for(let d=s;d>=r;d-=1){this.font(d,a,o);for(let f=1;f<=i;f++){const v=h(u,f);if(v)return{size:d,lines:v.map(x=>x.join(" "))}}}for(let d=Math.floor(r);;d-=1){this.font(d,a,o);const f=[];let v="";for(const x of Wc(t))v&&l.measureText(v+x).width>e?(f.push(v.trimEnd()),v=x.trimStart()):v+=x;if(v&&f.push(v),f.length<=i||d<=14)return{size:d,lines:f}}}lines(t,e){const i=[];let s="";for(const r of t.split(" ")){const a=s?`${s} ${r}`:r;s&&this.x.measureText(a).width>e?(i.push(s),s=r):s=a}if(i.push(s),i.length===2&&!i[1].includes(" ")){const r=i[0].split(" ");r.length>2&&(i[1]=`${r.pop()} ${i[1]}`,i[0]=r.join(" "))}return i}type(t,e,i,s,r="center",a=!0,o=0){const l=this.x;l.save(),l.textAlign=r,o&&(l.save(),l.fillStyle="#000",l.shadowColor="rgba(38,12,44,.92)",l.shadowBlur=o,l.shadowOffsetX=4e3,l.fillText(t,e-4e3,i+2),l.restore()),a&&(l.fillStyle="rgba(0,0,0,.34)",l.fillText(t,e+1.5,i+3)),l.fillStyle=s,l.fillText(t,e,i),l.restore()}sign(t,e,i,s={}){const r=this.x,a=s.size??30;this.font(a,600);const o=r.measureText(t).width;let l=0;s.small&&(this.font(a*.62,600,"Be Vietnam Pro"),l=r.measureText(s.small).width);const c=Math.max(o,l)+a*1,u=a*(s.small?2.18:1.38);r.save(),r.translate(e,i),this.mirror&&r.scale(-1,1),r.rotate(s.tilt??0),s.pole!==0&&(r.strokeStyle="#5b3014",r.lineWidth=3,r.beginPath(),r.moveTo(0,0),r.lineTo(0,s.pole??26),r.stroke()),r.shadowColor="rgba(40,14,2,.45)",r.shadowBlur=12,r.shadowOffsetY=6,r.fillStyle="#fbf3e3",r.fillRect(-c/2,-u,c,u),r.shadowColor="transparent",r.fillStyle="#d8c39a",r.fillRect(-c/2,-3,c,3),r.textAlign="center",s.small&&(this.font(a*.62,600,"Be Vietnam Pro"),r.fillStyle="#b3301c",r.fillText(s.small,0,-u+a*.7)),this.font(a,600),r.fillStyle="#22302b",r.fillText(t,0,-a*.36),r.restore()}}function Sa(n){const t=new Path2D,e=n.length,i=s=>[(n[s%e][0]+n[(s+1)%e][0])/2,(n[s%e][1]+n[(s+1)%e][1])/2];t.moveTo(...i(0));for(let s=1;s<=e;s++){const[r,a]=i(s);t.quadraticCurveTo(n[s%e][0],n[s%e][1],r,a)}return t.closePath(),t}function _r(n,t,e,i,s,r=1,a=0){const o=Gs(s),l=o()*6,c=o()*6,u=o()*6,h=f=>e+a*(f/n-.5)+i*(Math.sin(f/n*4.2*r+l)*.6+Math.sin(f/n*8.3*r+c)*.28+Math.sin(f/n*17*r+u)*.1),d=new Path2D;d.moveTo(-40,t+40);for(let f=-40;f<=n+40;f+=12)d.lineTo(f,h(f));return d.lineTo(n+40,t+40),d.closePath(),{path:d,at:h}}function ja(n,t,e){const i=new Path2D;return i.rect(-60,-60,n+120,t+120),i.addPath(e),i}const _M={ruong:"terrace",tre:"bamboo",da:"rocks",cau:"bridge",suoi:"lotus",nhasan:"stilt",lau:"reeds"};function yM(n,t){const e=fn(n),i=mc(n),s=Sr(n),[r,...a]=Tr[s].split(" ");return{kind:s,second:i[1],light:xM[Math.max(0,n.memory)],region:Math.max(0,n.region),dreams:n.dreams.map(o=>Us[o]),place:e.place,mode:n.trip.mode,item:e.item,bag:n.bag,lamps:n.energy,kept:Us[n.dreams[n.shelter]],keptIndex:n.shelter,pledge:Hc(n),nick:n.nick,name:[r,a.join(" ")],epithet:ao(n),start:Hn.places[Math.max(0,n.region)].name,stop:Er[e.place],photo:t?.canvas??null,caption:t?.caption??"",finds:n.finds.length,way:MM(n)}}const MM=n=>{const t=n.trip;return t.mode==="hill"?[...new Set(t.path.slice(1,-1).map(e=>_M[e]).filter(Boolean))].slice(-2):t.mode==="meet"&&t.pickup?["scooter"]:[]},pi={d_travel:.78,balloon:1.15,d_career:1.3,d_project:.84,d_self:.66,d_people:.86};function to(n,t,e,i,s,r={}){const a=(l,c,u,h,d={})=>n.cut(l,e+c*s,i+u*s,s*h,{fade:r.fade,...d});switch(t.place){case"dai":a("pine",-.72,-.02,.8),a("pavilion",0,0,1.05),a("pine",.74,.02,.62,{flip:!0});break;case"thac":a("waterfall",0,.02,1.05);break;case"lau":for(const[l,c,u]of[[-.55,-.02,.8],[.5,-.03,.9],[-.18,0,1.05],[.2,.02,.95],[-.78,.04,.6],[.82,.04,.62]])a("reeds",l,c,u,{flip:l>0});break;case"nhasan":a("bamboo",-.68,-.02,.95),a("stilt",0,0,1.05);break;case"hien":a("cafe",-.1,0,1),a("gallery",.82,.05,.52);break;case"xuong":a("atelier",-.1,0,1.05),a("gallery",.84,.05,.5);break;case"tuong":a("wallscreen",0,0,.86),a("projector",-.82,.07,.6,{flip:!0});break;case"nhacho":a("shelter0",-.12,0,1),a("gallery",.82,.06,.5);break;case"san":a("flame",0,0,1.25);break;case"dinh":a("banyan",0,0,1.2);break;case"ben":a("ferry",-.12,.02,.8),a("pier",.82,.06,.42);break;case"cauda":a("stonebridge",0,.02,.62);break;case"quan":a("cafe",0,0,1);break;case"nhacu":a("areca",-.85,-.02,1.15),a("oldhouse",0,0,.92);break;default:a("school",0,0,1)}if(r.people===!1)return;const o=.5;t.mode==="hill"?a("p_friend",t.place==="thac"?.72:.52,.09,o):t.mode==="plan"?a("p_guests",.28,.1,o):(a("p_grandma",-.3,.1,o),a("p_sister",.02,.12,o),a("p_friend",.32,.1,o*1.03))}const yn="#fff4dc",Or="#ffc56b",Rf="#1f2f2a",Zi="Playpen Sans",Fa="Be Vietnam Pro",sc=1.4;function Hs(n,t,e,i){const s=n.x,r=t.name[1].toUpperCase(),a=t.name[0].toUpperCase(),o=i.cx??540,l=i.color===yn;if(i.side){n.font(100,700);const h=s.measureText(r).width;n.font(50,600);const d=s.measureText(a).width+17,f=Math.min(i.size,i.max/(h+d)*100)/100,v=o-(h+d)*f/2;n.font(50*f,600),n.type(a,v,e,i.accent,"left",l),n.font(100*f,700),n.type(r,v+d*f,e,i.color,"left",l)}else{const h=n.fit(r,i.max,i.size,700),d=s.measureText(r).width/2,f=[];let v=0;[...r].forEach((g,M)=>{const w=s.measureText(g);if(w.actualBoundingBoxAscent>h*.93){const S=o-d+s.measureText(r.slice(0,M)).width;f.push([S-1,S+w.width+1]),v=Math.max(v,w.actualBoundingBoxAscent)}}),n.type(r,o,e,i.color,"center",l),n.font(h*.3,600);const x=s.measureText(a).width,m=o-d+3;n.type(a,m,e-(f.some(([g,M])=>m<M&&m+x>g)?v+h*.1:h*.94),i.accent,"left",l)}const c=n.block(t.epithet,i.wide??900,i.rows??2,i.hand??40,30,400,Zi),u=h=>e+c.size*(1.46+h*sc);return c.lines.forEach((h,d)=>n.type(h,o,u(d),i.color,"center",l,l?c.size*.52:0)),u(c.lines.length-1)}function Vs(n,t,e){const i=n.x,s=e.r-e.l,r=e.l+s/2,a=-s/2,o=-e.h/2,l=Gs(11+t.pledge.length),c=new Path2D,u=Math.round(e.size*.54),h=(t.photo?e.text:e.l+46)-r,d=-a-38,f=e.size*.96;i.save(),i.translate(r,e.y+e.h/2),i.rotate(-.007),c.moveTo(a,o+3),c.lineTo(0,o-2),c.lineTo(-a,o+2),c.lineTo(-a-3,-o-4);for(let _=-a-16;_>a+8;_-=11+l()*13)c.lineTo(_,-o+(l()-.5)*9);c.lineTo(a+2,-o),c.closePath(),i.save(),i.shadowColor="rgba(20,6,0,.55)",i.shadowBlur=26,i.shadowOffsetY=12,i.fillStyle="#fdf4df",i.fill(c),i.restore(),i.save(),i.clip(c),i.globalCompositeOperation="multiply",i.globalAlpha=.55,i.drawImage(n.pics.get("paper"),a,o,s,s),i.restore(),n.font(u,600,Fa),i.textAlign="left",i.fillStyle="#b3301c",i.fillText(gc.vow,h,o+u*1.9),t.nick&&n.fit(t.nick,(d-h)*.62,f,400,Zi);const v=t.nick?i.measureText(t.nick).width:0,x=o+u*2.35,m=-o-u*.9,g=(_,R)=>R*.8+(_-1)*R*sc;let M=n.block(t.pledge,d-h,2,e.size,e.size*.74,400,Zi),w=!v||i.measureText(M.lines[M.lines.length-1]).width+v+54<d-h;const S=()=>m-(w?0:f*1.4);for(let _=M.size-1;g(M.lines.length,M.size)>S()-x&&_>24;_--)M=n.block(t.pledge,d-h,2,_,_*.74,400,Zi),w=!v||i.measureText(M.lines[M.lines.length-1]).width+v+54<d-h;const b=M.size*sc,y=x+(S()-x-g(M.lines.length,M.size))/2+M.size*.8,p=y+(M.lines.length-1)*b;i.strokeStyle="rgba(150,70,40,.2)",i.lineWidth=1.6;for(let _=0;_<M.lines.length;_++){const R=y+_*b+M.size*.27;i.beginPath(),i.moveTo(h,R),i.lineTo(d,R),i.stroke()}if(i.fillStyle=Rf,n.font(M.size,400,Zi),M.lines.forEach((_,R)=>i.fillText(_,h,y+R*b)),t.nick){n.fit(t.nick,(d-h)*.62,f,400,Zi);const _=v,R=w?Math.max(p,-o-f*.72):-o-f*.62;i.textAlign="right",i.fillStyle="#8d1d10",i.fillText(t.nick,d,R),i.strokeStyle="#c92f1a",i.lineWidth=3,i.lineCap="round",i.beginPath(),i.moveTo(d-_-12,R+f*.33),i.bezierCurveTo(d-_*.7,R+f*.2,d-_*.3,R+f*.44,d+8,R+f*.27),i.stroke()}i.restore(),bM(n,t,...e.photo,-.055,!0)}const SM=()=>Xc.publicUrl.replace(/^https?:\/\//,"").replace(/\/$/,"");function Ws(n,t,e){const i=e.r-e.l,s=SM(),r=i-24-xf(n.x,n.logo,n.pics.get("paper"),e.r+(e.tall?4:2),t-(e.tall?30:18),e.tall?238:178).w,a=(l,c,u,h=r)=>{n.fit(l,h,c,600,Fa),n.type(l,e.l,u,e.color,"left",!1)};let o=t;if(e.tall)n.font(37,600),n.type(Cs.toUpperCase(),e.l,o,e.color,"left",!1),s&&a(s,21,o+29),a(`${Ue.platform}  ·  ${Ue.name}  ·  ${Ue.product}`,22,o+=60,i),o+=5,n.font(19.6,400,Fa),n.lines(Ue.disclaimer,i).forEach(l=>n.type(l,e.l,o+=24.5,e.soft,"left",!1));else{const[l,c]=s?[`${Cs}  ·  ${Ue.platform}  ·  ${Ue.product}`,s]:[Cs,`${Ue.platform}  ·  ${Ue.product}`];a(l,22,o),a(c,21,o+=27),o+=7,n.font(18.5,400,Fa),n.lines(Ue.disclaimer,i).forEach(u=>n.type(u,e.l,o+=23,e.soft,"left",!1))}return o}function Xs(n,t,e){const i=t.item>=0&&t.bag.includes(t.item)?t.item:t.bag[0],[s,r]=t.bag.filter(o=>o!==i),a=(o,l,c,u,h)=>n.cut(`i${o}`,l,c,u,{tilt:h,dark:0,glow:0,shadow:1.2});e?(n.cord([[-30,1800],[170,1830],[400,1796],[560,1838],[760,1794],[930,1832],[1110,1788]],10,{knots:!1}),a(s,236,1868,176,-.1),a(r,846,1870,182,.09),a(i,540,1884,208,-.05)):(a(s,918,1132,108,-.14),a(r,1008,1128,104,.13),a(i,966,1207,126,-.06))}function bM(n,t,e,i,s,r,a=!1){if(!t.photo)return;const o=n.x,l=s*.84,c=l*.75,u=c+s*.08,h=s*.04;o.save(),o.translate(e,i),o.rotate(r),o.shadowColor="rgba(20,6,0,.55)",o.shadowBlur=24,o.shadowOffsetX=5,o.shadowOffsetY=12,o.fillStyle="#fffaf0",o.fillRect(-u/2,-s/2,u,s),o.shadowColor="transparent",o.drawImage(t.photo,-c/2,-s/2+h,c,l),a&&(n.fit(t.caption,c,s*.066,400,Zi),o.fillStyle=Rf,o.textAlign="center",o.fillText(t.caption,0,s/2-s*.034)),o.fillStyle="rgba(232,196,120,.82)",o.translate(0,-s/2),o.rotate(-.06),o.fillRect(-s*.13,-s*.035,s*.26,s*.07),o.restore()}function*wM(n,t,e){const{x:i,W:s,H:r,light:a}=n,o=(dt,D=1)=>a.name==="dusk"?ge(dt,"#3a2468",.34*D):a.name==="gold"?ge(dt,"#c2571d",.13*D):dt,l=(t.region+["hill","plan","meet"].indexOf(t.mode))%2?-1:1,c=t.lamps[0],u=e?{hx:520,base:1092,rise:25+c*.9,n:13,rx:596,drx:39,ry:136,dry:9,sun:[804,736,102],now:[284,1222,322],rest:[836,1198,250],far:834,unit:910}:{hx:520,base:900,rise:26+c*1.4,n:11,rx:500,drx:38,ry:112,dry:8.6,sun:[762,478,94],now:[258,1010,262],rest:[846,986,206],far:640,unit:760},h=u.unit/1e3,d=t.region*5+t.dreams[0].length+t.place.length,f=i.createLinearGradient(0,e?60:300,0,u.far+60);a.sky.forEach((dt,D)=>f.addColorStop(D===1&&a.name==="dusk"?.6:D/2,dt)),i.fillStyle=f,i.fillRect(0,0,s,r);const[v,x,m]=u.sun;l<0&&(i.save(),i.translate(s,0),i.scale(-1,1),n.mirror=!0),n.orb(v,x,m),yield;for(const[dt,D,qt]of e?[[988,628,92],[430,206,84],[190,702,80]]:[[226,486,84],[938,590,72]])e||(i.save(),i.strokeStyle="rgba(90,50,30,.35)",i.lineWidth=2,i.beginPath(),i.moveTo(dt,0),i.lineTo(dt,D-qt*.8),i.stroke(),i.restore()),n.cut("cloud1",dt,D,qt,{dark:a.shadeK*.7,shadow:.7}),yield;const g=_r(s,r,u.far,34*h,3+t.region);yield*n.wide(g.path,ge(o("#7fae95"),a.haze,.62),{up:10}),yield;const M=(dt,D,qt,Ht,Vt,ct=!1)=>n.cut(dt,D,u.far+qt*h,Ht*h,{fade:Vt,shadow:.45,flip:ct,glow:.5});t.region===0?(M("karst1",118,120,400,.42),yield,M("karst2",318,60,170,.6,!0),yield,M("karst2",950,110,250,.46)):t.region===1?(M("shop2",92,120,330,.38),yield,M("shop1",212,110,270,.46),yield,M("shop3",336,84,220,.56),yield,M("shop3",868,96,236,.5,!0),yield,M("shop1",988,124,300,.4,!0)):(M("areca",86,120,360,.4),yield,M("flame",232,112,290,.42),yield,M("gate",392,74,140,.56),yield,M("flame",960,122,330,.4,!0),yield,M("areca",820,90,230,.56)),yield;const w=_r(s,r,u.far+128*h,30*h,8+t.region,1.2);yield*n.wide(w.path,ge(o("#5f9a72"),a.haze,.34),{up:14,edge:"rgba(255,250,225,.35)"}),yield;const S=Gs(d),b=[S()*6,S()*6,S()*6],y=u.n-1,[p,_]=[["#2f7a57","#e2b54f"],["#1f6f63","#b4cf62"],["#2c6d78","#f1b896"]][t.region],R=o(p),E=o(_,.8),P=dt=>[u.hx+Math.sin(dt*.62+b[0])*15*h,u.base-dt*u.rise],U=(dt,D)=>1+.085*Math.sin(D*2+b[0]+dt*.16)+.065*Math.sin(D*3+b[1]-dt*.21)+.035*Math.sin(D*5+b[2]+dt*.3),C=(dt,D,qt=.9)=>{const[Ht,Vt]=P(dt),ct=U(dt,D)*qt;return[Ht+Math.cos(D)*(u.rx-u.drx*dt)*ct,Vt+Math.sin(D)*(u.ry-u.dry*dt)*ct]},F=(dt,D=0)=>Sa(Array.from({length:40},(qt,Ht)=>{const[Vt,ct]=C(dt,Ht/40*Math.PI*2,1);return[Vt,ct+D]}));for(let dt=0;dt<u.n;dt++){const D=ge(R,E,(dt/y)**1.15);n.sheet(F(dt,u.rise*.42),ge(D,"#2b1408",.34),{up:12}),yield,n.sheet(F(dt),D,{up:2,edge:"rgba(255,246,205,.42)"}),yield}const k=e?622:384,W=C(y,-.4,.1),I=C(5,e?.18:.1,e?.82:.86),V=C(e?6:5,2.72,.84),[G,K,lt]=u.now,[ut,At,J]=u.rest,mt=(dt,D,qt=46)=>n.cut("lotuslamp",dt,D,qt*h,{dark:0,glow:1.3}),_t=C(2,1.42),Tt=[_t,C(2,.95),C(3,.6),[I[0]-96*h,I[1]+24*h],C(5,1.5),[V[0]+100*h,V[1]+14*h],C(e?7:6,2.3),C(e?9:7,1.35),C(e?10:8,.8),C(y-1,1.6),[W[0]+8,W[1]+8]],ht=[v+m*.06,x+m*.22,m*.0078],vt={tilt:-.08},at=ss.tail(...ht,vt);n.strand([[W[0]+8,W[1]+6],[W[0]+24*h,W[1]-60*h],[(W[0]+at[0])/2,at[1]+34*h],[at[0]-26*h,at[1]+20*h],at],3.2*h),n.bird(...ht,vt),yield,n.cut("pine",...C(y-3,.05),96*h),n.cut("pine",...C(y-4,3.05),112*h),yield;const ot=t.dreams[2]==="balloon"?34*h:-4;n.cut(t.dreams[2],W[0],W[1]-ot,Math.min(208*h*pi[t.dreams[2]],W[1]-ot-k)),yield,t.lamps[0]&&n.cut("kite",W[0]-196*h,Math.max(W[1]-70*h,k+98*h),96*h,{tilt:-.25}),yield,n.cord(Tt,10.5*h,{knots:!1}),yield,to(n,t,V[0],V[1]+6,184*h),yield,n.cut(t.dreams[1],I[0]+6,I[1]+8,186*h*pi[t.dreams[1]]),yield,t.way.forEach((dt,D)=>n.cut(dt,...C(3,[1.92,1.36][D],.94),116*h*({terrace:.72,rocks:.7,bridge:.74,lotus:.6,scooter:.72}[dt]??1))),yield,n.cut("almond",...C(2,3),120*h),yield,n.cut("bamboo",...C(1,.1,.86),150*h),yield,t.lamps[1]&&n.cut("streetlamp",I[0]-104*h,I[1]+12,142*h),[[y-3,1.9],[3,1.9],[y-2,.5],[2,2.35],[y-1,2.5]].slice(0,t.lamps[0]).forEach(([dt,D])=>mt(...C(dt,D))),yield,n.shine(),yield,n.sign(t.stop,V[0]+(V[0]<300?14:0),V[1]-196*h*(t.place==="dai"||t.place==="dinh"||t.place==="san"?1.22:1.02),{size:e?35:31,tilt:-.03}),yield;const St=u.base+(e?18:8),It=new Path2D;It.moveTo(s+40,St-96*h),It.bezierCurveTo(930,St-100*h,800,St-60*h,700,St+20*h),It.bezierCurveTo(610,St+90*h,590,St+150*h,520,r),It.lineTo(s+40,r),It.closePath(),n.sheet(It,o("#23847f",.8),{up:12,edge:"rgba(235,255,240,.5)"}),yield,i.save(),i.clip(It),i.strokeStyle="rgba(225,250,235,.34)",i.lineWidth=2.4;for(let dt=0;dt<11;dt++){const D=St-60*h+dt*27*h;i.beginPath(),i.moveTo(500,D+34),i.bezierCurveTo(690,D-6,850,D+18,s+20,D-16),i.stroke()}i.restore();const Ft=(dt,D)=>Sa(Array.from({length:24},(qt,Ht)=>{const Vt=Ht/24*Math.PI*2,ct=1+.05*Math.sin(Vt*3+1);return[ut+Math.cos(Vt)*176*h*D*ct,At+dt+Math.sin(Vt)*34*h*D*ct]})),te=["#5e9a78","#2f7466","#17504f","#0d3438"].map(dt=>o(dt,.9)),se=Gs(d+40),fe=[se()*6,se()*6,se()*6],$t=dt=>Sa(Array.from({length:44},(D,qt)=>{const Ht=qt/44*Math.PI*2,Vt=1+(.05+.006*dt)*Math.sin(Ht*2+fe[0]+dt*.2)+.036*Math.sin(Ht*3+fe[1]+dt*.35)+.02*Math.sin(Ht*7+fe[2]-dt*.5),ct=e?5:2.7,le=Math.cos(Ht),Pt=Math.sin(Ht),Dt=(Math.abs(le)**ct+Math.abs(Pt)**ct)**(-1/ct);return e?[540+le*Dt*Vt*(505+dt*21),688+Pt*Dt*Vt*(612+dt*24)]:[540+le*Dt*Vt*(456+dt*22),686+Pt*Dt*Vt*(292+dt*16)]}));for(const[dt,D]of te.entries())yield,yield*n.wide(ja(s,r,$t(dt)),D,{up:14+dt*7,rule:"evenodd",edge:"rgba(240,250,215,.28)"});const Oe=(dt,D="nonzero")=>{i.save(),i.clip(dt,D),i.strokeStyle=a.name==="dusk"?"rgba(200,180,255,.14)":"rgba(190,230,200,.15)",i.lineWidth=2;for(const[qt,Ht]of e?[[70,1500],[1010,1760]]:[[80,80],[1040,400],[50,1215],[980,1290]])for(let Vt=1;Vt<11;Vt++)i.stroke(Sa(Array.from({length:26},(ct,le)=>{const Pt=le/26*Math.PI*2,Dt=Vt*37*(1+.13*Math.sin(Pt*2+qt)+.09*Math.sin(Pt*3+Ht+Vt*.1));return[qt+Math.cos(Pt)*Dt,Ht+Math.sin(Pt)*Dt*.84]})));i.restore()};if(yield,Oe(ja(s,r,$t(3)),"evenodd"),yield,e){const dt=_r(s,r,1226,16,21+d,.8,18);yield*n.wide(dt.path,o("#0f4038"),{up:26,edge:"rgba(210,240,180,.3)"}),yield,Oe(dt.path),yield}n.sheet(Ft(10*h,1.06),ge(o("#cdb06b"),"#2b1408",.25),{up:12}),n.sheet(Ft(0,1),o("#8fae5f"),{up:1,edge:"rgba(255,250,210,.4)"}),yield,eo(n,t,ut,At+6*h,J),yield,n.cord([[G+150*h,K+(e?62:74)],[G+214*h,K+20*h],[G+232*h,K-40*h],[(G+232*h+_t[0])/2,_t[1]+36*h],_t],10.5*h,{knots:!1}),yield;const he=t.dreams[0];n.cut("banana",G-190*h,K-6,190*h),yield,n.cut(he,G-(he==="balloon"?66*h:0),K+(he==="balloon"?16*h:0),lt*pi[he]*(he==="balloon"?.78:he==="d_career"?.76:1)),yield,n.cut("bush",G+292*h,K+20*h,84*h),yield,[[-210,26],[120,36],[-60,44],[236,6],[-150,60]].slice(0,t.lamps[1]).forEach(([dt,D])=>n.cut("lotuslamp",G+dt*h,K+D*h,44*h,{dark:0,glow:1.2})),yield,[[-196,12],[40,40],[-110,44],[150,34],[-60,66]].slice(0,t.lamps[2]).forEach(([dt,D])=>n.cut("lotuslamp",ut+dt*h,At+D*h,46*h,{dark:0,glow:1.3})),t.finds>=3&&n.cut("cat",ut+118*h,At+16*h,74*h,{dark:0}),yield,n.shine(),yield,l<0&&(i.restore(),n.mirror=!1);const Ne=a.name==="dusk",ke="rgba(255,244,220,.88)";e?(Hs(n,t,494,{size:208,max:850,color:Ne?yn:o("#123b3a"),accent:Ne?Or:"#b52f16"}),yield,Xs(n,t,!0),yield,Vs(n,t,{l:132,r:1030,y:1229,h:252,text:352,size:47,photo:[190,1418,364]}),yield,Ws(n,1526,{l:352,r:1026,color:yn,soft:ke,tall:!0})):(Hs(n,t,256,{size:188,max:850,color:yn,accent:Or,hand:37}),yield,Vs(n,t,{l:110,r:866,y:1008,h:204,text:292,size:39,photo:[150,1164,288]}),yield,Xs(n,t,!1),yield,Ws(n,1239,{l:292,r:1046,color:yn,soft:ke}))}function eo(n,t,e,i,s){const r={d_travel:.3,balloon:.4,d_career:.42,d_project:.34,d_self:.26,d_people:.3};n.cut("resthouse",e,i,s,{clip:[0,.315]}),n.cut("resthouse",e,i,s,{clip:[.315,1],shadow:.6}),n.glow(e,i-s*.4,s*.6,.5+n.light.lamp*.35,"255,190,96"),n.cut(t.kept,e,i-s*.2,s*r[t.kept]*1.12,{dark:0,shadow:.8,glow:.25})}const EM=["#8dbb9d","#eeb94f","#ecc9a6"],Bu={d_travel:"#2f8f86",balloon:"#e08a4a",d_career:"#c9553a",d_project:"#3f7f6d",d_self:"#7f9f58",d_people:"#c94f55"},zu={hill:"#4a8f7a",plan:"#d9803c",meet:"#a8455e"};function*TM(n,t,e){const{x:i,W:s,H:r,light:a}=n,o=a.name==="dusk",l=(z,nt=1)=>o?ge(z,"#231a52",.4*nt):a.name==="gold"?ge(z,"#d2601f",.1*nt):z,c=t.region===1?1:-1,u=z=>c>0?z:s-z,h=t.region*7+t.place.length,d=Gs(h),f=i.createLinearGradient(0,0,0,e?960:720);a.sky.forEach((z,nt)=>f.addColorStop(nt/2,z)),i.fillStyle=f,i.fillRect(0,0,s,r);const[v,x,m]=t.lamps,g=(z,nt,N)=>{const q=N.reduce((it,pt)=>it+pt);let tt=z;return[z,...N.map(it=>tt+=(nt-z)*it/q).map(Math.round)]},M=t.mode==="hill",w=t.mode==="meet",S=e?{l:112,r:968,floors:g(738,1222,[.84+.04*m,1.02+.07*v,1.1+.07*x]),ground:1222}:{l:92,r:988,floors:g(424,1e3,[1.04+.05*(v+m),1.1+.08*x]),ground:1e3},b=e?118:96,y=[S.l,S.r],p=M?e?[[S.l+b*2,S.r],[S.l+b,S.r],y]:[[S.l+b,S.r],y]:w&&e?[[S.l,640],y,y]:e?[y,y,y]:[y,y],[_,R]=p[0],E=S.floors,P=E[1],U=l(EM[t.region]),C=e?w?542:M?852:853:900,F=e?[u(C+(w?74:44)),688]:[u(916),372],k=e?96:84;n.orb(F[0],F[1],k),yield;const W=(z,nt,N,q,tt,it=!1)=>n.cut(z,u(nt),N,q,{fade:tt,shadow:.5,flip:c>0?it:!it,glow:.5}),I=S.ground+8,V=e?1.04:.96;for(const[z,nt,N]of e?[[u(182),690,92],[u(566),214,86],[u(w?872:392),676,64]]:[[u(150),438,64],[u(620),392,50]])n.cut("cloud1",z,nt,N,{dark:a.shadeK*.7,shadow:.7}),yield;t.region===0?(W("karst1",44,I,640*V,.5),yield,W("karst1",1046,I,520*V,.44,!0),yield,W("pine",1020,I,230*V,.3)):t.region===1?(W("shop2",38,I,600*V,.4),yield,W("shop1",1040,I,470*V,.42,!0),yield,W("areca",1052,I,330*V,.2)):(W("areca",40,I,640*V,.34),yield,W("flame",1030,I,440*V,.34),yield,W("flame",30,I,330*V,.22)),yield;const G=24,K=M?560:528,lt=(z,nt,N=p[z][0],q=p[z][1])=>({x0:u(N+G),y0:E[z]+G,x1:u(q-G),y1:E[z+1],wall:nt}),ut=e?[lt(1,zu[t.mode]),lt(2,Bu[t.dreams[0]])]:[lt(0,zu[t.mode],_,K+G),lt(1,Bu[t.dreams[0]],S.l,616+G),lt(1,"#355a78",616,S.r)];for(const z of ut)z.x0>z.x1&&([z.x0,z.x1]=[z.x1,z.x0]),AM(n,z,l,d()),yield;const At=z=>z.y1-z.y0,J=e?[_,R]:[K,R],mt=P-E[0],_t=(z,nt,N=0)=>{for(let q=0;q<nt;q++){const tt=z.x0+(z.x1-z.x0)*((q+1+N)/(nt+1+N*2)),it=At(z)*(.13+.05*(q%2));i.save(),i.strokeStyle="#3a1c0c",i.lineWidth=2.5,i.beginPath(),i.moveTo(tt,z.y0-2),i.lineTo(tt,z.y0+it),i.stroke(),i.restore(),n.cut("lanternred",tt,z.y0+it+At(z)*.27,At(z)*.28,{dark:0,glow:1.15})}},Tt=(z,nt,N=0)=>{const tt=Math.min(226,(z.x1-z.x0)*.4),it=tt/8,pt=(At(z)+G)/8,ft=Bt=>nt?z.x0+4+N+(8-Bt)*it:z.x1-4-N-(8-Bt)*it,Ut=Bt=>z.y1-6-Bt*pt,st=new Path2D;st.moveTo(ft(0),Ut(0));for(let Bt=0;Bt<8;Bt++)st.lineTo(ft(Bt),Ut(Bt+1)),st.lineTo(ft(Bt+1),Ut(Bt+1));return st.lineTo(ft(8),Ut(8)+pt*2.1),st.lineTo(ft(1)+(nt?it:-it)*.1,Ut(0)),st.closePath(),n.sheet(st,l("#b9763a"),{up:12,edge:"rgba(255,226,170,.7)"}),{foot:[ft(0)+(nt?34:-34),Ut(0)-4],mid:[ft(4),Ut(4)-12],head:[ft(8)+(nt?14:-14),z.y0-G]}};let ht;if(e){const[z,nt]=ut,N=u,q=Tt(nt,c<0),tt=Tt(z,c>0,M?b+6:0);yield,_t(z,t.lamps[0],.5),yield,_t(nt,t.lamps[1],.4),yield,ht=[[N(300),S.ground+40],[N(330),nt.y1-10],[N(560),nt.y1-16],q.foot,q.mid,q.head,[N(M?760:560),z.y1-16],tt.foot,tt.mid,tt.head],n.cord(ht,10,{knots:!1}),yield,to(n,t,N(M?806:640),z.y1-12,At(z)*.8),yield,n.sign(t.stop,N(M?610:w?430:440),z.y1-62,{size:33,pole:46,tilt:.02}),yield,eo(n,t,N(812),nt.y1-4,At(nt)*.9),yield,n.shine(),yield}else{const[z,nt,N]=ut,q=Tt(nt,c<0),tt=Tt(z,c<0),it=u,pt=M?306:262;yield,_t(z,Math.min(2,t.lamps[0]),.5),yield,_t(nt,Math.min(4,t.lamps[1]),.3),yield,ht=[[it(330),S.ground+50],[it(348),nt.y1-10],[it(430),nt.y1-18],q.foot,q.mid,q.head,[it(M?480:440),z.y1-14],[it(pt+60),z.y1-20],tt.foot,tt.mid,tt.head],n.cord(ht,9,{knots:!1}),yield,to(n,t,it(pt),z.y1-12,At(z)*.56),yield,n.font(29,600);const ft=i.measureText(t.stop).width/2+26;n.sign(t.stop,Math.min(z.x1-ft,Math.max(z.x0+ft,it(190))),z.y0+58,{size:29,pole:0,tilt:-.03}),yield,eo(n,t,it(806),N.y1-4,Math.min(240,At(N)*.86)),yield,n.shine(),yield}const vt=new Path2D;(e?p.slice(1).map((z,nt)=>[...z,nt+1]):[[_,K+G,0],[...p[1],1]]).forEach(([z,nt,N])=>vt.rect(c>0?z:s-nt,E[N],nt-z,E[N+1]-E[N]+(N===p.length-1?6:0)));for(const z of ut)vt.rect(z.x0,z.y0,z.x1-z.x0,At(z));yield*n.wide(vt,U,{up:26,rule:"evenodd",edge:"rgba(255,248,215,.75)"}),yield,p.slice(1).forEach(([z,nt],N)=>{const q=new Path2D;q.rect((c>0?z:s-nt)-14,E[N+1]+1,nt-z+28,18),n.sheet(q,ge(U,"#fff6d8",.36),{up:8,edge:"rgba(255,252,230,.8)"})}),yield;const ot=(z,nt,N)=>c>0?Hu(n,z,nt,N,l):Hu(n,s-nt,s-z,N,l),[St,It]=J,Ft=mt,te=E[0]+Ft*.07,se=Math.max(3,Math.round((It-St)/230)),fe=z=>St+16+(It-St-32)*z/se,$t=z=>u(z),Oe=t.dreams[2],he=t.dreams[1];ba(n,[$t(St-22),te+Ft*.46],[$t(It+20),te+Ft*.43],11,l);for(let z=0;z<=se;z++)ba(n,[$t(fe(z)),P+2],[$t(fe(z)+(z%2?3:-3)),te-26-12*((z*7+h)%3)],14,l);yield,ba(n,[$t(fe(se-1)-6),P-4],[$t(fe(se)+6),te+8],9,l),ba(n,[$t(St-34),te],[$t(It+32),te+4],13,l);for(let z=0;z<=se;z++)Gu(n,$t(fe(z)),te+2,11),Gu(n,$t(fe(z)),te+Ft*.45,8);yield;const Ne=e?w?376:M?657:441:M?648:616,ke=Ft*.8*Math.min(1.12,pi[he]),dt=Math.min(e?150:138,(e?158:148)*pi[Oe]),D=P-(e?Ft*.2:Ft*.26);n.cut(he,$t(Ne),P-2,ke),yield,n.cut(w?"workbench":"signpost",$t(e?w?212:M?470:640:M?776:758),P,Ft*(w?.3:.38)),yield;for(let z=0;z<Math.min(3,t.lamps[2]);z++){const nt=$t(fe(0)+(fe(1)-fe(0))*(z+.6)/(Math.min(3,t.lamps[2])+.2));n.strand([[nt,te+4],[nt,te+16]],2),n.cut("lanternred",nt,te+16+Ft*.24,Ft*.24,{dark:0,glow:1.1}),yield}const qt=$t(C),Ht=D-dt*.97,Vt=[F[0],F[1]+(e?-2:-4),k*.0082],ct=c<0,le={flip:ct,tilt:ct?.06:-.06},Pt=ss.tail(...Vt,le),Dt=ct?-1:1,L=ht[ht.length-1];if(n.strand([L,[L[0]+Dt*10,P-Ft*.3],[(L[0]+qt)/2,P-12],[qt-Dt*dt*.5,D-8],[qt-Dt*dt*.36,D-4]],3.4),n.strand([[qt-dt*.34,D-dt*.12],[qt,Ht-18]],2.6),n.strand([[qt+dt*.34,D-dt*.12],[qt,Ht-18]],2.6),n.strand([[qt,Ht-18],[qt+(Pt[0]-qt)*.2,(Ht+Pt[1])/2],Pt],3.6),n.bead(qt,Ht-18,7),yield,n.cut(Oe,qt,D,dt,{tilt:Dt*.035}),yield,n.bird(...Vt,le),n.shine(),yield,e?ot(_-34,_+(R-_)*(w?.3:.27),te+8):ot(_-32,K+G+14,E[0]+6),yield,M)for(const[z,[nt]]of p.slice(1).entries()){const N=p[z][0],q=E[z+1];ot(nt-34,N+6,q+6),yield,n.cut(z?"bush":"banana",u(nt+26),q-14,z?74:104,{flip:c<0}),yield,n.cut(z?"banana":"bush",u(N-34),q-12,z?98:60),yield}if(w&&e){const z=P,nt=Math.round((S.r-R)/34),N=(S.r+8-R)/nt,q=new Path2D;n.cut(["banyan","almond","flame"][t.region],u(862),z+2,234,{flip:c<0}),yield,n.cut("guitar",u(716),z+2,84),n.cut("radio",u(956),z+2,44),n.shine(),yield,q.rect(Math.min(u(R),u(S.r+8)),z-32,S.r+8-R,8);for(let tt=0;tt<=nt;tt++)q.rect(u(R+tt*N)-4,z-28,8,30);n.sheet(q,ge(U,"#fff6d8",.5),{up:6,edge:"rgba(255,252,230,.8)"}),yield}e||(n.cut("banana",u(_+54),E[0]-16,88),n.cut("bush",u(_+146),E[0]-12,48)),t.lamps[0]>2&&n.cut("kite",u(e&&w?760:420),e?690:408,e?82:62,{tilt:-.2*c}),yield;const T=new Path2D;T.rect(-40,S.ground,s+80,r),yield*n.wide(T,l("#5b2416"),{up:18,edge:"rgba(255,214,170,.35)"}),yield,RM(n,S.ground+6,r,l),yield;const X=ut[1],rt=t.dreams[0],et=S.ground+(e?22:16),gt=u(e?470:352);n.cord([[u(e?262:214),S.ground+(e?56:60)],[u(e?250:226),S.ground+18],[u(e?300:270),S.ground-16],ht[1]],e?10:9,{knots:!1}),yield,n.cut(rt,gt,et,Math.min(e?222:252,At(X)*(e?1.2:1.04))*Math.min(1.08,pi[rt])),yield,n.cut("scooter",u(e?962:1004),S.ground+(e?30:22),e?116:92,{flip:c>0}),yield,n.cut("streetlamp",u(S.l-44),S.ground+16,e?290:238),yield,n.cut("bush",u(e?176:150),S.ground+24,e?74:58),t.finds>=3&&n.cut("cat",u(S.r-214),S.ground+22,e?72:58,{dark:0}),yield,n.shine(),yield;const xt=o?yn:a.name==="noon"?l("#123b3a"):"#5d1a0c",Q=o?Or:"#b52f16",j="rgba(255,240,215,.88)";e?(Hs(n,t,462,{size:210,max:900,color:xt,accent:Q,side:!0}),yield,Xs(n,t,!0),yield,Vs(n,t,{l:132,r:1030,y:1229,h:252,text:352,size:47,photo:[190,1418,364]}),yield,Ws(n,1526,{l:352,r:1026,color:yn,soft:j,tall:!0})):(Hs(n,t,214,{size:184,max:900,color:xt,accent:Q,side:!0,hand:37}),yield,Vs(n,t,{l:110,r:866,y:1008,h:204,text:292,size:39,photo:[150,1164,288]}),yield,Xs(n,t,!1),yield,Ws(n,1239,{l:292,r:1046,color:yn,soft:j}))}function ba(n,t,e,i,s){const r=n.x,a=Math.hypot(e[0]-t[0],e[1]-t[1]),o=r.createLinearGradient(0,-i/2,0,i/2);o.addColorStop(0,s("#8f7a34",.8)),o.addColorStop(.3,s("#e9cf86",.8)),o.addColorStop(.62,s("#c9a552",.8)),o.addColorStop(1,s("#7a5f26",.8)),r.save(),r.translate(t[0],t[1]),r.rotate(Math.atan2(e[1]-t[1],e[0]-t[0])),r.shadowColor="rgba(40,16,2,.45)",r.shadowBlur=9,r.shadowOffsetX=3,r.shadowOffsetY=5,r.fillStyle=o,r.beginPath(),r.roundRect(0,-i/2,a,i,i*.22),r.fill(),r.shadowColor="transparent";for(let l=26+a*7%19;l<a-8;l+=58+l*3%11)r.fillStyle=s("#6d5320",.8),r.fillRect(l,-i/2-.8,2.6,i+1.6),r.fillStyle="rgba(255,244,205,.6)",r.fillRect(l+3,-i/2-.6,2,i+1.2);r.restore()}function Gu(n,t,e,i){const s=n.x;s.save(),s.lineCap="round",s.shadowColor="rgba(40,8,0,.4)",s.shadowBlur=4,s.shadowOffsetY=2;for(const[r,a]of[["#a92213",0],["#d5341d",-1.4]]){s.strokeStyle=r,s.lineWidth=3.4;for(const o of[-.5,0,.5])s.beginPath(),s.moveTo(t-i+o*7,e-i*.8+a),s.lineTo(t+i+o*7,e+i*.8+a),s.stroke(),s.beginPath(),s.moveTo(t+i+o*7,e-i*.8+a),s.lineTo(t-i+o*7,e+i*.8+a),s.stroke()}s.restore()}function AM(n,t,e,i){const s=n.x,{x0:r,y0:a,x1:o,y1:l}=t,c=Math.min(46,(l-a)*.2),u=e(t.wall,.9),h=(m,...g)=>{s.fillStyle=m,s.beginPath();for(let M=0;M<g.length;M+=2)M?s.lineTo(g[M],g[M+1]):s.moveTo(g[M],g[M+1]);s.closePath(),s.fill()},d=s.createRadialGradient((r+o)/2,a+(l-a)*.42,20,(r+o)/2,a+(l-a)*.5,(o-r)*.62);if(d.addColorStop(0,ge(u,"#fff0c4",.5)),d.addColorStop(1,ge(u,"#1a0a06",.12)),s.save(),s.beginPath(),s.rect(r,a,o-r,l-a),s.clip(),h(d,r,a,o,a,o,l,r,l),s.globalAlpha=.13,s.fillStyle="#fff",i>.5)for(let m=r+c;m<o-c;m+=34)s.fillRect(m,a,13,l-a);else for(let m=a+12;m<l;m+=30)for(let g=r+c+(m/30%2|0)*17;g<o-c;g+=34)s.beginPath(),s.arc(g,m,5,0,7),s.fill();s.globalAlpha=1,h(ge(u,"#1c0a08",.36),r,a,r+c,a+c*.4,r+c,l-c,r,l),h(ge(u,"#1c0a08",.26),o,a,o-c,a+c*.4,o-c,l-c,o,l),h(ge(u,"#1c0a08",.5),r,a,o,a,o-c,a+c*.4,r+c,a+c*.4),h(e("#e7c795",.9),r+c,l-c,o-c,l-c,o,l,r,l);const f=Math.round((o-r)/62),v=e("#a8432b",.9),x=e("#2f6d66",.9);for(let m=0;m<3;m++)for(let g=0;g<f;g++){const M=m/3,w=(m+1)/3,S=(b,y)=>r+c*(1-b)+(o-r-2*c*(1-b))*y;(g+m)%2||h(m%2?x:v,S(M,g/f),l-c+c*M,S(M,(g+1)/f),l-c+c*M,S(w,(g+1)/f),l-c+c*w,S(w,g/f),l-c+c*w)}s.restore()}function Hu(n,t,e,i,s){const r=n.x,a=Math.round((e-t)/40),o=(e-t)/a,l=["#c9502c","#b34222","#d9653a","#a63a1f"];for(let c=2;c>=0;c--)for(let u=0;u<a+(c%2?1:0);u++){const h=t+(u+(c%2?0:.5))*o,d=i-30+c*15,f=new Path2D;h<t+4||h>e-4||(f.moveTo(h-o/2,d-16),f.lineTo(h+o/2,d-16),f.lineTo(h+o/2,d+6),f.arc(h,d+6,o/2,0,Math.PI),f.closePath(),r.save(),r.shadowColor="rgba(40,10,0,.5)",r.shadowBlur=7,r.shadowOffsetY=5,r.fillStyle=s(l[(u*7+c*3)%4]),r.fill(f),r.restore())}}function RM(n,t,e,i){const s=n.x;s.save(),s.strokeStyle=i("#7c3a24"),s.globalAlpha=.5,s.lineWidth=2;for(let r=t,a=0;r<e;r+=34,a++){s.beginPath(),s.moveTo(0,r),s.lineTo(n.W,r),s.stroke();for(let o=a%2?0:48;o<n.W;o+=96)s.beginPath(),s.moveTo(o,r),s.lineTo(o,r+34),s.stroke()}s.restore()}function*CM(n,t,e){const{x:i,W:s,H:r,light:a}=n,o=a.name==="dusk",l=(at,ot=1)=>o?ge(at,"#1f1650",.36*ot):a.name==="gold"?ge(at,"#d86a1e",.12*ot):ge(at,"#fff2cf",.06*ot),c=t.region*11+t.place.length,u=Gs(c),h=u()>.5?1:-1,d=at=>540+(at-540)*h,f=e?514:376,v=e?408:356,x=v/446,m=f+176*x,g=[d(540-128*x),f-236*x],M=i.createLinearGradient(0,f-v,0,f+120*x);a.sky.forEach((at,ot)=>M.addColorStop(ot/2,at)),i.fillStyle=M,i.fillRect(0,0,s,r),n.orb(g[0],g[1],92*x),yield;const w=(at,ot)=>[d(540+at*x),f+ot*x];for(const[at,ot,St]of[[-338,-128,62],[40,-300,58]])n.cut("cloud1",...w(at,ot),St*x,{dark:a.shadeK*.7,shadow:.7}),yield;const S=_r(s,r,f+26*x,24*x,5+t.region);yield*n.wide(S.path,ge(l("#6d9a8b"),a.haze,.6),{up:10}),yield;const b=(at,ot,St,It,Ft,te=!1)=>n.cut(at,...w(ot,St),It*x,{fade:Ft,shadow:.45,flip:h>0?te:!te,glow:.5});t.region===0?(b("karst1",-330,80,300,.45),yield,b("karst2",-196,60,150,.56),yield,b("karst2",330,74,196,.5,!0)):t.region===1?(b("shop1",-330,76,236,.42),yield,b("shop3",-212,62,190,.52),yield,b("shop2",336,80,290,.42,!0)):(b("areca",-318,80,290,.4),yield,b("gate",-200,62,116,.5),yield,b("areca",340,80,250,.44,!0)),yield;const y=_r(s,r,f+86*x,18*x,9+t.region,1.2);yield*n.wide(y.path,ge(l("#4f8f73"),a.haze,.28),{up:12,edge:"rgba(255,250,225,.35)"}),yield;const p=new Path2D;p.rect(-40,m-24*x,s+80,r),yield*n.wide(p,l("#1f7d7c"),{up:10,edge:"rgba(230,255,240,.5)"}),yield,i.save(),i.strokeStyle="rgba(225,250,240,.3)",i.lineWidth=2.4;for(let at=0;at<12;at++){const ot=m+at*21*x;i.beginPath(),i.moveTo(60,ot),i.bezierCurveTo(300,ot+14,760,ot-14,1020,ot+4),i.stroke()}i.restore();const _=372*x,R=124*x,E=(at,ot=0)=>{const St=new Path2D;return St.ellipse(540,m+34*x+ot-at*13*x,_*(1-at*.135),R*(1-at*.15),0,0,7),St},P=["#8e2f2a","#c04a31","#de7a3b","#efab55","#f8d58c"].map(at=>l(at,.8)),U=(at,ot,St=.93)=>[540+Math.cos(at)*_*(1-ot*.135)*St,m+34*x-ot*13*x+Math.sin(at)*R*(1-ot*.15)*St];for(let at=0;at<5;at++)n.sheet(E(at,11*x),ge(P[at],"#1b0604",.42),{up:12}),yield,n.sheet(E(at),P[at],{up:2,edge:"rgba(255,244,205,.5)"}),PM(n,U,at,x),yield;const C=["san","dinh"].includes(t.place)?"":["banyan","almond","flame"][t.region];C&&n.cut(C,...U(sr(3.72,h),1,.98),318*x),yield;const F=Array.from({length:33},(at,ot)=>U(sr(1.9,h)-h*ot/32*5.5,1,.94)),k=U(sr(5.35,h),2,.9),W=U(sr(.12,h),1,.93),I=w(232,-188),V=t.dreams[2]==="balloon";V||n.cut("cloud1",I[0],I[1]+34*x,84*x,{dark:a.shadeK*.6}),yield,n.cut(t.dreams[2],I[0],I[1]+(V?0:2*x),112*x*pi[t.dreams[2]],{fade:.06}),yield,t.lamps[0]&&n.cut("kite",...w(70,-150),70*x,{tilt:.2}),yield,to(n,t,k[0],k[1],164*x,{people:!1}),yield,n.cord([...F.slice(0,33),U(sr(2.5,h),3,.8),[540+h*40*x,m+16*x]],9.5*x,{knots:!1}),yield;const G=[g[0]-h*6*x,g[1]+20*x,.72*x],K={flip:h>0,tilt:.08*h},lt=ss.tail(...G,K);n.strand([[540-h*6*x,m-190*x],[540+h*20*x,f-80*x],[lt[0]+h*44*x,lt[1]+74*x],[lt[0]+h*20*x,lt[1]+16*x],lt],3.2),n.bird(...G,K),yield,n.sign(t.stop,k[0]+h*24*x,k[1]-170*x*(C?1:1.2),{size:e?34:31,tilt:h*.03,pole:22}),yield,eo(n,t,540,m+22*x,232*x),yield;const ut=t.mode==="meet"?["p_grandma","p_sister","p_friend"]:t.mode==="plan"?["p_guests","p_sister"]:["p_friend","p_guests"];ut.forEach((at,ot)=>n.cut(at,540+(ot-(ut.length-1)/2)*92*x+(ut.length>2?0:6),m+(66+ot%2*9)*x,116*x,{dark:a.shadeK*.34,flip:ot===0&&at!=="p_guests"})),yield,t.lamps[1]&&n.cut("streetlamp",W[0]+h*74*x,W[1]-4*x,190*x),yield,n.cut(t.dreams[1],W[0],W[1]+8*x,176*x*pi[t.dreams[1]]),yield,n.shine();const At=["#d9694a","#a83a3a","#74213a","#451433"].map(at=>o?ge(at,"#1a1246",.34):a.name==="noon"?ge(at,"#7a1f2c",.1):at),J=at=>Vu(t.mode,f,v,at*17*x-8);for(const[at,ot]of At.entries())yield,yield*n.wide(ja(s,r,J(at)),ot,{up:14+at*8,rule:"evenodd",edge:"rgba(255,220,190,.34)"});yield,i.save(),i.clip(ja(s,r,J(3)),"evenodd"),i.strokeStyle="rgba(255,190,150,.13)",i.lineWidth=2.2;for(let at=0;at<26;at++)if(i.stroke(Vu(t.mode,f,v,(92+at*34)*x)),at%3===1&&t.mode==="meet")for(let ot=0;ot<96;ot++){const St=ot/96*Math.PI*2,It=v+(75+at*34)*x;i.beginPath(),i.arc(540+Math.cos(St)*It,f+Math.sin(St)*It,3,0,7),i.stroke()}i.restore(),yield;const mt=Array.from({length:e?7:5},(at,ot,St=e?7:5)=>{const It=(ot+.5)/St;return[70+It*940,(e?34:18)+Math.sin(It*Math.PI)*(e?96:56)]});n.strand([[-20,e?4:-6],...mt,[s+20,e?4:-6]],4);for(const[at,[ot,St]]of mt.entries()){const It=at%5<Math.max(1,t.lamps[2]);n.cut("lanternred",ot,St+(e?108:86),e?108:86,{dark:It?0:.5,glow:It?1.3:0,tilt:(at%2?1:-1)*.05}),yield}const _t=t.dreams[0],Tt=d(540-268*x),ht=f+338*x;[[-20,8],[240,22],[330,-30],[120,46],[400,30]].slice(0,t.lamps[0]+1).forEach(([at,ot])=>n.cut("lotuslamp",d(540+at*x),f+(326+ot)*x,54*x,{dark:0,glow:1.3})),yield,n.cut("lotus",d(540+188*x),f+352*x,62*x),yield,n.cut(_t,Tt,ht,306*x*pi[_t]*(_t==="balloon"?.9:1)),yield,n.cut("bush",Tt-h*158*x,ht+16*x,84*x),t.finds>=3&&n.cut("cat",d(540+290*x),f+330*x,84*x,{dark:0}),yield,n.shine(),yield;const vt="rgba(255,238,222,.88)";e?(Hs(n,t,1092,{size:170,max:940,color:yn,accent:Or,side:!0,hand:39}),yield,Xs(n,t,!0),yield,Vs(n,t,{l:132,r:1030,y:1238,h:246,text:352,size:47,photo:[190,1424,360]}),yield,Ws(n,1526,{l:352,r:1026,color:yn,soft:vt,tall:!0})):(Hs(n,t,884,{size:150,max:900,color:yn,accent:Or,side:!0,hand:36}),yield,Vs(n,t,{l:110,r:866,y:1018,h:196,text:292,size:39,photo:[150,1168,284]}),yield,Xs(n,t,!1),yield,Ws(n,1239,{l:292,r:1046,color:yn,soft:vt}))}function Vu(n,t,e,i){const s=new Path2D;if(n==="meet")return s.arc(540,t,e+i,0,Math.PI*2,!0),s;if(n==="plan"){const r=e*.95+i,a=t+e*.87+i,o=Math.min(r,46+Math.max(0,i));return s.moveTo(540-r,t-e*.05),s.arc(540,t-e*.05,r,Math.PI,0),s.lineTo(540+r,a-o),s.arcTo(540+r,a,540+r-o,a,o),s.lineTo(540-r+o,a),s.arcTo(540-r,a,540-r,a-o,o),s.closePath(),s}for(let r=0;r<240;r++){const a=r/240*Math.PI*2,o=(e+i)*(1.035-.085*(1-Math.abs(Math.cos(a*4))**.7));r?s.lineTo(540+Math.cos(a)*o,t+Math.sin(a)*o):s.moveTo(540+Math.cos(a)*o,t+Math.sin(a)*o)}return s.closePath(),s}const sr=(n,t)=>t>0?n:Math.PI-n;function PM(n,t,e,i){const s=n.x,r=[72,60,44,36,22][e];s.save(),s.fillStyle=s.strokeStyle=e>2?"rgba(150,50,20,.42)":"rgba(255,226,170,.42)",s.lineWidth=2*i;for(let a=0;a<r;a++){const o=a/r*Math.PI*2,[l,c]=t(o,e,.955);if(e%3===0)s.beginPath(),s.ellipse(l,c,3.6*i,2.2*i,0,0,7),s.fill();else if(e%3===1){const[u,h]=t(o+Math.PI/r,e,.915),[d,f]=t(o+Math.PI*2/r,e,.955);s.beginPath(),s.moveTo(l,c),s.lineTo(u,h),s.lineTo(d,f),s.stroke()}else{const[u,h]=t(o,e,.87);s.beginPath(),s.moveTo(l,c),s.lineTo(u,h),s.stroke()}}s.restore()}const LM=["paper","cloud1","karst1","karst2","pine","almond","bamboo","kite","streetlamp","lotuslamp","banana","bush","resthouse","reeds","terrace","rocks","bridge","pavilion","waterfall","stilt","cafe","gallery","atelier","wallscreen","projector","shelter0","flame","banyan","ferry","pier","stonebridge","areca","oldhouse","school","p_friend","p_guests","p_grandma","p_sister","lanternred","lotus","cat","shop1","shop2","shop3","workbench","scooter","signpost","guitar","balloon","d_travel","d_career","d_project","d_self","d_people","gate","radio","i0","i1","i2","i3","i4","i5"],Wu=["700 200px Phudu","600 60px Phudu","500 40px Phudu",'400 40px "Playpen Sans"','500 24px "Be Vietnam Pro"','600 24px "Be Vietnam Pro"','400 24px "Be Vietnam Pro"'];let Xu=null;const IM=()=>Xu??=Promise.all([...Wu.map(n=>document.fonts.load(n,"Người Kiến Tạo ữ ế ặ ấ ắ ồ ừ")),...LM.map(async n=>[n,await mr(`art/${n}.webp`)])]).then(n=>new Map(n.slice(Wu.length))).catch(n=>{throw Xu=null,n}),NM=()=>new Promise(n=>{const t=new MessageChannel,e=()=>t.port2.postMessage(0);t.port1.onmessage=()=>{t.port1.close(),n()},document.hidden?e():requestAnimationFrame(e)}),rc={now:0},ac=new Error("unwanted");async function DM(n,t,e,i=()=>!0){const[s,r]=await Promise.all([IM(),vf()]),a=e==="story",o=yM(n,t),l=new ss(1080,a?1920:1350,s,o.light,r),c=[wM,TM,CM][o.kind](l,o,a);for(let u=performance.now();!c.next().done;)if(l.settle(),performance.now()-u>(rc.now?40:7)){if(await NM(),!i())throw l.c.width=l.c.height=0,ac;u=performance.now()}return l.settle(),l.c}async function UM(n){if(typeof OffscreenCanvas<"u"&&typeof createImageBitmap=="function"&&typeof Worker<"u"){const t=URL.createObjectURL(new Blob(['onmessage=async({data:b})=>{try{const c=new OffscreenCanvas(b.width,b.height);c.getContext("2d").drawImage(b,0,0);b.close();postMessage(await c.convertToBlob({type:"image/png"}))}catch{postMessage(null)}}'],{type:"text/javascript"}));let e,i=0;try{const s=await createImageBitmap(n);e=new Worker(t);const r=await new Promise(a=>{i=window.setTimeout(()=>a(null),5e3),e.onmessage=o=>a(o.data),e.onerror=o=>{o.preventDefault(),a(null)},e.postMessage(s,[s])});if(r?.size)return r}catch{}finally{clearTimeout(i),e?.terminate(),URL.revokeObjectURL(t)}}return new Promise((t,e)=>n.toBlob(i=>i?t(i):e(new Error("png")),"image/png"))}const wa=(n,t)=>Math.max(-t,Math.min(t,n)),Ss=(n,t,e=8.4,i=0)=>({wide:{x:wa(n,6.6),z:wa(t,4)-.3,w:e,d:e*.5,h:2,pitch:31,yaw:i},tall:{x:wa(n,7.4),z:wa(t,4.4)-.2,w:e*.62,d:e*.8,h:2.4,pitch:42,cover:.5,yaw:i}}),Ji={wide:{x:0,z:-.25,w:22.4,d:12.4,h:2,pitch:42,free:[2,1.4]},tall:{x:1,z:-.1,w:13.4,d:13.4,pitch:58,cover:.85,free:[6,2]}};function FM(n){const t=fn(n),[e,i]=Fs(t.place),s=n.energy.indexOf(Math.max(...n.energy)),[r,a]=br[n.region],o=rM(n),l=(c,u)=>({time:wr[u].time,text:o[c]});return[{...Ss(r,a,9.4,r<0?-7:7),...l(0,1)},{...Ss(xn[0][0],xn[0][1],8,5),...l(1,2)},{...Ss(e,i,8,e<0?-8:8),...l(2,4),s:2.5},{...Ss(en[s][0],en[s][1],9.6,en[s][0]<0?-6:6),...l(3,5)},{...Ss(Wn[0],Wn[1],7,3),...l(4,6)},{...Ss(be[0],be[1],7.4,-3),...l(5,7)},{...Ji,...l(6,8),s:2.2}]}async function Cf(n,t,e=1.6){const{ui:i,stage:s}=n;let r=!1,a=()=>{};const o=O("p",{class:"words","aria-live":"polite"}),l=we({label:cn.skip,icon:"next",do:()=>{r=!0,a()}});l.classList.add("skip"),i.layer.append(o,l),i.hud.classList.add("gone"),i.free=()=>({top:24,right:24,bottom:s.vh*.16,left:24}),i.hide(),l.focus({preventScroll:!0});const c=h=>{h.key==="Escape"&&(r=!0,a())};addEventListener("keydown",c);for(const h of FM(n.j)){if(r||!t()||(n.look(h.wide,h.tall,.8),o.classList.remove("in"),await u(.6),r||!t()))break;o.replaceChildren(O("small",null,h.time),O("span",null,h.text)),o.offsetWidth,o.classList.add("in");const d=h.wide.x,f=h.wide.z;n.bird.go(d+.6,2.1,f+.2,1.1),n.sound.play("wing",.4),await u(h.s??e)}function u(h){return new Promise(d=>{const f=s.calm?0:h,v=setTimeout(d,(s.calm?1.6:f)*1e3/s.rate);a=()=>{clearTimeout(v),d()}})}removeEventListener("keydown",c),o.remove(),l.remove(),t()&&(i.free=void 0,i.hud.classList.remove("gone"),i.layout())}const Kt=gc,OM=()=>matchMedia("(pointer: coarse)").matches,$u=()=>/FBAN|FBAV|FB_IAB|Instagram|Zalo|Line\/|MicroMessenger|TikTok|musical_ly/i.test(navigator.userAgent),qu=()=>Xc.publicUrl;function Pf(n,t){let e=!0;const i=(async()=>{await Tf(n);const{j:s}=n,r=["kham-pha","kien-tao","ket-noi"][Sr(s)],a=await DM(s,n.photos[s.memory],t,()=>e),o=await UM(a);a.width=a.height=0;const l=new File([o],`hanh-trinh-nhu-y-${r}-${t}.png`,{type:"image/png"});return{file:l,url:URL.createObjectURL(l)}})();return{made:i,stop(){e=!1},free(){e=!1,i.then(s=>URL.revokeObjectURL(s.url),()=>{})}}}let ci=null;const Lf=n=>JSON.stringify({...n.j,chapter:0,sound:0,story:0}),oc=n=>n.j.story?"story":"feed",If=()=>{ci?.job.free(),ci=null};function kM(n){If();const t=ci={of:Lf(n),size:oc(n),job:Pf(n,oc(n))};t.job.made.catch(()=>{ci===t&&(ci=null)})}const BM=(n,t)=>{const{ui:e,j:i,stage:s,sound:r}=n,a=new Map;let o=Sr(i),l=oc(n),c=!1,u=0;n.seen.add(Ds(i));const h=(I,V)=>(a.set(I,V),V.made.catch(()=>{a.get(I)===V&&a.delete(I)}),V),d=I=>(a.get(I)??h(I,Pf(n,I))).made;ci?.of===Lf(n)?(h(ci.size,ci.job),ci=null):If();const f=O("p",{class:"said",role:"status","aria-live":"polite"}),v=I=>{f.textContent=I},x=O("div",{class:"sheetbox"}),m=O("figure",{class:"hang"},x),g=O("div",{class:"sizes",role:"radiogroup","aria-label":Kt.size}),M=O("div",{class:"under"},g,O("button",{type:"button",class:"grow","aria-label":Kt.enlarge,title:Kt.enlarge,onclick:()=>{E()}},sn("grow"))),w=O("div",{class:"line","aria-hidden":"true"});w.innerHTML='<svg viewBox="0 0 1000 60" preserveAspectRatio="none"><path d="M-10 4C260 44 700 52 1010 10"/></svg>';const S=()=>g.replaceChildren(...["story","feed"].map(I=>O("button",{type:"button",role:"radio","aria-checked":String(I===l),"data-act":I,class:I,onclick:()=>{I!==l&&(l=I,i.story=I==="story",r.play("page",.7),S(),g.querySelector(`[data-act=${I}]`)?.focus({preventScroll:!0}),b())}},O("i"),Kt[I])));async function b(){const I=++u;m.dataset.size=l;for(const K of[...x.children])K.classList.add("out"),setTimeout(()=>K.remove(),380);const V=O("p",{class:"making"},Kt.making),G=setTimeout(()=>x.append(V),120);rc.now++;try{const K=await d(l);if(I!==u||!t())return;const lt=O("img",{src:K.url,alt:Iu(i,o),draggable:"false"});if(await lt.decode().catch(()=>{}),I!==u||!t())return;x.append(O("button",{type:"button",class:"sheetin","aria-label":Kt.enlarge,title:Kt.enlarge,onclick:()=>{E()}},O("span",{class:"clip","aria-hidden":"true"}),lt)),r.play("print");const ut=l==="story"?"feed":"story";setTimeout(()=>{t()&&d(ut).catch(()=>{})},1500)}catch{I===u&&t()&&x.replaceChildren(O("div",{class:"making"},O("p",null,Kt.broke),we({label:me.retry,icon:"again",do:()=>{x.replaceChildren(),b()}})))}finally{rc.now--,clearTimeout(G),V.remove()}}const y=I=>{const V=O("a",{href:I.url,download:I.file.name});document.body.append(V),V.click(),V.remove()};async function p(){try{const I=await d(l);if(c=!0,r.play("tap"),$u())return void E();y(I),v(Kt.saved)}catch(I){I!==ac&&v(Kt.broke)}}async function _(){try{const I=await d(l),V=qu(),G={files:[I.file],title:Cs,text:Kt.caption(Tr[o])+(V?` ${V}`:"")};if(navigator.canShare?.(G))try{await navigator.share(G),c=!0,v(Kt.sent)}catch(K){K.name==="AbortError"?v(Kt.cancelled):R(I)}else R(I)}catch(I){I!==ac&&v(Kt.broke)}}function R(I){const V=qu(),G=typeof ClipboardItem<"u"&&!!navigator.clipboard?.write,K=O("p",{class:"said",role:"status","aria-live":"polite"}),lt=async(ut,At)=>{try{await ut(),K.textContent=At,c=!0}catch{K.textContent=Kt.nocopy}};e.modal(Kt.share,O("p",null,G?Kt.ways:Kt.way),O("div",{class:"ways"},we({label:Kt.save,icon:"down",do:()=>{c=!0,y(I),K.textContent=Kt.saved}}),G?we({label:Kt.copyImage,icon:"open",do:()=>{lt(()=>navigator.clipboard.write([new ClipboardItem({"image/png":I.file})]),Kt.copiedImage)}}):null,V&&navigator.clipboard?.writeText?we({label:Kt.copy,icon:"link",do:()=>{lt(()=>navigator.clipboard.writeText(V),Kt.copied)}}):null,we({label:Kt.enlarge,icon:"eye",do:()=>{e.sheet.close(),E()}})),K)}async function E(){const I=await d(l).catch(()=>null);if(!I||!t())return;const V=O("dialog",{class:"big","aria-label":Kt.made},O("img",{src:I.url,alt:Iu(i,o)}),OM()?O("p",null,$u()?`${Kt.hold} ${Kt.inapp}`:Kt.hold):null,O("button",{type:"button",class:"round","aria-label":me.close,onclick:()=>V.close()},sn("close")));V.addEventListener("close",()=>V.remove()),V.addEventListener("click",G=>{G.target===V&&V.close()}),e.root.append(V),V.showModal()}const P=()=>{if(c)return void n.restart();e.modal(Kt.again,O("p",null,Kt.leave),O("div",{class:"acts"},we({label:Kt.save,main:!0,icon:"down",do:()=>{e.sheet.close(),p()}}),we({label:Kt.leaveYes,icon:"again",do:()=>{e.sheet.close(),n.restart()}})))};async function U(){m.classList.add("away"),w.classList.add("away"),await Cf(n,t,1.9),t()&&(k(),W(1.4),m.classList.remove("away"),w.classList.remove("away"))}const C=()=>Af(n,{all:!0,done:()=>{if(!t())return;const I=[...a.values()];a.clear();for(const V of I)V.stop();o=Sr(i),c=!1,v(""),k(),b().then(()=>setTimeout(()=>{for(const V of I)V.free()},500))}}),F=vM();function k(){const I=O("div",{class:"end"},O("p",{class:"epi"},ao(i)),O("p",{class:"hint tale"},bf(i).join(" ")),O("div",{class:"acts two"},we({label:Kt.save,main:!0,icon:"down",do:()=>{p()},id:"save"}),we({label:Kt.share,main:!0,icon:"share",do:()=>{_()},id:"share"})),f,O("div",{class:"acts less"},we({label:Kt.edit,icon:"pen",do:C,id:"edit"}),we({label:Kt.look,icon:"eye",do:()=>{U()},id:"look"}),we({label:Kt.again,icon:"again",do:P,id:"again"})),O("p",{class:"fine"},Kt.others(Kt.afternoons.filter((V,G)=>!n.seen.has(G)))),F?O("div",{class:"ask"},O("b",null,vr(fo.ask)),O("p",null,fo.line),O("a",{class:"plain",href:F,target:"_blank",rel:"noopener noreferrer"},fo.button,sn("open",18))):null,O("div",{class:"by"},kc(),O("p",null,Ue.disclaimer)));e.show({key:`end${o}`,ask:Tr[o],name:!0,body:I,tone:"end"})}const W=I=>{n.look({...Ji.wide,x:1.6},Ji.tall,I)};return n.mood(9,1.6),n.bird.go(2.4,2.6,-1.4,1.6),k(),W(1.4),S(),e.layer.append(w,m),m.append(M),n.flock.fly(),setTimeout(()=>{t()&&b()},s.calm?0:650),()=>{u++;for(const I of a.values())I.free();a.clear()}},zM=(n,t)=>{const{ui:e,j:i,stage:s}=n,[r,a]=be;let o=i.pledge,l=!1,c=0;n.mood(8,2.6),Tf(n,t).then(async()=>{t()&&await n.refresh({without:["t8"]}),t()&&bn(n)}),n.look({x:1.2,z:-.9,w:13.5,d:8.6,h:2,pitch:34,yaw:4},{x:.8,z:-.4,w:7.4,d:9.4,h:1.6,pitch:42},1.4),n.bird.go(r+.9,n.relief.top(r,a)+1.2,a+.4,1.2);const u=Gc(i.dreams),h=O("div",{class:"pledges",role:"radiogroup","aria-label":cn.ask}),d=()=>{h.replaceChildren(...[...u,i.own||cn.own].map((p,_)=>O("button",{type:"button",role:"radio","data-act":`p${_}`,class:_===$e?`own${i.own?" has":""}`:void 0,"aria-checked":String(o===_),onclick:()=>{if(!l){if(_===$e&&(!i.own||o===$e))return v(!0);f(_)}}},_===$e?sn("pen",20):null,O("span",null,p)))),e.acts([{label:cn.tie,main:!0,off:o<0,do:()=>{y()},id:"tie"},{label:i.nick?`${cn.sign}: ${i.nick}`:cn.sign,icon:"pen",do:()=>v(!1),id:"sign"}])},f=p=>{o=p,n.sound.play("pen"),d(),x.classList.add("want"),h.querySelector(`[data-act=p${p}]`)?.focus({preventScroll:!0})},v=p=>{l||Af(n,{line:p,done:()=>{t()&&(p?f($e):d())}})},x=O("button",{type:"button",class:"knot","aria-label":cn.tie},O("i"),O("span",null,cn.pull));let m=-1,g=0,M=0,w=!1;x.addEventListener("pointerdown",p=>{l||(m=p.pointerId,M=p.clientX,g=p.clientY,w=!1,x.setPointerCapture(m))}),x.addEventListener("pointermove",p=>{if(p.pointerId!==m||l)return;const _=Math.hypot(p.clientX-M,p.clientY-g);_>8&&(w=!0),c=Math.min(1,_/110),x.style.setProperty("--x",`${p.clientX-M}px`),x.style.setProperty("--y",`${p.clientY-g}px`),c>=1&&(m=-1,o<0?(S(),b()):y())});const S=()=>{m=-1,c=0,x.style.removeProperty("--x"),x.style.removeProperty("--y")},b=()=>{n.sound.play("no",.5),e.say(cn.first),h.classList.remove("nudge"),h.offsetWidth,h.classList.add("nudge")};x.addEventListener("pointerup",S),x.addEventListener("pointercancel",S),x.addEventListener("click",()=>{w||(o<0?b():y())}),e.bottom=()=>e.tall?32:0,e.pin("knot",x,()=>[r,n.relief.top(r,a)+.12,a+.62]),e.show({lead:cn.lead,ask:cn.ask,body:h}),d(),o>=0&&x.classList.add("want");async function y(){if(l||o<0||(l=!0,nd(i,o),e.bottom=0,e.hide(),e.unpin(),n.sound.play("knot"),e.progress(8,9),n.atlas.cut("t8"),n.look({x:.8,z:-2.6,w:14,d:8.2,h:2.4,pitch:30,yaw:-3},{x:.7,z:-1.3,w:7.6,d:10.4,h:2.2,pitch:47,cover:.75},1.6),n.sky.to("sunrise",4.2),n.sound.mix({piece:"morning",level:.85,places:{dawn:.8,river:.25}},3),n.bird.put(r,.8,a+.6,3.1),n.flock.fly(),n.sound.play("flock",.8),await n.trail("t8",[],3),!t())||(n.look(Ji.wide,Ji.tall,1.5),await n.wait(1.5),!t())||(await Cf(n,t),!t()))return;e.hud.classList.add("gone"),e.free=()=>({top:20,right:20,bottom:20,left:20}),e.layout(),n.look(Ji.wide,Ji.tall,1.3),n.flock.fly(),n.sound.play("flock");const p=Tr[Sr(i)],_=ao(i),R=O("div",{class:"reveal"},O("h1",null,p),O("p",null,_)),E=we({label:cn.see,main:!0,do:()=>{n.next()}});E.classList.add("go"),R.append(E),e.layer.replaceChildren(R,O("p",{class:"words motto"},O("span",null,Fi(Ue.tagline)),O("small",null,Ue.platform,kc()))),e.say(`${p}. ${_} ${Ue.tagline}`),setTimeout(()=>{t()&&E.focus({preventScroll:!0})},900),setTimeout(()=>{t()&&kM(n)},1500)}return()=>{e.bottom=0,e.hud.classList.remove("gone")}},GM=[By,Vy,Wy,Xy,cM,fM,mM,gM,zM,BM];class $c{constructor(t,e,i,s,r,a,o){this.stage=t,this.relief=e,this.book=i,this.atlas=s,this.bird=r,this.sky=a,this.ui=o,this.flock=new Ry(t),o.onback=()=>{this.j.chapter>1&&this.goto(this.j.chapter-1)},o.onjump=c=>{this.goto(c)},o.onsound=()=>this.toggleSound(),o.onmenu=()=>Uy(this),this.sound.onstate=()=>{o.sound(this.sound.on),this.j.sound.on=this.sound.on},addEventListener("resize",()=>{o.layout(),this.stage.look(this.shots[o.tall?1:0]),this.stage.snap()}),document.addEventListener("visibilitychange",()=>this.sound.hush());for(const c of["pointerup","click","keydown"])addEventListener(c,()=>this.sound.wake(),!0);addEventListener("popstate",()=>this.back());const l=c=>{let u=null;c.addEventListener("pointerdown",h=>{u={id:h.pointerId,x:h.clientX,y:h.clientY,x0:h.clientX,y0:h.clientY,t:h.timeStamp},c.setPointerCapture(h.pointerId)}),c.addEventListener("pointermove",h=>{!u||u.id!==h.pointerId||(t.pan(h.clientX-u.x,h.clientY-u.y),u.x=h.clientX,u.y=h.clientY)}),c.addEventListener("pointerup",h=>{const d=u;u=null,d?.id===h.pointerId&&h.timeStamp-d.t<600&&Math.hypot(h.clientX-d.x0,h.clientY-d.y0)<10&&this.ontap?.(h.clientX,h.clientY)}),c.addEventListener("pointercancel",()=>{u=null})};l(t.renderer.domElement),t.oncanvas=l}stage;relief;book;atlas;bird;sky;ui;seen=new Set;ontap;j=ah();sound=new B_;photos=[null,null,null];opened=!1;flock;leave=void 0;run=0;shots=[{x:0,z:0,w:20,d:12},{x:0,z:0,w:12,d:12}];held=!1;hold(){if(!this.held)try{history.pushState(null,""),this.held=!0}catch{}}back(){this.held=!1;const t=this.ui.root.querySelector("dialog[open]");t?(t.close(),this.hold()):this.ui.onback?.()}static async boot(t,e){const i=new Ly(t);D_(i.renderer);const s=matchMedia("(prefers-reduced-motion: reduce)");i.calm=s.matches,s.addEventListener("change",()=>{i.calm=s.matches}),Sn("art/paper.webp").then(h=>document.documentElement.style.setProperty("--sheet",`url("${h}")`));const r=await Oc.load(),a=new vy(r);await a.build(),i.scene.add(a.root);const o=new Ty(i,a,r),l=new Ay(i),c=new Py(i,o),u=new Ny(i,e);return i.scene.add(l.root),new $c(i,r,a,o,l,c,u)}whole=!1;coming;prepare(){return this.coming??=Promise.all([this.book.land(),this.refresh({still:!0})]).then(()=>{this.whole=!0,this.stage.warm()},t=>{throw this.coming=void 0,t})}toggleSound(t=!this.sound.on){this.sound.enable(t)}look(t,e,i=.6){this.shots=[t,e],this.stage.look(this.ui.tall?e:t,i)}refresh(t={}){const e=uh(this.j),i=t.without??[];return i.length&&(e.lines=e.lines.filter(s=>!i.includes(s.id)),e.inks=e.inks.filter(s=>!i.includes(s.id)),e.pieces=e.pieces.filter(s=>!i.includes(s.id))),this.atlas.sync(e,t)}async trail(t,e,i=2.4,s){const r=uh(this.j),a=r.inks.filter(l=>e.includes(l.id));let o=0;this.sound.play("thread"),await this.atlas.sync({...r,inks:r.inks.filter(l=>!e.includes(l.id))},{lead:(l,c,u)=>{if(l!==t)return;const h=c.at(1);return this.bird.go(h.x,h.y+.3,h.z,i,d=>c.at(u+(1-u)*d),d=>{c.draw(u+(1-u)*d),this.stage.shadows(.05);const f=Math.floor(d*(a.length+.001));for(;o<f;)this.atlas.ink(a[o].id,a[o]),this.sound.play("stitch",.8),o++;s?.(d)})},land:()=>this.sound.play("place",.9)});for(const l of a)this.atlas.ink(l.id,l)}mood(t=this.j.chapter,e=2.4){return this.sky.to(Cy[t],e)}wait(t){return by(this.stage,t)}tween=(t,e,i,s)=>fi(this.stage,t,e,i,s);next(){return this.goto(this.j.chapter+1)}async goto(t){if(!rp(this.j,t))return!1;const e=++this.run,i=()=>e===this.run;t>1&&this.hold(),this.leave?.(),this.leave=void 0,this.ontap=void 0,this.ui.unpin(),this.ui.layer.replaceChildren(),this.ui.unnote(),this.ui.free=void 0,this.ui.top=0,this.ui.hide();for(const r of[...this.atlas.stands.keys()])r.startsWith("x:")&&!r.includes("~")&&this.atlas.drop(r,.2);this.ui.progress(t,dn(this.j)),this.sound.mix(qa[t]),t>1&&this.sound.play("page",.6),document.title=t?`${wr[t]?.name||gc.made} · ${Cs}`:Ea.title,setTimeout(()=>{i()&&this.sound.on&&lf(this.sound.files(qa[t+1]))},2500);const s=GM[t](this,i);return i()?this.leave=s:s?.(),!0}async restart(){this.sound.play("page"),await this.ui.fade(!0,.45);const t={...this.j.sound};this.j=ah(),this.j.sound=t,this.photos=[null,null,null],this.leave?.(),this.leave=void 0;for(const e of[...this.atlas.cords.keys()])this.atlas.cut(e);await this.refresh({still:!0}),await this.sky.to("noon",0),await this.goto(1),await this.ui.fade(!1,.7)}}class HM{finger=null;waiting=[];last=-1;given=null;down(t,e,i,s){this.last=s,this.finger=t===null?null:{on:t,x:e,y:i,t:s,seen:!1}}cancel(){this.finger=null}up(t,e,i){const s=this.finger;return this.finger=null,!s||i-s.t>600||Math.hypot(t-s.x,e-s.y)>9?null:(this.waiting.push(s),s)}click(t,e,i){const s=this.given;if(i&&s&&s.on===t&&(this.last===s.t||e<this.last))return this.given=null,!1;const r=this.waiting.find(a=>a.on===t&&!a.seen);return r&&(r.seen=!0),!0}due(t){return this.waiting=this.waiting.filter(e=>e!==t),t.seen?!1:(this.given=t,!0)}}function VM(){const n=new HM,t=e=>e.target.closest?.("button,a")??null;addEventListener("pointerdown",e=>n.down(e.pointerType==="touch"&&e.isPrimary?t(e):null,e.clientX,e.clientY,e.timeStamp),!0),addEventListener("pointercancel",()=>n.cancel(),!0),addEventListener("pointerup",e=>{const i=n.up(e.clientX,e.clientY,e.timeStamp);i&&setTimeout(()=>{n.due(i)&&i.on.isConnected&&i.on.click()},130)},!0),addEventListener("click",e=>{n.click(t(e),e.timeStamp,e.isTrusted&&e.detail>0)||(e.preventDefault(),e.stopImmediatePropagation())},!0)}const WM=document.getElementById("app"),Qi=document.getElementById("load"),XM=document.getElementById("world");async function $M(){if(VM(),!document.createElement("canvas").getContext("webgl2")){Qi.className="bad";const t=document.createElement("canvas"),e=document.createElement("p");t.width=1130,t.height=1460,t.setAttribute("role","img"),t.setAttribute("aria-label",me.shut),e.textContent=me.noweb,Qi.replaceChildren(t,e),await Cu({book:{coverMap:{image:t,needsUpdate:!1}}}).catch(()=>t.remove());return}for(const t of["relief.png","paper.webp","desk.webp","linen.webp","arch.webp"])_i(`art/${t}`).catch(()=>{});const n=await $c.boot(XM,WM);await Cu(n),await n.goto(0),n.stage.start(),requestAnimationFrame(()=>{Qi.classList.add("out"),setTimeout(()=>Qi.remove(),700)}),document.documentElement.dataset.ready="1",Fy(n),await n.prepare().then(()=>{document.documentElement.dataset.whole="1"},()=>{}),document.fonts.load("500 1rem Phudu","aắ").catch(()=>{}),lf(["audio/fx.mp3",...Object.keys(Ii),"case","lid","cloud1","cloud2","i0","i1","i2","i3","i4","i5"].map(t=>t.includes("/")?t:`art/${t}.webp`))}$M().catch(n=>{console.error(n),Qi.className="bad",Qi.replaceChildren(document.createTextNode(me.error+" "));const t=document.createElement("button");t.className="tag",t.textContent=me.retry,t.onclick=()=>location.reload(),Qi.append(t)});

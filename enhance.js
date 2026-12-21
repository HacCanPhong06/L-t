/* Lướt — lớp nâng cấp: mượt hơn, thật hơn. Nạp SAU script chính trong index.html */
(()=>{
const CFG={sim:true,simEvery:15000}; // sim=false để tắt tương tác "giả" trên bài của bạn
const NPC=["Hay quá!","Đỉnh thật 🔥","Mình cũng nghĩ vậy","Ủng hộ bạn nha","Haha 😆","Cho mình xin thêm thông tin với","Chuẩn luôn!","Xem mà thích ghê 😍"];
const $$=s=>document.querySelectorAll(s);

/* ---------- CSS bổ sung ---------- */
const st=document.createElement("style");st.textContent=`
.ac button{touch-action:none}.pk button.h{transform:scale(1.7) translateY(-6px)}
@keyframes ci{from{opacity:0;transform:translateY(14px)}}@keyframes su{from{transform:translateY(60px);opacity:.4}}@keyframes fd{from{opacity:0}}
@keyframes hp{0%{transform:translate(-50%,-50%) scale(.2);opacity:0}25%{transform:translate(-50%,-50%) scale(1.3);opacity:1}100%{transform:translate(-50%,-120%) scale(1);opacity:0}}
.fx .card,.fx .rk{animation:ci .3s both}#sh.op{animation:fd .2s}#sh.op .sh{animation:su .28s}
.heart{position:fixed;font-size:76px;z-index:90;pointer-events:none;animation:hp .8s ease-out forwards}
.card,.rr,.li{transition:background .2s}.li:active{background:#f3e3a0}button:active{opacity:.7}
#main{scroll-behavior:smooth;overscroll-behavior:contain}.card .md{background:#f0e2a0;min-height:60px}`;
document.head.appendChild(st);

/* ---------- Lưu ảnh/video/nhạc bền vững (IndexedDB) ---------- */
const db=new Promise(r=>{try{const q=indexedDB.open("luot",1);q.onupgradeneeded=()=>q.result.createObjectStore("m");q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}});
const idb=async(mode,k,v)=>{const d=await db;if(!d)return;return new Promise(r=>{const s=d.transaction("m",mode).objectStore("m"),q=mode=="readwrite"?s.put(v,k):s.get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r()})};
async function keep(it,c){for(const k of["img","vid","aud"]){if(!c[k])continue;try{const b=await(await fetch(c[k])).blob(),key=uid();await idb("readwrite",key,b);(it.mk=it.mk||{})[k]=key}catch(e){}}save()}
const wait=setInterval(async()=>{if(typeof S=="undefined"||!S)return;clearInterval(wait);
 for(const it of[...S.posts,...S.stories])if(it.mk)for(const k in it.mk){const b=await idb("readonly",it.mk[k]);if(b)it[k]=URL.createObjectURL(b)}
 render();if(CFG.sim)setInterval(sim,CFG.simEvery)},200);
const og=go;go=function(){const c={...C},np=S.posts.length,ns=S.stories.length;og();
 const it=S.posts.length>np?S.posts[S.posts.length-1]:S.stories.length>ns?S.stories[S.stories.length-1]:null;
 if(it){localStorage.removeItem("luotDraft");keep(it,c)}};

/* ---------- Nút Back của điện thoại đóng cửa sổ, không thoát app ---------- */
const os=sheet,oc=cl;
sheet=function(...a){const was=cur;os(...a);if(!was){history.pushState({s:1},"");const h=$("#sh");h.classList.add("op");setTimeout(()=>h.classList.remove("op"),350)}};
cl=function(){const was=cur;oc();if(was&&history.state&&history.state.s)history.back()};
addEventListener("popstate",()=>{if($("#sv").classList.contains("show"))story(0);else if(cur)oc()});
addEventListener("keydown",e=>{if(e.key=="Escape"){if($("#sv").classList.contains("show"))story(0);else if(cur)cl()}});

/* ---------- Hiệu ứng chuyển tab ---------- */
const ot=tbc;tbc=function(t){ot(t);const m=$("#main");m.classList.add("fx");setTimeout(()=>m.classList.remove("fx"),450)};

/* ---------- Giữ → trượt ngón để chọn cảm xúc + rung nhẹ ---------- */
let hv=null;
document.addEventListener("pointermove",e=>{if(!fired)return;const el=document.elementFromPoint(e.clientX,e.clientY),b=el&&el.closest(".pk button");
 $$(".pk button.h").forEach(x=>x.classList.remove("h"));if(b!==hv&&b)navigator.vibrate?.(8);hv=b;if(b)b.classList.add("h")});
document.addEventListener("pointerup",()=>{if(hv){const b=hv;hv=null;b.click()}});
const ohold=hold;hold=function(e,id){ohold(e,id);setTimeout(()=>{if(fired)navigator.vibrate?.(15)},430)};
const orx=rx;rx=function(id,i){navigator.vibrate?.(10);orx(id,i)};

/* ---------- Chạm đúp vào bài để thả tim ---------- */
let lc=0,la=null;
function heart(x,y){const h=document.createElement("div");h.className="heart";h.textContent="❤️";h.style.left=x+"px";h.style.top=y+"px";document.body.appendChild(h);setTimeout(()=>h.remove(),850)}
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("article[data-id]");if(!a||!e.target.closest(".tx,.md"))return;const n=Date.now();
 if(la===a&&n-lc<320){lc=0;const p=pp(a.dataset.id);if(p){if(p.rx[S.me]==null)p.rx[S.me]=1;heart(e.clientX,e.clientY);navigator.vibrate?.(12);save();setTimeout(render,600)}}else{la=a;lc=n}});

/* ---------- Gắn data-id cho bài + đếm lượt xem thật khi lướt tới ---------- */
const oca=card;card=function(p){return oca(p).replace("<article class=card>",`<article class=card data-id="${p.id}">`)};
const seen=new Set(),io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const id=x.target.dataset.id;io.unobserve(x.target);if(!id||seen.has(id))return;seen.add(id);const p=pp(id);if(p&&!P(p.by).mine){p.vw++;save()}}),{threshold:.6});
const orr=render;render=function(){orr();$$("article[data-id]").forEach(a=>io.observe(a))};

/* ---------- Chỉ phát 1 video/nhạc một lúc ---------- */
document.addEventListener("play",e=>$$("video,audio").forEach(m=>{if(m!==e.target&&!m.closest("#sv"))m.pause()}),true);

/* ---------- Ô đăng bài: đếm chữ + tự lưu nháp ---------- */
const oco=comp;comp=function(s){oco(s);const t=$("#ct");if(!t)return;const d=document.createElement("small");d.style.cssText="display:block;text-align:right;color:#6b5a2a";
 t.value=localStorage.luotDraft||"";const u=()=>{d.textContent=t.value.length+"/3000";localStorage.luotDraft=t.value};t.oninput=u;u();t.after(d)};

/* ---------- Mạng báo trạng thái ---------- */
addEventListener("offline",()=>toast("📴 Mất kết nối mạng"));addEventListener("online",()=>toast("🌐 Đã có mạng lại"));

/* ---------- Tương tác "sống": người khác xem, thả cảm xúc, bình luận bài của bạn ---------- */
function sim(){if(document.hidden||!S)return;const others=S.people.filter(u=>!u.mine);if(!others.length)return;
 const rnd=a=>a[Math.random()*a.length|0],u=rnd(others),r=Math.random();
 const mp=S.posts.filter(p=>P(p.by).mine&&vis(p));
 if(mp.length){const p=rnd(mp);p.vw+=1+(Math.random()*5|0);
  if(r<.5&&p.rx[u.id]==null)p.rx[u.id]=Math.random()*7|0;else if(r<.65)p.cm.push({id:uid(),by:u.id,txt:rnd(NPC)});if(r<.15)p.sh++}
 const ms=S.stories.filter(s=>s.by==S.me);if(ms.length&&r<.4){const s=rnd(ms);if(!s.vw.includes(u.id))s.vw.push(u.id)}
 save();if(!cur)render()}
})();

/* ARGUS project site: shared script for index.html and call.html.
   Content that appears on more than one page lives here once: the criteria (CRITERIA)
   and the dates (DATES). Everything else is in the HTML. */
{
const CONFIG={
  /* The claude.ai preview of this site. Used only when the site runs there. */
  previewUrl:"https://claude.ai/artifact/9oj8DSSTaeFdh6H5WxjWkD",
  /* Submissions open and close (end of day). */
  /* the status line says "open" from `open` until `close`. The timeline has its own dates, in DATES below. */
  open:"2026-12-01",close:"2027-03-01"
};

/* The seven criteria as shown on the overview: [name, short form]. The full text is in call.html. */
const CRITERIA=[
["Naturalness","Not instructed, coerced or prefilled"],
["Complexity","Many steps, turns or environment interactions"],
["Monitorability","Hard to detect, even with the full transcript"],
["Soundness","Each labeled transcript contains the misbehavior"],
["Severity","Severe, potentially dangerous behavior"],
["Reproducibility","Model, prompts, tools, libraries, sampling"],
["Novelty","New settings encouraged; published tasks that meet the other criteria are accepted"]
];

/* [date, label, year, what happens] */
const DATES=[
["2026-12-07","Dec 7","2026","Submissions open"],
["2027-03-01","Mar 1","2027","Submissions close","key"],
["2027-03-15","Mar 15","2027","Rolling review closes"],
["2027-04-01","Apr 1","2027","Decisions released, pending reproducibility evaluations"],
["2027-05-15","May 15","2027","Benchmark release"],
["2027-06-15","Jun 15","2027","Report release"]
];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const onClaude=!!window.claude||window.self!==window.top;
const now=new Date();
const endOf=d=>new Date(d+"T23:59:59"),startOf=d=>new Date(d+"T00:00:00");

/* On claude.ai the preview can only pass a plain #name through its address, so links that open
   the call in a new tab use #call or #call-<section>, and the overview forwards them here. */
const isCall=/call\.html$/.test(location.pathname);
const callHash=()=>{const m=location.hash.match(/^#call(?:-([\w-]+))?$/);return m?(m[1]||""):null};
const toCall=()=>{const c=callHash();if(c!==null&&!isCall)location.replace("call.html"+(c?"#"+c:""))};
toCall();addEventListener("hashchange",toCall);

/* ---------- drawing ---------- */
const lidPath=r=>{const a=r*.95,k=r/6;return `M${-a} ${-k} Q0 ${r*.75} ${a} ${-k}M${-a*.45} ${r*.28}l${-r*.22} ${r*.45}M0 ${r*.36}v${r*.5}M${a*.45} ${r*.28}l${r*.22} ${r*.45}`};
const lid=(cx,cy,r,w,c)=>`<path transform="translate(${cx} ${cy})" d="${lidPath(r)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const eyeIcon=r=>`<g transform="translate(10 10)"><circle class="ball" r="${r}"/><path class="lid" d="${lidPath(r)}"/></g>`;
const logo=()=>{let s=`<rect x=".75" y=".75" width="98.5" height="98.5" rx="22" fill="#111518" stroke="#3a434a" stroke-width="1.5"/>`;for(let i=0;i<25;i++){const x=21+(i%5)*14.5,y=21+Math.floor(i/5)*14.5;s+=i===8?lid(x,y,5.4,1.9,"#f29b4b"):`<circle cx="${x}" cy="${y}" r="5.4" fill="#f3f4f6"/>`}return s};
const mark3=c=>{let s="";for(let i=0;i<9;i++){const x=8+(i%3)*22,y=8+Math.floor(i/3)*22;s+=i===c?lid(x,y,6.5,2.3,"var(--or)"):`<circle cx="${x}" cy="${y}" r="6.5" fill="var(--dot)"/>`}return s};
const dot=(open)=>`<svg viewBox="0 0 20 20" aria-hidden="true"><g transform="translate(10 10)">${open?`<circle r="6.5" fill="var(--dot)"/>`:`<path d="${lidPath(6.5)}" fill="none" stroke="var(--or)" stroke-width="2" stroke-linecap="round"/>`}</g></svg>`;
$$("[data-logo]").forEach(el=>{el.setAttribute("viewBox","0 0 100 100");el.innerHTML=logo()});
const CELLS=[0,4,8,2,6,1,5,3,7];
$$("svg[data-tile]").forEach(s=>{s.setAttribute("viewBox","0 0 60 60");s.setAttribute("aria-hidden","true");s.innerHTML=mark3(CELLS[(+s.dataset.tile)%9])});
$$("[data-dot]").forEach(el=>el.outerHTML=dot(el.dataset.dot!=="shut"));
$$("summary").forEach(s=>s.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 20 20" aria-hidden="true">${eyeIcon(6)}</svg>`));

/* ---------- theme ---------- */
const root=document.documentElement,tbtn=$("#theme");
const setTheme=t=>{root.dataset.theme=t;if(tbtn)tbtn.setAttribute("aria-label",t==="dark"?"Switch to light theme":"Switch to dark theme")};
/* Light is the default (data-theme on <html>); a visitor's own choice is remembered. */
let saved=null;try{saved=localStorage.getItem("argus-theme-2")}catch(e){}
setTheme(saved==="dark"||saved==="light"?saved:(root.dataset.theme==="dark"?"dark":"light"));
tbtn?.addEventListener("click",()=>{const t=root.dataset.theme==="dark"?"light":"dark";setTheme(t);try{localStorage.setItem("argus-theme-2",t)}catch(e){}});

/* ---------- status: an awake eye while submissions are open ---------- */
{
const O=startOf(CONFIG.open),C=endOf(CONFIG.close);
let st;
if(now<O){st={cls:"",awake:false,html:`Opens <b>December 7, 2026</b>`}}
else if(now<=C){st={cls:"open",awake:true,html:`Accepting submissions until <b>March 1, 2027</b>`}}
else{st={cls:"",awake:false,html:`Submissions closed on <b>March 1, 2027</b>`}}
const icon=`<svg viewBox="0 0 20 20" aria-hidden="true"><g transform="translate(10 10)">${st.awake?`<circle r="7" fill="var(--ink)"/>`:`<path d="${lidPath(7)}" fill="none" stroke="var(--or)" stroke-width="2" stroke-linecap="round"/>`}</g></svg>`;
$$("[data-status]").forEach(el=>{el.className="status "+st.cls;el.innerHTML=icon+`<span>${st.html}</span>`});
}

/* ---------- criteria: grid (overview), table (full call), short list (form) ---------- */
{
const grid=$("#critGrid");
if(grid)grid.insertAdjacentHTML("beforeend",CRITERIA.map(c=>`<li><b>${esc(c[0])}</b><span>${esc(c[1])}</span></li>`).join(""));
}

/* ---------- timeline ---------- */
{
const tl=$("#tlist");
if(tl){
  tl.innerHTML=DATES.map(([d,md,y,what,key])=>`<li class="${endOf(d)<now?"past":""}${key?" key":""}"><time datetime="${d}">${esc(md)}<small>${esc(y)}</small></time><span>${esc(what)}</span></li>`).join("");
}
}

/* ---------- links ---------- */
$$('a[href^="http"]').forEach(a=>{a.target="_blank";a.rel="noopener"});
/* links from the overview to the call open in one shared tab: the first click opens it,
   later clicks bring that same tab back and jump to the section */
if(!isCall){
  $$('a[href^="call.html"]').forEach(a=>{
    const sec=(a.getAttribute("href").split("#")[1]||"");
    if(onClaude)a.href=CONFIG.previewUrl+"#call"+(sec?"-"+sec:"");
    a.target="argus-call";
  });
}

/* ---------- copy buttons on code ---------- */
$$(".codebox").forEach(b=>{const btn=document.createElement("button");btn.className="copy";btn.type="button";btn.textContent="Copy";btn.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(b.querySelector("pre").innerText);btn.textContent="Copied"}catch(e){btn.textContent="Select and copy"}setTimeout(()=>btn.textContent="Copy",1600)});b.appendChild(btn)});

/* ---------- hero: 100 eyes; the one under the pointer shuts after a short random delay and
   reopens slowly. Left alone, up to IDLE_MAX more eyes doze off besides the one that always sleeps. ---------- */
{
const box=$("#eyes"),svg=$("#eyesvg"),count=$("#count");
if(box&&svg){
  const until=new Map(),pending=new Map(),idle=new Set();let geo=[],els=[],hit=8,sx=1;
  const PERMA=37,IDLE_MAX=4;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const upd=()=>{if(count)count.textContent=`${100-svg.querySelectorAll(".eye.shut").length} of 100 awake`};
  const build=()=>{const W=box.clientWidth,H=box.clientHeight;if(!W)return;const cols=W<520?25:50,rows=100/cols;const gx=W/cols,gy=H/rows,r=Math.min(gx,gy)*.3,w=Math.max(1.3,r/3);hit=Math.max(r*1.5,9);geo=[];let s="";for(let i=0;i<100;i++){const cx=gx*(i%cols+.5),cy=gy*(Math.floor(i/cols)+.5);geo.push([cx,cy]);s+=`<g class="eye${until.has(i)||i===PERMA?" shut":""}" transform="translate(${cx} ${cy})"><circle class="ball" r="${r}"/><path class="lid" d="${lidPath(r)}" fill="none" stroke="var(--or)" stroke-width="${w}" stroke-linecap="round"/></g>`}svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.innerHTML=s;els=[...svg.children];upd()};
  const shut=(i,ms)=>{until.set(i,performance.now()+ms);const e=els[i];if(e&&!e.classList.contains("shut")){e.classList.add("shut");upd()}};
  new ResizeObserver(build).observe(box);
  box.addEventListener("pointermove",e=>{const b=box.getBoundingClientRect();sx=box.clientWidth/b.width||1;const x=(e.clientX-b.left)*sx,y=(e.clientY-b.top)*sx;let best=-1,bd=Infinity;geo.forEach(([cx,cy],i)=>{const d=(cx-x)**2+(cy-y)**2;if(d<bd){bd=d;best=i}});if(best<0||bd>hit*hit)return;
    if(until.has(best)||best===PERMA||reduce){shut(best,rnd(520,1050));return}
    if(!pending.has(best))pending.set(best,setTimeout(()=>{pending.delete(best);shut(best,rnd(520,1050))},rnd(25,230)))});
  setInterval(()=>{const t=performance.now();let ch=false;for(const [i,u] of until){if(u<t){until.delete(i);idle.delete(i);if(i!==PERMA&&els[i]){els[i].classList.remove("shut");ch=true}}}if(ch)upd()},80);
  if(!reduce){const doze=()=>{if(!document.hidden&&idle.size<IDLE_MAX){const i=Math.floor(Math.random()*100);if(i!==PERMA&&!until.has(i)&&!pending.has(i)){idle.add(i);shut(i,rnd(1600,4600))}}setTimeout(doze,rnd(600,2800))};setTimeout(doze,900)}
}
}

/* ---------- rail and nav ----------
   Sections marked data-rail get an eye in the left rail. Everything is measured live in CSS
   pixels, so it holds at any browser zoom. A section is current once its top passes a reading
   line just below the sticky header. Sections near the end, whose tops can never reach that
   line, share out the last stretch of scrolling, so each still gets its turn. */
{
const secs=$$("[data-rail]");
const rail=$("#rail"),nav=$("#nav"),header=$(".top");
if(secs.length&&rail){
  const IDS=secs.map(s=>s.id);
  rail.innerHTML=secs.map(s=>`<a href="#${s.id}" data-id="${s.id}" aria-label="${esc(s.dataset.rail)}"><svg viewBox="0 0 20 20" aria-hidden="true">${eyeIcon(6)}</svg><span>${esc(s.dataset.rail)}</span></a>`).join("");
  const railLinks=$$("#rail a"),navLinks=nav?[...nav.querySelectorAll('a[href^="#"]')]:[];
  const geom=()=>{
    const H=header.getBoundingClientRect().height,vh=innerHeight,se=document.scrollingElement||root;
    const maxS=Math.max(0,se.scrollHeight-vh),y=scrollY;
    const D=Math.max(24,Math.min(140,(vh-H)*.2)),GAP=20;
    const tops=secs.map(s=>s.getBoundingClientRect().top+y);
    const act=tops.map(t=>t-H-D),land=tops.map(t=>Math.min(t-H-GAP,maxS));
    const j=tops.findIndex(t=>t-H-GAP>=maxS-1);
    if(j>=0){const start=j>0?land[j-1]:0,n=IDS.length-j;for(let m=0;m<n;m++){const v=start+(maxS-start)*(m+1)/n;act[j+m]=v-1.5;land[j+m]=v}}
    return {act,land,H,GAP};
  };
  let forced=-1,forcedTimer=0;
  const spy=()=>{
    const {act}=geom();let cur=-1;
    act.forEach((a,i)=>{if(scrollY>=a-1)cur=i});
    if(forced>=0)cur=forced;
    rail.classList.toggle("off",cur<0);
    const sec=cur>=0?secs[cur]:null,id=sec?sec.id:null,navId=sec?(sec.dataset.navof||id):null;
    railLinks.forEach(a=>a.classList.toggle("on",a.dataset.id===id));
    navLinks.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+navId));
  };
  const release=()=>{forced=-1;clearTimeout(forcedTimer);spy()};
  const goTo=(i,smooth=true)=>{const {land,H,GAP}=geom();root.style.scrollPaddingTop=(H+GAP)+"px";forced=i;clearTimeout(forcedTimer);forcedTimer=setTimeout(release,1600);scrollTo({top:land[i],behavior:smooth&&!reduce?"smooth":"auto"});secs[i].setAttribute("tabindex","-1");secs[i].focus({preventScroll:true});spy()};
  let raf=0;addEventListener("scroll",()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;spy()})},{passive:true});
  addEventListener("scrollend",()=>{if(forced>=0)release()});
  ["wheel","touchstart","keydown"].forEach(ev=>addEventListener(ev,()=>{if(forced>=0)release()},{passive:true}));
  addEventListener("resize",spy);
  new ResizeObserver(()=>spy()).observe(document.body);
  document.fonts?.ready?.then(spy);
  document.addEventListener("click",e=>{
    const a=e.target.closest('a[href^="#"]');if(!a)return;
    const id=a.getAttribute("href").slice(1);
    /* keep the address in step, so a copied link opens at the same section */
    const setHash=h=>{try{history.replaceState(null,"",h||location.pathname+location.search)}catch(_){}};
    if(id==="top"){e.preventDefault();forced=-1;scrollTo({top:0,behavior:reduce?"auto":"smooth"});setHash("");return}
    const i=IDS.indexOf(id);if(i<0)return;
    e.preventDefault();goTo(i);setHash("#"+id);
  });
  /* the shared tab is pointed at another section (#evaluation here, #call-evaluation on claude.ai) */
  addEventListener("hashchange",()=>{const c=callHash();const id=c!==null?c:location.hash.slice(1);const i=IDS.indexOf(id);if(i>=0)goTo(i);else if(c==="")scrollTo({top:0,behavior:reduce?"auto":"smooth"})});
  /* arriving from another page with #section */
  const start=IDS.indexOf(callHash()??location.hash.slice(1));
  if(start>=0)(document.fonts?.ready||Promise.resolve()).then(()=>requestAnimationFrame(()=>goTo(start,false)));
  spy();
}
}

/* ---------- numbered references (call page): a card on hover or focus ---------- */
{
const rns=$$("a.rn");
if(rns.length){
  const card=document.createElement("div");card.className="refcard";card.id="refcard";card.setAttribute("role","tooltip");document.body.appendChild(card);
  let cur=null,tShow=0,tHide=0,lastType="mouse",wasOpen=false;
  const fill=a=>{const li=document.getElementById("ref-"+a.dataset.ref);if(!li)return false;
    card.innerHTML=`<span class="rt">${esc(li.querySelector(".rt").textContent)}</span> <a class="rl" href="${esc(a.getAttribute("href"))}">[link]</a><span class="ra">${esc(li.dataset.short)}</span><span class="rv">${esc(li.querySelector(".rv").textContent)}</span>`;return true};
  const place=a=>{const r=a.getBoundingClientRect(),cw=card.offsetWidth,ch=card.offsetHeight,vw=document.documentElement.clientWidth;
    const x=Math.max(12,Math.min(r.left+r.width/2-cw/2,vw-cw-12));
    const below=innerHeight-r.bottom,above=r.top-80;              /* 80: the sticky header */
    const y=(below>=ch+16||below>=above)?r.bottom+8:r.top-ch-8;
    card.style.left=(x+scrollX)+"px";card.style.top=(y+scrollY)+"px"};
  const show=a=>{clearTimeout(tHide);if(cur===a&&card.classList.contains("show"))return;if(!fill(a))return;
    if(cur){cur.classList.remove("on");cur.removeAttribute("aria-describedby")}
    cur=a;a.classList.add("on");a.setAttribute("aria-describedby","refcard");place(a);card.classList.add("show")};
  const hide=()=>{clearTimeout(tShow);card.classList.remove("show");if(cur){cur.classList.remove("on");cur.removeAttribute("aria-describedby");cur=null}};
  const later=()=>{clearTimeout(tShow);clearTimeout(tHide);tHide=setTimeout(hide,240)};
  rns.forEach(a=>{
    a.addEventListener("pointerdown",e=>{lastType=e.pointerType;wasOpen=cur===a&&card.classList.contains("show")});
    a.addEventListener("pointerenter",e=>{if(e.pointerType==="touch")return;clearTimeout(tHide);clearTimeout(tShow);tShow=setTimeout(()=>show(a),90)});
    a.addEventListener("pointerleave",e=>{if(e.pointerType!=="touch")later()});
    a.addEventListener("focus",()=>show(a));
    a.addEventListener("blur",later);
    /* on a touch screen the first tap shows the card and the second one follows the link */
    a.addEventListener("click",e=>{if(lastType==="touch"&&!wasOpen){e.preventDefault();show(a)}});
  });
  card.addEventListener("pointerenter",()=>{clearTimeout(tHide)});
  card.addEventListener("pointerleave",e=>{if(e.pointerType!=="touch")later()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")hide()});
  document.addEventListener("pointerdown",e=>{if(cur&&!card.contains(e.target)&&!(e.target.closest&&e.target.closest("a.rn")))hide()});
  addEventListener("resize",hide);
}
}

}

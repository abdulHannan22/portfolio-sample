(()=>{const details=[{problem:"Keyword search misses natural-language intent, and merchants need visibility into demand.",solution:"Gemini-assisted intent extraction maps requests into structured filters; inventory-aware queries retrieve matching products. Merchant-scoped analytics expose demand and checkout activity.",engineering:"Tenant isolation, validated filters, relational data and merchant dashboards.",stack:["React","TypeScript","Prisma","PostgreSQL","Gemini"]},{problem:"Job seekers lose track of applications and repeat manual discovery and outreach tasks.",solution:"Centralizes job discovery, matching, Kanban tracking, draft generation and scheduled recruiter outreach with approval gates.",engineering:"JWT authentication, optimistic UI, background workflows and rate limiting.",stack:["React","Node.js","Express","MongoDB","Gemini"]},{problem:"Concurrent reservations can double-book scarce capacity; cancellations leave unused slots.",solution:"Transactional booking and temporary holds protect capacity; FIFO waitlists and atomic rescheduling manage changes.",engineering:"PostgreSQL locks and constraints, idempotency, Redis/BullMQ and transactional outbox.",stack:["TypeScript","PostgreSQL","Prisma","Redis","BullMQ"]},{problem:"Large collections of PDFs are difficult to search manually and generic answers may lack document evidence.",solution:"Extracts and chunks documents, embeds passages, retrieves relevant context and uses Gemini to generate document-aware answers.",engineering:"Semantic retrieval with FAISS and LangChain orchestration; the portfolio demo is local keyword retrieval only.",stack:["Python","LangChain","FAISS","Gemini","Streamlit"]}];const cards=[...document.querySelectorAll(".exhibit")];cards.forEach((card,i)=>{const n=document.createElement("div");n.className="project-number";n.textContent="0"+(i+1);card.firstElementChild.prepend(n);const d=document.createElement("div");d.className="case-details";for(const [label,value] of [["THE PROBLEM",details[i].problem],["THE SOLUTION",details[i].solution],["ENGINEERING DECISIONS",details[i].engineering]]){const item=document.createElement("div"),h=document.createElement("h4"),p=document.createElement("p");h.textContent=label;p.textContent=value;item.append(h,p);d.append(item)}const stack=document.createElement("div");stack.className="stack-line";details[i].stack.forEach(t=>{const s=document.createElement("span");s.textContent=t;stack.append(s)});d.append(stack);card.append(d)});document.querySelector("#exhibits").classList.add("motion-track");const progress=document.createElement("div");progress.className="scroll-progress";document.body.append(progress);const reduced=matchMedia("(prefers-reduced-motion: reduce)");const clamp=n=>Math.max(0,Math.min(1,n));const ease=t=>1-Math.pow(1-t,3);const counters=[...document.querySelectorAll(".count")];const hero=document.querySelector(".hero h1");hero.innerHTML='<span class="word"><span>THINK.</span></span><em class="word"><span>BUILD.</span></em><span class="word"><span>REPEAT<span style="color:var(--accent)">.</span></span></span>'; 
const nav=document.createElement("nav");
nav.className="project-index";
nav.setAttribute("aria-label","Jump to a project");
cards.forEach((card,i)=>{
  card.id="project-"+(i+1);
  const a=document.createElement("a");
  a.href="#"+card.id;
  a.textContent=card.querySelector("h3").textContent;
  nav.append(a);
});
document.querySelector("#exhibits").before(nav);
const observe=(el,run)=>{
  if(reduced.matches || !window.IntersectionObserver) return run();
  const io=new IntersectionObserver(entries=>{
    if(entries.some(e=>e.isIntersecting)){io.disconnect();run()}
  },{rootMargin:"0px 0px -6% 0px"});
  io.observe(el);
};
observe(hero,()=>hero.classList.add("playing"));
for(const el of counters){
  const {value,decimals,pad,prefix="",suffix=""}=el.dataset;
  function render(t){
    const v=Number(value)*t;
    const n=decimals?v.toFixed(+decimals):Math.round(v).toLocaleString("en-IN",{useGrouping:value!=="2027"});
    el.textContent=prefix+n.padStart(Number(pad||0),"0")+suffix;
  }
  render(0);
  observe(el,()=>{
    const start=performance.now();
    function tick(now){
      const t=reduced.matches?1:clamp((now-start)/1350);
      render(ease(t));
      if(t<1) requestAnimationFrame(tick);
    }
    tick(start);
  });
}
let queued=false;
function frame(){
  queued=false;
  const vh=innerHeight;
  const tops=cards.map(c=>c.getBoundingClientRect().top);
  progress.style.transform="scaleX("+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-vh))+")";
  const active=Math.max(0,tops.filter(y=>y<vh*.5).length-1);
  cards.forEach((card,i)=>{
    const p=reduced.matches||card.matches(":focus-within")?1:ease(clamp((vh-tops[i])/(vh*.6)));
    card.style.transform="translate3d("+((i%2?1:-1)*(1-p)*Math.min(innerWidth*.65,650))+"px,0,0)";
    card.style.opacity=String(.15+.85*p);
    nav.children[i].setAttribute("aria-current",String(i===active));
  });
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(frame)}}
for(const event of ["scroll","resize","focusin","focusout","pageshow"])addEventListener(event,schedule,{passive:true});
reduced.addEventListener("change",schedule);
frame();
})();

(()=>{const details=[{problem:"Keyword search misses natural-language intent, and merchants need visibility into demand.",solution:"Gemini-assisted intent extraction maps requests into structured filters; inventory-aware queries retrieve matching products. Merchant-scoped analytics expose demand and checkout activity.",engineering:"Tenant isolation, validated filters, relational data and merchant dashboards.",stack:["React","TypeScript","Prisma","PostgreSQL","Gemini"]},{problem:"Job seekers lose track of applications and repeat manual discovery and outreach tasks.",solution:"Centralizes job discovery, matching, Kanban tracking, draft generation and scheduled recruiter outreach with approval gates.",engineering:"JWT authentication, optimistic UI, background workflows and rate limiting.",stack:["React","Node.js","Express","MongoDB","Gemini"]},{problem:"Concurrent reservations can double-book scarce capacity; cancellations leave unused slots.",solution:"Transactional booking and temporary holds protect capacity; FIFO waitlists and atomic rescheduling manage changes.",engineering:"PostgreSQL locks and constraints, idempotency, Redis/BullMQ and transactional outbox.",stack:["TypeScript","PostgreSQL","Prisma","Redis","BullMQ"]},{problem:"Large collections of PDFs are difficult to search manually and generic answers may lack document evidence.",solution:"Extracts and chunks documents, embeds passages, retrieves relevant context and uses Gemini to generate document-aware answers.",engineering:"Semantic retrieval with FAISS and LangChain orchestration; the portfolio demo is local keyword retrieval only.",stack:["Python","LangChain","FAISS","Gemini","Streamlit"]}];const cards=[...document.querySelectorAll(".exhibit")];const progress=document.createElement("div");progress.className="scroll-progress";document.body.append(progress);const reduced=matchMedia("(prefers-reduced-motion: reduce)");const clamp=n=>Math.max(0,Math.min(1,n));const ease=t=>1-Math.pow(1-t,3);const counters=[...document.querySelectorAll(".count")];const hero=document.querySelector(".hero h1");hero.innerHTML='<span class="word"><span>ABDUL</span></span><em class="word"><span>HANNAN</span></em><span class="word"><span>DHERIWALA<span style="color:var(--accent)">.</span></span></span>'; 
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
const work=$("#work"), stage=$("#exhibits");
const stories=[
 ["Retail search","Find in-stock products from a request in everyday language.","A shopper asks for headphones under ₹2,000. Gemini extracts the category and price limit. The server checks those fields before Prisma queries the catalog. Stock and pricing come from the database, so the model cannot invent an available product.","Try lowering the budget to ₹500 and inspect the filtered results."],
 ["Job search","Track applications and review recruiter emails before sending.","I built HireTrack to keep job discovery, application stages and follow-ups together. Moving a card updates the board immediately. Outreach runs separately through a queue so scheduling and rate limits don’t block the interface.","Discover a sample job, draft a message and approve it. This simulation sends no email."],
 ["Scheduling","Handle three people trying to book the same slot.","Two requests can both read the last available seat before either writes a booking. SlotSync checks capacity inside a transaction. When someone cancels, a first-in, first-out waitlist gives the next person a chance to book.","Compare the two booking strategies for one remaining slot."],
 ["Document search","Ask a question across several PDFs and inspect the evidence.","I split extracted text into passages and index their embeddings in FAISS. LangChain combines the closest passages with the question for Gemini. If retrieval misses the relevant paragraph, the answer loses its grounding.","This small offline demo matches keywords. The full application uses embeddings."]
];
function caseView(i,host){
 const [name,,repo]=projects[i], [area,summary,story,hint]=stories[i], d=details[i];
 host.innerHTML='<small>'+area.toUpperCase()+' / 0'+(i+1)+'</small><h2>'+name+'</h2><p>'+summary+'</p><div class="stack-line">'+d.stack.map(t=>'<span>'+t+'</span>').join('')+'</div><h3>How it works</h3><p>'+story+'</p><h3>Engineering choices</h3><p>'+d.engineering+'</p><a href="https://github.com/abdulHannan22/'+repo+'" target="_blank" rel="noopener">View source ↗</a><h3>Try the demo</h3><p>'+hint+'</p><div class="demo"></div>';
 demos[i](host.querySelector(".demo"));
}
const modal=document.createElement("dialog");
modal.id="study";
modal.setAttribute("aria-label","Project case study");
modal.innerHTML='<button autofocus>Close ×</button><div class="reader"></div>';
document.body.append(modal);
modal.firstChild.onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
work.querySelector("p").innerHTML='Selected <em>work.</em>';
const pin=document.createElement("div");
pin.className="pin";
work.prepend(pin);
pin.append(work.querySelector("h2"),work.querySelector("p"),stage);
const controls=document.createElement("div");
controls.className="pager";
controls.innerHTML='<button aria-label="Previous project">←</button><span></span><button aria-label="Next project">→</button>';
pin.append(controls);
const art=[
 '<circle cx="88" cy="86" r="48"/><path d="M122 120l49 49M65 76h46l-5 25H72z"/>',
 '<path d="M26 45h148v110H26zM76 45v110M125 45v110M38 66h25M38 80h25M89 99h23M138 124h22"/>',
 '<circle cx="100" cy="100" r="67"/><path d="M100 54v46l38 21M88 20h24"/>',
 '<path d="M46 40H30v130h104v-12M54 22h81l31 31v94H54zM134 22v33h32M76 80h67M76 98h67M76 116h36"/>'
];
cards.forEach((c,i)=>{
 c.className="folio";
 c.style.setProperty("--tone",["#ff8756","#b1bcff","#b6dd83","#ffca63"][i]);
 c.innerHTML='<button aria-haspopup="dialog"><span class="print"><svg viewBox="0 0 200 200" aria-hidden="true">'+art[i]+'</svg></span><span class="caption"><small>0'+(i+1)+' / '+stories[i][0]+'</small><strong>'+projects[i][0]+'</strong><span>'+stories[i][1]+'</span><b>Case study & demo ↗</b></span></button>';
 c.firstChild.onclick=()=>{caseView(i,modal.lastChild);modal.showModal();modal.scrollTop=0};
 c.onpointermove=e=>{
  if(reduced.matches||e.pointerType!=="mouse")return;
  const r=c.getBoundingClientRect();
  c.firstChild.style.transform="rotateY("+((e.clientX-r.left)/r.width-.5)*8+"deg) rotateX("+(0.5-(e.clientY-r.top)/r.height)*8+"deg)";
 };
 c.onpointerleave=()=>c.firstChild.style.transform="";
});
const flat=matchMedia("(max-height:550px), (prefers-reduced-motion:reduce), print");
let current=-1,queued=false;
function frame(){
 queued=false;
 const rect=work.getBoundingClientRect(),range=Math.max(1,rect.height-pin.offsetHeight);
 const at=flat.matches?0:clamp(-rect.top/range)*(cards.length-1);
 const active=Math.round(at);
 progress.style.transform="scaleX("+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+")";
 cards.forEach((c,i)=>{
  const delta=i-at,dist=Math.abs(delta);
  c.inert=!flat.matches&&i!==active;
  if(flat.matches){c.style.transform="";c.style.opacity="";return}
  c.style.transform="translate3d("+delta*103+"%,"+dist*10+"%,"+(-dist*160)+"px) rotateY("+(-delta*30)+"deg) rotateZ("+delta*4+"deg)";
  c.style.opacity=String(clamp(1-dist*.68));
  c.style.zIndex=String(10-Math.round(dist*3));
 });
 if(active!==current){
  current=active;
  controls.children[1].textContent="0"+(active+1)+" / 04";
  controls.firstChild.disabled=active===0;
  controls.lastChild.disabled=active===cards.length-1;
 }
}
function jump(step){
 const dest=Math.max(0,Math.min(cards.length-1,current+step));
 scrollTo({top:scrollY+work.getBoundingClientRect().top+(work.offsetHeight-pin.offsetHeight)*dest/(cards.length-1),behavior:"smooth"});
}
controls.firstChild.onclick=()=>jump(-1);
controls.lastChild.onclick=()=>jump(1);
let start;
stage.addEventListener("touchstart",e=>start=e.touches[0],{passive:true});
stage.addEventListener("touchend",e=>{
 if(!start||flat.matches)return;
 const end=e.changedTouches[0],dx=start.clientX-end.clientX;
 if(Math.abs(dx)>Math.max(45,Math.abs(start.clientY-end.clientY)*1.4))jump(Math.sign(dx));
 start=null;
});
function schedule(){if(!queued){queued=true;requestAnimationFrame(frame)}}
for(const event of ["scroll","resize","pageshow","load"])addEventListener(event,schedule,{passive:true});
flat.addEventListener("change",schedule);
frame();
function enrich(w){
 const name=w.querySelector(".titlebar b").textContent, body=w.querySelector(".content");
 const open=n=>windowApp(n);
 if(name==="About"){
  body.innerHTML='<div class="profile"><small>VADODARA, INDIA · CLASS OF 2027</small><h2>Abdul Hannan<br>Dheriwala</h2><p>Backend & full-stack developer</p></div><p>I’m finishing my B.Tech in Information Technology at Parul University. I like building systems where the details matter, from keeping a booking consistent under load to making sure an AI search result is actually in stock.</p><div class="metrics"><span><b>8.62</b>CGPA / 10</span><span><b>1,000+</b>DSA problems</span><span><b>#1</b>Semester 5 · IT</span></div><h3>What I work with</h3><p>React and TypeScript for interfaces, Node.js and Express for APIs, PostgreSQL and MongoDB for storage. I use C++ for daily problem solving and Python for retrieval experiments.</p><button>Explore projects →</button><button>My journey</button>';
  body.querySelector("button").onclick=()=>open("Projects");
  body.lastChild.onclick=()=>open("Activity");
 }
 if(name==="Projects"){
  body.innerHTML='<div class="shelf"></div><div class="reader"></div>';
  const shelf=body.firstChild;
  projects.forEach(([title],i)=>{
   const button=document.createElement("button");
   button.textContent=title;
   button.onclick=()=>{
    for(const b of shelf.children)b.setAttribute("aria-pressed",String(b===button));
    caseView(i,body.lastChild);
    w.scrollTop=0;
   };
   shelf.append(button);
  });
  shelf.firstChild.click();
 }
 if(name==="Activity"){
  body.insertAdjacentHTML("afterbegin",'<h2>My journey</h2>'+document.querySelector(".timeline").innerHTML+'<h3>Open source</h3><p>I contributed to EaseMotion-css through GirlScript Summer of Code in 2026.</p>');
 }
 if(name==="Resume"){
  body.innerHTML='<h2>Abdul Hannan Dheriwala</h2><p>B.Tech IT · Parul University · 2027 · 8.62/10</p><h3>Selected work</h3>'+projects.map(([title],i)=>'<p><strong>'+title+'</strong> · '+stories[i][1]+'</p>').join("")+'<a target="_blank" rel="noopener" href="'+document.querySelector(".intro-grid a").href+'">Read my résumé (PDF) ↗</a>';
 }
 if(name==="Contact")body.insertAdjacentHTML("afterbegin","<p>Have a backend challenge or an internship opportunity? I’m based in Vadodara, Gujarat.</p>");
 if(name==="Terminal"){
  const form=body.querySelector("form"),pre=body.querySelector("pre");
  pre.textContent="HannanOS / guest\nCommands: about, skills, projects, open 1–4, resume, clear";
  form.onsubmit=e=>{
   e.preventDefault();
   const input=form.querySelector("input"),cmd=input.value.trim().toLowerCase();
   input.value="";
   if(cmd==="clear"){pre.textContent="";return}
   const replies={help:"about, skills, projects, open 1–4, resume, clear",about:"Abdul Hannan Dheriwala · B.Tech IT · Parul University · 2027",skills:"C++ · TypeScript · React · Node.js · PostgreSQL · Python · Gemini",projects:projects.map(([title],i)=>(i+1)+". "+title+" — "+stories[i][1]).join("\n")};
   let answer=Object.hasOwn(replies,cmd)?replies[cmd]:"Type help to see commands.";
   if(/^open [1-4]$/.test(cmd)){const i=Number(cmd.at(-1))-1;open("Projects");queueMicrotask(()=>$("#windows").lastChild.querySelectorAll(".shelf button")[i].click());answer="Opening "+projects[i][0]}
   if(cmd==="resume"){open("Resume");answer="Opening résumé"}
   pre.textContent+="\n$ "+cmd+"\n"+answer;
   form.scrollIntoView({block:"nearest"});
  };
 }
 w.style.left=Math.max(0,Math.min((innerWidth-w.offsetWidth)/2+12*($("#windows").children.length-1),$("#windows").clientWidth-w.offsetWidth))+"px";
 w.style.top="2%";
}
new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(enrich))).observe($("#windows"),{childList:true});
$("#apps").addEventListener("click",()=>{$("#apps").classList.remove("raised")});
$("#launcher").onclick=()=>{
 const apps=$("#apps");
 apps.classList.toggle("raised");
 apps.hidden=false;
};
$("#desktop").addEventListener("close",()=>$("#apps").classList.remove("raised"));
})();
